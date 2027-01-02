use super::*;
use aes_gcm::{
    aead::{Aead, Payload},
    Aes256Gcm, KeyInit, Nonce,
};
use base64::{engine::general_purpose::STANDARD as B64, Engine};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    io::{ErrorKind, Read, Write},
    net::{IpAddr, Ipv4Addr, SocketAddr, TcpListener, TcpStream, UdpSocket},
    sync::atomic::{AtomicBool, Ordering},
};
use subtle::ConstantTimeEq;

const MAX_FRAME_SIZE: usize = 1024 * 1024;
const DEFAULT_INVITE_TTL_SECS: i64 = 600;
const MIN_INVITE_TTL_SECS: i64 = 60;
const MAX_INVITE_TTL_SECS: i64 = 3600;
const STUN_MAGIC_COOKIE: u32 = 0x2112_A442;
const DEFAULT_STUN_SERVER: &str = "stun.l.google.com:19302";

/// Relay protocol messages for NAT-traversal fallback when direct P2P fails.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum RelayMessage {
    Register {
        session_id: String,
        host_proof: String,
    },
    Join {
        session_id: String,
        invite_id: String,
    },
    Ready {
        session_id: String,
        channel_id: String,
    },
    Error {
        reason: String,
    },
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RelayConfig {
    pub enabled: bool,
    pub url: String,
    pub fallback_only: bool,
}

