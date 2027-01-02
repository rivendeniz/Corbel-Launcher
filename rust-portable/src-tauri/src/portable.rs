use super::*;

// The webview has a different loopback origin on every start. Keep the Firebase
// SDK's own session record in the Windows profile, never in browser storage.
pub fn session(home: &Path, b: &Value) -> Result<Value> {
    let path = home.join("together-session.dpapi");
    match text(&b["op"]) {
        "load" => {
            if !path.exists() {
                return Ok(Value::Null);
            }
            ensure!(fs::metadata(&path)?.len() < 65536, "Oturum boyutu");
            let bytes = account::protect(&fs::read(&path)?, false)?;
            Ok(serde_json::from_slice(&bytes)?)
        }
        "save" => {
            let user = &b["user"];
            let bytes = serde_json::to_vec(user)?;
            ensure!(
                bytes.len() <= 32768
                    && !text(&user["uid"]).is_empty()
                    && !text(&user["stsTokenManager"]["refreshToken"]).is_empty()
                    && user.get("password").is_none(),
                "Oturum biçimi"
            );
            save(&path, &account::protect(&bytes, true)?)?;
            Ok(Value::Null)
        }
        "clear" => {
            if path.exists() {
                fs::remove_file(path)?;
            }
            Ok(Value::Null)
        }
        _ => bail!("Oturum işlemi"),
    }
}

pub fn panorama(mc: &Path, id: &str) -> Option<PathBuf> {
    if !matches!(
        id,
        "mc-30-2"
            | "mc-34-3"
            | "mc-36-0"
            | "mc-5-0"
            | "mc-29-0"
            | "mc-19-0"
            | "mc-17-1"
            | "mc-34-1"
    ) {
        return None;
    }
    let (index, face) = id.strip_prefix("mc-")?.split_once('-')?;
    let assets = mc.join("assets");
    let data = read_json(&assets.join(format!("indexes/{index}.json"))).ok()?;
    let name = format!("minecraft/textures/gui/title/background/panorama_{face}.png");
    let hash = data["objects"][name]["hash"].as_str()?;
    if hash.len() != 40 || !hash.bytes().all(|c| c.is_ascii_hexdigit()) {
        return None;
    }
    let file = assets.join("objects").join(&hash[..2]).join(hash);
    if fs::metadata(&file).ok()?.len() > 8_000_000 {
        return None;
    }
    let bytes = fs::read(&file).ok()?;
    use sha1::{Digest, Sha1};
    (bytes.starts_with(b"\x89PNG\r\n\x1a\n") && format!("{:x}", Sha1::digest(&bytes)) == hash)
        .then_some(file)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn session_round_trip() -> Result<()> {
        let tmp = tempfile::tempdir()?;
        let home = tmp.path();
        let load = || session(home, &json!({"op":"load"}));
        assert!(load()?.is_null());
        assert!(session(home, &json!({"op":"save","user":{"password":"invalid"}})).is_err());
        let user =
            json!({"uid":"test-user","stsTokenManager":{"refreshToken":"temporary-test-value"}});
        session(home, &json!({"op":"save","user":user}))?;
        assert_eq!(load()?, user);
        let p = home.join("together-session.dpapi");
        assert!(!String::from_utf8_lossy(&fs::read(&p)?).contains("temporary-test-value"));
        fs::write(p, b"invalid")?;
        assert!(load().is_err());
        session(home, &json!({"op":"clear"}))?;
        assert!(load()?.is_null());
        assert!(panorama(home, "../../config").is_none());
        Ok(())
    }
}
