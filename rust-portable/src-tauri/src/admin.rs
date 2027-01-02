use super::*;
use aes_gcm::{
    aead::{Aead, Payload},
    Aes256Gcm, KeyInit, Nonce,
};
use base64::{engine::general_purpose::STANDARD as B, Engine};
use rsa::{
    pkcs8::{DecodePrivateKey, DecodePublicKey},
    Oaep, RsaPrivateKey, RsaPublicKey,
};
use sha2::{Digest, Sha256};
use subtle::ConstantTimeEq;
const URL: &str =
    "https://corbel-launcher-default-rtdb.europe-west1.firebasedatabase.app/corbel_presence";
const REPO: &str = "rivendeniz/Corbel-Launcher";
const PUBLIC:&str="MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAwzxH7Wt8jPZx0oofDVvi82X1x79QQy2Af6MjGMOC1KiAKKfIawcp37h6myMJBn0i1+q7s42znPovpkQU0bTxostxUmVtw0sF4lfQ8Vj2mg3Htt4FR896Dh+07Hi+wOj8CMGey3V6gMw38vVeFFym/TiaHIKRbGyux25Fz1dH26O36TyHKqnVi/Xw1s/mv67ZLorbebmz4lt4libixOf8NTm86xjdYznG9wsrjbOFxzCv0ZNXEi9hBZj08lFv+VtJ0TfkT8LwR9epMLYx9Kk+CJD1SL4JE/MIuJ2RQTEBEWbNLhGLHPBGWKq6Tgg4xKXXfM3/v9Qv8m2HYA4631UDguq1eOmcy85F7zxvbUavYj8OUpiH3vli28Ex2qsVbe6bWWgkzbZsaDKYfIZjvakRCaPYU36syeOgS3OOlKeXY32HqKV3hra7sKmCCCFNVQkNk64unS5HqWXlx9s7+qOw7pzQmfT2UPZLUx+NYdq/6NxLsiTM0yC2mMQungZk+EM+qWUPpsxJbn4UyEI7NaHlh+rIWX7qPIhw28i5v3sPaKJYLyKgI2DrJCI1WqBUSqmTLPYXS86hIpKe6IXhdc47LIsTBe6L4DuN0wXzCLIgdeXtphrAdH4gZAJRuCwzE75NRFnUaCVuy8mmd9hKGmvOZ4XOQI8pTaXu6pfkpNeF8VkCAwEAAQ==";
fn reader() -> Result<RsaPrivateKey> {
    let p = PathBuf::from(std::env::var_os("LOCALAPPDATA").context("Windows")?)
        .join("CorbelLauncher/presence-admin.key");
    Ok(RsaPrivateKey::from_pkcs8_der(&account::protect(
        &fs::read(p).context("presence-admin.key gerekli")?,
        false,
    )?)?)
}
fn seal(row: &Value) -> Result<Value> {
    let rsa = RsaPublicKey::from_public_key_der(&B.decode(PUBLIC)?)?;
    let key = rand::random::<[u8; 32]>();
    let nonce = rand::random::<[u8; 12]>();
    let wrapped = rsa.encrypt(&mut rand::rngs::OsRng, Oaep::new::<Sha256>(), &key)?;
    let mut bytes = Aes256Gcm::new((&key).into())
        .encrypt(
            Nonce::from_slice(&nonce),
            serde_json::to_vec(row)?.as_slice(),
        )
        .map_err(|_| anyhow::anyhow!("Şifreleme"))?;
    let tag = bytes.split_off(bytes.len() - 16);
    Ok(
        json!({"wrapped":B.encode(wrapped),"nonce":B.encode(nonce),"tag":B.encode(tag),"cipher":B.encode(bytes)}),
    )
}
fn open(key: &RsaPrivateKey, row: &Value) -> Result<Value> {
    let field = |k: &str| B.decode(text(&row[k]));
    let nonce = field("nonce")?;
    let mut bytes = field("cipher")?;
    let tag = field("tag")?;
    ensure!(nonce.len() == 12 && tag.len() == 16, "Geçersiz kayıt");
    bytes.extend(tag);
    let k = key.decrypt_blinded(
        &mut rand::rngs::OsRng,
        Oaep::new::<Sha256>(),
        &field("wrapped")?,
    )?;
    let data = Aes256Gcm::new_from_slice(&k)?
        .decrypt(
            Nonce::from_slice(&nonce),
            Payload {
                msg: &bytes,
                aad: &[],
            },
        )
        .map_err(|_| anyhow::anyhow!("Kayıt okunamadı"))?;
    Ok(serde_json::from_slice(&data)?)
}
fn enabled(s: &State) -> bool {
    !s.sandbox && s.cfg()["telemetry_enabled"] != false
}
fn snapshot(s: &State, online: bool) -> Value {
    let a = account::info(s);
    let c = s.cfg();
    json!({"client_id":c["client_uid"],"username":a["name"],"account_type":if a["mode"]=="microsoft"{"microsoft"}else{"cracked"},"version":"3.0.0","os":"Windows","status":if online{"online"}else{"offline"},"mc_running":online&&!s.live.lock().unwrap().running.is_empty(),"last_seen":chrono::Utc::now().to_rfc3339()})
}
pub fn ping(s: &State, online: bool) -> Result<()> {
    if !enabled(s) || account::info(s)["name_set"] != true {
        return Ok(());
    }
    let row = snapshot(s, online);
    let id = text(&row["client_id"]);
    ensure!(!id.is_empty(), "Cihaz kimliği");
    let hash = format!("{:X}", Sha256::digest(id.as_bytes()));
    s.client
        .put(format!("{URL}/{hash}.json"))
        .timeout(Duration::from_secs(5))
        .json(&seal(&row)?)
        .send()?
        .error_for_status()?;
    Ok(())
}
pub fn start(s: Shared) -> Result<()> {
    if s.sandbox {
        return Ok(());
    }
    if text(&s.cfg()["client_uid"]).is_empty() {
        s.config(|c| c["client_uid"] = json!(Uuid::new_v4().simple().to_string()))?
    }
    thread::spawn(move || loop {
        if ping(&s, true).is_err() {
            s.log("Firebase bağlantısı kurulamadı")
        }
        thread::sleep(Duration::from_secs(30));
    });
    Ok(())
}
fn verify(s: &State, pin: &str) -> Result<bool> {
    let cfg = s.cfg();
    let stored = cfg["admin_pin_hash"].as_str().unwrap_or(
        "pbkdf2$100000$nzx6HlstgEbEqR9+O20ghQ==$DUbPszJOBW/NuzT3WSxV0VP5Z5eI9aFmA1eSirZM8Ow=",
    );
    let parts: Vec<_> = stored.split('$').collect();
    ensure!(parts.len() == 4 && parts[0] == "pbkdf2", "PIN biçimi");
    let mut hash = [0; 32];
    let rounds = parts[1].parse::<u32>()?;
    ensure!((100000..=1000000).contains(&rounds), "PIN ayarı");
    pbkdf2::pbkdf2_hmac::<Sha256>(pin.as_bytes(), &B.decode(parts[2])?, rounds, &mut hash);
    Ok(bool::from(hash.as_slice().ct_eq(&B.decode(parts[3])?)))
}
fn config(s: &State) -> Value {
    let c = s.cfg();
    json!({"telemetry_enabled":enabled(s),"sharing_requested":enabled(s),"telemetry_url":URL,"stats_repo":c["stats_repo"].as_str().unwrap_or(REPO),"is_default_pin":c["admin_pin_hash"].is_null(),"has_github_token":s.home.join("github.bin").exists()})
}
fn github(s: &State, force: bool) -> Result<Value> {
    let cfg = config(s);
    let repo = text(&cfg["stats_repo"]);
    let cache = s.home.join("release-cache.json");
    if let Ok(v) = read_json(&cache) {
        if !force && v["repo"] == repo && v["until"].as_i64().unwrap_or_default() > now() {
            return Ok(v);
        }
    }
    let get = |path: &str| -> Result<Value> {
        let mut req = s
            .client
            .get(format!("https://api.github.com/repos/{repo}{path}"));
        if let Ok(bytes) = fs::read(s.home.join("github.bin")) {
            req = req.bearer_auth(String::from_utf8(account::protect(&bytes, false)?)?)
        }
        Ok(req.send()?.error_for_status()?.json()?)
    };
    let p = get("")?;
    let mut releases = vec![];
    let mut total = 0;
    for page in 1..=10 {
        let batch = get(&format!("/releases?per_page=100&page={page}"))?;
        for r in game::array(&batch) {
            let assets: Vec<_> = game::array(&r["assets"])
                .iter()
                .map(|a| json!({"name":a["name"],"download_count":a["download_count"]}))
                .collect();
            let count: u64 = assets
                .iter()
                .filter_map(|a| a["download_count"].as_u64())
                .sum();
            total += count;
            releases.push(json!({"tag_name":r["tag_name"],"published_at":r["published_at"],"prerelease":r["prerelease"],"assets":assets,"downloads":count}))
        }
        if game::array(&batch).len() < 100 {
            break;
        }
    }
    let out = json!({"ok":true,"repo":repo,"release_count":releases.len(),"total_downloads":total,"stars":p["stargazers_count"],"forks":p["forks_count"],"open_issues":p["open_issues_count"],"latest_tag":releases.first().map(|r|&r["tag_name"]),"releases":releases,"until":now()+180});
    write_json(&cache, &out)?;
    Ok(out)
}
fn dashboard(s: &State) -> Result<Value> {
    let mut users = HashMap::new();
    let mut merge = |mut v: Value| {
        let id = text(&v["client_id"]);
        let name = text(&v["username"]);
        if id.is_empty() || name.is_empty() {
            return;
        }
        let k = (id.to_owned(), name.to_lowercase());
        let ts = chrono::DateTime::parse_from_rfc3339(text(&v["last_seen"]))
            .map(|x| x.timestamp())
            .unwrap_or_default();
        let online = v["status"] == "online" && (-15..=90).contains(&(now() - ts));
        v["online"] = json!(online);
        if !online {
            v["mc_running"] = json!(false)
        }
        if users.get(&k).is_none_or(|(t, _)| ts >= *t) {
            users.insert(k, (ts, v));
        }
    };
    let remote = (|| -> Result<()> {
        let key = reader()?;
        let data: Value = s.client.get(format!("{URL}.json"))
            .timeout(Duration::from_secs(8)).send()?.error_for_status()?.json()?;
        if let Some(rows) = data.as_object() {
            for r in rows.values() {
                if r["wrapped"].is_string() {
                    if let Ok(v) = open(&key, r) {
                        merge(v)
                    }
                } else {
                    merge(r.clone())
                }
            }
        }
        Ok(())
    })();
    if account::info(s)["name_set"] == true {
        merge(snapshot(s, true))
    }
    if let Ok(local) = read_json(&s.home.join("presence.json")) {
        for v in game::array(&local) {
            merge(v.clone())
        }
    }
    if account::info(s)["name_set"] == true {
        merge(snapshot(s, true))
    }
    let mut rows: Vec<_> = users.into_values().collect();
    rows.sort_by_key(|x| std::cmp::Reverse(x.0));
    let list: Vec<_> = rows.into_iter().map(|x| x.1).collect();
    let n = list.len();
    let on = list.iter().filter(|x| x["online"] == true).count();
    let ms = list
        .iter()
        .filter(|x| x["account_type"] == "microsoft")
        .count();
    Ok(
        json!({"config":config(s),"users":list,"summary":{"launcher_version":env!("CARGO_PKG_VERSION"),"auto_update_enabled":s.cfg()["rust_update_checks"]==true,"source":if remote.is_ok(){"remote+local"}else{"local"},"remote_error":remote.err().map(|e|e.to_string()),"total_users":n,"online_users":on,"offline_users":n-on,"microsoft_users":ms,"cracked_users":n-ms}}),
    )
}

