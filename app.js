// Corbel Launcher — GitHub Releases Live Sync & Interactive UI
const REPO = 'rivendeniz/Corbel-Launcher';
const RELEASES_PAGE = `https://github.com/${REPO}`;
const FALLBACK_VERSION = '2.6.9';
const CACHE_KEY = 'corbel_latest_release_v2';

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__corbelToast);
  window.__corbelToast = setTimeout(() => el.classList.remove('show'), 2800);
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDateTR(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
  } catch {
    return '';
  }
}

function stripLeadingV(tag) {
  return String(tag || '').trim().replace(/^v/i, '');
}

function parseReleaseNotes(body) {
  if (!body) return [];
  return body
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(l => l && !l.startsWith('#'))
    .map(l => l.replace(/^[-*•]\s*/, '').replace(/\*\*/g, ''))
    .slice(0, 6);
}

function pickNewestRelease(list) {
  if (!Array.isArray(list)) return null;
  const valid = list.filter(r => r && !r.draft && r.tag_name);
  if (!valid.length) return null;
  valid.sort((a, b) => new Date(b.published_at || b.created_at || 0) - new Date(a.published_at || a.created_at || 0));
  return valid[0];
}

function applyRelease(data, statusText, isLive) {
  const cleanVer = stripLeadingV(data.tag_name) || FALLBACK_VERSION;
  const assets = Array.isArray(data.assets) ? data.assets : [];
  const exeAsset = assets.find(a => /\.exe$/i.test(a.name || '')) || null;
  const downloadUrl = exeAsset ? exeAsset.browser_download_url : (data.html_url || RELEASES_PAGE);
  const exeName = exeAsset ? exeAsset.name : `Corbel-Launcher-${cleanVer}-Setup.exe`;
  const exeSize = exeAsset ? formatBytes(exeAsset.size) : '';
  const pubDate = formatDateTR(data.published_at);

  document.querySelectorAll('[data-version]').forEach(el => {
    el.textContent = cleanVer;
  });
  document.querySelectorAll('[data-version-v]').forEach(el => {
    el.textContent = 'v' + cleanVer;
  });
  document.querySelectorAll('[data-download-exe]').forEach(el => {
    el.setAttribute('href', downloadUrl);
    if (exeAsset) {
      el.setAttribute('download', exeAsset.name);
    } else {
      el.removeAttribute('download');
    }
  });
  document.querySelectorAll('[data-exe-name]').forEach(el => {
    el.textContent = exeName;
  });

  const metaEl = document.getElementById('release-meta');
  if (metaEl) {
    const parts = [];
    if (isLive) {
      parts.push(`<span class="live-tag">● ${statusText || 'GitHub Releases canlı'}</span>`);
    } else {
      parts.push(`<span style="color:#f59e0b;">● ${statusText || 'GitHub bağlantısı alınamadı (yerel sürüm)'}</span>`);
    }
    if (exeSize) parts.push(`<span>${exeSize}</span>`);
    if (pubDate) parts.push(`<span>${pubDate}</span>`);
    if (exeAsset && typeof exeAsset.download_count === 'number' && exeAsset.download_count > 0) {
      parts.push(`<span>${exeAsset.download_count.toLocaleString('tr-TR')} indirme</span>`);
    }
    parts.push('<button type="button" id="refresh-release-btn" style="background:none;border:1px solid rgba(255,255,255,0.14);color:#cbd5e1;border-radius:999px;padding:2px 9px;font-size:11px;cursor:pointer;">Yenile</button>');
    metaEl.innerHTML = parts.join('');
    document.getElementById('refresh-release-btn')?.addEventListener('click', () => {
      try { localStorage.removeItem(CACHE_KEY); } catch {}
      fetchLatestRelease(true);
    });
  }

  const notes = parseReleaseNotes(data.body);
  if (isLive && notes.length) {
    changelogItems[0] = {
      ver: cleanVer,
      tag: data.prerelease ? 'Son Ön Sürüm' : 'Son GitHub Sürümü',
      latest: true,
      items: notes
    };
  } else {
    changelogItems[0].ver = cleanVer;
  }
  renderChangelog();
}

