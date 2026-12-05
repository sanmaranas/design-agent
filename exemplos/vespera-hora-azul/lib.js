// VÉSPERA — biblioteca de "fotografia" procedural: campos de cor, frasco, figura em movimento, grão e halation.
(function (G) {
  function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  // Campo de cor desfocado: lista de manchas {x,y,r,c,a} em coordenadas 0–1
  function field(ctx, W, H, base, blobs, blur) {
    ctx.save();
    ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
    ctx.filter = `blur(${blur}px)`;
    for (const b of blobs) {
      ctx.globalAlpha = b.a ?? 1;
      ctx.fillStyle = b.c;
      ctx.beginPath();
      ctx.ellipse(b.x * W, b.y * H, b.rx * W, (b.ry ?? b.rx) * H, b.rot || 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Faixa horizontal de luz (o "horizonte" de cor)
  function band(ctx, W, H, y, h, stops, blur, alpha = 1) {
    ctx.save(); ctx.filter = `blur(${blur}px)`; ctx.globalAlpha = alpha;
    const g = ctx.createLinearGradient(0, (y - h / 2) * H, 0, (y + h / 2) * H);
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g; ctx.fillRect(-200, (y - h / 2) * H, W + 400, h * H);
    ctx.restore();
  }

  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

  // Frasco de perfume: vidro espesso, líquido âmbar, tampa de cerâmica marfim
  function bottle(ctx, cx, cy, s, opt = {}) {
    const env = opt.env || '#5fd0bd', warm = opt.warm || '#d2662a';
    const w = 230 * s, h = 270 * s, r = 34 * s, x = cx - w / 2, y = cy - h / 2;
    ctx.save();
    if (opt.rot) { ctx.translate(cx, cy); ctx.rotate(opt.rot); ctx.translate(-cx, -cy); }
    // sombra / flutuação
    if (!opt.noShadow) {
      ctx.save(); ctx.filter = `blur(${28 * s}px)`; ctx.globalAlpha = .45; ctx.fillStyle = '#0b2a28';
      ctx.beginPath(); ctx.ellipse(cx, y + h + 70 * s, w * .55, 16 * s, 0, 0, 7); ctx.fill(); ctx.restore();
    }
    // brilho atrás (halo quente)
    ctx.save(); ctx.filter = `blur(${60 * s}px)`; ctx.globalAlpha = .35; ctx.fillStyle = warm;
    ctx.beginPath(); ctx.ellipse(cx, cy + 20 * s, w * .5, h * .45, 0, 0, 7); ctx.fill(); ctx.restore();
    // corpo de vidro
    let g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, 'rgba(230,250,245,.55)'); g.addColorStop(.12, 'rgba(160,220,210,.25)');
    g.addColorStop(.5, 'rgba(200,240,232,.18)'); g.addColorStop(.88, 'rgba(120,200,190,.3)'); g.addColorStop(1, 'rgba(240,255,250,.6)');
    rr(ctx, x, y, w, h, r); ctx.fillStyle = g; ctx.fill();
    // líquido
    const lw = w - 44 * s, lh = h - 70 * s, lx = cx - lw / 2, ly = y + 48 * s;
    g = ctx.createLinearGradient(0, ly, 0, ly + lh);
    g.addColorStop(0, '#f3b764'); g.addColorStop(.45, '#e0782f'); g.addColorStop(1, '#a8391a');
    rr(ctx, lx, ly, lw, lh, 18 * s); ctx.fillStyle = g; ctx.fill();
    // refração ciano nas laterais do líquido
    g = ctx.createLinearGradient(lx, 0, lx + lw, 0);
    g.addColorStop(0, env + 'cc'); g.addColorStop(.16, env + '00'); g.addColorStop(.84, env + '00'); g.addColorStop(1, env + 'aa');
    rr(ctx, lx, ly, lw, lh, 18 * s); ctx.fillStyle = g; ctx.fill();
    // espessura do vidro em volta do líquido
    rr(ctx, lx - 3 * s, ly - 3 * s, lw + 6 * s, lh + 6 * s, 20 * s); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 2 * s; ctx.stroke();
    // menisco
    ctx.fillStyle = 'rgba(255,236,200,.75)'; ctx.fillRect(lx + 6 * s, ly, lw - 12 * s, 3 * s);
    // fundo grosso do vidro
    g = ctx.createLinearGradient(0, y + h - 26 * s, 0, y + h);
    g.addColorStop(0, 'rgba(255,255,255,.0)'); g.addColorStop(1, 'rgba(255,255,255,.35)');
    rr(ctx, x + 6 * s, y + h - 26 * s, w - 12 * s, 22 * s, 12 * s); ctx.fillStyle = g; ctx.fill();
    // reflexos verticais
    ctx.save(); ctx.filter = `blur(${2 * s}px)`;
    ctx.fillStyle = 'rgba(255,255,255,.85)'; rr(ctx, x + 16 * s, y + 28 * s, 9 * s, h - 70 * s, 5 * s); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(ctx, x + 32 * s, y + 40 * s, 4 * s, h - 110 * s, 2 * s); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; rr(ctx, x + w - 22 * s, y + 36 * s, 6 * s, h - 90 * s, 3 * s); ctx.fill();
    ctx.restore();
    // contorno do vidro
    rr(ctx, x, y, w, h, r); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2 * s; ctx.stroke();
    // gravação
    if (!opt.noMark) {
      ctx.fillStyle = 'rgba(255,245,230,.9)'; ctx.font = `600 ${15 * s}px Inter`; ctx.textAlign = 'center';
      ctx.letterSpacing = `${4 * s}px`; ctx.fillText('VÉSPERA', cx + 2 * s, cy + 28 * s);
      ctx.font = `500 ${10 * s}px Inter`; ctx.letterSpacing = `${3 * s}px`; ctx.fillText('Nº 06  HORA AZUL', cx + 1.5 * s, cy + 50 * s);
      ctx.letterSpacing = '0px';
    }
    // gargalo + tampa cerâmica
    ctx.fillStyle = 'rgba(220,245,240,.6)'; ctx.fillRect(cx - 26 * s, y - 14 * s, 52 * s, 16 * s);
    const cw = 104 * s, ch = 92 * s, cxx = cx - cw / 2, cyy = y - 14 * s - ch;
    g = ctx.createLinearGradient(cxx, 0, cxx + cw, 0);
    g.addColorStop(0, '#cfc6b3'); g.addColorStop(.3, '#f6f1e6'); g.addColorStop(.55, '#ece4d3'); g.addColorStop(1, '#a89f8c');
    rr(ctx, cxx, cyy, cw, ch, 14 * s); ctx.fillStyle = g; ctx.fill();
    g = ctx.createLinearGradient(0, cyy, 0, cyy + ch);
    g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.2, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(60,40,20,.25)');
    rr(ctx, cxx, cyy, cw, ch, 14 * s); ctx.fillStyle = g; ctx.fill();
    ctx.restore();
  }

  // Silhueta de pessoa andando de perfil (passada, camiseta ampla, calça larga, tênis)
  function person(ctx, x, y, s, phase, pal) {
    const P = pal || { skin: '#5a3a2a', top: '#efe9dc', pants: '#151513', shoe: '#e9e4d8', hair: '#1a120d' };
    const k = .75 + .25 * Math.sin(phase);           // amplitude da passada
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (P.flip ? -1 : 1), s);
    // braço de trás
    ctx.strokeStyle = P.skin; ctx.lineCap = 'round'; ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(-6, -178); ctx.quadraticCurveTo(-30 * k, -110, -52 * k, -40); ctx.stroke();
    // calça larga em passada
    ctx.fillStyle = P.pants;
    ctx.beginPath(); ctx.moveTo(-42, -6); ctx.lineTo(42, -6);
    ctx.bezierCurveTo(60, 80, 84 * k + 20, 200, 104 * k, 296); ctx.lineTo(44 * k, 304);
    ctx.bezierCurveTo(30, 220, 16, 150, 4, 96);
    ctx.bezierCurveTo(-10, 150, -40 * k, 230, -46 * k - 10, 304); ctx.lineTo(-108 * k, 292);
    ctx.bezierCurveTo(-90 * k, 200, -62, 80, -42, -6); ctx.closePath(); ctx.fill();
    // tênis
    ctx.fillStyle = P.shoe;
    ctx.save(); ctx.translate(84 * k + 8, 310); ctx.rotate(-.12); ctx.beginPath(); ctx.ellipse(0, 0, 40, 13, 0, 0, 7); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(-82 * k, 302); ctx.rotate(.35); ctx.beginPath(); ctx.ellipse(0, 0, 38, 12, 0, 0, 7); ctx.fill(); ctx.restore();
    // camiseta ampla, leve inclinação para frente
    ctx.fillStyle = P.top;
    ctx.beginPath(); ctx.moveTo(-30, -214); ctx.bezierCurveTo(-10, -222, 30, -222, 48, -206);
    ctx.quadraticCurveTo(62, -170, 60, -128); ctx.lineTo(44, -122); ctx.bezierCurveTo(44, -60, 46, -10, 48, 18);
    ctx.quadraticCurveTo(0, 28, -50, 18); ctx.bezierCurveTo(-54, -40, -58, -120, -54, -170); ctx.quadraticCurveTo(-48, -204, -30, -214);
    ctx.closePath(); ctx.fill();
    // braço da frente
    ctx.strokeStyle = P.skin; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.moveTo(34, -150); ctx.quadraticCurveTo(48 * k + 10, -90, 62 * k + 6, -36); ctx.stroke();
    ctx.fillStyle = P.top; ctx.beginPath(); ctx.ellipse(36, -158, 24, 34, -.3, 0, 7); ctx.fill();
    // pescoço, cabeça, cabelo
    ctx.fillStyle = P.skin; ctx.beginPath(); ctx.ellipse(10, -224, 12, 16, .2, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(16, -262, 24, 31, .15, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(38, -258, 6, 8, 0, 0, 7); ctx.fill();
    ctx.fillStyle = P.hair || '#1a120d'; ctx.beginPath(); ctx.ellipse(8, -272, 24, 24, .2, Math.PI * .75, Math.PI * 1.85); ctx.fill();
    ctx.restore();
  }

  // Desfoque de movimento: várias exposições deslocadas
  function motion(ctx, W, H, drawFn, dx, dy, n = 26, sharp = .25) {
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const o = off.getContext('2d');
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1) - .5;
      o.save(); o.globalAlpha = 1 - Math.abs(t) * 1.2; o.translate(t * dx, t * dy); drawFn(o, i / (n - 1)); o.restore();
    }
    ctx.save(); ctx.globalAlpha = .6; ctx.filter = 'blur(9px)'; ctx.drawImage(off, 0, 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = .5; ctx.filter = 'blur(3px)'; ctx.drawImage(off, 0, 0); ctx.restore();
    if (sharp) { ctx.save(); ctx.globalAlpha = sharp; ctx.filter = 'blur(2.5px)'; drawFn(ctx, .5); ctx.restore(); }
  }

  // Bokeh de luzes de cidade
  function bokeh(ctx, W, H, y0, y1, n, seed) {
    const R = rng(seed); ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < n; i++) {
      const x = R() * W, y = y0 + R() * (y1 - y0), r = 4 + R() * 26;
      const c = R() < .55 ? '255,190,120' : (R() < .5 ? '140,240,225' : '255,240,220');
      ctx.filter = `blur(${2 + R() * 8}px)`; ctx.fillStyle = `rgba(${c},${.25 + R() * .6})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    ctx.restore();
  }

  // Revelação "analógica": halation, aberração cromática, pretos levantados, vinheta, grão
  function develop(ctx, W, H, seed, o = {}) {
    const grain = o.grain ?? 26, hal = o.hal ?? .22;
    const src = document.createElement('canvas'); src.width = W; src.height = H; src.getContext('2d').drawImage(ctx.canvas, 0, 0);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = hal; ctx.filter = 'blur(28px) saturate(1.6)'; ctx.drawImage(src, 0, 0); ctx.restore();
    // vinheta
    const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .78);
    g.addColorStop(0, 'rgba(10,25,25,0)'); g.addColorStop(1, `rgba(8,22,22,${o.vig ?? .45})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const img = ctx.getImageData(0, 0, W, H), d = img.data, R = rng(seed);
    const ca = o.ca ?? 3; const copy = new Uint8ClampedArray(d);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const xr = Math.min(W - 1, x + ca), xb = Math.max(0, x - ca);
      let r = copy[(y * W + xr) * 4], gg = copy[i + 1], b = copy[(y * W + xb) * 4 + 2];
      // pretos levantados + curva suave
      r = 14 + r * .93; gg = 16 + gg * .92; b = 18 + b * .9;
      const n = (R() + R() + R() - 1.5) * grain;
      d[i] = r + n; d[i + 1] = gg + n; d[i + 2] = b + n * 1.1;
    }
    ctx.putImageData(img, 0, 0);
  }

  G.VS = { rng, field, band, bottle, person, motion, bokeh, develop, rr };
})(window);
