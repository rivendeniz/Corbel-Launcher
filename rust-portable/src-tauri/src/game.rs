use super::*;
use sha1::{Digest, Sha1};
use std::{
    collections::HashSet,
    io::{BufRead, BufReader},
    process::Stdio,
    sync::atomic::{AtomicUsize, Ordering},
};
const MANIFEST: &str = "https://piston-meta.mojang.com/mc/game/version_manifest_v2.json";
pub fn rel(root: &Path, name: &str) -> Result<PathBuf> {
    let mut out = root.to_owned();
    for part in name.split('/') {
        out.push(clean(part)?);
    }
    Ok(out)
}
pub fn versions(s: &State) -> Result<Value> {
    let mut list = vec![];
    if let Ok(v) = s.get(MANIFEST) {
        for entry in array(&v["versions"]) {
            if entry["type"] == "release" {
                list.push(entry["id"].clone())
            }
        }
    }
    if list.is_empty() {
        for id in installed(s) {
            if id.chars().all(|c| c.is_ascii_digit() || c == '.') {
                list.push(json!(id));
            }
        }
    }
    let first = list.first().cloned().unwrap_or(json!("1.21.11"));
    Ok(json!({"versions":list,"default":first}))
}
pub fn installed(s: &State) -> Vec<String> {
    let mut names = fs::read_dir(s.mc.join("versions"))
        .into_iter()
        .flatten()
        .flatten()
        .filter_map(|e| e.file_name().into_string().ok())
        .collect::<Vec<_>>();
    names.sort_by_cached_key(|x| {
        x.split(|c: char| !c.is_ascii_digit())
            .filter_map(|p| p.parse::<u32>().ok())
            .collect::<Vec<_>>()
    });
    names.reverse();
    names
}
pub fn array(v: &Value) -> &[Value] {
    v.as_array().map(Vec::as_slice).unwrap_or_default()
}
fn allowed(rules: &Value) -> bool {
    if rules.is_null() {
        return true;
    }
    let mut allow = false;
    for r in array(rules) {
        let os = &r["os"];
        if !os["name"].is_null() && os["name"] != "windows"
            || os["arch"] == "x86"
            || os["arch"] == "arm64"
        {
            continue;
        }
        if r["features"]
            .as_object()
            .is_some_and(|m| m.values().any(|x| x == true))
        {
            continue;
        }
        allow = r["action"] == "allow";
    }
    allow
}
fn maven(name: &str) -> Result<String> {
    let a: Vec<_> = name.split(':').collect();
    ensure!(a.len() >= 3, "Maven: {name}");
    let suffix = if a.len() > 3 {
        format!("-{}", a[3])
    } else {
        String::new()
    };
    Ok(format!(
        "{}/{}/{}/{}-{}{}.jar",
        a[0].replace('.', "/"),
        a[1],
        a[2],
        a[1],
        a[2],
        suffix
    ))
}
pub fn fetch(s: &State, url: &str, dest: &Path, hash: &str) -> Result<()> {
    let bytes = s.client.get(url).send()?.error_for_status()?.bytes()?;
    if !hash.is_empty() {
        ensure!(
            format!("{:x}", Sha1::digest(&bytes)) == hash,
            "SHA1 uyuşmuyor: {}",
            dest.display()
        )
    }
    save(dest, &bytes)
}
struct Job {
    path: PathBuf,
    url: String,
    hash: String,
}
fn jobs(s: &State, list: Vec<Job>) -> Result<()> {
    let total = list.len();
    if total == 0 {
        return Ok(());
    }
    let tasks = Mutex::new(list);
    let done = AtomicUsize::new(0);
    thread::scope(|scope| {
        let mut workers = Vec::new();
        for _ in 0..total.min(10) {
            workers.push(scope.spawn(|| -> Result<()> {
                loop {
                    let item = tasks.lock().unwrap().pop();
                    let Some(job) = item else { break };
                    fetch(s, &job.url, &job.path, &job.hash)
                        .with_context(|| format!("İndirilemedi: {}", job.path.display()))?;
                    let count = done.fetch_add(1, Ordering::Relaxed) + 1;
                    let mut l = s.live.lock().unwrap();
                    l.progress = count as f64 / total as f64;
                    l.status = format!("İndiriliyor {count}/{total}");
                }
                Ok(())
            }))
        }
        for w in workers {
            w.join().map_err(|_| anyhow::anyhow!("İndirme hatası"))??;
        }
        Ok(())
    })
}
fn enqueue(list: &mut Vec<Job>, path: PathBuf, d: &Value, repair: bool) -> Result<()> {
    let hash = text(&d["sha1"]);
    if let Ok(m) = path.metadata() {
        if m.len() > 0
            && d["size"].as_u64().is_none_or(|x| x == m.len())
            && (!repair
                || hash.is_empty()
                || format!("{:x}", Sha1::digest(fs::read(&path)?)) == hash)
        {
            return Ok(());
        }
    }
    let url = text(&d["url"]);
    ensure!(
        url.starts_with("https://"),
        "Dosya eksik: {}",
        path.display()
    );
    list.push(Job {
        path,
        url: url.into(),
        hash: hash.into(),
    });
    Ok(())
}
fn java(s: &State, v: &Value) -> Result<PathBuf> {
    let comp = clean(
        v["javaVersion"]["component"]
            .as_str()
            .unwrap_or("jre-legacy"),
    )?;
    let root =
        s.mc.join("runtime")
            .join(comp)
            .join("windows-x64")
            .join(comp);
    let exe = root.join("bin/java.exe");
    if exe.is_file() {
        return Ok(exe);
    }
    let other =
        s.mc.join("runtime/windows-x64")
            .join(comp)
            .join("bin/java.exe");
    if other.is_file() {
        return Ok(other);
    }
    let all=s.get("https://launchermeta.mojang.com/v1/products/java-runtime/2ec0cc96c44e5a76b9c8b7c39df7210883d12871/all.json")?;
    let manifest = s.get(text(&all["windows-x64"][comp][0]["manifest"]["url"]))?;
    let mut files = vec![];
    for (key, file) in manifest["files"].as_object().context("Java manifest")? {
        if file["type"] == "file" {
            enqueue(
                &mut files,
                rel(&root, key)?,
                &file["downloads"]["raw"],
                false,
            )?
        }
    }
    jobs(s, files)?;
    ensure!(exe.is_file(), "Java kurulamadı");
    Ok(exe)
}
fn version(s: &State, mc: &str, loader: &str, pin: &str) -> Result<(String, Value, Value)> {
    let dir = s.mc.join("versions");
    let p = dir.join(clean(mc)?).join(format!("{mc}.json"));
    if !p.exists() {
        let versions = s.get(MANIFEST)?;
        let item = array(&versions["versions"])
            .iter()
            .find(|v| v["id"] == mc)
            .context("Sürüm bulunamadı")?;
        fetch(s, text(&item["url"]), &p, text(&item["sha1"]))?
    }
    let v = read_json(&p)?;
    if loader == "vanilla" {
        return Ok((mc.into(), v, Value::Null));
    }
    let found=installed(s).into_iter().find(|id|match loader{
 "fabric"=>(pin.is_empty()||id==&format!("fabric-loader-{pin}-{mc}"))&&id.starts_with("fabric-loader-")&&id.ends_with(&format!("-{mc}")),
 "forge"=>id.starts_with(&format!("{mc}-forge")),
 "optifine"=>id.starts_with(&format!("{mc}-OptiFine")), _=>false}&&dir.join(id).join(format!("{id}.json")).is_file());
    let id = if let Some(id) = found {
        id
    } else if loader == "fabric" {
        let list = s.get(&format!(
            "https://meta.fabricmc.net/v2/versions/loader/{mc}"
        ))?;
        let ver = if pin.is_empty() {
            clean(text(&list[0]["loader"]["version"]))?
        } else {
            ensure!(
                array(&list).iter().any(|v| v["loader"]["version"] == pin),
                "Fabric sürümü bulunamadı"
            );
            clean(pin)?
        };
        let json = s.get(&format!(
            "https://meta.fabricmc.net/v2/versions/loader/{mc}/{ver}/profile/json"
        ))?;
        let id = clean(text(&json["id"]))?.to_string();
        write_json(&dir.join(&id).join(format!("{id}.json")), &json)?;
        id
    } else {
        bail!("{loader} {mc} kurulu değil")
    };
    let child = read_json(&dir.join(&id).join(format!("{id}.json")))?;
    ensure!(child["inheritsFrom"] == mc, "Uyumsuz yükleyici");
    Ok((id, v, child))
}
fn arguments(items: &Value) -> Vec<String> {
    let mut out = vec![];
    for item in array(items) {
        if !allowed(&item["rules"]) {
            continue;
        }
        if let Some(s) = item.as_str().or_else(|| item["value"].as_str()) {
            out.push(s.into())
        } else {
            out.extend(array(&item["value"]).iter().map(|a| text(a).to_string()))
        }
    }
    out
}
pub fn prepare(
    s: &Shared,
    i: &Value,
    gd: &Path,
    repair: bool,
    server: &str,
    user: &Value,
) -> Result<Command> {
    let mc = clean(text(&i["mc_version"]))?;
    let (id, v, child) = version(s, mc, text(&i["loader"]), text(&i["fabric_version"]))?;
    let java = java(s, &v)?;
    let dir = s.mc.join("versions").join(mc);
    let jar = dir.join(format!("{mc}.jar"));
    let natives = dir.join("natives");
    fs::create_dir_all(&natives)?;
    let libs = s.mc.join("libraries");
    let assets = s.mc.join("assets");
    let mut cp = vec![];
    let mut seen = HashSet::new();
    let mut list = vec![];
    let mut native_jars = vec![];
    for lib in array(&child["libraries"])
        .iter()
        .chain(array(&v["libraries"]))
    {
        if !allowed(&lib["rules"]) {
            continue;
        }
        if let Some(cl) = lib["natives"]["windows"].as_str() {
            let d = &lib["downloads"]["classifiers"][cl.replace("${arch}", "64")];
            let p = rel(&libs, text(&d["path"]))?;
            enqueue(&mut list, p.clone(), d, repair)?;
            native_jars.push(p);
            if lib["downloads"]["artifact"].is_null() {
                continue;
            }
        }
        let name = text(&lib["name"]);
        let mut parts = name.split(':').collect::<Vec<_>>();
        ensure!(parts.len() >= 3, "Kütüphane adı");
        parts.remove(2);
        if !seen.insert(parts.join(":")) {
            continue;
        }
        let mut d = lib["downloads"]["artifact"].clone();
        if d.is_null() {
            let path = maven(name)?;
            let base = lib["url"]
                .as_str()
                .unwrap_or("https://libraries.minecraft.net/")
                .trim_end_matches('/');
            d = json!({"path":path,"url":format!("{base}/{path}"),"sha1":lib["sha1"],"size":lib["size"]})
        }
        let p = rel(&libs, text(&d["path"]))?;
        enqueue(&mut list, p.clone(), &d, repair)?;
        cp.push(p);
    }
    enqueue(&mut list, jar.clone(), &v["downloads"]["client"], repair)?;
    cp.push(jar);
    let index = &v["assetIndex"];
    let key = clean(text(&index["id"]))?;
    let ip = assets.join(format!("indexes/{key}.json"));
    if !ip.exists() || repair {
        fetch(s, text(&index["url"]), &ip, text(&index["sha1"]))?
    }
    let idx = read_json(&ip)?;
    let objects = idx["objects"].as_object().context("Asset index")?;
    let mut hashes = HashSet::new();
    for obj in objects.values() {
        let h = text(&obj["hash"]);
        ensure!(
            h.len() == 40 && h.bytes().all(|x| x.is_ascii_hexdigit()),
            "Asset hash"
        );
        if hashes.insert(h) {
            let path = format!("{}/{h}", &h[..2]);
            enqueue(
                &mut list,
                assets.join("objects").join(&path),
                &json!({"url":format!("https://resources.download.minecraft.net/{path}"),"size":obj["size"],"sha1":h}),
                repair,
            )?
        }
    }
    let log = &v["logging"]["client"];
    let mut jvm = arguments(&v["arguments"]["jvm"]);
    jvm.extend(arguments(&child["arguments"]["jvm"]));
    if let Some(arg) = log["argument"].as_str() {
        let path = assets
            .join("log_configs")
            .join(clean(text(&log["file"]["id"]))?);
        enqueue(&mut list, path.clone(), &log["file"], repair)?;
        jvm.push(arg.replace("${path}", &path.to_string_lossy()));
    }
    jobs(s, list)?;
    for path in native_jars {
        let mut z = zip::ZipArchive::new(fs::File::open(path)?)?;
        for j in 0..z.len() {
            let mut f = z.by_index(j)?;
            let name = f.name().to_owned();
            if name.ends_with(".dll") {
                let dst = natives.join(clean(name.rsplit('/').next().unwrap())?);
                if !dst.exists() || repair {
                    let mut buf = vec![];
                    f.read_to_end(&mut buf)?;
                    save(&dst, &buf)?
                }
            }
        }
    }
    if idx["virtual"] == true {
        for (name, obj) in objects {
            let h = text(&obj["hash"]);
            let dst = rel(&assets.join("virtual/legacy"), name)?;
            if !dst.exists() {
                fs::create_dir_all(dst.parent().unwrap())?;
                fs::copy(assets.join("objects").join(&h[..2]).join(h), dst)?;
            }
        }
    }
    let classpath = std::env::join_paths(cp)?.to_string_lossy().into_owned();
    let token = text(&user["access_token"]);
    let props = json!({
 "auth_player_name":user["name"],"auth_uuid":user["id"],"auth_access_token":token,"auth_session":token,
 "version_name":id,"game_directory":gd,"assets_root":assets,"assets_index_name":key,"user_type":if token=="0"{"legacy"}else{"msa"},
 "version_type":"release","natives_directory":natives,"launcher_name":"Corbel","launcher_version":"3.0.0","classpath":classpath,
 "library_directory":libs,"classpath_separator":";","game_assets":assets.join("virtual/legacy"),"clientid":"","auth_xuid":"","user_properties":"{}","resolution_width":"854","resolution_height":"480"});
    let expand = |mut arg: String| {
        for (k, val) in props.as_object().unwrap() {
            arg = arg.replace(&format!("${{{k}}}"), text(val))
        }
        arg
    };
    let mut cmd = Command::new(java);
    cmd.current_dir(gd)
        .creation_flags(0x08000000)
        .stdin(Stdio::null());
    let ram = i["ram"].as_u64().unwrap_or(4096).clamp(1024, 32768);
    cmd.arg(format!("-Xmx{ram}M"))
        .arg(format!("-Xms{}M", ram.min(2048)));
    if !jvm.iter().any(|v| v == "-cp" || v == "-classpath") {
        cmd.arg(format!("-Djava.library.path={}", natives.display()))
            .arg("-cp")
            .arg(classpath);
    }
    if i["loader"] == "fabric" {
        if let Ok((ipc_url, ipc_token)) = coop::ensure_mod_ipc(s) {
            cmd.arg(format!("-Dcorbel.coop.url={ipc_url}"))
                .arg(format!("-Dcorbel.coop.token={ipc_token}"))
                .arg(format!("-Dcorbel.coop.version={mc}"));
        }
    }
    cmd.args(jvm.into_iter().map(expand));
    cmd.arg(
        child["mainClass"]
            .as_str()
            .or(v["mainClass"].as_str())
            .context("Minecraft mainClass")?,
    );
    if let Some(old) = child["minecraftArguments"]
        .as_str()
        .or(v["minecraftArguments"].as_str())
    {
        cmd.args(old.split_whitespace().map(|v| expand(v.into())));
    } else {
        cmd.args(
            arguments(&v["arguments"]["game"])
                .into_iter()
                .chain(arguments(&child["arguments"]["game"]))
                .map(expand),
        );
    }
    if !server.is_empty() {
        ensure!(
            server.len() < 256
                && server
                    .bytes()
                    .all(|x| x.is_ascii_alphanumeric() || b".:-_[]".contains(&x)),
            "Sunucu adresi hatalı"
        );
        cmd.arg("--quickPlayMultiplayer").arg(server);
    }
    Ok(cmd)
}
pub fn launch(s: Shared, id: &str, b: &Value) -> Result<Value> {
    {
        let job = s.fps.lock().map_err(|_| anyhow::anyhow!("FPS"))?;
        ensure!(
            job["status"] != "running" || job["instance"] != id,
            "FPS kurulumu sürüyor"
        );
    }
    let i = s.instance(id)?;
    let id = id.to_string();
    let gd = s.gd(&id)?;
    let repair = b["repair"] == true;
    let server = text(&b["quick_play_server"]).to_owned();
    {
        let mut l = s.live.lock().unwrap();
        ensure!(
            l.preparing.is_none() && !l.running.contains(&id),
            "Oyun zaten çalışıyor"
        );
        l.preparing = Some(id.clone());
        l.status = "Minecraft hazırlanıyor".into();
    }
    thread::spawn(move || {
        let result = (|| -> Result<()> {
            fs::create_dir_all(&gd)?;
            let user = account::current(&s)?;
            if i["loader"] == "fabric" {
                let mc = text(&i["mc_version"]);
                let tag = match mc.split('.').take(2).collect::<Vec<_>>().join(".").as_str() {
                    "1.21" => "1.21.x",
                    "26.1" => "26",
                    "26.2" => "26.2",
                    "26.3" => "26.3",
                    _ => mc,
                };
                let name = format!("corbeltag-{}.jar", clean(tag)?);
                let src = s.base.join("mods").join(&name);
                if src.is_file() {
                    save(&gd.join("mods").join(name), &fs::read(src)?)?
                }
            }
            let mut cmd = prepare(&s, &i, &gd, repair, &server, &user)?;
            let mut child = cmd.stdout(Stdio::piped()).stderr(Stdio::piped()).spawn()?;
            let start = std::time::Instant::now();
            {
                let mut l = s.live.lock().unwrap();
                l.preparing = None;
                l.running.push(id.clone());
                l.status = "Minecraft çalışıyor".into();
                l.progress = 0.;
            }
            let _ = s.change(&id, |i| i["last_played"] = json!(now()));
            let pipes: Vec<Box<dyn Read + Send>> = vec![
                Box::new(child.stdout.take().unwrap()),
                Box::new(child.stderr.take().unwrap()),
            ];
            for pipe in pipes {
                let app = s.clone();
                let token = text(&user["access_token"]).to_string();
                thread::spawn(move || {
                    for line in BufReader::new(pipe).lines().map_while(Result::ok) {
                        if !line.to_lowercase().contains("accesstoken") && !line.contains("corbel.coop.token")
                            && (token == "0" || !line.contains(&token))
                        {
                            app.log(line);
                        }
                    }
                });
            }
            let code = child.wait();
            if i["loader"] == "fabric" { s.world.lock().unwrap().stop(); }
            let code = code?;
            s.change(&id, |i| {
                i["play_seconds"] =
                    json!(i["play_seconds"].as_u64().unwrap_or(0) + start.elapsed().as_secs());
                i["sessions"] = json!(i["sessions"].as_u64().unwrap_or(0) + 1);
            })?;
            ensure!(code.success(), "Minecraft kapandı: {code}");
            Ok(())
        })();
        if let Err(e) = &result {
            s.log(format!("{e:#}"))
        }
        let mut l = s.live.lock().unwrap();
        if l.preparing.as_ref() == Some(&id) {
            l.preparing = None;
        }
        l.running.retain(|x| x != &id);
        if l.preparing.is_none() {
            l.progress = 0.;
            l.status = if result.is_err() {
                "Hata, konsola bak"
            } else if l.running.is_empty() {
                "Hazır"
            } else {
                "Minecraft çalışıyor"
            }
            .into();
        }
    });
    Ok(json!({"ok":true}))
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn paths() {
        assert!(rel(Path::new("test"), "../bad").is_err());
        assert!(rel(Path::new("test"), "C:/x").is_err());
        assert_eq!(maven("a.b:c:1:n").unwrap(), "a/b/c/1/c-1-n.jar");
    }
    #[test]
    fn rules() {
        assert!(!allowed(&json!([{"action":"allow","os":{"name":"linux"}}])));
        assert!(!allowed(
            &json!([{"action":"allow","features":{"is_demo_user":true}}])
        ));
        assert!(allowed(
            &json!([{"action":"allow","os":{"name":"windows"}}])
        ));
    }
}
#[test]
#[ignore = "uses an installed Fabric and starts a temporary game"]
fn smoke_fabric() -> Result<()> {
    let temp = tempfile::tempdir()?;
    let mut s = State::new(temp.path().to_owned(), true)?;
    Arc::get_mut(&mut s).unwrap().mc =
        PathBuf::from(std::env::var_os("APPDATA").unwrap()).join(".minecraft");
    let gd = if std::env::var_os("CORBEL_TEST_BOOST").is_some() {
        let job = market::fps(&s, true, &json!({}))?;
        for _ in 0..120 {
            thread::sleep(Duration::from_secs(1));
            let st = market::fps(&s, false, &Value::Null)?;
            if st["status"] != "running" {
                println!("{}", st["message"]);
                ensure!(st["status"] == "done", "{st}");
                break;
            }
        }
        ensure!(
            market::fps(&s, false, &Value::Null)?["status"] == "done",
            "FPS kurulumu zaman aşımı"
        );
        s.gd(text(&job["instance"]))?
    } else {
        temp.path().join("game")
    };
    fs::create_dir_all(&gd)?;
    let i = json!({"loader":"fabric","mc_version":"1.21.11","ram":2048});
    let user =
        json!({"name":"CorbelTest","id":"f2d28f0079a34998ad77a00868f659a0","access_token":"0"});
    let mut cmd = prepare(&s, &i, &gd, false, "", &user)?;
    ensure!(
        !cmd.get_args().any(|a| a.to_string_lossy().contains("${")),
        "Eksik parametre"
    );
    let file = temp.path().join("out.txt");
    let mut child = cmd
        .stdout(fs::File::create(&file)?)
        .stderr(Stdio::piped())
        .spawn()?;
    for _ in 0..150 {
        thread::sleep(Duration::from_secs(1));
        if let Some(code) = child.try_wait()? {
            let output = child.wait_with_output()?;
            bail!(
                "Early exit {code}: {} {}",
                String::from_utf8_lossy(&output.stderr)
                    .chars()
                    .take(450)
                    .collect::<String>(),
                fs::read_to_string(&file)?
                    .lines()
                    .rev()
                    .take(8)
                    .collect::<Vec<_>>()
                    .join(" ")
            )
        }
        let log = fs::read_to_string(&file).unwrap_or_default();
        if log.contains("textures/atlas/")
            || log.contains("Created:") && log.contains("Sound engine started")
        {
            child.kill()?;
            child.wait()?;
            println!("Fabric client reached texture atlas initialization");
            return Ok(());
        }
    }
    let _ = child.kill();
    let _ = child.wait();
    bail!(
        "Timeout: {}",
        fs::read_to_string(file)?
            .lines()
            .rev()
            .take(6)
            .collect::<Vec<_>>()
            .join(" ")
    )
}