async function fetchLatestRelease(manual = false) {
  // Show cached version immediately while checking live in background
  if (!manual) {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw);
        if (cached && cached.data && cached.data.tag_name) {
          applyRelease(cached.data, 'Önbellekten · güncelleniyor...', true);
        }
      }
    } catch { /* ignore */ }
  } else {
    toast('GitHub Releases kontrol ediliyor...');
  }

  const bust = manual ? `&_=${Date.now()}` : '';
  let lastError = '';

  // 1) Check full releases list (includes prereleases, sorted by published_at)
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10${bust}`, { cache: 'no-store' });
    if (res.ok) {
      const list = await res.json();
      const newest = pickNewestRelease(list);
      if (newest) {
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: newest })); } catch {}
        applyRelease(newest, newest.prerelease ? 'GitHub Ön Sürüm (canlı)' : 'GitHub Releases canlı', true);
        if (manual) toast(`Güncel sürüm bulundu: v${stripLeadingV(newest.tag_name)}`);
        return;
      }
    } else {
      lastError = res.status === 403 ? 'GitHub API hız sınırı (403)' : res.status === 404 ? 'Release bulunamadı veya repo gizli (404)' : `HTTP ${res.status}`;
    }
  } catch {
    lastError = 'Ağ/bağlantı engellendi';
  }

  // 2) Fallback: /releases/latest
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest${manual ? `?_=${Date.now()}` : ''}`, { cache: 'no-store' });
    if (res.ok) {
      const release = await res.json();
      if (release && release.tag_name) {
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: release })); } catch {}
        applyRelease(release, 'GitHub Releases canlı', true);
        if (manual) toast(`Güncel sürüm bulundu: v${stripLeadingV(release.tag_name)}`);
        return;
      }
    } else if (!lastError) {
      lastError = `HTTP ${res.status}`;
    }
  } catch {
    if (!lastError) lastError = 'Ağ/bağlantı engellendi';
  }

  // 3) Fallback: latest git tag
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/tags?per_page=1${bust}`, { cache: 'no-store' });
    if (res.ok) {
      const tags = await res.json();
      if (Array.isArray(tags) && tags[0] && tags[0].name) {
        applyRelease({ tag_name: tags[0].name, html_url: RELEASES_PAGE, assets: [] }, 'GitHub tag (canlı)', true);
        if (manual) toast(`Son etiket: ${tags[0].name}`);
        return;
      }
    }
  } catch { /* ignore */ }

  applyRelease(
    { tag_name: `v${FALLBACK_VERSION}`, html_url: RELEASES_PAGE, assets: [] },
    lastError ? `${lastError} · yerel v${FALLBACK_VERSION}` : `Yerel sürüm v${FALLBACK_VERSION}`,
    false
  );
  if (manual && lastError) toast(`Güncellenemedi: ${lastError}`);
}

// ---------- Mobile menu ----------
const menuBtn = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
if (menuBtn && mobileDrawer) {
  menuBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- Launcher preview tabs & instances ----------
const instances = {
  '1.21.11 Fabric': { meta: 'Corbel Tag 1.7.0 aktif · CorbelUI etkin · Java otomatik yönetilir', jar: 'corbeltag-1.21.x.jar', loader: 'Fabric' },
  '26.3 Fabric': { meta: 'SDL3 giriş desteği aktif · ön sürüm eşleştirme desteklenir', jar: 'corbeltag-26.3.jar', loader: 'Fabric (SDL3)' },
  '1.20.1 Forge': { meta: 'Forge yükleyici hazır · Fabric modları otomatik hariç tutulur', jar: 'Kapalı (Forge)', loader: 'Forge' },
  '1.8.9 OptiFine': { meta: 'Klasik sürüm · doğal OptiFine yama sıralaması aktif', jar: 'Kapalı', loader: 'OptiFine' }
};

document.querySelectorAll('.preview-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    document.querySelectorAll('.preview-tab').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.preview-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${target}`));
  });
});

document.querySelectorAll('.inst-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.inst;
    const info = instances[key];
    if (!info) return;
    document.querySelectorAll('.inst-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.getElementById('stage-inst-name').textContent = key;
    document.getElementById('stage-inst-meta').textContent = info.meta;
    document.getElementById('stage-jar').textContent = info.jar;
    document.getElementById('stage-loader').textContent = info.loader;
  });
});

