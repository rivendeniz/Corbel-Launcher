#![cfg_attr(target_os = "windows", windows_subsystem = "windows")]

mod account;
mod admin;
mod api;
mod coop;
mod curse;
mod extras;
mod game;
mod library;
mod market;
mod profile_skin;
mod updates;
mod world;
mod turn;
mod portable;
mod recipes;

use anyhow::{bail, ensure, Context, Result};
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::{
    collections::HashMap,
    fs,
    io::{Read, Write},
    os::windows::process::CommandExt,
    path::{Path, PathBuf},
    process::Command,
    sync::{Arc, Mutex},
    thread,
    time::Duration,
};
use tauri::Manager;
use uuid::Uuid;
type Shared = Arc<State>;
type Map = HashMap<String, String>;
fn text(v: &Value) -> &str {
    v.as_str().unwrap_or("")
}
fn now() -> i64 {
    chrono::Utc::now().timestamp()
}
fn clean(s: &str) -> Result<&str> {
    ensure!(
        !s.is_empty()
            && !s.ends_with(['.', ' '])
            && !s.contains(['/', '\\', ':', '*', '?', '"', '<', '>', '|'])
            && !s.chars().any(char::is_control),
        "Geçersiz dosya adı"
    );
    Ok(s)
}
fn read_json(p: &Path) -> Result<Value> {
    Ok(serde_json::from_slice(&fs::read(p)?)?)
}
fn save(p: &Path, bytes: &[u8]) -> Result<()> {
    let dir = p.parent().context("Dizin yok")?;
    fs::create_dir_all(dir)?;
    let mut tmp = tempfile::NamedTempFile::new_in(dir)?;
    tmp.write_all(bytes)?;
    tmp.as_file().sync_all()?;
    tmp.persist(p)?;
    Ok(())
}
fn write_json(p: &Path, v: &Value) -> Result<()> {
    save(p, &serde_json::to_vec_pretty(v)?)
}
#[derive(Default)]
struct Live {
    preparing: Option<String>,
    running: Vec<String>,
    logs: Vec<Value>,
    idx: usize,
    status: String,
    progress: f64,
    account: Value,
    device: Value,
    job: Value,
    discord: bool,
}
struct State {
    home: PathBuf,
    mc: PathBuf,
    base: PathBuf,
    client: Client,
    live: Mutex<Live>,
    admin: Mutex<(String, i64, i64)>,
    world: Mutex<world::World>,
    coop: Mutex<coop::CoopRuntime>,
    disk: Mutex<()>,
    updates: Mutex<Value>,
    fps: Mutex<Value>,
    sandbox: bool,
}
impl State {
    fn new(base: PathBuf, sandbox: bool) -> Result<Shared> {
        let home = if sandbox {
            base.join("sandbox")
        } else {
            PathBuf::from(std::env::var_os("USERPROFILE").context("USERPROFILE")?)
                .join(".corbel-tauri")
        };
        let mc = if sandbox {
            home.join("minecraft")
        } else {
            PathBuf::from(std::env::var_os("APPDATA").context("APPDATA")?).join(".minecraft")
        };
        fs::create_dir_all(home.join("instances"))?;
        Ok(Arc::new(Self {
            home,
            mc,
            base,
            sandbox,
            client: Client::builder()
                .https_only(true)
                .user_agent("Corbel-Launcher/3.0.0 (github.com/rivendeniz/Corbel-Launcher)")
                .timeout(Duration::from_secs(90))
                .build()?,
            admin: Mutex::default(),
            world: Mutex::default(),
            coop: Mutex::default(),
            updates: Mutex::default(),
            fps: Mutex::default(),
            disk: Mutex::new(()),
            live: Mutex::new(Live {
                status: "Hazır".into(),
                ..Default::default()
            }),
        }))
    }
    fn log(&self, s: impl AsRef<str>) {
        let mut l = self.live.lock().unwrap();
        l.idx += 1;
        l.logs.push(json!({"t":s.as_ref(),"time":now()}));
        if l.logs.len() > 1500 {
            l.logs.remove(0);
        }
    }
    fn cfg(&self) -> Value {
        read_json(&self.home.join("config.json")).unwrap_or(json!({}))
    }
    fn edit(
        &self,
        name: &str,
        default: Value,
        f: impl FnOnce(&mut Value) -> Result<()>,
    ) -> Result<()> {
        let _guard = self.disk.lock().unwrap();
        let p = self.home.join(name);
        let mut v = if p.exists() { read_json(&p)? } else { default };
        f(&mut v)?;
        write_json(&p, &v)
    }
    fn config(&self, f: impl FnOnce(&mut Value)) -> Result<()> {
        self.edit("config.json", json!({}), |v| {
            f(v);
            Ok(())
        })
    }
    fn list(&self) -> Result<Value> {
        let p = self.home.join("instances.json");
        if !p.exists() {
            return Ok(json!([]));
        }
        let v = read_json(&p)?;
        ensure!(v.is_array(), "Profil listesi bozuk");
        Ok(v)
    }
    fn instance(&self, id: &str) -> Result<Value> {
        clean(id)?;
        self.list()?
            .as_array()
            .unwrap()
            .iter()
            .find(|i| i["id"] == id)
            .cloned()
            .context("Profil yok")
    }
    fn gd(&self, id: &str) -> Result<PathBuf> {
        Ok(self.home.join("instances").join(clean(id)?))
    }
    fn change(&self, id: &str, f: impl FnOnce(&mut Value)) -> Result<()> {
        self.edit("instances.json", json!([]), |v| {
            f(v.as_array_mut()
                .context("Liste")?
                .iter_mut()
                .find(|i| i["id"] == id)
                .context("Profil yok")?);
            Ok(())
        })
    }
    fn get(&self, url: &str) -> Result<Value> {
        Ok(self.client.get(url).send()?.error_for_status()?.json()?)
    }
}
use tauri::{PhysicalPosition, PhysicalSize, WebviewUrl, WebviewWindow, WebviewWindowBuilder};