impl Default for RelayConfig {
    fn default() -> Self {
        Self {
            enabled: false,
            url: String::new(),
            fallback_only: true,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CoopFriend {
    pub uid: String,
    pub name: String,
    pub online: bool,
    pub sharing_world: Option<String>,
    pub last_seen: i64,
    pub offline_account: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct FriendRequest {
    pub id: String,
    pub from_uid: String,
    pub from_name: String,
    pub to_uid: String,
    pub to_name: String,
    pub status: String, // "pending" | "accepted" | "rejected"
    pub created_at: i64,
    pub direction: String, // "incoming" | "outgoing"
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StoredInvite {
    pub invite_id: String,
    pub session_id: String,
    pub host_uid: String,
    pub host_name: String,
    pub to_uid: String,
    pub to_name: String,
    pub world_name: String,
    pub mc_version: String,
    pub host_addr: String,
    pub token_hash: String,
    pub expires_at: i64,
    pub created_at: i64,
    pub max_uses: u32,
    pub uses: u32,
    pub revoked: bool,
    pub status: String, // "pending" | "accepted" | "rejected" | "revoked" | "expired"
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ReceivedInvite {
    pub invite_id: String,
    pub session_id: String,
    pub host_uid: String,
    pub host_name: String,
    pub world_name: String,
    pub mc_version: String,
    pub host_addr: String,
    pub token: String,
    pub expires_at: i64,
    pub status: String,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct CoopDiskState {
    pub presence_enabled: bool,
    pub relay: RelayConfig,
    pub friends: Vec<CoopFriend>,
    pub requests: Vec<FriendRequest>,
    pub outgoing_invites: Vec<StoredInvite>,
    pub incoming_invites: Vec<ReceivedInvite>,
}

pub struct ActiveShare {
    pub session_id: String,
    pub room_code: String,
    pub world_name: String,
    pub mc_version: String,
    pub lan_port: u16,
    pub listen_addr: String,
    pub public_candidate: Option<String>,
    pub relay_addr: Option<String>,
    pub nat_mode: String, // "direct" | "stun" | "relay" | "relay_ready"
    pub started_at: i64,
    pub active_peers: u32,
    stop: Arc<AtomicBool>,
}

pub struct ActiveJoin {
    pub session_id: String,
    pub room_code: String,
    pub host_name: String,
    pub world_name: String,
    pub host_addr: String,
    pub local_addr: String,
    pub transport: String, // "direct" | "relay"
    pub connected: bool,
    stop: Arc<AtomicBool>,
}

#[derive(Default)]
pub struct CoopRuntime {
    pub share: Option<ActiveShare>,
    pub join: Option<ActiveJoin>,
    pub ipc_port: Option<u16>,
    pub ipc_token: Option<String>,
    pub active_invites: HashMap<String, StoredInvite>,
    pub last_error: Option<String>,
}

fn generate_room_code() -> String {
    const ALPHABET: &[u8] = b"ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let mut b = [0u8; 8];
    rand::RngCore::fill_bytes(&mut rand::rngs::OsRng, &mut b);
    let pick = |x: u8| ALPHABET[(x as usize) % ALPHABET.len()] as char;
    format!(
        "CORBEL-{}{}{}{}-{}{}{}{}",
        pick(b[0]),
        pick(b[1]),
        pick(b[2]),
        pick(b[3]),
        pick(b[4]),
        pick(b[5]),
        pick(b[6]),
        pick(b[7]),
    )
}

fn hash_token(token: &str) -> String {
    format!("{:x}", Sha256::digest(token.as_bytes()))
}

fn generate_token() -> String {
    let mut bytes = [0u8; 32];
    rand::RngCore::fill_bytes(&mut rand::rngs::OsRng, &mut bytes);
    B64.encode(bytes)
        .replace('+', "-")
        .replace('/', "_")
        .trim_end_matches('=')
        .to_string()
}

fn derive_directional_key(label: &str, token: &str, client_nonce: &[u8], host_nonce: &[u8]) -> [u8; 32] {
    let mut h = Sha256::new();
    h.update(label.as_bytes());
    h.update([0u8]);
    h.update(token.as_bytes());
    h.update([0u8]);
    h.update(client_nonce);
    h.update(host_nonce);
    h.finalize().into()
}

fn make_nonce(seq: u64) -> [u8; 12] {
    let mut n = [0u8; 12];
    n[4..12].copy_from_slice(&seq.to_be_bytes());
    n
}

fn make_aad(direction: u8, seq: u64) -> [u8; 9] {
    let mut aad = [0u8; 9];
    aad[0] = direction;
    aad[1..9].copy_from_slice(&seq.to_be_bytes());
    aad
}

fn write_frame(stream: &mut TcpStream, data: &[u8]) -> Result<()> {
    ensure!(data.len() <= MAX_FRAME_SIZE, "Çerçeve boyutu sınırı aşıldı");
    let len = u32::try_from(data.len())?.to_be_bytes();
    stream.write_all(&len)?;
    stream.write_all(data)?;
    stream.flush()?;
    Ok(())
}

fn read_frame(stream: &mut TcpStream) -> Result<Option<Vec<u8>>> {
    let mut len_buf = [0u8; 4];
    match stream.read_exact(&mut len_buf) {
        Ok(()) => {}
        Err(e) if e.kind() == ErrorKind::UnexpectedEof => return Ok(None),
        Err(e) => return Err(e.into()),
    }
    let len = u32::from_be_bytes(len_buf) as usize;
    ensure!(len <= MAX_FRAME_SIZE, "Geçersiz çerçeve boyutu");
    let mut buf = vec![0u8; len];
    stream.read_exact(&mut buf)?;
    Ok(Some(buf))
}

fn encrypt_frame(key: &[u8; 32], direction: u8, seq: u64, plain: &[u8]) -> Result<Vec<u8>> {
    let cipher = Aes256Gcm::new(key.into());
    let nonce_bytes = make_nonce(seq);
    let aad = make_aad(direction, seq);
    cipher
        .encrypt(
            Nonce::from_slice(&nonce_bytes),
            Payload { msg: plain, aad: &aad },
        )
        .map_err(|_| anyhow::anyhow!("Şifreleme hatası"))
}

fn decrypt_frame(key: &[u8; 32], direction: u8, seq: u64, ciphertext: &[u8]) -> Result<Vec<u8>> {
    let cipher = Aes256Gcm::new(key.into());
    let nonce_bytes = make_nonce(seq);
    let aad = make_aad(direction, seq);
    cipher
        .decrypt(
            Nonce::from_slice(&nonce_bytes),
            Payload {
                msg: ciphertext,
                aad: &aad,
            },
        )
        .map_err(|_| anyhow::anyhow!("Doğrulama veya şifre çözme hatası"))
}

/// Builds a minimal RFC 5389 STUN Binding Request.
pub fn build_stun_binding_request(tx_id: &[u8; 12]) -> [u8; 20] {
    let mut pkt = [0u8; 20];
    pkt[0..2].copy_from_slice(&0x0001u16.to_be_bytes()); // Binding Request
    pkt[2..4].copy_from_slice(&0x0000u16.to_be_bytes()); // Length = 0
    pkt[4..8].copy_from_slice(&STUN_MAGIC_COOKIE.to_be_bytes());
    pkt[8..20].copy_from_slice(tx_id);
    pkt
}

/// Parses an IPv4 mapped/xor-mapped address from an RFC 5389 STUN Binding Response.
pub fn parse_stun_binding_response(resp: &[u8], expected_tx_id: &[u8; 12]) -> Option<SocketAddr> {
    if resp.len() < 20 {
        return None;
    }
    let msg_type = u16::from_be_bytes([resp[0], resp[1]]);
    let msg_len = u16::from_be_bytes([resp[2], resp[3]]) as usize;
    let cookie = u32::from_be_bytes([resp[4], resp[5], resp[6], resp[7]]);
    if msg_type != 0x0101 || cookie != STUN_MAGIC_COOKIE || &resp[8..20] != expected_tx_id {
        return None;
    }
    let end = 20usize.checked_add(msg_len)?.min(resp.len());
    let mut idx = 20usize;
    while idx.checked_add(4)? <= end {
        let attr_type = u16::from_be_bytes([resp[idx], resp[idx + 1]]);
        let attr_len = u16::from_be_bytes([resp[idx + 2], resp[idx + 3]]) as usize;
        let val_start = idx + 4;
        let val_end = val_start.checked_add(attr_len)?;
        if val_end > end {
            break;
        }
        let val = &resp[val_start..val_end];
        if (attr_type == 0x0020 || attr_type == 0x0001) && val.len() >= 8 && val[1] == 0x01 {
            let port_raw = u16::from_be_bytes([val[2], val[3]]);
            let port = if attr_type == 0x0020 {
                port_raw ^ ((STUN_MAGIC_COOKIE >> 16) as u16)
            } else {
                port_raw
            };
            let ip_bytes = if attr_type == 0x0020 {
                let cookie_b = STUN_MAGIC_COOKIE.to_be_bytes();
                [
                    val[4] ^ cookie_b[0],
                    val[5] ^ cookie_b[1],
                    val[6] ^ cookie_b[2],
                    val[7] ^ cookie_b[3],
                ]
            } else {
                [val[4], val[5], val[6], val[7]]
            };
            return Some(SocketAddr::new(IpAddr::V4(Ipv4Addr::from(ip_bytes)), port));
        }
        let padded = (attr_len + 3) & !3;
        idx = val_start.checked_add(padded)?;
    }
    None
}

fn discover_stun_candidate(server: &str) -> Option<String> {
    let socket = UdpSocket::bind("0.0.0.0:0").ok()?;
    let _ = socket.set_read_timeout(Some(Duration::from_secs(2)));
    let _ = socket.set_write_timeout(Some(Duration::from_secs(2)));
    let mut tx_id = [0u8; 12];
    rand::RngCore::fill_bytes(&mut rand::rngs::OsRng, &mut tx_id);
    let req = build_stun_binding_request(&tx_id);
    socket.send_to(&req, server).ok()?;
    let mut buf = [0u8; 512];
    let (n, _) = socket.recv_from(&mut buf).ok()?;
    parse_stun_binding_response(&buf[..n], &tx_id).map(|addr| addr.to_string())
}

fn load_disk(s: &State) -> CoopDiskState {
    let path = s.home.join("coop_state.json");
    if !path.exists() {
        return CoopDiskState::default();
    }
    fs::read(&path)
        .ok()
        .and_then(|b| serde_json::from_slice(&b).ok())
        .unwrap_or_default()
}

fn save_disk(s: &State, disk: &CoopDiskState) -> Result<()> {
    let bytes = serde_json::to_vec_pretty(disk)?;
    save(&s.home.join("coop_state.json"), &bytes)
}

fn self_identity(s: &State) -> (String, String) {
    let acc = account::info(s);
    let cfg = s.cfg();
    let uid = cfg["client_uid"]
        .as_str()
        .filter(|x| !x.is_empty())
        .map(str::to_owned)
        .unwrap_or_else(|| Uuid::new_v4().simple().to_string());
    let name = text(&acc["name"]).to_owned();
    (uid, if name.is_empty() { "Player".into() } else { name })
}

fn valid_username(name: &str) -> Result<&str> {
    let n = name.trim();
    ensure!(
        (1..=16).contains(&n.len()) && n.bytes().all(|c| c.is_ascii_alphanumeric() || c == b'_'),
        "Geçersiz oyuncu adı (1-16 karakter, harf/rakam/_)"
    );
    Ok(n)
}

fn validate_invite_for_peer(
    invite: &StoredInvite,
    session_id: &str,
    token: &str,
    peer_uid: &str,
    current_time: i64,
) -> Result<()> {
    ensure!(invite.session_id == session_id, "Davet oturumu eşleşmiyor");
    ensure!(!invite.revoked, "Davet iptal edilmiş");
    ensure!(invite.expires_at > current_time, "Davetin süresi dolmuş");
    ensure!(invite.uses < invite.max_uses, "Davet kullanım limiti dolmuş");
    if !invite.to_uid.is_empty() {
        ensure!(invite.to_uid == peer_uid, "Bu davet başka bir kullanıcı için");
    }
    let got_hash = hash_token(token);
    ensure!(
        bool::from(got_hash.as_bytes().ct_eq(invite.token_hash.as_bytes())),
        "Geçersiz davet anahtarı"
    );
    Ok(())
}

fn bridge_encrypted_to_plain(
    mut enc_stream: TcpStream,
    mut plain_stream: TcpStream,
    rx_key: [u8; 32],
    tx_key: [u8; 32],
    rx_dir: u8,
    tx_dir: u8,
    stop: Arc<AtomicBool>,
) {
    let mut enc_rx = match enc_stream.try_clone() {
        Ok(s) => s,
        Err(_) => return,
    };
    let mut plain_tx = match plain_stream.try_clone() {
        Ok(s) => s,
        Err(_) => return,
    };
    let stop_a = stop.clone();
    let t_a = thread::spawn(move || {
        let mut seq = 0u64;
        while !stop_a.load(Ordering::Relaxed) {
            match read_frame(&mut enc_rx) {
                Ok(Some(cipher)) => match decrypt_frame(&rx_key, rx_dir, seq, &cipher) {
                    Ok(plain) => {
                        seq = seq.saturating_add(1);
                        if plain_tx.write_all(&plain).is_err() || plain_tx.flush().is_err() {
                            break;
                        }
                    }
                    Err(_) => break,
                },
                _ => break,
            }
        }
        stop_a.store(true, Ordering::Relaxed);
        let _ = plain_tx.shutdown(std::net::Shutdown::Both);
    });

    let mut buf = [0u8; 16384];
    let mut seq = 0u64;
    while !stop.load(Ordering::Relaxed) {
        match plain_stream.read(&mut buf) {
            Ok(0) => break,
            Ok(n) => match encrypt_frame(&tx_key, tx_dir, seq, &buf[..n]) {
                Ok(cipher) => {
                    seq = seq.saturating_add(1);
                    if write_frame(&mut enc_stream, &cipher).is_err() {
                        break;
                    }
                }
                Err(_) => break,
            },
            Err(e) if e.kind() == ErrorKind::WouldBlock || e.kind() == ErrorKind::TimedOut => {
                continue
            }
            Err(_) => break,
        }
    }
    stop.store(true, Ordering::Relaxed);
    let _ = enc_stream.shutdown(std::net::Shutdown::Both);
    let _ = t_a.join();
}

fn handle_incoming_host_peer(
    mut peer_stream: TcpStream,
    st: Shared,
    sid_c: String,
    wname_c: String,
    stop_c: Arc<AtomicBool>,
) {
    let _ = peer_stream.set_nonblocking(false);
    let _ = peer_stream.set_read_timeout(Some(Duration::from_secs(10)));
    let _ = peer_stream.set_write_timeout(Some(Duration::from_secs(10)));
    let hs_bytes = match read_frame(&mut peer_stream) {
        Ok(Some(b)) => b,
        _ => return,
    };
    let hs: Value = match serde_json::from_slice(&hs_bytes) {
        Ok(v) => v,
        Err(_) => {
            let _ = write_frame(
                &mut peer_stream,
                &json!({"ok":false,"error":"Bozuk el sıkışma"}).to_string().into_bytes(),
            );
            return;
        }
    };
    let inv_id = text(&hs["invite_id"]);
    let token = text(&hs["token"]);
    let peer_uid = text(&hs["peer_uid"]);
    let client_nonce = match B64.decode(text(&hs["client_nonce"])) {
        Ok(n) if n.len() == 16 => n,
        _ => {
            let _ = write_frame(
                &mut peer_stream,
                &json!({"ok":false,"error":"Geçersiz nonce"}).to_string().into_bytes(),
            );
            return;
        }
    };
    let validation = (|| -> Result<u16> {
        let mut rt = st.coop.lock().map_err(|_| anyhow::anyhow!("Kilit"))?;
        let port = rt
            .share
            .as_ref()
            .filter(|sh| sh.session_id == sid_c)
            .map(|sh| sh.lan_port)
            .context("Oturum kapalı")?;
        let inv = rt
            .active_invites
            .get_mut(inv_id)
            .context("Davet bulunamadı")?;
        validate_invite_for_peer(inv, &sid_c, token, peer_uid, now())?;
        inv.uses = inv.uses.saturating_add(1);
        inv.status = "accepted".into();
        if let Some(sh) = rt.share.as_mut() {
            sh.active_peers = sh.active_peers.saturating_add(1);
        }
        Ok(port)
    })();
    let target_lan_port = match validation {
        Ok(p) => p,
        Err(e) => {
            let _ = write_frame(
                &mut peer_stream,
                &json!({"ok":false,"error":e.to_string()}).to_string().into_bytes(),
            );
            return;
        }
    };

    let mut host_nonce = [0u8; 16];
    rand::RngCore::fill_bytes(&mut rand::rngs::OsRng, &mut host_nonce);
    let ok_msg = json!({
        "ok": true,
        "session_id": sid_c,
        "world_name": wname_c,
        "host_nonce": B64.encode(host_nonce)
    });
    if write_frame(&mut peer_stream, ok_msg.to_string().as_bytes()).is_err() {
        return;
    }
    let lan_stream = match TcpStream::connect(("127.0.0.1", target_lan_port)) {
        Ok(s) => s,
        Err(_) => {
            if let Ok(mut rt) = st.coop.lock() {
                rt.last_error = Some("Minecraft LAN sunucusuna bağlanılamadı".into());
            }
            return;
        }
    };
    let _ = peer_stream.set_read_timeout(None);
    let _ = peer_stream.set_write_timeout(None);
    let _ = lan_stream.set_read_timeout(Some(Duration::from_millis(500)));
    let c2h_key = derive_directional_key("corbel-coop-c2h-v1", token, &client_nonce, &host_nonce);
    let h2c_key = derive_directional_key("corbel-coop-h2c-v1", token, &client_nonce, &host_nonce);
    let conn_stop = Arc::new(AtomicBool::new(stop_c.load(Ordering::Relaxed)));
    bridge_encrypted_to_plain(peer_stream, lan_stream, c2h_key, h2c_key, 1, 2, conn_stop);
    if let Ok(mut rt) = st.coop.lock() {
        if let Some(sh) = rt.share.as_mut() {
            sh.active_peers = sh.active_peers.saturating_sub(1);
        }
    }
}

fn read_relay_line(stream: &mut TcpStream) -> Result<String> {
    use std::io::BufRead;
    let mut reader = std::io::BufReader::new(stream.try_clone()?);
    let mut line = String::new();
    let n = reader.by_ref().take(128).read_line(&mut line)?;
    ensure!(n > 0, "Relay bağlantıyı kapattı");
    Ok(line.trim().to_owned())
}

fn spawn_relay_host_listener(
    relay_addr: String,
    room_code: String,
    st: Shared,
    sid: String,
    wname: String,
    stop: Arc<AtomicBool>,
) {
    thread::spawn(move || {
        while !stop.load(Ordering::Relaxed) {
            let Ok(addr) = relay_addr.parse::<SocketAddr>() else {
                break;
            };
            let Ok(mut stream) = TcpStream::connect_timeout(&addr, Duration::from_secs(5)) else {
                thread::sleep(Duration::from_secs(2));
                continue;
            };
            let _ = stream.set_read_timeout(Some(Duration::from_secs(10)));
            let cmd = format!("REGISTER {room_code}\n");
            if stream.write_all(cmd.as_bytes()).is_err() || stream.flush().is_err() {
                thread::sleep(Duration::from_secs(1));
                continue;
            }
            match read_relay_line(&mut stream) {
                Ok(l) if l == "WAITING" => {}
                _ => {
                    thread::sleep(Duration::from_secs(1));
                    continue;
                }
            }
            // Wait for PAIRED notification (short poll timeouts so stop flag is respected).
            let _ = stream.set_read_timeout(Some(Duration::from_millis(500)));
            let mut paired = false;
            while !stop.load(Ordering::Relaxed) {
                let mut buf = [0u8; 7];
                match stream.read_exact(&mut buf) {
                    Ok(()) if &buf == b"PAIRED\n" => {
                        paired = true;
                        break;
                    }
                    Err(e)
                        if e.kind() == ErrorKind::WouldBlock || e.kind() == ErrorKind::TimedOut =>
                    {
                        continue
                    }
                    _ => break,
                }
            }
            if paired {
                handle_incoming_host_peer(stream, st.clone(), sid.clone(), wname.clone(), stop.clone());
            }
        }
    });
}

fn connect_via_relay(relay_addr: &str, room_code: &str) -> Result<TcpStream> {
    let addr: SocketAddr = relay_addr.parse().context("Relay adresi geçersiz")?;
    let mut stream =
        TcpStream::connect_timeout(&addr, Duration::from_secs(5)).context("Relay bağlantısı kurulamadı")?;
    stream.set_read_timeout(Some(Duration::from_secs(10)))?;
    stream.set_write_timeout(Some(Duration::from_secs(10)))?;
    let cmd = format!("JOIN {room_code}\n");
    stream.write_all(cmd.as_bytes())?;
    stream.flush()?;
    let reply = read_relay_line(&mut stream)?;
    ensure!(reply == "PAIRED", "Relay eşleştirmesi başarısız: {reply}");
    Ok(stream)
}

pub fn start_share_session(
    s: &Shared,
    world_name: &str,
    mc_version: &str,
    lan_port: u16,
    bind_addr: &str,
    run_stun: bool,
) -> Result<Value> {
    ensure!(lan_port > 0, "Geçerli bir LAN portu gerekli");
    let world = if world_name.trim().is_empty() {
        "Tek Oyunculu Dünya".to_owned()
    } else {
        world_name.trim().chars().take(64).collect()
    };
    let listener = TcpListener::bind(bind_addr).context("P2P dinleyici başlatılamadı")?;
    listener.set_nonblocking(true)?;
    let listen_addr = listener.local_addr()?.to_string();
    let session_id = Uuid::new_v4().simple().to_string();
    let room_code = generate_room_code();
    let stop = Arc::new(AtomicBool::new(false));
    let public_candidate = if run_stun {
        discover_stun_candidate(DEFAULT_STUN_SERVER)
    } else {
        None
    };
    let relay_cfg = load_disk(s).relay;
    let relay_addr = if relay_cfg.enabled && !relay_cfg.url.trim().is_empty() {
        Some(relay_cfg.url.trim().to_owned())
    } else {
        None
    };
    let nat_mode = if relay_addr.is_some() {
        "relay".to_owned()
    } else if public_candidate.is_some() {
        "stun".to_owned()
    } else {
        "direct_local".to_owned()
    };

    // Stop any previous share cleanly
    stop_share_session(s);

    {
        let mut rt = s.coop.lock().map_err(|_| anyhow::anyhow!("Co-op kilidi"))?;
        rt.active_invites.clear();
        rt.last_error = None;
        rt.share = Some(ActiveShare {
            session_id: session_id.clone(),
            room_code: room_code.clone(),
            world_name: world.clone(),
            mc_version: mc_version.to_owned(),
            lan_port,
            listen_addr: listen_addr.clone(),
            public_candidate: public_candidate.clone(),
            relay_addr: relay_addr.clone(),
            nat_mode: nat_mode.clone(),
            started_at: now(),
            active_peers: 0,
            stop: stop.clone(),
        });
    }

    if let Some(ra) = relay_addr.clone() {
        spawn_relay_host_listener(
            ra,
            room_code.clone(),
            s.clone(),
            session_id.clone(),
            world.clone(),
            stop.clone(),
        );
    }

    let state = s.clone();
    let sid = session_id.clone();
    let wname = world.clone();
    let stop_direct = stop.clone();
    thread::spawn(move || {
        while !stop_direct.load(Ordering::Relaxed) {
            match listener.accept() {
                Ok((peer_stream, _)) => {
                    let st = state.clone();
                    let sid_c = sid.clone();
                    let wname_c = wname.clone();
                    let stop_c = stop_direct.clone();
                    thread::spawn(move || {
                        handle_incoming_host_peer(peer_stream, st, sid_c, wname_c, stop_c);
                    });
                }
                Err(e) if e.kind() == ErrorKind::WouldBlock => thread::sleep(Duration::from_millis(50)),
                Err(_) => break,
            }
        }
    });

    Ok(json!({
        "ok": true,
        "session_id": session_id,
        "room_code": room_code,
        "world_name": world,
        "mc_version": mc_version,
        "lan_port": lan_port,
        "listen_addr": listen_addr,
        "public_candidate": public_candidate,
        "relay_addr": relay_addr,
        "nat_mode": nat_mode
    }))
}

pub fn stop_share_session(s: &State) {
    if let Ok(mut rt) = s.coop.lock() {
        if let Some(sh) = rt.share.take() {
            sh.stop.store(true, Ordering::Relaxed);
        }
        rt.active_invites.clear();
    }
}

pub fn create_invite_for_friend(
    s: &State,
    to_uid: &str,
    to_name: &str,
    ttl_secs: i64,
    max_uses: u32,
) -> Result<Value> {
    let ttl = ttl_secs.clamp(MIN_INVITE_TTL_SECS, MAX_INVITE_TTL_SECS);
    let max_u = max_uses.clamp(1, 8);
    let (host_uid, host_name) = self_identity(s);
    let token = generate_token();
    let token_hash = hash_token(&token);
    let invite_id = Uuid::new_v4().simple().to_string();
    let created_at = now();
    let expires_at = created_at + ttl;

    let (inv, room_code, relay_addr) = {
        let mut rt = s.coop.lock().map_err(|_| anyhow::anyhow!("Co-op kilidi"))?;
        let sh = rt.share.as_ref().context("Önce bir dünyayı paylaşmalısın")?;
        let host_addr = sh.public_candidate.clone().unwrap_or_else(|| sh.listen_addr.clone());
        let inv = StoredInvite {
            invite_id: invite_id.clone(),
            session_id: sh.session_id.clone(),
            host_uid,
            host_name,
            to_uid: to_uid.to_owned(),
            to_name: to_name.to_owned(),
            world_name: sh.world_name.clone(),
            mc_version: sh.mc_version.clone(),
            host_addr,
            token_hash,
            expires_at,
            created_at,
            max_uses: max_u,
            uses: 0,
            revoked: false,
            status: "pending".into(),
        };
        let room_code = sh.room_code.clone();
        let relay_addr = sh.relay_addr.clone();
        rt.active_invites.insert(invite_id.clone(), inv.clone());
        (inv, room_code, relay_addr)
    };

    let mut disk = load_disk(s);
    disk.outgoing_invites.push(inv.clone());
    save_disk(s, &disk)?;

    // Invite code encodes JSON payload safely in base64url (includes relay & room code for cross-country play)
    let join_code_json = json!({
        "invite_id": inv.invite_id,
        "session_id": inv.session_id,
        "room_code": room_code,
        "host_addr": inv.host_addr,
        "relay_addr": relay_addr,
        "token": token,
        "world_name": inv.world_name,
        "expires_at": inv.expires_at,
    });
    let join_code = B64
        .encode(join_code_json.to_string().as_bytes())
        .replace('+', "-")
        .replace('/', "_")
        .trim_end_matches('=')
        .to_string();

    Ok(json!({
        "ok": true,
        "invite_id": inv.invite_id,
        "session_id": inv.session_id,
        "room_code": room_code,
        "host_addr": inv.host_addr,
        "relay_addr": relay_addr,
        "world_name": inv.world_name,
        "expires_at": inv.expires_at,
        "to_name": inv.to_name,
        "token": token,
        "join_code": join_code
    }))
}

pub fn join_session_via_tunnel(
    s: &Shared,
    host_addr: &str,
    session_id: &str,
    invite_id: &str,
    token: &str,
    world_name: &str,
) -> Result<Value> {
    join_session_with_relay(s, host_addr, None, "", session_id, invite_id, token, world_name)
}

pub fn join_session_with_relay(
    s: &Shared,
    host_addr: &str,
    relay_addr: Option<&str>,
    room_code: &str,
    session_id: &str,
    invite_id: &str,
    token: &str,
    world_name: &str,
) -> Result<Value> {
    let (peer_uid, peer_name) = self_identity(s);
    // Try direct P2P first; automatically fall back to zero-trust relay if direct fails!
    let direct_attempt = host_addr
        .parse::<SocketAddr>()
        .ok()
        .and_then(|addr| TcpStream::connect_timeout(&addr, Duration::from_secs(3)).ok());

    let (mut probe, transport) = if let Some(stream) = direct_attempt {
        (stream, "direct".to_owned())
    } else if let Some(ra) = relay_addr.filter(|x| !x.trim().is_empty()) {
        (connect_via_relay(ra.trim(), room_code)?, "relay".to_owned())
    } else {
        bail!("Host bağlantısı kurulamadı. Farklı ağlarda (örn. Türkiye ↔ Almanya) oynamak için Relay sunucusu gerekli.")
    };
    probe.set_read_timeout(Some(Duration::from_secs(10)))?;
    probe.set_write_timeout(Some(Duration::from_secs(10)))?;

    let mut client_nonce = [0u8; 16];
    rand::RngCore::fill_bytes(&mut rand::rngs::OsRng, &mut client_nonce);
    let hs = json!({
        "invite_id": invite_id,
        "token": token,
        "client_nonce": B64.encode(client_nonce),
        "peer_uid": peer_uid,
        "peer_name": peer_name,
    });
    write_frame(&mut probe, hs.to_string().as_bytes())?;
    let resp_bytes = read_frame(&mut probe)?.context("Host yanıt vermedi")?;
    let resp: Value = serde_json::from_slice(&resp_bytes)?;
    ensure!(
        resp["ok"] == true,
        "{}",
        text(&resp["error"]).is_empty().then_some("Davet reddedildi").unwrap_or(text(&resp["error"]))
    );
    let host_nonce = B64.decode(text(&resp["host_nonce"])).context("Geçersiz host nonce")?;
    ensure!(host_nonce.len() == 16, "Geçersiz host nonce uzunluğu");
    let c2h_key = derive_directional_key("corbel-coop-c2h-v1", token, &client_nonce, &host_nonce);
    let h2c_key = derive_directional_key("corbel-coop-h2c-v1", token, &client_nonce, &host_nonce);

    // Bind local Minecraft client proxy port
    leave_joined_session(s);
    let local_listener = TcpListener::bind("127.0.0.1:0").context("Yerel tünel açılamadı")?;
    local_listener.set_nonblocking(true)?;
    let local_addr = local_listener.local_addr()?.to_string();
    let stop = Arc::new(AtomicBool::new(false));
    let resolved_world = if world_name.is_empty() {
        text(&resp["world_name"]).to_owned()
    } else {
        world_name.to_owned()
    };

    {
        let mut rt = s.coop.lock().map_err(|_| anyhow::anyhow!("Co-op kilidi"))?;
        rt.join = Some(ActiveJoin {
            session_id: session_id.to_owned(),
            room_code: room_code.to_owned(),
            host_name: text(&resp["host_name"]).to_owned(),
            world_name: resolved_world.clone(),
            host_addr: host_addr.to_owned(),
            local_addr: local_addr.clone(),
            transport: transport.clone(),
            connected: true,
            stop: stop.clone(),
        });
    }

    let stop_bg = stop.clone();
    thread::spawn(move || {
        // Wait up to 60 seconds for Minecraft client to connect to the local proxy port.
        let mut accepted = None;
        let deadline = std::time::Instant::now() + Duration::from_secs(60);
        while !stop_bg.load(Ordering::Relaxed) && std::time::Instant::now() < deadline {
            match local_listener.accept() {
                Ok((mc_stream, _)) => {
                    let _ = mc_stream.set_nonblocking(false);
                    accepted = Some(mc_stream);
                    break;
                }
                Err(e) if e.kind() == ErrorKind::WouldBlock => thread::sleep(Duration::from_millis(50)),
                Err(_) => break,
            }
        }
        let Some(mc_stream) = accepted else {
            stop_bg.store(true, Ordering::Relaxed);
            return;
        };
        let _ = probe.set_read_timeout(None);
        let _ = probe.set_write_timeout(None);
        let _ = mc_stream.set_read_timeout(Some(Duration::from_millis(500)));
        bridge_encrypted_to_plain(probe, mc_stream, h2c_key, c2h_key, 2, 1, stop_bg);
    });

    Ok(json!({
        "ok": true,
        "local_addr": local_addr,
        "friendly_label": format!("{} · {}", resolved_world, if transport == "relay" { "Relay Tüneli Aktif" } else { "Doğrudan P2P Tüneli" }),
        "room_code": room_code,
        "transport": transport,
        "session_id": session_id,
        "world_name": resolved_world
    }))
}

pub fn leave_joined_session(s: &State) {
    if let Ok(mut rt) = s.coop.lock() {
        if let Some(j) = rt.join.take() {
            j.stop.store(true, Ordering::Relaxed);
        }
    }
}

fn decode_join_code(code: &str) -> Result<Value> {
    let trimmed = code.trim().replace('-', "+").replace('_', "/");
    let padded = match trimmed.len() % 4 {
        2 => format!("{trimmed}=="),
        3 => format!("{trimmed}="),
        _ => trimmed,
    };
    let bytes = B64.decode(padded).context("Davet kodu okunamadı")?;
    Ok(serde_json::from_slice(&bytes).context("Davet kodu biçimi geçersiz")?)
}

fn state_json(s: &State) -> Result<Value> {
    let disk = load_disk(s);
    let (uid, name) = self_identity(s);
    let rt = s.coop.lock().map_err(|_| anyhow::anyhow!("Co-op kilidi"))?;
    let share = rt.share.as_ref().map(|sh| {
        json!({
            "session_id": sh.session_id,
            "room_code": sh.room_code,
            "world_name": sh.world_name,
            "mc_version": sh.mc_version,
            "lan_port": sh.lan_port,
            "listen_addr": sh.listen_addr,
            "public_candidate": sh.public_candidate,
            "relay_addr": sh.relay_addr,
            "nat_mode": sh.nat_mode,
            "started_at": sh.started_at,
            "active_peers": sh.active_peers
        })
    });
    let join = rt.join.as_ref().map(|j| {
        json!({
            "session_id": j.session_id,
            "room_code": j.room_code,
            "host_name": j.host_name,
            "world_name": j.world_name,
            "friendly_label": format!("{} · {}", j.world_name, if j.transport == "relay" { "Relay Tüneli Aktif" } else { "Doğrudan P2P Tüneli" }),
            "host_addr": j.host_addr,
            "local_addr": j.local_addr,
            "transport": j.transport,
            "connected": j.connected
        })
    });
    let firebase_configured = s.home.join("coop_firebase.json").is_file();
    let current_time = now();
    let outgoing_invites: Vec<Value> = disk
        .outgoing_invites
        .iter()
        .rev()
        .take(20)
        .map(|inv| {
            let status = if inv.revoked {
                "revoked"
            } else if inv.expires_at <= current_time && inv.status == "pending" {
                "expired"
            } else {
                inv.status.as_str()
            };
            json!({
                "invite_id": inv.invite_id,
                "to_name": inv.to_name,
                "world_name": inv.world_name,
                "expires_at": inv.expires_at,
                "uses": inv.uses,
                "max_uses": inv.max_uses,
                "status": status
            })
        })
        .collect();

    Ok(json!({
        "self": { "uid": uid, "name": name },
        "presence_enabled": disk.presence_enabled,
        "firebase_configured": firebase_configured,
        "relay": disk.relay,
        "friends": disk.friends,
        "requests": disk.requests,
        "share": share,
        "join": join,
        "outgoing_invites": outgoing_invites,
        "incoming_invites": disk.incoming_invites,
        "last_error": rt.last_error,
        "ipc_ready": rt.ipc_port.is_some()
    }))
}

pub fn route(s: &Shared, path: &str, post: bool, b: &Value) -> Result<Value> {
    match (post, path) {
        (false, "coop/state") => state_json(s),
        (true, "coop/presence") => {
            let mut disk = load_disk(s);
            disk.presence_enabled = b["enabled"] == true;
            save_disk(s, &disk)?;
            state_json(s)
        }
        (true, "coop/friends/request") => {
            let target_name = valid_username(text(&b["name"]))?.to_owned();
            let (self_uid, self_name) = self_identity(s);
            ensure!(
                !target_name.eq_ignore_ascii_case(&self_name),
                "Kendine arkadaşlık isteği gönderemezsin"
            );
            let mut disk = load_disk(s);
            ensure!(
                !disk.friends.iter().any(|f| f.name.eq_ignore_ascii_case(&target_name)),
                "Bu kullanıcı zaten arkadaş listende"
            );
            ensure!(
                !disk
                    .requests
                    .iter()
                    .any(|r| r.status == "pending" && r.to_name.eq_ignore_ascii_case(&target_name)),
                "Zaten bekleyen bir istek var"
            );
            let target_uid = if !text(&b["uid"]).is_empty() {
                text(&b["uid"]).to_owned()
            } else {
                account::offline(&target_name)["id"]
                    .as_str()
                    .unwrap_or("")
                    .to_owned()
            };
            let req = FriendRequest {
                id: Uuid::new_v4().simple().to_string(),
                from_uid: self_uid,
                from_name: self_name,
                to_uid: target_uid,
                to_name: target_name,
                status: "pending".into(),
                created_at: now(),
                direction: "outgoing".into(),
            };
            disk.requests.push(req);
            save_disk(s, &disk)?;
            state_json(s)
        }
        (true, "coop/friends/respond") => {
            let req_id = text(&b["id"]);
            let accept = b["accept"] == true;
            let mut disk = load_disk(s);
            let pos = disk
                .requests
                .iter()
                .position(|r| r.id == req_id && r.status == "pending")
                .context("Bekleyen istek bulunamadı")?;
            disk.requests[pos].status = if accept { "accepted" } else { "rejected" }.into();
            if accept {
                let r = disk.requests[pos].clone();
                let (f_uid, f_name) = if r.direction == "incoming" {
                    (r.from_uid, r.from_name)
                } else {
                    (r.to_uid, r.to_name)
                };
                if !disk.friends.iter().any(|f| f.uid == f_uid) {
                    disk.friends.push(CoopFriend {
                        uid: f_uid,
                        name: f_name,
                        online: false,
                        sharing_world: None,
                        last_seen: 0,
                        offline_account: true,
                    });
                }
            }
            save_disk(s, &disk)?;
            state_json(s)
        }
        (true, "coop/friends/remove") => {
            let uid = text(&b["uid"]);
            let mut disk = load_disk(s);
            disk.friends.retain(|f| f.uid != uid);
            save_disk(s, &disk)?;
            state_json(s)
        }
        (true, "coop/share/start") => {
            let lan_port = u16::try_from(b["lan_port"].as_u64().unwrap_or(0)).unwrap_or(0);
            let world_name = text(&b["world_name"]);
            let mc_version = text(&b["mc_version"]);
            let run_stun = b["stun"] != false;
            let bind_addr = if b["loopback_only"] == true {
                "127.0.0.1:0"
            } else {
                "0.0.0.0:0"
            };
            start_share_session(s, world_name, mc_version, lan_port, bind_addr, run_stun)
        }
        (true, "coop/share/stop") => {
            stop_share_session(s);
            state_json(s)
        }
        (true, "coop/invite/create") => {
            let to_uid = text(&b["to_uid"]);
            let to_name = text(&b["to_name"]);
            let ttl_secs = b["ttl_secs"].as_i64().unwrap_or(DEFAULT_INVITE_TTL_SECS);
            let max_uses = u32::try_from(b["max_uses"].as_u64().unwrap_or(1)).unwrap_or(1);
            create_invite_for_friend(s, to_uid, to_name, ttl_secs, max_uses)
        }
        (true, "coop/invite/revoke") => {
            let invite_id = text(&b["invite_id"]);
            {
                let mut rt = s.coop.lock().map_err(|_| anyhow::anyhow!("Co-op kilidi"))?;
                if let Some(inv) = rt.active_invites.get_mut(invite_id) {
                    inv.revoked = true;
                    inv.status = "revoked".into();
                }
            }
            let mut disk = load_disk(s);
            if let Some(inv) = disk.outgoing_invites.iter_mut().find(|i| i.invite_id == invite_id) {
                inv.revoked = true;
                inv.status = "revoked".into();
            }
            save_disk(s, &disk)?;
            state_json(s)
        }
        (true, "coop/invite/respond") => {
            let invite_id = text(&b["invite_id"]);
            let accept = b["accept"] == true;
            let mut disk = load_disk(s);
            let pos = disk
                .incoming_invites
                .iter()
                .position(|i| i.invite_id == invite_id)
                .context("Davet bulunamadı")?;
            if !accept {
                disk.incoming_invites[pos].status = "rejected".into();
                save_disk(s, &disk)?;
                return state_json(s);
            }
            let inv = disk.incoming_invites[pos].clone();
            disk.incoming_invites[pos].status = "accepted".into();
            save_disk(s, &disk)?;
            join_session_via_tunnel(
                s,
                &inv.host_addr,
                &inv.session_id,
                &inv.invite_id,
                &inv.token,
                &inv.world_name,
            )
        }
        (true, "coop/join") => {
            if let Some(code) = b["join_code"].as_str().filter(|c| !c.trim().is_empty()) {
                let decoded = decode_join_code(code)?;
                return join_session_with_relay(
                    s,
                    text(&decoded["host_addr"]),
                    decoded["relay_addr"].as_str(),
                    text(&decoded["room_code"]),
                    text(&decoded["session_id"]),
                    text(&decoded["invite_id"]),
                    text(&decoded["token"]),
                    text(&decoded["world_name"]),
                );
            }
            join_session_with_relay(
                s,
                text(&b["host_addr"]),
                b["relay_addr"].as_str(),
                text(&b["room_code"]),
                text(&b["session_id"]),
                text(&b["invite_id"]),
                text(&b["token"]),
                text(&b["world_name"]),
            )
        }
        (true, "coop/leave") => {
            leave_joined_session(s);
            state_json(s)
        }
        (true, "coop/relay") => {
            let url = text(&b["url"]).trim().to_owned();
            let enabled = b["enabled"] == true;
            if enabled {
                let ok_scheme = url.starts_with("wss://")
                    || url.starts_with("https://")
                    || url.starts_with("ws://127.0.0.1")
                    || url.parse::<SocketAddr>().is_ok();
                ensure!(
                    ok_scheme,
                    "Relay adresi host:port veya wss:// olmalı"
                );
            }
            let mut disk = load_disk(s);
            disk.relay = RelayConfig {
                enabled,
                url,
                fallback_only: b["fallback_only"] != false,
            };
            save_disk(s, &disk)?;
            state_json(s)
        }
        _ => bail!("Bilinmeyen co-op işlemi"),
    }
}

/// Ensures the local loopback IPC HTTP server for the Fabric mod is running.
/// Returns (url, token) to pass to Minecraft via JVM system properties.
pub fn ensure_mod_ipc(s: &Shared) -> Result<(String, String)> {
    {
        let rt = s.coop.lock().map_err(|_| anyhow::anyhow!("Co-op kilidi"))?;
        if let (Some(port), Some(token)) = (rt.ipc_port, rt.ipc_token.clone()) {
            return Ok((format!("http://127.0.0.1:{port}"), token));
        }
    }
    let server = Arc::new(
        tiny_http::Server::http("127.0.0.1:0").map_err(|e| anyhow::anyhow!("IPC: {e}"))?,
    );
    let port = server.server_addr().to_ip().context("IPC port")?.port();
    let token = generate_token();
    {
        let mut rt = s.coop.lock().map_err(|_| anyhow::anyhow!("Co-op kilidi"))?;
        rt.ipc_port = Some(port);
        rt.ipc_token = Some(token.clone());
    }
    let state = s.clone();
    let tok = token.clone();
    thread::spawn(move || {
        for mut req in server.incoming_requests() {
            let auth = req
                .headers()
                .iter()
                .find(|h| h.field.equiv("X-Corbel-Coop-Token"))
                .map(|h| h.value.as_str())
                .unwrap_or("");
            if !bool::from(auth.as_bytes().ct_eq(tok.as_bytes())) {
                let _ = req.respond(
                    tiny_http::Response::from_string(r#"{"error":"unauthorized"}"#)
                        .with_status_code(403),
                );
                continue;
            }
            let url = req.url().to_owned();
            let method = req.method().as_str().to_owned();
            let mut body_buf = Vec::new();
            if method == "POST" {
                let _ = req.as_reader().take(65536).read_to_end(&mut body_buf);
            }
            let body: Value = if body_buf.is_empty() {
                json!({})
            } else {
                serde_json::from_slice(&body_buf).unwrap_or(json!({}))
            };
            let res: Result<Value> = match (method.as_str(), url.as_str()) {
                ("GET", "/together/friends") | ("POST", "/together/share" | "/together/invite" | "/together/stop") =>
                    state.world.lock().unwrap().fabric(&url, &body),
                ("GET", "/status") | ("GET", "/friends") => state_json(&state),
                ("POST", "/share") => {
                    let lan_port =
                        u16::try_from(body["lan_port"].as_u64().unwrap_or(0)).unwrap_or(0);
                    let world_name = text(&body["world_name"]);
                    let mc_version = text(&body["mc_version"]);
                    start_share_session(&state, world_name, mc_version, lan_port, "0.0.0.0:0", true)
                }
                ("POST", "/stop") => {
                    stop_share_session(&state);
                    Ok(json!({"ok":true}))
                }
                ("POST", "/invite") => create_invite_for_friend(
                    &state,
                    text(&body["to_uid"]),
                    text(&body["to_name"]),
                    body["ttl_secs"].as_i64().unwrap_or(DEFAULT_INVITE_TTL_SECS),
                    1,
                ),
                _ => Err(anyhow::anyhow!("not_found")),
            };
            let (code, payload) = match res {
                Ok(v) => (200, v),
                Err(e) => (400, json!({"error": e.to_string()})),
            };
            let mut resp = tiny_http::Response::from_string(payload.to_string()).with_status_code(code);
            if let Ok(h) = tiny_http::Header::from_bytes("Content-Type", "application/json") {
                resp.add_header(h);
            }
            let _ = req.respond(resp);
        }
    });
    Ok((format!("http://127.0.0.1:{port}"), token))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn test_state() -> (tempfile::TempDir, Shared) {
        let dir = tempfile::tempdir().unwrap();
        let s = State::new(dir.path().to_path_buf(), true).unwrap();
        s.config(|c| {
            c["offline_name"] = json!("HostPlayer");
            c["client_uid"] = json!("host-uid-1");
        })
        .unwrap();
        (dir, s)
    }

    #[test]
    fn relay_message_json_roundtrip() {
        let msg = RelayMessage::Register {
            session_id: "sess-123".into(),
            host_proof: "proof-abc".into(),
        };
        let encoded = serde_json::to_string(&msg).unwrap();
        let decoded: RelayMessage = serde_json::from_str(&encoded).unwrap();
        assert_eq!(msg, decoded);
    }

    #[test]
    fn stun_roundtrip_xor_mapped_ipv4() {
        let tx = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
        let req = build_stun_binding_request(&tx);
        assert_eq!(&req[0..2], &[0x00, 0x01]);
        assert_eq!(&req[8..20], &tx);

        // Build a synthetic XOR-MAPPED-ADDRESS response for 203.0.113.42:54321
        let ip = [203u8, 0, 113, 42];
        let port = 54321u16;
        let cookie = STUN_MAGIC_COOKIE.to_be_bytes();
        let xport = port ^ ((STUN_MAGIC_COOKIE >> 16) as u16);
        let mut resp = vec![0x01, 0x01, 0x00, 0x0c];
        resp.extend_from_slice(&cookie);
        resp.extend_from_slice(&tx);
        resp.extend_from_slice(&0x0020u16.to_be_bytes());
        resp.extend_from_slice(&0x0008u16.to_be_bytes());
        resp.extend_from_slice(&[0x00, 0x01]);
        resp.extend_from_slice(&xport.to_be_bytes());
        resp.extend_from_slice(&[
            ip[0] ^ cookie[0],
            ip[1] ^ cookie[1],
            ip[2] ^ cookie[2],
            ip[3] ^ cookie[3],
        ]);
        let parsed = parse_stun_binding_response(&resp, &tx).unwrap();
        assert_eq!(parsed.to_string(), "203.0.113.42:54321");
    }

    #[test]
    fn crypto_replay_and_direction_protection() {
        let k = derive_directional_key("corbel-coop-c2h-v1", "secret", b"0123456789abcdef", b"fedcba9876543210");
        let ct = encrypt_frame(&k, 1, 0, b"hello minecraft").unwrap();
        assert_eq!(decrypt_frame(&k, 1, 0, &ct).unwrap(), b"hello minecraft");
        // Replay with wrong sequence number fails
        assert!(decrypt_frame(&k, 1, 1, &ct).is_err());
        // Reflection with wrong direction byte fails
        assert!(decrypt_frame(&k, 2, 0, &ct).is_err());
    }

    #[test]
    fn invite_security_checks() {
        let token = "valid-secret-token";
        let inv = StoredInvite {
            invite_id: "inv1".into(),
            session_id: "sess1".into(),
            host_uid: "host-1".into(),
            host_name: "Host".into(),
            to_uid: "friend-1".into(),
            to_name: "Friend".into(),
            world_name: "TestWorld".into(),
            mc_version: "26.1.2".into(),
            host_addr: "127.0.0.1:12345".into(),
            token_hash: hash_token(token),
            expires_at: 2000,
            created_at: 1000,
            max_uses: 1,
            uses: 0,
            revoked: false,
            status: "pending".into(),
        };
        assert!(validate_invite_for_peer(&inv, "sess1", token, "friend-1", 1500).is_ok());
        assert!(validate_invite_for_peer(&inv, "sess1", "wrong-token", "friend-1", 1500).is_err());
        assert!(validate_invite_for_peer(&inv, "sess1", token, "intruder", 1500).is_err());
        assert!(validate_invite_for_peer(&inv, "sess1", token, "friend-1", 2500).is_err());
        assert!(validate_invite_for_peer(&inv, "sess1", token, "", 1500).is_err());
        assert!(validate_invite_for_peer(&inv, "sess2", token, "friend-1", 1500).is_err());
        assert!(validate_invite_for_peer(&inv, "sess1", token, "friend-1", 2000).is_err());
        let mut used = inv.clone();
        used.uses = used.max_uses;
        assert!(validate_invite_for_peer(&used, "sess1", token, "friend-1", 1500).is_err());
        let mut revoked = inv.clone();
        revoked.revoked = true;
        assert!(validate_invite_for_peer(&revoked, "sess1", token, "friend-1", 1500).is_err());
    }

    #[test]
    fn friend_request_accept_and_duplicate_guard() {
        let (_dir, s) = test_state();
        route(&s, "coop/friends/request", true, &json!({"name": "Alice"})).unwrap();
        assert!(route(&s, "coop/friends/request", true, &json!({"name": "Alice"})).is_err());
        assert!(route(&s, "coop/friends/request", true, &json!({"name": "HostPlayer"})).is_err());

        let st = route(&s, "coop/state", false, &json!({})).unwrap();
        let req_id = st["requests"][0]["id"].as_str().unwrap().to_owned();
        let after = route(
            &s,
            "coop/friends/respond",
            true,
            &json!({"id": req_id, "accept": true}),
        )
        .unwrap();
        assert_eq!(after["friends"].as_array().unwrap().len(), 1);
        assert_eq!(after["friends"][0]["name"], "Alice");
    }

    #[test]
    fn end_to_end_two_peer_encrypted_tunnel_and_reject_unauthorized() {
        // Simulated Minecraft integrated LAN server (echoes bytes prefixed with "WORLD:")
        let lan_listener = TcpListener::bind("127.0.0.1:0").unwrap();
        let lan_port = lan_listener.local_addr().unwrap().port();
        let lan_thread = thread::spawn(move || {
            let (mut conn, _) = lan_listener.accept().unwrap();
            let mut buf = [0u8; 256];
            let n = conn.read(&mut buf).unwrap();
            let mut reply = b"WORLD:".to_vec();
            reply.extend_from_slice(&buf[..n]);
            conn.write_all(&reply).unwrap();
        });

        let (_hdir, host) = test_state();
        let share = start_share_session(&host, "MVP Dunyasi", "26.1.2", lan_port, "127.0.0.1:0", false).unwrap();
        let host_addr = share["listen_addr"].as_str().unwrap().to_owned();
        let session_id = share["session_id"].as_str().unwrap().to_owned();

        let invite = create_invite_for_friend(&host, "guest-uid-2", "GuestPlayer", 300, 1).unwrap();
        let invite_id = invite["invite_id"].as_str().unwrap().to_owned();
        let join_code = invite["join_code"].as_str().unwrap().to_owned();

        // Guest state (second launcher instance)
        let (_gdir, guest) = test_state();
        guest
            .config(|c| {
                c["offline_name"] = json!("GuestPlayer");
                c["client_uid"] = json!("guest-uid-2");
            })
            .unwrap();

        // Unauthorized peer with wrong token MUST be rejected before touching LAN server
        let bad = join_session_via_tunnel(&guest, &host_addr, &session_id, &invite_id, "bad-token", "MVP");
        assert!(bad.is_err());

        // Authorized peer joins via join_code and transfers encrypted bytes end-to-end
        let joined = route(&guest, "coop/join", true, &json!({"join_code": join_code})).unwrap();
        let local_addr = joined["local_addr"].as_str().unwrap().to_owned();
        let mut mc_client = TcpStream::connect(&local_addr).unwrap();
        mc_client.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
        mc_client.write_all(b"JOIN_HANDSHAKE").unwrap();
        let mut resp = [0u8; 64];
        let n = mc_client.read(&mut resp).unwrap();
        assert_eq!(&resp[..n], b"WORLD:JOIN_HANDSHAKE");

        leave_joined_session(&guest);
        stop_share_session(&host);
        lan_thread.join().unwrap();
    }

    #[test]
    fn end_to_end_via_relay_server_cross_network_sim() {
        use std::io::{BufRead, BufReader};
        // Minimal in-test relay server simulating a VPS between Turkey (host) and Germany (guest)
        let relay_listener = TcpListener::bind("127.0.0.1:0").unwrap();
        let relay_addr = relay_listener.local_addr().unwrap().to_string();
        thread::spawn(move || {
            let rooms: Arc<Mutex<HashMap<String, TcpStream>>> = Arc::new(Mutex::new(HashMap::new()));
            for incoming in relay_listener.incoming() {
                let Ok(mut stream) = incoming else { break };
                let r = rooms.clone();
                thread::spawn(move || {
                    let mut reader = BufReader::new(stream.try_clone().unwrap());
                    let mut line = String::new();
                    if reader.read_line(&mut line).unwrap_or(0) == 0 {
                        return;
                    }
                    let mut parts = line.trim().split_whitespace();
                    let cmd = parts.next().unwrap_or("");
                    let code = parts.next().unwrap_or("").to_owned();
                    if cmd == "REGISTER" {
                        let _ = stream.write_all(b"WAITING\n");
                        let _ = stream.flush();
                        r.lock().unwrap().insert(code, stream);
                    } else if cmd == "JOIN" {
                        let host_opt = r.lock().unwrap().remove(&code);
                        let Some(mut host_s) = host_opt else {
                            let _ = stream.write_all(b"ERROR not_found\n");
                            return;
                        };
                        let _ = host_s.write_all(b"PAIRED\n");
                        let _ = host_s.flush();
                        let _ = stream.write_all(b"PAIRED\n");
                        let _ = stream.flush();
                        let mut h_rx = host_s.try_clone().unwrap();
                        let mut g_tx = stream.try_clone().unwrap();
                        let t = thread::spawn(move || {
                            let _ = std::io::copy(&mut h_rx, &mut g_tx);
                            let _ = g_tx.shutdown(std::net::Shutdown::Both);
                        });
                        let _ = std::io::copy(&mut stream, &mut host_s);
                        let _ = host_s.shutdown(std::net::Shutdown::Both);
                        let _ = t.join();
                    }
                });
            }
        });

        let lan_listener = TcpListener::bind("127.0.0.1:0").unwrap();
        let lan_port = lan_listener.local_addr().unwrap().port();
        let lan_thread = thread::spawn(move || {
            let (mut conn, _) = lan_listener.accept().unwrap();
            let mut buf = [0u8; 256];
            let n = conn.read(&mut buf).unwrap();
            let mut reply = b"TR_DE_WORLD:".to_vec();
            reply.extend_from_slice(&buf[..n]);
            conn.write_all(&reply).unwrap();
        });

        let (_hdir, host) = test_state();
        route(
            &host,
            "coop/relay",
            true,
            &json!({"enabled": true, "url": relay_addr, "fallback_only": true}),
        )
        .unwrap();
        let share = start_share_session(&host, "TR-DE Dunyasi", "26.1.2", lan_port, "127.0.0.1:0", false).unwrap();
        assert_eq!(share["nat_mode"], "relay");
        let room_code = share["room_code"].as_str().unwrap().to_owned();
        assert!(room_code.starts_with("CORBEL-"));

        // Wait briefly for host to register on relay
        thread::sleep(Duration::from_millis(120));

        let invite = create_invite_for_friend(&host, "de-friend-2", "Hans", 300, 1).unwrap();
        let invite_id = invite["invite_id"].as_str().unwrap().to_owned();
        let token = invite["token"].as_str().unwrap().to_owned();
        let session_id = invite["session_id"].as_str().unwrap().to_owned();

        let (_gdir, guest) = test_state();
        guest
            .config(|c| {
                c["offline_name"] = json!("Hans");
                c["client_uid"] = json!("de-friend-2");
            })
            .unwrap();

        // Force direct connection to fail (port 1 unreachable) -> MUST automatically fall back to relay!
        let joined = join_session_with_relay(
            &guest,
            "127.0.0.1:1",
            Some(&relay_addr),
            &room_code,
            &session_id,
            &invite_id,
            &token,
            "TR-DE Dunyasi",
        )
        .unwrap();
        assert_eq!(joined["transport"], "relay");
        let local_addr = joined["local_addr"].as_str().unwrap().to_owned();
        let mut mc_client = TcpStream::connect(&local_addr).unwrap();
        mc_client.set_read_timeout(Some(Duration::from_secs(5))).unwrap();
        mc_client.write_all(b"MERHABA_HALLO").unwrap();
        let mut resp = [0u8; 64];
        let n = mc_client.read(&mut resp).unwrap();
        assert_eq!(&resp[..n], b"TR_DE_WORLD:MERHABA_HALLO");

        leave_joined_session(&guest);
        stop_share_session(&host);
        lan_thread.join().unwrap();
    }
}