const copyRepoBtn = document.getElementById('copy-repo');
if (copyRepoBtn) {
  copyRepoBtn.addEventListener('click', async () => {
    const url = `https://github.com/${REPO}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast('GitHub bağlantısı kopyalandı');
  });
}

// ---------- Snowy New Year Theme Toggle (mcscene.js data-theme="newyear") ----------
const THEME_KEY = 'corbel_theme';
const LOGO_KEY = 'corbel_ny_logo';
const themeBtn = document.getElementById('theme-toggle');
const brandLogo = document.getElementById('brand-logo');
const faviconEl = document.getElementById('site-favicon');

function getSelectedNyLogo() {
  try {
    return localStorage.getItem(LOGO_KEY) || './ny-logo-hat.svg';
  } catch {
    return './ny-logo-hat.svg';
  }
}

function applyLogoSrc(src) {
  if (brandLogo) brandLogo.src = src;
  if (faviconEl) faviconEl.href = src;
  document.querySelectorAll('.ny-logo-card').forEach(c => {
    c.classList.toggle('active', c.dataset.logo === src);
  });
}

function applyTheme(isSnow, notify = false) {
  if (isSnow) {
    document.documentElement.setAttribute('data-theme', 'newyear');
    if (themeBtn) {
      themeBtn.textContent = '🌙';
      themeBtn.title = 'Gece temasına dön';
    }
    applyLogoSrc(getSelectedNyLogo());
    if (notify) toast('Karlı yılbaşı sahnesi aktif ❄');
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeBtn) {
      themeBtn.textContent = '❄';
      themeBtn.title = 'Karlı yılbaşı temasını aç';
    }
    applyLogoSrc('./logo.svg');
    if (notify) toast('Gece sahnesine dönüldü');
  }
  try { localStorage.setItem(THEME_KEY, isSnow ? 'newyear' : 'night'); } catch {}
}

try {
  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme !== 'night', false);
} catch {
  applyTheme(true, false);
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isSnow = document.documentElement.getAttribute('data-theme') === 'newyear';
    applyTheme(!isSnow, true);
  });
}

document.querySelectorAll('.ny-logo-card').forEach(card => {
  card.addEventListener('click', () => {
    const src = card.dataset.logo;
    if (!src) return;
    try { localStorage.setItem(LOGO_KEY, src); } catch {}
    if (src === './logo.svg') {
      applyLogoSrc(src);
    } else {
      if (document.documentElement.getAttribute('data-theme') !== 'newyear') {
        applyTheme(true, false);
      }
      applyLogoSrc(src);
    }
    toast(`Logo güncellendi: ${card.dataset.label}`);
  });
});

// ---------- Live New Year 2027 Countdown ----------
function getTargetNewYear() {
  const now = new Date();
  const y = now.getFullYear();
  return y < 2027 ? new Date(2027, 0, 1, 0, 0, 0) : new Date(y + 1, 0, 1, 0, 0, 0);
}
const NY_TARGET = getTargetNewYear();
function pad2(n) { return String(Math.max(0, Math.floor(n))).padStart(2, '0'); }

function updateNewYearCountdown() {
  const now = new Date();
  const diff = NY_TARGET.getTime() - now.getTime();
  const timerEl = document.getElementById('ny-cd-timer');
  const dEl = document.getElementById('ny-days');
  const hEl = document.getElementById('ny-hours');
  const mEl = document.getElementById('ny-mins');
  const sEl = document.getElementById('ny-secs');

  if (diff <= 0) {
    if (timerEl) timerEl.innerHTML = `<span class="ny-banner-done">🎉 Mutlu Yıllar ${NY_TARGET.getFullYear()}!</span>`;
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  if (dEl) dEl.textContent = pad2(days);
  if (hEl) hEl.textContent = pad2(hours);
  if (mEl) mEl.textContent = pad2(mins);
  if (sEl) sEl.textContent = pad2(secs);

  if (window.__corbelTagReady && typeof tagModules !== 'undefined') {
    const nyMod = tagModules.find(m => m.id === 'newyear');
    if (nyMod) nyMod.sample = `${days} gün`;
  }
}
updateNewYearCountdown();
setInterval(updateNewYearCountdown, 1000);

// ---------- Falling Snow Overlay ----------
(function initSnow() {
  const cv = document.getElementById('ny-snow');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  let W = 0, H = 0, flakes = [], raf = null;

  function resize() {
    W = cv.width = window.innerWidth;
    H = cv.height = window.innerHeight;
    const count = Math.min(85, Math.max(32, Math.floor((W * H) / 22000)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1 + Math.random() * 2.4,
      vy: 0.45 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.45,
      ph: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.55
    }));
  }

  function tick(t) {
    raf = null;
    if (document.hidden) return;
    ctx.clearRect(0, 0, W, H);
    if (document.documentElement.getAttribute('data-theme') === 'newyear') {
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(t * 0.001 + f.ph) * 0.25;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        if (f.x < -6) f.x = W + 6;
        if (f.x > W + 6) f.x = -6;
        ctx.fillStyle = `rgba(238,246,255,${f.a})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    raf = requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !raf) raf = requestAnimationFrame(tick);
  });
  raf = requestAnimationFrame(tick);
})();

