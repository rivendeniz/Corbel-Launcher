use super::*;

// Store only the texture key and arm model from the authenticated Java profile.
pub fn texture(profile: &Value) -> Value {
    let Some(skin) = profile["skins"]
        .as_array()
        .and_then(|skins| skins.iter().find(|v| v["state"] == "ACTIVE"))
    else {
        return Value::Null;
    };
    let url = text(&skin["url"]);
    let Some(hash) = url
        .strip_prefix("https://textures.minecraft.net/texture/")
        .or_else(|| url.strip_prefix("http://textures.minecraft.net/texture/"))
    else {
        return Value::Null;
    };
    if !(32..=64).contains(&hash.len()) || !hash.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Value::Null;
    }
    json!({"key":hash,"slim":skin["variant"]=="SLIM"})
}

fn valid(bytes: &[u8]) -> bool {
    bytes.len() >= 33
        && bytes.len() <= 1024 * 1024
        && bytes.starts_with(b"\x89PNG\r\n\x1a\n\x00\x00\x00\x0dIHDR")
        && bytes[16..20] == 64u32.to_be_bytes()
        && (bytes[20..24] == 64u32.to_be_bytes() || bytes[20..24] == 32u32.to_be_bytes())
}

pub fn resolve(s: &State, file: &str, account_only: bool) -> Result<PathBuf> {
    let name = file.strip_suffix(".png").context("Skin")?;
    let cfg = s.cfg();
    if !account_only {
        let active = text(&cfg["skin_active"]);
        if !active.is_empty() {
            let path = s
                .home
                .join("skinlib")
                .join(format!("{}.png", clean(active)?));
            if path.is_file() {
                return Ok(path);
            }
        }
    }
    let info = account::info(s);
    ensure!(
        info["mode"] == "microsoft" && text(&info["name"]).eq_ignore_ascii_case(name),
        "Hesap skini yok"
    );
    let key = text(&info["skin"]["key"]);
    ensure!(!key.is_empty(), "Profilde skin yok");
    let path = s.home.join("skins").join(format!("mc-{key}.png"));
    // Avatar and model often request the same PNG on the first frame.
    static DOWNLOAD: Mutex<()> = Mutex::new(());
    let _lock = DOWNLOAD.lock().map_err(|_| anyhow::anyhow!("Skin"))?;
    if fs::read(&path).is_ok_and(|bytes| valid(&bytes)) {
        return Ok(path);
    }
    let mut bytes = Vec::new();
    s.client
        .get(format!("https://textures.minecraft.net/texture/{key}"))
        .timeout(Duration::from_secs(7))
        .send()?
        .error_for_status()?
        .take(1024 * 1024 + 1)
        .read_to_end(&mut bytes)?;
    ensure!(valid(&bytes), "Geçersiz skin");
    save(&path, &bytes)?;
    Ok(path)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn only_active_official_texture() {
        let key = "a".repeat(64);
        for (model, slim) in [("SLIM", true), ("CLASSIC", false)] {
            let data = json!({"skins":[{"state":"INACTIVE"},{"state":"ACTIVE","variant":model,
                "url":format!("https://textures.minecraft.net/texture/{key}")}]});
            assert_eq!(texture(&data), json!({"key":key,"slim":slim}));
        }
        for url in [
            "https://localhost/skin.png",
            "http://textures.minecraft.net/texture/../a",
            "https://textures.minecraft.net.evil/texture/abc",
        ] {
            assert!(texture(&json!({"skins":[{"state":"ACTIVE","url":url}]})).is_null());
        }
    }
    #[test]
    fn cached_profile_and_local_selection() -> Result<()> {
        let tmp = tempfile::tempdir()?;
        let s = State::new(tmp.path().into(), true)?;
        let key = "b".repeat(64);
        let cached = s.home.join("skins").join(format!("mc-{key}.png"));
        let mut header = b"\x89PNG\r\n\x1a\n\x00\x00\x00\x0dIHDR".to_vec();
        header.extend(64u32.to_be_bytes());
        header.extend(64u32.to_be_bytes());
        header.resize(33, 0);
        save(&cached, &header)?;
        s.live.lock().unwrap().account = json!({"name":"Tester","skin":{"key":key,"slim":true}});
        assert_eq!(
            library::image(&s, "/skin/Tester.png")?,
            Some(cached.clone())
        );
        assert!(resolve(&s, "Other.png", true).is_err());
        let local = s.home.join("skinlib/local.png");
        save(&local, &header)?;
        s.config(|c| c["skin_active"] = json!("local"))?;
        assert_eq!(resolve(&s, "Tester.png", false)?, local);
        assert_eq!(resolve(&s, "Tester.png", true)?, cached);
        s.config(|c| c["force_offline"] = json!(true))?;
        assert!(resolve(&s, "Tester.png", true).is_err());
        Ok(())
    }
}
