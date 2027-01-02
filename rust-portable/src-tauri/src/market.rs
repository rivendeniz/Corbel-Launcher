use super::*;
use game::array;
use sha2::{Digest, Sha512};
const API: &str = "https://api.modrinth.com/v2";
fn ident(id: &str) -> Result<&str> {
    ensure!(
        !id.is_empty()
            && id
                .bytes()
                .all(|c| c.is_ascii_alphanumeric() || b"_-".contains(&c)),
        "Proje kimliği geçersiz"
    );
    Ok(id)
}
fn get(s: &State, path: &str, q: &Map) -> Result<Value> {
    Ok(s.client
        .get(format!("{API}/{path}"))
        .query(q)
        .send()?
        .error_for_status()?
        .json()?)
}
fn field<'a>(q: &'a Map, k: &str) -> &'a str {
    q.get(k).map(String::as_str).unwrap_or_default()
}
fn search(s: &State, q: &Map) -> Result<Value> {
    let kind = field(q, "type");
    let mut facets = vec![vec![format!("project_type:{kind}")]];
    let mut mc = field(q, "mc").to_owned();
    if !field(q, "instance").is_empty() {
        let i = s.instance(field(q, "instance"))?;
        if mc.is_empty() {
            mc = text(&i["mc_version"]).into()
        }
        if kind == "mod" {
            facets.push(vec![format!("categories:{}", text(&i["loader"]))])
        }
    }
    if !mc.is_empty() && mc != "all" {
        facets.push(vec![format!("versions:{mc}")])
    }
    let index = match field(q, "sort") {
        k @ ("downloads" | "updated" | "newest" | "follows") => k,
        _ => "relevance",
    };
    let args = Map::from([
        ("query".into(), field(q, "q").into()),
        (
            "offset".into(),
            field(q, "offset")
                .parse::<u32>()
                .unwrap_or_default()
                .to_string(),
        ),
        ("index".into(), index.into()),
        ("facets".into(), serde_json::to_string(&facets)?),
        ("limit".into(), "20".into()),
    ]);
    let mut r = get(s, "search", &args)?;
    if let Some(hits) = r["hits"].as_array_mut() {
        for hit in hits {
            hit["icon"] = hit["icon_url"].clone();
            hit["url"] = json!(format!(
                "https://modrinth.com/{kind}/{}",
                text(&hit["slug"])
            ));
        }
    }
    Ok(json!({"total":r["total_hits"],"hits":r["hits"]}))
}
fn versions(s: &State, id: &str, mc: &str, loader: &str) -> Result<Value> {
    let mut args = Map::new();
    for (k, v) in [("game_versions", mc), ("loaders", loader)] {
        if !v.is_empty() {
            args.insert(k.into(), json!([v]).to_string());
        }
    }
    get(s, &format!("project/{}/version", ident(id)?), &args)
}
fn primary(v: &Value) -> Result<&Value> {
    let files = array(&v["files"]);
    files
        .iter()
        .find(|f| f["primary"] == true)
        .or_else(|| files.first())
        .context("Dosya bulunamadı")
}
fn info(s: &State, q: &Map) -> Result<Value> {
    ensure!(field(q, "source") == "modrinth", "Modrinth seçin");
    let id = ident(
        q.get("project_id")
            .or_else(|| q.get("id"))
            .context("Proje")?,
    )?;
    let mut p = s.get(&format!("{API}/project/{id}"))?;
    let inst = if field(q, "instance").is_empty() {
        Value::Null
    } else {
        s.instance(field(q, "instance"))?
    };
    let kind = text(&p["project_type"]).to_owned();
    let loader = if kind == "mod" {
        text(&inst["loader"])
    } else {
        ""
    };
    let vs = versions(s, id, text(&inst["mc_version"]), loader)?;
    let mut list = vec![];
    for v in array(&vs) {
        if let Ok(f) = primary(v) {
            let row = json!({"id":v["id"],"name":v["name"],"version":v["version_number"],"filename":f["filename"],"size":f["size"],"date":v["date_published"],"downloads":v["downloads"],"type":v["version_type"],"game_versions":v["game_versions"],"loaders":v["loaders"]});
            if !inst.is_null()
                && library::folder(&kind).is_ok_and(|dir| {
                    s.gd(field(q, "instance"))
                        .is_ok_and(|g| g.join(dir).join(text(&f["filename"])).is_file())
                })
            {
                p["installed"] = row.clone()
            }
            list.push(row);
        }
    }
    p["versions"] = json!(list);
    p["icon"] = p["icon_url"].clone();
    p["type"] = json!(kind);
    p["project_id"] = json!(id);
    p["body_format"] = json!("markdown");
    p["gallery"] = json!(array(&p["gallery"])
        .iter()
        .map(|g| &g["url"])
        .collect::<Vec<_>>());
    Ok(p)
}
fn download(s: &State, url: &str, hash: &str) -> Result<Vec<u8>> {
    ensure!(
        url.starts_with("https://cdn.modrinth.com/") && hash.len() == 128,
        "Güvenilmeyen paket kaynağı"
    );
    let mut bytes = vec![];
    s.client
        .get(url)
        .send()?
        .error_for_status()?
        .take(268435457)
        .read_to_end(&mut bytes)?;
    ensure!(
        bytes.len() <= 268435456 && format!("{:x}", Sha512::digest(&bytes)) == hash,
        "Dosya doğrulanamadı"
    );
    Ok(bytes)
}
fn install(s: &State, b: &Value) -> Result<Value> {
    install_for(s, b, None)
}
fn install_for(s: &State, b: &Value, boost_loader: Option<&str>) -> Result<Value> {
    let id = text(&b["instance"]);
    let i = s.instance(id)?;
    let kind = text(&b["type"]);
    let dir = s.gd(id)?.join(library::folder(kind)?);
    let mc = text(&i["mc_version"]);
    let boost = boost_loader.is_some();
    let loader = if let Some(loader) = boost_loader {
        loader
    } else if kind == "mod" {
        text(&i["loader"])
    } else {
        ""
    };
    let mut pending = vec![(
        text(&b["project_id"]).to_owned(),
        text(&b["version_id"]).to_owned(),
    )];
    let mut seen = std::collections::HashSet::new();
    let mut staged = vec![];
    while let Some((project, version)) = pending.pop() {
        if !seen.insert(project.clone()) {
            continue;
        }
        ensure!(seen.len() <= 64, "Çok fazla bağımlılık");
        let vs = versions(s, &project, mc, loader)?;
        let candidate = array(&vs).iter().find(|v| {
            if version.is_empty() {
                !boost || v["version_type"] == "release"
            } else {
                v["id"] == version
            }
        });
        if boost {
            let known = array(&vs)
                .iter()
                .filter_map(|v| primary(v).ok())
                .filter_map(|f| clean(text(&f["filename"])).ok())
                .collect::<Vec<_>>();
            if known
                .iter()
                .any(|n| dir.join(format!("{n}.disabled")).is_file())
            {
                return Ok(json!({"disabled":true}));
            }
            if known.iter().any(|n| dir.join(n).is_file()) {
                if !version.is_empty()
                    && !candidate
                        .and_then(|v| primary(v).ok())
                        .is_some_and(|f| dir.join(text(&f["filename"])).is_file())
                {
                    bail!("Kurulu bağımlılık sürümü uyuşmuyor")
                }
                continue;
            }
            if candidate.is_none() {
                return Ok(json!({"unavailable":true}));
            }
        }
        let v = candidate.context("Uyumlu sürüm bulunamadı")?;
        let f = primary(v)?;
        let name = clean(text(&f["filename"]))?;
        ensure!(
            name.ends_with(if kind == "mod" { ".jar" } else { ".zip" }),
            "Beklenmeyen dosya türü"
        );
        if kind == "world" {
            return world(
                &dir,
                name,
                download(s, text(&f["url"]), text(&f["hashes"]["sha512"]))?,
            );
        }
        if kind == "mod" {
            for dep in array(&v["dependencies"]) {
                if dep["dependency_type"] == "required" {
                    pending.push((
                        text(&dep["project_id"]).into(),
                        text(&dep["version_id"]).into(),
                    ));
                }
            }
        }
        let path = dir.join(name);
        if !path.exists() {
            let data = download(s, text(&f["url"]), text(&f["hashes"]["sha512"]))?;
            fs::create_dir_all(&dir)?;
            let mut tmp = tempfile::NamedTempFile::new_in(&dir)?;
            tmp.write_all(&data)?;
            let old = array(&vs)
                .iter()
                .filter_map(|x| primary(x).ok())
                .filter_map(|x| clean(text(&x["filename"])).ok())
                .map(|n| dir.join(n))
                .filter(|p| p.is_file())
                .collect::<Vec<_>>();
            staged.push((name.to_owned(), tmp, old));
        }
    }
    let mut names = vec![];
    for (name, tmp, old) in staged {
        tmp.persist_noclobber(dir.join(&name))?;
        for p in old {
            if p.is_file() {
                let backup = s.home.join("trash").join(Uuid::new_v4().to_string());
                fs::create_dir_all(&backup)?;
                fs::rename(&p, backup.join(p.file_name().context("Dosya adı")?))?;
            }
        }
        names.push(name);
    }
    Ok(json!({"installed":names,"skipped":names.is_empty()}))
}
pub fn pack_path(root: &Path, name: &str) -> Result<PathBuf> {
    ensure!(
        matches!(
            name.split('/').next(),
            Some(
                "mods"
                    | "config"
                    | "resourcepacks"
                    | "shaderpacks"
                    | "defaultconfigs"
                    | "kubejs"
                    | "scripts"
            )
        ) || name == "options.txt",
        "Paket yolu desteklenmiyor: {name}"
    );
    game::rel(root, name)
}
fn pack(s: &State, b: &Value) -> Result<Value> {
    let versions = versions(s, text(&b["project_id"]), text(&b["mc_version"]), "")?;
    let f = primary(&versions[0])?;
    ensure!(
        text(&f["filename"]).ends_with(".mrpack"),
        "Modrinth paket dosyası gerekli"
    );
    let data = download(s, text(&f["url"]), text(&f["hashes"]["sha512"]))?;
    let mut z = zip::ZipArchive::new(std::io::Cursor::new(data))?;
    let index: Value = serde_json::from_reader(z.by_name("modrinth.index.json")?.take(8_000_000))?;
    ensure!(
        index["game"] == "minecraft" && index["formatVersion"] == 1,
        "Geçersiz paket"
    );
    let deps = &index["dependencies"];
    let loader = if deps["fabric-loader"].is_string() {
        "fabric"
    } else if deps["forge"].is_string() {
        "forge"
    } else if deps.as_object().is_some_and(|m| m.len() == 1) {
        "vanilla"
    } else {
        bail!("Paket yükleyicisi desteklenmiyor")
    };
    let tmp = tempfile::tempdir_in(&s.home)?;
    let files = index["files"].as_array().context("Paket listesi")?;
    ensure!(files.len() <= 2000 && z.len() < 20000, "Paket çok büyük");
    for (i, file) in files.iter().enumerate() {
        if file["env"]["client"] == "unsupported" {
            continue;
        }
        let path = pack_path(tmp.path(), text(&file["path"]))?;
        let url = array(&file["downloads"])
            .iter()
            .filter_map(Value::as_str)
            .find(|u| u.starts_with("https://cdn.modrinth.com/"))
            .context("Paket harici indirme gerektiriyor")?;
        let bytes = download(s, url, text(&file["hashes"]["sha512"]))?;
        save(&path, &bytes)?;
        s.live.lock().unwrap().job = json!({"state":"running","progress":(i+1) as f64/files.len() as f64,"message":format!("Paket indiriliyor · {} / {}",i+1,files.len())});
    }
    let mut size = 0;
    for prefix in ["overrides/", "client-overrides/"] {
        for n in 0..z.len() {
            let mut entry = z.by_index(n)?;
            if entry.is_dir() {
                continue;
            }
            if let Some(name) = entry.name().strip_prefix(prefix) {
                let path = pack_path(tmp.path(), name)?;
                let mut bytes = vec![];
                entry.by_ref().take(67108865).read_to_end(&mut bytes)?;
                size += bytes.len();
                ensure!(
                    bytes.len() <= 67108864 && size <= 536870912,
                    "Paket içeriği büyük"
                );
                save(&path, &bytes)?;
            }
        }
    }
    let inst = library::create_staged(
        s,
        &json!({"name":b["name"],"mc_version":deps["minecraft"],"loader":loader,"fabric_version":deps["fabric-loader"]}),
        Some(tmp),
    )?;
    Ok(
        json!({"state":"done","progress":1,"instance":inst["id"],"message":"Paket kuruldu","manual":[],"installed":files.len()}),
    )
}
pub fn route(s: &Shared, path: &str, q: &Map, b: &Value) -> Result<Value> {
    match path {
        "modrinth/search" => search(s, q),
        "project/info" => info(s, q),
        "modrinth/install" => install(s, b),
        "project/version" if b["source"] == "modrinth" => install(s, b),
        "modpack/install" if matches!(text(&b["source"]), "modrinth" | "curseforge") => {
            {
                let mut l = s.live.lock().unwrap();
                ensure!(l.job["state"] != "running", "Kurulum devam ediyor");
                l.job = json!({"state":"running","message":"Paket hazırlanıyor","progress":0});
            }
            let s = s.clone();
            let b = b.clone();
            thread::spawn(move || {
                let result = (if b["source"] == "curseforge" {
                    curse::pack(&s, &b)
                } else {
                    pack(&s, &b)
                })
                .unwrap_or_else(|e| json!({"state":"error","error":e.to_string()}));
                s.live.lock().unwrap().job = result;
            });
            Ok(json!({"ok":true}))
        }
        _ => bail!("Bu işlem için Modrinth seçin"),
    }
}
pub fn fps(s: &Shared, post: bool, b: &Value) -> Result<Value> {
    let mut state = s.fps.lock().map_err(|_| anyhow::anyhow!("FPS"))?;
    if !post {
        return Ok(state.clone());
    }
    ensure!(
        state["status"] != "running",
        "Başka bir FPS kurulumu devam ediyor"
    );
    let target = match b.get("instance") {
        None => "",
        Some(v) => clean(text(v))?,
    };
    let mut profile = if !target.is_empty() {
        s.instance(target)?
    } else {
        let profiles = s.list()?;
        if let Some(p) = array(&profiles).iter().find(|i| {
            i["name"] == "FPS BOOST" && i["mc_version"] == "1.21.11" && i["loader"] == "fabric"
        }) {
            p.clone()
        } else {
            library::create(
                s,
                &json!({"name":"FPS BOOST","mc_version":"1.21.11","loader":"fabric"}),
            )?
        }
    };
    let id = text(&profile["id"]).to_owned();
    let l = s.live.lock().unwrap();
    ensure!(
        !l.running.contains(&id) && l.preparing.as_ref() != Some(&id),
        "Önce bu profildeki oyunu kapatın"
    );
    drop(l);
    let folder = s.gd(&id)?.join("mods");
    let installed = fs::read_dir(&folder)
        .into_iter()
        .flatten()
        .flatten()
        .map(|f| f.file_name().to_string_lossy().to_lowercase())
        .filter(|n| n.ends_with(".jar"))
        .collect::<Vec<_>>();
    ensure!(
        !installed.iter().any(|n| n.starts_with("optifine")),
        "OptiFine ile çakışma riski var. Önce OptiFine modunu devre dışı bırakın."
    );
    let convert = matches!(text(&profile["loader"]), "vanilla" | "optifine");
    if convert {
        ensure!(b["allow_fabric"] == true, "Bu profilde Fabric gerekli");
        ensure!(
            installed.is_empty(),
            "Geçişten önce mods klasöründeki mevcut modları kontrol edin."
        );
        let mc = clean(text(&profile["mc_version"]))?;
        let loaders = s.get(&format!(
            "https://meta.fabricmc.net/v2/versions/loader/{mc}"
        ))?;
        ensure!(!array(&loaders).is_empty(), "Bu sürümde Fabric yok");
        profile["loader"] = json!("fabric");
    }
    let forge = profile["loader"] == "forge";
    ensure!(
        forge || profile["loader"] == "fabric",
        "Yükleyici desteklenmiyor"
    );
    let mut mods = vec![
        ("ferrite-core", "FerriteCore", "Bellek kullanımı"),
        (
            "immediatelyfast",
            "ImmediatelyFast",
            "Arayüz ve parçacık çizimi",
        ),
        (
            "entityculling",
            "Entity Culling",
            "Görünmeyen nesneleri atlar",
        ),
        ("moreculling", "More Culling", "Blok yüzeylerinin çizimi"),
        (
            "badoptimizations",
            "BadOptimizations",
            "İstemci optimizasyonları",
        ),
        ("dynamic-fps", "Dynamic FPS", "Arka planda kaynak tasarrufu"),
        ("particle-core", "Particle Core", "Parçacık yükünü azaltır"),
        ("modernfix", "ModernFix", "Bellek ve yükleme süresi"),
    ];
    if forge {
        if !installed
            .iter()
            .any(|n| n.starts_with("rubidium") || n.starts_with("sodium"))
        {
            mods.insert(0, ("embeddium", "Embeddium", "Grafik işleme"));
        }
        mods.push(("canary", "Canary", "Oyun mantığı"));
    } else {
        mods.insert(0, ("sodium", "Sodium", "Grafik işleme"));
        mods.insert(1, ("lithium", "Lithium", "Oyun mantığı"));
        mods.push(("threadtweak", "ThreadTweak", "İş parçacığı öncelikleri"));
    }
    *state = json!({"instance":id,"name":profile["name"],"loader":profile["loader"],"mc":profile["mc_version"],"status":"running","steps":mods.iter().map(|(slug,title,desc)|json!({"slug":slug,"title":title,"desc":desc,"state":"wait"})).collect::<Vec<_>>()});
    let start = state.clone();
    drop(state);
    let s = s.clone();
    thread::spawn(move || {
        let (mut added, mut present, mut failed) = (0, 0, 0);
        for (i, (slug, _, _)) in mods.iter().enumerate() {
            s.fps.lock().unwrap()["steps"][i]["state"] = json!("installing");
            let result = install_for(
                &s,
                &json!({"type":"mod","instance":id,"project_id":slug}),
                Some(text(&profile["loader"])),
            );
            let mut state = s.fps.lock().unwrap();
            let step = &mut state["steps"][i];
            match result {
                Ok(r) if r["unavailable"] == true => {
                    step["state"] = json!("skip");
                    step["detail"] = json!("Uyumlu kararlı sürüm yok");
                }
                Ok(r) if r["disabled"] == true => {
                    step["state"] = json!("skip");
                    step["detail"] = json!("Devre dışı bırakılmış");
                }
                Ok(r) if r["skipped"] == true => {
                    present += 1;
                    step["state"] = json!("skip");
                    step["detail"] = json!("Zaten kurulu");
                }
                Ok(_) => {
                    added += 1;
                    step["state"] = json!("ok");
                    step["detail"] = json!("Kuruldu");
                }
                Err(e) => {
                    failed += 1;
                    step["state"] = json!("error");
                    step["detail"] = json!(e.to_string());
                }
            }
        }
        let change = convert && added > 0;
        let converted = !change || s.change(&id, |i| i["loader"] = json!("fabric")).is_ok();
        let mut state = s.fps.lock().unwrap();
        state["status"] = json!(if converted && added + present > 0 && failed == 0 {
            "done"
        } else {
            "error"
        });
        state["message"] = json!(if !converted {
            "Fabric profili kaydedilemedi".to_string()
        } else if added + present + failed == 0 {
            "Bu profil için uygun performans modu bulunamadı.".to_string()
        } else {
            format!("{added} kuruldu · {present} zaten kurulu · {failed} hata")
        });
    });
    Ok(start)
}
#[test]
fn boost_guards() -> Result<()> {
    let tmp = tempfile::tempdir()?;
    let s = State::new(tmp.path().into(), true)?;
    for v in [json!("missing"), Value::Null, json!("")] {
        assert!(fps(&s, true, &json!({"instance":v})).is_err());
    }
    assert!(array(&s.list()?).is_empty());
    let p = library::create(
        &s,
        &json!({"name":"Test","mc_version":"1.21.11","loader":"vanilla"}),
    )?;
    let b = json!({"instance":p["id"]});
    assert!(fps(&s, true, &b).is_err());
    s.live
        .lock()
        .unwrap()
        .running
        .push(text(&p["id"]).to_string());
    assert!(fps(&s, true, &json!({"instance":p["id"],"allow_fabric":true})).is_err());
    assert_eq!(s.instance(text(&p["id"]))?["loader"], "vanilla");
    Ok(())
}
#[test]
#[ignore = "Modrinth downloads"]
fn fps_test() -> Result<()> {
    let tmp = tempfile::tempdir()?;
    let s = State::new(tmp.path().into(), true)?;
    let i = library::create(
        &s,
        &json!({"name":"Custom test","mc_version":"1.21.11","loader":"fabric"}),
    )?;
    let st = fps(&s, true, &json!({"instance":i["id"]}))?;
    assert_eq!(st["instance"], i["id"]);
    assert_eq!(array(&s.list()?).len(), 1);
    for _ in 0..120 {
        thread::sleep(Duration::from_secs(1));
        let st = fps(&s, false, &Value::Null)?;
        if st["status"] != "running" {
            ensure!(st["status"] == "done", "{st}");
            return Ok(());
        }
    }
    bail!("timeout")
}
pub fn world(dir: &Path, name: &str, bytes: Vec<u8>) -> Result<Value> {
    let title = clean(name.strip_suffix(".zip").context("ZIP gerekli")?)?;
    let target = dir.join(title);
    ensure!(!target.exists(), "Dünya zaten kurulu");
    let mut archive = zip::ZipArchive::new(std::io::Cursor::new(bytes))?;
    ensure!(archive.len() < 50000, "Dünya çok büyük");
    let prefix = archive
        .file_names()
        .filter(|n| *n == "level.dat" || n.ends_with("/level.dat"))
        .min_by_key(|n| n.len())
        .context("level.dat bulunamadı")?
        .trim_end_matches("level.dat")
        .to_owned();
    fs::create_dir_all(dir)?;
    let tmp = tempfile::tempdir_in(dir)?;
    let mut remaining = 2_147_483_648u64;
    for n in 0..archive.len() {
        let mut f = archive.by_index(n)?;
        if f.is_dir() {
            continue;
        }
        let Some(path) = f.name().strip_prefix(&prefix) else {
            continue;
        };
        let out = game::rel(tmp.path(), path)?;
        fs::create_dir_all(out.parent().context("Dosya yolu")?)?;
        let mut file = fs::File::create_new(out)?;
        let size = std::io::copy(&mut f.by_ref().take(remaining + 1), &mut file)?;
        remaining = remaining
            .checked_sub(size)
            .context("Dünya boyutu 2 GB sınırını aşıyor")?;
    }
    fs::rename(tmp.path(), target)?;
    Ok(json!({"installed":[title],"skipped":false}))
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn safe_pack_paths() {
        let root = Path::new("pack");
        for p in [
            "../a",
            "mods/../a",
            "mods/a:b",
            "mods/a\\b",
            "versions/x.jar",
        ] {
            assert!(pack_path(root, p).is_err())
        }
        assert!(pack_path(root, "mods/test.jar").is_ok());
    }
    #[test]
    fn filters_project_ids() {
        assert!(ident("sodium").is_ok());
        assert!(ident("bad?q").is_err());
    }
    #[test]
    #[ignore = "Modrinth network"]
    fn live_search() -> Result<()> {
        let tmp = tempfile::tempdir()?;
        let s = State::new(tmp.path().into(), true)?;
        let i = library::create(
            &s,
            &json!({"name":"Test","mc_version":"1.21.11","loader":"fabric"}),
        )?;
        let q = Map::from([
            ("q".into(), "sodium".into()),
            ("instance".into(), text(&i["id"]).into()),
            ("type".into(), "mod".into()),
        ]);
        ensure!(!array(&search(&s, &q)?["hits"]).is_empty(), "Arama boş");
        let r = install(
            &s,
            &json!({"project_id":"sodium","type":"mod","instance":i["id"]}),
        )?;
        ensure!(!array(&r["installed"]).is_empty(), "İndirme başarısız");
        Ok(())
    }
}