fn coordinate(value: &Value, fallback: i32) -> i32 {
    value
        .as_i64()
        .and_then(|n| i32::try_from(n).ok())
        .unwrap_or(fallback)
}

fn dispatch(win: &WebviewWindow, request: Value) -> tauri::Result<Option<Value>> {
    match request["cmd"].as_str() {
        Some("close") => win.close()?,
        Some("drag") => win.start_dragging()?,
        Some("minimize") => win.minimize()?,
        Some("maximize") => {
            if win.is_maximized()? {
                win.unmaximize()?;
            } else {
                win.maximize()?;
            }
        }
        Some("bounds") => {
            let pos = win.outer_position()?;
            let size = win.inner_size()?;
            return Ok(Some(json!({
                "id": request["id"], "x": pos.x, "y": pos.y,
                "w": size.width, "h": size.height, "max": win.is_maximized()?
            })));
        }
        Some("set_bounds") if !win.is_maximized()? => {
            let b = &request["body"];
            let pos = win.outer_position()?;
            let size = win.inner_size()?;
            let w = coordinate(&b["w"], size.width as i32).clamp(1000, 32768) as u32;
            let h = coordinate(&b["h"], size.height as i32).clamp(660, 32768) as u32;
            if (size.width, size.height) != (w, h) {
                win.set_size(PhysicalSize::new(w, h))?;
            }
            win.set_position(PhysicalPosition::new(
                coordinate(&b["x"], pos.x),
                coordinate(&b["y"], pos.y),
            ))?;
        }
        _ => {}
    }
    Ok(None)
}

fn start(app: tauri::AppHandle) -> Result<(), Box<dyn std::error::Error>> {
    let dir = std::env::current_exe()?.parent().unwrap().to_owned();
    let state = State::new(dir, std::env::args_os().any(|a| a == "--sandbox"))?;
    let server = Arc::new(tiny_http::Server::http("127.0.0.1:0").map_err(|e| e.to_string())?);
    let port = server.server_addr().to_ip().unwrap().port();
    let token = Uuid::new_v4().simple().to_string();
    let handle = app.clone();
    account::resume(state.clone());
    admin::start(state.clone())?;
    extras::discord(state.clone());
    for _ in 0..8 {
        let (handle, server, token, state) =
            (handle.clone(), server.clone(), token.clone(), state.clone());
        thread::spawn(move || {
            for req in server.incoming_requests() {
                api::serve(req, &state, &handle, port, &token)
            }
        });
    }
    let url = tauri::Url::parse(&format!("http://127.0.0.1:{port}/"))?;
    let origin = url.origin();
    let mut width = 1480.0;
    let mut height = 900.0;
    if let Some(monitor) = app.primary_monitor()? {
        let size = monitor.work_area().size;
        let w = size.width as f64 / monitor.scale_factor();
        let h = size.height as f64 / monitor.scale_factor();
        width = (w * 0.94).clamp(1400.0, 1920.0).min(w * 0.98);
        height = (h * 0.94).clamp(840.0, 1120.0).min(h * 0.98);
    }
    let win = WebviewWindowBuilder::new(&app, "main", WebviewUrl::External(url))
        .title("Corbel Launcher")
        .decorations(false)
        .resizable(true)
        .inner_size(width, height)
        .min_inner_size(1000.0_f64.min(width), 660.0_f64.min(height))
        .center()
        .disable_drag_drop_handler()
        .on_navigation(move |target| target.origin() == origin)
        .build()?;
    let exit_state = state.clone();
    win.on_window_event(move |event| {
        if matches!(event, tauri::WindowEvent::Destroyed) {
            let _ = admin::ping(&exit_state, false);
        }
    });
    win.show()?;
    updates::start(state);
    Ok(())
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            // Keep WebView2 construction and all child I/O outside the UI event loop.
            let handle = app.handle().clone();
            thread::spawn(move || {
                if let Err(error) = start(handle.clone()) {
                    eprintln!("Desktop startup: {error}");
                    handle.exit(1);
                }
            });
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Corbel Launcher could not start");
}
