use super::*;
use std::time::Duration;

fn account_path(home: &Path, uid: &str) -> Result<PathBuf> {
    ensure!(
        (20..=40).contains(&uid.len()) && uid.bytes().all(|b| b.is_ascii_alphanumeric()),
        "Together kimliği geçersiz"
    );
    use sha2::{Digest, Sha256};
    Ok(home
        .join("turn")
        .join(format!("{:x}.dpapi", Sha256::digest(uid))))
}

fn ticket(data: &Value, key: &str, started: i64) -> Result<Value> {
    ensure!(data["s"] == "ok", "TURN reddedildi");
    let ice = &data["v"]["iceServers"];
    let items = ice
        .as_array()
        .map(Vec::as_slice)
        .unwrap_or_else(|| std::slice::from_ref(ice));
    let mut servers = Vec::new();
    for s in items {
        let (Some(user), Some(pass)) = (s["username"].as_str(), s["credential"].as_str()) else {
            continue;
        };
        ensure!(
            !pass.is_empty() && !user.is_empty() && !pass.contains(key) && !user.contains(key),
            "TURN biçimi"
        );
        let urls = &s["urls"];
        let valid: Vec<_> = urls
            .as_array()
            .map(Vec::as_slice)
            .unwrap_or_else(|| std::slice::from_ref(urls))
            .iter()
            .filter_map(Value::as_str)
            .filter(|u| {
                let Some(rest) = u.strip_prefix("turn:").or_else(|| u.strip_prefix("turns:"))
                else {
                    return false;
                };
                let host = rest.split([':', '?']).next().unwrap_or("");
                (host.ends_with(".xirsys.com") || host.ends_with(".xirsys.net"))
                    && host
                        .bytes()
                        .all(|b| b.is_ascii_alphanumeric() || b == b'.' || b == b'-')
                    && !u.contains(key)
            })
            .take(12)
            .collect();
        if !valid.is_empty() {
            servers.push(json!({"urls":valid,"username":user,"credential":pass}));
        }
    }
    ensure!(!servers.is_empty(), "TURN adresi yok");
    Ok(json!({"expiresAt":started+165000,"servers":servers}))
}

fn issue(auth: &Value) -> Result<Value> {
    let ident = auth["ident"].as_str().context("ident")?;
    let key = auth["key"].as_str().context("key")?;
    ensure!(
        (1..=128).contains(&ident.len())
            && !ident.contains(':')
            && !ident.chars().any(char::is_control)
            && (12..=512).contains(&key.len())
            && !key.chars().any(char::is_whitespace),
        "Biçim"
    );
    let started = chrono::Utc::now().timestamp_millis();
    let client = Client::builder()
        .https_only(true)
        .redirect(reqwest::redirect::Policy::none())
        .timeout(Duration::from_secs(8))
        .build()?;
    let r = client
        .put("https://global.xirsys.net/_turn/corbel")
        .basic_auth(ident, Some(key))
        .json(&json!({"format":"urls","expire":180}))
        .send()?
        .error_for_status()?;
    let reply: Value = serde_json::from_reader(r.take(32768))?;
    ticket(&reply, key, started)
}

pub fn handle(home: &Path, b: &Value) -> Result<Value> {
    let path = account_path(home, b["uid"].as_str().unwrap_or_default())?;
    match b["op"].as_str().unwrap_or_default() {
        "status" => Ok(json!({"configured":path.is_file()})),
        "clear" => {
            if path.is_file() {
                fs::remove_file(path)?;
            }
            Ok(json!({"configured":false}))
        }
        "save" => {
            let auth = json!({"ident":b["ident"],"key":b["key"]});
            issue(&auth).map_err(|_| anyhow::anyhow!("TURN doğrulanamadı"))?;
            save(&path, &account::protect(&serde_json::to_vec(&auth)?, true)?)?;
            Ok(json!({"configured":true}))
        }
        "issue" => {
            if !path.is_file() {
                return Ok(json!({"configured":false}));
            }
            let auth: Value = serde_json::from_slice(&account::protect(&fs::read(path)?, false)?)?;
            issue(&auth).map_err(|_| anyhow::anyhow!("TURN erişimi alınamadı"))
        }
        _ => bail!("TURN işlemi geçersiz"),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn scoped_secret() {
        let dir = tempfile::tempdir().unwrap();
        let uid = "TestOnlyTogetherUser101";
        let p = account_path(dir.path(), uid).unwrap();
        assert!(account_path(dir.path(), "../../bad").is_err());
        assert_ne!(
            p,
            account_path(dir.path(), "testOnlyTogetherUser101").unwrap()
        );
        let raw = b"private-synthetic-key";
        save(&p, &account::protect(raw, true).unwrap()).unwrap();
        let bytes = fs::read(p).unwrap();
        assert!(!bytes.windows(raw.len()).any(|w| w == raw));
        assert_eq!(account::protect(&bytes, false).unwrap(), raw);
        for (op, val) in [("status", true), ("clear", false), ("status", false)] {
            assert_eq!(
                handle(dir.path(), &json!({"uid":uid,"op":op})).unwrap(),
                json!({"configured":val})
            );
        }
    }
    #[test]
    fn only_temporary() {
        let mut r = json!({"s":"ok","v":{"iceServers":{"username":"tmp","credential":"temp","urls":["turn:fr-turn2.xirsys.com:443?transport=udp","turn:evil.org"],"secret":"hidden"}}});
        let t = ticket(&r, "hidden", 1000).unwrap();
        assert_eq!(t["servers"][0]["urls"].as_array().unwrap().len(), 1);
        assert!(!t.to_string().contains("hidden"));
        r["v"]["iceServers"]["credential"] = json!("hidden");
        assert!(ticket(&r, "hidden", 1000).is_err());
    }
}
