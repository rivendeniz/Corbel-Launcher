use super::*;
use tiny_http::{Header, Request, Response};
fn header<'a>(r: &'a Request, k: &'static str) -> &'a str {
    r.headers()
        .iter()
        .find(|h| h.field.equiv(k))
        .map(|h| h.value.as_str())
        .unwrap_or("")
}
fn send(r: Request, code: u16, mime: &str, data: Vec<u8>) {
    let mut out = Response::from_data(data).with_status_code(code);
    for (k, v) in [
        ("Content-Type", mime),
        ("Cache-Control", "no-store"),
        ("X-Content-Type-Options", "nosniff"),
        ("Referrer-Policy", "no-referrer"),
        ("X-Frame-Options", "DENY"),
        ("Cross-Origin-Resource-Policy", "same-origin"),
        ("Content-Security-Policy", "script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"),
    ] {
        out.add_header(Header::from_bytes(k, v).unwrap())
    }
    let _ = r.respond(out);
}
fn local_request(site: &str, dest: &str) -> bool {
    matches!(site, "" | "same-origin" | "none") && !matches!(dest, "iframe" | "frame" | "object" | "embed")
}

fn web_file(root: &Path, file: &Path) -> Result<PathBuf> {
    let path = file.canonicalize()?;
    ensure!(path.starts_with(root.canonicalize()?) && path.is_file(), "404");
    Ok(path)
}

fn raster_file(path: &Path) -> bool {
    matches!(path.extension().and_then(|s| s.to_str()), Some("png" | "jpg" | "jpeg" | "webp"))
}

