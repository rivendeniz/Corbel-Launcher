use super::*;
use base64::{engine::general_purpose::STANDARD, Engine};
use game::array;
fn key() -> String {
    Uuid::new_v4().simple().to_string()[..10].to_string()
}
pub fn png(b: &Value) -> Result<Vec<u8>> {
    let bytes = STANDARD.decode(
        text(&b["data_url"])
            .split_once(',')
            .context("PNG gerekli")?
            .1,
    )?;
    ensure!(bytes.starts_with(b"\x89PNG\r\n\x1a\n"), "PNG gerekli");
    Ok(bytes)
}
pub fn image(s: &State, path: &str) -> Result<Option<PathBuf>> {
    let p: Vec<_> = path.trim_start_matches('/').split('/').collect();
    Ok(Some(match p.as_slice() {
        ["skinlib", file] => s.home.join("skinlib").join(clean(file)?),
        ["skin", file] => profile_skin::resolve(s, file, false)?,
        ["account-skin", file] => profile_skin::resolve(s, file, true)?,
        ["instance-icon", name] => s.gd(name.trim_end_matches(".png"))?.join("icon.png"),
        ["screenshot", id, file] => {
            let name = url::form_urlencoded::parse(file.as_bytes())
                .next()
                .context("Ekran görüntüsü")?
                .0;
            s.gd(id)?.join("screenshots").join(clean(&name)?)
        }
        _ => return Ok(None),
    }))
}
pub fn folder(kind: &str) -> Result<&'static str> {
    Ok(match kind {
        "mod" | "mods" => "mods",
        "resourcepack" | "resourcepacks" => "resourcepacks",
        "shader" | "shaders" => "shaderpacks",
        "world" | "worlds" => "saves",
        "screenshots" => "screenshots",
        _ => bail!("İçerik tipi"),
    })
}
fn files(gd: &Path, k: &str) -> Result<Vec<Value>> {
    let mut rows = vec![];
    for entry in fs::read_dir(gd.join(folder(k)?))
        .into_iter()
        .flatten()
        .flatten()
    {
        let name = entry.file_name().to_string_lossy().into_owned();
        let filename = name.trim_end_matches(".disabled");
        let ext = filename.to_lowercase();
        let modified = entry
            .metadata()?
            .modified()?
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap_or_default()
            .as_secs();
        let size = entry.metadata()?.len();
        if k == "worlds" {
            if entry.path().join("level.dat").is_file() {
                rows.push(
                    json!({"title":name,"folder":name,"modified":modified,"last_played":modified}),
                )
            }
        } else if k == "screenshots" {
            if ext.ends_with(".png") || ext.ends_with(".jpg") {
                rows.push(json!({"file":name,"modified":modified,"size":size}))
            }
        } else if (k == "mods" && ext.ends_with(".jar") && !ext.starts_with("corbeltag-"))
            || (k != "mods" && ext.ends_with(".zip"))
        {
            rows.push(json!({"filename":filename,"title":filename,"enabled":name==filename,"size":size,"modified":modified}))
        }
    }
    Ok(rows)
}
fn jar_logo(path: &Path) -> Result<String> {
    let mut archive = zip::ZipArchive::new(fs::File::open(path)?)?;
    let mut names = Vec::<String>::new();
    if let Ok(file) = archive.by_name("fabric.mod.json") {
        if let Ok(meta) = serde_json::from_reader::<_, Value>(file.take(262144)) {
            let icon = &meta["icon"];
            if let Some(map) = icon.as_object() {
                if let Some((_, name)) = map
                    .iter()
                    .min_by_key(|(k, _)| k.parse::<u32>().unwrap_or_default().abs_diff(128))
                {
                    names.push(text(name).to_owned());
                }
            } else if let Some(name) = icon.as_str() {
                names.push(name.to_owned())
            }
        }
    }
    for manifest in ["META-INF/mods.toml", "META-INF/neoforge.mods.toml"] {
        if let Ok(file) = archive.by_name(manifest) {
            let mut raw = String::new();
            file.take(262144).read_to_string(&mut raw)?;
            for line in raw.lines() {
                if let Some(("logoFile", value)) =
                    line.split_once('=').map(|(k, v)| (k.trim(), v.trim()))
                {
                    names.push(value.trim_matches('"').to_string());
                }
            }
        }
    }
    for manifest in ["quilt.mod.json", "mcmod.info"] {
        if let Ok(file) = archive.by_name(manifest) {
            if let Ok(meta) = serde_json::from_reader::<_, Value>(file.take(262144)) {
                let legacy = if meta.is_array() { &meta[0] } else { &meta };
                for field in [
                    &meta["quilt_loader"]["metadata"]["icon"],
                    &legacy["logoFile"],
                    &meta["modList"][0]["logoFile"],
                ] {
                    if let Some(path) = field.as_str() {
                        names.push(path.into());
                    }
                    if let Some(map) = field.as_object() {
                        names.extend(map.values().filter_map(Value::as_str).map(str::to_owned));
                    }
                }
            }
        }
    }
    names.extend(["icon.png", "logo.png", "pack.png"].map(String::from));
    names.extend(
        archive
            .file_names()
            .filter(|path| {
                let lower = path.to_ascii_lowercase();
                let file = lower.rsplit('/').next().unwrap_or_default();
                lower.ends_with(".png")
                    && (file == "logo.png"
                        || file == "icon.png"
                        || file.ends_with("-icon.png")
                        || file.ends_with("_logo.png")
                        || file.ends_with("_icon.png")
                        || file.ends_with("-logo.png"))
            })
            .take(12)
            .map(str::to_owned),
    );
    for name in names {
        if let Ok(mut f) = archive.by_name(name.trim_start_matches('/')) {
            if f.size() > 524288 {
                continue;
            }
            let mut buf = vec![];
            f.by_ref().take(524289).read_to_end(&mut buf)?;
            if buf.len() >= 24
                && buf.len() <= 524288
                && buf.starts_with(b"\x89PNG\r\n\x1a\n")
                && [16, 20].iter().all(|&start| {
                    u32::from_be_bytes([buf[start], buf[start + 1], buf[start + 2], buf[start + 3]])
                        <= 2048
                })
            {
                return Ok(format!("data:image/png;base64,{}", STANDARD.encode(buf)));
            }
        }
    }
    bail!("Logo yok")
}
fn content_rows(gd: &Path, kind: &str) -> Result<Vec<Value>> {
    let mut rows = files(gd, kind)?;
    let mut budget = 16777216;
    for row in &mut rows {
        let file = text(&row["filename"]);
        if file.is_empty() {
            continue;
        }
        let suffix = if row["enabled"] == false {
            ".disabled"
        } else {
            ""
        };
        let path = gd.join(folder(kind)?).join(format!("{file}{suffix}"));
        if budget > 0 {
            if let Ok(icon) = jar_logo(&path) {
                if icon.len() <= budget {
                    budget -= icon.len();
                    row["icon"] = json!(icon);
                    continue;
                }
            } else {
                continue;
            }
        }
        row["lazy_icon"] = json!(true);
    }
    Ok(rows)
}
#[test]
#[ignore = "Local mod library"]
fn installed_logos() -> Result<()> {
    let dir = PathBuf::from(std::env::var_os("USERPROFILE").context("home")?)
        .join(".corbel-tauri/instances");
    let mut total = 0;
    let mut logos = 0;
    for e in fs::read_dir(dir)? {
        for row in content_rows(&e?.path(), "mods")? {
            total += 1;
            if row["icon"].is_string() {
                logos += 1
            }
        }
    }
    println!("logos {logos}/{total}");
    ensure!(logos > 0, "Logo yok");
    Ok(())
}
type Nbt = HashMap<String, fastnbt::Value>;
fn servers(gd: &Path, action: &str, b: &Value) -> Result<Value> {
    use fastnbt::Value as N;
    let p = gd.join("servers.dat");
    let mut root: Nbt = if p.is_file() {
        let mut data = fs::read(&p)?;
        if data.starts_with(&[31, 139]) {
            let mut raw = vec![];
            flate2::read::GzDecoder::new(&data[..])
                .take(8388608)
                .read_to_end(&mut raw)?;
            data = raw
        }
        fastnbt::from_bytes(&data)?
    } else {
        HashMap::new()
    };
    let N::List(list) = root.entry("servers".into()).or_insert(N::List(vec![])) else {
        bail!("Sunucu listesi bozuk")
    };
    if action == "add" {
        let addr = text(&b["address"]).trim();
        ensure!(
            !addr.is_empty() && addr.len() < 256 && !addr.contains(char::is_whitespace),
            "Geçersiz adres"
        );
        list.push(N::Compound(HashMap::from([
            ("name".into(), N::String(text(&b["name"]).into())),
            ("ip".into(), N::String(addr.into())),
        ])));
    } else if action == "delete" {
        let n = b["index"].as_u64().context("Sunucu yok")? as usize;
        ensure!(n < list.len(), "Sunucu yok");
        list.remove(n);
    }
    let mut items = vec![];
    for (index, entry) in list.iter().enumerate() {
        if let N::Compound(row) = entry {
            let val = |k: &str| match row.get(k) {
                Some(N::String(s)) => s.as_str(),
                _ => "",
            };
            items.push(json!({"name":val("name"),"address":val("ip"),"source_index":index}));
        }
    }
    if matches!(action, "add" | "delete") {
        save(&p, &fastnbt::to_bytes(&root)?)?
    }
    Ok(json!({"items":items}))
}
fn public(s: &State, mut i: Value) -> Result<Value> {
    let gd = s.gd(text(&i["id"]))?;
    let mut counts = json!({});
    for k in ["mods", "resourcepacks", "shaders", "worlds", "screenshots"] {
        counts[k] = json!(files(&gd, k)?.len())
    }
    counts["servers"] = json!(servers(&gd, "", &Value::Null)
        .map(|v| array(&v["items"]).len())
        .unwrap_or(0));
    i["counts"] = counts;
    Ok(i)
}
pub fn create(s: &State, b: &Value) -> Result<Value> {
    create_staged(s, b, None)
}
pub fn create_staged(s: &State, b: &Value, stage: Option<tempfile::TempDir>) -> Result<Value> {
    let id = key();
    let mc = clean(text(&b["mc_version"]))?;
    let loader = b["loader"].as_str().unwrap_or("vanilla");
    ensure!(
        matches!(loader, "fabric" | "forge" | "optifine" | "vanilla")
            && mc
                .bytes()
                .all(|b| b.is_ascii_alphanumeric() || b"._-".contains(&b)),
        "Profil geçersiz"
    );
    let name = text(&b["name"]).trim();
    ensure!(
        !name.is_empty() && name.chars().count() <= 64,
        "Profil adı geçersiz"
    );
    let i = json!({"fabric_version":b["fabric_version"],"id":id,"name":name,"mc_version":mc,"loader":loader,"ram":4096,"color":b["color"].as_u64().unwrap_or(0)%8,"icon_key":b["icon_key"].as_str().unwrap_or("diamond"),"created":now(),"last_played":0,"custom_icon":false,"icon_rev":0});
    if let Some(tmp) = stage {
        fs::rename(tmp.path(), s.gd(&id)?)?;
    } else {
        fs::create_dir_all(s.gd(&id)?)?;
    }
    s.edit("instances.json", json!([]), |v| {
        v.as_array_mut().context("Liste")?.push(i.clone());
        Ok(())
    })?;
    Ok(i)
}
pub fn archive(s: &State, p: &Path) -> Result<()> {
    let dir = s.home.join("trash").join(key());
    fs::create_dir_all(&dir)?;
    fs::rename(p, dir.join(p.file_name().context("Dosya")?))?;
    Ok(())
}
fn profile(s: &Shared, id: &str, act: &str, post: bool, q: &Map, b: &Value) -> Result<Value> {
    let inst = s.instance(id)?;
    let gd = s.gd(id)?;
    let k = q.get("type").map(String::as_str).unwrap_or("mods");
    let busy = {
        let l = s.live.lock().unwrap();
        l.running.iter().any(|x| x == id) || l.preparing.as_deref() == Some(id)
    };
    match (post, act) {
        (true, "launch") => return game::launch(s.clone(), id, b),
        (true, "update" | "icon" | "icon/reset") => {
            if act == "icon" {
                save(&gd.join("icon.png"), &png(b)?)?
            }
            s.change(id, |i| {
                for key in ["name", "color", "icon_key"] {
                    if !b[key].is_null() {
                        i[key] = b[key].clone()
                    }
                }
                if let Some(r) = b["ram"].as_u64() {
                    i["ram"] = json!(r.clamp(1024, 32768))
                }
                if act != "update" || !b["icon_key"].is_null() {
                    i["custom_icon"] = json!(act == "icon");
                    i["icon_rev"] = json!(now());
                }
            })?;
            return Ok(json!({"instance":public(s,s.instance(id)?)?}));
        }
        (true, "delete") => {
            ensure!(!busy, "Oyun açık");
            if gd.exists() {
                archive(s, &gd)?
            }
            s.edit("instances.json", json!([]), |v| {
                v.as_array_mut().context("Liste")?.retain(|x| x["id"] != id);
                Ok(())
            })?;
        }
        (false, "servers") => return servers(&gd, "", b),
        (true, "servers/add" | "servers/delete") => {
            ensure!(!busy, "Oyun açık");
            return servers(&gd, &act[8..], b);
        }
        (true, "servers/favorite") => {
            ensure!(
                array(&servers(&gd, "", b)?["items"])
                    .iter()
                    .any(|x| x["address"] == b["address"]),
                "Sunucu yok"
            );
            let mut fav = array(&inst["favorites"]).to_vec();
            fav.retain(|x| x != &b["address"]);
            if b["enabled"] == true {
                fav.push(b["address"].clone())
            }
            s.change(id, |i| i["favorites"] = json!(fav))?;
            return Ok(json!({"favorites":fav}));
        }
        (false, "content" | "worlds" | "screenshots") => {
            return Ok(
                json!({"items":if act=="content"{content_rows(&gd,k)?}else{files(&gd,act)?},"identifying":false}),
            )
        }
        (false, "content/logo") => {
            ensure!(matches!(k, "mods" | "resourcepacks" | "shaders"), "Tür");
            let file = clean(q.get("filename").context("Dosya")?)?;
            let row = files(&gd, k)?
                .into_iter()
                .find(|r| r["filename"] == file)
                .context("Dosya yok")?;
            let suffix = if row["enabled"] == false {
                ".disabled"
            } else {
                ""
            };
            return Ok(
                json!({"icon":jar_logo(&gd.join(folder(k)?).join(format!("{file}{suffix}"))).ok()}),
            );
        }
        (false, "content/info") => {
            return content_rows(&gd, k)?
                .into_iter()
                .find(|x| x["filename"] == q.get("filename").map(String::as_str).unwrap_or(""))
                .context("Dosya yok")
        }
        (true, "folder" | "worlds/folder" | "screenshots/folder") => {
            let dir = if act == "folder" {
                gd
            } else {
                gd.join(folder(act.split('/').next().unwrap())?)
            };
            fs::create_dir_all(&dir)?;
            Command::new("explorer.exe").arg(dir).spawn()?;
        }
        (true, "content/toggle" | "content/delete") => {
            let kind = text(&b["type"]);
            let file = clean(text(&b["filename"]))?;
            ensure!(
                matches!(kind, "mods" | "resourcepacks" | "shaders")
                    && !file.starts_with("corbeltag-")
                    && files(&gd, kind)?.iter().any(|x| x["filename"] == file),
                "Dosya geçersiz"
            );
            let target = gd.join(folder(kind)?).join(file);
            let off = target.with_file_name(format!("{file}.disabled"));
            let enabled = target.exists();
            let src = if enabled { &target } else { &off };
            if act == "content/delete" {
                archive(s, src)?
            } else {
                let dst = if enabled { &off } else { &target };
                ensure!(!dst.exists(), "Hedef dolu");
                fs::rename(src, dst)?;
                return Ok(json!({"enabled":!enabled}));
            }
        }
        (true, "screenshots/delete" | "worlds/delete") => {
            ensure!(!busy, "Oyun açık");
            let (kind, field) = if act.starts_with("worlds") {
                ("worlds", "folder")
            } else {
                ("screenshots", "file")
            };
            let name = clean(text(&b[field]))?;
            ensure!(
                files(&gd, kind)?.iter().any(|v| v[field] == name),
                "Dosya yok"
            );
            archive(s, &gd.join(folder(kind)?).join(name))?
        }
        _ => bail!("Desteklenmeyen profil işlemi: {act}"),
    }
    Ok(json!({"ok":true}))
}
pub fn route(s: &Shared, path: &str, post: bool, q: &Map, b: &Value) -> Result<Value> {
    if let Some(rest) = path.strip_prefix("instances/") {
        let (id, act) = rest.split_once('/').context("Profil")?;
        return profile(s, id, act, post, q, b);
    }
    match (post, path) {
        (false, "instances") => Ok(
            json!({"instances":array(&s.list()?).iter().cloned().map(|i|public(s,i)).collect::<Result<Vec<_>>>()?}),
        ),
        (true, "instances") => Ok(json!({"instance":public(s,create(s,b)?)?})),
        (false, "skins") => Ok(
            json!({"items":read_json(&s.home.join("skinlib.json")).unwrap_or(json!([])),"active":s.cfg()["skin_active"]}),
        ),
        (false, "friends") => {
            Ok(json!({"friends":read_json(&s.home.join("friends.json")).unwrap_or(json!([]))}))
        }
        _ => bail!("Rust sürümünde henüz kullanılamıyor: {path}"),
    }
}
