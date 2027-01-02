use super::*;
use md5::{Digest, Md5};
const ID: &str = "00000000402b5328";
const TOKEN: &str = "https://login.live.com/oauth20_token.srf";
const SCOPE: &str = "service::user.auth.xboxlive.com::MBI_SSL";
pub fn protect(input: &[u8], encrypt: bool) -> Result<Vec<u8>> {
    use windows_sys::Win32::{Foundation::LocalFree, Security::Cryptography::*};
    let source = CRYPT_INTEGER_BLOB {
        cbData: input.len().try_into()?,
        pbData: input.as_ptr() as _,
    };
    let mut dest = CRYPT_INTEGER_BLOB::default();
    let nil = std::ptr::null();
    // DPAPI allocates the result with LocalAlloc. Copy it before freeing the buffer.
    unsafe {
        let ok = if encrypt {
            CryptProtectData(
                &source,
                std::ptr::null(),
                nil,
                std::ptr::null(),
                std::ptr::null(),
                1,
                &mut dest,
            )
        } else {
            CryptUnprotectData(
                &source,
                std::ptr::null_mut(),
                nil,
                std::ptr::null(),
                std::ptr::null(),
                1,
                &mut dest,
            )
        };
        ensure!(ok != 0, "Windows kimlik deposu açılamadı");
        let bytes = std::slice::from_raw_parts(dest.pbData, dest.cbData as usize).to_vec();
        LocalFree(dest.pbData as _);
        Ok(bytes)
    }
}
pub fn offline(name: &str) -> Value {
    let mut bytes: [u8; 16] = Md5::digest(format!("OfflinePlayer:{name}")).into();
    bytes[6] = (bytes[6] & 15) | 48;
    bytes[8] = (bytes[8] & 63) | 128;
    json!({"id":Uuid::from_bytes(bytes).simple().to_string(),"name":name,"access_token":"0"})
}
pub fn current(s: &State) -> Result<Value> {
    let cfg = s.cfg();
    let l = s.live.lock().unwrap();
    if cfg["force_offline"].is_null() && !l.account.is_null() {
        ensure!(
            l.account["expires"].as_i64().unwrap_or(0) > now(),
            "Microsoft oturumu sona erdi, yeniden giriş yap."
        );
        return Ok(l.account.clone());
    }
    let name = cfg["offline_name"].as_str().context("Önce hesap seç")?;
    Ok(offline(name))
}
pub fn info(s: &State) -> Value {
    let c = s.cfg();
    let l = s.live.lock().unwrap();
    let has = !l.account.is_null();
    let ms = has && c["force_offline"].is_null();
    let name = c["offline_name"].as_str().unwrap_or("Player");
    json!({"skin":if ms {l.account["skin"].clone()} else {Value::Null},"has_session":has,"name_set":ms||!text(&c["offline_name"]).is_empty(),"name":if ms{text(&l.account["name"])}else{name},"offline_name":name,"mode":if ms{"microsoft"}else{"offline"},"imported":false,"client_id":"","client_id_baked":true,"keyring":true})
}
fn finish(s: &State, v: Value, old: &str) -> Result<()> {
    let access = v["access_token"]
        .as_str()
        .context("Microsoft oturumu alınamadı")?;
    let post = |url: &str, b: Value| -> Result<Value> {
        Ok(s.client
            .post(url)
            .json(&b)
            .send()?
            .error_for_status()?
            .json()?)
    };
    let x = post(
        "https://user.auth.xboxlive.com/user/authenticate",
        json!({"Properties":{"AuthMethod":"RPS","SiteName":"user.auth.xboxlive.com","RpsTicket":format!("d={access}")},"RelyingParty":"http://auth.xboxlive.com","TokenType":"JWT"}),
    )?;
    let xs = post(
        "https://xsts.auth.xboxlive.com/xsts/authorize",
        json!({"Properties":{"SandboxId":"RETAIL","UserTokens":[x["Token"]]},"RelyingParty":"rp://api.minecraftservices.com/","TokenType":"JWT"}),
    )?;
    let mc = post(
        "https://api.minecraftservices.com/authentication/login_with_xbox",
        json!({"identityToken":format!("XBL3.0 x={};{}",text(&xs["DisplayClaims"]["xui"][0]["uhs"]),text(&xs["Token"]))}),
    )?;
    let token = mc["access_token"]
        .as_str()
        .context("Minecraft oturumu alınamadı")?;
    let profile: Value = s
        .client
        .get("https://api.minecraftservices.com/minecraft/profile")
        .bearer_auth(token)
        .send()?
        .error_for_status()?
        .json()?;
    ensure!(
        profile["id"].is_string() && profile["name"].is_string(),
        "Minecraft Java profili bulunamadı"
    );
    let refresh = v["refresh_token"].as_str().unwrap_or(old);
    if !refresh.is_empty() {
        save(
            &s.home.join("ms_refresh.bin"),
            &protect(refresh.as_bytes(), true)?,
        )?
    }
    if old.is_empty() {
        s.config(|c| {
            c.as_object_mut().unwrap().remove("force_offline");
        })?;
    }
    let mut l = s.live.lock().unwrap();
    l.account = json!({"skin":profile_skin::texture(&profile),"name":profile["name"],"id":profile["id"],"access_token":token,"expires":now()+mc["expires_in"].as_i64().unwrap_or(21600)});
    l.device = json!({"status":"ok","message":profile["name"]});
    Ok(())
}
pub fn resume(s: Shared) {
    if s.sandbox || !s.home.join("ms_refresh.bin").exists() {
        return;
    }
    thread::spawn(move || {
        let result = (|| -> Result<()> {
            let rt = String::from_utf8(protect(&fs::read(s.home.join("ms_refresh.bin"))?, false)?)?;
            let v = s
                .client
                .post(TOKEN)
                .form(&[
                    ("client_id", ID),
                    ("grant_type", "refresh_token"),
                    ("refresh_token", &rt),
                    ("scope", SCOPE),
                    ("redirect_uri", "https://login.live.com/oauth20_desktop.srf"),
                ])
                .send()?
                .json()?;
            finish(&s, v, &rt)
        })();
        if result.is_err() {
            s.log("Microsoft oturumu yenilenemedi")
        }
    });
}
pub fn route(s: &Shared, path: &str, b: &Value) -> Result<Value> {
    match path {
        "offline" => {
            let name = text(&b["name"]);
            ensure!(
                (3..=16).contains(&name.len())
                    && name.bytes().all(|c| c.is_ascii_alphanumeric() || c == 95),
                "Oyuncu adı geçersiz"
            );
            s.config(|c| {
                c["offline_name"] = json!(name);
                c["force_offline"] = json!(true)
            })?;
        }
        "mode" => {
            if b["mode"] == "microsoft" {
                ensure!(
                    !s.live.lock().unwrap().account.is_null(),
                    "Microsoft girişi gerekli"
                );
                s.config(|c| {
                    c.as_object_mut().unwrap().remove("force_offline");
                })?
            } else {
                s.config(|c| c["force_offline"] = json!(true))?
            }
        }
        "logout" => {
            let p = s.home.join("ms_refresh.bin");
            if p.exists() {
                fs::remove_file(p)?
            }
            s.live.lock().unwrap().account = Value::Null;
        }
        "device-status" => return Ok(s.live.lock().unwrap().device.clone()),
        "device-open" => {
            open("https://www.microsoft.com/link")?;
        }
        "device-start" | "browser-start" => {
            let d: Value = s
                .client
                .post("https://login.live.com/oauth20_connect.srf")
                .form(&[
                    ("scope", SCOPE),
                    ("client_id", ID),
                    ("response_type", "device_code"),
                ])
                .send()?
                .json()?;
            let code = d["device_code"]
                .as_str()
                .context("Microsoft cihaz kodu alınamadı")?
                .to_owned();
            let app = s.clone();
            s.live.lock().unwrap().device = json!({"status":"waiting"});
            thread::spawn(move || {
                let res = (|| -> Result<()> {
                    for _ in 0..180 {
                        thread::sleep(Duration::from_secs(5));
                        let t: Value = app
                            .client
                            .post(TOKEN)
                            .form(&[
                                ("client_id", ID),
                                ("grant_type", "urn:ietf:params:oauth:grant-type:device_code"),
                                ("device_code", &code),
                            ])
                            .send()?
                            .json()?;
                        if t["error"] == "authorization_pending" || t["error"] == "slow_down" {
                            continue;
                        }
                        return finish(&app, t, "");
                    }
                    bail!("Kodun süresi doldu")
                })();
                if let Err(e) = res {
                    app.live.lock().unwrap().device =
                        json!({"status":"error","message":e.to_string()})
                }
            });
            return Ok(
                json!({"user_code":d["user_code"],"display_uri":"www.microsoft.com/link","uri":"https://www.microsoft.com/link","expires_in":d["expires_in"]}),
            );
        }
        "" => {}
        _ => bail!("Hesap işlemi desteklenmiyor"),
    }
    Ok(info(s))
}
pub fn open(url: &str) -> Result<()> {
    let u = url::Url::parse(url)?;
    ensure!(u.scheme() == "https" && u.host().is_some(), "HTTPS gerekli");
    Command::new("explorer.exe").arg(u.as_str()).spawn()?;
    Ok(())
}
