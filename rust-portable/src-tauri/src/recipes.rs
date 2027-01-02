use super::*;
use zip::ZipArchive;

fn names(mc: &Path, dir: &Path, id: &str) -> Result<Value> {
    let meta = read_json(&dir.join(format!("{id}.json")))?;
    let key = clean(text(&meta["assetIndex"]["id"]))?;
    let assets = mc.join("assets");
    let index = read_json(&assets.join("indexes").join(format!("{key}.json")))?;
    let hash = text(&index["objects"]["minecraft/lang/tr_tr.json"]["hash"]);
    ensure!(
        hash.len() == 40 && hash.bytes().all(|b| b.is_ascii_hexdigit()),
        "Dil"
    );
    let raw = fs::File::open(assets.join("objects").join(&hash[..2]).join(hash))?;
    let mut lang: Value = serde_json::from_reader(std::io::BufReader::new(raw.take(4_000_000)))?;
    lang.as_object_mut().context("Dil")?.retain(|k, v| {
        (k.starts_with("block.minecraft.") || k.starts_with("item.minecraft.")) && v.is_string()
    });
    Ok(lang)
}

pub fn catalog(mc: &Path, version: &str) -> Result<Value> {
    let mut id = clean(version)?.to_owned();
    for _ in 0..8 {
        let dir = mc.join("versions").join(&id);
        let parent = read_json(&dir.join(format!("{id}.json")))
            .ok()
            .and_then(|v| v["inheritsFrom"].as_str().map(str::to_owned));
        if let Some(base) = parent {
            id = clean(&base)?.to_owned();
            continue;
        }
        let jar = fs::File::open(dir.join(format!("{id}.jar")))
            .context("Oyun sürümü henüz indirilmemiş")?;
        let mut zip = ZipArchive::new(std::io::BufReader::new(jar))?;
        let mut recipes = serde_json::Map::new();
        let mut tags = serde_json::Map::new();
        let mut skipped = 0;
        let mut budget = 24_000_000u64;
        let paths: Vec<_> = zip
            .file_names()
            .filter_map(|name| {
                let base = name.strip_suffix(".json")?;
                for (prefix, tag) in [
                    ("assets/minecraft/recipes/", false),
                    ("data/minecraft/recipes/", false),
                    ("data/minecraft/recipe/", false),
                    ("data/minecraft/tags/items/", true),
                    ("data/minecraft/tags/item/", true),
                ] {
                    if let Some(key) = base.strip_prefix(prefix) {
                        return Some((name.to_owned(), key.to_owned(), tag));
                    }
                }
                None
            })
            .collect();
        ensure!(paths.len() < 30000, "Tarif sayısı çok büyük");
        for (path, key, tag) in paths {
            let entry = zip.by_name(&path)?;
            let len = entry.size();
            ensure!(len <= 512_000 && len <= budget, "Tarif boyutu çok büyük");
            budget -= len;
            let mut buf = Vec::with_capacity(len as usize);
            entry.take(len + 1).read_to_end(&mut buf)?;
            ensure!(buf.len() as u64 == len, "Arşiv hatası");
            match serde_json::from_slice::<Value>(&buf) {
                Ok(mut v) if tag && v["values"].is_array() => {
                    tags.insert(key, v["values"].take());
                }
                Ok(v) if !tag && v["type"].is_string() => {
                    recipes.insert(key, v);
                }
                _ => skipped += 1,
            }
        }
        let tr = names(mc, &dir, &id).unwrap_or_else(|_| json!({}));
        return Ok(json!({"version":id,"recipes":recipes,"tags":tags,"tr":tr,"skipped":skipped}));
    }
    bail!("Geçersiz sürüm zinciri")
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn versioned_local_catalog() -> Result<()> {
        let root = tempfile::tempdir()?;
        let mc = root.path();
        let dir = mc.join("versions/v");
        fs::create_dir_all(&dir)?;
        let mut z = zip::ZipWriter::new(fs::File::create(dir.join("v.jar"))?);
        for prefix in [
            "assets/minecraft/recipes",
            "data/minecraft/recipes",
            "data/minecraft/recipe",
        ] {
            z.start_file(
                format!("{prefix}/demo.json"),
                zip::write::SimpleFileOptions::default(),
            )?;
            z.write_all(br#"{"type":"crafting_shaped"}"#)?;
        }
        z.start_file(
            "data/minecraft/recipe/brewing/example.json",
            zip::write::SimpleFileOptions::default(),
        )?;
        z.write_all(br#"{"type":"minecraft:brewing"}"#)?;
        z.finish()?;
        let child = mc.join("versions/mod");
        fs::create_dir_all(&child)?;
        fs::write(child.join("mod.json"), br#"{"inheritsFrom":"v"}"#)?;
        let data = catalog(mc, "mod")?;
        assert_eq!(data["version"], "v");
        assert_eq!(data["recipes"].as_object().unwrap().len(), 2);
        assert!(catalog(mc, "../v").is_err());
        assert!(catalog(mc, "absent").is_err());
        Ok(())
    }
}