// ---------- Interactive Fireworks Overlay ----------
(function initFireworks() {
  const cv = document.getElementById('ny-fireworks');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, rockets = [], sparks = [], raf = null;
  let soundOn = false;
  let audioCtx = null;

  const palettes = [
    ['#6bffdc', '#27d6f2'],
    ['#ffd166', '#fff1c2'],
    ['#ff5c8a', '#ffd166'],
    ['#c4b5fd', '#7dd3fc'],
    ['#34e3a4', '#fef08a']
  ];

  function playPop() {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(170 + Math.random() * 90, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(42, audioCtx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.19);
    } catch {}
  }

  function resize() {
    W = cv.width = window.innerWidth;
    H = cv.height = window.innerHeight;
  }

  function spawnRocket(targetX, targetY) {
    if (reduced) return;
    const x = Math.max(40, Math.min(W - 40, targetX ?? W * (0.18 + Math.random() * 0.64)));
    const ty = Math.max(70, Math.min(H * 0.52, targetY ?? H * (0.14 + Math.random() * 0.28)));
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    rockets.push({ x, y: H + 10, vx: (Math.random() - 0.5) * 1.4, vy: -(9.5 + Math.random() * 3.8), ty, pal });
    if (!raf) raf = requestAnimationFrame(loop);
  }

  function explode(r) {
    playPop();
    const count = 42 + Math.floor(Math.random() * 24);
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const spd = 1.6 + Math.random() * 4.4;
      sparks.push({
        x: r.x,
        y: r.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        decay: 0.014 + Math.random() * 0.016,
        size: 1.8 + Math.random() * 1.9,
        color: r.pal[i % r.pal.length]
      });
    }
  }

  function loop() {
    raf = null;
    ctx.clearRect(0, 0, W, H);
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.12;
      ctx.fillStyle = r.pal[0];
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2);
      ctx.fill();
      if (r.y <= r.ty || r.vy >= -0.8) {
        explode(r);
        rockets.splice(i, 1);
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.06;
      s.vx *= 0.985;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (rockets.length || sparks.length) {
      raf = requestAnimationFrame(loop);
    }
  }

  function launchSalvo(cx, cy) {
    if (reduced) { toast('Mutlu Yıllar 2027! ✨'); return; }
    for (let i = 0; i < 4; i++) {
      setTimeout(() => spawnRocket(cx ? cx + (i - 1.5) * 90 : undefined, cy), i * 190);
    }
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.getElementById('ny-firework-btn')?.addEventListener('click', () => {
    launchSalvo();
    toast('Mutlu Yıllar 2027! 🎆');
  });
  const sndBtn = document.getElementById('ny-sound-btn');
  if (sndBtn) {
    sndBtn.addEventListener('click', () => {
      soundOn = !soundOn;
      sndBtn.textContent = soundOn ? '🔊' : '🔇';
      sndBtn.setAttribute('aria-pressed', String(soundOn));
      toast(soundOn ? 'Havai fişek sesi açık' : 'Havai fişek sesi kapalı');
    });
  }
})();

