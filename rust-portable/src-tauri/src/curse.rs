use super::*;
use game::array;
use sha1::{Digest, Sha1};
fn get(s: &State, path: &str, params: &Map) -> Result<Value> {
    let secret = account::protect(
        &fs::read(s.home.join("cf_key.bin")).context("CurseForge anahtarını kaydet")?,
        false,
    )?;
    request(s, path, params, &secret)
}
fn request(s: &State, path: &str, params: &Map, key: &[u8]) -> Result<Value> {
    Ok(s.client
        .get(format!("https://api.curseforge.com/v1/{path}"))
        .query(params)
        .header("x-api-key", key)
        .send()?
        .error_for_status()?
        .json()?)
}
fn id(v: &Value) -> Result<u64> {
    v.as_u64()
        .or_else(|| text(v).parse().ok())
        .context("CurseForge kimliği")
}
fn filters(s: &State, inst: &str, kind: &str) -> Result<Map> {
    let mut q = Map::from([("pageSize".into(), "50".into())]);
    if !inst.is_empty() && kind != "modpack" {
        let i = s.instance(inst)?;
        q.insert("gameVersion".into(), text(&i["mc_version"]).into());
        if kind == "mod" {
            q.insert(
                "modLoaderType".into(),
                match text(&i["loader"]) {
                    "fabric" => "4",
                    "forge" => "1",
                    _ => bail!("Mod için Fabric veya Forge seçin"),
                }
                .into(),
            );
        }
    }
    Ok(q)
}
fn project(p: &Value, kind: &str) -> Value {
    json!({"project_id":p["id"].to_string(),"type":kind,"title":p["name"],"description":p["summary"],"icon":p["logo"]["thumbnailUrl"],"author":p["authors"][0]["name"],"downloads":p["downloadCount"],"url":p["links"]["websiteUrl"],"gallery":array(&p["screenshots"]).iter().map(|x|&x["url"]).collect::<Vec<_>>()})
}
fn search(s: &State, q: &Map) -> Result<Value> {
    let val = |k: &str| q.get(k).map(String::as_str).unwrap_or("");
    let kind = val("type");
    let mut params = filters(s, val("instance"), kind)?;
    let class = match kind {
        "mod" => "6",
        "modpack" => "4471",
        "resourcepack" => "12",
        "shader" => "6552",
        "world" => "17",
        _ => bail!("İçerik türü"),
    };
    for (k, v) in [
        ("gameId", "432"),
        ("classId", class),
        ("index", val("offset")),
        ("searchFilter", val("q")),
        ("sortOrder", "desc"),
        (
            "sortField",
            match val("sort") {
                "downloads" => "6",
                "updated" => "3",
                "newest" => "11",
                _ => "1",
            },
        ),
    ] {
        params.insert(k.into(), v.into());
    }
    if !val("mc").is_empty() && val("mc") != "all" {
        params.insert("gameVersion".into(), val("mc").into());
    }
    let r = get(s, "mods/search", &params)?;
    Ok(
        json!({"total":r["pagination"]["totalCount"],"hits":array(&r["data"]).iter().map(|p|project(p,kind)).collect::<Vec<_>>()}),
    )
}
fn files(s: &State, p: u64, inst: &str, kind: &str) -> Result<Value> {
    get(s, &format!("mods/{p}/files"), &filters(s, inst, kind)?)
}
fn info(s: &State, q: &Map) -> Result<Value> {
    let val = |k: &str| q.get(k).map(String::as_str).unwrap_or("");
    let p = val("project_id")
        .parse::<u64>()
        .or_else(|_| val("id").parse())?;
    let kind = val("type");
    let mut out = project(&get(s, &format!("mods/{p}"), &Map::new())?["data"], kind);
    out["body"] = out["description"].clone();
    out["body_format"] = json!("markdown");
    let all = files(s, p, val("instance"), kind)?;
    out["versions"]=json!(array(&all["data"]).iter().map(|v|json!({"id":v["id"],"name":v["displayName"],"filename":v["fileName"],"date":v["fileDate"],"downloads":v["downloadCount"],"size":v["fileLength"],"game_versions":v["gameVersions"]})).collect::<Vec<_>>());
    Ok(out)
}
fn download(s: &State, file: &Value) -> Result<Vec<u8>> {
    let url =
        url::Url::parse(text(&file["downloadUrl"])).context("Yazar manuel indirme istiyor")?;
    ensure!(
        url.scheme() == "https" && url.host_str().is_some_and(|h| h.ends_with(".forgecdn.net")),
        "CurseForge CDN"
    );
    let hash = array(&file["hashes"])
        .iter()
        .find(|x| x["algo"] == 1)
        .context("SHA-1 eksik")?;
    let mut data = vec![];
    s.client
        .get(url)
        .send()?
        .error_for_status()?
        .take(268435457)
        .read_to_end(&mut data)?;
    ensure!(
        data.len() <= 268435456 && format!("{:x}", Sha1::digest(&data)) == hash["value"],
        "Dosya doğrulanamadı"
    );
    Ok(data)
}
fn install(s: &State, b: &Value) -> Result<Value> {
    let inst = text(&b["instance"]);
    let kind = text(&b["type"]);
    s.instance(inst)?;
    let dir = s.gd(inst)?.join(library::folder(kind)?);
    let mut stack = vec![(id(&b["project_id"])?, id(&b["version_id"]).ok())];
    let mut seen = std::collections::HashSet::new();
    let mut names = vec![];
    while let Some((p, version)) = stack.pop() {
        if !seen.insert(p) {
            continue;
        }
        ensure!(seen.len() <= 64, "Bağımlılık sınırı");
        let list = files(s, p, inst, kind)?;
        let f = array(&list["data"])
            .iter()
            .find(|x| version.is_none_or(|v| x["id"] == v))
            .context("Uyumlu dosya yok")?;
        let name = clean(text(&f["fileName"]))?;
        if kind == "world" {
            return market::world(&dir, name, download(s, f)?);
        }
        ensure!(
            name.ends_with(if kind == "mod" { ".jar" } else { ".zip" }),
            "Geçersiz uzantı"
        );
        if kind == "mod" {
            for dep in array(&f["dependencies"]) {
                if dep["relationType"] == 3 {
                    stack.push((id(&dep["modId"])?, None));
                }
            }
        }
        if !dir.join(name).exists() {
            let bytes = download(s, f)?;
            save(&dir.join(name), &bytes)?;
            names.push(name.to_string())
        }
    }
    Ok(json!({"installed":names,"skipped":names.is_empty()}))
}
pub fn route(s: &State, p: &str, q: &Map, b: &Value) -> Result<Value> {
    match p {
        "curseforge/key" => {
            let key = text(&b["key"]).trim();
            let file = s.home.join("cf_key.bin");
            if key.is_empty() {
                if file.is_file() {
                    fs::remove_file(file)?
                }
            } else {
                request(s, "games/432", &Map::new(), key.as_bytes())?;
                save(&file, &account::protect(key.as_bytes(), true)?)?;
            }
            Ok(json!({"ok":true}))
        }
        "curseforge/search" => search(s, q),
        "project/info" => info(s, q),
        "curseforge/install" | "project/version" => install(s, b),
        _ => bail!("CurseForge işlemi"),
    }
}
pub fn pack(s: &State, b: &Value) -> Result<Value> {
    let p = id(&b["project_id"])?;
    let mut params = Map::new();
    if !text(&b["mc_version"]).is_empty() {
        params.insert("gameVersion".into(), text(&b["mc_version"]).into());
    }
    let list = get(s, &format!("mods/{p}/files"), &params)?;
    let data = download(s, &list["data"][0])?;
    let mut z = zip::ZipArchive::new(std::io::Cursor::new(data))?;
    let index: Value = serde_json::from_reader(z.by_name("manifest.json")?.take(8000000))?;
    let mc = &index["minecraft"];
    let spec = text(&mc["modLoaders"][0]["id"]);
    let (loader, version) = spec.split_once('-').context("Paket yükleyicisi")?;
    ensure!(
        matches!(loader, "fabric" | "forge"),
        "Paket yükleyicisi desteklenmiyor"
    );
    let tmp = tempfile::tempdir_in(&s.home)?;
    let files = index["files"].as_array().context("Paket listesi")?;
    ensure!(files.len() <= 2000 && z.len() < 20000, "Paket çok büyük");
    for (i, f) in files.iter().enumerate() {
        if f["required"] == false {
            continue;
        }
        let project = id(&f["projectID"])?;
        let file = id(&f["fileID"])?;
        let row = get(s, &format!("mods/{project}/files/{file}"), &Map::new())?;
        let name = clean(text(&row["data"]["fileName"]))?;
        let dir = if name.ends_with(".jar") {
            "mods"
        } else if name.ends_with(".zip") {
            "resourcepacks"
        } else {
            bail!("Desteklenmeyen dosya")
        };
        save(
            &tmp.path().join(dir).join(name),
            &download(s, &row["data"])?,
        )?;
        s.live.lock().unwrap().job = json!({"state":"running","message":format!("CurseForge · {} / {}",i+1,files.len()),"progress":(i+1) as f64/files.len() as f64});
    }
    let mut size = 0;
    let prefix = format!(
        "{}/",
        clean(index["overrides"].as_str().unwrap_or("overrides"))?
    );
    for j in 0..z.len() {
        let mut entry = z.by_index(j)?;
        if entry.is_dir() {
            continue;
        }
        if let Some(name) = entry.name().strip_prefix(&prefix) {
            let path = market::pack_path(tmp.path(), name)?;
            let mut bytes = vec![];
            entry.by_ref().take(67108865).read_to_end(&mut bytes)?;
            size += bytes.len();
            ensure!(
                bytes.len() <= 67108864 && size <= 536870912,
                "Paket çok büyük"
            );
            save(&path, &bytes)?;
        }
    }
    let inst = library::create_staged(
        s,
        &json!({"name":b["name"],"mc_version":mc["version"],"loader":loader,"fabric_version":if loader=="fabric"{version}else{""}}),
        Some(tmp),
    )?;
    Ok(json!({"state":"done","instance":inst["id"],"progress":1,"message":"Paket kuruldu"}))
}
