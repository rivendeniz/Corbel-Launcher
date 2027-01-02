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
  const LIGHTSETS = { violet:['#9d8aff','#fe96cc','#9fbfff','#e0b3ff'],mint:['#4be7b7','#fff7ee','#fa5f70','#b7ffd6'],warm: ['#ffd166', '#ffe9a8', '#ffb84d', '#fff1c2'], ice: ['#7dd3fc', '#bae6fd', '#e0f2fe', '#a5b4fc', '#5eead4'],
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
      f.y += f.v * dt; if(cfg().breeze!==false) f.x += (Math.sin(t * .001 * f.f + f.p) * .45 + wind * f.v) * dt;
      if (f.y > H + 8) { f.y = -8; f.x = rnd(0, W); }
      if (f.x > W + 8) f.x = -8; else if (f.x < -8) f.x = W + 8;
      ctx.globalAlpha = f.a; ctx.fillStyle = '#fff';
      if(cfg().crystals && f.s>=4){
        ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.p+t*.00035);ctx.strokeStyle='#f1fcff';
        ctx.lineWidth=1.25;ctx.globalAlpha=Math.min(.8,f.a*1.75);ctx.beginPath();
        for(let j=0;j<6;j++){
          ctx.moveTo(0,0);ctx.lineTo(0,f.s);
          ctx.moveTo(-f.s*.28,f.s*.78);ctx.lineTo(0,f.s*.56);ctx.lineTo(f.s*.28,f.s*.78);
          ctx.rotate(Math.PI/3);
        }
        ctx.stroke();ctx.restore();
      }else ctx.fillRect(Math.round(f.x / 2) * 2, Math.round(f.y / 2) * 2, f.s, f.s);
    }
    ctx.globalAlpha = 1;
  };

  /* ------------------------------------------------ havai fişek (gerçekçi: iz bırakan roketler, parlayan kıvılcımlar, ışık patlaması, ses) */
  const FX = { rockets: [], sparks: [], flashes: [] };
  const fxBusy = () => FX.rockets.length || FX.sparks.length || FX.flashes.length;
  let actx = null, bus = null, noiseBuf = null, booms = 0;
  const audio = () => {
    if (cfg().sound === false) return null;
    try {
      if (!actx) {
        actx = new (window.AudioContext || window.webkitAudioContext)();
        // ortak çıkış: sıkıştırıcı (üst üste patlamalarda bozulma/cızırtı olmasın) + hafif yankı
        const comp = actx.createDynamicsCompressor();
        comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .25;
        const master = actx.createGain(); master.gain.value = .7;
        const dry = actx.createGain(); dry.gain.value = 1;
        bus = actx.createGain(); bus.connect(dry); dry.connect(comp);
        if (actx.createConvolver) {                                                         // üretilmiş yankı (açık hava gürültüsü gibi sönen)
          const len = Math.floor(actx.sampleRate * 1.8), ir = actx.createBuffer(2, len, actx.sampleRate);
          for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
          const cv = actx.createConvolver(); cv.buffer = ir; const wet = actx.createGain(); wet.gain.value = .22;
          bus.connect(cv); cv.connect(wet); wet.connect(comp);
        }
        comp.connect(master); master.connect(actx.destination);
        const n = actx.sampleRate * 2; noiseBuf = actx.createBuffer(1, n, actx.sampleRate);   // tek paylaşılan gürültü (her seste yeniden üretilmez)
        const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      }
      if (actx.state === 'suspended') actx.resume();
      return actx;
    } catch (_) { return null; }
  };
  const route = (a, node, pan) => { if (a.createStereoPanner) { const p = a.createStereoPanner(); p.pan.value = pan; node.connect(p); p.connect(bus); } else node.connect(bus); };
  const grain = (a, t, dur, off) => { const s = a.createBufferSource(); s.buffer = noiseBuf; s.start(t, off ?? Math.random() * 1.5, dur); return s; };
  function sndLaunch(pan) {
    const a = audio(); if (!a || !bus) return;
    try {
      const t = a.currentTime, src = grain(a, t, .75), f = a.createBiquadFilter(), g = a.createGain();
      f.type = 'bandpass'; f.Q.value = 2.4; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2200, t + .7);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .12); g.gain.linearRampToValueAtTime(0, t + .72);
      src.connect(f); f.connect(g); route(a, g, pan);
    } catch (_) { /* ses yok */ }
  }
  function sndBoom(size, pan, crackle, delay) {
    const a = audio(); if (!a || !bus || booms >= 6) return;       // aynı anda en fazla 6 patlama sesi
    booms++; setTimeout(() => { booms--; }, 1400);
    try {
      const t = a.currentTime + (delay || 0), out = a.createGain(); out.gain.value = .55 * Math.min(1.2, .6 + size * .5); route(a, out, pan);
      const o = a.createOscillator(), og = a.createGain();                                   // alçak gümbürtü (tıklamasız: yumuşak atak)
      o.type = 'sine'; o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(38, t + .4);
      og.gain.setValueAtTime(0, t); og.gain.linearRampToValueAtTime(.55 * size, t + .012); og.gain.exponentialRampToValueAtTime(.0008, t + .55);
      o.connect(og); og.connect(out); o.start(t); o.stop(t + .6);
      const n = grain(a, t, .5), nf = a.createBiquadFilter(), ng = a.createGain();             // patlama gürültüsü
      nf.type = 'lowpass'; nf.Q.value = .7; nf.frequency.setValueAtTime(1800, t); nf.frequency.exponentialRampToValueAtTime(180, t + .38);
      ng.gain.setValueAtTime(0, t); ng.gain.linearRampToValueAtTime(.34 * size, t + .006); ng.gain.exponentialRampToValueAtTime(.0008, t + .42);
      n.connect(nf); nf.connect(ng); ng.connect(out);
      if (crackle) for (let i = 0; i < 12; i++) {                                              // çıtırtı: kısa, bant geçiren taneler
        const ct = t + .1 + Math.random() * .8, c = grain(a, ct, .025), ch = a.createBiquadFilter(), cg = a.createGain();
        ch.type = 'bandpass'; ch.frequency.value = 2200 + Math.random() * 2600; ch.Q.value = .8;
        cg.gain.setValueAtTime(0, ct); cg.gain.linearRampToValueAtTime(.05 + Math.random() * .08, ct + .002); cg.gain.linearRampToValueAtTime(0, ct + .025);
        c.connect(ch); ch.connect(cg); cg.connect(out);
      }
    } catch (_) { /* ses yok */ }
  }

  function spark(x, y, vx, vy, o) {
    FX.sparks.push({ x, y, vx, vy, l: 1, d: o.d, g: o.g, k: o.k, h: o.h, s: o.s ?? 100, li: o.li ?? 60, sz: o.sz, tr: o.tr || 0, tw: !!o.tw, split: !!o.split, shift: o.shift || 0, pts: [] });
  }
  const PALETTES = [[[45, 100, 62], [28, 100, 58]], [[350, 92, 60], [20, 100, 60]], [[200, 100, 62], [175, 90, 60]], [[130, 80, 58], [75, 90, 58]], [[280, 85, 66], [320, 90, 68]], [[48, 100, 70], [0, 0, 96]], [[212, 100, 66], [0, 0, 96]]];
  function burst(x, y, kind) {
    const sc = Math.max(.75, Math.min(1.5, H / 800)), pal = PALETTES[(Math.random() * PALETTES.length) | 0], A = pal[0], B = pal[1];
    kind = kind || ['peony', 'peony', 'ring', 'willow', 'crossette', 'chrys', 'double'][(Math.random() * 7) | 0];
    const heavy = FX.sparks.length > 1500, q = heavy ? .65 : 1;                                 // yoğun anda parçacık azalt: takılma olmasın
    FX.flashes.push({ x, y, l: 1, r: 260 * sc, h: A[0] });
    if (FX.sparks.length > 2200) FX.sparks.splice(0, FX.sparks.length - 2200);
    const S = (a, v, c, o) => spark(x, y, Math.cos(a) * v, Math.sin(a) * v, Object.assign({ h: c[0], s: c[1], li: c[2] }, o));
    if (kind === 'ring') {
      const n = Math.round(64 * q), tilt = rnd(.35, 1), rot = rnd(0, 6.28), sp = 4.4 * sc;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283, vx = Math.cos(a) * sp, vy = Math.sin(a) * sp * tilt, r = Math.cos(rot) * vx - Math.sin(rot) * vy, w = Math.sin(rot) * vx + Math.cos(rot) * vy;
        spark(x, y, r, w, { d: .011, g: .028, k: .978, h: A[0], s: A[1], li: A[2], sz: 2.3 * sc, tr: 7 });
      }
      for (let i = 0; i < 24 * q; i++) S(Math.random() * 6.283, rnd(.3, 1.8) * sc, B, { d: .02, g: .02, k: .96, sz: 1.6 * sc, tw: true });
    } else if (kind === 'willow') {
      for (let i = 0; i < 90 * q; i++) S(Math.random() * 6.283, rnd(1.2, 4.2) * sc, [42, 100, 70], { d: rnd(.0045, .0068), g: .036, k: .982, sz: 2 * sc, tr: 15, tw: true });
    } else if (kind === 'crossette') {
      for (let i = 0; i < 16; i++) S((i / 16) * 6.283 + rnd(-.1, .1), rnd(3, 4.2) * sc, i & 1 ? A : B, { d: .017, g: .045, k: .975, sz: 2.5 * sc, tr: 6, split: true });
    } else if (kind === 'chrys') {
      for (let i = 0; i < 120 * q; i++) S(Math.random() * 6.283, rnd(1.4, 5.2) * sc, A, { d: rnd(.008, .012), g: .04, k: .983, sz: 2 * sc, tr: 11, shift: (B[0] - A[0]) * .003, tw: Math.random() < .4 });
    } else if (kind === 'double') {
      for (let i = 0; i < 70 * q; i++) S(Math.random() * 6.283, 2.4 * sc + Math.random() * .4, A, { d: .013, g: .042, k: .98, sz: 2.2 * sc, tr: 6 });
      for (let i = 0; i < 70 * q; i++) S(Math.random() * 6.283, 4.8 * sc + Math.random() * .6, B, { d: .015, g: .045, k: .981, sz: 2 * sc, tr: 6, tw: Math.random() < .3 });
    } else {
      for (let i = 0; i < 115 * q; i++) S(Math.random() * 6.283, Math.sqrt(Math.random()) * 5 * sc + .5, i & 1 ? A : B, { d: rnd(.012, .018), g: .043, k: .981, sz: rnd(1.8, 2.7) * sc, tr: 5, tw: Math.random() < .25 });
    }
    const dist = 1 - Math.min(1, y / H), delay = .04 + dist * .22;                              // yükseklik arttıkça ses biraz gecikir (gerçekçi)
    sndBoom((kind === 'willow' ? .75 : 1) * (.75 + dist * .35), Math.max(-1, Math.min(1, (x / W - .5) * 1.6)), kind !== 'ring', delay);
  }
  window.nyFireworks = (n = 5) => {
    if (reduce) { if (typeof toast === "function") toast("Mutlu yıllar!"); return; }
    n = Math.max(0, Math.min(n, 16 - FX.rockets.length));
    for (let i = 0; i < n; i++) setTimeout(() => {
      if (!on() || FX.rockets.length > 18) return;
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
      if (t >= (window.corbelMotionUntil || 0) && t - last > (fxBusy() ? 12 : 32)) { const dt = Math.min(8, (t - last) / 16.7); last = t; wind += (windT - wind) * .04; frame(t, dt); }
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
  chip.title = 'Havai fişek gösterisi'; document.body.append(chip);
  chip.addEventListener('click', () => { audio(); window.nyFireworks(7); chip.classList.remove('pop'); void chip.offsetWidth; chip.classList.add('pop'); });
  const STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.5l2.6 6.9 7.4.4-5.8 4.6 2 7.1L12 16.6 5.8 20.5l2-7.1L2 8.8l7.4-.4z"/></svg>';
  chip.innerHTML = STAR + '<span></span>';
  const chipTxt = chip.querySelector('span');
  window.winterChip = chip;
  const p2 = (n) => String(n).padStart(2, '0');

  // Europe/Istanbul at the 2027 boundary. Use an absolute instant in every locale.
  const midnight = Date.parse('2027-01-01T00:00:00+03:00');
  let timer;
  const greeting = document.createElement('span');
  greeting.className = 'corbel-2027';
  greeting.setAttribute('role', 'status');
  const bar = document.getElementById('topbar');
  function mountGreeting() {
    if (bar && greeting.parentNode !== bar) bar.prepend(greeting);
  }
  function tick() {
    clearTimeout(timer);
    const remaining = midnight - Date.now();
    const en = typeof LANG !== 'undefined' && LANG === 'en';
    if (remaining <= 0) {
      const label = en ? 'Happy New Year' : 'Mutlu Yıllar';
      if (!root.hasAttribute('data-celebrate-2027')) {
        root.setAttribute('data-celebrate-2027', '');
        mountGreeting();
        if (bar) new MutationObserver(mountGreeting).observe(bar, { childList: true });
      }
      if (greeting.textContent !== label + ' 2027') {
        greeting.textContent = label + ' 2027';
        chipTxt.textContent = greeting.textContent;
      }
      return;
    }
    if (document.hidden) return;
    if (!on()) {
      timer = setTimeout(tick, Math.min(remaining, 60000));
      return;
    }
    const sec = Math.ceil(remaining / 1000);
    const days = Math.floor(sec / 86400);
    const clock = [Math.floor(sec / 3600) % 24, Math.floor(sec / 60) % 60, sec % 60].map(p2).join(':');
    const prefix = days ? days + (en ? (days === 1 ? ' day ' : ' days ') : ' gün ') : '';
    chipTxt.textContent = sec <= 10 ? String(sec) : (en ? prefix + clock + ' to 2027' : 'Yeni yıla ' + prefix + clock);
    timer = setTimeout(tick, remaining % 1000 || 1000);
  }
  document.addEventListener('visibilitychange', tick);
  addEventListener('pageshow', tick);
  addEventListener('focus', tick);

  const sync = () => { tick(); if (on()) loop(); };
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 150); });
  window.nyRebuild = resize;   // ayar değişince kar/orman/ışık yeniden kurulur
  resize(); sync();
})();