// ---------- Corbel Tag 1.7.0 Interactive Explorer ----------
const DEFAULT_MODULES = [
  { id: 'fps', name: 'FPS Göstergesi', cat: 'Performans', sample: 'FPS 165', on: true, color: '#6bffdc', bg: true, alpha: 0.72, shadow: true, x: 16, y: 16 },
  { id: 'fps_low', name: 'FPS Düşük %1', cat: 'Performans', sample: '1% 118', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 16, y: 52 },
  { id: 'fps_graph', name: 'FPS Grafiği', cat: 'Performans', sample: '▅▆█▇█', on: false, color: '#6bffdc', bg: true, alpha: 0.72, shadow: true, x: 16, y: 88 },
  { id: 'frametime', name: 'Kare Süresi Grafiği', cat: 'Performans', sample: '6.1 ms', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 16, y: 124 },
  { id: 'mem_used', name: 'Bellek Kullanımı', cat: 'Performans', sample: 'RAM 2.4G', on: true, color: '#c4b5fd', bg: true, alpha: 0.72, shadow: true, x: 112, y: 16 },
  { id: 'mem_alloc', name: 'Ayrılan Bellek', cat: 'Performans', sample: 'Ayrılan 4G', on: false, color: '#c4b5fd', bg: true, alpha: 0.72, shadow: true, x: 112, y: 52 },
  { id: 'mem_graph', name: 'Bellek Grafiği', cat: 'Performans', sample: '▄▅▅▆▅', on: false, color: '#c4b5fd', bg: true, alpha: 0.72, shadow: true, x: 112, y: 88 },
  { id: 'gc', name: 'Çöp Toplama (GC)', cat: 'Performans', sample: 'GC 14ms', on: false, color: '#fde68a', bg: true, alpha: 0.72, shadow: true, x: 112, y: 124 },
  { id: 'cpu', name: 'CPU Yükü', cat: 'Performans', sample: 'CPU %24', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 215, y: 16 },
  { id: 'sys_info', name: 'Sistem Bilgisi', cat: 'Performans', sample: 'x64 · GPU', on: false, color: '#f3f5f8', bg: true, alpha: 0.72, shadow: true, x: 215, y: 52 },
  { id: 'gfx', name: 'Grafik Ayarları', cat: 'Performans', sample: 'Hızlı · 10c', on: false, color: '#f3f5f8', bg: true, alpha: 0.72, shadow: true, x: 215, y: 88 },
  { id: 'java', name: 'Java Sürümü', cat: 'Performans', sample: 'Java 21', on: false, color: '#f3f5f8', bg: true, alpha: 0.72, shadow: true, x: 16, y: 160 },
  { id: 'os', name: 'İşletim Sistemi', cat: 'Performans', sample: 'Windows 11', on: false, color: '#f3f5f8', bg: true, alpha: 0.72, shadow: true, x: 112, y: 160 },
  { id: 'cores', name: 'CPU Çekirdeği', cat: 'Performans', sample: '8 Çekirdek', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 215, y: 160 },
  { id: 'threads', name: 'İş Parçacığı', cat: 'Performans', sample: '16 Thread', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 16, y: 196 },
  { id: 'uptime', name: 'Oyun Açık Süresi', cat: 'Performans', sample: '01:24:10', on: false, color: '#6bffdc', bg: true, alpha: 0.72, shadow: true, x: 120, y: 196 },
  { id: 'combat', name: 'Savaş Paneli', cat: 'Savaş', sample: '165 FPS · 28ms · 9 CPS', on: true, color: '#6bffdc', bg: true, alpha: 0.78, shadow: true, x: 16, y: 268 },
  { id: 'low_hp', name: 'Düşük Can Uyarısı', cat: 'Savaş', sample: 'Can: Kritik!', on: true, color: '#fca5a5', bg: true, alpha: 0.78, shadow: true, x: 210, y: 268 },
  { id: 'hunger', name: 'Açlık Uyarısı', cat: 'Savaş', sample: 'Açlık Düşük', on: false, color: '#fde68a', bg: true, alpha: 0.72, shadow: true, x: 16, y: 232 },
  { id: 'low_armor', name: 'Zırh Kırılma Uyarısı', cat: 'Savaş', sample: 'Kask %14', on: false, color: '#fca5a5', bg: true, alpha: 0.72, shadow: true, x: 125, y: 232 },
  { id: 'armor_sum', name: 'Zırh Özeti', cat: 'Savaş', sample: 'Elmas x4', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 220, y: 232 },
  { id: 'sprint', name: 'Koşma / Eğilme', cat: 'Savaş', sample: 'Koşu Açık', on: false, color: '#6bffdc', bg: true, alpha: 0.72, shadow: true, x: 310, y: 232 },
  { id: 'item_count', name: 'Eşya Adedi', cat: 'Savaş', sample: 'Totem: 2', on: false, color: '#fde68a', bg: true, alpha: 0.72, shadow: true, x: 310, y: 196 },
  { id: 'fullbright', name: 'Fullbright', cat: 'Dünya', sample: 'Fullbright', on: true, color: '#fde68a', bg: true, alpha: 0.72, shadow: true, x: 310, y: 16 },
  { id: 'zoom', name: 'Yakınlaştırma (C)', cat: 'Dünya', sample: 'Zoom x4', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 310, y: 52 },
  { id: 'date', name: 'Tarih', cat: 'Dünya', sample: '23 Ara 2026', on: false, color: '#f3f5f8', bg: true, alpha: 0.72, shadow: true, x: 310, y: 88 },
  { id: 'altitude', name: 'Yükseklik', cat: 'Dünya', sample: 'Y: 64', on: false, color: '#6bffdc', bg: true, alpha: 0.72, shadow: true, x: 310, y: 124 },
  { id: 'nether', name: 'Nether Koordinatı', cat: 'Dünya', sample: 'N: 12 / -44', on: false, color: '#fca5a5', bg: true, alpha: 0.72, shadow: true, x: 16, y: 268 },
  { id: 'chunk', name: 'Chunk Konumu', cat: 'Dünya', sample: 'C: 6, 3, -2', on: false, color: '#c4b5fd', bg: true, alpha: 0.72, shadow: true, x: 16, y: 52 },
  { id: 'dist', name: 'Mesafe Sayacı', cat: 'Dünya', sample: '1.42 km', on: false, color: '#6bffdc', bg: true, alpha: 0.72, shadow: true, x: 125, y: 52 },
  { id: 'day', name: 'Gün Sayacı', cat: 'Dünya', sample: 'Gün 42', on: false, color: '#fde68a', bg: true, alpha: 0.72, shadow: true, x: 220, y: 52 },
  { id: 'moon', name: 'Ay Fazı', cat: 'Dünya', sample: 'Dolunay', on: false, color: '#f3f5f8', bg: true, alpha: 0.72, shadow: true, x: 310, y: 160 },
  { id: 'daynight', name: 'Gece / Gündüz', cat: 'Dünya', sample: 'Gece', on: false, color: '#c4b5fd', bg: true, alpha: 0.72, shadow: true, x: 16, y: 88 },
  { id: 'speed', name: 'Hız (km/sa)', cat: 'Dünya', sample: '20.2 km/sa', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 112, y: 88 },
  { id: 'newyear', name: 'Yılbaşına Kalan', cat: 'Dünya', sample: '8 gün', on: false, color: '#6bffdc', bg: true, alpha: 0.72, shadow: true, x: 215, y: 88 },
  { id: 'doy', name: 'Yılın Günü', cat: 'Dünya', sample: '357 / 365', on: false, color: '#f3f5f8', bg: true, alpha: 0.72, shadow: true, x: 16, y: 124 },
  { id: 'blockpos', name: 'Blok Konumu', cat: 'Dünya', sample: '96, 64, -352', on: false, color: '#6bffdc', bg: true, alpha: 0.72, shadow: true, x: 112, y: 124 },
  { id: 'facing', name: 'Bakış Açısı', cat: 'Dünya', sample: 'Kuzey · 12°', on: false, color: '#27d6f2', bg: true, alpha: 0.72, shadow: true, x: 215, y: 124 },
  { id: 'origin_dist', name: 'Merkeze Uzaklık', cat: 'Dünya', sample: '364 blok', on: false, color: '#c4b5fd', bg: true, alpha: 0.72, shadow: true, x: 310, y: 268 }
];

