use super::*;
use std::net::{Ipv4Addr, TcpListener, TcpStream};
use std::sync::atomic::{AtomicBool, Ordering};
use tungstenite::{Message, WebSocket};

#[derive(Default)]
pub struct World {
    port: Option<u16>,
    generation: u32,
    friends: Vec<Value>,
    pending: Option<String>,
    active: Option<Arc<AtomicBool>>,
    seen: i64,
}
impl World {
    fn cut(&mut self) {
        if let Some(flag) = self.active.take() {
            flag.store(true, Ordering::Release);
        }
    }
    pub fn stop(&mut self) {
        self.cut();
        self.port = None;
        self.generation = self.generation.wrapping_add(1);
        self.pending = None;
    }
    pub fn fabric(&mut self, path: &str, b: &Value) -> Result<Value> {
        let ready = now() - self.seen < 12;
        match path {
            "/together/friends" => {
                return Ok(json!({"friends":if ready {self.friends.clone()} else {vec![]}}))
            }
            "/together/share" => {
                let port = u16::try_from(b["lan_port"].as_u64().unwrap_or(0))?;
                ensure!(port >= 1024 && ready, "Together oturumu gerekli");
                self.stop();
                self.port = Some(port);
            }
            "/together/stop" => self.stop(),
            "/together/invite" => {
                let uid = text(&b["to_uid"]);
                ensure!(
                    ready
                        && self.port.is_some()
                        && self.pending.is_none()
                        && !uid.is_empty()
                        && self.friends.iter().any(|v| v["uid"] == uid),
                    "Davet reddedildi"
                );
                self.pending = Some(uid.into());
            }
            _ => bail!("Geçersiz işlem"),
        }
        Ok(json!({"ok":true}))
    }
    pub fn web(&mut self, path: &str, b: &Value, origin_port: u16) -> Result<Value> {
        match path {
            "together/sync" => {
                if let Some(f) = b["friends"].as_array() {
                    self.friends = f
                        .iter()
                        .take(500)
                        .map(|v| json!({"uid":v["uid"],"name":v["name"]}))
                        .collect();
                }
                self.seen = now();
                Ok(
                    json!({"invite":self.pending.take(),"sharing":self.port.is_some(),"generation":self.generation}),
                )
            }
            "together/logout" => {
                self.stop();
                self.friends.clear();
                self.seen = 0;
                Ok(json!({}))
            }
            "together/close" => {
                self.cut();
                Ok(json!({}))
            }
            "together/connect" => {
                let host = b["host"].as_bool().context("Rol")?;
                let target = if host {
                    ensure!(b["generation"] == self.generation, "Dünya değişti");
                    Some(self.port.context("ESC menüsünden dünyayı paylaş")?)
                } else {
                    None
                };
                self.cut();
                let ws = listen()?;
                let mc = if host { None } else { Some(listen()?) };
                let port = mc.as_ref().map(|l| l.local_addr().unwrap().port());
                let token = Uuid::new_v4().simple().to_string();
                let info = json!({"ws":ws.local_addr()?.port(),"port":port,"token":token});
                let stop = Arc::new(AtomicBool::new(false));
                self.active = Some(stop.clone());
                thread::spawn(move || {
                    if let Err(_e) = serve(ws, mc, target, stop.clone(), token, origin_port) {
                        #[cfg(test)]
                        eprintln!("test bridge: {_e}");
                    }
                    stop.store(true, Ordering::Release);
                });
                Ok(info)
            }
            _ => bail!("Bilinmeyen işlem"),
        }
    }
}
fn listen() -> Result<TcpListener> {
    let l = TcpListener::bind((Ipv4Addr::LOCALHOST, 0))?;
    l.set_nonblocking(true)?;
    Ok(l)
}
fn accept(l: &TcpListener) -> Result<Option<TcpStream>> {
    match l.accept() {
        Ok((s, _)) => {
            s.set_nonblocking(false)?;
            s.set_write_timeout(Some(Duration::from_secs(5)))?;
            Ok(Some(s))
        }
        Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => Ok(None),
        Err(e) => Err(e.into()),
    }
}
fn serve(
    listener: TcpListener,
    mc: Option<TcpListener>,
    target: Option<u16>,
    stop: Arc<AtomicBool>,
    token: String,
    origin: u16,
) -> Result<()> {
    let deadline = std::time::Instant::now() + Duration::from_secs(15);
    let sock = loop {
        ensure!(
            !stop.load(Ordering::Acquire) && std::time::Instant::now() < deadline,
            "Süre"
        );
        if let Some(s) = accept(&listener)? {
            break s;
        }
        thread::sleep(Duration::from_millis(15));
    };
    drop(listener);
    sock.set_nodelay(true)?;
    sock.set_read_timeout(Some(Duration::from_secs(3)))?;
    sock.set_write_timeout(Some(Duration::from_secs(5)))?;
    let cfg = tungstenite::protocol::WebSocketConfig::default()
        .max_message_size(Some(16389))
        .max_frame_size(Some(16389));
    let mut ws = tungstenite::accept_hdr_with_config(
        sock,
        |req: &tungstenite::handshake::server::Request, res| {
            if req.headers().get("origin").and_then(|v| v.to_str().ok())
                != Some(&format!("http://127.0.0.1:{origin}"))
            {
                return Err(tungstenite::http::Response::builder()
                    .status(403)
                    .body(None)
                    .unwrap());
            }
            Ok(res)
        },
        Some(cfg),
    )
    .map_err(|_| anyhow::anyhow!("WebSocket"))?;
    ensure!(ws.read()? == Message::text(token), "Kimlik");
    ws.send(Message::text("ready"))?;
    ws.get_ref()
        .set_read_timeout(Some(Duration::from_millis(3)))?;
    pump(&mut ws, mc, target, stop)
}

