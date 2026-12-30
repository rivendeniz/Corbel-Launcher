#![cfg_attr(target_os = "windows", windows_subsystem = "windows")]

use serde_json::{json, Value};
use std::{
    io::{self, BufRead, BufReader, Write},
    os::windows::process::CommandExt,
    process::{Command, Stdio},
    thread,
};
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
    let mut cmd = Command::new(dir.join("Corbel.Service.exe"));
    cmd.current_dir(&dir)
        .arg("--tauri-service")
        .creation_flags(0x08000000) // CREATE_NO_WINDOW
        .stdin(Stdio::piped())
        .stdout(Stdio::piped());
    if std::env::args_os().any(|a| a == "--sandbox") {
        cmd.arg("--sandbox");
    }
    let mut service = cmd.spawn()?;
    let mut lines = BufReader::new(service.stdout.take().unwrap()).lines();
    let mut replies = service.stdin.take().unwrap();
    let port: u16 = lines
        .next()
        .ok_or_else(|| io::Error::from(io::ErrorKind::UnexpectedEof))??
        .trim()
        .parse()?;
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
    // Blocking pipe reads stay off the Tauri event loop. The child sees
    // EOF on stdin when the host exits and runs its normal shutdown.

    for line in lines.map_while(Result::ok) {
        let Ok(request) = serde_json::from_str(&line) else {
            continue;
        };
        if let Ok(Some(reply)) = dispatch(&win, request) {
            if writeln!(replies, "{reply}").is_err() {
                break;
            }
        }
    }
    drop(replies);
    let _ = service.wait();
    let _ = win.close();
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