let tagModules = DEFAULT_MODULES.map(m => ({ ...m }));
let tagCat = 'Tümü';
let tagMode = 'browser'; // 'browser' | 'settings' | 'layout'
let editingId = null;

function styleBadge(el, m) {
  el.textContent = m.sample;
  el.style.color = m.color;
  el.style.background = m.bg ? `rgba(6, 8, 12, ${m.alpha})` : 'transparent';
  el.style.borderColor = m.bg ? 'rgba(255,255,255,0.14)' : 'transparent';
  el.style.textShadow = m.shadow ? '0 2px 4px rgba(0,0,0,0.9)' : 'none';
}

function setTagMode(mode, modId = null) {
  tagMode = mode;
  editingId = modId;
  const vBrowser = document.getElementById('tag-view-browser');
  const vSettings = document.getElementById('tag-view-settings');
  const vLayout = document.getElementById('tag-view-layout');
  const backBtn = document.getElementById('tag-back-btn');
  const headLabel = document.getElementById('tag-head-label');
  const headSub = document.getElementById('tag-head-sub');
  const layoutBtn = document.getElementById('tag-layout-btn');

  if (!vBrowser || !vSettings || !vLayout) return;
  vBrowser.hidden = mode !== 'browser';
  vSettings.hidden = mode !== 'settings';
  vLayout.hidden = mode !== 'layout';
  backBtn.hidden = mode === 'browser';
  layoutBtn.classList.toggle('active', mode === 'layout');
  layoutBtn.textContent = mode === 'layout' ? 'Bitti' : 'Konum düzenle';

  if (mode === 'browser') {
    headLabel.textContent = 'Corbel';
    headSub.textContent = 'Sağ Shift · 1.7.0';
    renderTags();
    renderHud();
  } else if (mode === 'settings') {
    const m = tagModules.find(x => x.id === modId);
    if (!m) return setTagMode('browser');
    headLabel.textContent = m.name;
    headSub.textContent = m.cat;
    renderSettingsPage(m);
  } else if (mode === 'layout') {
    headLabel.textContent = 'Konum Düzenleyici';
    headSub.textContent = 'Sürükle & bırak';
    renderLayoutStage();
  }
}

function renderTags() {
  const q = (document.getElementById('tag-search')?.value || '').trim().toLocaleLowerCase('tr');
  const list = document.getElementById('tag-list');
  if (!list) return;
  const rows = tagModules.filter(m => {
    const catOk = tagCat === 'Tümü' || (tagCat === 'Açık' ? m.on : m.cat === tagCat);
    const qOk = !q || m.name.toLocaleLowerCase('tr').includes(q) || m.cat.toLocaleLowerCase('tr').includes(q);
    return catOk && qOk;
  });

  const shownEl = document.getElementById('hsm-shown');
  const totalEl = document.getElementById('hsm-total');
  if (shownEl) shownEl.textContent = String(rows.length);
  if (totalEl) totalEl.textContent = String(tagModules.length);

  list.innerHTML = '';
  if (!rows.length) {
    list.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px;color:#677082;font-size:13px;">Eşleşen modül bulunamadı.</div>';
    return;
  }

  rows.forEach(m => {
    const wrap = document.createElement('div');
    wrap.className = `mod-row-wrap ${m.on ? 'on' : ''}`;
    wrap.title = 'Tıkla: aç/kapa · Sağ tık: ayarlar';
    wrap.innerHTML = `
      <button type="button" class="mod-main-btn">
        <div class="mod-row-title">${m.name}</div>
        <div class="mod-row-cat">${m.cat}</div>
      </button>
      <div class="mod-controls">
        <button type="button" class="mod-gear-btn" aria-label="${m.name} ayarları">⚙</button>
        <button type="button" class="mod-toggle-btn" aria-label="${m.name} aç/kapa">
          <span class="switch" aria-hidden="true"></span>
        </button>
      </div>
    `;
    const toggleFn = () => { m.on = !m.on; renderTags(); renderHud(); };
    wrap.querySelector('.mod-main-btn').addEventListener('click', toggleFn);
    wrap.querySelector('.mod-toggle-btn').addEventListener('click', toggleFn);
    wrap.querySelector('.mod-gear-btn').addEventListener('click', () => setTagMode('settings', m.id));
    wrap.addEventListener('contextmenu', e => {
      e.preventDefault();
      setTagMode('settings', m.id);
    });
    list.appendChild(wrap);
  });
}

