use super::*;
use base64::{engine::general_purpose::STANDARD, Engine};
fn username(name: &str) -> Result<&str> {
    ensure!(
        (1..=16).contains(&name.len())
            && name.bytes().all(|c| c.is_ascii_alphanumeric() || c == b'_'),
        "Oyuncu adı"
    );
    Ok(name)
}
pub fn friends(s: &State, p: &str, b: &Value) -> Result<Value> {
    let mut item = Value::Null;
    if p == "friends" {
        let name = username(text(&b["name"]))?;
        let id = if b["offline"] == true {
            account::offline(name)["id"].clone()
        } else {
            s.get(&format!(
                "https://api.mojang.com/users/profiles/minecraft/{name}"
            ))?["id"]
                .clone()
        };
        ensure!(id.is_string(), "Oyuncu bulunamadı");
        item = json!({"name":name,"uuid":id,"offline":b["offline"]==true});
    }
    s.edit("friends.json", json!([]), |v| {
        let rows = v.as_array_mut().context("Liste")?;
        if item.is_null() {
            rows.retain(|r| r["uuid"] != b["uuid"])
        } else {
            rows.retain(|r| r["uuid"] != item["uuid"]);
            rows.push(item)
        }
        Ok(())
    })?;
    Ok(json!({"friends":read_json(&s.home.join("friends.json"))?}))
}
pub fn skin(s: &State, p: &str, b: &Value) -> Result<Value> {
    let mut id = text(&b["id"]).to_owned();
    let folder = s.home.join("skinlib");
    let mut item = Value::Null;
    if matches!(p, "skins/import" | "skins/add") {
        let name = text(&b["name"]).trim();
        let bytes = if p == "skins/add" {
            library::png(b)?
        } else {
            let uid = s.get(&format!(
                "https://api.mojang.com/users/profiles/minecraft/{}",
                username(name)?
            ))?;
            let session = s.get(&format!(
                "https://sessionserver.mojang.com/session/minecraft/profile/{}",
                clean(text(&uid["id"]))?
            ))?;
            let data: Value = serde_json::from_slice(
                &STANDARD.decode(text(&session["properties"][0]["value"]))?,
            )?;
            let url = text(&data["textures"]["SKIN"]["url"]).replace("http://", "https://");
            ensure!(
                url.starts_with("https://textures.minecraft.net/texture/"),
                "Skin bulunamadı"
            );
            s.client
                .get(url)
                .send()?
                .error_for_status()?
                .bytes()?
                .to_vec()
        };
        ensure!(
            bytes.len() >= 24
                && bytes.starts_with(b"\x89PNG\r\n\x1a\n")
                && bytes[16..20] == 64_u32.to_be_bytes()
                && (bytes[20..24] == 64_u32.to_be_bytes() || bytes[20..24] == 32_u32.to_be_bytes()),
            "64×32 veya 64×64 PNG seçin"
        );
        id = Uuid::new_v4().simple().to_string();
        save(&folder.join(format!("{id}.png")), &bytes)?;
        item = json!({"name":name,"id":id,"slim":false});
    }
    s.edit("skinlib.json", json!([]), |v| {
        let rows = v.as_array_mut().context("Skin listesi")?;
        if !item.is_null() {
            rows.push(item);
            return Ok(());
        }
        if id.is_empty() && p == "skins/select" {
            return Ok(());
        }
        clean(&id)?;
        let i = rows
            .iter()
            .position(|r| r["id"] == id)
            .context("Skin yok")?;
        match p {
            "skins/select" => {}
            "skins/model" => rows[i]["slim"] = json!(b["slim"] == true),
            "skins/delete" => {
                rows.remove(i);
            }
            "skins/apply" => {}
            _ => bail!("Skin işlemi"),
        }
        Ok(())
    })?;
    if p == "skins/apply" {
        let user = account::current(s)?;
        let token = text(&user["access_token"]);
        ensure!(
            token != "0" && !token.is_empty(),
            "Microsoft hesabı gerekli"
        );
        let rows = read_json(&s.home.join("skinlib.json"))?;
        let slim = game::array(&rows)
            .iter()
            .any(|x| x["id"] == id && x["slim"] == true);
        let boundary = Uuid::new_v4().simple().to_string();
        let mut body=format!("--{boundary}\r\nContent-Disposition: form-data; name=\"variant\"\r\n\r\n{}\r\n--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"skin.png\"\r\nContent-Type: image/png\r\n\r\n",if slim{"slim"}else{"classic"}).into_bytes();
        body.extend(fs::read(folder.join(format!("{id}.png")))?);
        body.extend(format!("\r\n--{boundary}--\r\n").as_bytes());
        let response = s.client
            .post("https://api.minecraftservices.com/minecraft/profile/skins")
            .bearer_auth(token)
            .header(
                "Content-Type",
                format!("multipart/form-data; boundary={boundary}"),
            )
            .body(body)
            .send()?
            .error_for_status()?;
        if let Ok(profile) = response.json::<Value>() {
            let skin = profile_skin::texture(&profile);
            let mut live = s.live.lock().unwrap();
            if !skin.is_null() && live.account["id"] == user["id"] && !live.account.is_null() {
                live.account["skin"] = skin;
            }
        }
    }
    if p == "skins/delete" {
        let path = folder.join(format!("{id}.png"));
        if path.exists() {
            library::archive(s, &path)?
        }
        if s.cfg()["skin_active"] == id {
            s.config(|c| c["skin_active"] = Value::Null)?;
        }
    } else if p != "skins/model" {
        s.config(|c| c["skin_active"] = if id.is_empty() {Value::Null} else {json!(id)})?;
    }
    Ok(json!({"items":read_json(&s.home.join("skinlib.json"))?,"active":s.cfg()["skin_active"]}))
}
fn frame(pipe: &mut fs::File, op: u32, v: Value) -> Result<()> {
    let bytes = serde_json::to_vec(&v)?;
    pipe.write_all(&op.to_le_bytes())?;
    pipe.write_all(&(bytes.len() as u32).to_le_bytes())?;
    pipe.write_all(&bytes)?;
    let mut head = [0; 8];
    pipe.read_exact(&mut head)?;
    let size = u32::from_le_bytes(head[4..].try_into()?);
    ensure!(size <= 65536, "Discord yanıtı");
    let mut data = vec![0; size as usize];
    pipe.read_exact(&mut data)?;
    let v: Value = serde_json::from_slice(&data)?;
    ensure!(v["evt"] != "ERROR", "Discord");
    Ok(())
}
pub fn discord(s: Shared) {
    if s.sandbox {
        return;
    }
    thread::spawn(move || {
        let mut pipe = None;
        let start = now();
        loop {
            let cfg = s.cfg();
            let result = (|| -> Result<()> {
                if cfg["discord"]["enabled"] != true {
                    pipe = None;
                    return Ok(());
                }
                if pipe.is_none() {
                    let mut f = (0..10)
                        .find_map(|i| {
                            fs::OpenOptions::new()
                                .read(true)
                                .write(true)
                                .open(format!(r"\\.\pipe\discord-ipc-{i}"))
                                .ok()
                        })
                        .context("Discord kapalı")?;
                    frame(&mut f, 0, json!({"v":1,"client_id":"1565020555407659108"}))?;
                    pipe = Some(f);
                }
                let id = s.live.lock().unwrap().running.first().cloned();
                let detail = if let Some(id) = id {
                    if cfg["discord"]["show_name"] == true {
                        format!("Oynuyor: {}", text(&s.instance(&id)?["name"]))
                    } else {
                        "Minecraft oynuyor".into()
                    }
                } else {
                    "Launcher'da".into()
                };
                frame(
                    pipe.as_mut().context("Discord")?,
                    1,
                    json!({"cmd":"SET_ACTIVITY","args":{"pid":std::process::id(),"activity":{"details":detail,"timestamps":{"start":start},"assets":{"large_image":"riven"}}},"nonce":Uuid::new_v4().to_string()}),
                )
            })();
            if result.is_err() {
                pipe = None
            }
            s.live.lock().unwrap().discord = pipe.is_some();
            thread::sleep(Duration::from_secs(12));
        }
    });
}
pub fn diagnose(s: &State) -> Value {
    let mut steps = vec![];
    for (name, url) in [
        (
            "Minecraft",
            "https://piston-meta.mojang.com/mc/game/version_manifest_v2.json",
        ),
        ("Fabric", "https://meta.fabricmc.net/v2/versions/loader"),
        ("Modrinth", "https://api.modrinth.com/v2/tag/category"),
    ] {
        let ok = s
            .client
            .get(url)
            .timeout(Duration::from_secs(6))
            .send()
            .is_ok_and(|r| r.status().is_success());
        steps.push(
            json!({"name":name,"ok":ok,"detail":if ok{"Erişilebilir"}else{"Bağlantı kurulamadı"}}),
        )
    }
    json!({"steps":steps,"summary":format!("{}/3 servis erişilebilir",steps.iter().filter(|v|v["ok"]==true).count())})
}
