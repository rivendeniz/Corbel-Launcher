'use strict';
/* Corbel v2.5.3 Web Sitesi — Etkileşimli Launcher Önizleme, 3B Skin, FPS Boost & Çökme Teşhisi */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lang = 'tr';

  function toast(msg) {
    const box = $('#toasts');
    if (!box) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    box.append(t);
    setTimeout(() => t.remove(), 3000);
  }

  /* ==========================================================================
     1. 7 Corbel Vurgu Rengi + Kış Modu + İmleç Parlaması
     ========================================================================== */
  const ACCENTS = [
    { id: 'turkuaz', name: 'Turkuaz', hex: '#22d3ee', g2: '#67e8f9', g3: '#0891b2', glow: '34, 211, 238', glow2: '103, 232, 249', on: '#04121a' },
    { id: 'zumrut', name: 'Zümrüt', hex: '#22c55e', g2: '#6ee7b7', g3: '#15803d', glow: '34, 197, 94', glow2: '110, 231, 183', on: '#03150a' },
    { id: 'okyanus', name: 'Okyanus', hex: '#38bdf8', g2: '#7dd3fc', g3: '#0284c7', glow: '56, 189, 248', glow2: '125, 211, 252', on: '#04121c' },
    { id: 'ametist', name: 'Ametist', hex: '#a855f7', g2: '#d8b4fe', g3: '#7e22ce', glow: '168, 85, 247', glow2: '216, 180, 254', on: '#ffffff' },
    { id: 'gul', name: 'Gül', hex: '#fb7185', g2: '#fda4af', g3: '#be123c', glow: '251, 113, 133', glow2: '253, 164, 175', on: '#1d0409' },
    { id: 'kehribar', name: 'Kehribar', hex: '#f59e0b', g2: '#fcd34d', g3: '#b45309', glow: '245, 158, 11', glow2: '252, 211, 77', on: '#1c1002' },
    { id: 'kizil', name: 'Kızıl', hex: '#ef4444', g2: '#fca5a5', g3: '#b91c1c', glow: '239, 68, 68', glow2: '252, 165, 165', on: '#ffffff' },
  ];

  function applyAccent(preset) {
    const st = document.documentElement.style;
    st.setProperty('--g', preset.hex);
    st.setProperty('--g2', preset.g2);
    st.setProperty('--g3', preset.g3);
    st.setProperty('--glow', preset.glow);
    st.setProperty('--glow2', preset.glow2);
    st.setProperty('--on', preset.on);
    $$('#accent-pills .accent-dot').forEach((d) => d.classList.toggle('active', d.dataset.id === preset.id));
  }

  function initThemeBar() {
    const host = $('#accent-pills');
    if (host) {
      ACCENTS.forEach((a, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'accent-dot' + (i === 0 ? ' active' : '');
        b.dataset.id = a.id;
        b.title = a.name;
        b.setAttribute('aria-label', a.name);
        b.style.background = a.hex;
        b.style.color = a.hex;
        b.addEventListener('click', () => applyAccent(a));
        host.append(b);
      });
    }

    const wBtn = $('#winter-toggle');
    if (wBtn) {
      wBtn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-winter') !== 'on';
        document.documentElement.setAttribute('data-winter', next ? 'on' : 'off');
        wBtn.classList.toggle('active', next);
        wBtn.setAttribute('aria-pressed', String(next));
        const logoSrc = next ? 'assets/ny-logo-hat.svg' : 'assets/logo.svg';
        ['#nav-logo', '#card-logo', '#rail-logo'].forEach((id) => {
          const el = $(id);
          if (el) el.src = logoSrc;
        });
        if (next && typeof window.corbelFireworks === 'function') window.corbelFireworks(4);
      });
    }

    const fw = $('#fireworks-btn');
    if (fw) fw.addEventListener('click', () => {
      if (typeof window.corbelFireworks === 'function') window.corbelFireworks(6);
    });
  }

  // İmleç cam parıltısı
  document.addEventListener('pointermove', (e) => {
    const panel = e.target.closest('.glass-panel');
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    panel.style.setProperty('--mx', `${e.clientX - r.left}px`);
    panel.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ==========================================================================
     2. Launcher Sekmeleri + Instance Önizleme
     ========================================================================== */
  const INSTANCES = [
    {
      name: 'Survival 1.21.11', letter: 'S', bg: 'linear-gradient(135deg,#22d3ee,#0891b2)',
      mc: '1.21.11', loader: 'Fabric', ram: '4096 MB', mods: 18, worlds: 3, servers: 4,
    },
    {
      name: 'FPS BOOST', letter: 'F', bg: 'linear-gradient(135deg,#34d399,#059669)',
      mc: '1.21.11', loader: 'Fabric', ram: '6144 MB', mods: 74, worlds: 1, servers: 2,
    },
    {
      name: 'Modded Forge', letter: 'M', bg: 'linear-gradient(135deg,#a78bfa,#6d28d9)',
      mc: '1.20.1', loader: 'Forge', ram: '8192 MB', mods: 92, worlds: 2, servers: 1,
    },
    {
      name: 'Classic PvP', letter: 'P', bg: 'linear-gradient(135deg,#fb923c,#ea580c)',
      mc: '1.8.9', loader: 'OptiFine', ram: '2048 MB', mods: 0, worlds: 4, servers: 7,
    },
  ];
  let selInst = 0;

  function renderInstances() {
    const cur = INSTANCES[selInst];
    const art = $('#m-hero-art');
    const nm = $('#m-hero-name');
    const chips = $('#m-hero-chips');
    const grid = $('#m-inst-grid');
    if (!art || !nm || !chips || !grid) return;

    art.style.background = cur.bg;
    art.textContent = cur.letter;
    nm.textContent = cur.name;
    const en = lang === 'en';
    chips.innerHTML = [
      `Minecraft ${cur.mc}`,
      cur.loader,
      `RAM ${cur.ram}`,
      `${cur.mods} ${en ? 'mods' : 'mod'}`,
      `${cur.worlds} ${en ? 'worlds' : 'dünya'}`,
      `${cur.servers} ${en ? 'servers' : 'sunucu'}`,
    ].map((c) => `<span class="m-chip">${c}</span>`).join('');

    grid.innerHTML = '';
    INSTANCES.forEach((inst, idx) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'm-inst-tile' + (idx === selInst ? ' selected' : '');
      tile.innerHTML = `
        <div class="m-inst-box" style="background:${inst.bg}">${inst.letter}</div>
        <strong>${inst.name}</strong>
        <small>${inst.mc} • ${inst.loader}</small>
      `;
      tile.addEventListener('click', () => {
        selInst = idx;
        renderInstances();
      });
      grid.append(tile);
    });
  }

  function simulateProgress(labelTr, labelEn) {
    const txt = $('#win-status-text');
    const fill = $('#win-progress-fill');
    const pct = $('#win-progress-pct');
    if (!txt || !fill || !pct) return;
    let p = 0;
    txt.textContent = lang === 'en' ? labelEn : labelTr;
    const timer = setInterval(() => {
      p = Math.min(100, p + 12);
      fill.style.width = p + '%';
      pct.textContent = p + '%';
      if (p >= 100) {
        clearInterval(timer);
        txt.textContent = (lang === 'en' ? 'Running: ' : 'Oyun çalışıyor: ') + INSTANCES[selInst].name;
        setTimeout(() => {
          fill.style.width = '0%';
          pct.textContent = '0%';
          txt.textContent = lang === 'en' ? 'Ready • Native core (riven_core) active' : 'Hazır • Yerel çekirdek (riven_core) etkin';
        }, 2200);
      }
    }, 90);
  }

  function setupLauncherTabs() {
    const switchTab = (name) => {
      $$('[data-l-tab]').forEach((el) => el.classList.toggle('active', el.dataset.lTab === name));
      $$('[data-l-panel]').forEach((p) => p.classList.toggle('active', p.dataset.lPanel === name));
    };
    $$('[data-l-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.lTab));
    });
    $$('[data-pick-inst]').forEach((el) => {
      el.addEventListener('click', () => {
        selInst = Number(el.dataset.pickInst) || 0;
        switchTab('home');
        renderInstances();
      });
    });
    const launchBtn = $('#m-launch-btn');
    if (launchBtn) launchBtn.addEventListener('click', () => simulateProgress('SHA-1 doğrulanıyor ve başlatılıyor…', 'Verifying SHA-1 & launching…'));
    const repBtn = $('#m-repair-btn');
    if (repBtn) repBtn.addEventListener('click', () => simulateProgress('Sürüm dosyaları ve natives onarılıyor…', 'Repairing version files & natives…'));
  }

  /* ==========================================================================
     3. FPS Boost: Donanım Profili + 40 Hazır Optimizasyon Modu
     ========================================================================== */
  const HW_TIERS = {
    low: {
      ram: '2048 MB', xms: '1024 MB', rd: '6 chunks', sim: '5 chunks', fps: '144 FPS',
      jvm: '-Xmx2048M -Xms1024M -XX:+UseG1GC -XX:MaxGCPauseMillis=100 -XX:G1HeapRegionSize=4M',
    },
    mid: {
      ram: '4096 MB', xms: '2048 MB', rd: '10 chunks', sim: '8 chunks', fps: '260 FPS',
      jvm: '-Xmx4096M -Xms2048M -XX:+UseG1GC -XX:MaxGCPauseMillis=60 -XX:G1HeapRegionSize=8M',
    },
    high: {
      ram: '6144 MB', xms: '6144 MB', rd: '14 chunks', sim: '10 chunks', fps: '260 FPS',
      jvm: '-Xmx6144M -Xms6144M -XX:+UseG1GC -XX:MaxGCPauseMillis=40 -XX:G1HeapRegionSize=16M -XX:+UseStringDeduplication',
    },
    ultra: {
      ram: '8192 MB', xms: '8192 MB', rd: '20 chunks', sim: '14 chunks', fps: '260 FPS',
      jvm: '-Xmx8192M -Xms8192M -XX:+UseG1GC -XX:MaxGCPauseMillis=40 -XX:G1HeapRegionSize=16M -XX:ReservedCodeCacheSize=512M',
    },
  };
  let curTier = 'high';

  const FPS_MODS = [
    ['Fabric API', 'Modların çalışması için gereken temel kütüphane'],
    ['Sodium', 'Çizim motorunu baştan yazar, en büyük FPS artışı'],
    ['Lithium', 'Oyun mantığını hızlandırır (mob AI, fizik, chunk)'],
    ['FerriteCore', 'RAM kullanımını ciddi şekilde azaltır'],
    ['ModernFix', 'Açılışı hızlandırır, bellek ve takılma sorunlarını giderir'],
    ['Entity Culling', 'Görünmeyen yaratıkları ve blok varlıklarını hiç çizmez'],
    ['ImmediatelyFast', 'Arayüz, yazı ve sahne çizimini hızlandırır'],
    ['More Culling', 'Görünmeyen blok yüzeylerini çizmez'],
    ['C2ME', 'Chunk üretimini/yüklemesini çok çekirdeğe yayar'],
    ['ScalableLux', 'Işık hesaplamasını kat kat hızlandırır'],
    ['Noisium', 'Dünya üretimini hızlandırır'],
    ['Memory Leak Fix', 'Bellek sızıntılarını kapatır'],
    ['BadOptimizations', 'Küçük ama etkili motor optimizasyonları'],
    ['Cull Less Leaves', 'Yaprakları daha az çizer, görüntü bozulmaz'],
    ['Enhanced Block Entities', 'Sandık ve tabela çizimini hızlandırır'],
    ['Ksyxis', 'Dünya yükleme süresini kısaltır'],
    ['Dynamic FPS', 'Arka planda kaynak kullanımını düşürür'],
    ['Sodium Extra', 'Sodium için ek grafik ayarları'],
    ['Krypton', 'Çok oyunculu ağ yığınını hafifletir'],
    ['Clumps', 'XP kürelerini birleştirir'],
    ['Language Reload', 'Dil ve kaynak yenilemeyi hızlandırır'],
    ['Saturn', 'Bellek kullanımını azaltır'],
    ['ThreadTweak', 'İş parçacığı önceliklerini düzenler'],
    ['FastQuit', 'Dünyadan çıkışı anında yapar'],
    ['Alternate Current', 'Kızıltaş devrelerini hızlandırır'],
    ['Indium', 'Sodium ile uyumlu mod çizimlerini sağlar'],
    ["Reese's Sodium Options", 'Sodium ayarlarını düzenli menüde toplar'],
    ['Very Many Players', 'Kalabalık sunucularda oyuncu işlemeyi hızlandırır'],
    ['Fast IP Ping', 'Sunucu listesi pingini hızlandırır'],
    ['Mod Menu', 'Kurulu modları listeler ve ayarlarını açar'],
    ['Bobby', 'Uzak chunkları önbelleğe alıp render mesafesini artırır'],
    ['FPS Reducer', 'Pencere odakta değilken FPS düşürür'],
    ['spark', 'FPS/TPS sorunlarını bulan profil aracı'],
    ['Ixeris', 'OpenGL çağrılarını ayrı iş parçacığına alır'],
    ['C2ME Natives', 'C2ME için yerel matematik hızlandırması'],
    ['Smooth Boot', 'Açılış iş parçacıklarını düzenler'],
    ['BiomeBlend', 'Biyom renk geçişlerini hızlandırır'],
    ['Async Locator', 'Harita/yapı arama takılmasını önler'],
    ['Exordium', 'Arayüz çizimini önbelleğe alıp FPS kazandırır'],
    ['DashLoader', 'Kaynak yüklemeyi önbellekle hızlandırır'],
  ];

  function renderHardware() {
    const p = HW_TIERS[curTier];
    const kv = $('#hw-kv');
    const jvm = $('#hw-jvm');
    if (!kv || !jvm) return;
    const en = lang === 'en';
    kv.innerHTML = `
      <div class="kv-box"><span>RAM (-Xmx / -Xms)</span><strong>${p.ram} / ${p.xms}</strong></div>
      <div class="kv-box"><span>${en ? 'Render / Sim' : 'Görüş / Simülasyon'}</span><strong>${p.rd} / ${p.sim}</strong></div>
      <div class="kv-box"><span>maxFps (vsync off)</span><strong>${p.fps}</strong></div>
      <div class="kv-box"><span>${en ? 'Extra Modrinth Pool' : 'Ek Modrinth Havuzu'}</span><strong>+60 ${en ? 'mods' : 'mod'}</strong></div>
    `;
    jvm.textContent = p.jvm;
  }

  function renderMods(q = '') {
    const list = $('#mod-list');
    const badge = $('#mod-count-badge');
    if (!list) return;
    const term = q.trim().toLowerCase();
    const filtered = FPS_MODS.filter(([t, d]) => !term || t.toLowerCase().includes(term) || d.toLowerCase().includes(term));
    if (badge) badge.textContent = `${filtered.length} / 40`;
    list.innerHTML = filtered.map(([title, desc]) => `
      <div class="mod-row">
        <div><strong>${title}</strong><small>${desc}</small></div>
        <span class="mod-ok">1.21.11</span>
      </div>
    `).join('');
  }

  function setupFpsPanel() {
    $$('#tier-btns .tier-btn').forEach((b) => {
      b.addEventListener('click', () => {
        curTier = b.dataset.tier;
        $$('#tier-btns .tier-btn').forEach((x) => x.classList.toggle('active', x === b));
        renderHardware();
      });
    });
    const search = $('#mod-search');
    if (search) search.addEventListener('input', () => renderMods(search.value));
    renderHardware();
    renderMods();
  }

  /* ==========================================================================
     4. Otomatik Çökme Teşhisi (Crash.cs)
     ========================================================================== */
  const CRASHES = [
    {
      id: 'ram',
      labelTr: 'Bellek Tükendi (RAM)', labelEn: 'Out of Memory (RAM)',
      hint: 'java.lang.OutOfMemoryError: Java heap space',
      rc: 'exit 1',
      titleTr: 'Bellek (RAM) yetersiz kaldı', titleEn: 'Insufficient RAM',
      detailTr: 'Oyun 4096 MB RAM ile başlatılırken Java belleği tükendi. Mod ve shader yükü arttıkça daha fazla RAM gerekir.',
      detailEn: 'Java heap exhausted with 4096 MB allocated. Heavy modpacks and shaders require higher RAM limits.',
      excerpt: 'Description: Unexpected error\njava.lang.OutOfMemoryError: Java heap space\n— Log —\n[Render thread/ERROR]: Caught OutOfMemoryError during chunk rebuild',
      adviceTr: 'Öneri: Bellek artırımı yetmezse mod sayısını azalt veya shaderları kapat.',
      adviceEn: 'Advice: If bumping RAM is not enough, disable heavy shaders or trim mods.',
      fixTr: "RAM'i 8192 MB yap ve başlat", fixEn: 'Bump RAM to 8192 MB & relaunch',
    },
    {
      id: 'mods',
      labelTr: 'Mod Bağımlılık Hatası', labelEn: 'Mod Dependency Error',
      hint: 'ModResolutionException / Missing dependency',
      rc: 'exit 1',
      titleTr: 'Mod kaynaklı başlatma hatası', titleEn: 'Mod-induced startup crash',
      detailTr: 'Modlardan biri oyunu başlatırken hata verdi; uyumsuz sürüm veya eksik bağımlılık olabilir.',
      detailEn: 'A mod failed during Fabric/Forge resolution due to a missing dependency or version mismatch.',
      excerpt: 'net.fabricmc.loader.impl.FormattedException: Mod resolution failed!\nMissing or unsupported mandatory dependencies:\nMod ID: "sodium", Requested by: "iris"',
      adviceTr: 'Öneri: Otomatik düzeltme tüm modları (Corbel Tag hariç) devre dışı bırakır; suçluyu kolayca bulabilirsin.',
      adviceEn: 'Advice: One-click fix disables mods (except Corbel Tag) so you can isolate the culprit.',
      fixTr: 'Modları kapat ve başlat', fixEn: 'Disable mods & relaunch',
    },
    {
      id: 'files',
      labelTr: 'Bozuk / Eksik Dosya', labelEn: 'Corrupt / Missing JAR',
      hint: 'SHA-1 mismatch / Invalid or corrupt jarfile',
      rc: 'exit -1',
      titleTr: 'Oyun dosyaları bozuk veya eksik', titleEn: 'Corrupt or missing game files',
      detailTr: 'Kütüphane veya varlık dosyalarında bozulma/eksik indirme var gibi görünüyor.',
      detailEn: 'A library or asset failed SHA-1 verification or could not be opened.',
      excerpt: 'Error: Invalid or corrupt jarfile libraries/net/minecraft/client-1.21.11.jar\nCaused by: java.util.zip.ZipException: zip END header not found',
      adviceTr: 'Öneri: Onarım, bozuk kütüphane ve varlık dosyalarını SHA-1 doğrulamasıyla yeniden indirir.',
      adviceEn: 'Advice: Repair re-downloads damaged libraries and assets with SHA-1 verification.',
      fixTr: 'Sürümü onar ve başlat', fixEn: 'Repair version & relaunch',
    },
    {
      id: 'gpu',
      labelTr: 'OpenGL / Sürücü Hatası', labelEn: 'OpenGL / Driver Crash',
      hint: 'GLFW error 65542 / WGL pixel format',
      rc: 'exit -1073741819',
      titleTr: 'Ekran kartı / OpenGL başlatılamadı', titleEn: 'GPU / OpenGL initialization failed',
      detailTr: 'OpenGL/ekran kartı başlatılamadı; sürücü eski ya da grafik ayarı sorunlu olabilir.',
      detailEn: 'OpenGL context could not be created; graphics driver may be outdated.',
      excerpt: 'org.lwjgl.glfw.GLFWException: WGL: The driver does not appear to support OpenGL\n— JVM hs_err_pid —\n# Problematic frame: C [nvoglv64.dll+0x1a4c20]',
      adviceTr: 'Öneri: Ekran kartı sürücünü güncelle ve oyun içi shader ayarını kapat.',
      adviceEn: 'Advice: Update your GPU driver and disable incompatible shaders.',
      fixTr: 'Tekrar dene', fixEn: 'Retry launch',
    },
  ];
  let selCrash = 0;

  function renderCrash(fixed = false) {
    const c = CRASHES[selCrash];
    const en = lang === 'en';
    const list = $('#crash-scenarios');
    const card = $('#crash-diag-card');
    if (!list || !card) return;

    list.innerHTML = '';
    CRASHES.forEach((sc, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'scenario-btn' + (idx === selCrash ? ' active' : '');
      b.innerHTML = `<strong>${en ? sc.labelEn : sc.labelTr}</strong><small>${sc.hint}</small>`;
      b.addEventListener('click', () => {
        selCrash = idx;
        renderCrash(false);
      });
      list.append(b);
    });

    card.classList.toggle('fixed', fixed);
    $('#crash-title').textContent = fixed ? (en ? 'Fix applied — relaunching!' : 'Düzeltme uygulandı — yeniden başlatılıyor!') : (en ? c.titleEn : c.titleTr);
    $('#crash-rc').textContent = fixed ? 'OK' : c.rc;
    $('#crash-detail').textContent = en ? c.detailEn : c.detailTr;
    $('#crash-excerpt').textContent = c.excerpt;
    $('#crash-advice').textContent = en ? c.adviceEn : c.adviceTr;
    const btn = $('#crash-fix-btn');
    btn.textContent = fixed ? (en ? 'Reset Demo' : 'Örneği Sıfırla') : (en ? c.fixEn : c.fixTr);
    btn.onclick = () => renderCrash(!fixed);
  }

  /* ==========================================================================
     5. Oyun İçi Sağ Shift HUD + CorbelUI.zip Gündüz/Gece Önizleme
     ========================================================================== */
  const HUD_ITEMS = [
    { key: 'fps', label: 'FPS', val: '342 FPS', on: true },
    { key: 'cps', label: 'CPS', val: '12 | 8 CPS', on: true },
    { key: 'coords', label: 'XYZ', val: '148 / 72 / -412', on: true },
    { key: 'ping', label: 'Ping', val: '19 ms', on: true },
    { key: 'speed', label: 'Hız', val: '5.6 m/s', on: false },
    { key: 'armor', label: 'Zırh', val: 'Elmas %94', on: true },
  ];

  function renderHud() {
    const widgets = $('#hud-overlay-widgets');
    const toggles = $('#hud-toggles');
    if (!widgets || !toggles) return;

    widgets.innerHTML = HUD_ITEMS.map((w) => `
      <div class="hud-widget${w.on ? '' : ' hidden'}">
        <span>${w.label}</span><strong>${w.val}</strong>
      </div>
    `).join('');

    toggles.innerHTML = '';
    HUD_ITEMS.forEach((w) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hud-chk' + (w.on ? ' on' : '');
      b.textContent = w.label;
      b.addEventListener('click', () => {
        w.on = !w.on;
        renderHud();
      });
      toggles.append(b);
    });
  }

  function setupHudPanel() {
    renderHud();
    const sim = $('#mc-screen-sim');
    const lbl = $('#mc-tone-label');
    const dayBtn = $('#tone-day-btn');
    const nightBtn = $('#tone-night-btn');
    if (!sim || !dayBtn || !nightBtn) return;
    dayBtn.addEventListener('click', () => {
      sim.classList.remove('night');
      dayBtn.classList.add('active'); nightBtn.classList.remove('active');
      if (lbl) lbl.textContent = lang === 'en' ? 'CorbelUI.zip • Day Panorama' : 'CorbelUI.zip • Gündüz Panoraması';
    });
    nightBtn.addEventListener('click', () => {
      sim.classList.add('night');
      nightBtn.classList.add('active'); dayBtn.classList.remove('active');
      if (lbl) lbl.textContent = lang === 'en' ? 'CorbelUI.zip • Night Panorama' : 'CorbelUI.zip • Gece Panoraması';
    });
  }

  /* ==========================================================================
     6. Gerçek CSS 3B Minecraft Karakteri (web/extras.js mcFigure uyarlaması)
     ========================================================================== */
  const MC_PARTS = [
    { k: 'head', w: 8, h: 8, d: 8, u: 0, v: 0, ou: 32, ov: 0, x: 0, y: 0, sw: 0 },
    { k: 'body', w: 8, h: 12, d: 4, u: 16, v: 16, ou: 16, ov: 32, x: 0, y: 8, sw: 0 },
    { k: 'ra', w: 4, h: 12, d: 4, u: 40, v: 16, ou: 40, ov: 32, x: -6, y: 8, sw: 1 },
    { k: 'la', w: 4, h: 12, d: 4, u: 32, v: 48, ou: 48, ov: 48, x: 6, y: 8, sw: -1 },
    { k: 'rl', w: 4, h: 12, d: 4, u: 0, v: 16, ou: 0, ov: 32, x: -2, y: 20, sw: -1 },
    { k: 'll', w: 4, h: 12, d: 4, u: 16, v: 48, ou: 0, ov: 48, x: 2, y: 20, sw: 1 },
  ];

  function makeSkinDataUrl(shirt, pants, hair, eyes, slimArm = false) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const R = (col, a, b, w, hh) => { x.fillStyle = col; x.fillRect(a, b, w, hh); };
    const SK = '#d49a74', SO = '#555b66';
    R(SK, 0, 8, 32, 8); R(SK, 8, 0, 16, 8);
    R(hair, 8, 0, 8, 8); R(hair, 24, 8, 8, 8); R(hair, 0, 8, 8, 3); R(hair, 16, 8, 8, 3); R(hair, 8, 8, 8, 2);
    R('#fff', 9, 12, 2, 1); R('#fff', 13, 12, 2, 1); R(eyes, 10, 12, 1, 1); R(eyes, 13, 12, 1, 1);
    R('#9a684b', 11, 14, 2, 1);
    R(shirt, 16, 16, 24, 16);
    R(SK, 40, 16, 16, 16); R(shirt, 44, 16, 8, 4); R(shirt, 40, 20, 16, 4);
    R(SK, 32, 48, 16, 16); R(shirt, 36, 48, 8, 4); R(shirt, 32, 52, 16, 4);
    if (slimArm) { x.clearRect(55, 20, 1, 12); }
    R(pants, 0, 16, 16, 16); R(SO, 0, 30, 16, 2); R(pants, 16, 48, 16, 16); R(SO, 16, 62, 16, 2);
    return c.toDataURL('image/png');
  }

  const SKIN_PRESETS = [
    { id: 'cyan', title: 'Corbel Cyan', sub: 'Steve • Klasik', data: () => makeSkinDataUrl('#0891b2', '#1e293b', '#2b1e16', '#22d3ee', false) },
    { id: 'emerald', title: 'Emerald Knight', sub: 'Steve • Klasik', data: () => makeSkinDataUrl('#059669', '#1f2937', '#4a3525', '#34d399', false) },
    { id: 'amethyst', title: 'Amethyst Mage', sub: 'Alex • İnce Kol', data: () => makeSkinDataUrl('#7e22ce', '#312e81', '#1e1b4b', '#d8b4fe', true) },
    { id: 'amber', title: 'Amber Explorer', sub: 'Alex • İnce Kol', data: () => makeSkinDataUrl('#d97706', '#3f3f46', '#78350f', '#fbbf24', true) },
  ];

  function createMcFigure(S = 7) {
    const fig = document.createElement('div');
    fig.className = 'mc-fig';
    const floor = document.createElement('div');
    floor.className = 'mc-floor';
    const scene = document.createElement('div');
    scene.className = 'mc-scene';
    scene.style.width = `${S * 20}px`;
    scene.style.height = `${S * 34}px`;
    scene.append(floor, fig);

    let swings = [], ry = -32, rx = -9, drag = null, tex = '', slim = false;

    function box(w, hh, d, u, v, off = 0) {
      const e = 0.2 + off;
      const faces = [
        [u + d, v + d, w, hh, `translateZ(${(d / 2) * S + e}px)`],
        [u + 2 * d + w, v + d, w, hh, `rotateY(180deg) translateZ(${(d / 2) * S + e}px)`],
        [u, v + d, d, hh, `rotateY(-90deg) translateZ(${(w / 2) * S + e}px)`],
        [u + d + w, v + d, d, hh, `rotateY(90deg) translateZ(${(w / 2) * S + e}px)`],
        [u + d, v, w, d, `rotateX(90deg) translateZ(${(hh / 2) * S + e}px)`],
        [u + d + w, v, w, d, `rotateX(-90deg) translateZ(${(hh / 2) * S + e}px)`],
      ];
      const boxEl = document.createElement('div');
      boxEl.className = 'mc-box';
      faces.forEach(([fx, fy, rw, rh, tr]) => {
        const fw = rw * S, fh = rh * S;
        const f = document.createElement('div');
        f.className = 'mc-face';
        f.style.cssText = `width:${fw}px;height:${fh}px;left:${-fw / 2}px;top:${-fh / 2}px;` +
          `background-image:url("${tex}");background-size:${64 * S}px ${64 * S}px;` +
          `background-position:${-fx * S}px ${-fy * S}px;transform:${tr}`;
        boxEl.append(f);
      });
      return boxEl;
    }

    function build() {
      fig.replaceChildren();
      swings = [];
      MC_PARTS.forEach((p) => {
        const arm = p.k === 'ra' || p.k === 'la';
        const w = slim && arm ? 3 : p.w;
        const px = arm ? Math.sign(p.x) * (4 + w / 2) : p.x;
        const limb = document.createElement('div');
        limb.className = 'mc-limb';
        limb.style.transform = `translate3d(0,${(p.h / 2) * S}px,0)`;
        limb.append(box(w, p.h, p.d, p.u, p.v), box(w, p.h, p.d, p.ou, p.ov, Math.max(0.35, S * 0.06)));
        const pivot = document.createElement('div');
        pivot.className = 'mc-pivot';
        pivot._pos = `translate3d(${px * S}px,${(p.y - 16) * S}px,0)`;
        pivot._sw = p.sw;
        pivot.style.transform = pivot._pos;
        pivot.append(limb);
        fig.append(pivot);
        if (p.sw) swings.push(pivot);
      });
    }

    function setSkin(src) {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const x = c.getContext('2d');
        x.imageSmoothingEnabled = false;
        x.drawImage(img, 0, 0);
        if (img.height === 32) {
          x.drawImage(c, 0, 16, 16, 16, 16, 48, 16, 16);
          x.drawImage(c, 40, 16, 16, 16, 32, 48, 16, 16);
        }
        slim = img.height === 64 && x.getImageData(55, 25, 1, 1).data[3] === 0;
        tex = c.toDataURL('image/png');
        build();
      };
      img.src = src;
    }

    let prev = performance.now();
    (function loop(now) {
      requestAnimationFrame(loop);
      if (document.hidden) return;
      if (drag === null) ry += Math.min(now - prev, 100) * 0.028;
      prev = now;
      const sw = Math.sin(now / 520) * 9;
      fig.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      swings.forEach((p) => { p.style.transform = `${p._pos} rotateX(${p._sw * sw}deg)`; });
    })(prev);

    scene.addEventListener('pointerdown', (e) => {
      drag = { x: e.clientX, y: e.clientY };
      scene.setPointerCapture(e.pointerId);
      scene.classList.add('grab');
    });
    scene.addEventListener('pointermove', (e) => {
      if (!drag) return;
      ry += (e.clientX - drag.x) * 0.8;
      rx = Math.max(-75, Math.min(75, rx + (e.clientY - drag.y) * 0.6));
      drag = { x: e.clientX, y: e.clientY };
    });
    const up = () => { drag = null; scene.classList.remove('grab'); };
    scene.addEventListener('pointerup', up);
    scene.addEventListener('pointercancel', up);

    return { el: scene, setSkin };
  }

  function setupSkinPanel() {
    const mount = $('#skin-stage-mount');
    const presetsEl = $('#skin-presets');
    const drop = $('#skin-drop');
    const fileIn = $('#skin-file');
    if (!mount || !presetsEl) return;

    const fig = createMcFigure(7);
    mount.append(fig.el);
    let activeId = 'cyan';
    fig.setSkin(SKIN_PRESETS[0].data());

    const renderPresets = () => {
      presetsEl.innerHTML = '';
      SKIN_PRESETS.forEach((sp) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'skin-preset-btn' + (sp.id === activeId ? ' active' : '');
        b.innerHTML = `<strong>${sp.title}</strong><small style="display:block;color:var(--muted);font-size:11.5px">${sp.sub}</small>`;
        b.addEventListener('click', () => {
          activeId = sp.id;
          fig.setSkin(sp.data());
          renderPresets();
        });
        presetsEl.append(b);
      });
    };
    renderPresets();

    const handleFile = (f) => {
      if (!f || f.type !== 'image/png') {
        toast(lang === 'en' ? 'Please choose a 64×64 or 64×32 PNG file.' : 'Lütfen 64×64 veya 64×32 bir PNG dosyası seç.');
        return;
      }
      const r = new FileReader();
      r.onload = () => {
        activeId = 'custom';
        renderPresets();
        fig.setSkin(r.result);
        toast(lang === 'en' ? 'Skin loaded in 3D preview!' : 'Skin 3B önizlemeye yüklendi!');
      };
      r.readAsDataURL(f);
    };

    if (fileIn) fileIn.addEventListener('change', () => { if (fileIn.files[0]) handleFile(fileIn.files[0]); });
    if (drop) {
      ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
      ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
      drop.addEventListener('drop', (e) => { if (e.dataTransfer?.files[0]) handleFile(e.dataTransfer.files[0]); });
    }
  }

  /* ==========================================================================
     7. Dil Değiştirici (TR / EN) + Kopyala + Başlat
     ========================================================================== */
  function setupLangAndCopy() {
    const langBtn = $('#lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        lang = lang === 'tr' ? 'en' : 'tr';
        document.documentElement.lang = lang;
        langBtn.textContent = lang === 'tr' ? 'EN' : 'TR';
        $$('[data-tr][data-en]').forEach((el) => {
          const val = lang === 'en' ? el.dataset.en : el.dataset.tr;
          const accent = el.querySelector('.accent');
          if (el.tagName === 'H1' && accent) {
            el.innerHTML = lang === 'en'
              ? 'Native performance, built <span class="accent">from scratch.</span>'
              : 'Minecraft için sıfırdan yazılmış <span class="accent">yerel güç.</span>';
          } else {
            el.textContent = val;
          }
        });
        const search = $('#mod-search');
        if (search) search.placeholder = lang === 'en' ? 'Search mods (Sodium, Lithium, C2ME, Bobby...)' : 'Mod ara (Sodium, Lithium, C2ME, Bobby...)';
        renderInstances();
        renderHardware();
        renderCrash(false);
        const stTxt = $('#win-status-text');
        if (stTxt) stTxt.textContent = lang === 'en' ? 'Ready • Native core (riven_core) active' : 'Hazır • Yerel çekirdek (riven_core) etkin';
      });
    }

    const copyBtn = $('#copy-apt');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const cmd = $('#apt-cmd')?.textContent || 'sudo apt install ./Corbel_2.5.3_amd64.deb';
        try {
          await navigator.clipboard.writeText(cmd);
          toast(lang === 'en' ? 'Copied command to clipboard!' : 'Komut panoya kopyalandı!');
        } catch {
          toast(cmd);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initThemeBar();
    renderInstances();
    setupLauncherTabs();
    setupFpsPanel();
    renderCrash(false);
    setupHudPanel();
    setupSkinPanel();
    setupLangAndCopy();
  });
})();
