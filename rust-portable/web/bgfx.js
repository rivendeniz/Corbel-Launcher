/* Corbel arka planı: sakin arduvaz zemin, yumuşak ışık, ince doku ve blok tepeler (neon/aurora yok).
   Tema rengine (--glow, --glow2, --bg1, --bg2) otomatik uyum sağlar. WebGL yoksa eski 2D sahneye düşer.
   Kapatmak için index.html'den bu satırı sil. */
function startScene() {
  const cv = document.getElementById('scene');
  if (!cv) return;
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, depth: false, powerPreference: 'low-power' });
  if (!gl) return startScene2D();

  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `precision mediump float;
uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 G,G2,B1,B2;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/R;float as=R.x/R.y;
  vec2 p=(uv-.5)*vec2(as,1.);
  // sakin taban: koyu, hafif yeşilimsi arduvaz (tema rengi sadece hafifçe karışır)
  vec3 top=mix(vec3(.075,.108,.122),B1,.30);
  vec3 bot=mix(vec3(.028,.046,.056),B2,.30);
  vec3 col=mix(bot,top,smoothstep(0.,1.,uv.y));
  // sol üst köşeden gelen yumuşak gün ışığı (çok yavaş kayar)
  vec2 lp=vec2(-.44,.48)+M*.02+vec2(sin(T*.02),cos(T*.017))*.015;
  float li=exp(-length((p-lp)*vec2(.85,1.1))*2.3);
  col+=mix(G,vec3(.92,.88,.80),.70)*li*.075;
  // taş/kağıt gibi çok hafif doku
  col*=.94+.12*fbm(p*3.+7.);
  // blok blok Minecraft ufku: iki sakin katman, parlama yok
  for(int k=0;k<2;k++){float fk=float(k);
    float bw=mix(.030,.046,fk);
    float x=uv.x*as+T*mix(.0015,.003,fk)+M.x*mix(.015,.04,fk);
    float c=floor(x/bw);
    float hh=n(vec2(c*.21,fk*9.))*.55+n(vec2(c*.06,fk*3.7))*.45;
    hh=floor(hh*6.)/6.;
    float top2=mix(.10,.035,fk)+hh*mix(.15,.11,fk)+M.y*mix(.01,.02,fk);
    float d=top2-uv.y;
    if(d>0.){
      vec3 hill=mix(col*.80+vec3(.010,.018,.018),vec3(.016,.027,.031),fk);
      float edge=step(d,.003);
      col=hill+vec3(.92,.88,.80)*edge*.05*(1.-fk*.5);
      float gx=fract(x/bw),gy=fract(uv.y/bw);
      col*=1.-.05*step(.93,max(gx,gy));
      col*=.96+.08*h(vec2(c,floor(uv.y/bw)+fk*13.));
    }}
  // hafif vinyet + ince film greni (renk bandını önler, fotoğraf hissi verir)
  col*=1.-.38*smoothstep(.5,1.3,length((uv-.5)*vec2(as*.85,1.1)));
  col+=(h(gl_FragCoord.xy+fract(T)*91.)-.5)*.03;
  gl_FragColor=vec4(col,1.);
}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : (console.warn(gl.getShaderInfoLog(s)), null); };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return startScene2D();
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return startScene2D();
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['R', 'T', 'M', 'G', 'G2', 'B1', 'B2'].forEach((k) => (U[k] = gl.getUniformLocation(pr, k)));

  // eski CSS ışık kürelerini kapat: artık shader çiziyor (GPU'yu boşa yormasın)
  const bg = cv.parentElement; bg.classList.add('gl');
  const st = document.createElement('style'); st.textContent = '.bg.gl .blob,.bg.gl::before{display:none!important}#scene{opacity:1!important;width:100%;height:100%;position:absolute;inset:0}'; document.head.appendChild(st);

  // yumuşak geçişler tam çözünürlük istemez: %60 ölçekte çiz, CSS büyütsün (çok hızlı)
  const SCALE = .6;
  const size = () => { cv.width = Math.max(2, innerWidth * SCALE | 0); cv.height = Math.max(2, innerHeight * SCALE | 0); gl.viewport(0, 0, cv.width, cv.height); };
  size(); addEventListener('resize', size);

  // tema renkleri (tema değişince yumuşakça geçiş yapar)
  const css = (k, d) => { const v = getComputedStyle(document.documentElement).getPropertyValue(k).trim(); if (!v) return d;
    if (v[0] === '#') { const x = v.length === 4 ? v.slice(1).split('').map((c) => c + c).join('') : v.slice(1, 7); return [0, 2, 4].map((i) => parseInt(x.substr(i, 2), 16) / 255); }
    const a = v.split(',').map(Number); return a.length === 3 && !a.some(isNaN) ? a.map((c) => c / 255) : d; };
  const want = {}, cur = {};
  const readTheme = () => { want.G = css('--glow', [.13, .83, .93]); want.G2 = css('--glow2', [.4, .9, .98]); want.B1 = css('--bg1', [.06, .07, .17]); want.B2 = css('--bg2', [.02, .03, .08]); };
  readTheme(); Object.keys(want).forEach((k) => (cur[k] = want[k].slice()));
  new MutationObserver(readTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style', 'class'] });

  let mx = 0, my = 0, tmx = 0, tmy = 0, last = 0, t0 = performance.now();
  addEventListener('pointermove', (e) => { tmx = e.clientX / innerWidth - .5; tmy = .5 - e.clientY / innerHeight; }, { passive: true });
  const draw = (now) => {
    mx += (tmx - mx) * .05; my += (tmy - my) * .05;
    for (const k in want) for (let i = 0; i < 3; i++) cur[k][i] += (want[k][i] - cur[k][i]) * .06;
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, (now - t0) / 1000); gl.uniform2f(U.M, mx, my);
    for (const k in cur) gl.uniform3fv(U[k], cur[k]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { draw(performance.now() + 4e4); addEventListener('resize', () => draw(performance.now() + 4e4)); return; }
  // odaktayken ~120 fps, arka plandayken 12 fps, gizliyken durur
  const loop = (now) => { requestAnimationFrame(loop); if (document.hidden) return; if (last && document.body.classList.contains('splash')) return; const gap = document.hasFocus() ? 7 : 80; if (now - last < gap) return; last = now; draw(now); };
  requestAnimationFrame(loop);
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); }, false);
}

/* ---- yedek: WebGL olmayan sistemler için eski 2D sahne ---- */
function startScene2D() {
  const cv = document.getElementById('scene');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, t = 0, last = 0, mx = 0, my = 0, tmx = 0, tmy = 0, acc = [34, 211, 238];
  const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', (e) => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; }, { passive: true });
  const rnd = (a, b) => a + Math.random() * (b - a);

  // renk ışık küreleri: x,y merkez (0-1), r yarıçap (ekran yüksekliği oranı), hız ve faz
  const ORBS = [
    { c: [50, 95, 98], a: .15, r: .85, x: .12, y: .10, sx: .050, sy: .040, p: 0 },    // arduvaz
    { c: [50, 95, 98], a: .12, r: .80, x: .90, y: .14, sx: .040, sy: .055, p: 1.7 },  // arduvaz
    { c: [50, 95, 98], a: .09, r: .75, x: .16, y: .98, sx: .055, sy: .035, p: 3.1 },  // zümrüt
    { c: [50, 95, 98], a: .08, r: .70, x: .88, y: .96, sx: .035, sy: .045, p: 4.4 },  // arduvaz
    { c: [50, 95, 98], a: .06, r: .55, x: .52, y: .52, sx: .090, sy: .070, p: 2.2 },  // orta, hafif
  ];
  const STARS = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), z: rnd(.6, 1.6), p: rnd(0, 6.3), f: rnd(.01, .035) }));
  const CUBES = Array.from({ length: 7 }, (_, i) => ({
    x: rnd(.04, .96), y: rnd(.08, .92), s: rnd(18, 58), z: rnd(.3, 1), ph: rnd(0, 6.3), vy: rnd(.0004, .0011), dr: rnd(-.00006, .00006),
    hue: i % 3,
  }));
  const TINT = [[[236, 254, 255], [34, 211, 238], [99, 102, 241]], [[224, 231, 255], [99, 102, 241], [67, 56, 202]], [[245, 232, 255], [139, 92, 246], [67, 56, 202]]];

  function cube(cx, cy, s, tint, al) {
    const h = s * .866, [top, left, right] = tint;
    const P = { t: [cx, cy - s], tr: [cx + h, cy - s / 2], br: [cx + h, cy + s / 2], b: [cx, cy + s], bl: [cx - h, cy + s / 2], tl: [cx - h, cy - s / 2], c: [cx, cy] };
    const face = (keys, col, a, grad) => {
      ctx.beginPath(); keys.forEach((k, i) => (i ? ctx.lineTo(...P[k]) : ctx.moveTo(...P[k]))); ctx.closePath();
      const g = ctx.createLinearGradient(P[keys[0]][0], P[keys[0]][1], P[keys[2]][0], P[keys[2]][1]);
      g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${grad},${a * .35})`); ctx.fillStyle = g; ctx.fill();
    };
    face(['tl', 't', 'tr', 'c'], top.join(), .30 * al, left.join());
    face(['c', 'br', 'b', 'bl'], left.join(), .26 * al, right.join());
    face(['c', 'tr', 'br', 'b'], right.join(), .30 * al, left.join());
    ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(1, s * .035);
    ctx.strokeStyle = `rgba(255,255,255,${.55 * al})`; ctx.beginPath(); ctx.moveTo(...P.tl); ctx.lineTo(...P.t); ctx.lineTo(...P.tr); ctx.stroke();
    ctx.strokeStyle = `rgba(255,255,255,${.22 * al})`; ctx.beginPath(); ctx.moveTo(...P.tl); ctx.lineTo(...P.c); ctx.lineTo(...P.tr); ctx.moveTo(...P.c); ctx.lineTo(...P.b); ctx.stroke();
    ctx.strokeStyle = `rgba(165,180,252,${.30 * al})`; ctx.beginPath(); ctx.moveTo(...P.tl); ctx.lineTo(...P.bl); ctx.lineTo(...P.b); ctx.lineTo(...P.br); ctx.lineTo(...P.tr); ctx.stroke();
  }

  function draw() {
    t++; mx += (tmx - mx) * .04; my += (tmy - my) * .04;
    if (t % 60 === 1) { const a = getComputedStyle(document.documentElement).getPropertyValue('--glow').split(',').map(Number); if (a.length === 3 && !a.some(isNaN)) acc = a; }
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    // ışık küreleri
    ORBS.forEach((o, i) => {
      const x = (o.x + Math.sin(t * o.sx * .06 + o.p) * .10 - mx * .03) * W, y = (o.y + Math.cos(t * o.sy * .06 + o.p) * .10 - my * .03) * H, r = o.r * H;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${o.c},${o.a * .55})`); g.addColorStop(.5, `rgba(${o.c},${o.a * .16})`); g.addColorStop(1, `rgba(${o.c},0)`);
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    });
    // tema vurgu rengi: ince, yavaş süzülen tek ışık
    { const x = (.5 + Math.sin(t * .0018) * .28) * W, y = (.62 + Math.cos(t * .0014) * .12) * H, r = .5 * H;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${acc},.16)`); g.addColorStop(1, `rgba(${acc},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
    // akan ışık şeritleri (aurora)
    for (let i = 0; i < 3; i++) {
      const base = H * (.30 + i * .17), amp = H * (.05 + i * .012), col = i === 1 ? [139, 92, 246] : i === 2 ? [34, 211, 238] : [99, 102, 241];
      const g = ctx.createLinearGradient(0, base - H * .16, 0, base + H * .20);
      g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.5, `rgba(${col},${.085 - i * .014})`); g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, base + H * .20);
      for (let x = 0; x <= W + 24; x += 24) ctx.lineTo(x, base + Math.sin(x * .0028 + t * .0045 * (1 + i * .35) + i * 2.1) * amp + Math.sin(x * .0075 - t * .003 + i) * amp * .4);
      ctx.lineTo(W, base + H * .20); ctx.closePath(); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    // yıldız tozu
    STARS.forEach((s) => {
      const a = .18 + .5 * (.5 + .5 * Math.sin(t * s.f + s.p)), z = s.z * (W > 900 ? 1.5 : 1.1);
      ctx.fillStyle = `rgba(225,235,255,${a})`; ctx.beginPath(); ctx.arc(s.x * W - mx * 8 * s.z, s.y * H - my * 8 * s.z, z * .8, 0, 6.283); ctx.fill();
    });
    // cam küpler (uzaktakiler daha silik)
    CUBES.forEach((c) => {
      c.y -= c.vy; c.x += c.dr; if (c.y < -.12) { c.y = 1.12; c.x = rnd(.04, .96); } if (c.x < -.1 || c.x > 1.1) c.dr *= -1;
      const bob = Math.sin(t * .012 + c.ph) * 6, x = c.x * W - mx * 40 * c.z, y = c.y * H + bob - my * 30 * c.z;
      const edge = Math.min(1, Math.max(0, Math.min(c.y + .12, 1.12 - c.y) * 5));
      cube(x, y, c.s * (H / 900) * (.7 + c.z * .5), TINT[c.hue], (.35 + c.z * .65) * edge);
    });
    // yumuşak vinyet: kenarlar hafif koyulaşsın, içerik öne çıksın
    const v = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, Math.max(W, H) * .75);
    v.addColorStop(0, 'rgba(4,6,18,0)'); v.addColorStop(1, 'rgba(4,6,18,.45)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }
  const loop = (now) => { requestAnimationFrame(loop); if (document.hidden || !document.hasFocus() || now - last < 33) return; last = now; draw(); };
  draw();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(loop);
}