function renderHud() {
  const canvas = document.getElementById('hud-canvas');
  const count = document.getElementById('hud-count');
  if (!canvas || !count) return;
  const active = tagModules.filter(m => m.on);
  count.textContent = `${active.length} açık`;
  canvas.innerHTML = '';
  if (!active.length) {
    canvas.innerHTML = '<span style="font-size:12px;color:#677082;">Önizleme için en az bir modül aç.</span>';
    return;
  }
  active.forEach(m => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'hud-pill';
    pill.style.cursor = 'pointer';
    styleBadge(pill, m);
    pill.title = `${m.name} ayarlarını aç`;
    pill.addEventListener('click', () => setTagMode('settings', m.id));
    canvas.appendChild(pill);
  });
}

function renderSettingsPage(m) {
  const badge = document.getElementById('ts-preview-badge');
  const tg = document.getElementById('ts-toggle');
  const bgTg = document.getElementById('ts-bg-toggle');
  const shTg = document.getElementById('ts-shadow-toggle');
  const alpha = document.getElementById('ts-alpha');
  const alphaVal = document.getElementById('ts-alpha-val');

  styleBadge(badge, m);
  tg.setAttribute('aria-pressed', String(m.on));
  bgTg.setAttribute('aria-pressed', String(m.bg));
  shTg.setAttribute('aria-pressed', String(m.shadow));
  alpha.value = String(Math.round(m.alpha * 100));
  alphaVal.textContent = `%${alpha.value}`;

  document.querySelectorAll('#ts-swatches .swatch').forEach(sw => {
    sw.classList.toggle('active', sw.dataset.color === m.color);
  });
}

function renderLayoutStage() {
  const stage = document.getElementById('tle-stage');
  if (!stage) return;
  stage.querySelectorAll('.tle-chip').forEach(n => n.remove());
  const active = tagModules.filter(m => m.on);
  active.forEach(m => {
    const chip = document.createElement('div');
    chip.className = 'tle-chip';
    styleBadge(chip, m);
    chip.style.left = `${m.x}px`;
    chip.style.top = `${m.y}px`;
    let dragging = false, ox = 0, oy = 0;

    chip.addEventListener('pointerdown', e => {
      dragging = true;
      chip.setPointerCapture(e.pointerId);
      const r = chip.getBoundingClientRect();
      ox = e.clientX - r.left;
      oy = e.clientY - r.top;
    });
    chip.addEventListener('pointermove', e => {
      if (!dragging) return;
      const sr = stage.getBoundingClientRect();
      const nx = Math.max(4, Math.min(sr.width - chip.offsetWidth - 4, e.clientX - sr.left - ox));
      const ny = Math.max(4, Math.min(sr.height - chip.offsetHeight - 4, e.clientY - sr.top - oy));
      m.x = Math.round(nx);
      m.y = Math.round(ny);
      chip.style.left = `${m.x}px`;
      chip.style.top = `${m.y}px`;
    });
    chip.addEventListener('pointerup', () => { dragging = false; });
    stage.appendChild(chip);
  });
}

// Wire Corbel Tag controls
document.getElementById('tag-back-btn')?.addEventListener('click', () => setTagMode('browser'));
document.getElementById('tag-layout-btn')?.addEventListener('click', () => {
  setTagMode(tagMode === 'layout' ? 'browser' : 'layout');
});
document.getElementById('tag-reset-btn')?.addEventListener('click', () => {
  tagModules = DEFAULT_MODULES.map(m => ({ ...m }));
  setTagMode('browser');
  toast('Corbel Tag varsayılanlara sıfırlandı');
});
document.getElementById('tle-center-reset')?.addEventListener('click', () => {
  tagModules.forEach((m, i) => {
    const def = DEFAULT_MODULES[i];
    if (def) { m.x = def.x; m.y = def.y; }
  });
  renderLayoutStage();
  toast('Gösterge konumları sıfırlandı');
});