pub fn route(s: &State, p: &str, post: bool, b: &Value, token: &str) -> Result<Value> {
    if p == "presence/settings" {
        if post {
            let flag = b["enabled"].as_bool().context("Paylaşım")?;
            if !flag {
                let _ = ping(s, false);
            }
            s.config(|c| c["telemetry_enabled"] = json!(flag))?;
        }
        return Ok(json!({"enabled":enabled(s)}));
    }
    let mut auth = s.admin.lock().map_err(|_| anyhow::anyhow!("Oturum"))?;
    let valid = !token.is_empty()
        && auth.1 > now()
        && bool::from(auth.0.as_bytes().ct_eq(token.as_bytes()));
    if p == "admin/status" {
        return Ok(json!({"unlocked":valid}));
    }
    if p == "admin/login" && post {
        ensure!(auth.2 <= now(), "Biraz bekle");
        auth.2 = now() + 2;
        ensure!(verify(s, text(&b["pin"]))?, "Hatalı PIN");
        auth.0 = Uuid::new_v4().simple().to_string();
        auth.1 = now() + 1800;
        return Ok(json!({"admin_token":auth.0}));
    }
    ensure!(valid, "Yönetici girişi gerekli");
    auth.1 = now() + 1800;
    if post && p == "admin/logout" {
        auth.0.clear();
        return Ok(json!({"ok":true}));
    }
    drop(auth);
    match (post, p) {
        (false, "admin/dashboard") => return dashboard(s),
        (false, "admin/github") => return github(s, b["force"] == true),
        (false, "admin/config") => return Ok(config(s)),
        (true, "admin/config") => {
            let repo = text(&b["stats_repo"]);
            ensure!(
                repo.split('/').count() == 2
                    && repo.split('/').all(|x| clean(x).is_ok()
                        && x.bytes()
                            .all(|c| c.is_ascii_alphanumeric() || b"._-".contains(&c))),
                "Depo adı"
            );
            ensure!(
                matches!(text(&b["telemetry_url"]), URL | "")
                    && matches!(text(&b["telemetry_key"]), "" | "__KEEP__"),
                "Bu sürüm Corbel Firebase kullanıyor"
            );
            let t = text(&b["github_token"]);
            if !matches!(t, "" | "__KEEP__") {
                save(
                    &s.home.join("github.bin"),
                    &account::protect(t.as_bytes(), true)?,
                )?;
            }
            s.config(|c| {
                c["stats_repo"] = json!(repo);
                c["telemetry_enabled"] = json!(b["telemetry_enabled"] == true)
            })?;
        }
        (true, "admin/pin") => {
            ensure!(verify(s, text(&b["old_pin"]))?, "Hatalı PIN");
            let new = text(&b["new_pin"]);
            ensure!((6..=128).contains(&new.len()), "PIN en az 6 karakter");
            let salt = rand::random::<[u8; 16]>();
            let mut hash = [0; 32];
            pbkdf2::pbkdf2_hmac::<Sha256>(new.as_bytes(), &salt, 200000, &mut hash);
            s.config(|c| {
                c["admin_pin_hash"] = json!(format!(
                    "pbkdf2$200000${}${}",
                    B.encode(salt),
                    B.encode(hash)
                ))
            })?;
        }
        _ => bail!("Yönetici işlemi"),
    }
    Ok(json!({"ok":true}))
}
#[test]
#[ignore = "Local administrator and network"]
fn live_panel() -> Result<()> {
    let tmp = tempfile::tempdir()?;
    let s = State::new(tmp.path().into(), true)?;
    let sample = json!({"username":"TEST"});
    ensure!(open(&reader()?, &seal(&sample)?)? == sample, "Kayıt");
    let d = dashboard(&s)?;
    ensure!(d["summary"]["source"] == "remote+local", "Firebase");
    println!(
        "{} records, {} downloads",
        d["summary"]["total_users"],
        github(&s, false)?["total_downloads"]
    );
    Ok(())
}
#[test]
fn session_guard() -> Result<()> {
    let temp = tempfile::tempdir()?;
    let s = State::new(temp.path().into(), true)?;
    ensure!(
        route(&s, "admin/dashboard", false, &Value::Null, "").is_err(),
        "auth"
    );
    let salt = [7; 16];
    let mut hash = [0; 32];
    pbkdf2::pbkdf2_hmac::<Sha256>(b"test-only", &salt, 100000, &mut hash);
    s.config(|c| {
        c["admin_pin_hash"] = json!(format!(
            "pbkdf2$100000${}${}",
            B.encode(salt),
            B.encode(hash)
        ))
    })?;
    let r = route(&s, "admin/login", true, &json!({"pin":"test-only"}), "")?;
    let token = text(&r["admin_token"]);
    ensure!(
        route(&s, "admin/status", false, &Value::Null, token)?["unlocked"] == true,
        "login"
    );
    route(&s, "admin/logout", true, &Value::Null, token)?;
    ensure!(
        route(&s, "admin/config", false, &Value::Null, token).is_err(),
        "logout"
    );
    Ok(())
}