pub fn serve(mut r: Request, s: &Shared, app: &tauri::AppHandle, port: u16, token: &str) {
    let host = format!("127.0.0.1:{port}");
    let origin = header(&r, "Origin").to_owned();
    if !local_request(header(&r, "Sec-Fetch-Site"), header(&r, "Sec-Fetch-Dest"))
        || header(&r, "Host") != host
        || (!origin.is_empty() && origin != format!("http://{host}"))
    {
        return send(r, 403, "text/plain", vec![]);
    }
    let path = r.url().to_string();
    let (route, qs) = path.split_once('?').unwrap_or((&path, ""));
    let query: Map = url::form_urlencoded::parse(qs.as_bytes())
        .into_owned()
        .collect();
    let post = r.method().as_str() == "POST";
    if !post && r.method().as_str() != "GET" {
        return send(r, 405, "text/plain", vec![]);
    }
    let Some(path) = route.strip_prefix("/api/") else {
        let result = (|| -> Result<(&str, Vec<u8>)> {
            let web = s.base.join("web");
            if route == "/" {
                return Ok((
                    "text/html; charset=utf-8",
                    fs::read_to_string(web_file(&web, &web.join("index.html"))?)?
                        .replace("__RIVEN_TOKEN__", token)
                        .into_bytes(),
                ));
            }
            if let Some(id) = route.strip_prefix("/landscapes/mc-").and_then(|x| x.strip_suffix(".png")) {
                let name=clean(id)?;
                let path=web.join(format!("landscapes/mc-{name}.png"));
                let image=if path.is_file() {web_file(&web, &path)?} else {
                    portable::panorama(&s.mc,&format!("mc-{name}")).context("Yerel manzara yok")?
                };
                return Ok(("image/png",fs::read(image)?));
            }
            let file = if let Some(p) = library::image(s, route)? {
                ensure!(raster_file(&p), "404");
                p
            } else {
                web_file(&web, &game::rel(&web, route.trim_start_matches('/'))?)?
            };
            let mime = match file.extension().and_then(|x| x.to_str()).unwrap_or("") {
                "json" if route == "/together.local.json" => "application/json",
                "css" => "text/css",
                "js" => "application/javascript",
                "svg" => "image/svg+xml",
                "png" => "image/png",
                "jpg" | "jpeg" => "image/jpeg",
                "webp" => "image/webp",
                "mp4" => "video/mp4",
                "webm" => "video/webm",
                "woff2" => "font/woff2",
                _ => bail!("404"),
            };
            Ok((mime, fs::read(file)?))
        })();
        return match result {
            Ok((m, d)) => send(r, 200, m, d),
            Err(_) => send(r, 404, "text/plain", vec![]),
        };
    };
    if header(&r, "X-Riven-Token") != token {
        return send(r, 403, "text/plain", vec![]);
    }
    if path == "service/query" && post {
        if origin != format!("http://{host}") {
            return send(r, 403, "text/plain", vec![]);
        }
        let auth = header(&r, "Authorization").to_owned();
        let mut body = vec![];
        if !auth.starts_with("Bearer ") || auth.len() > 8200
            || r.as_reader().take(12001).read_to_end(&mut body).is_err() || body.len() > 12000 {
            return send(r, 400, "application/json", br#"{"error":"message"}"#.to_vec());
        }
        let response = (|| -> Result<(u16, Vec<u8>)> {
            let base = option_env!("CORBEL_SERVICE_ORIGIN").context("Service unavailable")?;
            let client = Client::builder().https_only(true)
                .redirect(reqwest::redirect::Policy::none())
                .timeout(Duration::from_secs(33)).build()?;
            let res = client.post(format!("{base}/v1/query"))
                .header("Content-Type", "application/json").header("Authorization", auth)
                .body(body).send()?;
            let status = res.status().as_u16();
            let mut buf = Vec::new();
            res.take(32769).read_to_end(&mut buf)?;
            ensure!(buf.len() <= 32768, "Response too long");
            Ok((status, buf))
        })();
        let (status, data) = response.unwrap_or_else(|_| (503, br#"{"error":"unavailable"}"#.to_vec()));
        return send(r, status, "application/json", data);
    }
    let result = (|| -> Result<Value> {
        let b = if post {
            let mut buf = vec![];
            let max = if path == "appearance/photo" {
                12_000_000
            } else {
                1_000_000
            };
            r.as_reader().take(max + 1).read_to_end(&mut buf)?;
            ensure!(buf.len() as u64 <= max, "İstek büyük");
            if buf.is_empty() {
                json!({})
            } else {
                serde_json::from_slice(&buf)?
            }
        } else {
            json!({})
        };
        ensure!(b.is_object(), "JSON");
        if path.starts_with("admin/") || path == "presence/settings" {
            let mut params = b;
            if path == "admin/github" && !post {
                params["force"] = json!(query.get("force").is_some_and(|v| v == "1"));
            }
            return admin::route(s, path, post, &params, header(&r, "X-Admin-Token"));
        }
        if post && path == "together/session" {
            ensure!(origin == format!("http://{host}"), "Origin");
            let _guard=s.disk.lock().unwrap();
            return portable::session(&s.home,&b).map_err(|_|anyhow::anyhow!("Oturum deposu kullanılamıyor"));
        }
        if post && path == "together/turn" {
            ensure!(origin == format!("http://{host}"), "Origin");
            return turn::handle(&s.home, &b);
        }
        if post && path.starts_with("together/") {
            return s.world.lock().unwrap().web(path, &b, port);
        }
        if path.starts_with("coop/") {
            return coop::route(s, path, post, &b);
        }
        route_api(s, app, path, post, &query, &b)
    })();
    let (code, val) = match result {
        Ok(v) => (200, v),
        Err(e) => (
            if e.to_string() == "Yönetici girişi gerekli" {
                403
            } else {
                400
            },
            json!({"error":e.to_string()}),
        ),
    };
    send(r, code, "application/json", val.to_string().into_bytes());
}
fn state(s: &State, q: &Map) -> Value {
    let c = s.cfg();
    let acc = account::info(s);
    let l = s.live.lock().unwrap();
    let count = l
        .idx
        .saturating_sub(q.get("since").and_then(|x| x.parse().ok()).unwrap_or(0))
        .min(l.logs.len());
    json!({"status":l.status,"progress":l.progress,"preparing":l.preparing,"running":l.running,"account":acc,"logs":&l.logs[l.logs.len()-count..],"log_idx":l.idx,
 "layout":c["layout"],"has_photo":s.home.join("wallpaper.jpg").is_file(),"weather_city":c["weather_city"],"landscape":c["tauri_landscape"].as_str().unwrap_or("auto"),"theme":c["theme"].as_str().unwrap_or("aqua"),"accent":c["accent"],"lang":c["lang"].as_str().unwrap_or("tr"),"ny_cfg":c["ny_cfg"].as_str().unwrap_or(""),"game_theme":c["riven_theme"].as_str().unwrap_or("auto"),
 "ui_accent":c["ui_accent"].as_str().unwrap_or("#22d3ee"),"ui_glass":c["ui_glass"].as_u64().unwrap_or(62),"ui_hud":c["ui_hud"]!=false,"ui_presets":[["turkuaz","Turkuaz","#22d3ee"],["okyanus","Okyanus","#38bdf8"],["gul","Gül","#fb7185"]],
 "app_version":"3.0.0","update":updates::status(s,&c),"crash":null})
}
fn route_api(
    s: &Shared,
    app: &tauri::AppHandle,
    path: &str,
    post: bool,
    q: &Map,
    b: &Value,
) -> Result<Value> {
    let c = s.cfg();
    match (post, path) {
        (false, "state") => return Ok(state(s, q)),
        (false, "win/info") => return Ok(json!({"native":true,"os":"windows"})),
        (_, p) if p.starts_with("win/") => {
            let cmd = match (post, &p[4..]) {
                (false, "bounds") => "bounds",
                (true, "bounds") => "set_bounds",
                (true, x @ ("close" | "maximize" | "minimize" | "drag")) => x,
                _ => bail!("Pencere işlemi"),
            };
            let win = app.get_webview_window("main").context("Pencere yok")?;
            if let Some(v) = dispatch(&win, json!({"cmd":cmd,"body":b}))? {
                return Ok(v);
            }
        }
        (true, "bye") => {}
        (_, "fps-boost") => return market::fps(s, post, b),
        (false, "curseforge/search") | (true, "curseforge/key" | "curseforge/install") => {
            return curse::route(s, path, q, b)
        }
        (false, "project/info") if q.get("source").is_some_and(|v| v == "curseforge") => {
            return curse::route(s, path, q, b)
        }
        (true, "project/version") if b["source"] == "curseforge" => {
            return curse::route(s, path, q, b)
        }
        (false, "modrinth/search" | "project/info")
        | (true, "modrinth/install" | "project/version" | "modpack/install") => {
            return market::route(s, path, q, b)
        }
        (false, "recipes") => {
            let profile = s.instance(q.get("profile").context("Profil seç")?)?;
            return recipes::catalog(&s.mc, text(&profile["mc_version"]));
        }
        (false, "versions") => return game::versions(s),
        (false, "forge/supported") => {
            return Ok(
                json!({"versions":game::installed(s).iter().filter_map(|id|id.split_once("-forge").map(|p|p.0.to_owned())).collect::<Vec<_>>()}),
            )
        }
        (false, "account") => return Ok(account::info(s)),
        (true, p) if p.starts_with("account/") => return account::route(s, &p[8..], b),
        (false, "account/device-status") => return account::route(s, "device-status", b),
        (true, "appearance/layout") => {
            let mode = text(&b["mode"]);
            ensure!(
                matches!(
                    mode,
                    "glass"
                        | "focus"
                        | "compact"
                        | "panorama"
                        | "arcade"
                        | "island"
                        | "cinema"
                        | "mono"
                        | "fjord"
                        | "paper"
                        | "split"
                        | "deck"
                ),
                "Düzen"
            );
            s.config(|c| c["layout"] = json!(mode))?;
        }
        (post, "appearance/photo") => {
            use base64::{engine::general_purpose::STANDARD, Engine};
            let path = s.home.join("wallpaper.jpg");
            if post {
                let data = STANDARD.decode(text(&b["image"]))?;
                ensure!(
                    data.starts_with(&[255, 216, 255]) && data.ends_with(&[255, 217]),
                    "JPEG gerekli"
                );
                save(&path, &data)?;
                s.config(|c| c["tauri_landscape"] = json!("custom"))?;
            } else {
                return Ok(json!({"image":STANDARD.encode(fs::read(path)?)}));
            }
        }
        (true, "weather-city") => {
            let city=text(&b["city"]).trim();
            ensure!(city.chars().count()<=64 && city.chars().all(|x|x.is_alphabetic() || " -.'".contains(x)), "Şehir adı");
            s.config(|c|c["weather_city"]=json!(city))?;
            return Ok(json!({"city":city}));
        }
        (true, "landscape") if b["scene"] == "custom" && s.home.join("wallpaper.jpg").is_file() => {
            s.config(|c| c["tauri_landscape"] = json!("custom"))?;
        }
        (true, "landscape") => {
            let id = clean(text(&b["scene"]))?;
            if id=="auto" || portable::panorama(&s.mc,id).is_some() {
                s.config(|c|c["tauri_landscape"]=json!(id))?;
                return Ok(json!({"landscape":id}));
            }
            ensure!(
                s.base
                    .join("web/landscapes")
                    .join(format!("{id}.png"))
                    .is_file(),
                "Manzara yok"
            );
            s.config(|c| c["tauri_landscape"] = json!(id))?;
            return Ok(json!({"landscape":id}));
        }
        (true, "theme") => {
            s.config(|c| {
                c["theme"] = b["theme"].clone();
                if b["theme"] == "custom" {
                    c["accent"] = b["color"].clone()
                }
            })?;
        }
        (true, "lang") => s.config(|c| c["lang"] = b["lang"].clone())?,
        (true, "gametheme") => s.config(|c| c["riven_theme"] = b["mode"].clone())?,
        (true, "gameui") => s.config(|c| {
            for k in ["accent", "glass", "hud"] {
                if !b[k].is_null() {
                    c[format!("ui_{k}")] = b[k].clone()
                }
            }
        })?,
        (true, "nycfg") => s.config(|c| c["ny_cfg"] = b["cfg"].clone())?,
        (true, "open-link" | "open-external") => account::open(text(&b["url"]))?,

        (_, "update/settings") => {
            if post {
                let enabled = b["enabled"].as_bool().context("Güncelleme ayarı")?;
                s.config(|cfg| cfg["rust_update_checks"] = json!(enabled))?;
                *s.updates.lock().unwrap() = Value::Null;
            }
            return Ok(updates::status(s,&s.cfg()));
        }
        (true, p) if p.starts_with("skins/") => return extras::skin(s, p, b),
        (true, "friends" | "friends/remove") => return extras::friends(s, path, b),
        (false, "diagnose") => return Ok(extras::diagnose(s)),
        (true, "discord") => s.config(|c| {
            c["discord"] = json!({"enabled":b["enabled"]==true,"show_name":b["show_name"]==true})
        })?,
        (false, "discord") => {
            return Ok(
                json!({"enabled":c["discord"]["enabled"]==true,"connected":s.live.lock().unwrap().discord,"show_name":c["discord"]["show_name"]==true}),
            )
        }
        (false, "curseforge/status") => {
            return Ok(json!({"configured":s.home.join("cf_key.bin").exists()}))
        }
        (false, "modpack/status") => return Ok(s.live.lock().unwrap().job.clone()),
        _ => return library::route(s, path, post, q, b),
    }
    Ok(json!({"ok":true}))
}

#[cfg(test)]
mod boundary_tests {
    use super::*;

    #[test]
    fn local_browser_contexts() {
        assert!(local_request("none", "document"));
        assert!(local_request("same-origin", "script"));
        assert!(local_request("", ""));
        assert!(!local_request("same-site", "empty"));
        assert!(!local_request("cross-site", "image"));
        assert!(!local_request("same-origin", "iframe"));
    }

    #[test]
    fn static_and_image_roots() -> Result<()> {
        let tmp = tempfile::tempdir()?;
        let root = tmp.path().join("web");
        fs::create_dir(&root)?;
        let asset = root.join("app.js");
        fs::write(&asset, "")?;
        let other = tmp.path().join("other.js");
        fs::write(&other, "")?;
        assert!(web_file(&root, &asset).is_ok());
        assert!(web_file(&root, &other).is_err());
        assert!(raster_file(Path::new("preview.png")));
        assert!(!raster_file(&asset));
        assert!(!raster_file(Path::new("preview.svg")));
        Ok(())
    }
}