document.getElementById('ts-toggle')?.addEventListener('click', () => {
  const m = tagModules.find(x => x.id === editingId); if (!m) return;
  m.on = !m.on; renderSettingsPage(m);
});
document.getElementById('ts-bg-toggle')?.addEventListener('click', () => {
  const m = tagModules.find(x => x.id === editingId); if (!m) return;
  m.bg = !m.bg; renderSettingsPage(m);
});
document.getElementById('ts-shadow-toggle')?.addEventListener('click', () => {
  const m = tagModules.find(x => x.id === editingId); if (!m) return;
  m.shadow = !m.shadow; renderSettingsPage(m);
});
document.getElementById('ts-alpha')?.addEventListener('input', e => {
  const m = tagModules.find(x => x.id === editingId); if (!m) return;
  m.alpha = Number(e.target.value) / 100; renderSettingsPage(m);
});
document.querySelectorAll('#ts-swatches .swatch').forEach(sw => {
  sw.addEventListener('click', () => {
    const m = tagModules.find(x => x.id === editingId); if (!m) return;
    m.color = sw.dataset.color; renderSettingsPage(m);
  });
});
document.querySelectorAll('.ts-preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = tagModules.find(x => x.id === editingId); if (!m) return;
    const map = { tl: [16, 16], tr: [280, 16], bl: [16, 268], br: [260, 268] };
    const p = map[btn.dataset.pos] || [16, 16];
    m.x = p[0]; m.y = p[1];
    toast(`${m.name}: ${btn.textContent} konumuna ayarlandı`);
  });
});

document.querySelectorAll('.tag-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    tagCat = tab.dataset.cat;
    document.querySelectorAll('.tag-tab').forEach(t => t.classList.toggle('active', t === tab));
    renderTags();
  });
});
document.getElementById('tag-search')?.addEventListener('input', renderTags);

// ---------- Changelog ----------
const changelogItems = [
  {
    ver: FALLBACK_VERSION,
    tag: 'Güncel Sürüm',
    latest: true,
    items: [
      'app/Corbel.csproj ve Inno Setup kurulum betiği güncel sürümle eşitlendi.',
      'mods/ içinde corbeltag-1.21.x.jar, corbeltag-26.jar, corbeltag-26.2.jar ve corbeltag-26.3.jar hazır olarak yer alır.'
    ]
  },
  {
    ver: '2.5.7',
    tag: 'Mixin & SDL3 Desteği',
    latest: false,
    items: [
      '1.21.11 Mixin açıklaması (RuntimeVisibleAnnotations) hatası düzeltildi; Rw.java derlemede otomatik onarır.',
      'Minecraft 26.3 SDL3 giriş katmanı desteği eklendi; doğrudan GLFW çağrıları Input sınıfına taşındı.',
      'Ön sürümler (rc, pre, snapshot) için doğru Corbel Tag jar seçimi ve Forge temizliği eklendi.'
    ]
  },
  {
    ver: '2.5.6',
    tag: 'Corbel Tag 1.7.0',
    latest: false,
    items: [
      'Mod menüsü kaydırılabilir kart listesi ve modüle sağ tıklayınca ayrı ayar sayfasıyla yeniden tasarlandı.',
      '12 yeni göstergeyle toplam 56 modüle ulaşıldı.'
    ]
  },
  {
    ver: '2.5.5',
    tag: 'FPS Boost & CorbelUI',
    latest: false,
    items: [
      'FPS Boost en verimli 10 çekirdek Fabric moduyla sadeleştirildi.',
      'CorbelUI resource pack 1.21.9+ min_format/max_format biçimine geçirildi ve ilk açılışta Türkçe dil ayarı eklendi.'
    ]
  },
  {
    ver: '2.0.0',
    tag: 'C# + C++17 Yeniden Yazım',
    latest: false,
    items: [
      'Python sürümü C# (.NET 8) + C++17 yerel çekirdekle yeniden yazıldı.',
      'Aynı web arayüzü API sözleşmesi korunarak native hıza geçildi.'
    ]
  }
];

function renderChangelog() {
  const container = document.getElementById('changelog-list');
  if (!container) return;
  container.innerHTML = '';
  changelogItems.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = `cl-item ${idx === 0 ? 'open' : ''}`;
    el.innerHTML = `
      <button type="button" class="cl-btn">
        <div class="cl-left">
          <span class="cl-ver">v${item.ver}</span>
          <span class="cl-tag ${item.latest ? 'latest' : ''}">${item.tag}</span>
        </div>
        <span class="cl-caret" aria-hidden="true">⌄</span>
      </button>
      <div class="cl-body">
        <ul>${item.items.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
    `;
    el.querySelector('.cl-btn').addEventListener('click', () => el.classList.toggle('open'));
    container.appendChild(el);
  });
}

// Init
window.__corbelTagReady = true;
updateNewYearCountdown();
renderTags();
renderHud();
renderChangelog();
fetchLatestRelease(false);
