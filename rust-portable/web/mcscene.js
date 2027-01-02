/* ===== Corbel Minecraft arka planı =====
   Düşük çözünürlüklü (piksel) canvas'a çizilir, CSS ile büyütülür: gerçek piksel-art görünümü.
   Gece gökyüzü + yıldızlar + kare ay + bloklu bulutlar + 3 katman paralaks arazi (dağ / orman / çimen-toprak-taş-cevher)
   + havada süzülen bloklar (çimen, elmas, cam, parlaktaş, TNT) + ateş böcekleri.
   Hafif tutuldu: 120 FPS hedefi (ekran yenileme hızıyla sınırlı), sekme gizliyken durur, "hareketi azalt" ayarında tek kare çizer.
   bgfx.js'teki startScene'in yerine geçer (index.html'de ondan sonra yüklenir). */
function startScene() {
  const cv = document.getElementById('scene');
  if (!cv || cv.__mc) return;
  cv.__mc = true;
  const bg = cv.parentElement; bg.classList.add('mc');
  const ctx = cv.getContext('2d', { alpha: false });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- yardımcılar
  const hash = (x, y, s) => { let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 2147483647)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const mix = (a, b, t) => a + (b - a) * t;
  const rgbOf = (v) => { const p = String(v || '34,211,238').split(/[ ,]+/).filter(Boolean).map(Number); return p.length >= 3 ? p : [34, 211, 238]; };

  let W, H, PX, sky, layers, flies, stars, clouds, diamonds, glow, SN = false, shoot = null, nextShoot = 2;
  const snowy = () => document.documentElement.getAttribute('data-theme') === 'newyear';
  let mx = 0, my = 0, tx = 0, ty = 0;

  function periodic(i, L, comps) { let v = 0; for (const [k, a, ph] of comps) v += a * Math.sin(2 * Math.PI * k * i / L + ph); return v; }

  // ---- gökyüzü (bantlı + dither) + ay
  function makeSky() {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); const id = x.createImageData(W, H); const d = id.data;
    const stops = [[0, [6, 10, 26]], [.30, [11, 26, 58]], [.55, [16, 52, 84]], [.72, [34, 98, 116]], [.86, [96, 150, 138]], [1, [226, 170, 120]]];
    const horizon = H * .80, N = 11;
    const colAt = (t) => { for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) { const a = stops[i - 1], b = stops[i]; const u = (t - a[0]) / (b[0] - a[0]); return [mix(a[1][0], b[1][0], u), mix(a[1][1], b[1][1], u), mix(a[1][2], b[1][2], u)]; } return stops[stops.length - 1][1]; };
    for (let y = 0; y < H; y++) {
      const t = Math.min(1, y / horizon), q = t * N, band = Math.floor(q), fr = q - band;
      for (let xx = 0; xx < W; xx++) {
        const dither = fr > .5 && ((xx + y) & 1) === 0 ? 1 : (fr > .8 ? 1 : 0);
        const c1 = colAt(Math.min(1, (band + dither) / N));
        const o = (y * W + xx) * 4; d[o] = c1[0]; d[o + 1] = c1[1]; d[o + 2] = c1[2]; d[o + 3] = 255;
      }
    }
    x.putImageData(id, 0, 0);
    // kare ay + blok parıltısı
    const mxp = Math.round(W * .73), myp = Math.round(H * .14), ms = Math.max(9, Math.round(W / 30));
    x.fillStyle = '#eef3d6'; x.fillRect(mxp - ms / 2, myp - ms / 2, ms, ms);
    x.fillStyle = '#d3dcb8';
    const m2 = Math.max(2, ms / 4 | 0);
    x.fillRect(mxp - ms / 2 + m2, myp - ms / 2 + m2, m2, m2); x.fillRect(mxp + 1, myp, m2, m2 + 1); x.fillRect(mxp - ms / 2 + 1, myp + m2, m2 - 1, m2);
    x.fillStyle = '#fbfdea'; x.fillRect(mxp - ms / 2, myp - ms / 2, ms, 1); x.fillRect(mxp - ms / 2, myp - ms / 2, 1, ms);
    return c;
  }

  // ---- arazi katmanı
  function makeLayer(kind) {
    const L = W * 2; const base = { far: .52, mid: .64, near: .79 }[kind]; const amp = { far: .13, mid: .075, near: .045 }[kind];
    const cw = { far: 2, mid: 3, near: 6 }[kind], hs = { far: 1, mid: 2, near: 5 }[kind];
    const seed = { far: 11, mid: 23, near: 37 }[kind];
    const comps = [[2, .55, seed], [3, .30, seed * 2.1], [5, .14, seed * .7], [8, .06, seed * 1.3]];
    const c = document.createElement('canvas'); c.width = L; c.height = H;
    const x = c.getContext('2d'); const id = x.createImageData(L, H); const d = id.data;
    const topAt = new Int16Array(L);
    for (let i = 0; i < L; i++) {
      const col = Math.floor(i / cw) * cw;
      let h = periodic(col, L, comps) * amp * H + (hash(Math.floor(col / (cw * 5)), 7, seed) - .5) * H * .018; h = Math.round(h / hs) * hs;
      topAt[i] = Math.round(base * H - h);
    }
    const put = (xx, y, r, g, b, a) => { const o = (y * L + xx) * 4; d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = a == null ? 255 : a; };
    const haze = [34, 98, 116];
    const dia = [], water = [], waterY = Math.round(.662 * H), capY = (base - (SN ? .04 : .06)) * H;
    for (let i = 0; i < L; i++) {
      const t0 = topAt[i];
      if (kind === 'mid' && t0 > waterY) {
        for (let y = waterY; y < t0; y++) {
          const dd = (y - waterY) / Math.max(1, t0 - waterY), n = hash(i, y, seed + 9), hl = y === waterY ? 26 : 0;
          if (SN) put(i, y, 156 - dd * 36 + n * 10 + hl, 204 - dd * 34 + n * 10 + hl, 230 - dd * 22 + hl);
          else put(i, y, 50 - dd * 24 + n * 8 + hl, 122 - dd * 42 + n * 8 + hl, 168 - dd * 36 + n * 8 + hl);
        }
        if (i % 3 === 0) water.push([i, waterY]);
      }
      for (let y = Math.max(0, t0); y < H; y++) {
        const dep = y - t0, n = hash(i, y, seed), n2 = hash(i >> 1, y >> 1, seed + 5);
        let r, g, b;
        if (kind === 'far') {
          const k = 1 - Math.min(1, dep / 40) * .35; r = mix(52, 30, 1 - k) + n * 5; g = mix(104, 66, 1 - k) + n * 5; b = mix(138, 98, 1 - k) + n * 5;
          if (dep < 1) { r += 10; g += 14; b += 16; }
          if (t0 < capY && dep < (capY - t0) * .7 + n * 2) { r = 212 + n * 30; g = 228 + n * 18; b = 244 + n * 8; }
        } else if (kind === 'mid') {
          if (dep < 2) { const v = (SN ? .88 : .70) + n * .18; if (SN) { r = 205 * v; g = 222 * v; b = 238 * v; } else { r = 52 * v; g = 128 * v; b = 66 * v; if (dep === 0) { r += 16; g += 26; b += 12; } } }
          else if (dep < 14) { const v = .78 + n * .22; r = 98 * v; g = 68 * v; b = 46 * v; }
          else { const v = .78 + n * .24; r = 74 * v; g = 80 * v; b = 90 * v; }
          r = mix(r, haze[0], .22); g = mix(g, haze[1], .22); b = mix(b, haze[2], .22);
        } else {
          if (dep < 2) { const v = .86 + n * .22; if (SN) { r = 226 * v; g = 238 * v; b = 250 * v; } else { r = 76 * v; g = 176 * v; b = 84 * v; if (dep === 0) { r += 30; g += 36; b += 18; } } }
          else if (dep < 18) { const v = .84 + n * .26; r = 118 * v; g = 82 * v; b = 54 * v; }
          else if (dep < 58) { const v = .80 + n * .30; r = 108 * v; g = 112 * v; b = 120 * v;
            const o = hash(i, y, 91);
            if (o < .011) { r = 26; g = 26; b = 30; }
            else if (o < .017) { r = 214; g = 168; b = 140; }
            else if (o < .021) { r = 238; g = 200; b = 64; }
            else if (o < .0245 && hash(i, y, 92) < .9) { r = 70; g = 230; b = 236; dia.push([i, y]); } }
          else { const v = .70 + n * .26; r = 58 * v; g = 60 * v; b = 70 * v; }
          // blok ızgarası
          if (dep >= 2 && (i % cw === 0 || (y - t0) % cw === 0)) { r *= .84; g *= .84; b *= .84; }
          // gece tonu
          r *= .88; g *= .92; b *= .98;
        }
        put(i, y, r, g, b);
      }
    }
    x.putImageData(id, 0, 0);
    const rnd = rng(seed * 7);
    const top = (i) => topAt[((i % L) + L) % L];
    if (kind === 'mid') {
      // ormanlık: meşe (karlı temada ladin) ağaçları
      for (let i = 6; i < L - 8;) {
        const g = top(i);
        if (g < waterY - 1) {
          if (SN) {
            x.fillStyle = '#4a3624'; x.fillRect(i, g - 3, 2, 3);
            const cols = ['#1f5a46', '#27684f', '#1d4f3e']; let w = 9, yy = g - 3;
            for (let k = 0; k < 4; k++) { x.fillStyle = cols[k % 3]; x.fillRect(i + 1 - (w >> 1), yy - 3, w, 3); x.fillStyle = '#e6f0f8'; x.fillRect(i + 2 - (w >> 1), yy - 3, w - 2, 1); yy -= 2; w -= 2; }
          } else {
            const th = 4 + (rnd() * 3 | 0);
            x.fillStyle = '#4a3624'; x.fillRect(i, g - th, 2, th);
            const lg = ['#2c6a40', '#35794a', '#245c37'];
            x.fillStyle = lg[0]; x.fillRect(i - 3, g - th - 3, 8, 4); x.fillRect(i - 2, g - th - 5, 6, 2);
            x.fillStyle = lg[1]; x.fillRect(i - 2, g - th - 4, 3, 2); x.fillRect(i + 1, g - th - 6, 2, 1);
            x.fillStyle = lg[2]; x.fillRect(i - 3, g - th, 8, 1);
          }
        }
        i += 12 + (rnd() * 26 | 0);
      }
    }
    if (kind === 'near') {
      // çiçekler, çimen tutamları, kıvılcım meşalesi
      for (let i = 8; i < L - 8;) {
        const g = top(i), r = SN ? .6 + rnd() * .4 : rnd();
        if (r < .30) { x.fillStyle = '#e04a4a'; x.fillRect(i, g - 3, 2, 2); x.fillStyle = '#2f8a3c'; x.fillRect(i, g - 1, 1, 1); }
        else if (r < .55) { x.fillStyle = '#f2d34a'; x.fillRect(i, g - 3, 2, 2); x.fillStyle = '#2f8a3c'; x.fillRect(i, g - 1, 1, 1); }
        else if (r < .85) { x.fillStyle = SN ? '#b9ccdd' : '#4fae56'; x.fillRect(i, g - 2, 1, 2); x.fillRect(i + 2, g - 3, 1, 3); x.fillRect(i + 4, g - 2, 1, 2); }
        else { x.fillStyle = '#6b4a2b'; x.fillRect(i, g - 8, 2, 8); x.fillStyle = '#ffb347'; x.fillRect(i, g - 11, 2, 3); x.fillStyle = '#fff2b0'; x.fillRect(i, g - 11, 1, 1); }
        i += 9 + (rnd() * 20 | 0);
      }
      // küçük kulübe (elle yerleştirilmiş): yamaç neredeyse düz olan iki yere
      for (const frac of [.58, .86]) {
        const ci = Math.floor(L * frac); let by = 0;
        for (let k = 0; k < 26; k++) by = Math.max(by, top(ci + k));
        x.fillStyle = '#7a5232'; x.fillRect(ci, by - 13, 26, 13);
        x.fillStyle = '#684428'; for (let k = 3; k < 13; k += 3) x.fillRect(ci, by - 13 + k, 26, 1);
        x.fillStyle = '#4e3220'; x.fillRect(ci, by - 13, 2, 13); x.fillRect(ci + 24, by - 13, 2, 13);
        for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#5a3326' : '#4a2a20'; x.fillRect(ci - 3 + k, by - 14 - k, 32 - 2 * k, 1); }
        x.fillStyle = '#4a2a20'; x.fillRect(ci - 3 + 7, by - 22, 18, 1);
        if (SN) { x.fillStyle = '#e8f0f8'; for (let k = 0; k < 8; k++) x.fillRect(ci - 3 + k, by - 15 - k, 32 - 2 * k, 1); }
        x.fillStyle = '#34200f'; x.fillRect(ci + 4, by - 9, 5, 9);
        x.fillStyle = '#f1c35a'; x.fillRect(ci + 15, by - 10, 6, 5);
        x.fillStyle = '#34200f'; x.fillRect(ci + 14, by - 11, 8, 1); x.fillRect(ci + 14, by - 5, 8, 1); x.fillRect(ci + 14, by - 10, 1, 5); x.fillRect(ci + 21, by - 10, 1, 5); x.fillRect(ci + 17, by - 10, 1, 5);
        x.fillStyle = '#4b4b52'; x.fillRect(ci + 19, by - 25, 3, 7); x.fillStyle = '#5d5d66'; x.fillRect(ci + 19, by - 25, 1, 7);
      }
      // büyük ağaç
      const ti = Math.floor(L * .22), tg = top(ti);
      if (SN) {
        x.fillStyle = '#5a4128'; x.fillRect(ti, tg - 8, 4, 8);
        const cols = ['#1f5a46', '#2a6e53', '#1b4c3b']; let w = 23, yy = tg - 6;
        for (let k = 0; k < 5; k++) { x.fillStyle = cols[k % 3]; x.fillRect(ti + 2 - (w >> 1), yy - 6, w, 6); x.fillStyle = '#eef5fb'; x.fillRect(ti + 3 - (w >> 1), yy - 6, w - 2, 2); x.fillRect(ti + 2 - (w >> 1), yy - 4, 3, 1); yy -= 5; w -= 4; }
      } else {
        x.fillStyle = '#5a4128'; x.fillRect(ti, tg - 22, 4, 22); x.fillStyle = '#6d4f30'; x.fillRect(ti, tg - 22, 1, 22);
        const lv = ['#2f7a45', '#3b8f52', '#2a6a3d'];
        x.fillStyle = lv[0]; x.fillRect(ti - 8, tg - 34, 20, 9); x.fillRect(ti - 5, tg - 40, 14, 6);
        x.fillStyle = lv[1]; x.fillRect(ti - 6, tg - 33, 7, 3); x.fillRect(ti + 2, tg - 39, 5, 2); x.fillRect(ti - 8, tg - 29, 4, 2);
        x.fillStyle = lv[2]; x.fillRect(ti - 8, tg - 26, 20, 1); x.fillRect(ti + 6, tg - 36, 3, 2);
      }
    }
    return { c, L, dia, water };
  }

  function init() {
    PX = Math.max(3, Math.round(innerWidth / 330));
    W = Math.ceil(innerWidth / PX); H = Math.ceil(innerHeight / PX);
    cv.width = W; cv.height = H;
    cv.style.imageRendering = 'pixelated';
    const gv = getComputedStyle(document.documentElement).getPropertyValue('--glow');
    glow = rgbOf(gv);
    SN = snowy();
    const r = rng(2026);
    sky = makeSky();
    layers = { far: makeLayer('far'), mid: makeLayer('mid'), near: makeLayer('near') };
    diamonds = layers.near.dia;
    stars = Array.from({ length: Math.round(W * H / 420) }, () => ({ x: r() * W | 0, y: r() * H * .52 | 0, ph: r() * 6.28, sp: .6 + r() * 1.6, big: r() < .12 }));
    clouds = Array.from({ length: 5 }, (_, i) => {
      // her bulut: yamuk yumuk üst üste binmiş dikdörtgenler; alt kenar düz, üst kenar çıkıntılı
      const parts = []; const n = 3 + (r() * 3 | 0); let cx = 0;
      for (let k = 0; k < n; k++) { const w = 7 + (r() * 12 | 0), hh = 3 + (r() * 3 | 0); parts.push([cx, -hh + 3, w, hh]); cx += w - 2 - (r() * 3 | 0); }
      return { x: r() * (W + 80) - 40, y: H * (.07 + r() * .30) | 0, sp: 1.1 + r() * 1.6, parts, w: cx + 4 };
    });
    flies = Array.from({ length: 34 }, () => ({ x: r() * W, y: H * (.35 + r() * .55), vx: (r() - .5) * 3, vy: -(1.2 + r() * 2.4), ph: r() * 6.28, big: r() < .25 }));
  }

  let last = 0, t0 = performance.now();
  function frame(now) {
    if (!still) requestAnimationFrame(frame);
    if (!still && last && (document.hidden || now < window.corbelMotionUntil ||
        now - last < (document.hasFocus() ? 16 : 200))) return;
    const dt = Math.min(.1, (now - last) / 1000 || .033); last = now;
    const t = still ? 12 : (now - t0) / 1000;
    mx += (tx - mx) * .06; my += (ty - my) * .06;
    ctx.drawImage(sky, 0, 0);
    // yıldızlar
    for (const s of stars) {
      const a = .35 + .65 * (.5 + .5 * Math.sin(t * s.sp + s.ph));
      ctx.fillStyle = `rgba(235,244,255,${a})`; ctx.fillRect(s.x, s.y, 1, 1);
      if (s.big) { ctx.fillStyle = `rgba(235,244,255,${a * .5})`; ctx.fillRect(s.x - 1, s.y, 3, 1); ctx.fillRect(s.x, s.y - 1, 1, 3); }
    }
    // bulutlar
    for (const c of clouds) {
      c.x += c.sp * dt * (still ? 0 : 1); if (c.x > W + 50) c.x = -c.w - 10;
      const cx = Math.round(c.x + mx * 2);
      ctx.fillStyle = SN ? '#7f9bb8' : '#3a5d86';
      for (const p of c.parts) ctx.fillRect(cx + p[0], c.y + p[1], p[2], p[3]);
      ctx.fillStyle = SN ? '#a9c1d8' : '#5681ab';
      for (const p of c.parts) ctx.fillRect(cx + p[0] + 1, c.y + p[1], Math.max(1, p[2] - 3), 1);
      ctx.fillStyle = SN ? '#6a87a6' : '#2d4b70';
      ctx.fillRect(cx + 1, c.y + 3, c.w - 4, 1);
    }
    const layerDraw = (ly, speed, par) => {
      const off = (((t * speed + mx * par) % ly.L) + ly.L) % ly.L;
      const yo = Math.round(my * par * .5);
      ctx.drawImage(ly.c, -off | 0, yo); ctx.drawImage(ly.c, (ly.L - off) | 0, yo);
      return off;
    };
    layerDraw(layers.far, 1.6, 4);
    const offM = layerDraw(layers.mid, 4.2, 9), yoM = Math.round(my * 7 * .5);
    for (const [wx, wy] of layers.mid.water) {
      let sx = wx - (offM | 0); if (sx < 0) sx += layers.mid.L; if (sx >= W) continue;
      const a = Math.sin(t * 1.4 + wx * .9);
      if (a > .8) { ctx.fillStyle = `rgba(215,242,255,${(a - .7) * 2.4})`; ctx.fillRect(sx, wy + yoM + (hash(wx, 1, 3) * 3 | 0), 2, 1); }
    }
    if (!still) {
      if (!shoot && t > nextShoot) shoot = { x: W * (.25 + Math.random() * .6), y: H * (.04 + Math.random() * .2), vx: -(34 + Math.random() * 30), vy: 14 + Math.random() * 10, life: 0 };
      if (shoot) {
        shoot.life += dt; shoot.x += shoot.vx * dt; shoot.y += shoot.vy * dt;
        for (let k = 0; k < 9; k++) { ctx.fillStyle = `rgba(255,255,255,${Math.max(0, (1 - k / 9) * (1 - shoot.life / 1.1))})`; ctx.fillRect((shoot.x - shoot.vx * .014 * k) | 0, (shoot.y - shoot.vy * .014 * k) | 0, 1, 1); }
        if (shoot.life > 1.1) { shoot = null; nextShoot = t + 4 + Math.random() * 6; }
      }
    }
    const offN = layerDraw(layers.near, 8.5, 15);
    // elmas parıltısı
    for (const [dx, dy] of diamonds) {
      const sx = ((dx - offN) % layers.near.L + layers.near.L) % layers.near.L; const px = sx | 0;
      if (px < 0 || px >= W) continue;
      const a = .5 + .5 * Math.sin(t * 2.2 + dx * .7);
      if (a > .72) { ctx.fillStyle = `rgba(220,255,255,${(a - .6) * 2})`; ctx.fillRect(px, dy, 1, 1); }
    }
    // ateş böcekleri
    for (const f of flies) {
      f.y += f.vy * dt * (still ? 0 : 1); f.x += (f.vx + Math.sin(t + f.ph) * 1.2) * dt * (still ? 0 : 1);
      if (f.y < -4) { f.y = H + 2; f.x = Math.random() * W; } if (f.x < -2) f.x = W + 1; if (f.x > W + 2) f.x = -1;
      const a = .35 + .65 * (.5 + .5 * Math.sin(t * 2 + f.ph));
      const fx = f.x | 0, fy = f.y | 0;
      ctx.fillStyle = f.big ? `rgba(255,242,170,${a})` : `rgba(190,255,214,${a})`; ctx.fillRect(fx, fy, 1, 1);
    }
  }

  init();
  requestAnimationFrame(frame);
  new MutationObserver(() => { if (snowy() !== SN) { init(); if (still) frame(performance.now()); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  addEventListener('mousemove', (e) => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { init(); if (still) frame(performance.now()); }, 200); });
}
