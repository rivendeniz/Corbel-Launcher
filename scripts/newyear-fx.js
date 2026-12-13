'use strict';
/* Corbel — Kar Yağışı (Kış Modu) + İsteğe Bağlı Havai Fişekler (web/newyear.js tabanlı) */
(() => {
  const cv = document.getElementById('fx-front');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const isWinter = () => document.documentElement.getAttribute('data-winter') === 'on';

  let W = 0, H = 0, dpr = 1, wind = 0, windT = 0;
  let flakes = [];
  const FX = { rockets: [], sparks: [], flashes: [] };
  const PAL = ['#22d3ee', '#34d399', '#ffd166', '#ff5a73', '#a855f7', '#ffffff'];

  function mkFlake() {
    return {
      x: rnd(0, W), y: rnd(0, H),
      s: [2, 3, 4, 5][(Math.random() * 4) | 0],
      v: rnd(0.55, 1.45), a: rnd(0.25, 0.72),
      p: rnd(0, 6.28), f: rnd(0.4, 1.1),
    };
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = Math.ceil(W * dpr); cv.height = Math.ceil(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(95, Math.round((W * H) / 16000));
    flakes = Array.from({ length: n }, mkFlake);
  }

  function launchRocket(x) {
    FX.rockets.push({
      x: x ?? rnd(W * 0.14, W * 0.86), y: H + 10,
      vx: rnd(-1.4, 1.4), vy: -rnd(9.5, 13.5),
      ty: rnd(H * 0.14, H * 0.44),
      col: PAL[(Math.random() * PAL.length) | 0],
      col2: PAL[(Math.random() * PAL.length) | 0],
      trail: [],
    });
  }

  function burst(r) {
    FX.flashes.push({ x: r.x, y: r.y, rad: 100, col: r.col, a: 0.42 });
    const count = 52;
    const ring = Math.random() < 0.35;
    for (let i = 0; i < count; i++) {
      const ang = ring ? (i / count) * Math.PI * 2 : rnd(0, Math.PI * 2);
      const sp = ring ? rnd(3.2, 4.0) : rnd(1.2, 5.4);
      FX.sparks.push({
        x: r.x, y: r.y,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        col: i % 3 === 0 ? r.col2 : r.col,
        life: 0, max: rnd(38, 66), s: Math.random() < 0.35 ? 3 : 2,
      });
    }
  }

  window.corbelFireworks = (n = 5) => {
    if (reduce) return;
    for (let i = 0; i < n; i++) setTimeout(() => launchRocket(), i * 180);
  };

  let last = performance.now();
  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    const dt = Math.min(2.5, (now - last) / 16.67);
    last = now;

    const winter = isWinter();
    const busy = FX.rockets.length || FX.sparks.length || FX.flashes.length;
    if (!winter && !busy) {
      ctx.clearRect(0, 0, W, H);
      return;
    }

    ctx.clearRect(0, 0, W, H);
    if (winter && !reduce) {
      if (now > windT) { wind = rnd(-0.45, 0.45); windT = now + rnd(3500, 7500); }
      for (const f of flakes) {
        f.y += f.v * dt;
        f.x += (Math.sin(now * 0.001 * f.f + f.p) * 0.42 + wind * f.v) * dt;
        if (f.y > H + 8) { f.y = -8; f.x = rnd(0, W); }
        if (f.x > W + 8) f.x = -8; else if (f.x < -8) f.x = W + 8;
        ctx.globalAlpha = f.a;
        ctx.fillStyle = '#eaf4ff';
        ctx.fillRect(Math.round(f.x / 2) * 2, Math.round(f.y / 2) * 2, f.s, f.s);
      }
      ctx.globalAlpha = 1;
    }

    for (let i = FX.flashes.length - 1; i >= 0; i--) {
      const fl = FX.flashes[i];
      fl.a -= 0.025 * dt;
      if (fl.a <= 0) { FX.flashes.splice(i, 1); continue; }
      const g = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.rad);
      g.addColorStop(0, fl.col); g.addColorStop(1, 'transparent');
      ctx.globalAlpha = fl.a; ctx.fillStyle = g;
      ctx.fillRect(fl.x - fl.rad, fl.y - fl.rad, fl.rad * 2, fl.rad * 2);
      ctx.globalAlpha = 1;
    }

    for (let i = FX.rockets.length - 1; i >= 0; i--) {
      const r = FX.rockets[i];
      r.trail.push([r.x, r.y]);
      if (r.trail.length > 8) r.trail.shift();
      r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.14 * dt;
      for (let k = 0; k < r.trail.length; k++) {
        ctx.globalAlpha = (k / r.trail.length) * 0.6;
        ctx.fillStyle = r.col;
        ctx.fillRect((r.trail[k][0] | 0) - 1, (r.trail[k][1] | 0) - 1, 2, 2);
      }
      ctx.globalAlpha = 1; ctx.fillStyle = '#fff';
      ctx.fillRect((r.x | 0) - 1, (r.y | 0) - 1, 3, 3);
      if (r.y <= r.ty || r.vy >= -0.8) { burst(r); FX.rockets.splice(i, 1); }
    }

    for (let i = FX.sparks.length - 1; i >= 0; i--) {
      const s = FX.sparks[i];
      s.life += dt;
      if (s.life >= s.max) { FX.sparks.splice(i, 1); continue; }
      s.vx *= Math.pow(0.965, dt);
      s.vy = s.vy * Math.pow(0.965, dt) + 0.08 * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
      const a = Math.max(0, 1 - s.life / s.max);
      ctx.globalAlpha = a; ctx.fillStyle = s.col;
      ctx.fillRect(s.x | 0, s.y | 0, s.s, s.s);
    }
    ctx.globalAlpha = 1;
  }

  resize();
  addEventListener('resize', resize);
  requestAnimationFrame(loop);
})();
