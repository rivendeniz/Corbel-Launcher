use super::*;

const RELEASES: &str = "https://api.github.com/repos/rivendeniz/Corbel-Launcher/releases";

fn version(tag: &str) -> Option<[u32; 3]> {
    let mut parts = tag.strip_prefix('v').unwrap_or(tag).split('.');
    let mut v = [0; 3];
    for part in &mut v {
        let s = parts.next()?;
        *part = s.parse().ok()?;
        if s != part.to_string() {
            return None;
        }
    }
    parts.next().is_none().then_some(v)
}

fn select(rows: &Value) -> Result<Value> {
    let current = version(env!("CARGO_PKG_VERSION")).context("Sürüm")?;
    let best = rows
        .as_array()
        .context("GitHub")?
        .iter()
        .filter_map(|r| {
            if r["draft"] != false || r["prerelease"] != false {
                return None;
            }
            let tag = r["tag_name"].as_str()?;
            let v = version(tag)?;
            if v[0] != current[0] || v <= current {
                return None;
            }
            let file = format!(
                "Corbel-Launcher-{}-Rust-Portable.zip",
                tag.trim_start_matches('v')
            );
            let url = format!(
                "https://github.com/rivendeniz/Corbel-Launcher/releases/download/{tag}/{file}"
            );
            let asset = r["assets"]
                .as_array()?
                .iter()
                .find(|a| a["name"] == file && a["browser_download_url"] == url)?;
            let hash = asset["digest"].as_str()?.strip_prefix("sha256:")?;
            if hash.len() != 64 || !hash.bytes().all(|b| b.is_ascii_hexdigit()) {
                return None;
            }
            Some((
                v,
                json!({"enabled":true,"state":"available","version":tag,"digest":hash,
            "page":format!("https://github.com/rivendeniz/Corbel-Launcher/releases/tag/{tag}")}),
            ))
        })
        .max_by_key(|x| x.0);
    Ok(best
        .map(|x| x.1)
        .unwrap_or_else(|| json!({"enabled":true,"state":"current"})))
}

pub fn status(s: &State, c: &Value) -> Value {
    if c["rust_update_checks"] != true {
        return json!({"enabled":false,"state":"off"});
    }
    let last = s.updates.lock().unwrap();
    if last.is_null() {
        json!({"enabled":true,"state":"idle"})
    } else {
        last.clone()
    }
}

pub fn start(s: Shared) {
    if s.sandbox {
        return;
    }
    thread::spawn(move || {
        let mut next = 0;
        loop {
            thread::sleep(Duration::from_secs(5));
            if s.cfg()["rust_update_checks"] != true {
                next = 0;
                continue;
            }
            if now() < next && !s.updates.lock().unwrap().is_null() {
                continue;
            }
            *s.updates.lock().unwrap() = json!({"enabled":true,"state":"checking"});
            let check = || -> Result<Value> {
                let res = s
                    .client
                    .get(RELEASES)
                    .timeout(Duration::from_secs(12))
                    .send()?
                    .error_for_status()?;
                let data: Value = serde_json::from_reader(res.take(4_000_000))?;
                select(&data)
            };
            let result = check().unwrap_or_else(|_| json!({"enabled":true,"state":"error"}));
            next = now() + 180;
            *s.updates.lock().unwrap() = result;
        }
    });
}

#[test]
fn stable_rust_packages_only() {
    let mut row = json!({"draft":false,"prerelease":false,"tag_name":"v3.1.0","assets":[{
        "name":"Corbel-Launcher-3.1.0-Rust-Portable.zip","digest":format!("sha256:{}", "a".repeat(64)),
        "browser_download_url":"https://github.com/rivendeniz/Corbel-Launcher/releases/download/v3.1.0/Corbel-Launcher-3.1.0-Rust-Portable.zip"
    }]});
    assert_eq!(select(&json!([row])).unwrap()["state"], "available");
    row["prerelease"] = json!(true);
    assert_eq!(select(&json!([row])).unwrap()["state"], "current");
    row["prerelease"] = json!(false);
    row["assets"][0]["digest"] = Value::Null;
    assert_eq!(select(&json!([row])).unwrap()["state"], "current");
    assert!(version("v3.1.0-beta").is_none());
    assert!(version("v3.1.0/other").is_none());
}
