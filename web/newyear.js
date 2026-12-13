'use strict';
/* Riven · Yılbaşı teması: kar yağışı, pikselli çam ormanı, ışık zinciri, yeni yıl sayacı + havai fişek.
   Yalnızca html[data-theme="newyear"] iken çalışır; tema değişince kendiliğinden durur/başlar.
   app.js'ten SONRA yüklenir. Kapatmak için index.html'den bu dosyanın satırını sil. */
(() => {
  const NAME = 'newyear';
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const on = () => root.getAttribute('data-theme') === NAME;
  const cfg = () => window.nyCfg || {};   // newyear2.js: Hesap > Yılbaşı stüdyosu ayarları
  const LIGHTSETS = { warm: ['#ffd166', '#ffe9a8', '#ffb84d', '#fff1c2'], ice: ['#7dd3fc', '#bae6fd', '#e0f2fe', '#a5b4fc', '#5eead4'],
    ruby: ['#ff4d6a', '#ffd166', '#e5384f', '#ffb3c0'], color: ['#ff4d6a', '#ffd166', '#5eead4', '#7dd3fc', '#fda4af', '#a7f3d0'] };

  try { THEMES[NAME] = ['Yılbaşı', '#e5384f']; } catch (_) { /* app.js yoksa sessizce geç */ }
  try { Object.assign(EN, { 'Yılbaşı': 'New Year', 'Mutlu yıllar!': 'Happy New Year!', 'Bu gece yılbaşı!': 'New Year’s Eve tonight!', 'Yarın yılbaşı!': 'New Year is tomorrow!' }); } catch (_) { /* çeviri yok */ }

  const bg = document.querySelector('.bg');
  const mk = (cls) => { const c = document.createElement('canvas'); c.className = 'ny-deco ' + cls; return c; };
  const back = mk('ny-back'), front = mk('ny-front');
  if (bg) bg.append(back);
  document.body.append(front);
  const bctx = back.getContext('2d'), fctx = front.getContext('2d');

  let W = 0, H = 0, dpr = 1, wind = 0, windT = 0;
  let flakes = [], fFlakes = [], trees = [], lights = [], ground = null, sparks = [], rockets = [];
  const PAL = ['#ff5a73', '#ffd166', '#7dd3fc', '#86efac', '#fff'];

  /* ------------------------------------------------ pikselli ladin (Minecraft stili) */
  function spruce(ctx, x, baseY, u, tiers, light) {
    const rows = [];
    for (let t = 0; t < tiers; t++) rows.push(2 * t + 1, 2 * t + 3, 2 * t + 3);
    const total = rows.length;
    ctx.fillStyle = '#1b1410'; ctx.fillRect(x - u, baseY - 2 * u, 2 * u, 2 * u);       // gövde
    rows.forEach((w, i) => {
      const y = baseY - 2 * u - (total - i) * u, left = x - (w * u) / 2;
      ctx.fillStyle = i % 3 === 0 ? '#0e3b30' : '#082a24'; ctx.fillRect(left, y, w * u, u);
      if (i % 3 === 0 || Math.random() < .12) {                                        // kar
        ctx.fillStyle = 'rgba(226,238,255,.82)'; ctx.fillRect(left, y, w * u, u * .5);
      }
      if (Math.random() < .5 && w > 2) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(left + (w - 1) * u, y, u, u); }
      if (light && i > 1 && Math.random() < .55) {                                      // süs ışıkları
        const lx = left + Math.floor(Math.random() * w) * u;
        lights.push({ x: lx + u * .5, y: y + u * .5, s: u, c: PAL[(Math.random() * 4) | 0], p: Math.random() * 6.3, f: rnd(.8, 2.2) });
      }
    });
    if (light) lights.push({ x, y: baseY - 2 * u - total * u - u * .2, s: u * 1.6, c: '#ffd166', p: 0, f: 1.1, star: true });
  }

  function buildForest() {
    trees = []; lights = [];
    if (cfg().forest === false) { ground = null; return; }
    const g = document.createElement('canvas'); g.width = Math.ceil(W * dpr); g.height = Math.ceil(H * dpr);
    const c = g.getContext('2d'); c.scale(dpr, dpr);
    const gy = H * .93;
    let x = rnd(-10, 30);
    const seq = [];
    while (x < W + 40) { seq.push({ x, big: Math.random() }); x += rnd(70, 190); }
    seq.sort((a, b) => a.big - b.big);                                                      // küçükler arkada
    seq.forEach(({ x: tx, big }) => {
      const u = 4 + Math.round(big * 2), tiers = 3 + Math.round(big * 3), far = big < .45;
      c.globalAlpha = far ? .4 : .85;
      spruce(c, tx, gy + (far ? -4 : 6) - big * 6, u, tiers, big > .35);
    });
    c.globalAlpha = 1;
    // kar zemini: bloklu tepecikler
    const bw = 22; let h0 = 0;
    for (let bx = 0; bx < W; bx += bw) {
      h0 = Math.max(-1, Math.min(2, h0 + (Math.random() < .5 ? -1 : 1) * (Math.random() < .4 ? 1 : 0)));
      const top = gy - 2 + h0 * 6;
      const gr = c.createLinearGradient(0, top, 0, H); gr.addColorStop(0, 'rgba(232,242,255,.55)'); gr.addColorStop(.18, 'rgba(160,185,225,.26)'); gr.addColorStop(1, 'rgba(60,85,140,.08)');
      c.fillStyle = gr; c.fillRect(bx, top, bw + 1, H - top);
      c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(bx, top, bw + 1, 2);
    }
    ground = g;
  }

  /* ------------------------------------------------ kar taneleri (kare piksel) */
  function mkFlake(layer) {
    return layer === 0
      ? { x: rnd(0, W), y: rnd(0, H), s: [2, 2, 3, 4][(Math.random() * 4) | 0], v: rnd(.35, 1.1), a: rnd(.35, .85), p: rnd(0, 6.3), f: rnd(.4, 1.2) }
      : { x: rnd(0, W), y: rnd(0, H), s: [5, 6, 8][(Math.random() * 3) | 0], v: rnd(1.1, 2), a: rnd(.12, .28), p: rnd(0, 6.3), f: rnd(.3, .8) };
  }
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    for (const c of [back, front]) { c.width = Math.ceil(W * dpr); c.height = Math.ceil(H * dpr); }
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0); fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const kSnow = { off: 0, low: .45, mid: 1, heavy: 2 }[cfg().snow || 'mid'] ?? 1;
    const n = Math.round(Math.min(110, W * H / 14000) * kSnow);
    flakes = Array.from({ length: n }, () => mkFlake(0));
    fFlakes = Array.from({ length: Math.round(n / 4) }, () => mkFlake(1));
    buildForest(); drawLights(); if (reduce) frame(0);
  }
  const step = (arr, ctx, t, dt) => {
    for (const f of arr) {
      f.y += f.v * dt; f.x += (Math.sin(t * .001 * f.f + f.p) * .45 + wind * f.v) * dt;
      if (f.y > H + 8) { f.y = -8; f.x = rnd(0, W); }
      if (f.x > W + 8) f.x = -8; else if (f.x < -8) f.x = W + 8;
      ctx.globalAlpha = f.a; ctx.fillStyle = '#fff';
      ctx.fillRect(Math.round(f.x / 2) * 2, Math.round(f.y / 2) * 2, f.s, f.s);
    }
    ctx.globalAlpha = 1;
  };

  /* ------------------------------------------------ havai fişek (gerçekçi: iz bırakan roketler, parlayan kıvılcımlar, ışık patlaması, ses) */
  const FX = { rockets: [], sparks: [], flashes: [] };
  const fxBusy = () => FX.rockets.length || FX.sparks.length || FX.flashes.length;
  let actx = null;
  const audio = () => {
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); return actx; } catch (_) { return null; }
  };
  function noise(a, dur) { const n = Math.max(1, Math.floor(a.sampleRate * dur)), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; }
  function sndLaunch(pan) {
    const a = audio(); if (!a) return;
    try {
      const t = a.currentTime, src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), p = a.createStereoPanner ? a.createStereoPanner() : null;
      src.buffer = noise(a, .7); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(2400, t + .6);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.09, t + .08); g.gain.exponentialRampToValueAtTime(.0001, t + .65);
      src.connect(f); f.connect(g); if (p) { p.pan.value = pan; g.connect(p); p.connect(a.destination); } else g.connect(a.destination); src.start(t);
    } catch (_) { /* ses yok */ }
  }
  function sndBoom(size, pan, crackle) {
    const a = audio(); if (!a) return;
    try {
      const t = a.currentTime, p = a.createStereoPanner ? a.createStereoPanner() : null, out = a.createGain(); out.gain.value = .5;
      if (p) { p.pan.value = pan; out.connect(p); p.connect(a.destination); } else out.connect(a.destination);
      const o = a.createOscillator(), og = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(110 * (1.3 - size * .4), t); o.frequency.exponentialRampToValueAtTime(34, t + .45);
      og.gain.setValueAtTime(.0001, t); og.gain.exponentialRampToValueAtTime(.7 * size, t + .01); og.gain.exponentialRampToValueAtTime(.0001, t + .6); o.connect(og); og.connect(out); o.start(t); o.stop(t + .65);
      const n = a.createBufferSource(), nf = a.createBiquadFilter(), ng = a.createGain(); n.buffer = noise(a, .5); nf.type = 'lowpass'; nf.frequency.setValueAtTime(2600, t); nf.frequency.exponentialRampToValueAtTime(260, t + .4);
      ng.gain.setValueAtTime(.0001, t); ng.gain.exponentialRampToValueAtTime(.55 * size, t + .005); ng.gain.exponentialRampToValueAtTime(.0001, t + .45); n.connect(nf); nf.connect(ng); ng.connect(out); n.start(t);
      if (crackle) for (let i = 0; i < 14; i++) {                                           // çıtırtı
        const c = a.createBufferSource(), cg = a.createGain(), ch = a.createBiquadFilter(), ct = t + .12 + Math.random() * .9; c.buffer = noise(a, .03); ch.type = 'highpass'; ch.frequency.value = 2500;
        cg.gain.setValueAtTime(.18 * Math.random() + .04, ct); cg.gain.exponentialRampToValueAtTime(.0001, ct + .03); c.connect(ch); ch.connect(cg); cg.connect(out); c.start(ct);
      }
    } catch (_) { /* ses yok */ }
  }

  function spark(x, y, vx, vy, o) {
    FX.sparks.push({ x, y, vx, vy, l: 1, d: o.d, g: o.g, k: o.k, h: o.h, s: o.s ?? 100, li: o.li ?? 60, sz: o.sz, tr: o.tr || 0, tw: !!o.tw, split: !!o.split, shift: o.shift || 0, pts: [] });
  }
  function burst(x, y, kind) {
    const sc = Math.max(.75, Math.min(1.5, H / 800)), h = rnd(0, 360), h2 = (h + rnd(60, 180)) % 360;
    kind = kind || ['peony', 'peony', 'ring', 'willow', 'crossette', 'chrys'][(Math.random() * 6) | 0];
    FX.flashes.push({ x, y, l: 1, r: 300 * sc, h });
    if (FX.sparks.length > 2600) FX.sparks.splice(0, FX.sparks.length - 2600);
    if (kind === 'ring') {
      const n = 72, tilt = rnd(.35, 1), rot = rnd(0, 6.28), sp = 4.6 * sc;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283, vx = Math.cos(a) * sp, vy = Math.sin(a) * sp * tilt, r = Math.cos(rot) * vx - Math.sin(rot) * vy, q = Math.sin(rot) * vx + Math.cos(rot) * vy;
        spark(x, y, r, q, { d: .011, g: .03, k: .978, h, li: 62, sz: 2.2 * sc, tr: 7 });
      }
      for (let i = 0; i < 26; i++) { const a = Math.random() * 6.283, v = rnd(.3, 1.8) * sc; spark(x, y, Math.cos(a) * v, Math.sin(a) * v, { d: .02, g: .02, k: .96, h: h2, li: 75, sz: 1.6 * sc, tw: true }); }
    } else if (kind === 'willow') {
      for (let i = 0; i < 95; i++) { const a = Math.random() * 6.283, v = rnd(1.2, 4.4) * sc; spark(x, y, Math.cos(a) * v, Math.sin(a) * v, { d: rnd(.005, .0075), g: .038, k: .982, h: 42, s: 95, li: 66, sz: 2 * sc, tr: 16, tw: true }); }
    } else if (kind === 'crossette') {
      for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 + rnd(-.1, .1), v = rnd(3, 4.4) * sc; spark(x, y, Math.cos(a) * v, Math.sin(a) * v, { d: .017, g: .045, k: .975, h: (h + i * 8) % 360, li: 64, sz: 2.4 * sc, tr: 6, split: true }); }
    } else if (kind === 'chrys') {
      for (let i = 0; i < 130; i++) { const a = Math.random() * 6.283, v = rnd(1.4, 5.4) * sc; spark(x, y, Math.cos(a) * v, Math.sin(a) * v, { d: rnd(.008, .012), g: .04, k: .983, h, li: 58, sz: 2 * sc, tr: 11, shift: (h2 - h) * .004, tw: Math.random() < .4 }); }
    } else {
      for (let i = 0; i < 125; i++) { const a = Math.random() * 6.283, v = Math.sqrt(Math.random()) * 5.2 * sc + .5; spark(x, y, Math.cos(a) * v, Math.sin(a) * v, { d: rnd(.012, .019), g: .045, k: .981, h: i & 1 ? h : h2, li: 62, sz: rnd(1.8, 2.8) * sc, tr: 5, tw: Math.random() < .25 }); }
    }
    sndBoom(kind === 'willow' ? .8 : 1, Math.max(-1, Math.min(1, (x / W - .5) * 1.6)), kind !== 'ring');
  }
  window.nyFireworks = (n = 5) => {
    if (reduce) return;
    for (let i = 0; i < n; i++) setTimeout(() => {
      if (!on()) return;
      const x = rnd(W * .14, W * .86);
      FX.rockets.push({ x, y: H + 6, x0: x, ty: rnd(H * .13, H * .46), ph: rnd(0, 6.28) });
      sndLaunch(Math.max(-1, Math.min(1, (x / W - .5) * 1.6)));
      if (!running) loop();
    }, i * rnd(200, 420) + (i ? rnd(0, 160) : 0));
  };
  const stepFx = (dt) => {
    const ctx = fctx; ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (let i = FX.flashes.length - 1; i >= 0; i--) {                                      // patlama ışığı
      const f = FX.flashes[i]; f.l -= .07 * dt; if (f.l <= 0) { FX.flashes.splice(i, 1); continue; }
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r); g.addColorStop(0, `hsla(${f.h},90%,80%,${f.l * .32})`); g.addColorStop(.4, `hsla(${f.h},90%,60%,${f.l * .1})`); g.addColorStop(1, 'hsla(0,0%,0%,0)');
      ctx.fillStyle = g; ctx.fillRect(f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }
    for (let i = FX.rockets.length - 1; i >= 0; i--) {                                      // yükselen roket
      const r = FX.rockets[i], ratio = Math.max(0, (r.y - r.ty) / Math.max(1, H - r.ty)), v = 3.4 + 9 * ratio;
      r.y -= v * dt; r.x = r.x0 + Math.sin(r.ph + r.y * .02) * 5;
      for (let k = 0; k < 2; k++) spark(r.x + rnd(-1, 1), r.y + 6, rnd(-.25, .25), rnd(.4, 1.3), { d: rnd(.035, .06), g: .02, k: .96, h: 32, s: 95, li: 68, sz: 1.5 });
      ctx.fillStyle = 'rgba(255,236,190,.95)'; ctx.beginPath(); ctx.arc(r.x, r.y, 2.1, 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(255,190,90,.22)'; ctx.beginPath(); ctx.arc(r.x, r.y, 7, 0, 6.283); ctx.fill();
      if (r.y <= r.ty) { burst(r.x, r.y); FX.rockets.splice(i, 1); }
    }
    for (let i = FX.sparks.length - 1; i >= 0; i--) {
      const p = FX.sparks[i];
      if (p.tr) { p.pts.push(p.x, p.y); if (p.pts.length > p.tr * 2) p.pts.splice(0, 2); }
      p.vx *= Math.pow(p.k, dt); p.vy = p.vy * Math.pow(p.k, dt) + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= p.d * dt; p.h += p.shift * dt;
      if (p.split && p.l < .55) {                                                            // crossette: dörde ayrılır
        p.split = false; const base = Math.atan2(p.vy, p.vx);
        for (let k = 0; k < 4; k++) { const a = base + Math.PI / 4 + k * Math.PI / 2, v = 2.1; spark(p.x, p.y, Math.cos(a) * v + p.vx * .3, Math.sin(a) * v + p.vy * .3, { d: .022, g: .04, k: .97, h: p.h, li: 70, sz: 1.8, tr: 5 }); }
      }
      if (p.l <= 0 || p.y > H + 20) { FX.sparks.splice(i, 1); continue; }
      let al = Math.min(1, p.l * 1.5); if (p.tw && Math.random() < .35) al *= .25;
      const li = p.li + (p.l > .85 ? (p.l - .85) / .15 * 30 : 0), col = (a) => `hsla(${p.h},${p.s}%,${li}%,${a})`;
      if (p.tr && p.pts.length >= 4) {
        const q = p.pts, mid = q.length >> 1 & ~1;
        ctx.lineWidth = p.sz * .9; ctx.strokeStyle = col(al * .22); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[mid], q[mid + 1]); ctx.stroke();
        ctx.lineWidth = p.sz; ctx.strokeStyle = col(al * .6); ctx.beginPath(); ctx.moveTo(q[mid], q[mid + 1]); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      ctx.fillStyle = col(al * .14); ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * 3.2, 0, 6.283); ctx.fill();
      ctx.fillStyle = col(al); ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * .85, 0, 6.283); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  };

  /* ------------------------------------------------ çizim döngüsü */
  let running = false, last = 0;
  function frame(t, dt = 1) {
    bctx.clearRect(0, 0, W, H); fctx.clearRect(0, 0, W, H);
    if (ground) bctx.drawImage(ground, 0, 0, W, H);
    for (const l of lights) {                                                              // yanıp sönen ışıklar
      const k = l.star ? .75 + .25 * Math.sin(t * .0012) : .35 + .65 * Math.max(0, Math.sin(t * .001 * l.f + l.p));
      bctx.fillStyle = l.c; bctx.globalAlpha = .2 * k; bctx.beginPath(); bctx.arc(l.x, l.y, l.s * 1.5, 0, 6.283); bctx.fill();
      bctx.globalAlpha = k; bctx.fillRect(l.x - l.s * .3, l.y - l.s * .3, l.s * .6, l.s * .6);
      if (l.star) { bctx.fillRect(l.x - l.s * .15, l.y - l.s * .7, l.s * .3, l.s * 1.4); bctx.fillRect(l.x - l.s * .7, l.y - l.s * .15, l.s * 1.4, l.s * .3); }
    }
    bctx.globalAlpha = 1;
    step(flakes, bctx, t, dt); step(fFlakes, fctx, t, dt); stepFx(dt);
  }
  function loop() {
    if (running) return; running = true;
    const tick = (t) => {
      if (!on() || document.hidden || reduce) { running = false; if (on()) frame(t); return; }
      if (t - last > (fxBusy() ? 12 : 32)) { const dt = Math.min(8, (t - last) / 16.7); last = t; wind += (windT - wind) * .04; frame(t, dt); }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  addEventListener('pointermove', (e) => { windT = (e.clientX / innerWidth - .5) * .5; }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && on()) loop(); });

  /* ------------------------------------------------ ışık zinciri */
  const lightsBox = document.createElement('div'); lightsBox.id = 'ny-lights'; lightsBox.className = 'ny-deco';
  document.body.append(lightsBox);
  function drawLights() {
    const seg = Math.max(120, Math.round(W / Math.round(W / 170)));
    const cols = LIGHTSETS[cfg().lightset] || LIGHTSETS.color;
    let wire = '', bulbs = '', ci = 0;
    for (let x0 = -10; x0 < W + seg; x0 += seg) {
      const x1 = x0 + seg, sag = 20;
      wire += `<path class="wire" d="M${x0} 1 Q${(x0 + x1) / 2} ${sag} ${x1} 1"/>`;
      for (let k = 1; k <= 5; k++) {
        const t = k / 6, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
        const y = (1 - t) * (1 - t) * 1 + 2 * (1 - t) * t * sag + t * t * 1;
        const c = cols[ci++ % cols.length];
        if (k === 3 && ci % 4 === 0) {                                                       // altın süs topu
          bulbs += `<g class="bauble" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><line x1="0" y1="0" x2="0" y2="8" stroke="#c9a227" stroke-width="1"/><circle cx="0" cy="14" r="6.2" fill="#e5384f"/><circle cx="-2" cy="12" r="1.8" fill="#fff" opacity=".7"/><rect x="-2" y="7" width="4" height="3" fill="#ffd166"/></g>`;
        } else {
          bulbs += `<g class="bulb" transform="translate(${x.toFixed(1)} ${(y + 1).toFixed(1)}) rotate(${(x1 - x0) * (t - .5) * .12})"><rect class="cap" x="-2" y="0" width="4" height="4" rx="1"/><ellipse cx="0" cy="8.5" rx="3.3" ry="5" fill="${c}" style="filter:drop-shadow(0 0 5px ${c})"/><ellipse cx="-1" cy="7" rx="1" ry="1.7" fill="#fff" opacity=".55"/></g>`;
        }
      }
    }
    lightsBox.innerHTML = `<svg viewBox="0 0 ${W} 46" preserveAspectRatio="none" aria-hidden="true">${wire}${bulbs}</svg>`;
  }

  /* ------------------------------------------------ yeni yıl sayacı (gerçek, saniye saniye geriye sayar) */
  const chip = document.createElement('button'); chip.id = 'ny-chip'; chip.className = 'ny-deco'; chip.type = 'button';
  chip.title = '🎆'; document.body.append(chip);
  chip.addEventListener('click', () => { audio(); window.nyFireworks(7); chip.classList.remove('pop'); void chip.offsetWidth; chip.classList.add('pop'); });
  const STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.5l2.6 6.9 7.4.4-5.8 4.6 2 7.1L12 16.6 5.8 20.5l2-7.1L2 8.8l7.4-.4z"/></svg>';
  chip.innerHTML = STAR + '<span></span>';
  const chipTxt = chip.querySelector('span');
  const p2 = (n) => String(n).padStart(2, '0');
  let lastShowYear = 0, lastHtml = '';
  function tick() {
    const now = new Date(), m = now.getMonth(), d = now.getDate(), y = now.getFullYear();
    const en = typeof LANG !== 'undefined' && LANG === 'en';
    const tt = (s) => (typeof tr === 'function' ? tr(s) : s);
    let html;
    if (m === 0 && d <= 7) {
      html = `<b>${y}</b> · ${tt('Mutlu yıllar!')}`;
      if (d === 1 && now.getHours() === 0 && now.getMinutes() === 0 && now.getSeconds() < 30 && lastShowYear !== y) { lastShowYear = y; window.nyFireworks(14); }
    } else {
      const target = new Date(y + 1, 0, 1), ms = Math.max(0, target - now), sec = Math.floor(ms / 1000);
      const days = Math.floor(sec / 86400), hh = Math.floor(sec % 86400 / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
      const clock = `${p2(hh)}:${p2(mm)}:${p2(ss)}`;
      if (m === 11 && d === 31 && sec <= 10 && sec > 0) html = `<b>${sec}</b>`;
      else if (days === 0) html = en ? `<b>${clock}</b> to ${y + 1}` : `Yeni yıla <b>${clock}</b>`;
      else html = en ? `<b>${days}</b> day${days > 1 ? 's' : ''} <b>${clock}</b> to ${y + 1}` : `Yeni yıla <b>${days}</b> gün <b>${clock}</b>`;
      if (m === 11 && d === 31 && sec <= 0 && lastShowYear !== y + 1) { lastShowYear = y + 1; window.nyFireworks(14); }
    }
    if (html !== lastHtml) { lastHtml = html; chipTxt.innerHTML = html; }
  }

  /* ------------------------------------------------ aç / kapat */
  const sync = () => { if (on()) { tick(); loop(); } };
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 150); });
  setInterval(() => { if (on() && !document.hidden) tick(); }, 1000);
  window.nyRebuild = resize;   // ayar değişince kar/orman/ışık yeniden kurulur
  resize(); sync();
})();
