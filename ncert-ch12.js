/* IGRIS - NCERT Lab : Biology Class 11 · Chapter 12 - Respiration in Plants
 * Data + interactive animations (3D mitochondrion, glycolysis stepper, Krebs wheel, ETS/chemiosmosis, ATP balance, amphibolic map, RQ explorer).
 * Engine: ncert.js (updated: supports CH.anims + s.anim + CH.link). Figures: ncert-img-12.js.
 * Sources: NCERT Ch 12 (2026-27 reprint); PYQs from EduRev / VocoStudy / ExamSIDE (2016-2026). [Extra] = NCERT text ke bahar.
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];
  /* ===================================================================
   * Interactive animations / 3D for Ch 12 (no external library).
   * Rendered inside ncert.js via CH.anims[].html ; each widget boots itself
   * through a 1x1 <img onload="NC12.init(this)"> so it works after innerHTML.
   * =================================================================== */
  var NC12 = window.NC12 = window.NC12 || {};
  NC12.types = NC12.types || {};
  var GIF = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  var ASTYLE = '<style>' +
    '.nca{font-size:12px;line-height:1.5}' +
    '.nca button{cursor:pointer;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:inherit;border-radius:9px;padding:6px 10px;font-weight:700;font-size:11px;margin:2px;font-family:inherit}' +
    '.nca button.on{background:rgba(56,189,248,.35);border-color:rgba(56,189,248,.9)}' +
    '.nca button:active{transform:scale(.96)}' +
    '.nca .r{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:6px 0}' +
    '.nca .bx{border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:8px 10px;background:rgba(255,255,255,.05);margin:6px 0}' +
    '.nca .st{display:inline-block;border-radius:8px;padding:3px 8px;margin:2px;font-weight:700;font-size:11px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.15)}' +
    '.nca canvas{width:100%;max-width:560px;height:auto;display:block;margin:0 auto;border-radius:12px;background:rgba(0,0,0,.22);touch-action:none;cursor:grab}' +
    '.nca svg{width:100%;max-width:600px;height:auto;display:block;margin:0 auto;border-radius:12px;background:rgba(0,0,0,.16)}' +
    '.nca svg text{fill:currentColor;font-family:inherit}' +
    '.nca .gc{padding:5px 9px;border-radius:8px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);opacity:.38;transition:all .25s;font-weight:600}' +
    '.nca .gc.v{opacity:1}.nca .gc.cur{background:rgba(52,211,153,.22);border-color:rgba(52,211,153,.9)}' +
    '.nca .gr{margin:2px 0 2px 14px;padding:2px 8px;border-left:3px solid rgba(255,255,255,.18);font-size:11px;opacity:.4;transition:all .25s}' +
    '.nca .gr.v{opacity:.95;border-left-color:rgba(56,189,248,.8)}.nca .gr.cur{opacity:1;border-left-color:#f59e0b;background:rgba(245,158,11,.14)}' +
    '.nca .bar{height:12px;border-radius:7px;background:rgba(255,255,255,.1);overflow:hidden}.nca .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#22c55e,#38bdf8);transition:width .4s}' +
    '.nca .hl{stroke:#f59e0b !important;stroke-width:3.2 !important}.nca .hlf{fill:rgba(245,158,11,.32) !important;stroke:#f59e0b !important}' +
    '.nca table{border-collapse:collapse;width:100%}.nca td,.nca th{padding:4px 6px;border-bottom:1px solid rgba(255,255,255,.1);text-align:left}' +
    '.nca .err{color:#f87171;font-weight:700}' +
    '</style>';
  function W(type, inner) {
    return ASTYLE + '<div class="nca" data-nctype="' + type + '">' + inner + '<img alt="" src="' + GIF + '" style="display:none" onload="NC12.init(this)"></div>';
  }
  NC12.init = function (img) {
    var root = img.closest ? img.closest('.nca') : null;
    if (!root || root.__inited) { if (img.remove) img.remove(); return; }
    root.__inited = true;
    var f = NC12.types[root.getAttribute('data-nctype')];
    try { if (f) f(root); } catch (e) { root.insertAdjacentHTML('beforeend', '<div class="err">⚠️ Animation load nahi hui: ' + e.message + '</div>'); }
    if (img.remove) img.remove();
  };
  function q(root, s) { return root.querySelector(s); }
  function qa(root, s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
  function alive(root) { return root.isConnected !== false && document.body.contains(root); }
  function raf(fn) { return (window.requestAnimationFrame || function (f) { return setTimeout(function () { f(Date.now()); }, 33); })(fn); }
  function svgEl(tag, attrs, txt) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* ------------------------------------------------ A1 · 3D mitochondrion */
  var MITO_INFO = {
    all: ['🔄 Poora mitochondrion (drag karke ghumao)', 'Double membrane wala organelle. **Bahar cytoplasm me glycolysis** hota hai; andar **matrix me link reaction + Krebs**, aur **inner membrane (cristae) par ETS + ATP synthase**. Niche ke buttons se ek-ek hissa highlight karo.'],
    outer: ['🟧 Outer membrane', 'Continuous limiting boundary. Chhote molecules (pyruvate etc.) ko andar aane deta hai (porins [Extra]). **ETS yahan nahi hota** (NEET 2018/2024 trap).'],
    inner: ['🟥 Inner membrane', '**ETS (complex I–IV) + ATP synthase (complex V, F₀–F₁)** yahin hain. Matrix ki taraf **cristae** (infoldings) bante hain. **Oxidative phosphorylation = inner membrane.**'],
    crista: ['🟨 Cristae', 'Inner membrane ke infoldings → **surface area ↑** → zyada ETS carriers + ATP synthase → zyada ATP.'],
    matrix: ['🟡 Matrix (inner compartment)', '**Link reaction (pyruvate dehydrogenase) + Krebs cycle** ke enzymes; circular DNA, 70S ribosomes. NADH + FADH₂ yahin bante hain. **Succinate dehydrogenase (complex II) inner membrane me hai** — sirf yehi Krebs enzyme matrix me nahi.'],
    ims: ['🔵 Intermembrane space', 'ETS complexes **H⁺ ko matrix se yahan pump** karte hain → **proton gradient yahin accumulate** hota hai (NEET 2024/2026 match). H⁺ phir ATP synthase (F₀) se matrix me wapas aata hai → ATP.']
  };
  NC12.types.mito = function (root) {
    var cv = q(root, 'canvas'), ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    var Wd = 520, Ht = 300, dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Wd * dpr; cv.height = Ht * dpr;
    var mode = 'all', yaw = 0.7, pitch = 0.35, drag = null, idle = 0;
    var A = 1.75, B = 0.88, C = 0.88, K = 0.8;
    function ell(sc, x, y, z) { return [x * A * sc, y * B * sc, z * C * sc]; }
    var items = [];
    function poly(kind, pts, close) { items.push({ k: kind, p: pts, close: !!close }); }
    // outer + inner wireframes
    [['outer', 1, 12, 9], ['inner', K, 8, 6]].forEach(function (cfg) {
      var kind = cfg[0], sc = cfg[1], nm = cfg[2], npar = cfg[3], i, j, pts, th, ph;
      for (i = 0; i < nm; i++) { ph = i / nm * Math.PI * 2; pts = []; for (j = 0; j <= 28; j++) { th = j / 28 * Math.PI; pts.push(ell(sc, Math.cos(th), Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph))); } poly(kind, pts); }
      for (j = 1; j < npar; j++) { th = j / npar * Math.PI; pts = []; for (i = 0; i <= 30; i++) { ph = i / 30 * Math.PI * 2; pts.push(ell(sc, Math.cos(th), Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph))); } poly(kind, pts, true); }
    });
    // cristae plates (crescents hanging from inner membrane)
    var xs = [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78], up;
    xs.forEach(function (xv, idx) {
      var f = Math.sqrt(1 - xv * xv) * K, ry = B * f, rz = C * f, arc = [], arc2, t;
      up = idx % 2 === 0 ? -1 : 1;
      for (t = 0; t <= 14; t++) { var ph = (0.35 + t / 14 * (Math.PI - 0.7)); arc.push([xv * A * K, up * ry * Math.sin(ph), rz * Math.cos(ph)]); }
      // simplified inner edge: scaled toward centre and shifted into matrix
      arc2 = arc.slice().reverse().map(function (pnt) { return [pnt[0], pnt[1] * 0.4 - up * ry * 0.3, pnt[2] * 0.5]; });
      items.push({ k: 'crista', p: arc.concat(arc2), close: true, fill: true });
    });
    function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
    var R = rnd(7), dots = [];
    var n = 0, tries = 0;
    while (n < 44 && tries < 900) { tries++; var x = (R() * 2 - 1), y = (R() * 2 - 1), z = (R() * 2 - 1); if (x * x + y * y + z * z < 0.5) { dots.push({ k: 'matrix', p: [x * A * K, y * B * K, z * C * K] }); n++; } }
    for (n = 0; n < 40; n++) { var vx = R() * 2 - 1, vy = R() * 2 - 1, vz = R() * 2 - 1, l = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1, sc = 0.865 + R() * 0.05; dots.push({ k: 'ims', p: [vx / l * A * sc, vy / l * B * sc, vz / l * C * sc] }); }
    var COL = { outer: '255,138,76', inner: '248,113,113', crista: '250,204,21', matrix: '253,224,71', ims: '56,189,248' };
    function rot(p) {
      var cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
      var x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy, y = p[1];
      var y2 = y * cx - z * sx, z2 = y * sx + z * cx;
      return [x, y2, z2];
    }
    function proj(r) { var s = 440 / (5.2 - r[2]); return [Wd / 2 + r[0] * s, Ht / 2 + 4 - r[1] * s, s]; }
    function dim(kind) { return mode === 'all' || mode === kind ? 1 : 0.13; }
    function frame() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, Wd, Ht);
      var list = [], i, it;
      for (i = 0; i < items.length; i++) { it = items[i]; var pr = it.p.map(function (p) { return rot(p); }); var zs = 0; pr.forEach(function (r) { zs += r[2]; }); list.push({ it: it, pr: pr, z: zs / pr.length }); }
      dots.forEach(function (d) { var r = rot(d.p); list.push({ it: d, pr: [r], z: r[2], dot: true }); });
      list.sort(function (a, b) { return a.z - b.z; });
      list.forEach(function (o) {
        var k = o.it.k, c = COL[k], a0 = dim(k), depth = 0.38 + 0.62 * ((o.z + 2) / 4);
        if (o.dot) {
          var pp = proj(o.pr[0]); ctx.beginPath(); ctx.arc(pp[0], pp[1], (k === 'ims' ? 2.6 : 2.4) * pp[2] / 90, 0, 6.3);
          ctx.fillStyle = 'rgba(' + c + ',' + (a0 * depth * (mode === k ? 1 : 0.85)) + ')'; ctx.fill(); return;
        }
        ctx.beginPath();
        o.pr.forEach(function (r, j) { var p2 = proj(r); if (j) ctx.lineTo(p2[0], p2[1]); else ctx.moveTo(p2[0], p2[1]); });
        if (o.it.close) ctx.closePath();
        if (o.it.fill) { ctx.fillStyle = 'rgba(' + c + ',' + (0.30 * a0 * depth + (mode === 'crista' ? 0.25 : 0)) + ')'; ctx.fill(); ctx.strokeStyle = 'rgba(' + c + ',' + (a0 * depth) + ')'; ctx.lineWidth = 1.4; ctx.stroke(); }
        else { ctx.strokeStyle = 'rgba(' + c + ',' + (a0 * depth * 0.85) + ')'; ctx.lineWidth = (mode === k ? 1.9 : 1.1); ctx.stroke(); }
      });
      var inf = MITO_INFO[mode];
      ctx.font = '700 13px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillText(inf[0], 12, 22);
      ctx.font = '11px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillText('drag = ghumao', 12, Ht - 10);
      ctx.fillStyle = 'rgba(255,138,76,.9)'; ctx.fillText('● outer', Wd - 190, Ht - 10); ctx.fillStyle = 'rgba(248,113,113,.9)'; ctx.fillText('● inner', Wd - 140, Ht - 10);
      ctx.fillStyle = 'rgba(250,204,21,.95)'; ctx.fillText('● crista', Wd - 92, Ht - 10); ctx.fillStyle = 'rgba(56,189,248,.95)'; ctx.fillText('● H⁺', Wd - 42, Ht - 10);
    }
    var last = 0;
    function loop(ts) {
      if (!alive(root)) return;
      var dt = last ? Math.min(ts - last, 50) : 16; last = ts;
      if (!drag) { idle += dt; if (idle > 1200) yaw += 0.0007 * dt; }
      frame(); raf(loop);
    }
    function pos(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / (r.width || 1) * Wd, (e.clientY - r.top) / (r.height || 1) * Ht]; }
    cv.addEventListener('pointerdown', function (e) { drag = pos(e); idle = 0; try { cv.setPointerCapture(e.pointerId); } catch (x) { } cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', function (e) { if (!drag) return; var p = pos(e); yaw += (p[0] - drag[0]) * 0.011; pitch += (p[1] - drag[1]) * 0.011; pitch = Math.max(-1.3, Math.min(1.3, pitch)); drag = p; idle = 0; });
    var up2 = function () { drag = null; cv.style.cursor = 'grab'; idle = 0; };
    cv.addEventListener('pointerup', up2); cv.addEventListener('pointercancel', up2);
    function setMode(m) { mode = m; qa(root, '[data-ncm]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-ncm') === m); }); q(root, '.mi').innerHTML = '<b>' + MITO_INFO[m][0] + '</b><br>' + MITO_INFO[m][1].replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
    qa(root, '[data-ncm]').forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-ncm')); }); });
    setMode('all'); frame(); raf(loop);
    NC12._mitoSet = function (y, p, m) { yaw = y; pitch = p; if (m) mode = m; frame(); };
  };
  var MITO_HTML = W('mito', '<canvas></canvas><div class="r"><button data-ncm="all">🔄 Poora</button><button data-ncm="outer">Outer membrane</button><button data-ncm="inner">Inner membrane</button><button data-ncm="crista">Cristae</button><button data-ncm="matrix">Matrix</button><button data-ncm="ims">Intermembrane space</button></div><div class="bx mi"></div><div class="bx" style="font-size:11px">📍 <b>Process → jagah:</b> Glycolysis = <b>cytoplasm</b> · Link reaction + Krebs = <b>matrix</b> · ETS + ATP synthase = <b>inner membrane</b> · H⁺ jama = <b>intermembrane space</b></div>');

  /* ------------------------------------------------ A2 · Glycolysis stepper */
  var GCOMP = ['Glucose (6C)', 'Glucose-6-phosphate (6C)', 'Fructose-6-phosphate (6C)', 'Fructose-1,6-bisphosphate (6C)', 'DHAP (3C) + PGAL (3C)', '2 × PGAL (3C)', '2 × BPGA — 1,3-bisphosphoglyceric acid (3C)', '2 × PGA — 3-phosphoglyceric acid (3C)', '2 × 2-phosphoglycerate (3C)', '2 × PEP — phosphoenolpyruvate (3C)', '2 × Pyruvic acid (3C)'];
  var GREAC = [
    { e: 'Hexokinase', t: 'Glucose phosphorylate hota hai. **ATP use #1** (ADP banta hai). Pehli **irreversible** reaction (NEET 2019).', atp: -1 },
    { e: 'Phosphohexose isomerase [Extra]', t: 'G6P → F6P **isomerisation** (sirf form badli, ATP/NADH nahi).' },
    { e: 'Phosphofructokinase (PFK) [Extra]', t: 'F6P phosphorylate hoke **fructose 1,6-bisphosphate**. **ATP use #2.**', atp: -1 },
    { e: 'Aldolase [Extra]', t: '6C **do 3C me toot-ta hai**: **DHAP + PGAL** (3-phosphoglyceraldehyde).' },
    { e: 'Triose phosphate isomerase [Extra]', t: 'DHAP ⇌ PGAL (NCERT figure me double arrow). Ab **2 PGAL** — iske baad har step **×2** gino.' },
    { e: 'PGAL dehydrogenase [Extra]', t: 'PGAL **oxidise** + inorganic phosphate → **BPGA**. **NAD⁺ → NADH + H⁺** (2 H atoms / 2 redox equivalents). Glycolysis me **NADH sirf yahin** banta hai → **2 NADH**.', nadh: 2 },
    { e: 'Phosphoglycerate kinase [Extra]', t: 'BPGA → PGA: energy-yielding, **ATP banta hai** (substrate-level) → **+2 ATP** (NEET 2024).', atp: 2 },
    { e: 'Phosphoglycerate mutase [Extra]', t: '3-PGA → 2-PGA (phosphate ki position badli).' },
    { e: 'Enolase [Extra]', t: '2-PGA se **H₂O nikalta hai** → PEP (figure me H₂O wala step).' },
    { e: 'Pyruvate kinase [Extra]', t: 'PEP → **pyruvic acid**. Doosra ATP-banane wala step → **+2 ATP**. **Gross 4 ATP, net 2.**', atp: 2 }
  ];
  NC12.types.glyco = function (root) {
    var box = q(root, '.gl'), idx = 0, timer = null;
    var h = '';
    GCOMP.forEach(function (c, i) { h += '<div class="gc" data-ncc="' + i + '">' + c + '</div>'; if (i < 10) h += '<div class="gr" data-ncr="' + (i + 1) + '">⬇ <b>' + (i + 1) + '.</b> ' + GREAC[i].e + (GREAC[i].atp ? (GREAC[i].atp < 0 ? ' · <b style="color:#f87171">−1 ATP</b>' : ' · <b style="color:#34d399">+2 ATP</b>') : '') + (GREAC[i].nadh ? ' · <b style="color:#38bdf8">+2 NADH</b>' : '') + '</div>'; });
    box.innerHTML = h;
    function render() {
      var used = 0, made = 0, nadh = 0, i;
      for (i = 0; i < idx; i++) { var r = GREAC[i]; if (r.atp < 0) used -= r.atp; if (r.atp > 0) made += r.atp; if (r.nadh) nadh += r.nadh; }
      qa(box, '.gc').forEach(function (e) { var k = +e.getAttribute('data-ncc'); e.classList.toggle('v', k <= idx); e.classList.toggle('cur', k === idx); });
      qa(box, '.gr').forEach(function (e) { var k = +e.getAttribute('data-ncr'); e.classList.toggle('v', k <= idx); e.classList.toggle('cur', k === idx); });
      q(root, '.gi').innerHTML = idx === 0 ? '▶ <b>Start:</b> 1 glucose (6C). "Next" dabao — har reaction ek-ek karke chalegi.' : '<b>Step ' + idx + ' — ' + GREAC[idx - 1].e + ':</b> ' + GREAC[idx - 1].t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      q(root, '.gs').innerHTML = '<span class="st" style="color:#f87171">ATP used: ' + used + '</span><span class="st" style="color:#34d399">ATP made: ' + made + '</span><span class="st" style="color:#facc15">NET ATP: ' + (made - used) + '</span><span class="st" style="color:#38bdf8">NADH: ' + nadh + '</span><span class="st">Pyruvate: ' + (idx === 10 ? 2 : 0) + '</span>';
      var pl = q(root, '[data-nca="play"]'); if (pl) pl.textContent = timer ? '⏸ Pause' : '▶ Play';
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function nxt() { if (idx < 10) idx++; else stop(); render(); }
    root.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-nca'); if (!a) return;
      if (a === 'next') { stop(); nxt(); } else if (a === 'prev') { stop(); if (idx > 0) idx--; render(); } else if (a === 'reset') { stop(); idx = 0; render(); }
      else if (a === 'play') { if (timer) { stop(); render(); } else { if (idx >= 10) idx = 0; timer = setInterval(function () { if (!alive(root)) { stop(); return; } nxt(); }, 1700); render(); } }
    });
    render();
  };
  var GLYCO_HTML = W('glyco', '<div class="r"><button data-nca="reset">⏮ Reset</button><button data-nca="prev">◀ Back</button><button data-nca="next">Next ▶</button><button data-nca="play">▶ Play</button></div><div class="gs r"></div><div class="bx gi"></div><div class="gl"></div>');

  /* ------------------------------------------------ A3 · Krebs cycle wheel */
  var KN = [['Oxaloacetic acid (OAA)', '4C'], ['Citric acid', '6C'], ['Isocitric acid', '6C'], ['α-Ketoglutaric acid', '5C'], ['Succinyl-CoA', '4C'], ['Succinic acid', '4C'], ['Fumaric acid [Extra]', '4C'], ['Malic acid', '4C']];
  var KS = [
    { e: 'Citrate synthase', t: '**Acetyl CoA (2C) + OAA (4C) + H₂O → citric acid (6C)**; CoA release hota hai. Cycle yahin se shuru (pyruvic acid se nahi!).' },
    { e: 'Aconitase [Extra]', t: 'Citrate → **isocitrate** (isomerisation).' },
    { e: 'Isocitrate dehydrogenase [Extra]', t: '**Pehla decarboxylation:** isocitrate → α-ketoglutaric acid (5C). **CO₂ nikla + NADH.**', co2: 1, nadh: 1 },
    { e: 'α-Ketoglutarate dehydrogenase [Extra]', t: '**Doosra decarboxylation:** α-KG → succinyl-CoA (4C). **CO₂ + NADH.**', co2: 1, nadh: 1 },
    { e: 'Succinyl-CoA synthetase [Extra]', t: 'Succinyl-CoA → succinic acid: **GTP banta hai** → ATP (**substrate-level phosphorylation**, ek hi baar). Is step me **oxidation nahi** (NEET 2024).', gtp: 1 },
    { e: 'Succinate dehydrogenase', t: 'Succinic acid **oxidise → fumaric acid**; **FAD → FADH₂**. Ye enzyme **= complex II** (inner membrane me) — NEET 2025.', fadh: 1 },
    { e: 'Fumarase [Extra]', t: 'Fumaric acid + H₂O → malic acid (hydration, redox nahi).' },
    { e: 'Malate dehydrogenase [Extra]', t: 'Malic acid → **OAA**; **NAD⁺ → NADH**. Cycle band — OAA wapas, naya acetyl CoA ke liye taiyar.', nadh: 1 }
  ];
  NC12.types.krebs = function (root) {
    var svg = q(root, 'svg'), cx = 150, cy = 140, R = 100, idx = 0, timer = null, pos = [], i;
    for (i = 0; i < 8; i++) { var a = (-90 + i * 45) * Math.PI / 180; pos.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    var arcs = [];
    for (i = 0; i < 8; i++) {
      var p1 = pos[i], p2 = pos[(i + 1) % 8], dx = p2[0] - p1[0], dy = p2[1] - p1[1], dl = Math.sqrt(dx * dx + dy * dy), ux = dx / dl, uy = dy / dl;
      var l = svgEl('line', { x1: p1[0] + ux * 20, y1: p1[1] + uy * 20, x2: p2[0] - ux * 22, y2: p2[1] - uy * 22, stroke: 'rgba(255,255,255,.3)', 'stroke-width': 2.4, 'marker-end': 'url(#kar)' });
      svg.appendChild(l); arcs.push(l);
    }
    var nodes = [];
    for (i = 0; i < 8; i++) {
      var g = svgEl('g', {}); g.appendChild(svgEl('circle', { cx: pos[i][0], cy: pos[i][1], r: 17, fill: 'rgba(56,189,248,.14)', stroke: 'rgba(56,189,248,.8)', 'stroke-width': 1.5 }));
      g.appendChild(svgEl('text', { x: pos[i][0], y: pos[i][1] + 4, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700 }, KN[i][1]));
      var lx = pos[i][0] + (pos[i][0] > cx + 5 ? 22 : pos[i][0] < cx - 5 ? -22 : 0), ly = pos[i][1] + (Math.abs(pos[i][0] - cx) <= 5 ? (pos[i][1] < cy ? -22 : 30) : 4);
      g.appendChild(svgEl('text', { x: lx, y: ly, 'text-anchor': pos[i][0] > cx + 5 ? 'start' : pos[i][0] < cx - 5 ? 'end' : 'middle', 'font-size': 9.5 }, KN[i][0]));
      svg.appendChild(g); nodes.push(g);
    }
    svg.appendChild(svgEl('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 800 }, 'KREBS / TCA'));
    svg.appendChild(svgEl('text', { x: cx, y: cy + 11, 'text-anchor': 'middle', 'font-size': 9.5 }, '(matrix)'));
    var tok = svgEl('circle', { cx: pos[0][0], cy: pos[0][1], r: 6, fill: '#f59e0b', stroke: '#fff', 'stroke-width': 1.2 }); tok.style.transition = 'all .7s'; svg.appendChild(tok);
    var tag = svgEl('text', { x: pos[0][0] + 24, y: pos[0][1] + 3, 'font-size': 9.5, 'font-weight': 700 }, '+ Acetyl CoA (2C)'); svg.appendChild(tag);
    function render() {
      var co2 = 0, nadh = 0, fadh = 0, gtp = 0, k;
      for (k = 0; k < idx; k++) { co2 += KS[k].co2 || 0; nadh += KS[k].nadh || 0; fadh += KS[k].fadh || 0; gtp += KS[k].gtp || 0; }
      arcs.forEach(function (l, j) { l.setAttribute('stroke', j === idx - 1 ? '#f59e0b' : j < idx - 1 ? 'rgba(56,189,248,.8)' : 'rgba(255,255,255,.3)'); l.setAttribute('stroke-width', j === idx - 1 ? 4 : 2.4); });
      var at = idx % 8; tok.setAttribute('cx', pos[at][0]); tok.setAttribute('cy', pos[at][1]);
      tag.setAttribute('opacity', idx === 0 ? 1 : 0.35);
      nodes.forEach(function (g, j) { g.firstChild.setAttribute('fill', j === at ? 'rgba(245,158,11,.45)' : 'rgba(56,189,248,.14)'); });
      q(root, '.ki').innerHTML = idx === 0 ? '▶ <b>Start:</b> OAA (4C) cycle ke top par intezaar kar raha hai; <b>acetyl CoA</b> aane wala hai. Next dabao.' : '<b>Step ' + idx + ' — ' + KS[idx - 1].e + ':</b> ' + KS[idx - 1].t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      q(root, '.ks').innerHTML = '<span class="st" style="color:#a3a3a3">CO₂: ' + co2 + ' / 2</span><span class="st" style="color:#38bdf8">NADH: ' + nadh + ' / 3</span><span class="st" style="color:#f472b6">FADH₂: ' + fadh + ' / 1</span><span class="st" style="color:#34d399">GTP→ATP: ' + gtp + ' / 1</span>' + (idx === 8 ? '<div style="margin-top:4px">✅ <b>1 turn poora.</b> 1 glucose = 2 acetyl CoA = <b>2 turns</b> → CO₂ 4, NADH 6, FADH₂ 2, ATP 2.</div>' : '');
      var pl = q(root, '[data-nca="play"]'); if (pl) pl.textContent = timer ? '⏸ Pause' : '▶ Play';
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function nxt() { if (idx < 8) idx++; else stop(); render(); }
    root.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-nca'); if (!a) return;
      if (a === 'next') { stop(); nxt(); } else if (a === 'prev') { stop(); if (idx > 0) idx--; render(); } else if (a === 'reset') { stop(); idx = 0; render(); }
      else if (a === 'play') { if (timer) { stop(); render(); } else { if (idx >= 8) idx = 0; timer = setInterval(function () { if (!alive(root)) { stop(); return; } nxt(); }, 1900); render(); } }
    });
    render();
  };
  var KREBS_HTML = W('krebs', '<div class="r"><button data-nca="reset">⏮ Reset</button><button data-nca="prev">◀ Back</button><button data-nca="next">Next ▶</button><button data-nca="play">▶ Play</button></div><svg viewBox="-115 -30 495 330"><defs><marker id="kar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="rgba(255,255,255,.6)"/></marker></defs></svg><div class="ks r"></div><div class="bx ki"></div>');

  /* ------------------------------------------------ A4 · ETS + chemiosmosis */
  NC12.types.ets = function (root) {
    var svg = q(root, 'svg'), NS = svg.namespaceURI;
    var o2 = true, donor = 'NADH', t0 = 0, spawnT = 0, nextFlow = 0, parts = [], pumped = 0, passed = 0, atp = 0, imsCount = 0, angle = 0;
    var P = { I: 58, III: 176, IV: 245 }, CNT = { I: 4, III: 4, IV: 2 };
    var PATH = {
      NADH: [{ x: 22, y: 206 }, { x: 58, y: 166 }, { x: 58, y: 124, pump: 'I' }, { x: 120, y: 124 }, { x: 176, y: 124, pump: 'III' }, { x: 212, y: 84 }, { x: 245, y: 84, wait: 1 }, { x: 245, y: 124, pump: 'IV' }, { x: 245, y: 204, end: 1 }],
      FADH2: [{ x: 115, y: 206 }, { x: 115, y: 150 }, { x: 120, y: 124 }, { x: 176, y: 124, pump: 'III' }, { x: 212, y: 84 }, { x: 245, y: 84, wait: 1 }, { x: 245, y: 124, pump: 'IV' }, { x: 245, y: 204, end: 1 }]
    };
    function add(tag, at, txt) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; svg.appendChild(e); return e; }
    // static drawing
    add('rect', { x: 0, y: 14, width: 400, height: 84, fill: 'rgba(56,189,248,.08)' });
    add('rect', { x: 0, y: 98, width: 400, height: 52, fill: 'rgba(250,204,21,.13)', stroke: 'rgba(250,204,21,.55)' });
    add('rect', { x: 0, y: 150, width: 400, height: 124, fill: 'rgba(250,204,21,.05)' });
    add('text', { x: 8, y: 28, 'font-size': 10, 'font-weight': 700 }, 'Intermembrane space — yahan H⁺ jama hote hain');
    add('text', { x: 8, y: 266, 'font-size': 10, 'font-weight': 700 }, 'Matrix');
    add('text', { x: 394, y: 116, 'font-size': 8.5, 'text-anchor': 'end', opacity: .8 }, 'Inner'); add('text', { x: 394, y: 126, 'font-size': 8.5, 'text-anchor': 'end', opacity: .8 }, 'membrane');
    var cx = [['I', 28, 60, 86, 76, '#facc15', 'NADH DH'], ['II', 98, 34, 112, 50, '#a78bfa', 'Succ. DH'], ['III', 146, 60, 86, 76, '#34d399', 'Cyt bc₁'], ['IV', 218, 54, 86, 76, '#f87171', 'Cyt c oxidase']];
    cx.forEach(function (c) { add('rect', { x: c[1], y: c[3], width: c[2], height: c[4], rx: 9, fill: c[5], 'fill-opacity': .32, stroke: c[5], 'stroke-width': 1.6 }); add('text', { x: c[1] + c[2] / 2, y: c[3] + c[4] / 2 + 4, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800 }, c[0]); add('text', { x: c[1] + c[2] / 2, y: 178, 'text-anchor': 'middle', 'font-size': 8.5 }, c[6]); });
    add('rect', { x: 306, y: 100, width: 30, height: 48, rx: 6, fill: 'rgba(244,114,182,.35)', stroke: '#f472b6', 'stroke-width': 1.6 }); add('text', { x: 321, y: 129, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 800 }, 'F₀');
    add('circle', { cx: 321, cy: 170, r: 22, fill: 'rgba(244,114,182,.28)', stroke: '#f472b6', 'stroke-width': 1.6 }); add('text', { x: 321, y: 185, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 800 }, 'F₁');
    var rotor = add('line', { x1: 321, y1: 170, x2: 321, y2: 151, stroke: '#fff', 'stroke-width': 2.4, 'stroke-linecap': 'round' });
    add('text', { x: 321, y: 204, 'text-anchor': 'middle', 'font-size': 8.5 }, 'V · ATP synthase');
    add('text', { x: 6, y: 222, 'font-size': 9.5, 'font-weight': 700, fill: '#38bdf8' }, 'NADH');
    add('text', { x: 100, y: 222, 'font-size': 9.5, 'font-weight': 700, fill: '#a78bfa' }, 'FADH₂');
    add('text', { x: 205, y: 224, 'font-size': 9.5, 'font-weight': 700 }, '½O₂ + 2H⁺ → H₂O');
    var uq = add('circle', { cx: 120, cy: 124, r: 6.5, fill: '#fb923c', stroke: '#fff', 'stroke-width': 1 }); add('text', { x: 120, y: 106, 'text-anchor': 'middle', 'font-size': 8.5, id: 'uqt' }, 'UQ');
    var cyc = add('circle', { cx: 212, cy: 84, r: 6.5, fill: '#e879f9', stroke: '#fff', 'stroke-width': 1 });
    add('text', { x: 212, y: 70, 'text-anchor': 'middle', 'font-size': 8.5 }, 'Cyt c');
    var banner = add('text', { x: 200, y: 52, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 800, fill: '#f87171' }, '');
    function pEl(r, fill) { return add('circle', { r: r, fill: fill, stroke: 'rgba(255,255,255,.7)', 'stroke-width': .6 }); }
    function reset() { parts.forEach(function (p) { if (p.el && p.el.parentNode) p.el.parentNode.removeChild(p.el); }); parts = []; pumped = 0; passed = 0; atp = 0; imsCount = 0; angle = 0; spawnT = 0; nextFlow = 0; }
    function stats() {
      q(root, '.es').innerHTML = '<span class="st" style="color:#facc15">H⁺ pump hue: ' + pumped + '</span><span class="st" style="color:#38bdf8">IMS me H⁺: ' + imsCount + '</span><span class="st" style="color:#f472b6">F₀ se wapas: ' + passed + '</span><span class="st" style="color:#34d399">ATP (4H⁺ = 1): ' + atp + '</span>';
      q(root, '[data-nca="o2"]').textContent = o2 ? '🫁 O₂: ON' : '🚫 O₂: OFF'; q(root, '[data-nca="o2"]').classList.toggle('on', o2);
      q(root, '[data-nca="donor"]').textContent = 'Donor: ' + (donor === 'NADH' ? 'NADH (I → III → IV)' : 'FADH₂ (II → III → IV)');
      q(root, '.ei').innerHTML = o2 ? (donor === 'NADH' ? '🔋 <b>NADH</b> se electron <b>complex I</b> me → UQ → <b>III</b> → cyt c → <b>IV</b> → O₂. <b>3 jagah</b> H⁺ pump (NCERT: I = 4H⁺, III = 4H⁺, IV = 2H⁺) → <b>~3 ATP</b>.' : '🔋 <b>FADH₂</b> se electron <b>complex II</b> (succinate dehydrogenase) me → UQ → <b>III</b> → cyt c → <b>IV</b> → O₂. Complex II H⁺ pump nahi karta → sirf <b>2 jagah</b> pump → <b>~2 ATP</b>.') : '⛔ <b>O₂ nahi hai</b> → complex IV electron aage nahi de paata → poori chain <b>jam</b> → H⁺ pumping band, gradient khatam hote hi <b>ATP banna band</b>. (O₂ = final acceptor; role sirf terminal stage me, par chain isi se chalti hai.)';
    }
    function spawnE() { parts.push({ k: 'e', path: PATH[donor], i: 1, x: PATH[donor][0].x, y: PATH[donor][0].y, el: pEl(3.6, '#fde047'), wait: false }); }
    function pump(site) { var n = CNT[site], j; for (j = 0; j < n; j++) { parts.push({ k: 'h', st: 'delay', d: j * 0.14, x: P[site] + (j - n / 2) * 6, y: 152, tx: Math.max(16, Math.min(290, P[site] + (Math.random() * 40 - 20))), ty: 40 + Math.random() * 40, el: null }); } pumped += n; }
    var last = 0;
    function step(ts) {
      if (!alive(root)) return;
      var dt = last ? Math.min((ts - last) / 1000, 0.05) : 0.016; last = ts; t0 += dt; spawnT += dt; nextFlow -= dt;
      var blocked = parts.filter(function (p) { return p.k === 'e' && p.wait; }).length, inflight = parts.filter(function (p) { return p.k === 'e'; }).length;
      if (spawnT > 1.5 && inflight < 5 && blocked < 3) { spawnE(); spawnT = 0; }
      parts.forEach(function (p) {
        if (p.k === 'e') {
          var w = p.path[p.i]; if (!w) { p.dead = true; return; }
          var dx = w.x - p.x, dy = w.y - p.y, d = Math.sqrt(dx * dx + dy * dy), sp = 62 * dt;
          if (w.wait && !o2 && d < 1.5) { p.wait = true; return; }
          p.wait = false;
          if (d <= sp) { p.x = w.x; p.y = w.y; if (w.pump) pump(w.pump); if (w.end) { p.dead = true; } p.i++; } else { p.x += dx / d * sp; p.y += dy / d * sp; }
          p.el.setAttribute('cx', p.x); p.el.setAttribute('cy', p.y);
        } else if (p.k === 'h') {
          if (p.st === 'delay') { p.d -= dt; if (p.d <= 0) { p.st = 'up'; p.el = pEl(3.3, '#f87171'); } return; }
          if (p.st === 'up') { var ddx = p.tx - p.x, ddy = p.ty - p.y, dd = Math.sqrt(ddx * ddx + ddy * ddy), s2 = 48 * dt; if (dd <= s2) { p.st = 'ims'; imsCount++; if (parts.filter(function (z) { return z.k === 'h' && z.st === 'ims'; }).length > 34) { p.dead = true; } } else { p.x += ddx / dd * s2; p.y += ddy / dd * s2; } }
          else if (p.st === 'ims') { p.x += (Math.random() - .5) * 14 * dt * 6; p.y += (Math.random() - .5) * 14 * dt * 6; p.x = Math.max(14, Math.min(386, p.x)); p.y = Math.max(36, Math.min(88, p.y)); }
          else if (p.st === 'flow') { var wp = p.wps[p.wi]; var fx = wp[0] - p.x, fy = wp[1] - p.y, fd = Math.sqrt(fx * fx + fy * fy), s3 = 105 * dt; if (fd <= s3) { p.x = wp[0]; p.y = wp[1]; p.wi++; if (p.wi >= p.wps.length) { p.dead = true; passed++; angle += 45; if (passed % 4 === 0) { atp++; var tx = add('text', { x: 345, y: 160, 'font-size': 11, 'font-weight': 800, fill: '#34d399' }, '+ATP'); p.fl = tx; flo.push({ el: tx, y: 160, life: 1.1 }); } } } else { p.x += fx / fd * s3; p.y += fy / fd * s3; } }
          if (p.el) { p.el.setAttribute('cx', p.x); p.el.setAttribute('cy', p.y); }
        }
      });
      // ATP synthase flux
      if (nextFlow <= 0 && imsCount > 0) {
        var cand = parts.filter(function (p) { return p.k === 'h' && p.st === 'ims'; }), c;
        if (cand.length) { c = cand[Math.floor(Math.random() * cand.length)]; c.st = 'flow'; }
        else { c = { k: 'h', st: 'flow', x: 321 + (Math.random() * 10 - 5), y: 64, el: pEl(3.3, '#f87171') }; parts.push(c); }
        c.wps = [[321, 88], [321, 126], [321, 160], [321, 222]]; c.wi = 0; imsCount--; nextFlow = imsCount > 20 ? 0.12 : 0.32;
      }
      // carriers glide
      var wob = (Math.sin(t0 * 1.6) + 1) / 2, active = (o2 || parts.some(function (p) { return p.k === 'e'; }));
      uq.setAttribute('cx', 96 + wob * 80); cyc.setAttribute('cx', 180 + wob * 66); cyc.setAttribute('cy', 84 + Math.sin(t0 * 3) * 2);
      rotor.setAttribute('transform', 'rotate(' + angle + ' 321 170)'); angle = angle;
      banner.textContent = (!o2 && blocked >= 3) ? '⛔ ETS jam — O₂ nahi!' : '';
      for (var k = parts.length - 1; k >= 0; k--) { if (parts[k].dead) { if (parts[k].el && parts[k].el.parentNode) parts[k].el.parentNode.removeChild(parts[k].el); parts.splice(k, 1); } }
      for (k = flo.length - 1; k >= 0; k--) { flo[k].life -= dt; flo[k].y -= 22 * dt; flo[k].el.setAttribute('y', flo[k].y); flo[k].el.setAttribute('opacity', Math.max(0, flo[k].life)); if (flo[k].life <= 0) { if (flo[k].el.parentNode) flo[k].el.parentNode.removeChild(flo[k].el); flo.splice(k, 1); } }
      stats(); raf(step);
    }
    var flo = [];
    root.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-nca'); if (!a) return;
      if (a === 'o2') { o2 = !o2; } else if (a === 'donor') { donor = donor === 'NADH' ? 'FADH2' : 'NADH'; reset(); } else if (a === 'reset') { o2 = true; donor = 'NADH'; reset(); }
      stats();
    });
    stats(); raf(step);
    NC12._etsStep = step;
  };
  var ETS_HTML = W('ets', '<div class="r"><button data-nca="o2" class="on">🫁 O₂: ON</button><button data-nca="donor">Donor</button><button data-nca="reset">⏮ Reset</button></div><svg viewBox="0 0 400 280"></svg><div class="es r"></div><div class="bx ei"></div>');

  /* ------------------------------------------------ A5 · ATP balance sheet */
  var BROWS = [
    ['Glycolysis — substrate-level ATP (4 bane − 2 lage)', 2, 'g'], ['Glycolysis — 2 NADH × 3 ATP', 6, 'g'], ['Pyruvate → acetyl CoA — 2 NADH × 3 ATP', 6, 'l'],
    ['Krebs — GTP → ATP (substrate-level) × 2 turns', 2, 't'], ['Krebs — 6 NADH × 3 ATP', 18, 't'], ['Krebs — 2 FADH₂ × 2 ATP', 4, 't']
  ];
  NC12.types.bal = function (root) {
    var on = BROWS.map(function () { return true; }), mode = 'aer', box = q(root, '.bt');
    function draw() {
      var h = '<table>';
      BROWS.forEach(function (r, i) { var dis = mode === 'ferm' && i > 0; h += '<tr style="' + (dis ? 'opacity:.35' : '') + '"><td><label><input type="checkbox" data-nci="' + i + '" ' + (on[i] && !dis ? 'checked' : '') + (dis ? ' disabled' : '') + '> ' + r[0] + '</label></td><td style="text-align:right;font-weight:800">' + r[1] + '</td></tr>'; });
      box.innerHTML = h + '</table>';
      var tot = 0; BROWS.forEach(function (r, i) { if (on[i] && !(mode === 'ferm' && i > 0)) tot += r[1]; });
      q(root, '.bb i').style.width = Math.round(tot / 38 * 100) + '%';
      q(root, '.bn').innerHTML = '<span class="st" style="font-size:13px;color:#34d399">Total ATP: ' + tot + ' / 38</span>' + (mode === 'ferm' ? '<div style="margin-top:4px">🧪 <b>Fermentation:</b> sirf glycolysis ka <b>net 2 ATP</b> (< 7% glucose-energy). NADH wapas NAD⁺ banne me lag jaata hai — ETS nahi chalti. Aerobic me <b>38</b> → <b>19× zyada</b>.</div>' : tot === 38 ? '<div style="margin-top:4px">✅ NCERT ka <b>38 ATP</b> (theoretical). Assumptions: sab pathways ek ke baad ek, glycolysis ka NADH mitochondria me jaata hai, koi intermediate nahi nikalta, sirf glucose respire ho raha hai.</div>' : '');
      qa(root, '[data-ncm]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-ncm') === mode); });
    }
    root.addEventListener('click', function (e) {
      var t = e.target, m = t.getAttribute && t.getAttribute('data-ncm');
      if (m) { mode = m; on = BROWS.map(function () { return true; }); draw(); }
      else if (t.getAttribute && t.getAttribute('data-nci') != null) { on[+t.getAttribute('data-nci')] = t.checked; draw(); }
    });
    draw();
  };
  var BAL_HTML = W('bal', '<div class="r"><button data-ncm="aer">🫁 Aerobic respiration</button><button data-ncm="ferm">🧪 Sirf fermentation</button></div><div class="bt"></div><div class="bar bb" style="margin:8px 0"><i></i></div><div class="bn"></div>');

  /* ------------------------------------------------ A6 · Amphibolic map */
  NC12.types.amph = function (root) {
    var svg = q(root, 'svg'), mode = '';
    var INFO = {
      '': 'Ek button dabao: dekho kaunsa substrate respiratory pathway me **kahan** ghusta hai.',
      carb: '🍚 **Carbohydrate:** pehle **glucose** me convert → glycolysis ke **pehle step** se entry (glucose → G6P). Sabse favoured substrate.',
      fat: '🧈 **Fat:** pehle **glycerol + fatty acids**. **Fatty acid → acetyl CoA** (Krebs ke liye), **glycerol → PGAL** (glycolysis ke beech me). NEET 2023: fatty acids acetyl CoA se judte hain.',
      prot: '🥩 **Protein:** **proteases** se amino acids → **deamination** → structure ke hisab se **pyruvic acid / acetyl CoA / Krebs ke beech ke step** par entry.',
      ana: '🔁 **Anabolism (ulta):** jab synthesis chahiye to wahi intermediates **withdraw** hote hain — acetyl CoA → **fatty acids**; Krebs/pyruvate intermediates → **amino acids**. Isliye pathway **amphibolic** (catabolic + anabolic).'
    };
    function setM(m) {
      mode = mode === m ? '' : m;
      qa(svg, '[data-ncp]').forEach(function (e) { var ps = e.getAttribute('data-ncp').split(' '); var hit = mode && (ps.indexOf(mode) > -1 || (mode === 'ana' && ps.indexOf('ana') > -1)); e.classList.toggle(e.tagName === 'path' ? 'hl' : 'hlf', !!hit); e.style.opacity = (mode && !hit && e.tagName === 'path') ? .25 : 1; });
      qa(svg, '[data-ncana]').forEach(function (e) { e.style.display = mode === 'ana' ? '' : 'none'; });
      qa(root, '[data-ncm]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-ncm') === mode); });
      q(root, '.ai').innerHTML = INFO[mode].replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    }
    root.addEventListener('click', function (e) { var m = e.target.getAttribute && e.target.getAttribute('data-ncm'); if (m) setM(m); });
    setM(''); NC12._amphSet = setM;
  };
  function ANode(x, y, w, h, t, p) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.4)" ' + (p ? 'data-ncp="' + p + '"' : '') + '/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 3.5) + '" text-anchor="middle" font-size="9.5" font-weight="700">' + t + '</text>'; }
  function APath(d, p, extra) { return '<path d="' + d + '" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2" marker-end="url(#amA)" data-ncp="' + p + '" ' + (extra || '') + '/>'; }
  var AMPH_SVG = '<svg viewBox="0 0 440 340"><defs><marker id="amA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0,0L8,4L0,8z" fill="rgba(255,255,255,.7)"/></marker></defs>' +
    ANode(20, 10, 90, 24, 'Fats') + ANode(175, 10, 100, 24, 'Carbohydrates') + ANode(330, 10, 90, 24, 'Proteins') +
    APath('M65,34 V58', 'fat') + APath('M225,34 V58', 'carb') + APath('M375,34 V58', 'prot') +
    ANode(8, 58, 134, 32, 'Fatty acids + glycerol', 'fat') + ANode(190, 58, 70, 24, 'Glucose', 'carb') + ANode(318, 58, 114, 24, 'Amino acids', 'prot') +
    ANode(170, 102, 110, 22, 'Glucose-6-phosphate', 'carb') + ANode(163, 136, 124, 22, 'Fructose-1,6-bisphosphate', 'carb') + ANode(150, 170, 150, 22, 'DHAP ⇌ PGAL', 'carb fat') +
    ANode(185, 204, 80, 22, 'Pyruvic acid', 'carb prot') + ANode(185, 238, 80, 22, 'Acetyl CoA', 'carb fat prot') +
    '<ellipse cx="225" cy="302" rx="62" ry="24" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.4)" data-ncp="carb prot"/><text x="225" y="299" text-anchor="middle" font-size="10" font-weight="800">Krebs cycle</text><text x="225" y="311" text-anchor="middle" font-size="8.5">→ CO₂ + H₂O</text>' +
    APath('M225,82 V102', 'carb') + APath('M225,124 V136', 'carb') + APath('M225,158 V170', 'carb') + APath('M225,192 V204', 'carb') + APath('M225,226 V238', 'carb') + APath('M225,260 V278', 'carb') +
    APath('M30,90 V249 H185', 'fat') + '<text x="23" y="190" font-size="8.5" text-anchor="middle" transform="rotate(-90 23 190)">fatty acid → acetyl CoA</text>' +
    APath('M110,90 V181 H150', 'fat') + '<text x="103" y="140" font-size="8.5" text-anchor="middle" transform="rotate(-90 103 140)">glycerol → PGAL</text>' +
    APath('M375,82 V215 H265', 'prot') + '<text x="372" y="150" font-size="8.5" text-anchor="end" transform="rotate(-90 372 150)">deamination → pyruvate / acetyl CoA</text>' +
    APath('M412,82 V302 H287', 'prot') + '<text x="407" y="230" font-size="8.5" text-anchor="end" transform="rotate(-90 407 230)">→ Krebs intermediates</text>' +
    '<g data-ncana="1" style="display:none"><path d="M185,249 H44 V92" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="5 4" marker-end="url(#amA)" data-ncp="ana"/><text x="60" y="262" font-size="9" fill="#f59e0b" font-weight="700">acetyl CoA → fatty acids</text><path d="M287,310 H398 V96" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="5 4" marker-end="url(#amA)" data-ncp="ana"/><text x="300" y="326" font-size="9" fill="#f59e0b" font-weight="700">intermediates → amino acids</text></g></svg>';
  var AMPH_HTML = W('amph', '<div class="r"><button data-ncm="carb">🍚 Carbohydrate</button><button data-ncm="fat">🧈 Fat</button><button data-ncm="prot">🥩 Protein</button><button data-ncm="ana">🔁 Anabolism (ulta)</button></div>' + AMPH_SVG + '<div class="bx ai"></div>');

  /* ------------------------------------------------ A7 · RQ explorer */
  var RQD = {
    glu: ['🍚 Carbohydrate (glucose)', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy', 6, 6, '1.0', '**Carbohydrate** completely oxidise → CO₂ aur O₂ barabar → **RQ = 1**.'],
    fat: ['🧈 Fat (tripalmitin)', '2(C₅₁H₉₈O₆) + 145O₂ → 102CO₂ + 98H₂O + energy', 102, 145, '0.7', '**Fat** me oxygen kam, isliye oxidation ke liye **zyada O₂** chahiye → **RQ < 1** (0.7).'],
    prot: ['🥩 Protein', '(amino acids — fixed equation nahi)', 9, 10, '0.9', '**Protein** → RQ **lagbhag 0.9** (NCERT).'],
    mal: ['🍎 Malic acid [Extra]', 'C₄H₆O₅ + 3O₂ → 4CO₂ + 3H₂O', 4, 3, '1.33', '**Organic acids** me oxygen pehle se zyada → kam O₂ chahiye → **RQ > 1** [Extra].'],
    ox: ['🧂 Oxalic acid [Extra]', '2(COOH)₂ + O₂ → 4CO₂ + 2H₂O', 4, 1, '4.0', 'Oxalic acid me O bahut → **RQ = 4** [Extra].'],
    an: ['🧪 Anaerobic (fermentation)', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ (O₂ use = 0)', 2, 0, '∞', 'O₂ consume hi nahi hota par CO₂ nikalti hai → **RQ = ∞** [Extra].']
  };
  NC12.types.rq = function (root) {
    function set(k) {
      var d = RQD[k], mx = Math.max(d[2], d[3], 1);
      q(root, '.rn').innerHTML = '<div style="font-weight:800;font-size:13px">' + d[0] + '</div><div style="margin:4px 0;font-size:12px">' + d[1] + '</div>' +
        '<div style="display:flex;gap:10px;align-items:flex-end;height:90px;margin:6px 0"><div style="text-align:center;flex:1"><div style="height:' + Math.round(d[3] / mx * 70) + 'px;background:#38bdf8;border-radius:6px 6px 0 0;min-height:2px"></div><div style="font-size:11px"><b>O₂ lia</b>: ' + d[3] + '</div></div><div style="text-align:center;flex:1"><div style="height:' + Math.round(d[2] / mx * 70) + 'px;background:#f59e0b;border-radius:6px 6px 0 0;min-height:2px"></div><div style="font-size:11px"><b>CO₂ nikli</b>: ' + d[2] + '</div></div></div>' +
        '<div style="font-size:16px;font-weight:900;color:#34d399">RQ = CO₂ ÷ O₂ = ' + d[4] + '</div><div style="margin-top:4px">' + d[5].replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') + '</div>';
      qa(root, '[data-nck]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-nck') === k); });
    }
    root.addEventListener('click', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-nck'); if (k) set(k); });
    set('glu');
  };
  var RQ_HTML = W('rq', '<div class="r"><button data-nck="glu">🍚 Carb</button><button data-nck="fat">🧈 Fat</button><button data-nck="prot">🥩 Protein</button><button data-nck="mal">🍎 Malic acid</button><button data-nck="ox">🧂 Oxalic acid</button><button data-nck="an">🧪 Anaerobic</button></div><div class="bx rn"></div>');

  NC12.HTML = { mito: MITO_HTML, glyco: GLYCO_HTML, krebs: KREBS_HTML, ets: ETS_HTML, bal: BAL_HTML, amph: AMPH_HTML, rq: RQ_HTML };

  var CH = {
    id: 'bio-11-12',
    subject: 'Biology',
    cls: 'XI',
    no: 12,
    unit: 'Plant Physiology',
    title: 'Respiration in Plants',
    emoji: '🔋',
    c: '245,158,11',
    lead: 'Respiration = khane (glucose) ko step-by-step tod kar energy nikalna aur use ATP me store karna. Flow: Glycolysis (cytoplasm) → fate of pyruvate (fermentation ya aerobic) → link reaction → Krebs cycle (matrix) → ETS + oxidative phosphorylation (inner membrane) → ATP balance sheet (38) → amphibolic pathway → RQ. Har step ke saath animation/3D diagram diya hai — unhe chala ke dekho.',
    weight: 'Is chapter se NEET me 2–4 Qs/saal aate hain (NEET 2026: 3, 2025: 1, 2024: 6 incl. Re-exam, 2023: 5, 2022: 3). Sabse zyada: ETS complexes + location match, Krebs cycle (decarboxylation, substrate-level phosphorylation), glycolysis ke ATP/NADH steps, RQ, amphibolic pathway.',

    steps: [
      {
        id: 's1', c: '245,158,11', emoji: '⚡', t: 'Step 1 · Respiration kya hai aur kyun zaroori hai',
        body: [
          "Zindagi ki **saari energy macromolecules (jinhe hum \"food\" kehte hain) ke oxidation se aati hai**. Pura chapter isi ek chain ka detail hai: **food → oxidation → ATP**. Pehle ye dekho ki ye food aata kahan se hai.",
          "**Green plants aur cyanobacteria** apna food khud banate hain: **photosynthesis** me light energy ko chemical energy me badal kar **glucose, sucrose, starch** ke bonds me store karte hain. Ek baat dhyan se: green plant ke **sab cells photosynthesise nahi karte** — sirf wahi jinme **chloroplast** hai (zyadatar upari/superficial layers me). Jadein aur andar ke non-green tissues ko bhi food chahiye, isliye food ko wahan **translocate** karna padta hai.",
          "Baaki jeev bhi isi food par tike hain: **animals heterotrophic** hain — herbivore seedha plants se, carnivore herbivores ke through (indirectly) — aur **saprophytes (fungi)** dead/decaying matter se. **Matlab: jo bhi food respire hota hai, uska source aakhir me photosynthesis hi hai.**",
          "Ab definition. **Cellular respiration = cell ke andar food materials ko tod kar energy release karna aur us energy ko ATP banane me trap karna.** NCERT ki sharp line: **complex compounds ke C–C bonds ka oxidation (todna), jisse kaafi energy release hoti hai.** Jo compounds is tarah oxidise hote hain unhe **respiratory substrates** kehte hain — aam taur par **carbohydrates**, par zaroorat padne par **proteins, fats aur organic acids** bhi.",
          "Respiration ke **do khaas lakshan** poore chapter me baar-baar dikhenge: **(1) energy ek jhatke me nahi, enzymes ke control me series of steps me nikalti hai; (2) wo seedha use nahi hoti — pehle ATP me trap hoti hai.** Isi liye **ATP = energy currency**: cell jahan kaam kare, wahin ATP kharch karta hai.",
          "**Kahan hota hai:** **cytoplasm + mitochondria** (mitochondria sirf **eukaryotes** me). Glycolysis cytoplasm me, aage ke aerobic steps mitochondria me. Photosynthesis chloroplast me hota hai — dono ko mix mat karna.",
          "Ek bonus point: respiration sirf energy nahi deta — beech me bane **carbon skeletons doosre molecules ke biosynthesis ke precursors** bante hain. Ye idea Step 18 (amphibolic pathway) me poora khulega."
        ],
        key: ['Food ka source = photosynthesis', 'Respiration = C–C bonds ka oxidation', 'Stepwise + enzyme-controlled', 'ATP = energy currency', 'Cytoplasm + mitochondria'],
        trick: 'Respiration = glucose ko ek-ek seedhi utar kar energy nikalna; har seedhi par ATP ka sikka milta hai.',
        alert: 'Respiration (cell ke andar energy nikalna) ≠ breathing (gas exchange). Energy seedha use nahi hoti — **pehle ATP** banta hai. NEET 2024: "C–C bonds ka oxidation" statement sahi.'
      },
      {
        id: 's2', c: '244,63,94', emoji: '🔥', t: 'Step 2 · Respiration vs Combustion — step-wise energy kyun?',
        body: [
          "Pehle ek sawal: glucose ko seedha jala do to kya hoga? **Complete combustion:** C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy. Equation wahi hai jo respiration ka overall hai — par combustion me **energy ka zyadatar hissa heat (aur light) ban kar ek saath nikal jaata hai.**",
          "Cell ke liye ye do wajah se bekaar hai: **(a)** itni heat se **cell ko damage** hoga; **(b)** energy ko **doosre molecules ke synthesis aur kaam** me lagna chahiye, heat me waste nahi.",
          "**Plant cell ki strategy:** glucose ko **ek step me nahi, kai chhote steps me oxidise** karo — aur **kuch steps itne \"bade\" rakho ki unki energy ATP synthesis se couple ho sake.** Isi kahani ka naam respiration hai. [Extra] Socho: ATP ek chhota packet hai; usse banane ko chhoti, controlled energy-drop chahiye. Poori glucose ki energy ek saath aayegi to packet banega hi nahi, sirf heat banegi.",
          "Isliye **step-wise release ka significance (NCERT Ex. 12):** energy **controlled tarike se, enzymes ke dwara** nikalti hai; **zyadatar ATP me trap** hoti hai aur bahut kam heat banti hai; cell ko damage nahi hota; aur **har step ka intermediate alag synthesis me kaam aa sakta hai.**",
          "[Extra] Quick contrast: **respiration = enzyme-controlled, low-temperature, multi-step; combustion = uncontrolled, high-temperature (flame), no enzymes, ek step.** Aerobic respiration me glucose ki energy ka lagbhag 40% ke aas-paas ATP me trap hota hai (38 ATP ke hisaab se), baaki heat. NCERT Ex. 1(a) ka table Tables tab me hai."
        ],
        key: ['Combustion: ek step, zyada heat', 'Respiration: kai steps, ATP me trap', 'Enzymes control'],
        trick: 'Combustion = Bomb (ek jhatke me), Respiration = Seedhi (ek-ek paayedaan).',
        alert: 'Ye NCERT Ex. 1(a) aur 12 ka direct source hai — **Tables tab me "Respiration vs Combustion"** zaroor dekho.'
      },
      {
        id: 's3', c: '56,189,248', emoji: '🌬️', t: 'Step 3 · Kya plants "saans" lete hain? (12.1)',
        body: [
          "NCERT ka pehla sawal: kya plants bhi respire karte hain? **Haan** — unhe bhi **O₂ chahiye aur wo CO₂ chhodte hain.** Fark sirf itna hai ki plants me **specialised respiratory organs nahi** hote; gas exchange **stomata aur lenticels** ke through hoti hai.",
          "Asli sawal ye hai: **bina respiratory organs ke plants kaise chal jaate hain?** NCERT iske **3 reasons** deta hai — teeno ko ek chain ki tarah padho.",
          "**Reason 1 — har part khud-nirbhar:** har plant part **apni gas-exchange ki zaroorat khud poori** karta hai; ek part se doosre tak gases ka transport **bahut kam** hota hai. Isliye kisi central \"lungs\" ki zaroorat hi nahi.",
          "**Reason 2 — demand kam:** **roots, stems aur leaves animals ke comparison me bahut kam rate par respire** karte hain. Bade volume me gas exchange sirf **photosynthesis ke dauran** hoti hai, aur tab bhi **har leaf apni zaroorat khud sambhal leta hai**. Photosynthesising cells me to O₂ **cell ke andar hi release** hoti hai — unke liye O₂ ki problem hi nahi.",
          "**Reason 3 — distance chhota:** plant me **har living cell surface ke paas** hoti hai, isliye gases ko **diffuse hone ka distance bahut chhota** hai. Is wajah se simple diffusion hi kaafi hai.",
          "Reason 3 ko anatomy se verify karo. **Mote woody stems/roots** me bhi **living cells patli layers me, bark ke andar-neeche** hoti hain, aur wahan **lenticels** gas exchange karwate hain. **Andar ke cells dead** hain aur sirf **mechanical support** dete hain — unhe O₂ chahiye hi nahi.",
          "Aur leaf/stem/root ke andar **parenchyma cells loosely packed** hoti hain, jisse **interconnected air spaces ka network** banta hai — ye network diffusion ko surface se andar tak pahunchata hai. **Exam line:** \"plants me gas transport ek part se doosre part tak bahut hota hai\" = **GALAT** (Reason 1 ka ulta)."
        ],
        key: ['No respiratory organs', 'Stomata + lenticels', '3 reasons', 'Living cells surface ke paas', 'Loose parenchyma = air spaces'],
        trick: 'Plants ke 3 reasons: **Alag-alag part, Kam demand, Chhota distance** (A-K-C).',
        alert: 'Roots/stems/leaves ki respiration **animals se kam** — NCERT ka seedha statement. "Plants me gas transport ek part se dusre tak bahut hota hai" = GALAT.'
      },
      {
        id: 's4', c: '139,92,246', emoji: '🦠', t: 'Step 4 · Bina oxygen wali life aur glycolysis ki zaroorat',
        body: [
          "Ab ek naya sawal: **kin jagahon par O₂ available nahi hoti?** NCERT ke examples: **gehri mitti, waterlogged jagah, mud, animals ki aant**; [Extra] yeast ke fermentation vats bhi. Aisi jagah jeene wale cells energy kaise nikalte honge?",
          "Jawab history me hai. **Dharti par pehle cells ke samay atmosphere me O₂ thi hi nahi** — pehli life **anaerobic** thi. Isliye energy nikalne ka sabse purana tarika wahi hona chahiye jo **O₂ ke bina** chale.",
          "Aaj bhi kai organisms anaerobic conditions me jeete hain: **facultative anaerobes** — O₂ ho ya na ho, dono me chal jaate hain (requirement **optional**); **obligate anaerobes** — anaerobic condition **zaroori**, O₂ me **mar jaate hain**.",
          "Is purani machinery ki sabse khaas baat: **sabhi living organisms me glucose ko bina O₂ ke partially oxidise karne ki enzymatic machinery maujood hai.** Glucose → **pyruvic acid** ke is breakdown ko **glycolysis** kehte hain. **Anaerobic organisms me respiration ka sirf yahi process hota hai**; aerobic organisms me ye sirf pehla stage hai.",
          "**Is chapter ka bird-eye map (isse baar-baar revise karna):** Glycolysis (cytoplasm, O₂ nahi chahiye) → pyruvate ka **fate**: **(a) fermentation** (O₂ nahi, cytoplasm) ya **(b) aerobic respiration** (O₂ chahiye, mitochondria) → link reaction → Krebs cycle → ETS → bahut zyada ATP."
        ],
        key: ['Pehli cells: anaerobic', 'Facultative vs obligate anaerobe', 'Sab me glycolysis machinery', 'Glycolysis = glucose → pyruvic acid'],
        trick: 'Facultative = "Flexible" (dono chalega). Obligate = "Odd" (O₂ bilkul nahi).',
        alert: 'Glycolysis **sab living organisms** me hota hai (aerobic + anaerobic dono). NCERT: anaerobic organisms me respiration ka **sirf yahi process**.'
      },
      {
        id: 's5', c: '34,197,94', emoji: '🍬', t: 'Step 5 · Glycolysis — overview',
        fig: 'f1',
        body: [
          "**Glycolysis** = Greek **glycos (sugar) + lysis (splitting)**. Ye pathway **Gustav Embden, Otto Meyerhof aur J. Parnas** ne schematise kiya — isliye **EMP pathway**. **Kahan aur kinme:** **cytoplasm** me, aur **sab living organisms** me (aerobic + anaerobic dono). **Kya hota hai:** **glucose ka partial oxidation → 2 molecules pyruvic acid (3C).**",
          "**Entry point — plants me glucose aata kahan se?** **Sucrose** (photosynthesis ka end product) se, ya **storage carbohydrates (starch)** se. **Sucrose → (invertase) → glucose + fructose** — dono monosaccharides glycolysis me readily enter karte hain.",
          "**Glucose aur fructose** dono **hexokinase** se phosphorylate hote hain aur **glucose-6-phosphate (G6P)** dete hain (NCERT ka statement). Ye **isomerise hoke fructose-6-phosphate (F6P)** banta hai. **Yahin se dono ka raasta ek ho jaata hai — iske baad ke steps glucose aur fructose ke liye same hain.** [Extra] Strictly fructose seedha F6P banta hai, par exam me NCERT wali line likho.",
          "Poora pathway **10 reactions ki chain** hai, **har reaction ka apna enzyme**, aur endpoint **pyruvate**. Samajhne ke liye ise do halves me dekho: **pehle half me ATP invest hota hai** (glucose ko phosphorylate karke activate karna aur 6C ko do 3C me todna), **doosre half me wo investment ATP + NADH ke saath wapas milta hai.** Next step me ek-ek reaction dekhenge.",
          "**NCERT ka instruction (figure 12.1 padhte waqt ye 2 sawal dimag me rakho):** kahan **ATP use ya synthesise** hota hai, aur kahan **NADH + H⁺** banta hai? Neeche ki figure me yahi track karo."
        ],
        key: ['EMP pathway', 'Cytoplasm', 'Sab organisms', 'Glucose → 2 pyruvic acid', 'Invertase, hexokinase'],
        trick: 'Sucrose → (invertase) → Glucose + Fructose → (hexokinase) → G6P. "IH" = Invertase, Hexokinase.',
        alert: 'Glycolysis **mitochondria me nahi**, **cytoplasm** me. Pyruvic acid ko **3C** compound samjho — 6C glucose se **2 × 3C**.'
      },
      {
        id: 's6', c: '56,189,248', emoji: '🪜', t: 'Step 6 · Glycolysis ke 10 steps — ek-ek karke (animation)',
        anim: 'a2',
        body: [
          "Pehle skeleton: **pehle 5 reactions = \"taiyari\" (preparatory) phase — ATP kharch hota hai; baad ke 5 reactions = \"payoff\" phase — ATP aur NADH milte hain.** Ye ek line poore pathway ka nakshaa hai.",
          "**Phase 1 — taiyari (6C ko do 3C me todna).** **Step 1:** glucose → **G6P** (**hexokinase**) — **ATP kharch #1**, aur ye pathway ki **pehli irreversible reaction** hai. **Step 2:** G6P → **F6P** (isomerisation).",
          "**Step 3:** F6P → **fructose 1,6-bisphosphate** — **ATP kharch #2**. Ab 6C sugar ke dono ends par phosphate hai, todne ke liye ready. **Step 4:** F1,6BP → **DHAP + PGAL** (6C → 3C + 3C). **Step 5:** DHAP ⇌ PGAL.",
          "**Step 5 ka asli matlab:** aage ka pathway sirf **PGAL** ko chalata hai, isliye DHAP ko bhi PGAL me badal lete hain. Ab **2 PGAL** hain aur **aage ka har step ×2** hota hai. (Isi wajah se gross ATP 2 nahi, 4 hai.)",
          "**Phase 2 — payoff.** **Step 6:** PGAL → **BPGA (1,3-bisphosphoglyceric acid)**; **NAD⁺ → NADH + H⁺** — PGAL se do H atoms NAD⁺ par jaate hain, aur PGAL **inorganic phosphate ke saath oxidise** hota hai. **Glycolysis me NADH sirf yahin banta hai** (×2 = 2 NADH).",
          "**Step 7:** BPGA → **3-phosphoglyceric acid (PGA)** — ye **energy-yielding** step hai, **ATP banta hai** (×2 = 2 ATP). **Step 8–9:** PGA → 2-PGA → **PEP** (is beech **H₂O nikalta** hai). **Step 10:** PEP → **pyruvic acid** — **ATP banta hai** (×2 = 2 ATP).",
          "**Hisaab ek line me:** ATP **kharch 2** (step 1 + 3); ATP **bane 4** (step 7 + 10, har ek ×2); **NET = 2 ATP + 2 NADH + 2 pyruvate.** Detailed balance sheet agle step me.",
          "Ab niche ki animation me **Next** dabake har reaction chalao aur har step par khud se bolo: \"is step me ATP kharch hua ya bana? NADH bana? kitne carbon?\" Isse pathway lambe samay tak yaad rehta hai."
        ],
        key: ['ATP use: step 1 + 3', 'NADH: PGAL → BPGA', 'ATP made: BPGA → PGA, PEP → pyruvate', 'Net 2 ATP, 2 NADH, 2 pyruvate'],
        trick: 'Kharch: Glucose→G6P aur F6P→FBP. Kamaayi: "BPGA aur PEP" (BP aur P). NADH = PGAL wala.',
        alert: 'NEET 2024: **BPGA → PGA = energy-yielding**. NEET 2019: pehli irreversible reaction = **hexokinase** (glucose → G6P). NEET 2022: glucose → 2 pyruvic acid me **net ATP = 2** (gross 4 nahi).'
      },
      {
        id: 's7', c: '244,63,94', emoji: '🧮', t: 'Step 7 · Glycolysis ka balance sheet aur substrate-level phosphorylation',
        body: [
          "Pichle step ke count ko ab **ledger** me likhte hain. **ATP kharch = 2** — glucose → G6P aur F6P → F1,6BP.",
          "**ATP bane (gross) = 4** — kyunki **ek glucose se 2 triose (PGAL)** bante hain, aur ATP dene wale dono reactions (BPGA → PGA, PEP → pyruvate) **2-2 baar** chalte hain: 2 + 2 = 4.",
          "**Net ATP = 4 − 2 = 2.** NCERT khud ye calculation karne ko kehta hai. **Exam rule:** question me **\"gross\"** likha ho to **4 ATP**, **\"net\"** likha ho to **2 ATP.**",
          "**NADH = 2** (har PGAL se 1, aur PGAL do hain) aur **pyruvic acid = 2** per glucose. Isi se numericals: **206 glucose → 412 pyruvic acid** (NEET 2026) — bas ×2.",
          "**Substrate-level phosphorylation:** ATP ka banna **seedha substrate se phosphate group ADP ko transfer** hone se — **ETS ya O₂ ke bina.** Glycolysis me **2 jagah** (BPGA → PGA, PEP → pyruvate), Krebs me **1 jagah** (succinyl-CoA → succinate, GTP). Ise **oxidative phosphorylation** (ETS ki redox energy + ATP synthase) se mat milana.",
          "**Anaerobic organisms ke liye ye 2 ATP hi poori energy hai** — isliye fermentation me net gain sirf **2 ATP/glucose** hai. Aerobic organisms yahan ruk kar nahi, balki pyruvate aur NADH ko mitochondria bhej kar bahut zyada ATP kamate hain.",
          "[Extra] Glycolysis ke **regulatory enzymes:** **hexokinase** (1st irreversible), **phosphofructokinase (rate-limiting)**, **pyruvate kinase.**"
        ],
        key: ['Used 2, made 4, net 2', '2 NADH', '2 pyruvate', 'Substrate-level phosphorylation'],
        trick: 'Glycolysis = "2-4-2": 2 kharch, 4 bane, 2 net (aur 2 NADH, 2 pyruvate).',
        alert: 'Sawal me "gross" likha hai to **4 ATP**; "net" likha hai to **2 ATP**. Glycolysis me NADH ek hi step se (×2). 206 glucose → 412 pyruvate (**×2**).'
      },
      {
        id: 's8', c: '139,92,246', emoji: '🔀', t: 'Step 8 · Pyruvate ka fate — teen raaste',
        body: [
          "Glycolysis ke end par cell ke paas **2 pyruvate + 2 NADH** hain. **Pyruvic acid glycolysis ka key product** hai, aur ab wo ek **chauraha** par hai: aage kya hoga **cell ki zaroorat, O₂ ki availability aur organism** par depend karta hai.",
          "Pehle ek zaroori concept: glycolysis chalte rehne ke liye **NAD⁺ chahiye** (PGAL → BPGA step me use hota hai). Par wahi step **NADH bana deta hai.** Agar NADH ko wapas NAD⁺ me na badla gaya, to glycolysis ruk jaayegi. **Ye NAD⁺ regeneration hi pyruvate ke fate ka asli driver hai** — fermentation me NADH ko pyruvate/acetaldehyde par \"dump\" kar dete hain, aerobic me NADH ko ETS ko de dete hain.",
          "**3 raaste:** **(1) Lactic acid fermentation, (2) Alcoholic fermentation** — dono **anaerobic**, **cytoplasm** me; **(3) Aerobic respiration** — **O₂ chahiye**, pyruvate mitochondria me jaata hai.",
          "**Fermentation kahan hota hai:** **kai prokaryotes aur unicellular eukaryotes** me anaerobic conditions me (jaise yeast aur kuch bacteria). NCERT summary ke hisaab se **germinating seeds** me bhi anaerobic respiration. [Extra] **Animal muscle** me kasrat ke dauran O₂ kam pade to pyruvate → lactic acid.",
          "**Complete oxidation (CO₂ + H₂O)** ke liye organisms **Krebs cycle** apnaate hain — ye **aerobic respiration** hai, **eukaryotes me mitochondria** me hota hai, aur **higher organisms me sabse common** hai.",
          "Flow ek line me: **Pyruvate → (O₂ nahi) → fermentation; Pyruvate → (O₂ hai) → mitochondria → Krebs.** Flows tab ka \"Pyruvate ka decision\" flowchart ek baar dekh lo."
        ],
        key: ['Lactic acid fermentation', 'Alcoholic fermentation', 'Aerobic respiration', 'Fate = O₂ + organism par nirbhar'],
        trick: 'Pyruvate ek "chauraha" hai: bina O₂ → Fermentation (lactic ya alcohol); O₂ ke saath → Krebs.',
        alert: 'NEET 2024 statement: "pyruvate ka fate **organism par** depend karta hai" = sahi; "poora respiration mitochondria me hota hai" = GALAT (glycolysis cytoplasm me).'
      },
      {
        id: 's9', c: '245,158,11', emoji: '🍺', t: 'Step 9 · Fermentation — alcoholic aur lactic',
        fig: 'f2',
        body: [
          "**Alcoholic fermentation (yeast):** glucose ka **incomplete oxidation**, anaerobic. Overall: **pyruvic acid → CO₂ + ethanol.**",
          "Ye do enzyme-steps me hota hai: **pyruvic acid decarboxylase** pyruvate se CO₂ nikal kar **acetaldehyde** banata hai [Extra: intermediate], phir **alcohol dehydrogenase** acetaldehyde ko **ethanol** me reduce karta hai — isi step me **NADH → NAD⁺.**",
          "**Lactic acid fermentation:** **kuch bacteria** pyruvic acid se **lactic acid** banate hain. **Animal cells (skeletal muscle)** me bhi, jab kasrat se O₂ kam pad jaaye, **lactate dehydrogenase** pyruvate ko lactic acid me badalta hai. [Extra] Lactic fermentation me **CO₂ nahi nikalti**; alcoholic me nikalti hai (isliye dough phoolta hai).",
          "**Dono me common cheez (sabse important):** **reducing agent NADH + H⁺ dono processes me NAD⁺ me reoxidise hota hai.** NAD⁺ wapas milne se hi glycolysis chalti rehti hai (NEET 2018). Yahi fermentation ka asli purpose hai.",
          "**Energy kitni milti hai:** dono me glucose ki energy ka **7% se kam** hissa release hota hai, aur wo bhi **poora ATP me trap nahi** hota. **Net ATP = 2** (glycolysis wala).",
          "**Dono processes hazardous:** **acid ya alcohol** bante hain jo cell ke liye harmful hain. **Yeast ~13% alcohol par khud mar jaate hain** (apne hi poison se) — isliye natural fermented drinks me alcohol ~13% tak hi jaata hai; usse zyada alcohol **distillation** se [Extra]."
        ],
        key: ['Alcoholic: CO₂ + ethanol', 'Enzymes: PDC, ADH', 'Lactic: LDH', 'NADH → NAD⁺', '<7% energy', 'Net 2 ATP', 'Yeast dies at ~13%'],
        trick: 'Alcohol me CO₂ bhi nikalti hai (bread phoolti hai); lactic me CO₂ nahi nikalti [Extra].',
        alert: 'NEET 2022 Ph-1: lactic acid fermentation me glucose ki energy ka **7% se kam** release. Fermentation **net 2 ATP**. NEET 2024 Re: **germinating seeds me fermentation anaerobic**.'
      },
      {
        id: 's10', c: '34,197,94', emoji: '🔋', t: 'Step 10 · Aerobic respiration — poori tasveer aur mitochondria (3D)',
        anim: 'a1',
        body: [
          "Fermentation ke baad ab **aerobic respiration**: organic substances ka **O₂ ki presence me complete oxidation → CO₂ + H₂O + bahut saari energy.** Ye **higher organisms me common** hai.",
          "**Eukaryotes me ye steps mitochondria me hote hain.** Glycolysis ka end-product **pyruvate cytoplasm se mitochondria me transport** hota hai. [Extra] Pyruvate outer membrane se porins ke through aur inner membrane se pyruvate transporter ke through andar aata hai.",
          "**Is poore stage ko 2 crucial events me samjho.** **Event 1** — pyruvate ka **complete oxidation:** **saare hydrogen atoms step-wise hata do**; peeche **3 CO₂** bachte hain. **Event 2** — in hydrogen atoms se nikle **electrons ko molecular O₂ tak pahunchao** aur saath me **ATP synthesise** karo.",
          "**Location (NEET ka favourite):** **Event 1 → mitochondrial matrix** (link reaction + Krebs cycle); **Event 2 → inner mitochondrial membrane** (ETS + ATP synthase). **Matrix = Mixing room, Membrane = Machine.**",
          "Dono events ko jodne wale molecules **NADH aur FADH₂** hain: Event 1 me hydrogen/electrons in carriers me **store** hote hain, Event 2 me wahi O₂ par **girte** hain (→ H₂O + ATP).",
          "Niche **3D mitochondrion** ko drag karke ghumao aur buttons se har hissa dekho: kahan kya hota hai."
        ],
        key: ['O₂ chahiye', 'Mitochondria', 'Event 1: matrix (3 CO₂)', 'Event 2: inner membrane (ETS)'],
        trick: 'Matrix = "Mixing room" (Krebs), Membrane = "Machine" (ETS, ATP synthase).',
        alert: 'NEET 2026/2024 match: **Glycolysis = cytoplasm; Krebs = matrix; ETS = inner membrane; proton accumulation = intermembrane space.**'
      },
      {
        id: 's11', c: '244,63,94', emoji: '🔗', t: 'Step 11 · Link reaction — pyruvate → acetyl CoA (oxidative decarboxylation)',
        body: [
          "Pyruvate ab matrix me aa gaya, par **Krebs cycle pyruvate se nahi, acetyl CoA se chalti hai** (NEET 2017). Is gap ko bharne wali reaction hi **link reaction** hai — glycolysis aur Krebs ke beech ka \"link\".",
          "Ye **oxidative decarboxylation** hai, yani ek saath **do kaam:** **decarboxylation** (pyruvate se **CO₂** nikalna) aur **oxidation** (H atoms hatana, jo **NAD⁺** pakad leta hai → **NADH + H⁺**). Matrix me complex enzyme set **pyruvic dehydrogenase** ye karta hai.",
          "**Cofactors:** **NAD⁺, Coenzyme A (CoA)** aur **Mg²⁺** (NCERT equation me). NEET 2020: pyruvate dehydrogenase ko **Mg** chahiye.",
          "**Equation:** Pyruvic acid + CoA + NAD⁺ —(Mg²⁺, pyruvic dehydrogenase)→ **Acetyl CoA + CO₂ + NADH + H⁺.** **Carbon count:** 3C − 1C (CO₂) = **2C acetyl**, jo CoA se juda ke acetyl CoA banta hai.",
          "**Ek glucose = 2 pyruvate**, isliye ye reaction **2 baar** chalti hai: **2 acetyl CoA + 2 CO₂ + 2 NADH.** NCERT: \"do molecules NADH bante hain.\" **Ye glucose ka pehla CO₂ release hai.**",
          "**Is step me ATP direct nahi banta**; par **NADH** aage ETS me ATP dega. Aur **acetyl CoA** wo junction hai jahan **carbohydrate, fat, protein teeno ke raste milte hain** (Step 18)."
        ],
        key: ['Oxidative decarboxylation', 'Pyruvate dehydrogenase', 'NAD⁺ + CoA + Mg²⁺', '2 NADH + 2 CO₂ per glucose'],
        trick: 'Pyruvate (3C) − CO₂ (1C) = Acetyl CoA (2C). "3 − 1 = 2".',
        alert: 'Link reaction **matrix** me. Isme **CO₂** nikalti hai (pehla CO₂). TCA ki gaadi acetyl CoA se chalti hai, **pyruvic acid se nahi** (NEET 2017).'
      },
      {
        id: 's12', c: '139,92,246', emoji: '🔄', t: 'Step 12 · TCA / Krebs cycle (animation)',
        fig: 'f3',
        anim: 'a3',
        body: [
          "**Acetyl CoA ab matrix me TCA cycle (tricarboxylic acid cycle) me enter karta hai** — **Hans Krebs** ne ise elucidate kiya, isliye **Krebs cycle.** **Jagah: mitochondrial matrix.**",
          "**Shuruaat:** **acetyl group (2C) + oxaloacetic acid (OAA, 4C) + H₂O → citric acid (6C)** — enzyme **citrate synthase**, aur **CoA release** hota hai (wahi CoA wapas kaam aata hai). Cycle **acetyl CoA + OAA** se shuru hoti hai, pyruvate se nahi.",
          "**Citrate → isocitrate** (isomerisation). Phir **2 successive decarboxylations:** isocitrate → **α-ketoglutaric acid** (**CO₂ #1 + NADH**), phir α-KG → **succinyl-CoA** (**CO₂ #2 + NADH**). **Carbon count:** 6C → 5C → 4C. Bookkeeping: ek turn me 2C andar aaya aur **2 CO₂** nikli; baaki cycle OAA ko regenerate karne me lagti hai.",
          "**Succinyl-CoA → succinic acid:** is step me **GTP** banta hai — ye **substrate-level phosphorylation** hai; coupled reaction me **GTP + ADP → GDP + ATP.** **NEET 2024 trap: is step me oxidation nahi hota** — energy seedha GTP me jaati hai.",
          "Baaki cycle **OAA wapas banati hai:** **succinate → fumarate** (**FAD⁺ → FADH₂**), **fumarate → malate** (water judta hai; NCERT figure me fumarate alag nahi dikhaya), **malate → OAA** (**NAD⁺ → NADH + H⁺**). OAA mil gaya, to naya acetyl CoA le sakta hai.",
          "**Per turn products yaad rakhne ka tarika:** **NADH 3 jagah** (isocitrate → α-KG, α-KG → succinyl-CoA, malate → OAA); **FADH₂ 1 jagah** (succinate → fumarate); **GTP 1 jagah** (succinyl-CoA → succinate); **CO₂ 2 jagah.**",
          "**Cycle chalane ki shart:** **OAA ka continuous replenishment** aur **NAD⁺/FAD⁺ ka regeneration.** [Extra] NAD⁺/FAD⁺ ETS se regenerate hote hain, isliye O₂ ke bina Krebs bhi ruk jaata hai.",
          "**Summary equation (NCERT):** Pyruvic acid + 4NAD⁺ + FAD⁺ + 2H₂O + ADP + Pi → 3CO₂ + 4NADH + 4H⁺ + FADH₂ + ATP. Dhyan do: ye equation **link reaction + 1 Krebs turn dono** ko jodti hai — isliye **4 NADH (1 link + 3 Krebs)** aur **3 CO₂ (1 link + 2 Krebs).**",
          "**Ek turn me:** **3 NADH, 1 FADH₂, 1 GTP/ATP, 2 CO₂.** **Ek glucose = 2 turns** → **6 NADH, 2 FADH₂, 2 ATP, 4 CO₂.** Neeche ki animation me wheel ghuma ke ye count khud verify karo."
        ],
        key: ['Matrix', 'OAA + acetyl → citrate', '2 decarboxylations', '1 substrate-level phosphorylation (GTP)', '3 NADH + 1 FADH₂ per turn'],
        trick: 'Per turn: "3-1-1-2" = 3 NADH, 1 FADH₂, 1 ATP, 2 CO₂.',
        alert: 'NEET 2023 Manipur: har TCA turn me decarboxylation **2 baar**; NEET 2022 Ph-2: **isocitrate** ka decarboxylation **1 baar**. NEET 2020: ek turn me substrate-level phosphorylation **1**. NEET 2024: **succinyl-CoA → succinate** me **oxidation nahi** (GTP banta hai).'
      },
      {
        id: 's13', c: '56,189,248', emoji: '🧾', t: 'Step 13 · Ab tak ka hisaab (per glucose) — O₂ ab tak aaya hi nahi!',
        body: [
          "Yahan ruk kar hisaab lagate hain, kyunki ab tak ki **sabse badi hairaani** ye hai: **O₂ abhi tak picture me aayi hi nahi, aur ATP bhi bahut kam bane.** NCERT khud kehta hai: na O₂ aaya, na wo \"promised large number of ATP.\"",
          "**Ab tak ka tally (1 glucose):** Glycolysis → **net 2 ATP, 2 NADH.** Link reaction (×2) → **2 NADH, 2 CO₂.** Krebs (2 turns) → **2 ATP, 6 NADH, 2 FADH₂, 4 CO₂.**",
          "**Total (substrate-level tak):** **4 ATP** (2 glycolysis + 2 Krebs), **10 NADH** (2 + 2 + 6), **2 FADH₂**, **6 CO₂.**",
          "**NCERT ki line** \"eight NADH + two FADH₂ + two ATP\" **link reaction + Krebs** ko count karti hai: **8 NADH = 2 (link) + 6 (Krebs).** Glycolysis ke 2 NADH ko **alag** gino, tabhi kul **10** hote hain.",
          "**Carbon self-check:** 6C glucose → **6 CO₂** (**2 link + 4 Krebs**). Glucose ka poora carbon CO₂ ban chuka hai.",
          "**Energy ab kahan fansi hai?** Glucose ki zyadatar energy ab **10 NADH + 2 FADH₂** ke electrons me hai. Isse ATP me badalne ka kaam **ETS + oxidative phosphorylation** karega, aur wahan **O₂ final acceptor** ke roop me entry lega. Agla step."
        ],
        key: ['8 NADH + 2 FADH₂ + 2 ATP (link + TCA)', 'Kul 10 NADH (glycolysis ke 2 saath)', '6 CO₂ per glucose'],
        trick: 'Carbon count: 6C glucose → 6 CO₂ (link 2 + Krebs 4). Bachta kuch nahi.',
        alert: 'NCERT line "eight NADH + two FADH₂ + two ATP" **TCA ke saath link reaction bhi** count karti hai. Glycolysis ke 2 NADH ko **alag** gino.'
      },
      {
        id: 's14', c: '245,158,11', emoji: '⛓️', t: 'Step 14 · Electron Transport System (ETS) — complexes I se IV (animation)',
        fig: 'f4',
        anim: 'a4',
        body: [
          "**ETS ka kaam:** **NADH + H⁺ aur FADH₂** me bandhi energy ko release karna. Ye dono **oxidise** hote hain, aur unke **electrons carriers ki chain se guzar kar O₂ tak** pahunchte hain; O₂ electrons lekar **H₂O** banata hai.",
          "**Jagah: inner mitochondrial membrane** (outer nahi!). Electrons ek carrier se doosre me **kam energy level ki taraf** girte hain — jaise seedhiyaan utarna; har seedhi par thodi energy nikalti hai.",
          "**Complex I — NADH dehydrogenase:** matrix me bane **NADH** ko oxidise karta hai; electrons **ubiquinone (UQ)** ko dete hain. UQ **inner membrane ke andar** ka mobile carrier hai.",
          "**Complex II — succinate dehydrogenase:** Krebs me bana **FADH₂** yahin se entry leta hai (succinate oxidation me bana) aur wo bhi **UQ** ko electrons deta hai. **FADH₂ complex I ko bypass karta hai** — ye baat Step 15 me FADH₂ ke kam ATP ka reason banegi. Yahi enzyme Krebs ka bhi hissa hai, isliye \"Krebs ke saare enzymes matrix me\" = galat (ye inner membrane me hai).",
          "**Reduced ubiquinone (ubiquinol, UQH₂)** electrons ko **Complex III (cytochrome bc₁)** tak pahunchata hai, jo unhe **cytochrome c** ko deta hai. **Cyt c** ek chhota, **mobile** protein hai jo **inner membrane ki outer surface** se juda rehta hai aur **complex III aur IV ke beech electrons shuttle** karta hai.",
          "**Complex IV — cytochrome c oxidase:** isme **cytochrome a aur a₃** + **do copper centres** hote hain; yahin electrons **O₂ ko** milte hain → **H₂O.**",
          "**Oxygen = final hydrogen (electron) acceptor.** O₂ ka role **sirf terminal stage par** hai, par **bahut zaroori** — O₂ electrons ko chain ke end se hata kar poori chain ko chalne deta hai. O₂ na ho to chain bhar jaati hai, ruk jaati hai, aur NADH reoxidise nahi hota.",
          "**Electron path ek line me:** NADH → **I** → UQ ← **II** ← FADH₂; UQH₂ → **III** → cyt c → **IV** → O₂. **N-S-B-C = NADH DH, Succinate DH, bc₁, c oxidase.** In complexes se guzarte electrons ki energy **ATP synthase (complex V)** se couple hoti hai (agla step)."
        ],
        key: ['Inner membrane', 'I: NADH DH', 'II: succinate DH', 'III: cyt bc₁', 'IV: cyt c oxidase', 'V: ATP synthase', 'O₂ = final acceptor'],
        trick: 'I-II-III-IV = "NADH → Succinate → bc₁ → c oxidase" (N-S-B-C). Complex II = FADH₂ ka darwaza.',
        alert: 'NEET 2025: **Complex II = succinate dehydrogenase**. NEET 2024 Re: Complex I = NADH dehydrogenase, III = cyt bc₁, IV = cyt c oxidase. NEET 2018: ETS/oxidative phosphorylation **outer membrane me** = GALAT.'
      },
      {
        id: 's15', c: '34,197,94', emoji: '🔌', t: 'Step 15 · Oxidative phosphorylation aur chemiosmosis (ATP synthase)',
        fig: 'f5',
        body: [
          "Pichle step me electrons ne **complexes I, III, IV** se guzarte hue energy chhodi. **Ye energy protons (H⁺) ko matrix se intermembrane space me pump karne me lagti hai**, jisse inner membrane ke dono taraf **proton gradient (electrochemical gradient)** ban jaata hai. NCERT figure: **I = 4H⁺, III = 4H⁺, IV = 2H⁺** (matrix → IMS); **complex II H⁺ pump nahi karta.**",
          "Isi se **protons intermembrane space me jama** hote hain (match-the-following ka classic option).",
          "**ATP synthase (complex V)** ke do hisse: **F₁** — **headpiece, peripheral membrane protein complex, catalytic site** (ADP + Pi → ATP). **F₀** — **integral membrane protein complex, proton channel.** Yaad: **F₀ = Opening (membrane me channel), F₁ = Factory (ATP ki).**",
          "**Mechanism:** protons gradient ke saath **F₀ channel se wapas matrix me** behte hain. Ye flow **F₁ ke catalytic site se coupled** hai, isliye flow ki energy se ATP banta hai. **1 ATP ke liye 4 H⁺** F₀ se intermembrane space → matrix. Ye poora process **chemiosmosis** hai.",
          "**ATP count:** **1 NADH → 3 ATP; 1 FADH₂ → 2 ATP** (NCERT ke round numbers). **FADH₂ kam kyun?** Wo complex I bypass karke aata hai aur complex II proton pump nahi karta, isliye kam H⁺ pump hote hain, kam gradient, kam ATP. [Extra] Exact hisaab: NADH ≈ 10 H⁺ → 2.5 ATP; FADH₂ ≈ 6 H⁺ → 1.5 ATP; par NEET NCERT ke 3 aur 2 par chalta hai.",
          "**Naam \"oxidative phosphorylation\" kyun?** ATP banane ki energy **substrates ke oxidation me nikle electrons ki redox energy** se aa rahi hai (NEET 2016). Photosynthesis me wahi gradient **light energy** se banta hai (**photophosphorylation**); respiration me **\"photo-oxidative\" nahi.**",
          "**Chemiosmotic hypothesis (NEET 2023):** membrane-linked ATP synthesis ke liye chahiye — **membrane + proton pump + proton gradient + ATP synthase.** [Extra] Is hypothesis ke peeche **Peter Mitchell** hain. Gradient dissipate ho jaaye ya **O₂ na ho** to ETS ruk jaati hai, gradient nahi banta, ATP bhi nahi banta — animation me O₂ OFF karke dekho."
        ],
        key: ['H⁺ matrix → IMS pump', 'F₁ = catalytic, peripheral', 'F₀ = channel, integral', '4H⁺ = 1 ATP', 'NADH 3 ATP, FADH₂ 2 ATP'],
        trick: 'F₀ = "Zero"/"Opening" (channel, integral). F₁ = "First/Factory" (ATP ki factory, headpiece).',
        alert: 'NEET 2021: "NADH → 2 ATP, FADH₂ → 3 ATP" = ulta, GALAT. NEET 2024: proton channel **outer** membrane me = GALAT (inner). Respiration me gradient **redox energy** se, "photo-oxidative" nahi.'
      },
      {
        id: 's16', c: '244,63,94', emoji: '🧮', t: 'Step 16 · Respiratory balance sheet — 38 ATP ka hisaab (animation)',
        anim: 'a5',
        body: [
          "Ab tak ke saare counts ko jod kar **ek glucose ka total net ATP** nikalte hain. NCERT ki warning pehle: ye calculation **sirf ek theoretical exercise** hai, jo kuch **assumptions** par tika hai.",
          "**4 assumptions (Ex. 8 me puchhe jaate hain):** **(1)** pathway **sequential aur orderly** hai — glycolysis → TCA → ETS, ek ke baad ek. **(2)** glycolysis me bana **NADH mitochondria me transfer** hoke oxidative phosphorylation karta hai. **(3)** pathway ke **koi intermediate doosre compounds ke synthesis me use nahi** hote. **(4)** **sirf glucose** respire ho raha hai, koi alternative substrate beech me nahi aata.",
          "**Asli cell me ye chaaron valid nahi:** saare pathways **saath-saath** chalte hain; substrates beech me aate-jaate hain; ATP jab chahiye tab use hota hai; enzyme rates kai tarike se controlled hain. **Phir bhi** ye exercise living system ki **efficiency** samajhne ke liye useful hai.",
          "**Stage-wise hisaab:** **Glycolysis:** 2 ATP + (2 NADH × 3 = 6) = **8.** **Link reaction:** 2 NADH × 3 = **6.** **Krebs:** 2 ATP + (6 NADH × 3 = 18) + (2 FADH₂ × 2 = 4) = **24.** **Total = 8 + 6 + 24 = 38 ATP.**",
          "**Source ke hisaab se split:** **substrate-level = 4 ATP** aur **oxidative (ETS) = 34 ATP** (10 NADH × 3 = 30, 2 FADH₂ × 2 = 4). Fermentation ke sirf 2 ATP ke saamne aerobic respiration lagbhag **19 guna** zyada deta hai. Memory line: **2 + 6 + 6 + 2 + 18 + 4 = 38.**",
          "[Extra] Aadhunik textbooks **30–32 ATP** batate hain (NADH ≈ 2.5, FADH₂ ≈ 1.5 aur transport cost ke saath); par **NEET me NCERT ka 38** hi maanta hai. Neeche ki animation me balance sheet khud build karke dekho."
        ],
        key: ['38 ATP net (theoretical)', '4 assumptions', 'NADH 3, FADH₂ 2', 'Fermentation = 2 ATP'],
        trick: '38 = 2 (glycolysis) + 6 + 6 + 2 + 18 + 4. "Do-Chhe-Chhe-Do-Atthara-Chaar".',
        alert: 'NCERT Ex. 8: **assumptions** puchte hain — chaaron likho. 38 **net gain**; NADH aur FADH₂ ke ATP round numbers (3 aur 2).'
      },
      {
        id: 's17', c: '139,92,246', emoji: '⚖️', t: 'Step 17 · Fermentation vs Aerobic respiration (NCERT comparison)',
        body: [
          "Ab dono raaste saath-saath rakhte hain. NCERT teen points deta hai, aur teeno **direct statement-based questions** banate hain.",
          "**(1) Breakdown:** fermentation me glucose ka **partial** breakdown (products ethanol/lactic acid); aerobic me **complete** → **CO₂ + H₂O.** **(2) ATP:** fermentation me **net sirf 2 ATP**; aerobic me **bahut zyada (38).** **(3) NADH reoxidation:** fermentation me **dheere (slow)**; aerobic me **bahut tez (vigorous)**, ETS me.",
          "Teeno ek hi wajah se nikalte hain: fermentation me electrons ko **O₂ jaisa final acceptor nahi** milta, isliye NADH ko pyruvate/acetaldehyde par dump karna padta hai aur energy ka bada hissa products (ethanol/lactic acid) me hi bandha rehta hai. Aerobic me electrons **O₂ tak utarte hain**, isliye energy zyada nikalti hai.",
          "**Energy release:** fermentation me glucose ki energy ka **<7%**; aerobic me lagbhag poora (ATP + heat). **Jagah:** fermentation **cytoplasm**; aerobic **cytoplasm (glycolysis) + mitochondria.** **O₂:** fermentation me nahi; aerobic me **zaroori (final acceptor).**",
          "**Byproducts:** fermentation → **ethanol + CO₂** ya **lactic acid** (hazardous); aerobic → **CO₂ + H₂O.** Ek line me: **fermentation = chhota note (2 ATP), aerobic = bada note (38 ATP).** Tables tab ka \"Fermentation vs Aerobic respiration\" ek baar dobara dekh lo."
        ],
        key: ['Partial vs complete', '2 vs 38 ATP', 'NADH slow vs vigorous', '<7% energy'],
        trick: 'Fermentation = "chhota note" (2 ATP); Aerobic = "bada note" (38 ATP).',
        alert: 'NCERT ke teen bullets: partial/complete, 2/many ATP, NADH oxidation slow/vigorous — direct statement-based Q bante hain.'
      },
      {
        id: 's18', c: '56,189,248', emoji: '🧬', t: 'Step 18 · Amphibolic pathway — catabolic bhi, anabolic bhi (animation)',
        fig: 'f6',
        anim: 'a6',
        body: [
          "Ab tak humne sirf **glucose** ka raasta dekha. Par cell sirf glucose nahi jalata. **Glucose favoured respiratory substrate** hai: **saare carbohydrates pehle glucose me convert** hote hain, phir respire hote hain. Doosre substrates **pehle step se nahi, pathway ke beech ke kisi step se** enter karte hain (Fig 12.6).",
          "**Fats:** pehle **glycerol + fatty acids** me tootte hain. **Fatty acids → acetyl CoA** (phir Krebs me). **Glycerol → PGAL** (glycolysis ke beech me enter). Yaad: **A-G = Acetyl (fatty acid), Glycerol → PGAL.**",
          "**Proteins:** **proteases** se **amino acids**; **deamination** ke baad carbon skeleton, apne structure ke hisaab se, **pyruvate / acetyl CoA** ya **Krebs ke kisi intermediate** ke roop me enter karta hai.",
          "**Pattern:** carbs, fats, proteins **teeno ka common meeting point = acetyl CoA** (NEET 2016). Isliye link reaction ke baad ka raasta sab ke liye same hai.",
          "**Naya idea:** respiration ko pehle sirf **catabolic** (breakdown) maana jaata tha. Par wahi compounds jo substrate ke roop me pathway me aate hain, **synthesis ke liye pathway se nikale (withdraw) bhi jaate hain.** **Example:** fatty acid **breakdown** me acetyl CoA ban kar enter karta hai; fatty acid **synthesis** me **acetyl CoA pathway se nikal kar** fatty acid banata hai. **Protein** ke breakdown aur synthesis dono me bhi **respiratory intermediates** link hain.",
          "**Isliye** respiratory pathway **catabolic + anabolic dono** hai → **amphibolic pathway.** [Extra] Isi se Step 1 ka point close hota hai: \"carbon skeletons = biosynthesis precursors.\" Neeche ka map (animation) isi traffic ko dikhata hai."
        ],
        key: ['Glucose = favoured', 'Fatty acid → acetyl CoA', 'Glycerol → PGAL', 'Protein → deamination → pyruvate/acetyl CoA/Krebs', 'Amphibolic'],
        trick: 'Fat ke do bacche: fatty acid → "Acetyl" (A), glycerol → "PGAL" (G). A-G.',
        alert: 'NEET 2023 Manipur: fatty acids respiratory pathway se **acetyl CoA** ke through judte hain. NEET 2016: **fats, carbs, proteins teeno ka common = acetyl CoA**.'
      },
      {
        id: 's19', c: '245,158,11', emoji: '📏', t: 'Step 19 · Respiratory Quotient (RQ) (animation)',
        anim: 'a7',
        body: [
          "**RQ (respiratory quotient / ratio)** = **CO₂ evolved ka volume ÷ O₂ consumed ka volume.** Ye batata hai ki cell **kaun sa substrate** jala raha hai.",
          "**Alag-alag kyun?** Jis substrate me **oxygen pehle se kam** ho, use jalane ke liye **zyada external O₂** chahiye → **RQ chhota.** Jisme **O pehle se zyada** ho (jaise organic acids), use kam O₂ chahiye → **RQ bada.** Fat hydrogen-rich aur oxygen-poor hai, isliye uska RQ sabse chhota.",
          "**Carbohydrate (poora oxidised):** C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O → **RQ = 6/6 = 1.0.**",
          "**Fat (tripalmitin):** 2(C₅₁H₉₈O₆) + 145O₂ → 102CO₂ + 98H₂O + energy → **RQ = 102/145 = 0.7 (<1).** NEET 2026 me yahi equation de kar RQ range puchha gaya.",
          "**Protein:** RQ **lagbhag 0.9.** Order yaad rakho: **Fat (0.7) < Protein (0.9) < Carbohydrate (1.0).**",
          "**Asli organisms me substrates ek se zyada** hote hain, isliye RQ in ideal values ke beech ka (mixed) aata hai — **pure protein ya pure fat kabhi respiratory substrate nahi hota.**",
          "[Extra] **Organic acids** me O zyada → **RQ > 1** (malic acid 1.33, oxalic acid 4). **Anaerobic respiration** me O₂ consume nahi hoti → RQ **∞.** Animation me alag-alag substrates chuno aur RQ khud calculate karo."
        ],
        key: ['RQ = CO₂ / O₂', 'Carb 1.0', 'Fat 0.7', 'Protein 0.9', 'Organic acids >1 [Extra]'],
        trick: 'Fat sabse "bhukha" O₂ ka → RQ sabse chhota (0.7). Carb = 1, Protein beech me 0.9.',
        alert: 'NEET 2026 (3 May): tripalmitin ki equation de ke RQ pucha → **0.5 se 0.95 ke beech (0.7)**. "Fat ka RQ 1 se zyada" = GALAT.'
      },
      {
        id: 's20', c: '34,197,94', emoji: '🗺️', t: 'Step 20 · Master map — kaun sa process kahan, input-output kya',
        anim: 'a1',
        body: [
          "Ab poora chapter ek **journey** hai jo cell ke **bahar se andar** jaati hai. Har stage ke liye teen cheezein yaad rakho: **jagah, input, output.**",
          "**Stage 1 — Glycolysis (cytoplasm):** input glucose → output **2 pyruvate, net 2 ATP, 2 NADH**; **O₂ nahi chahiye.** O₂ na ho to **fermentation (cytoplasm)** me hi NADH reoxidise.",
          "**Stage 2 — Link reaction (matrix):** pyruvate → **acetyl CoA + CO₂ + NADH** (×2 per glucose).",
          "**Stage 3 — Krebs cycle (matrix):** acetyl CoA + OAA → **CO₂, NADH, FADH₂, GTP/ATP.** Sirf **succinate dehydrogenase** (complex II) **inner membrane** me baitha hai.",
          "**Stage 4 — ETS + oxidative phosphorylation (inner membrane / cristae):** input **NADH, FADH₂, O₂** → output **H₂O + bahut ATP.** **Proton accumulation: intermembrane space me.**",
          "**Match-the-following ka formula:** **Glycolysis = cytoplasm; Link + Krebs = matrix; ETS = inner membrane; H⁺ jama = intermembrane space; outer membrane me ETS nahi.** NEET 2024 aur 2026 dono me aaya.",
          "**Do phosphorylation saath yaad karo:** **substrate-level** (glycolysis 2 jagah + Krebs 1 jagah; O₂ nahi chahiye) vs **oxidative** (ETS; O₂ chahiye).",
          "Mitochondrion (3D, Step 10) ko dobara ghumake har process ki jagah verify karo, aur Flows tab ka \"Poora respiration — ek nazar me\" flowchart bhi ek baar chalao."
        ],
        key: ['Cytoplasm: glycolysis', 'Matrix: link + Krebs', 'Inner membrane: ETS', 'IMS: H⁺ jama'],
        trick: 'Bahar se andar: Cytoplasm (Glyco) → Outer membrane → IMS (H⁺) → Inner membrane (ETS) → Matrix (Krebs).',
        alert: 'Sabse zyada pucha jaane wala Q-type: **match the process with location** (NEET 2024, 2026 dono me aaya).'
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/fig12-1.jpg', t: 'Fig 12.1 · Steps of glycolysis', cap: 'Glucose (6C) → … → 2 × pyruvic acid (3C). ATP use: glucose→G6P, F6P→F1,6BP. NADH: PGAL→BPGA. ATP made: BPGA→PGA, PEP→pyruvate.', c: '56,189,248' },
      { id: 'f2', src: 'ncert/fig12-2.jpg', t: 'Fig 12.2 · Major pathways of anaerobic respiration', cap: 'Pyruvic acid → lactic acid (lactic fermentation) ya ethanol + CO₂ (alcoholic). NADH → NAD⁺ dono me.', c: '245,158,11' },
      { id: 'f3', src: 'ncert/fig12-3.jpg', t: 'Fig 12.3 · The citric acid cycle', cap: 'Acetyl CoA + OAA → citric acid … → OAA. NADH 3 jagah, FADH₂ 1 jagah, GTP 1, CO₂ 2 (isocitrate aur α-KG ke baad).', c: '139,92,246' },
      { id: 'f4', src: 'ncert/fig12-4.jpg', t: 'Fig 12.4 · Electron Transport System (ETS)', cap: 'Complex I (NADH DH) → UQ → III (cyt bc₁) → cyt c → IV (cyt c oxidase) → O₂; complex II (succinate DH); H⁺ pumping I = 4, III = 4, IV = 2; ATP synthase (V).', c: '244,63,94' },
      { id: 'f5', src: 'ncert/fig12-5.jpg', t: 'Fig 12.5 · ATP synthesis in mitochondria (F₀–F₁)', cap: 'F₀ = membrane channel; F₁ = headpiece (catalytic). 4H⁺ → 1 ATP.', c: '34,197,94' },
      { id: 'f6', src: 'ncert/fig12-6.jpg', t: 'Fig 12.6 · Interrelationship of metabolic pathways', cap: 'Fats, carbohydrates, proteins ka respiratory pathway me entry points: glycerol → PGAL; fatty acids → acetyl CoA; amino acids → pyruvic acid / acetyl CoA / Krebs.', c: '56,189,248' }
    ],

    anims: [
      { id: 'a1', t: '3D Mitochondrion (drag karke ghumao)', c: '34,197,94', hint: 'Mouse/ungli se **drag** karo; neeche buttons se outer/inner membrane, cristae, matrix, intermembrane space highlight karo.', html: MITO_HTML, cap: 'Process → jagah: **glycolysis = cytoplasm; link + Krebs = matrix; ETS + ATP synthase = inner membrane (cristae); H⁺ jama = intermembrane space.**' },
      { id: 'a2', t: 'Glycolysis stepper (10 reactions)', c: '56,189,248', hint: '**Next ▶** dabake har reaction dekho; ATP/NADH counters live badalte hain.', html: GLYCO_HTML, cap: 'Net: 2 ATP, 2 NADH, 2 pyruvate (gross ATP = 4, kharch = 2).' },
      { id: 'a3', t: 'Krebs cycle wheel', c: '139,92,246', hint: '**Next ▶** — token cycle me ghumta hai; CO₂ / NADH / FADH₂ / GTP ginte jao.', html: KREBS_HTML, cap: '1 turn = 3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂; ek glucose = 2 turns.' },
      { id: 'a4', t: 'ETS + chemiosmosis (live)', c: '244,63,94', hint: '**O₂ ON/OFF** aur **donor (NADH / FADH₂)** badal ke dekho: electrons I→III→IV chalte hain, H⁺ pump hote hain, ATP synthase ghoomta hai.', html: ETS_HTML, cap: 'NCERT: I = 4H⁺, III = 4H⁺, IV = 2H⁺ pump; 4H⁺ = 1 ATP. NADH ≈ 3 ATP, FADH₂ ≈ 2 ATP (round numbers).' },
      { id: 'a5', t: 'ATP balance sheet builder (38)', c: '245,158,11', hint: 'Checkboxes se contributions on/off karo; **Sirf fermentation** button se 2 ATP dekho.', html: BAL_HTML, cap: 'Aerobic 38 ATP (theoretical) vs fermentation 2 ATP.' },
      { id: 'a6', t: 'Amphibolic pathway map', c: '56,189,248', hint: 'Carb / Fat / Protein dabao: entry points highlight honge. **Anabolism** dabao: ulta withdraw dikhega.', html: AMPH_HTML, cap: 'Fats: fatty acid → acetyl CoA, glycerol → PGAL. Proteins: deamination → pyruvate/acetyl CoA/Krebs.' },
      { id: 'a7', t: 'RQ explorer', c: '34,197,94', hint: 'Substrate chuno: equation, O₂/CO₂ bars aur RQ dekho.', html: RQ_HTML, cap: 'RQ = CO₂ ÷ O₂: carb 1.0, fat 0.7, protein ≈ 0.9; organic acids > 1 [Extra]; anaerobic = ∞ [Extra].' }
    ],

    flows: [
      { id: 'w1', t: 'Poora respiration — ek nazar me', c: '245,158,11', nodes: [
        ['Glucose (6C)', 'Cytoplasm'],
        ['Glycolysis (10 reactions)', 'Net 2 ATP + 2 NADH; 2 pyruvate'],
        ['O₂ nahi?', 'Fermentation → lactic acid ya ethanol + CO₂ (net 2 ATP total)'],
        ['O₂ hai: pyruvate → mitochondrial matrix', 'Link reaction: acetyl CoA + CO₂ + NADH'],
        ['Krebs / TCA cycle (matrix)', 'CO₂, NADH, FADH₂, GTP/ATP'],
        ['ETS (inner membrane): NADH, FADH₂ → O₂', 'H⁺ pump → gradient (IMS)'],
        ['ATP synthase (F₀–F₁)', 'Oxidative phosphorylation; H₂O; net ≈ 38 ATP']
      ] },
      { id: 'w2', t: 'ETS me electron ka safar', c: '244,63,94', nodes: [
        ['NADH (matrix) → Complex I (NADH dehydrogenase)', 'FADH₂ → Complex II (succinate DH)'],
        ['Ubiquinone (UQ → UQH₂)', 'Inner membrane ke andar mobile carrier'],
        ['Complex III (cytochrome bc₁)', 'H⁺ pump'],
        ['Cytochrome c', 'Mobile carrier, inner membrane ki outer surface par'],
        ['Complex IV (cytochrome c oxidase: a, a₃, 2 Cu)', 'H⁺ pump'],
        ['O₂ (final acceptor) → H₂O', 'Role sirf terminal stage me, par vital']
      ] },
      { id: 'w3', t: 'Pyruvate ka decision', c: '139,92,246', nodes: [
        ['Pyruvic acid (3C)', 'Glycolysis ka key product'],
        ['O₂ nahi + yeast / plant tissue', 'Alcoholic fermentation: CO₂ + ethanol (PDC, ADH)'],
        ['O₂ nahi + muscle / kuch bacteria', 'Lactic acid fermentation (lactate dehydrogenase)'],
        ['O₂ hai + eukaryote', 'Mitochondria → link → Krebs → ETS']
      ] },
      { id: 'w4', t: 'Chemiosmosis — ATP kaise banta hai', c: '34,197,94', nodes: [
        ['Electrons complexes I, III, IV se guzarte hain', 'Redox energy release'],
        ['H⁺ matrix → intermembrane space pump', 'I: 4H⁺, III: 4H⁺, IV: 2H⁺'],
        ['Proton / electrochemical gradient banta hai', 'IMS acidic/positive'],
        ['H⁺ F₀ channel se matrix me wapas', 'ATP synthase ghoomta hai'],
        ['F₁: ADP + Pi → ATP', '4H⁺ = 1 ATP; NADH ≈ 3, FADH₂ ≈ 2']
      ] },
      { id: 'w5', t: 'Substrate decision — kahan se entry', c: '56,189,248', nodes: [
        ['Carbohydrate', 'Pehle glucose → G6P (glycolysis step 1)'],
        ['Fat', 'Glycerol → PGAL; Fatty acids → acetyl CoA'],
        ['Protein', 'Amino acids (deamination) → pyruvate / acetyl CoA / Krebs ke beech ke steps'],
        ['Anabolism', 'Wahi intermediates pathway se withdraw → fatty acids / amino acids ban-te hain']
      ] }
    ],
  };

  CH.tables = [
    { id: 't1', t: 'Respiration vs Combustion (NCERT Ex. 1a)', c: '244,63,94',
      head: ['Feature', 'Respiration', 'Combustion'],
      rows: [
        ['Jagah', 'Living cell (cytoplasm + mitochondria)', 'Non-living / bahar'],
        ['Steps', 'Kai chhote steps', 'Ek step (jhatke me)'],
        ['Control', 'Enzymes se controlled', 'Uncontrolled'],
        ['Energy', 'ATP me trap + thodi heat', 'Zyadatar **heat** (+ light)'],
        ['Temperature', 'Body temperature [Extra]', 'High temperature [Extra]'],
        ['Substrate', 'Glucose etc. (C–C bonds ka oxidation)', 'Glucose / fuel']
      ] },
    { id: 't2', t: 'Glycolysis ke 10 steps', c: '56,189,248',
      head: ['#', 'Reaction', 'Enzyme', 'ATP / NADH'],
      rows: [
        ['1', 'Glucose → G6P', 'Hexokinase', '−1 ATP (1st irreversible)'],
        ['2', 'G6P → F6P', 'Phosphohexose isomerase [Extra]', '—'],
        ['3', 'F6P → F1,6-bisphosphate', 'Phosphofructokinase [Extra]', '−1 ATP'],
        ['4', 'F1,6BP → DHAP + PGAL', 'Aldolase [Extra]', '—'],
        ['5', 'DHAP ⇌ PGAL', 'Triose phosphate isomerase [Extra]', '—'],
        ['6', 'PGAL → BPGA (1,3)', 'PGAL dehydrogenase [Extra]', '**+2 NADH**'],
        ['7', 'BPGA → PGA (3-phosphoglyceric acid)', 'Phosphoglycerate kinase [Extra]', '**+2 ATP**'],
        ['8', 'PGA → 2-PGA', 'Mutase [Extra]', '—'],
        ['9', '2-PGA → PEP', 'Enolase [Extra] (−H₂O)', '—'],
        ['10', 'PEP → pyruvic acid', 'Pyruvate kinase [Extra]', '**+2 ATP**']
      ],
      note: 'NCERT me enzymes me se sirf **hexokinase** (aur invertase) ka naam hai. Baaki enzyme names [Extra] hain par NEET me aa sakte hain.' },
    { id: 't3', t: 'Glycolysis energy balance (per glucose)', c: '245,158,11',
      head: ['Item', 'Count'],
      rows: [['ATP used', '2'], ['ATP made (gross)', '4'], ['**NET ATP**', '**2**'], ['NADH + H⁺', '2'], ['Pyruvic acid', '2'], ['Phosphorylation type', 'Substrate-level']] },
    { id: 't4', t: 'Alcoholic vs Lactic acid fermentation', c: '139,92,246',
      head: ['Feature', 'Alcoholic', 'Lactic acid'],
      rows: [
        ['Organism', 'Yeast', 'Kuch bacteria; animal muscle (O₂ kam)'],
        ['Product', 'Ethanol + CO₂', 'Lactic acid'],
        ['Enzymes', 'Pyruvic acid decarboxylase + alcohol dehydrogenase', 'Lactate dehydrogenase'],
        ['NADH + H⁺', '→ NAD⁺ (reducing agent)', '→ NAD⁺ (reducing agent)'],
        ['Energy', '< 7% glucose-energy', '< 7% glucose-energy'],
        ['Net ATP', '2', '2'],
        ['Limit', 'Yeast ~13% alcohol par mar jaate hain', '—']
      ] },
    { id: 't5', t: 'Fermentation vs Aerobic respiration', c: '34,197,94',
      head: ['Feature', 'Fermentation', 'Aerobic respiration'],
      rows: [
        ['O₂', 'Nahi chahiye', 'Zaroori (final acceptor)'],
        ['Breakdown', 'Partial', 'Complete → CO₂ + H₂O'],
        ['Net ATP / glucose', '**2**', '**38** (theoretical)'],
        ['NADH oxidation', 'Dheere', 'Bahut vigorous'],
        ['Jagah', 'Cytoplasm', 'Cytoplasm + mitochondria'],
        ['End products', 'Ethanol + CO₂ / lactic acid (hazardous)', 'CO₂ + H₂O']
      ] },
    { id: 't6', t: 'Stage-wise: jagah, input, output (per glucose)', c: '56,189,248',
      head: ['Stage', 'Jagah', 'ATP (direct)', 'NADH', 'FADH₂', 'CO₂'],
      rows: [
        ['Glycolysis', 'Cytoplasm', '2 (net)', '2', '0', '0'],
        ['Link reaction (×2)', 'Matrix', '0', '2', '0', '2'],
        ['Krebs cycle (×2 turns)', 'Matrix', '2 (GTP→ATP)', '6', '2', '4'],
        ['ETS + ATP synthase', 'Inner membrane', '34 (oxidative)', '—', '—', '—'],
        ['**Total**', '—', '**38**', '10', '2', '6']
      ],
      note: '34 = 10 NADH × 3 = 30 + 2 FADH₂ × 2 = 4. Direct (substrate-level) = 2 + 2 = 4; kul 38.' },
    { id: 't7', t: 'Krebs cycle — 8 steps', c: '139,92,246',
      head: ['#', 'Reaction', 'Enzyme', 'Output'],
      rows: [
        ['1', 'OAA + acetyl CoA → citric acid', 'Citrate synthase', 'CoA release'],
        ['2', 'Citrate → isocitrate', 'Aconitase [Extra]', '—'],
        ['3', 'Isocitrate → α-ketoglutaric acid', 'Isocitrate DH [Extra]', 'CO₂ + NADH'],
        ['4', 'α-KG → succinyl-CoA', 'α-KG DH [Extra]', 'CO₂ + NADH'],
        ['5', 'Succinyl-CoA → succinic acid', 'Succinyl-CoA synthetase [Extra]', 'GTP → ATP (substrate-level)'],
        ['6', 'Succinic acid → fumaric acid', 'Succinate DH (= complex II)', 'FADH₂'],
        ['7', 'Fumaric acid → malic acid', 'Fumarase [Extra]', '—'],
        ['8', 'Malic acid → OAA', 'Malate DH [Extra]', 'NADH']
      ],
      note: 'NCERT figure me fumaric acid alag se nahi dikhaya (succinic → malic). Total per turn: 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂.' },
    { id: 't8', t: 'ETS ke complexes (NCERT)', c: '244,63,94',
      head: ['Complex', 'Naam', 'Kaam / khaas'],
      rows: [
        ['I', 'NADH dehydrogenase', 'NADH oxidise → UQ; H⁺ pump (4)'],
        ['II', 'Succinate dehydrogenase', 'FADH₂ → UQ; H⁺ pump nahi'],
        ['III', 'Cytochrome bc₁', 'UQH₂ → cyt c; H⁺ pump (4)'],
        ['IV', 'Cytochrome c oxidase', 'cyt a + a₃ + 2 Cu; e⁻ → O₂ → H₂O; H⁺ pump (2)'],
        ['V', 'ATP synthase (F₀ + F₁)', 'ATP synthesis; 4H⁺ = 1 ATP'],
        ['UQ', 'Ubiquinone', 'Inner membrane ke andar mobile carrier'],
        ['Cyt c', 'Cytochrome c', 'Chhota protein; inner membrane ki outer surface; complex III ↔ IV']
      ] },
    { id: 't9', t: 'ATP balance sheet (NCERT assumption)', c: '245,158,11',
      head: ['Source', 'Calculation', 'ATP'],
      rows: [
        ['Glycolysis (substrate-level)', '4 − 2', '2'],
        ['Glycolysis NADH', '2 × 3', '6'],
        ['Link reaction NADH', '2 × 3', '6'],
        ['Krebs GTP→ATP', '2 turns × 1', '2'],
        ['Krebs NADH', '6 × 3', '18'],
        ['Krebs FADH₂', '2 × 2', '4'],
        ['**Total**', '', '**38**']
      ] },
    { id: 't10', t: 'Substrate entry points', c: '56,189,248',
      head: ['Substrate', 'Pehle', 'Entry'],
      rows: [
        ['Carbohydrate', 'Glucose', 'Glycolysis step 1 (G6P)'],
        ['Fat — glycerol', 'Glycerol', 'PGAL (glycolysis ke beech)'],
        ['Fat — fatty acids', 'β-oxidation → acetyl CoA [Extra]', 'Acetyl CoA (Krebs)'],
        ['Protein', 'Proteases → amino acids → deamination', 'Pyruvate / acetyl CoA / Krebs intermediate']
      ] },
    { id: 't11', t: 'RQ values', c: '139,92,246',
      head: ['Substrate', 'Equation', 'RQ'],
      rows: [
        ['Carbohydrate', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', '1.0'],
        ['Fat (tripalmitin)', '2(C₅₁H₉₈O₆) + 145O₂ → 102CO₂ + 98H₂O', '0.7'],
        ['Protein', '—', '≈ 0.9'],
        ['Organic acid (malic) [Extra]', 'C₄H₆O₅ + 3O₂ → 4CO₂ + 3H₂O', '1.33'],
        ['Anaerobic [Extra]', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', '∞']
      ] },
    { id: 't12', t: 'Mitochondria ke hisse aur kaam', c: '34,197,94',
      head: ['Hissa', 'Process'],
      rows: [
        ['Outer membrane', 'Continuous boundary; ETS yahan nahi'],
        ['Intermembrane space', 'H⁺ jama (proton gradient)'],
        ['Inner membrane / cristae', 'ETS + ATP synthase (F₀–F₁); succinate dehydrogenase'],
        ['Matrix', 'Link reaction + Krebs cycle (+ DNA, 70S ribosomes)'],
        ['Cytoplasm (bahar)', 'Glycolysis, fermentation']
      ] },
    { id: 't13', t: 'Substrate-level vs Oxidative phosphorylation', c: '245,158,11',
      head: ['Feature', 'Substrate-level', 'Oxidative'],
      rows: [
        ['Mechanism', 'Phosphate seedha substrate se ADP ko', 'ETS ki redox energy → proton gradient → ATP synthase'],
        ['O₂', 'Zaroori nahi', 'Chahiye (final acceptor)'],
        ['Jagah', 'Cytoplasm (2 jagah) + matrix (1 jagah)', 'Inner mitochondrial membrane'],
        ['ATP', '4 per glucose (2 net glycolysis + 2 Krebs)', '34 per glucose']
      ] },
    { id: 't14', t: 'Scientists / naam', c: '56,189,248',
      head: ['Naam', 'Kya'],
      rows: [
        ['Embden, Meyerhof, Parnas', 'Glycolysis scheme → EMP pathway'],
        ['Hans Krebs', 'Krebs / TCA cycle elucidate kiya'],
        ['Peter Mitchell [Extra]', 'Chemiosmotic hypothesis'],
        ['Louis Pasteur [Extra]', 'Fermentation (yeast)']
      ] }
  ];

  CH.traps = [
    { t: 'Respiration vs breathing', trap: 'Respiration = saans lena', right: 'Respiration = **cell ke andar** food ke oxidation se energy (ATP) nikalna; breathing/gas exchange alag. Plants me stomata + lenticels.', c: '245,158,11' },
    { t: 'Poora respiration mitochondria me', trap: 'Saara cellular respiration mitochondria me hota hai', right: '**Glycolysis cytoplasm me** (aur sab organisms me). Mitochondria me link + Krebs + ETS (NEET 2024 Re statement B galat).', c: '244,63,94' },
    { t: 'Glycolysis kinme', trap: 'Glycolysis sirf aerobic organisms me', right: '**Sab living organisms** me; anaerobic organisms me respiration ka **sirf yahi** process.', c: '56,189,248' },
    { t: 'Glycolysis ke ATP', trap: 'Glycolysis me 4 ATP net milte hain', right: '**Gross 4, kharch 2, NET 2** (NEET 2022 Ph-1). Kharch: glucose→G6P aur F6P→F1,6BP.', c: '34,197,94' },
    { t: 'NADH glycolysis me', trap: 'Glycolysis me NADH kai steps me banta hai', right: '**Sirf PGAL → BPGA** step me (×2 = 2 NADH).', c: '139,92,246' },
    { t: 'First irreversible', trap: 'Pehli irreversible reaction phosphofructokinase se', right: 'Glucose → G6P, **hexokinase** (NEET 2019).', c: '236,72,153' },
    { t: 'BPGA → PGA', trap: 'Isme ATP kharch hota hai', right: '**Energy-yielding**, ATP **banta** hai (NEET 2024).', c: '245,158,11' },
    { t: 'Pyruvic acid ginti', trap: '206 glucose = 206 pyruvate', right: 'Ek glucose = **2 pyruvate** → 206 glucose = **412** (NEET 2026 Re).', c: '244,63,94' },
    { t: 'Fermentation ka energy', trap: 'Fermentation me glucose ki poori energy nikalti hai', right: '**7% se kam**; net **2 ATP**; NADH slowly oxidise; products hazardous.', c: '56,189,248' },
    { t: 'Yeast ka alcohol', trap: 'Yeast kitna bhi alcohol bana sakta hai', right: 'Lagbhag **13%** par yeast khud poison se mar jaate hain; isse zyada alcohol **distillation** se.', c: '34,197,94' },
    { t: 'NAD⁺ ka role', trap: 'NAD⁺ final electron acceptor / enzyme hai', right: 'NAD⁺ = **electron carrier** (NEET 2018). Glycolysis tab tak chalti hai jab tak **NAD⁺** milta rahe. Final acceptor = O₂.', c: '139,92,246' },
    { t: 'Krebs ki shuruaat', trap: 'Cycle acetyl CoA + **pyruvic acid** se shuru', right: 'Cycle **acetyl CoA + OAA → citric acid** se shuru (NEET 2017 galat statement).', c: '236,72,153' },
    { t: 'Decarboxylation count', trap: 'Per TCA turn decarboxylation 1 / 3 baar', right: '**2 baar** (isocitrate → α-KG, α-KG → succinyl-CoA). Isocitrate par akele **1** (NEET 2022 Ph-2, 2023 Manipur).', c: '244,63,94' },
    { t: 'Substrate-level phosphorylation in TCA', trap: 'Kai jagah / zero', right: 'Ek turn me **1** (succinyl-CoA → succinate, GTP). NEET 2020.', c: '245,158,11' },
    { t: 'Succinyl-CoA → succinate', trap: 'Isme substrate oxidise hota hai', right: 'Isme **oxidation nahi** — GTP banta hai (NEET 2024). Oxidation wale: isocitrate→α-KG, succinate→fumarate, malate→OAA.', c: '56,189,248' },
    { t: 'Per turn products', trap: '2 NADH aur 3 FADH₂', right: 'Per turn **3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂.**', c: '34,197,94' },
    { t: 'Krebs enzymes kahan', trap: 'Sab Krebs enzymes matrix me', right: 'Matrix me, par **succinate dehydrogenase (complex II) inner membrane** me.', c: '139,92,246' },
    { t: 'ATP per NADH/FADH₂', trap: 'NADH → 2 ATP, FADH₂ → 3 ATP', right: '**NADH → 3 ATP, FADH₂ → 2 ATP** (NEET 2021 me ulta galat statement tha).', c: '236,72,153' },
    { t: 'ETS ki location', trap: 'ETS/oxidative phosphorylation outer mitochondrial membrane me', right: '**Inner membrane (cristae)** me (NEET 2018, 2024).', c: '244,63,94' },
    { t: 'Proton accumulation', trap: 'H⁺ matrix me jama hote hain', right: '**Intermembrane space** me (NEET 2024, 2026 match).', c: '245,158,11' },
    { t: 'Complex II', trap: 'Complex II = cytochrome bc₁ / cyt c oxidase', right: '**Complex II = succinate dehydrogenase** (NEET 2025). I = NADH DH, III = bc₁, IV = cyt c oxidase (NEET 2024 Re).', c: '56,189,248' },
    { t: 'O₂ ka role', trap: 'O₂ pura respiration chalata hai / glycolysis me use', right: 'O₂ ka role **sirf terminal stage** (final hydrogen/electron acceptor), par chain chalane ke liye **zaroori**.', c: '34,197,94' },
    { t: 'Respiration vs photophosphorylation', trap: 'Respiration me proton gradient photo-oxidative energy se', right: 'Respiration me **redox energy**; photosynthesis me **light energy** (NEET 2024 galat statement).', c: '139,92,246' },
    { t: 'ATP synthase parts', trap: 'F₁ integral channel; F₀ headpiece', right: '**F₁** = peripheral headpiece, **catalytic site**; **F₀** = integral, **proton channel**; 4H⁺ per ATP.', c: '236,72,153' },
    { t: 'Oxidative phosphorylation definition', trap: 'Phosphate group ka substrate se ADP ko transfer', right: 'Oxidative phosphorylation = **substrates ke oxidation me nikle electrons ki energy se ATP banana** (NEET 2016). Substrate-level = seedha phosphate transfer.', c: '244,63,94' },
    { t: '38 ATP', trap: '38 ATP hamesha milta hai', right: '**Theoretical** (4 assumptions); real cell me nahi. [Extra] aadhunik value 30–32.', c: '245,158,11' },
    { t: 'Amphibolic', trap: 'Respiration sirf catabolic', right: 'Respiratory pathway **catabolic + anabolic** → **amphibolic**.', c: '56,189,248' },
    { t: 'Common substrate-point', trap: 'Fats, carbs, proteins ka common = pyruvic acid / G6P', right: 'Teeno ka common = **acetyl CoA** (NEET 2016 Ph-2).', c: '34,197,94' },
    { t: 'Fat ka entry', trap: 'Glycerol aur fatty acids dono acetyl CoA se', right: '**Fatty acid → acetyl CoA**; **glycerol → PGAL** (glycolysis ke beech).', c: '139,92,246' },
    { t: 'RQ values', trap: 'Fat ka RQ 1 / protein ka 0.7', right: 'Carb **1.0**, fat **0.7**, protein **≈ 0.9** (NEET 2026: tripalmitin = 0.5–0.95 ke beech).', c: '236,72,153' },
    { t: 'Plants me respiratory organ', trap: 'Plants me specialised respiratory organs', right: 'Koi nahi; **stomata + lenticels** (NCERT 12.1).', c: '244,63,94' },
    { t: 'Fermentation sirf animals me', trap: 'Sirf yeast me hota hai', right: 'Kai prokaryotes, unicellular eukaryotes, **germinating seeds**, aur animal muscle (lactic).', c: '245,158,11' }
  ];

  function O(s) { return s.split('|'); }
  CH.pyq = {
    source: 'Source: NEET 2026 (Re-exam + 3 May cancelled paper) aur NEET 2025 online check kiye (EduRev, VocoStudy, ExamSIDE); 2016–2024 EduRev se. Jahan List-II image online nahi mili (2023 match) wahan solution se reconstruct kiya [..] likha hai.',
    marked: [],
    list: [
      { id: 'p1', y: 'NEET 2026 Re-exam', q: 'How many molecules of pyruvic acid are produced at the end of glycolysis from 206 molecules of glucose?', o: O('206|309|103|412'), a: 3, why: '1 glucose → 2 pyruvic acid; 206 × 2 = **412**.', tag: 'Glycolysis' },
      { id: 'p2', y: 'NEET 2026 (3 May, cancelled)', q: '2(C₅₁H₉₈O₆) + 145O₂ → 102CO₂ + 98H₂O + energy. The RQ of this biomolecule is:', o: O('Between 0.5 and 0.95|Less than 0.5|1.0|Between 1.25 and 2'), a: 0, why: 'Tripalmitin (fat): 102/145 = **0.7**.', tag: 'RQ' },
      { id: 'p3', y: 'NEET 2026 (3 May, cancelled)', q: 'Match: A Glycolysis, B ETS, C Accumulation of protons, D Krebs cycle with I Inner mitochondrial membrane, II Mitochondrial matrix, III Cytoplasm, IV Intermembrane space.', o: O('A-IV B-II C-I D-III|A-II B-III C-IV D-I|A-III B-I C-IV D-II|A-I B-IV C-III D-II'), a: 2, why: 'Glycolysis–cytoplasm; ETS–inner membrane; H⁺ jama–intermembrane space; Krebs–matrix.', tag: 'Location' },
      { id: 'p4', y: 'NEET 2025', q: 'Complex II of the mitochondrial electron transport chain is also known as:', o: O('Cytochrome bc₁|Succinate dehydrogenase|Cytochrome c oxidase|NADH dehydrogenase'), a: 1, why: 'Complex II = **succinate dehydrogenase** (FADH₂ entry; proton pump nahi karta).', tag: 'ETS' },
      { id: 'p5', y: 'NEET 2024 Re-exam', q: 'Match ETS complexes: A Complex I, B Complex II, C Complex III, D Complex IV with I NADH dehydrogenase, II Cytochrome bc₁, III Cytochrome c oxidase, IV Succinate dehydrogenase.', o: O('A-IV B-I C-III D-II|A-I B-IV C-II D-III|A-III B-I C-IV D-II|A-I B-II C-IV D-III'), a: 1, why: 'I–NADH DH; II–succinate DH; III–bc₁; IV–cyt c oxidase.', tag: 'ETS' },
      { id: 'p6', y: 'NEET 2024 Re-exam', q: 'Correct about cellular respiration: A. C–C bonds of complex organic molecules are broken by oxidation. B. The entire respiration takes place in mitochondria. C. Fermentation in germinating seeds is anaerobic. D. Fate of pyruvate depends on the organism. E. Water is formed when O₂ accepts electrons.', o: O('A, C, D and E only|A, B and E only|A, B, C and E only|B, C, D and E only'), a: 0, why: 'B galat — glycolysis cytoplasm me.', tag: 'General' },
      { id: 'p7', y: 'NEET 2024', q: 'Which step of TCA cycle does NOT involve oxidation of the substrate?', o: O('Malic acid → Oxaloacetic acid|Succinic acid → Malic acid|Succinyl-CoA → Succinic acid|Isocitrate → α-Ketoglutaric acid'), a: 2, why: 'Succinyl-CoA → succinic acid me **GTP** banta hai (substrate-level phosphorylation), oxidation nahi.', tag: 'TCA' },
      { id: 'p8', y: 'NEET 2024', q: 'Match: A Citric acid cycle, B Glycolysis, C ETS, D Proton gradient with I Cytoplasm, II Mitochondrial matrix, III Intermembrane space, IV Inner mitochondrial membrane.', o: O('A-II B-I C-IV D-III|A-III B-IV C-I D-II|A-IV B-III C-II D-I|A-I B-II C-III D-IV'), a: 0, why: 'Krebs–matrix; glycolysis–cytoplasm; ETS–inner membrane; gradient–IMS.', tag: 'Location' },
      { id: 'p9', y: 'NEET 2024', q: 'The conversion of 1,3-bisphosphoglyceric acid (BPGA) to 3-phosphoglyceric acid (PGA) is:', o: O('An energy-yielding process|An energy-utilising process|A phosphorylation using ATP|An isomerisation'), a: 0, why: 'BPGA → PGA: ATP **banta** hai (energy-yielding).', tag: 'Glycolysis' },
      { id: 'p10', y: 'NEET 2024', q: 'Statements: A. Energy of oxidation-reduction is used for proton gradient. B. O₂ is the final hydrogen acceptor. C. Photo-oxidative energy is used for the proton gradient in respiration. D. Role of O₂ is limited to the terminal stage. E. Protons cross the OUTER membrane through the F₀ channel.', o: O('A, B, C and E only|A, B and D only|B, C, D and E only|A, C and D only'), a: 1, why: 'C galat (redox energy, photo-oxidative nahi); E galat (inner membrane).', tag: 'ETS' },
      { id: 'p11', y: 'NEET 2023', q: 'Chemiosmosis requires:', o: O('Membrane, proton pump, proton gradient, NADP synthase|Proton pump, electron gradient, ATP synthase|Proton pump, electron gradient, NADP synthase|Membrane, proton pump, proton gradient, ATP synthase'), a: 3, why: 'Membrane + proton pump + **proton gradient** + **ATP synthase**.', tag: 'ETS' },
      { id: 'p12', y: 'NEET 2023', q: 'Match: A Oxidative decarboxylation of pyruvate, B Glycolysis, C Oxidative phosphorylation, D TCA cycle with I Citrate synthase, II Pyruvate dehydrogenase, III Electron transport system, IV EMP pathway. [List-II solution se reconstruct]', o: O('A-III B-IV C-II D-I|A-II B-IV C-I D-III|A-III B-I C-II D-IV|A-II B-IV C-III D-I'), a: 3, why: 'Link reaction–pyruvate dehydrogenase; glycolysis–EMP; ox. phosphorylation–ETS; TCA–citrate synthase.', tag: 'Match' },
      { id: 'p13', y: 'NEET 2023', q: 'Assertion A: ATP is used at two steps in glycolysis. Reason R: First ATP utilisation is in glucose → glucose-6-phosphate; second is in fructose-6-phosphate → fructose-1,6-bisphosphate. [options standard A-R format]', o: O('Both A and R true, R is the correct explanation of A|Both A and R true, but R is not the correct explanation of A|A true, R false|A false, R true'), a: 0, why: 'NCERT 12.2: ATP kharch **dono** steps par.', tag: 'Glycolysis' },
      { id: 'p14', y: 'NEET 2023 Manipur', q: 'Fatty acids enter the respiratory pathway through:', o: O('Acetyl CoA|α-Ketoglutaric acid|Dihydroxyacetone phosphate|Pyruvic acid'), a: 0, why: 'Fatty acid → **acetyl CoA**; glycerol → PGAL/DHAP.', tag: 'Substrates' },
      { id: 'p15', y: 'NEET 2023 Manipur', q: 'How many times does decarboxylation occur during each TCA cycle?', o: O('Thrice|Many|Once|Twice'), a: 3, why: 'Isocitrate → α-KG aur α-KG → succinyl-CoA — **2**.', tag: 'TCA' },
      { id: 'p16', y: 'NEET 2022 Ph-1', q: 'Energy released from glucose during lactic acid fermentation is:', o: O('More than 18%|About 10%|Less than 7%|About 15%'), a: 2, why: 'NCERT: fermentation me **7% se kam**.', tag: 'Fermentation' },
      { id: 'p17', y: 'NEET 2022 Ph-1', q: 'Net gain of ATP in the breakdown of one glucose to two pyruvic acid molecules:', o: O('Six|Two|Eight|Four'), a: 1, why: '4 bane − 2 kharch = **2**.', tag: 'Glycolysis' },
      { id: 'p18', y: 'NEET 2022 Ph-2', q: 'Number of times decarboxylation of isocitrate occurs in a single TCA cycle:', o: O('Four|One|Two|Three'), a: 1, why: 'Isocitrate → α-KG: **ek** decarboxylation (ek CO₂).', tag: 'TCA' },
      { id: 'p19', y: 'NEET 2021', q: 'Incorrect statement:', o: O('Oxidation-reduction reactions produce proton gradient in respiration|The role of oxygen is limited to the terminal stage|In ETC, one NADH gives 2 ATP and one FADH₂ gives 3 ATP|ATP is synthesised through complex V'), a: 2, why: 'Sahi: **NADH 3 ATP, FADH₂ 2 ATP**.', tag: 'ETS' },
      { id: 'p20', y: 'NEET 2020', q: 'Number of substrate-level phosphorylations in one turn of the citric acid cycle:', o: O('Two|Three|Zero|One'), a: 3, why: 'Sirf **ek** (succinyl-CoA → succinate, GTP).', tag: 'TCA' },
      { id: 'p21', y: 'NEET 2019', q: 'The first irreversible reaction of glycolysis (glucose → G6P) is catalysed by:', o: O('Phosphofructokinase|Aldolase|Hexokinase|Enolase'), a: 2, why: 'Hexokinase.', tag: 'Glycolysis' },
      { id: 'p22', y: 'NEET 2018', q: 'Role of NAD⁺ in cellular respiration:', o: O('It functions as an enzyme|It functions as an electron carrier|It is a nucleotide source for ATP synthesis|It functions as the final electron acceptor for anaerobic respiration'), a: 1, why: 'NAD⁺/NADH = **electron (hydrogen) carrier**.', tag: 'Cofactors' },
      { id: 'p23', y: 'NEET 2018', q: 'Incorrect statement:', o: O('TCA cycle enzymes are in the mitochondrial matrix|Glycolysis occurs in the cytosol|Glycolysis operates as long as it is supplied with NAD⁺|Oxidative phosphorylation takes place in the outer mitochondrial membrane'), a: 3, why: 'Oxidative phosphorylation **inner membrane** me.', tag: 'Location' },
      { id: 'p24', y: 'NEET 2017', q: 'Wrong statement about Krebs cycle:', o: O('One molecule of FAD⁺ is reduced to FADH₂|During conversion of succinyl-CoA to succinic acid a molecule of GTP is synthesised|The cycle starts with condensation of acetyl group (acetyl CoA) with pyruvic acid|Three molecules of NAD⁺ are reduced to NADH + H⁺'), a: 2, why: 'Acetyl CoA **OAA** ke saath condense hota hai, pyruvic acid ke saath nahi.', tag: 'TCA' },
      { id: 'p25', y: 'NEET 2016 Ph-2', q: 'Which is common to the respiration-mediated breakdown of fats, carbohydrates and proteins?', o: O('Glucose-6-phosphate|Fructose 1,6-bisphosphate|Pyruvic acid|Acetyl CoA'), a: 3, why: 'Teeno acetyl CoA tak pahunchte hain.', tag: 'Substrates' },
      { id: 'p26', y: 'NEET 2016', q: 'Oxidative phosphorylation is:', o: O('Transfer of phosphate group from substrate to ADP|Oxidation of phosphate group in ATP|Addition of phosphate to ATP|Formation of ATP by energy released from electrons removed during substrate oxidation'), a: 3, why: 'ETS me electrons ki energy se ATP.', tag: 'ETS' }
    ],
    analysis: [
      { tag: 'ETS (complexes, ATP synthase, chemiosmosis, ATP per NADH/FADH₂)', n: 6, c: '244,63,94', note: 'NEET 2016, 2021, 2023, 2024 (x2), 2025 — har kuch saal me ETS ka Q pakka.' },
      { tag: 'Glycolysis (steps, ATP/NADH, enzymes, pyruvate count)', n: 5, c: '56,189,248', note: 'Hexokinase (2019), net ATP (2022), BPGA→PGA (2024), A-R two ATP steps (2023), 206 glucose → 412 (2026).' },
      { tag: 'TCA / Krebs cycle', n: 5, c: '139,92,246', note: 'Decarboxylation count (2022, 2023), substrate-level phosphorylation (2020), start with OAA (2017), oxidation step (2024).' },
      { tag: 'Process ↔ location match', n: 3, c: '34,197,94', note: '2018 (outer membrane), 2024, 2026 (3 May) — matrix / inner membrane / IMS / cytoplasm.' },
      { tag: 'Substrates + amphibolic (acetyl CoA, fatty acids)', n: 2, c: '245,158,11', note: '2016 Ph-2 (common = acetyl CoA), 2023 Manipur (fatty acid).' },
      { tag: 'RQ', n: 1, c: '236,72,153', note: 'NEET 2026 (cancelled) — tripalmitin equation ke saath.' },
      { tag: 'Fermentation + cofactors + general + match', n: 4, c: '56,189,248', note: '2022 (<7%), 2018 (NAD⁺), 2024 Re (statements), 2023 (match).' }
    ],
    patterns: [
      '**2026 me 3 Qs** (glycolysis count, RQ tripalmitin, process-location match); **2025 me 1** (Complex II); 2024 me **6** (main + Re-exam) — ETS/Krebs/location pe focus.',
      '**Sabse repeat hone wale areas:** ETS complexes aur ATP numbers (NADH 3, FADH₂ 2), TCA ke decarboxylation/substrate-level phosphorylation, glycolysis ke ATP/NADH steps, location match.',
      '**NCERT ki exact lines** se Q: "two steps ATP use", "Complex IV a, a₃ + 2 Cu", "4H⁺ per ATP", "<7% energy", "13% yeast".',
      '**Numerical type:** glucose → pyruvate count (412), net ATP, RQ (tripalmitin) — calculation practice karo.',
      '**Mere guess (NEET 2027):** complex names match, total CO₂/NADH/FADH₂ per glucose, A-R on amphibolic/RQ, "kaun sa step oxidation nahi" jaisa TCA Q, fermentation vs aerobic statements.'
    ],
    note: 'Count 26 Qs ka hai (online sources me jitne mile). Official NTA count nahi; 2026 ke 3 Qs me se 1 Re-exam, 2 cancelled (3 May) paper ke.'
  };

  CH.rapid = {
    numbers: [
      ['Glycolysis', '10 steps; cytoplasm; sab organisms'], ['ATP used / made / net', '2 / 4 / 2'], ['Glycolysis NADH', '2 (PGAL → BPGA)'], ['Pyruvate', '2 per glucose (206 → 412)'],
      ['Fermentation energy', '< 7% of glucose energy'], ['Yeast alcohol limit', '≈ 13%'], ['Link reaction', '2 NADH + 2 CO₂ per glucose'],
      ['TCA per turn', '3 NADH, 1 FADH₂, 1 GTP, 2 CO₂'], ['TCA per glucose', '2 turns → 6 NADH, 2 FADH₂, 2 ATP, 4 CO₂'], ['8 NADH + 2 FADH₂ + 2 ATP', 'Link + TCA (NCERT)'],
      ['NADH / FADH₂ ATP', '3 / 2'], ['H⁺ pump', 'I = 4, III = 4, IV = 2'], ['4H⁺', '= 1 ATP (F₀ → matrix)'], ['Net ATP (aerobic)', '38 (theoretical)'],
      ['RQ', 'Carb 1.0, Fat 0.7, Protein ≈ 0.9'], ['Total CO₂ per glucose', '6 (2 link + 4 Krebs)']
    ],
    formulas: [
      'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy',
      'Pyruvic acid + CoA + NAD⁺ → (Mg²⁺, PDH) → Acetyl CoA + CO₂ + NADH + H⁺',
      'Pyruvic acid + 4NAD⁺ + FAD⁺ + 2H₂O + ADP + Pi → 3CO₂ + 4NADH + 4H⁺ + FADH₂ + ATP',
      'RQ = Volume of CO₂ evolved ÷ Volume of O₂ consumed',
      '2(C₅₁H₉₈O₆) + 145O₂ → 102CO₂ + 98H₂O (RQ = 0.7)',
      'Net ATP = 2 + 6 + 6 + 2 + 18 + 4 = 38'
    ],
    mnemonics: [
      '**Glycolysis 2-4-2:** 2 kharch, 4 bane, 2 net (+ 2 NADH, 2 pyruvate).',
      '**TCA per turn "3-1-1-2":** 3 NADH, 1 FADH₂, 1 ATP/GTP, 2 CO₂.',
      '**Location "C-M-I-I":** Cytoplasm = glycolysis; Matrix = Krebs; Inner membrane = ETS; Intermembrane space = H⁺.',
      '**ETS complexes "N-S-B-C":** I NADH DH, II Succinate DH, III bc₁, IV Cyt c oxidase (V ATP synthase).',
      '**ATP count "2-6-6-2-18-4":** glycolysis 2, +6 NADH; link 6; Krebs 2, 18, 4 → 38.',
      '**RQ "1-0.9-0.7":** Carb, Protein, Fat.'
    ],
    oneliners: [
      'Respiration = C–C bonds ka oxidation; energy ATP me trap; ATP = energy currency.',
      'Plants me respiratory organs nahi; stomata + lenticels; har part apna gas-exchange khud karta hai.',
      'Glycolysis (EMP): cytoplasm, sab organisms, glucose → 2 pyruvic acid; 10 reactions.',
      'Sucrose → invertase → glucose + fructose; hexokinase se G6P.',
      'ATP kharch: glucose→G6P, F6P→F1,6BP. NADH: PGAL→BPGA. ATP bane: BPGA→PGA, PEP→pyruvate.',
      'Pyruvate fate: lactic fermentation / alcoholic fermentation / aerobic (Krebs).',
      'Alcoholic: pyruvic acid decarboxylase + alcohol dehydrogenase → CO₂ + ethanol. Lactic: lactate dehydrogenase.',
      'Fermentation: <7% energy, net 2 ATP, hazardous products; yeast ~13% alcohol limit.',
      'Aerobic: pyruvate → mitochondria; Krebs in matrix; ETS on inner membrane.',
      'Link reaction: pyruvate dehydrogenase; NAD⁺ + CoA + Mg²⁺; 2 NADH + 2 CO₂ per glucose.',
      'TCA: acetyl CoA + OAA → citric acid (citrate synthase); 2 decarboxylations; GTP (substrate-level); 3 NADH + 1 FADH₂.',
      'ETS: I NADH DH → UQ → III bc₁ → cyt c → IV cyt c oxidase (a, a₃, 2 Cu) → O₂; II = succinate DH.',
      'Cyt c: small protein on outer surface of inner membrane; mobile carrier III ↔ IV.',
      'ATP synthase (V): F₁ peripheral catalytic, F₀ integral channel; 4H⁺ per ATP.',
      'Oxidative phosphorylation: redox energy → proton gradient → ATP; O₂ final acceptor (terminal role).',
      'NADH → 3 ATP, FADH₂ → 2 ATP; net 38 ATP (4 assumptions).',
      'Amphibolic: fatty acid → acetyl CoA; glycerol → PGAL; amino acids → pyruvate/acetyl CoA/Krebs; synthesis ke liye intermediates withdraw.',
      'RQ: carb 1, fat 0.7 (tripalmitin 102/145), protein ≈ 0.9; pure fat/protein kabhi substrate nahi.'
    ]
  };

  function Q(id, q, o, a, why, tag) { return { id: id, q: q, o: o, a: a, why: why, tag: tag }; }
  CH.quiz = [
    Q('q1', 'Cellular respiration me sabse common respiratory substrate:', ['Protein', 'Fat', 'Carbohydrate (glucose)', 'Organic acid'], 2, 'Glucose favoured substrate.', 'Basics'),
    Q('q2', 'Plants me gas exchange kin ke through hota hai?', ['Lungs', 'Stomata aur lenticels', 'Gills', 'Sirf roots'], 1, 'NCERT 12.1.', 'Basics'),
    Q('q3', 'Plants bina respiratory organ ke chal jaate hain kyunki:', ['Har part apni gas exchange khud karta hai', 'Plants respire hi nahi karte', 'Sirf leaf respire karta hai', 'Gas poore plant me transport hoti hai'], 0, 'Har part apni zaroorat khud poori karta hai; kam demand; chhota distance.', 'Basics'),
    Q('q4', 'Woody stem me living cells kahan hote hain?', ['Poore interior me', 'Bark ke andar patli layers me', 'Sirf pith me', 'Sirf cambium ke bahar'], 1, 'Interior dead cells = support.', 'Basics'),
    Q('q5', 'Glycolysis ko aur kya kehte hain?', ['Krebs cycle', 'EMP pathway', 'Calvin cycle', 'TCA cycle'], 1, 'Embden–Meyerhof–Parnas.', 'Glycolysis'),
    Q('q6', 'Glycolysis kahan hoti hai?', ['Mitochondrial matrix', 'Cytoplasm', 'Inner membrane', 'Chloroplast stroma'], 1, 'Cytoplasm.', 'Glycolysis'),
    Q('q7', 'Sucrose ko glucose + fructose me kaun todta hai?', ['Hexokinase', 'Invertase', 'Amylase', 'Aldolase'], 1, 'Invertase.', 'Glycolysis'),
    Q('q8', 'Glycolysis me ATP kharch hote hain:', ['1 step me', '2 steps me', '3 steps me', 'Kahin nahi'], 1, 'Glucose→G6P aur F6P→F1,6BP.', 'Glycolysis'),
    Q('q9', 'Glycolysis me NADH + H⁺ kis step me banta hai?', ['Glucose → G6P', 'PGAL → BPGA', 'PEP → pyruvate', 'BPGA → PGA'], 1, 'PGAL oxidise hota hai.', 'Glycolysis'),
    Q('q10', 'Ek glucose se glycolysis me net ATP:', ['4', '2', '8', '38'], 1, '4 − 2 = 2.', 'Glycolysis'),
    Q('q11', '50 glucose molecules se glycolysis me kitne pyruvic acid?', ['50', '75', '100', '200'], 2, 'Ek glucose = 2 pyruvate.', 'Glycolysis'),
    Q('q12', 'Glycolysis me ATP banane wale steps:', ['BPGA → PGA aur PEP → pyruvate', 'Glucose → G6P aur F6P → F1,6BP', 'DHAP → PGAL', 'F1,6BP → DHAP + PGAL'], 0, 'Dono energy-yielding.', 'Glycolysis'),
    Q('q13', 'Substrate-level phosphorylation ka matlab:', ['Seedha substrate se phosphate ADP ko', 'ETS ke gradient se ATP', 'Light se ATP', 'NADH se ATP seedha'], 0, 'Oxidative nahi.', 'Glycolysis'),
    Q('q14', 'Pyruvate ke fate me shamil NAHI:', ['Lactic fermentation', 'Alcoholic fermentation', 'Aerobic respiration', 'Calvin cycle'], 3, 'Calvin cycle photosynthesis ka hai.', 'Fermentation'),
    Q('q15', 'Alcoholic fermentation ke enzymes:', ['Pyruvic acid decarboxylase + alcohol dehydrogenase', 'Lactate dehydrogenase', 'Hexokinase + aldolase', 'Citrate synthase'], 0, 'NCERT 12.3.', 'Fermentation'),
    Q('q16', 'Muscle me kasrat ke time pyruvate → lactic acid kis enzyme se?', ['Alcohol dehydrogenase', 'Lactate dehydrogenase', 'Pyruvate dehydrogenase', 'Succinate dehydrogenase'], 1, 'Lactate dehydrogenase.', 'Fermentation'),
    Q('q17', 'Fermentation me glucose ki kitni energy release hoti hai?', ['100%', '50%', '7% se kam', '38%'], 2, 'Less than seven per cent.', 'Fermentation'),
    Q('q18', 'Yeast kis alcohol concentration par mar jaate hain?', ['≈ 3%', '≈ 13%', '≈ 40%', '≈ 70%'], 1, 'About 13 per cent.', 'Fermentation'),
    Q('q19', 'Fermentation me net ATP per glucose:', ['2', '4', '8', '36'], 0, '2.', 'Fermentation'),
    Q('q20', 'Aerobic respiration ka pehla bada event kahan hota hai?', ['Matrix', 'Inner membrane', 'Cytoplasm', 'Outer membrane'], 0, 'Pyruvate ka complete oxidation matrix me.', 'Aerobic'),
    Q('q21', 'ETS kahan located hai?', ['Matrix', 'Cytoplasm', 'Inner mitochondrial membrane', 'Outer mitochondrial membrane'], 2, 'Inner membrane.', 'Aerobic'),
    Q('q22', 'Link reaction me NAHI chahiye:', ['NAD⁺', 'Coenzyme A', 'Mg²⁺', 'FAD'], 3, 'FAD Krebs me use hota hai (succinate → fumarate).', 'Aerobic'),
    Q('q23', 'Link reaction ka product:', ['Acetyl CoA + CO₂ + NADH', 'Citric acid', 'Lactic acid', 'ATP + FADH₂'], 0, 'Oxidative decarboxylation.', 'Aerobic'),
    Q('q24', 'Krebs cycle kis se shuru hota hai?', ['Pyruvic acid + CoA', 'Acetyl CoA + OAA', 'Citrate + CO₂', 'Succinate + FAD'], 1, 'Acetyl CoA + oxaloacetic acid → citric acid.', 'TCA'),
    Q('q25', 'TCA cycle ka pehla enzyme:', ['Citrate synthase', 'Aconitase', 'Hexokinase', 'ATP synthase'], 0, 'Citrate synthase.', 'TCA'),
    Q('q26', 'Ek TCA turn me decarboxylation:', ['1', '2', '3', '4'], 1, 'Isocitrate → α-KG, α-KG → succinyl-CoA.', 'TCA'),
    Q('q27', 'Ek TCA turn me NADH kitne bante hain?', ['1', '2', '3', '4'], 2, 'Teen.', 'TCA'),
    Q('q28', 'Krebs cycle me FADH₂ kis step me?', ['Succinic acid → fumaric acid', 'Malic acid → OAA', 'Citrate → isocitrate', 'α-KG → succinyl-CoA'], 0, 'Succinate dehydrogenase.', 'TCA'),
    Q('q29', 'GTP kis step me banta hai?', ['Succinyl-CoA → succinic acid', 'Isocitrate → α-KG', 'Malate → OAA', 'Citrate → isocitrate'], 0, 'Substrate-level phosphorylation.', 'TCA'),
    Q('q30', 'Ek glucose ke liye TCA cycle kitni baar chalegi?', ['1', '2', '3', '6'], 1, '2 acetyl CoA = 2 turns.', 'TCA'),
    Q('q31', 'Ek glucose se TCA cycle me total CO₂ (link ke bina):', ['2', '4', '6', '8'], 1, '2 per turn × 2.', 'TCA'),
    Q('q32', 'Complex I kya hai?', ['NADH dehydrogenase', 'Succinate dehydrogenase', 'Cytochrome bc₁', 'Cytochrome c oxidase'], 0, 'NCERT 12.4.2.', 'ETS'),
    Q('q33', 'Complex II = ', ['Cytochrome bc₁', 'Succinate dehydrogenase', 'ATP synthase', 'NADH dehydrogenase'], 1, 'FADH₂ entry.', 'ETS'),
    Q('q34', 'Complex IV me hota hai:', ['Cyt a, a₃ + 2 Cu', 'Cyt b + Fe-S', 'FMN', 'Sirf FAD'], 0, 'Cytochrome c oxidase.', 'ETS'),
    Q('q35', 'Cytochrome c kahan attached hai?', ['Matrix me free', 'Inner membrane ki outer surface se', 'Outer membrane ke andar', 'Cytoplasm me'], 1, 'Mobile carrier III ↔ IV.', 'ETS'),
    Q('q36', 'ETS me final electron acceptor:', ['NAD⁺', 'FAD', 'O₂', 'CO₂'], 2, 'O₂ → H₂O.', 'ETS'),
    Q('q37', '1 NADH se kitne ATP (NCERT)?', ['1', '2', '3', '4'], 2, '3 ATP.', 'ETS'),
    Q('q38', '1 FADH₂ se kitne ATP (NCERT)?', ['1', '2', '3', '4'], 1, '2 ATP.', 'ETS'),
    Q('q39', 'ATP synthase ka catalytic hissa:', ['F₁', 'F₀', 'Complex I', 'Cytochrome c'], 0, 'F₁ headpiece.', 'ETS'),
    Q('q40', 'F₀ kya hai?', ['Integral protein complex — proton channel', 'Peripheral catalytic headpiece', 'Electron carrier', 'Enzyme of TCA'], 0, 'F₀ channel.', 'ETS'),
    Q('q41', 'Ek ATP ke liye F₀ se kitne H⁺?', ['2', '3', '4', '6'], 2, 'NCERT: 4H⁺.', 'ETS'),
    Q('q42', 'Proton gradient kahan banta hai (accumulation)?', ['Matrix', 'Intermembrane space', 'Cytoplasm', 'Outer membrane'], 1, 'Matrix → IMS pump.', 'ETS'),
    Q('q43', 'Oxidative phosphorylation me proton gradient kis energy se?', ['Light energy', 'Oxidation-reduction energy', 'Heat', 'Chemical energy of ATP'], 1, 'Photophosphorylation = light.', 'ETS'),
    Q('q44', 'Aerobic respiration me net ATP (NCERT):', ['2', '8', '36', '38'], 3, '38 (theoretical).', 'Balance'),
    Q('q45', '38 ATP ke assumptions me NAHI:', ['Pathway sequential', 'Glycolysis NADH mitochondria me jaata hai', 'Intermediates doosre compounds banate hain', 'Sirf glucose respire hota hai'], 2, 'Assumption: intermediates synthesis me use NAHI hote.', 'Balance'),
    Q('q46', 'Fermentation vs aerobic: NADH oxidation:', ['Fermentation me tez', 'Aerobic me bahut vigorous', 'Dono barabar', 'Fermentation me nahi hota'], 1, 'NCERT bullet.', 'Balance'),
    Q('q47', 'Fatty acid respiratory pathway me enter karta hai:', ['Acetyl CoA ke roop me', 'PGAL ke roop me', 'Glucose ke roop me', 'OAA ke roop me'], 0, 'Fatty acid → acetyl CoA.', 'Amphibolic'),
    Q('q48', 'Glycerol kis ke roop me enter?', ['PGAL', 'Pyruvate', 'Acetyl CoA', 'Citrate'], 0, 'Glycerol → PGAL.', 'Amphibolic'),
    Q('q49', 'Teeno (fat, carb, protein) ka common compound:', ['Acetyl CoA', 'Glucose-6-phosphate', 'Fructose 1,6-bisphosphate', 'PEP'], 0, 'NEET 2016.', 'Amphibolic'),
    Q('q50', 'Respiratory pathway ko amphibolic kyun kehte hain?', ['Catabolic + anabolic dono', 'Sirf catabolic', 'Sirf anabolic', 'O₂ pe nirbhar'], 0, 'Breakdown + synthesis.', 'Amphibolic'),
    Q('q51', 'Proteins respiration me enter karne se pehle:', ['Deamination', 'Decarboxylation', 'Phosphorylation', 'Hydrolysis hi nahi'], 0, 'Amino acids deaminate hote hain.', 'Amphibolic'),
    Q('q52', 'RQ ka formula:', ['CO₂ / O₂', 'O₂ / CO₂', 'ATP / O₂', 'CO₂ × O₂'], 0, 'Volume ka ratio.', 'RQ'),
    Q('q53', 'Carbohydrate ka RQ:', ['0.7', '0.9', '1.0', '1.5'], 2, 'Equal CO₂ aur O₂.', 'RQ'),
    Q('q54', 'Fat (tripalmitin) ka RQ:', ['0.7', '1.0', '1.33', '4'], 0, '102/145.', 'RQ'),
    Q('q55', 'Protein ka RQ lagbhag:', ['0.5', '0.9', '1.5', '2.0'], 1, 'About 0.9.', 'RQ'),
    Q('q56', 'RQ jo 1 se zyada ho sakta hai:', ['Organic acids ke respiration me [Extra]', 'Fat me', 'Protein me', 'Kabhi nahi'], 0, 'Organic acids me O zyada.', 'RQ')
  ];

  CH.ncertQs = [
    { q: '1. Differentiate: (a) Respiration and combustion (b) Glycolysis and Krebs cycle (c) Aerobic respiration and fermentation', a: '**(a)** Respiration: cell me, kai enzyme-controlled steps, energy ATP me trap; combustion: ek step, zyadatar heat. **(b)** Glycolysis: cytoplasm, glucose → 2 pyruvate, net 2 ATP + 2 NADH, O₂ nahi chahiye; Krebs: matrix, acetyl CoA → CO₂, NADH, FADH₂, GTP, O₂ ke saath. **(c)** Fermentation: partial, net 2 ATP, NADH slow oxidise, <7% energy; aerobic: complete → CO₂ + H₂O, 38 ATP, vigorous.' },
    { q: '2. Respiratory substrates kya hain? Sabse common?', a: 'Jo compounds respiration me **oxidise** hote hain. Aam: **carbohydrates (glucose)**; kuch haalaton me **proteins, fats, organic acids**.' },
    { q: '3. Glycolysis ka schematic representation do.', a: 'Glucose (6C) →(ATP)→ G6P → F6P →(ATP)→ F1,6-bisphosphate → DHAP + PGAL → 2 × BPGA (NAD⁺ → NADH) → 2 × PGA (ATP) → 2-PGA → 2 × PEP (−H₂O) → **2 × pyruvic acid** (ATP). **Fig 12.1** (Diagrams tab) / animation dekho.' },
    { q: '4. Aerobic respiration ke main steps aur jagah?', a: '**Pyruvate transport + link reaction (oxidative decarboxylation)**, **Krebs cycle** (matrix), **ETS + oxidative phosphorylation** (inner membrane). Jagah: **mitochondria** (eukaryotes). Glycolysis pehle cytoplasm me.' },
    { q: '5. Krebs cycle ka overall schematic.', a: 'Acetyl CoA (2C) + OAA (4C) → citric acid (6C) → isocitric → α-KG (5C, CO₂ + NADH) → succinyl-CoA (4C, CO₂ + NADH) → succinic acid (GTP) → (FADH₂) → malic acid → OAA (NADH). **Fig 12.3**.' },
    { q: '6. ETS explain karo.', a: 'Inner membrane me carriers ki chain: NADH → **complex I** → UQ ← complex II (FADH₂) → **complex III** → cyt c → **complex IV** → O₂ → H₂O. Electrons ki energy se **H⁺ matrix → IMS**; gradient → ATP synthase (**complex V**) → ATP. NADH 3, FADH₂ 2 ATP.' },
    { q: '7. Distinguish: (a) Aerobic vs anaerobic respiration (b) Glycolysis vs fermentation (c) Glycolysis vs citric acid cycle', a: '**(a)** aerobic: O₂ ke saath, complete, zyada ATP, mitochondria; anaerobic: bina O₂, incomplete, 2 ATP. **(b)** Glycolysis: glucose → pyruvate (2 ATP, 2 NADH); fermentation: pyruvate → ethanol/lactic acid, NADH → NAD⁺. **(c)** Glycolysis: cytoplasm, 10 steps, aerobic/anaerobic dono; TCA: matrix, cyclic, aerobic.' },
    { q: '8. ATP net gain calculation ke assumptions?', a: '(1) Sequential orderly pathway (glycolysis → TCA → ETS); (2) glycolysis ka NADH mitochondria me oxidative phosphorylation; (3) koi intermediate doosre compound ke synthesis me use nahi; (4) sirf glucose respire hota hai.' },
    { q: '9. "Respiratory pathway is an amphibolic pathway" — discuss.', a: 'Fatty acids → acetyl CoA, glycerol → PGAL, amino acids → pyruvate/acetyl CoA/Krebs (breakdown). Synthesis ke time wahi intermediates **withdraw** (acetyl CoA → fatty acids, intermediates → amino acids). Isliye **catabolic + anabolic = amphibolic**.' },
    { q: '10. RQ define karo. Fats ke liye value?', a: '**RQ = CO₂ evolved ÷ O₂ consumed.** Fats ke liye **< 1** — tripalmitin: 102/145 = **0.7**.' },
    { q: '11. Oxidative phosphorylation kya hai?', a: 'Respiration me **NADH/FADH₂ ke oxidation (electrons ka O₂ tak transfer) se nikli energy** se ATP synthase ke dwara **ATP banna** — oxidation-reduction energy se proton gradient.' },
    { q: '12. Respiration me energy ke step-wise release ka significance?', a: 'Energy **enzymes ke control me chhote-chhote steps** me nikalti hai → **zyadatar ATP me trap** (heat me waste nahi), cell ko damage nahi, steps ke intermediates doosre synthesis me kaam aate hain.' }
  ];

  CH.link = {
    intro: 'Is tab me 4 cheezein: (1) **Respiration baaki chapters se kahan judta hai**, (2) **NCERT ki chhupi hui lines** jo statement-wale Qs me aati hain, (3) **Think-questions** (NCERT ke apne sawal bhi), (4) **wow facts**. [Extra] = NCERT text ke bahar.',
    chapters: [
      { emoji: '🌿', t: 'Photosynthesis in Higher Plants (Ch 11) — mirror image', c: '34,197,94', pts: [
        '**Photosynthesis:** CO₂ + H₂O + light → glucose + O₂ (chloroplast). **Respiration:** glucose + O₂ → CO₂ + H₂O + ATP (cytoplasm + mitochondria) — **reactions ulti**, par **dono ATP/NADH/ETS** use karte hain.',
        '**Photophosphorylation vs oxidative phosphorylation:** dono me **proton gradient + ATP synthase (F₀–F₁)**; farak: gradient **light energy** (thylakoid lumen) vs **redox energy** (intermembrane space). NCERT ye line khud likhta hai.',
        '**Chemiosmotic hypothesis** pichle chapter me padhi — NEET 2023 ne seedha pucha.',
        '**NADPH (photosynthesis, reductant) vs NADH (respiration)** — alag coenzymes; **glucose/sucrose** photosynthesis ka product aur respiration ka substrate.',
        '**Sab food photosynthesis se** — NCERT ki shuruaati line ye chapter ko Ch 11 se jodti hai.'
      ] },
      { emoji: '🔬', t: 'Cell: The Unit of Life (Ch 8) — mitochondria', c: '56,189,248', pts: [
        '**Mitochondria structure:** double membrane, cristae, matrix, intermembrane space — Ch 8 ka 3D model yahan kaam aata hai.',
        '**Matrix: circular DNA + 70S ribosomes**; ETS/ATP synthase **inner membrane** (cristae se surface area ↑).',
        '**Prokaryotes me mitochondria nahi** → respiration enzymes **plasma membrane / mesosome** (mesosome = respiration me madad, Ch 8).',
        '**Cytoplasm = glycolysis ki jagah** (cell ka "main arena").'
      ] },
      { emoji: '🧬', t: 'Biomolecules (Ch 9) — enzymes, coenzymes, macromolecules', c: '139,92,246', pts: [
        '**Substrates:** carbohydrates (glucose, sucrose, starch), **fats (glycerol + fatty acids)**, **proteins (amino acids)** — Ch 9 ke structures.',
        '**Enzymes:** hexokinase, invertase, pyruvate dehydrogenase, citrate synthase, ATP synthase... **cofactors/coenzymes:** NAD⁺, FAD, CoA, Mg²⁺.',
        '**ATP = energy currency** (high-energy phosphate bonds); **GTP→ATP**.',
        '[Extra] Coenzymes ki vitamin link: **NAD ← niacin, FAD ← riboflavin, CoA ← pantothenic acid**.'
      ] },
      { emoji: '🔄', t: 'Cell Cycle and Cell Division (Ch 10)', c: '245,158,11', pts: [
        'Cell division, growth aur DNA replication sab **ATP** maangte hain — respiration energy supplier.',
        'Mitochondria **fission** se divide hote hain; cell cycle ke interphase me organelle duplication.',
        'Kuch cells (G₀) bhi metabolically active rehkar respire karte hain.'
      ] },
      { emoji: '🌱', t: 'Plant Growth & Development, Transport, Mineral nutrition', c: '236,72,153', pts: [
        '**Active uptake** (mineral absorption, pumps) me **ATP** chahiye; waterlogged roots me O₂ kam → anaerobic respiration → ATP shortage [Extra].',
        '**Germinating seeds** me fermentation (NCERT summary) aur reserve food (starch/fat) ka respiration se breakdown; **seeds me fats ho to RQ < 1** [Extra].',
        '**Photosynthate translocation:** non-green parts tak food pahunchana (NCERT Step 1 ki baat).',
        '**Lenticels / stomata** gas exchange — Ch 6 anatomy se link.'
      ] },
      { emoji: '🫁', t: 'Animals: Breathing, Body Fluids, Locomotion, Digestion', c: '56,189,248', pts: [
        '**Muscle me lactic acid fermentation** (NCERT 12.3) → thakaan; **breathing ka actual maqsad cells tak O₂ pahunchana** taaki ETS chale.',
        '**Digestion ke end products (glucose, fatty acids + glycerol, amino acids)** hi respiratory substrates bante hain.',
        '**RBC me mitochondria nahi → anaerobic glycolysis** se ATP [Extra].',
        '**Cyanide** (cytochrome c oxidase block) — cell O₂ hote hue bhi mar jaata hai [Extra].'
      ] },
      { emoji: '🧫', t: 'Microbes in Human Welfare & Biotechnology (Class 12)', c: '34,197,94', pts: [
        '**Yeast fermentation:** bread (CO₂ se phoolta), beer/wine (ethanol); **Lactobacillus** curd/dahi (lactic acid) — NCERT 12.3 ka practical roop.',
        '**Bioreactors / fermenters** — industrial fermentation.',
        '**Biogas:** methanogens anaerobic respiration karte hain [Extra].',
        '**Decomposers (saprophytes)** — NCERT intro line: fungi dead matter par.'
      ] }
    ],

    hidden: [
      { t: 'Sab food ka source = photosynthesis', nc: '"Ultimately all the food that is respired for life processes comes from photosynthesis."', why: 'Intro lines se A-R/statement Q bante hain: herbivore/carnivore/saprophyte sab indirectly photosynthesis par.' },
      { t: 'Non-green cells ko bhi food chahiye', nc: '"Only cells containing chloroplasts, most often in superficial layers, carry out photosynthesis... all other non-green cells need food for oxidation. Hence food has to be translocated."', why: 'Respiration/translocation link. Statement: "poore plant me photosynthesis" = galat.' },
      { t: 'Respiration kahan hota hai', nc: '"Photosynthesis... within chloroplasts, whereas breakdown of complex molecules takes place in the cytoplasm and in the mitochondria (also only in eukaryotes)."', why: '"Mitochondria sirf eukaryotes me" — prokaryotes me cytoplasm/mesosome.' },
      { t: 'Definition ka exact word', nc: '"Breaking of C–C bonds of complex compounds through oxidation within the cells, leading to release of considerable amount of energy is called respiration."', why: 'NEET 2024 ne yahi A statement diya.' },
      { t: 'Energy seedha use nahi', nc: '"The energy released by oxidation in respiration is not (or rather cannot be) used directly but is used to synthesise ATP, which is broken down whenever (and wherever) energy needs to be utilised."', why: '"ATP = energy currency" wali statement Qs.' },
      { t: 'Carbon skeleton ka dusra role', nc: '"The carbon skeleton produced during respiration is used as precursors for biosynthesis of other molecules in the cell."', why: 'Amphibolic pathway ki neev yahin se.' },
      { t: 'Plants ke 3 reasons', nc: 'Each plant part takes care of its own gas exchange; plants do not present great demands; distance gases must diffuse is not great.', why: 'Assertion–reason me teeno reasons alag-alag puchhe ja sakte hain.' },
      { t: 'Photosynthesising cell me O₂ ki problem nahi', nc: '"When cells photosynthesise, availability of O₂ is not a problem in these cells since O₂ is released within the cell."', why: 'Chhoti si line, par statement me aa sakti hai.' },
      { t: 'Interior cells dead', nc: '"In stems, the living cells are organised in thin layers inside and beneath the bark... cells in the interior are dead and provide only mechanical support."', why: 'Woody stem ke respiration se related Q.' },
      { t: 'Pehle cells anaerobic', nc: '"There are sufficient reasons to believe that the first cells on this planet lived in an atmosphere that lacked oxygen."', why: 'Evolution link; "glycolysis sabse purana pathway".' },
      { t: 'Facultative vs obligate', nc: '"Some of these organisms are facultative anaerobes, while in others the requirement for anaerobic condition is obligate."', why: 'Definition Q.' },
      { t: 'Glycolysis = EMP, sab organisms me', nc: '"Gustav Embden, Otto Meyerhof, J. Parnas... EMP pathway. In anaerobic organisms it is the only process in respiration. Glycolysis occurs in the cytoplasm and is present in all living organisms."', why: 'Naam + jagah + universality teeno ek line me.' },
      { t: 'Sucrose → glucose + fructose', nc: '"Sucrose is converted into glucose and fructose by invertase... phosphorylated to glucose-6-phosphate by hexokinase... Subsequent steps are same."', why: 'Fructose bhi glycolysis me enter hota hai (G6P → F6P ke baad same).' },
      { t: 'NADH ka mechanism', nc: '"Two redox-equivalents are removed (in the form of two hydrogen atoms) from PGAL and transferred to a molecule of NAD⁺. PGAL is oxidised and with inorganic phosphate converted into BPGA."', why: 'Inorganic phosphate (Pi) wali baat — substrate-level phosphorylation ka pehla step.' },
      { t: 'NCERT khud calculate karwata hai', nc: '"Can you calculate how many ATP molecules are directly synthesised in this pathway from one glucose molecule?" aur "What is the net ATP in fermentation?"', why: 'Answers: glycolysis 4 gross / 2 net; fermentation net 2.' },
      { t: 'Pyruvate fate — organism par', nc: '"This depends on the cellular need... three major ways... Fermentation takes place under anaerobic conditions in many prokaryotes and unicellular eukaryotes."', why: 'Statement: "fate of pyruvate organism par depend karta hai" (NEET 2024 Re) = sahi.' },
      { t: 'NADH reoxidation dono me', nc: '"The reducing agent is NADH + H⁺ which is reoxidised to NAD⁺ in both the processes (lactic and alcohol fermentation)."', why: 'NAD⁺ regeneration = fermentation ka real maqsad [Extra].' },
      { t: 'Energy < 7%', nc: '"In both lactic acid and alcohol fermentation not much energy is released; less than seven per cent of the energy in glucose is released and not all of it is trapped as high energy bonds of ATP."', why: 'NEET 2022 ka direct source.' },
      { t: 'Yeast 13%', nc: '"Yeasts poison themselves to death when the concentration of alcohol reaches about 13 per cent."', why: 'Distillation ka sawal NCERT ne khud chhoda.' },
      { t: 'Aerobic respiration — 2 crucial events', nc: '"(1) complete oxidation of pyruvate by the stepwise removal of all hydrogen atoms, leaving three molecules of CO₂; (2) passing on of the electrons... to molecular O₂ with simultaneous synthesis of ATP." Pehla matrix me, dusra inner membrane par.', why: 'Location-match ka source.' },
      { t: 'Pyruvate ke 3 CO₂', nc: '"Leaving three molecules of CO₂" (1 link + 2 Krebs, ek pyruvate ke liye).', why: 'Ek pyruvate = 3 CO₂; ek glucose = 6 CO₂.' },
      { t: 'Link reaction ke cofactors', nc: '"Pyruvic dehydrogenase requires NAD⁺ and Coenzyme A" (equation me Mg²⁺).', why: 'NEET 2020 ka Mg²⁺ Q.' },
      { t: 'GTP → ATP', nc: '"During succinyl-CoA to succinic acid a molecule of GTP is synthesised. This is a substrate level phosphorylation. In a coupled reaction GTP is converted to GDP with simultaneous synthesis of ATP from ADP."', why: '"Kaun sa step ATP/GTP banata hai" Q.' },
      { t: 'TCA ki jaroorat: OAA + NAD⁺/FAD⁺', nc: '"The continued oxidation of acetyl CoA via TCA requires continued replenishment of oxaloacetic acid... and regeneration of NAD⁺ and FAD⁺."', why: 'Cycle "cycle" kyun — OAA wapas.' },
      { t: 'NCERT khud kehta: O₂ abhi aaya hi nahi', nc: '"Neither O₂ has come into the picture nor the promised large number of ATP has yet been synthesised."', why: 'Ye line ETS ko chapter ka main hero banati hai.' },
      { t: 'ETS ke carriers ki jagah', nc: '"Ubiquinone located within the inner membrane... cytochrome c is a small protein attached to the outer surface of the inner membrane and acts as a mobile carrier... complex IV contains cytochromes a and a₃ and two copper centres."', why: 'Statement-based Qs me carriers ki location galat likh di jaati hai.' },
      { t: 'ATP number donor par', nc: '"The number of ATP molecules synthesised depends on the nature of the electron donor. NADH → 3, FADH₂ → 2."', why: 'NEET 2021 ka galat statement.' },
      { t: 'O₂ ka role', nc: '"Although aerobic respiration takes place only in presence of oxygen, the role of oxygen is limited to the terminal stage. Yet, the presence of oxygen is vital, since it drives the whole process by removing hydrogen from the system. Oxygen acts as the final hydrogen acceptor."', why: 'NEET 2021/2024 statements ki jad.' },
      { t: 'Oxidative vs photo', nc: '"Unlike photophosphorylation where it is the light energy that is utilised for the production of proton gradient, in respiration it is the energy of oxidation-reduction utilised for the same process."', why: 'NEET 2024 C statement.' },
      { t: 'F₁ / F₀ ki details', nc: '"F₁ headpiece is a peripheral membrane protein complex... site for synthesis of ATP. F₀ is an integral membrane protein complex that forms the channel... For each ATP produced, 4H⁺ pass through F₀ from intermembrane space to the matrix."', why: 'Peripheral/integral aur 4H⁺ — dono Qs.' },
      { t: 'Balance sheet sirf theoretical', nc: '"In reality this can remain only a theoretical exercise... all pathways work simultaneously... Yet it is useful to appreciate the beauty and efficiency of the living system."', why: 'A-R: "38 ATP theoretical, kyunki..."' },
      { t: 'Fatty acid + glycerol entry', nc: '"Fatty acids would first be degraded to acetyl CoA... Glycerol would enter after being converted to PGAL. Proteins degraded by proteases and amino acids (after deamination) enter at some stage within the Krebs cycle or as pyruvate or acetyl CoA."', why: 'NEET 2016, 2023 Manipur.' },
      { t: 'Amphibolic ka reasoning', nc: '"Respiratory pathway comes into the picture both during breakdown and synthesis of fatty acids... Similarly during breakdown and synthesis of protein too, respiratory intermediates form the link."', why: 'Reason me "catabolic + anabolic" likhna.' },
      { t: 'RQ — "pure" substrates nahi', nc: '"In living organisms, respiratory substrates are often more than one; pure proteins or fats are never used as respiratory substrates."', why: 'NEET 2026 RQ Q solve karne ke liye calculation hi chahiye, par theory me ye line.' },
      { t: 'Summary ki lines', nc: 'Summary: "Fermentation takes place under anaerobic conditions in many prokaryotes, unicellular eukaryotes **and in germinating seeds**."', why: 'NEET 2024 Re ka option C seedha isse.' }
    ],

    think: [
      { q: 'NCERT puchta hai: kin situations/organisms me O₂ available nahi hoti?', a: 'Gehri mitti, waterlogged zameen, mud, animals ki aant (parasites, gut bacteria), yeast ke vats, gehra paani; obligate anaerobes jaise **Clostridium**, methanogens [Extra].' },
      { q: 'NCERT puchta hai: naturally fermented beverages me maximum alcohol kitna? Isse zyada kaise?', a: '**~13%** (yeast khud mar jaata hai). Isse zyada **distillation** se (whisky, vodka etc.) [Extra].' },
      { q: 'Glycolysis O₂ ke bina kaise chalti rehti hai agar NAD⁺ khatam ho jaaye?', a: 'NADH ko **NAD⁺ me reoxidise** karna padta hai — fermentation (pyruvate → ethanol/lactate) ye hi karta hai. NAD⁺ nahi to glycolysis ruk jayegi (NEET 2018).' },
      { q: 'Ek glucose me carbon 6 hain — total CO₂ kitni, kahan kahan nikli?', a: '**6 CO₂:** link reaction me 2, Krebs me 4 (2 turns × 2). Glycolysis me CO₂ nahi.' },
      { q: 'Agar O₂ khatam ho jaaye to Krebs cycle kyun ruk jaati hai (jabki O₂ cycle me use hi nahi)?', a: 'Kyunki ETS ruk jaata hai → NADH/FADH₂ **NAD⁺/FAD me wapas nahi** badalte → cycle ko NAD⁺/FAD⁺ nahi milta (NCERT: regeneration zaroori).' },
      { q: 'Cyanide kahan block karta hai aur kya hota hai? [Extra]', a: '**Complex IV (cytochrome c oxidase)** — electrons O₂ tak nahi pahunchte, gradient + ATP band; O₂ hote hue bhi cell mar jaata hai.' },
      { q: 'Uncoupler (jaise DNP) kya karta hai? [Extra]', a: 'Membrane ko **H⁺ ke liye leaky** bana deta hai → gradient khatam, **ATP nahi banta**, energy heat ban jaati hai; ETS chalti rehti hai.' },
      { q: 'Fat ka RQ kam kyun?', a: 'Fat me **oxygen kam, hydrogen zyada** hota hai → poora oxidise karne ko **zyada O₂** chahiye → CO₂/O₂ < 1 (102/145 = 0.7).' },
      { q: 'Respiration ko "catabolic" kehna adhura kyun?', a: 'Kyunki pathway ke intermediates **synthesis ke liye bhi nikalte hain** (acetyl CoA → fatty acids; Krebs intermediates → amino acids). Isliye **amphibolic**.' },
      { q: '38 ATP asli cell me kyun nahi milta?', a: 'Assumptions toot-te hain: pathways saath chalte hain, intermediates nikalte hain, doosre substrates aate hain, glycolysis NADH shuttle ki cost [Extra]. Aadhunik estimate 30–32 [Extra].' },
      { q: 'Plants waterlogging me kyun suffer karte hain?', a: 'Roots ko **O₂ kam** → anaerobic respiration → **kam ATP + ethanol jama** → ion uptake (active transport) ruk jaata hai [Extra].' },
      { q: 'Succinate dehydrogenase ki do life — Krebs aur ETS dono me kaise?', a: 'Ye enzyme **Krebs ka step** (succinate → fumarate, FADH₂) bhi hai aur **complex II** bhi — isliye ye **inner membrane** me hai, baaki Krebs enzymes matrix me.' }
    ],

    wow: [
      '**Mitochondria roz tumhare body weight jitna ATP** recycle karte hain — har ATP molecule din me **hazaron baar** ADP ↔ ATP hota hai [Extra].',
      '**Skunk cabbage** jaise kuch plants **heat paida** kar ke barf pighla dete hain — respiration ka energy heat me release (alternative oxidase) [Extra].',
      '**Bread phoolti hai** kyunki yeast ki fermentation CO₂ banati hai; **dahi** me Lactobacillus lactic acid banata hai [Extra].',
      '**Hans Krebs** ne cycle **1937** me elucidate kiya aur baad me Nobel Prize mila [Extra].',
      '**Peter Mitchell** ki chemiosmotic hypothesis ko shuru me log maanne se ghabraaye — baad me Nobel mila [Extra].',
      '**ATP synthase ek molecular motor hai** — F₀ ghoomta hai, F₁ ko mod ke ATP banwata hai (animation me dekho) [Extra].',
      '**Yeast khud ke banaye alcohol se mar jaata hai** (~13%) — NCERT ki line.',
      '**Karodon saal pehle** pehle cells bina O₂ ke jee rahe the; glycolysis sabse purana energy pathway mana jaata hai.',
      '**Cyanide, carbon monoxide** electron chain ko block karte hain — isliye itne zeheeley [Extra].'
    ]
  };

  window.NCERT_CHAPTERS.push(CH);
})();