// Ordered channel frames carry one connection ID. Minecraft can ping before logging in.
fn frame(kind: u8, id: u32, bytes: &[u8]) -> Message {
    let mut out = vec![kind];
    out.extend(id.to_be_bytes());
    out.extend(bytes);
    Message::binary(out)
}
fn pump(
    ws: &mut WebSocket<TcpStream>,
    mc: Option<TcpListener>,
    target: Option<u16>,
    stop: Arc<AtomicBool>,
) -> Result<()> {
    let mut stream: Option<TcpStream> = None;
    let mut id = 0u32;
    let mut buf = [0; 16384];
    while !stop.load(Ordering::Acquire) {
        if let Some(l) = &mc {
            if stream.is_none() {
                if let Some(s) = accept(l)? {
                    id = id.checked_add(1).context("Sınır")?;
                    ws.send(frame(1, id, &[]))?;
                    stream = Some(s);
                }
            }
        }
        for _ in 0..32 {
            let data = match ws.read() {
                Ok(Message::Binary(d)) => d,
                Err(tungstenite::Error::Io(e))
                    if matches!(
                        e.kind(),
                        std::io::ErrorKind::WouldBlock | std::io::ErrorKind::TimedOut
                    ) =>
                {
                    break
                }
                _ => return Ok(()),
            };
            ensure!(data.len() >= 5, "Çerçeve");
            let seq = u32::from_be_bytes(data[1..5].try_into()?);
            match data[0] {
                1 => {
                    ensure!(
                        target.is_some() && seq > id && data.len() == 5 && stream.is_none(),
                        "Açılış"
                    );
                    id = seq;
                    let s = TcpStream::connect_timeout(
                        &(Ipv4Addr::LOCALHOST, target.unwrap()).into(),
                        Duration::from_secs(2),
                    )?;
                    s.set_write_timeout(Some(Duration::from_secs(5)))?;
                    stream = Some(s);
                }
                2 if seq == id => {
                    if let Some(s) = stream.as_mut() {
                        s.write_all(&data[5..])?
                    }
                }
                3 if seq == id => stream = None,
                2 | 3 => {}
                _ => bail!("Çerçeve"),
            }
        }
        if let Some(s) = stream.as_mut() {
            s.set_nodelay(true)?;
            s.set_write_timeout(Some(Duration::from_secs(5)))?;
            s.set_nonblocking(true)?;
            for _ in 0..32 {
                match s.read(&mut buf) {
                    Ok(0) => {
                        ws.send(frame(3, id, &[]))?;
                        stream = None;
                        break;
                    }
                    Ok(n) => ws.send(frame(2, id, &buf[..n]))?,
                    Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => break,
                    Err(_) => {
                        ws.send(frame(3, id, &[]))?;
                        stream = None;
                        break;
                    }
                }
            }
            if let Some(s) = &stream {
                s.set_nonblocking(false)?;
            }
        }
    }
    Ok(())
}

#[test]
fn world_guard() {
    let mut w = World::default();
    let share = json!({"lan_port":25565});
    assert!(w.fabric("/together/share", &share).is_err());
    w.web(
        "together/sync",
        &json!({"friends":[{"uid":"A","name":"A"}]}),
        1,
    )
    .unwrap();
    w.fabric("/together/share", &share).unwrap();
    assert!(w
        .fabric("/together/invite", &json!({"to_uid":"B"}))
        .is_err());
    w.fabric("/together/invite", &json!({"to_uid":"A"}))
        .unwrap();
    assert_eq!(
        w.web("together/sync", &json!({}), 1).unwrap()["invite"],
        "A"
    );
    assert!(w.web("together/sync", &json!({}), 1).unwrap()["invite"].is_null());
    let old = w.generation;
    w.stop();
    w.fabric("/together/share", &share).unwrap();
    assert!(w
        .web(
            "together/connect",
            &json!({"host":true,"generation":old}),
            1
        )
        .is_err());
    w.stop();
    assert!(w.web("together/connect", &json!({"host":true}), 1).is_err());
}

// Interactive loopback test fixture. Included only in the test binary.
#[cfg(test)]
#[test]
#[ignore = "requires the local browser integration harness"]
fn browser_fixture() {
    use std::io::BufRead;
    let mut worlds = [World::default(), World::default()];
    for line in std::io::stdin().lock().lines().map_while(Result::ok) {
        let req: Value = serde_json::from_str(&line).unwrap();
        let w = &mut worlds[req["peer"].as_u64().unwrap() as usize];
        let path = text(&req["path"]);
        let reply = if path.starts_with('/') {
            w.fabric(path, &req["body"])
        } else {
            w.web(path, &req["body"], req["port"].as_u64().unwrap() as u16)
        };
        println!("FIXTURE {}", reply.unwrap_or(json!({"error":true})));
    }
}
