/* IGRIS — NCERT Lab (engine)
 * Content lives in ncert-chXX.js files that push into window.NCERT_CHAPTERS.
 * Progress is stored in db.ncert[chapterId] = { steps:{}, quiz:{}, pyq:{}, rev:[] }  (saved with normal IGRIS save/backup)
 */
(function () {
  'use strict';

  var st = { subj: 'Biology', open: null, tab: 'learn', wrongOnly: { quiz: false, pyq: false }, show: {} };

  var TABS = [
    ['learn', '🧠', 'Learn'],
    ['formulas', '📐', 'Formulas'],
    ['tables', '📊', 'Tables'],
    ['diagrams', '🖼️', 'Diagrams'],
    ['lab', '🔬', 'Lab'],
    ['viz', '🎬', '3D & Animation'],
    ['traps', '🪤', 'NEET Traps'],
    ['pyq', '🎯', 'PYQ'],
    ['rapid', '⚡', 'Rapid'],
    ['links', '🔗', 'Links'],
    ['quiz', '❓', 'Quiz'],
    ['qa', '📘', 'NCERT Qs']
  ];
  function tabsFor(c) { return TABS.filter(function (t) { return (t[0] !== 'formulas' || (c.formulas && c.formulas.length)) && (t[0] !== 'links' || (c.links && c.links.length) || c.link) && (t[0] !== 'viz' || (c.viz && c.viz.length) || (c.anims && c.anims.length)) && (t[0] !== 'lab' || (c.sims && c.sims.length)) && (t[0] !== 'traps' || (c.traps && c.traps.length)) && (t[0] !== 'tables' || (c.tables && c.tables.length)) && (t[0] !== 'diagrams' || ((c.figs && c.figs.length) || (c.flows && c.flows.length))); }); }

  function chapters() { return window.NCERT_CHAPTERS || []; }
  function chap(id) { return chapters().filter(function (c) { return c.id === id; })[0]; }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  function F(s) { return E(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>'); }
  function persist() { try { save(); } catch (_) {} }
  function rr(top) {
    var els = [document.scrollingElement, document.querySelector('main'), (document.getElementById('view') || {}).parentElement].filter(Boolean);
    var pos = els.map(function (e) { return e.scrollTop; });
    render();
    requestAnimationFrame(function () {
      els.forEach(function (e, i) { try { e.scrollTop = top ? 0 : pos[i]; } catch (_) {} });
      if (top) { try { window.scrollTo(0, 0); } catch (_) {} }
    });
  }
  function store(id) {
    if (typeof db === 'undefined') return { steps: {}, quiz: {}, pyq: {}, rev: [] };
    if (!db.ncert || typeof db.ncert !== 'object') db.ncert = {};
    var g = db.ncert[id];
    if (!g || typeof g !== 'object') g = db.ncert[id] = {};
    if (!g.steps) g.steps = {};
    if (!g.quiz) g.quiz = {};
    if (!g.pyq) g.pyq = {};
    if (!g.cyu) g.cyu = {};
    if (!Array.isArray(g.rev)) g.rev = [];
    return g;
  }
  function stats(c) {
    var g = store(c.id);
    var done = c.steps.filter(function (s) { return g.steps[s.id]; }).length;
    var qa = Object.keys(g.quiz).filter(function (k) { return c.quiz.some(function (q) { return q.id === k; }); });
    var right = qa.filter(function (k) { var q = c.quiz.filter(function (x) { return x.id === k; })[0]; return q && g.quiz[k] === q.a; }).length;
    var pa = Object.keys(g.pyq).filter(function (k) { return c.pyq.list.some(function (q) { return q.id === k; }); });
    var pr = pa.filter(function (k) { var q = c.pyq.list.filter(function (x) { return x.id === k; })[0]; return q && g.pyq[k] === q.a; }).length;
    var cyuTotal = 0, cyuYes = 0;
    c.steps.forEach(function (s) { (s.cyu || []).forEach(function (x, i) { cyuTotal++; if (g.cyu[s.id + '.' + i] === 'y') cyuYes++; }); });
    return { cyuTotal: cyuTotal, cyuYes: cyuYes, done: done, total: c.steps.length, pct: c.steps.length ? Math.round(done * 100 / c.steps.length) : 0, qAns: qa.length, qRight: right, qTotal: c.quiz.length, pAns: pa.length, pRight: pr, pTotal: c.pyq.list.length, rev: g.rev.length, last: g.rev.length ? g.rev[g.rev.length - 1] : '' };
  }

  /* ---------------------------------------------------------------- CSS */
  function injectCSS() {
    if (document.getElementById('ncStyle')) return;
    var s = document.createElement('style');
    s.id = 'ncStyle';
    s.textContent = [
      '.nc-wrap{max-width:980px;margin:0 auto}',
      '.nc-hero{--c:56,189,248;position:relative;overflow:hidden;border-radius:20px;padding:18px 16px;margin-bottom:14px;border:1px solid rgba(var(--c),.5);background:radial-gradient(ellipse at 0 0,rgba(var(--c),.28),transparent 55%),radial-gradient(ellipse at 100% 100%,rgba(236,72,153,.22),transparent 55%),var(--panel,#12121a);box-shadow:0 0 34px rgba(var(--c),.22),inset 0 0 0 1px rgba(255,255,255,.04)}',
      '.nc-hero h2{margin:0 0 4px;font-size:22px;background:linear-gradient(90deg,#38bdf8,#a78bfa,#f472b6,#fbbf24);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 8px rgba(56,189,248,.35))}',
      '.nc-hero p{margin:0;font-size:12px;line-height:1.7;color:var(--muted)}',
      '.nc-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}',
      '.nc-chip{--c:56,189,248;display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;color:rgb(var(--c));background:rgba(var(--c),.12);border:1px solid rgba(var(--c),.45);box-shadow:0 0 10px rgba(var(--c),.18)}',
      '.nc-subj{display:flex;gap:8px;margin:0 0 14px;flex-wrap:wrap}',
      '.nc-sbtn{--c:56,189,248;padding:7px 14px;border-radius:12px;border:1px solid rgba(var(--c),.4);background:rgba(var(--c),.08);color:inherit;font-weight:700;font-size:12px;cursor:pointer}',
      '.nc-sbtn.on{background:rgba(var(--c),.22);box-shadow:0 0 16px rgba(var(--c),.4);color:rgb(var(--c))}',
      '.nc-sbtn.soon{opacity:.45;cursor:default}',
      '.nc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}',
      '.nc-ch{--c:56,189,248;text-align:left;cursor:pointer;display:block;width:100%;color:inherit;font:inherit;border-radius:18px;padding:14px;border:1px solid rgba(var(--c),.55);background:linear-gradient(140deg,rgba(var(--c),.2),rgba(var(--c),.04) 60%,transparent),var(--panel,#12121a);box-shadow:0 0 0 1px rgba(var(--c),.1),0 8px 30px rgba(var(--c),.22);transition:transform .15s}',
      '.nc-ch:hover{transform:translateY(-2px)}',
      '.nc-ch .no{font-size:11px;font-weight:800;letter-spacing:.08em;color:rgb(var(--c))}',
      '.nc-ch h3{margin:4px 0 6px;font-size:15px}',
      '.nc-ch .em{font-size:28px;float:right;filter:drop-shadow(0 0 8px rgba(var(--c),.6))}',
      '.nc-bar{height:7px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;margin:8px 0 4px}',
      '.nc-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,rgb(var(--c)),#f472b6);box-shadow:0 0 10px rgba(var(--c),.7)}',
      '.nc-add{border:1.5px dashed var(--line);border-radius:18px;padding:16px;color:var(--muted);font-size:12px;line-height:1.7;display:flex;align-items:center;justify-content:center;text-align:center;min-height:120px}',
      '.nc-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}',
      '.nc-btn{--c:56,189,248;padding:7px 13px;border-radius:11px;border:1px solid rgba(var(--c),.5);background:rgba(var(--c),.12);color:inherit;font-weight:700;font-size:12px;cursor:pointer}',
      '.nc-btn:hover{box-shadow:0 0 14px rgba(var(--c),.4)}',
      '.nc-tabs{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 10px;margin:0 -2px 6px;scrollbar-width:none;position:sticky;top:0;z-index:5;background:linear-gradient(var(--bg,#07060c) 75%,transparent)}',
      '.nc-tabs::-webkit-scrollbar{display:none}',
      '.nc-tab{flex:0 0 auto;padding:7px 12px;border-radius:12px;border:1px solid var(--line);background:var(--panel,#12121a);color:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}',
      '.nc-tab.on{border-color:rgba(56,189,248,.8);background:rgba(56,189,248,.18);box-shadow:0 0 16px rgba(56,189,248,.4);color:#38bdf8}',
      '.nc-card{--c:56,189,248;border-radius:18px;padding:14px;margin-bottom:14px;border:1px solid rgba(var(--c),.5);background:linear-gradient(135deg,rgba(var(--c),.13),rgba(var(--c),.03) 55%,transparent),var(--panel,#12121a);box-shadow:0 0 0 1px rgba(var(--c),.08),0 6px 26px rgba(var(--c),.2)}',
      '.nc-card h4{margin:0 0 8px;font-size:15px;color:rgb(var(--c));text-shadow:0 0 12px rgba(var(--c),.5);display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
      '.nc-card ul{margin:0;padding-left:18px}',
      '.nc-card li{font-size:13px;line-height:1.75;margin:3px 0}',
      '.nc-card li::marker{color:rgb(var(--c))}',
      '.nc-key{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}',
      '.nc-trick,.nc-alert{border-radius:12px;padding:9px 11px;font-size:12px;line-height:1.7;margin-top:8px}',
      '.nc-trick{background:rgba(34,197,94,.12);border:1px solid rgba(34,197,94,.45);box-shadow:0 0 12px rgba(34,197,94,.15)}',
      '.nc-alert{background:rgba(244,63,94,.12);border:1px solid rgba(244,63,94,.5);box-shadow:0 0 12px rgba(244,63,94,.18)}',
      '.nc-done{margin-left:auto;font-size:11px;padding:4px 10px;border-radius:999px;border:1px solid rgba(var(--c),.55);background:transparent;color:inherit;cursor:pointer;font-weight:700}',
      '.nc-done.on{background:rgba(34,197,94,.22);border-color:rgba(34,197,94,.7);color:#4ade80;box-shadow:0 0 12px rgba(34,197,94,.35)}',
      '.nc-fig{margin:10px 0 4px;text-align:center}',
      '.nc-fig img{max-width:100%;max-height:420px;border-radius:12px;background:#fff;border:2px solid rgba(var(--c),.6);box-shadow:0 0 22px rgba(var(--c),.35);cursor:zoom-in}',
      '.nc-fig small{display:block;font-size:11px;color:var(--muted);margin-top:6px;line-height:1.6}',
      '.nc-tw{overflow-x:auto;margin-top:6px;border-radius:12px;border:1px solid rgba(var(--c),.4)}',
      '.nc-tw table{width:100%;border-collapse:collapse;font-size:12px;min-width:320px}',
      '.nc-tw th{background:rgba(var(--c),.22);color:rgb(var(--c));text-align:left;padding:8px 10px;font-size:11px;letter-spacing:.04em;white-space:nowrap}',
      '.nc-tw td{padding:8px 10px;border-top:1px solid rgba(var(--c),.18);line-height:1.55;vertical-align:top}',
      '.nc-tw tr:nth-child(even) td{background:rgba(var(--c),.05)}',
      '.nc-tw td:first-child{font-weight:800}',
      '.nc-note{font-size:11.5px;line-height:1.7;margin-top:8px;color:var(--muted)}',
      '.nc-flow{display:flex;flex-direction:column;align-items:stretch;gap:0}',
      '.nc-node{border-radius:12px;padding:9px 12px;border:1px solid rgba(var(--c),.6);background:rgba(var(--c),.14);box-shadow:0 0 14px rgba(var(--c),.22);font-size:13px;font-weight:700}',
      '.nc-node small{display:block;font-weight:500;font-size:11px;color:var(--muted);margin-top:2px}',
      '.nc-arrow{text-align:center;color:rgb(var(--c));font-size:16px;line-height:1.1;text-shadow:0 0 8px rgba(var(--c),.8);padding:2px 0}',
      '.nc-trap{--c:244,63,94}',
      '.nc-trap .bad{background:rgba(244,63,94,.12);border:1px dashed rgba(244,63,94,.6);border-radius:10px;padding:7px 10px;font-size:12px;margin:6px 0;text-decoration:none}',
      '.nc-trap .bad b{color:#fb7185}',
      '.nc-trap .ok{background:rgba(34,197,94,.12);border:1px solid rgba(34,197,94,.55);border-radius:10px;padding:7px 10px;font-size:12px;line-height:1.7}',
      '.nc-trap .ok b.l{color:#4ade80}',
      '.nc-q{margin:10px 0 0}',
      '.nc-q .qt{font-size:13px;line-height:1.7;font-weight:600}',
      '.nc-o{display:block;width:100%;text-align:left;margin:6px 0;padding:9px 11px;border-radius:12px;border:1px solid var(--line);background:var(--panel2,#181822);color:inherit;font:inherit;font-size:12.5px;line-height:1.55;cursor:pointer}',
      '.nc-o:hover{border-color:rgba(var(--c),.7)}',
      '.nc-o.ok{border-color:rgba(34,197,94,.9);background:rgba(34,197,94,.18);box-shadow:0 0 14px rgba(34,197,94,.35)}',
      '.nc-o.no{border-color:rgba(244,63,94,.9);background:rgba(244,63,94,.16);box-shadow:0 0 14px rgba(244,63,94,.3)}',
      '.nc-o.lock{cursor:default}',
      '.nc-why{border-radius:12px;padding:8px 11px;font-size:12px;line-height:1.7;margin-top:4px;background:rgba(56,189,248,.1);border:1px solid rgba(56,189,248,.4)}',
      '.nc-tag{font-size:10px;font-weight:800;padding:2px 8px;border-radius:999px;background:rgba(var(--c),.16);border:1px solid rgba(var(--c),.5);color:rgb(var(--c));margin-right:6px}',
      '.nc-qa{padding:10px 0;border-top:1px solid rgba(var(--c),.2)}',
      '.nc-qa:first-of-type{border-top:0}',
      '.nc-qa b.q{display:block;font-size:13px;color:rgb(var(--c));margin-bottom:4px}',
      '.nc-qa p{margin:0;font-size:12.5px;line-height:1.75}',
      '.nc-num{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}',
      '.nc-num div{border-radius:12px;padding:8px 10px;border:1px solid rgba(var(--c),.45);background:rgba(var(--c),.1);box-shadow:0 0 10px rgba(var(--c),.16);font-size:12px}',
      '.nc-num div b{display:block;font-size:11px;color:var(--muted);font-weight:600;margin-bottom:2px}',
      '.nc-pill{display:inline-block;padding:4px 10px;margin:3px;border-radius:10px;font-family:ui-monospace,Menlo,monospace;font-size:12px;border:1px solid rgba(var(--c),.55);background:rgba(var(--c),.12)}',
      '.nc-score{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}',
      '.nc-lb{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.86);display:flex;align-items:center;justify-content:center;padding:14px;cursor:zoom-out}',
      '.nc-lb img{max-width:100%;max-height:100%;background:#fff;border-radius:12px}',
      '.nc-bars .row{display:flex;align-items:center;gap:8px;margin:7px 0;font-size:12px}',
      '.nc-bars .lab{flex:0 0 38%;font-weight:700}',
      '.nc-bars .tr{flex:1;height:12px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}',
      '.nc-bars .tr i{display:block;height:100%;border-radius:99px;background:rgb(var(--c));box-shadow:0 0 12px rgba(var(--c),.8)}',
      '.nc-skc{position:relative;margin:12px 0 6px;border-radius:14px;padding:16px 12px 10px;border:1px solid rgba(96,165,250,.7);background:linear-gradient(160deg,rgba(37,99,235,.28),rgba(14,165,233,.1));box-shadow:0 0 16px rgba(56,189,248,.25)}',
      '.nc-skc:before{content:"";position:absolute;left:10px;right:10px;top:-5px;height:10px;background:radial-gradient(circle,#e5e7eb 0 3px,transparent 3.5px) 0 0/16px 10px repeat-x;opacity:.9}',
      '.nc-skc .h{font-weight:900;letter-spacing:.18em;font-size:13px;color:#fff;margin-bottom:6px;text-shadow:0 0 10px rgba(56,189,248,.8)}',
      '.nc-skc ul{margin:0;padding-left:18px}.nc-skc li{font-size:12.5px;line-height:1.75;margin:3px 0}',
      '.nc-ex{margin:10px 0 4px;border-radius:14px;padding:10px 12px;border:1px solid rgba(245,158,11,.6);background:rgba(245,158,11,.08);box-shadow:0 0 14px rgba(245,158,11,.14)}',
      '.nc-ex .h{font-size:12px;font-weight:800;color:#fbbf24;margin-bottom:4px}',
      '.nc-ex .q{font-size:12.5px;line-height:1.7;font-weight:600}',
      '.nc-ex ol{margin:6px 0 4px;padding-left:20px}.nc-ex li{font-size:12.5px;line-height:1.7;margin:2px 0}',
      '.nc-ex .a{margin-top:6px;padding:6px 10px;border-radius:10px;background:rgba(34,197,94,.14);border:1px solid rgba(34,197,94,.5);font-size:12.5px;font-weight:700}',
      '.nc-rec{margin-top:8px;border-radius:12px;padding:8px 11px;font-size:12px;line-height:1.7;background:rgba(236,72,153,.1);border:1px solid rgba(236,72,153,.5)}',
      '.nc-link{margin-top:8px;border-radius:12px;padding:8px 11px;font-size:12px;line-height:1.7;background:rgba(139,92,246,.12);border:1px solid rgba(139,92,246,.55)}',
      '.nc-link ul{margin:4px 0 0;padding-left:18px}.nc-link li{font-size:12px;line-height:1.65;margin:2px 0}',
      '.nc-cyu{margin-top:10px;border-radius:14px;padding:9px 11px;border:1px dashed rgba(45,212,191,.7);background:rgba(45,212,191,.07)}',
      '.nc-cyu h5{margin:0 0 6px;font-size:12px;color:#2dd4bf}',
      '.nc-cyu .cq{font-size:12.5px;line-height:1.7;font-weight:600;margin:6px 0 4px}',
      '.nc-cyu .ca{margin-top:6px;padding:7px 10px;border-radius:10px;font-size:12.5px;line-height:1.7;background:rgba(34,197,94,.13);border:1px solid rgba(34,197,94,.5)}',
      '.nc-cyu .row{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}',
      '.nc-cyu .row button.on{box-shadow:0 0 12px rgba(var(--c),.55)}',
      '.nc-fm{padding:9px 0;border-top:1px solid rgba(var(--c),.2)}.nc-fm:first-of-type{border-top:0}',
      '.nc-fm .f{font-family:ui-monospace,Menlo,monospace;font-size:14px;font-weight:800;color:rgb(var(--c));text-shadow:0 0 10px rgba(var(--c),.45);overflow-wrap:anywhere}',
      '.nc-fm .n{font-size:11px;color:var(--muted);margin:1px 0 3px}',
      '.nc-fm .u{font-size:12.5px;line-height:1.7}',
      '.nc-fm .w{font-size:12px;line-height:1.65;margin-top:3px;color:#fb7185}',
      '.nc-svg svg{max-width:100%;height:auto;border-radius:12px;border:2px solid rgba(var(--c),.55);box-shadow:0 0 18px rgba(var(--c),.3);background:rgba(15,23,42,.55);color:#e2e8f0}',
      'html.theme-light .nc-svg svg{background:#fff;color:#0f172a}',
      'html.theme-light .nc-skc .h{color:#0f172a;text-shadow:none}',
      'html.theme-light .nc-card h4,html.theme-light .nc-tab.on,html.theme-light .nc-sbtn.on,html.theme-light .nc-chip{filter:brightness(.72)}',
      'html.theme-light .nc-tabs{background:linear-gradient(var(--bg,#f5f6f8) 75%,transparent)}',
      'html.theme-light .nc-bar,html.theme-light .nc-bars .tr{background:rgba(0,0,0,.08)}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------ pieces */
  function chip(txt, c) { return '<span class="nc-chip" style="--c:' + (c || '56,189,248') + '">' + F(txt) + '</span>'; }
  function figHTML(c, id) {
    var f = (c.figs || []).filter(function (x) { return x.id === id; })[0];
    if (!f) return '';
    if (f.svg) return '<div class="nc-fig nc-svg" style="--c:' + f.c + '">' + f.svg + '<small><b>' + E(f.t) + '</b><br>' + F(f.cap) + '</small></div>';
    var raw = String(f.src || ''), key = raw.split('/').pop().replace(/\.[a-z0-9]+$/i, '');
    var bag = window.NCERT_IMG || window.NCERT_IMGS || {};
    var src = bag[raw] || bag[key] || bag[raw.split('/').pop()] || (window.NCERT_IMGS && (window.NCERT_IMGS[raw] || window.NCERT_IMGS[key])) || raw;
    return '<div class="nc-fig" style="--c:' + f.c + '"><img src="' + E(src) + '" alt="' + E(f.t) + '" onerror="this.style.display=\'none\';this.nextElementSibling.insertAdjacentHTML(\'afterbegin\',\'<b>⚠️ Image load nahi hui — ncert-img-XX.js file check karo.</b><br>\')" onclick="ncZoom(this.src)"><small><b>' + E(f.t) + '</b><br>' + F(f.cap) + '</small></div>';
  }
  function tableHTML(t) {
    var h = '<div class="nc-card" style="--c:' + t.c + '"><h4>' + E(t.t) + '</h4><div class="nc-tw"><table><thead><tr>' + t.head.map(function (x) { return '<th>' + E(x) + '</th>'; }).join('') + '</tr></thead><tbody>';
    t.rows.forEach(function (r) { h += '<tr>' + r.map(function (x) { return '<td>' + F(x) + '</td>'; }).join('') + '</tr>'; });
    h += '</tbody></table></div>' + (t.note ? '<div class="nc-note">💡 ' + F(t.note) + '</div>' : '') + '</div>';
    return h;
  }
  function flowHTML(w) {
    var h = '<div class="nc-card" style="--c:' + w.c + '"><h4>' + E(w.t) + '</h4><div class="nc-flow">';
    w.nodes.forEach(function (n, i) {
      h += '<div class="nc-node">' + F(n[0]) + (n[1] ? '<small>' + F(n[1]) + '</small>' : '') + '</div>';
      if (i < w.nodes.length - 1) h += '<div class="nc-arrow">▼</div>';
    });
    return h + '</div></div>';
  }
  /* Display order of options. Own quiz MCQs are spread so the right answer is not always B/C.
   * Stored answers keep the ORIGINAL option index, so old progress stays valid. PYQs / assertion-statement formats keep paper order. */
  function optOrder(kind, q) {
    var n = q.o.length, order = [], i;
    for (i = 0; i < n; i++) order.push(i);
    if (kind !== 'quiz' || n !== 4) return order;
    if (/^(A aur R|A sahi|A galat|Dono|Sirf|Only|Both)/.test(String(q.o[0]))) return order;
    var num = parseInt(String(q.id).replace(/\D+/g, ''), 10) || 0;
    var t = [2, 0, 3, 1, 0, 3, 1, 2][num % 8];
    var rest = order.filter(function (x) { return x !== q.a; });
    var out = [];
    for (i = 0; i < n; i++) out.push(i === t ? q.a : rest.shift());
    return out;
  }
  function mcqHTML(kind, c, q, idx, g) {
    var sel = g[kind][q.id];
    var answered = typeof sel === 'number';
    var h = '<div class="nc-card" style="--c:' + (q.c || '139,92,246') + '"><div class="nc-q"><div style="margin-bottom:6px"><span class="nc-tag">' + (kind === 'pyq' ? E(q.y) : 'Q' + (idx + 1)) + '</span><span class="nc-tag" style="--c:45,212,191">' + E(q.tag) + '</span></div><div class="qt">' + F(q.q) + '</div>';
    var ord = optOrder(kind, q);
    ord.forEach(function (oi, pos) {
      var o = q.o[oi], cls = 'nc-o';
      if (answered) { cls += ' lock'; if (oi === q.a) cls += ' ok'; else if (oi === sel) cls += ' no'; }
      h += '<button type="button" class="' + cls + '"' + (answered ? '' : ' onclick="ncAns(\'' + kind + '\',\'' + c.id + '\',\'' + q.id + '\',' + oi + ')"') + '>' + String.fromCharCode(65 + pos) + '. ' + F(o) + '</button>';
    });
    if (answered) h += '<div class="nc-why">' + (sel === q.a ? '✅ Sahi! ' : '❌ Galat — sahi answer <b>' + String.fromCharCode(65 + ord.indexOf(q.a)) + '</b>. ') + F(q.why) + '</div>';
    return h + '</div></div>';
  }

  /* --------------------------------------------------------------- tabs */
  function learnHTML(c) {
    var g = store(c.id), h = '';
    c.steps.forEach(function (s) {
      var on = !!g.steps[s.id];
      h += '<div class="nc-card" style="--c:' + s.c + '"><h4><span>' + s.emoji + '</span><span>' + E(s.t) + '</span><button type="button" class="nc-done' + (on ? ' on' : '') + '" onclick="ncStep(\'' + c.id + '\',\'' + s.id + '\')">' + (on ? '✓ Samajh gaya' : '○ Mark done') + '</button></h4>';
      h += '<ul>' + s.body.map(function (b) { return '<li>' + F(b) + '</li>'; }).join('') + '</ul>';
      if (s.fig) h += figHTML(c, s.fig);
      if (s.fig2) h += figHTML(c, s.fig2);
      (s.figs || []).forEach(function (fid) { h += figHTML(c, fid); });
      if (s.anim) h += animHTML(c, s.anim);
      (s.sims || []).forEach(function (sid) { h += simHTML(c, sid); });
      if (s.skc && s.skc.length) h += '<div class="nc-skc"><div class="h">' + E(c.skcLabel || 'SKC') + '</div><ul>' + s.skc.map(function (b) { return '<li>' + F(b) + '</li>'; }).join('') + '</ul></div>';
      (s.ex || []).forEach(function (x) {
        h += '<div class="nc-ex"><div class="h">✏️ ' + F(x.t || 'Solved example') + '</div><div class="q">' + F(x.q) + '</div>' + (x.steps && x.steps.length ? '<ol>' + x.steps.map(function (t) { return '<li>' + F(t) + '</li>'; }).join('') + '</ol>' : '') + (x.ans ? '<div class="a">✅ ' + F(x.ans) + '</div>' : '') + '</div>';
      });
      if (s.key && s.key.length) h += '<div class="nc-key">' + s.key.map(function (k) { return chip(k, s.c); }).join('') + '</div>';
      if (s.trick) h += '<div class="nc-trick">💡 <b>Yaad rakhne ka trick:</b> ' + F(s.trick) + '</div>';
      if (s.alert) h += '<div class="nc-alert">🪤 <b>NEET alert:</b> ' + F(s.alert) + '</div>';
      if (s.neet) h += '<div class="nc-rec" style="background:rgba(244,63,94,.08);border-color:rgba(244,63,94,.45)">🎯 <b>NEET me kaise aata hai:</b> ' + F(s.neet) + '</div>';
      if (s.rapid) h += '<div class="nc-rec">⚡ <b>Rapid recap:</b> ' + F(s.rapid) + '</div>';
      if (typeof s.link === 'string') h += '<button type="button" class="nc-btn" onclick="ncTab(\'links\')">🔗 Link & Think dekho</button> ';
      if (s.viz) h += '<button type="button" class="nc-btn" onclick="ncTab(\'viz\')">🎬 Animation dekho</button>';
      if (Array.isArray(s.link) && s.link.length) h += '<div class="nc-link">🔗 <b>Dusre chapters se link:</b><ul>' + s.link.map(function (l) { return '<li>' + F(l) + '</li>'; }).join('') + '</ul></div>';
      if (s.cyu && s.cyu.length) h += cyuHTML(c, s, g);
      h += '</div>';
    });
    return h;
  }
  function cyuHTML(c, s, g) {
    var h = '<div class="nc-cyu" style="--c:45,212,191"><h5>🧪 Check your understanding</h5>';
    s.cyu.forEach(function (x, i) {
      var k = s.id + '.' + i, mark = g.cyu[k], open = st.show[k] || mark;
      h += '<div class="cq">Q' + (i + 1) + '. ' + F(x.q) + '</div>';
      if (!open) h += '<button type="button" class="nc-btn" style="--c:45,212,191" onclick="ncShow(\'' + k + '\')">👀 Pehle khud socho — phir answer dekho</button>';
      else {
        h += '<div class="ca">' + F(x.a) + '</div><div class="row"><button type="button" class="nc-btn' + (mark === 'y' ? ' on' : '') + '" style="--c:34,197,94" onclick="ncCyu(\'' + c.id + '\',\'' + k + '\',\'y\')">✅ Khud sahi kiya</button><button type="button" class="nc-btn' + (mark === 'n' ? ' on' : '') + '" style="--c:244,63,94" onclick="ncCyu(\'' + c.id + '\',\'' + k + '\',\'n\')">❌ Dobara padhunga</button></div>';
      }
    });
    return h + '</div>';
  }
  function formulasHTML(c) {
    var h = '<div class="nc-note" style="margin:0 0 10px">Har formula ke niche likha hai ki <b>kab</b> aur <b>kaise</b> use karna hai. Sabse neeche tumhari apni PW formula sheet attach hai (tap = zoom).</div>';
    c.formulas.forEach(function (gp) {
      h += '<div class="nc-card" style="--c:' + gp.c + '"><h4>' + E(gp.t) + '</h4>';
      gp.items.forEach(function (it) {
        h += '<div class="nc-fm" style="--c:' + gp.c + '"><div class="f">' + F(it.f) + '</div>' + (it.n ? '<div class="n">' + F(it.n) + '</div>' : '') + '<div class="u">🛠️ <b>Kaise use karein:</b> ' + F(it.use) + '</div>' + (it.w ? '<div class="w">⚠️ ' + F(it.w) + '</div>' : '') + '</div>';
      });
      h += '</div>';
    });
    if (c.mySheet) {
      h += '<div class="nc-card" style="--c:56,189,248"><h4>📎 ' + E(c.mySheet.t) + '</h4><div class="nc-note" style="margin:0 0 6px">' + F(c.mySheet.note || '') + '</div>';
      c.mySheet.imgs.forEach(function (im) {
        var src = (window.NCERT_IMG && window.NCERT_IMG[im.key]) || '';
        h += '<div class="nc-fig" style="--c:56,189,248">' + (src ? '<img src="' + E(src) + '" alt="' + E(im.cap) + '" onclick="ncZoom(this.src)">' : '<b>⚠️ ' + E(im.key) + ' load nahi hui — ncert-img file check karo.</b>') + '<small><b>' + E(im.cap) + '</b></small></div>';
      });
      h += '</div>';
    }
    return h;
  }
  /* interactive widgets from CH.anims[] (html string is self-booting through NC12.init, defined in the chapter file) */
  function animHTML(c, id) {
    var a = (c.anims || []).filter(function (q) { return q.id === id; })[0]; if (!a) return '';
    var h = '<div class="nc-card" style="--c:' + (a.c || c.c) + '"><h4><span>🎬</span><span>' + E(a.t) + '</span></h4>';
    if (a.hint) h += '<div class="nc-note" style="margin:0 0 6px">👆 ' + F(a.hint) + '</div>';
    if (a.how) h += '<div class="nc-note" style="margin:0 0 6px"><b>Kaise use karein:</b> ' + F(a.how) + '</div>';
    if (a.learn) h += '<div class="nc-note" style="margin:0 0 6px"><b>Isse kya seekhoge:</b> ' + F(a.learn) + '</div>';
    if (a.html) h += a.html;
    if (a.url) h += '<p style="margin:8px 0 0"><a class="nc-btn" style="display:inline-block;text-decoration:none" href="' + E(a.url) + '" target="_blank" rel="noopener">▶ Lab kholo</a></p>';
    if (a.cap) h += '<div class="nc-note" style="margin:6px 0 0">' + F(a.cap) + '</div>';
    return h + '</div>';
  }
  function vizHTML(c) {
    var animsH = (c.anims || []).map(function (a) { return animHTML(c, a.id); }).join('');
    return (c.viz || []).map(function (v) { return '<div class="nc-card" style="--c:' + (v.c || c.c) + '"><h4>🎬 ' + E(v.t) + '</h4><div class="nc-note">' + F(v.desc || '') + '</div><div class="nc-viz" data-ch="' + E(c.id) + '" data-viz="' + E(v.id) + '"></div></div>'; }).join('') + animsH;
  }
  function mountViz() {
    Array.prototype.forEach.call(document.querySelectorAll('.nc-viz:not([data-on])'), function (el) {
      var c = chap(el.getAttribute('data-ch')), v = c && c.viz.filter(function (x) { return x.id === el.getAttribute('data-viz'); })[0];
      if (!v || !v.mount) return;
      el.setAttribute('data-on', '1');
      try { v.mount(el); } catch (e) { console.error('NCERT viz', v.id, e); el.textContent = 'Animation load nahi hua.'; }
    });
  }
  if (window.MutationObserver) new MutationObserver(mountViz).observe(document.documentElement, { childList: true, subtree: true });
  function linkThinkHTML(c) {
    var L = c.link, h = '<div class="nc-note" style="margin:0 0 10px">' + F(L.intro || '') + '</div>';
    if (L.map) h += '<div class="nc-card"><h4>🗺️ Link map</h4><ul>' + L.map.map(function (r) { return '<li><b>' + F(r[0]) + '</b> — ' + F(r[1]) + '<br>' + F(r[2]) + '</li>'; }).join('') + '</ul></div>';
    (L.cards || []).forEach(function (k) {
      h += '<div class="nc-card" style="--c:' + (k.c || c.c) + '"><h4>' + (k.emoji || '🔗') + ' ' + F(k.t) + '</h4><ul>' + k.links.map(function (x) { return '<li>' + F(x) + '</li>'; }).join('') + '</ul>' +
        (k.miss ? '<p>⚠️ <b>Students yahan miss karte hain:</b> ' + F(k.miss) + '</p>' : '') +
        (k.think ? '<details><summary>🤔 ' + F(k.think.q) + '</summary><p>' + F(k.think.a) + '</p></details>' : '') + '</div>';
    });
    if (L.missed) h += '<div class="nc-card"><h4>🪤 Aksar miss hone wale points</h4>' + L.missed.map(function (m) { return '<p><b>' + F(m.t) + ':</b> ' + F(m.body) + '</p>'; }).join('') + '</div>';
    (L.chapters || []).forEach(function (ch) {
      h += '<div class="nc-card" style="--c:' + (ch.c || c.c) + '"><h4>' + (ch.emoji || '🔗') + ' ' + F(ch.t) + '</h4><ul>' +
        (ch.pts || []).map(function (p) { return '<li>' + F(p) + '</li>'; }).join('') + '</ul></div>';
    });
    if (L.hidden && L.hidden.length) {
      h += '<div class="nc-card" style="--c:139,92,246"><h4>📜 NCERT ki chhupi / exact lines (statement Qs yahin se)</h4><div class="nc-note" style="margin:0 0 8px">Pehle exact NCERT line, uske niche kyun important.</div>';
      L.hidden.forEach(function (m) {
        h += '<div class="nc-qa"><b class="q">' + F(m.t) + '</b>' +
          (m.nc ? '<p style="margin:4px 0;padding:8px 10px;border-radius:10px;background:rgba(139,92,246,.12);border:1px solid rgba(139,92,246,.4);font-size:12.5px;line-height:1.7"><b>NCERT:</b> ' + F(m.nc) + '</p>' : '') +
          (m.why ? '<p style="margin:2px 0 8px;font-size:12.5px;line-height:1.7">💡 ' + F(m.why) + '</p>' : '') + '</div>';
      });
      h += '</div>';
    }
    if (L.think && L.think.length) {
      h += '<div class="nc-card" style="--c:45,212,191"><h4>🤔 Think &amp; answer</h4>';
      L.think.forEach(function (t, i) {
        h += '<details style="margin:6px 0"><summary style="cursor:pointer;font-weight:700;font-size:13px">Q' + (i + 1) + '. ' + F(t.q) + '</summary><p style="margin:6px 0 0;font-size:12.5px;line-height:1.75">' + F(t.a) + '</p></details>';
      });
      h += '</div>';
    }
    if (L.wow && L.wow.length) {
      h += '<div class="nc-card" style="--c:245,158,11"><h4>✨ Wow facts</h4><ul>' + L.wow.map(function (w) { return '<li>' + F(w) + '</li>'; }).join('') + '</ul></div>';
    }
    if (L.vizTip) h += '<div class="nc-card" style="--c:56,189,248"><h4>🎬 3D &amp; Animation — kaise use karein</h4><ul>' + L.vizTip.map(function (x) { return '<li>' + F(x) + '</li>'; }).join('') + '</ul></div>';
    return h;
  }
  function linksHTML(c) {
    if (c.link) return linkThinkHTML(c);
    return '<div class="nc-note" style="margin:0 0 10px">Ye chapter akela nahi hai — neeche dekho kis chapter me kaise wapas aata hai. Yehi cheez tumhe numericals me speed degi.</div>' + c.links.map(tableHTML).join('');
  }
  function tablesHTML(c) { return (c.tables || []).map(tableHTML).join(''); }
  /* interactive sims (canvas) — implemented in the chapter file (window.NCERT_SIMS), auto-mounted by MutationObserver */
  function simHTML(c, id) {
    var x = (c.sims || []).filter(function (q) { return q.id === id; })[0]; if (!x) return '';
    return '<div class="nc-card" style="--c:' + (x.c || c.c) + '"><h4><span>🔬</span><span>' + E(x.t) + '</span></h4><div class="nc-sim" data-sim="' + E(x.sim) + '" data-sid="' + E(c.id + '.' + x.id) + '"></div>' + (x.cap ? '<div class="nc-note" style="margin:6px 0 0">' + F(x.cap) + '</div>' : '') + '</div>';
  }
  function labHTML(c) {
    var h = '<div class="nc-note" style="margin:0 0 10px">' + (c.labNote || 'Interactive lab — drag karke rotate karo, dropdown se molecule/species badlo, sliders chalao.') + '</div>';
    return h + (c.sims || []).map(function (x) { return simHTML(c, x.id); }).join('');
  }
  function diagramsHTML(c) {
    var h = '<div class="nc-note" style="margin:0 0 10px">' + (c.figNote || 'Figures NCERT ke chapter se crop kiye hain — image tap karo to full-screen zoom.') + '</div>';
    h += (c.figs || []).map(function (f) { return '<div class="nc-card" style="--c:' + f.c + '"><h4>' + E(f.t) + '</h4>' + figHTML(c, f.id) + '</div>'; }).join('');
    if (c.flows && c.flows.length) {
      h += '<div class="section-head" style="margin:6px 0 10px"><h3>🔀 Flow charts</h3><small>STEP BY STEP</small></div>';
      h += c.flows.map(flowHTML).join('');
    }
    return h;
  }
  function trapsHTML(c) {
    return '<div class="nc-note" style="margin:0 0 10px">NEET me marks yahin katte hain — har trap me ❌ galat soch aur ✅ sahi fact diya hai.</div>' +
      (c.traps || []).map(function (t, i) {
        return '<div class="nc-card nc-trap" style="--c:' + t.c + '"><h4>🪤 ' + (i + 1) + '. ' + E(t.t) + '</h4><div class="bad">❌ <b>Trap:</b> ' + F(t.trap) + '</div><div class="ok">✅ <b class="l">Sach:</b> ' + F(t.right) + '</div></div>';
      }).join('');
  }
  function pyqHTML(c) {
    var g = store(c.id), p = c.pyq, h = '';
    var max = Math.max.apply(null, p.analysis.map(function (a) { return a.n; }));
    h += '<div class="nc-card" style="--c:244,63,94"><h4>🎯 PYQ analysis (' + (p.listLabel || 'verified set') + ': ' + p.list.length + ' Qs)</h4><div class="nc-bars">' +
      p.analysis.map(function (a) { return '<div class="row" style="--c:' + a.c + '"><span class="lab">' + E(a.tag) + '</span><span class="tr"><i style="width:' + Math.round(a.n * 100 / max) + '%"></i></span><b>' + a.n + '</b></div><div class="nc-note" style="margin:0 0 4px">' + F(a.note) + '</div>'; }).join('') +
      '</div></div>';
    if (p.marked && p.marked.length) {
      h += '<div class="nc-card" style="--c:34,197,94"><h4>' + E(p.markedTitle || ('📌 Tumhare PDF ke NEET-marked lines (' + p.marked.length + ')')) + '</h4><div class="nc-note" style="margin:0 0 6px">' + F(p.markedNote || 'Ye tumne apni annotated NCERT PDF me NEET year ke saath mark kiye the — in lines ko sabse pehle pakka karo.') + '</div>' +
        p.marked.map(function (m) { return '<div class="nc-qa"><b class="q"><span class="nc-tag">' + E(m.y) + '</span>' + E(m.where || '') + '</b><p>' + F(m.line) + '</p></div>'; }).join('') + '</div>';
    }
    (p.tables || []).forEach(function (t) { h += tableHTML(t); });
    h += '<div class="nc-card" style="--c:245,158,11"><h4>📈 Pattern</h4><ul>' + p.patterns.map(function (x) { return '<li>' + F(x) + '</li>'; }).join('') + '</ul><div class="nc-note">' + F(p.note) + '</div></div>';
    h += '<div class="nc-note" style="margin:0 0 8px">' + F(p.source) + ' <i>(Options ko Hinglish me likha hai; meaning same.)</i></div>';
    var s = stats(c);
    h += '<div class="nc-score">' + chip('Attempted ' + s.pAns + '/' + s.pTotal, '56,189,248') + chip('Sahi ' + s.pRight, '34,197,94') + '<button type="button" class="nc-btn" onclick="ncWrongOnly(\'pyq\')">' + (st.wrongOnly.pyq ? 'Sab dikhao' : 'Sirf galat dikhao') + '</button><button type="button" class="nc-btn" style="--c:244,63,94" onclick="ncReset(\'pyq\',\'' + c.id + '\')">Reset</button></div>';
    p.list.forEach(function (q, i) {
      if (st.wrongOnly.pyq && !(typeof g.pyq[q.id] === 'number' && g.pyq[q.id] !== q.a)) return;
      h += mcqHTML('pyq', c, q, i, g);
    });
    return h;
  }
  function rapidHTML(c) {
    var r = c.rapid, h = '';
    h += '<div class="nc-card" style="--c:56,189,248"><h4>🔢 Number wall</h4><div class="nc-num">' + r.numbers.map(function (n) { return '<div><b>' + E(n[0]) + '</b>' + F(n[1]) + '</div>'; }).join('') + '</div></div>';
    h += '<div class="nc-card" style="--c:34,197,94"><h4>🧮 Formulas</h4>' + r.formulas.map(function (f) { return '<span class="nc-pill">' + F(f) + '</span>'; }).join('') + '</div>';
    h += '<div class="nc-card" style="--c:236,72,153"><h4>🧠 Mnemonics</h4><ul>' + r.mnemonics.map(function (m) { return '<li>' + F(m) + '</li>'; }).join('') + '</ul></div>';
    h += '<div class="nc-card" style="--c:245,158,11"><h4>⚡ One-liners (last-day revision)</h4><ul>' + r.oneliners.map(function (m) { return '<li>' + F(m) + '</li>'; }).join('') + '</ul></div>';
    return h;
  }
  function quizHTML(c) {
    var g = store(c.id), s = stats(c), h = '';
    h += '<div class="nc-score">' + chip('Attempted ' + s.qAns + '/' + s.qTotal, '56,189,248') + chip('Sahi ' + s.qRight, '34,197,94') + chip('Galat ' + (s.qAns - s.qRight), '244,63,94') +
      '<button type="button" class="nc-btn" onclick="ncWrongOnly(\'quiz\')">' + (st.wrongOnly.quiz ? 'Sab dikhao' : 'Sirf galat dikhao') + '</button><button type="button" class="nc-btn" style="--c:244,63,94" onclick="ncReset(\'quiz\',\'' + c.id + '\')">Reset</button></div>';
    if (s.qAns === s.qTotal && s.qTotal) {
      var pct = Math.round(s.qRight * 100 / s.qTotal);
      h += '<div class="nc-card" style="--c:' + (pct >= 80 ? '34,197,94' : pct >= 60 ? '245,158,11' : '244,63,94') + '"><h4>🏁 Score: ' + s.qRight + '/' + s.qTotal + ' (' + pct + '%)</h4><div class="nc-note" style="margin:0">' + (pct >= 85 ? 'Solid! Ab PYQ aur NCERT Qs dobara karo.' : pct >= 60 ? 'Theek hai — galat wale "Sirf galat dikhao" se dobara padho.' : 'Chapter dobara padho (Learn + Traps), phir Reset karke retry.') + '</div></div>';
    }
    c.quiz.forEach(function (q, i) {
      if (st.wrongOnly.quiz && !(typeof g.quiz[q.id] === 'number' && g.quiz[q.id] !== q.a)) return;
      h += mcqHTML('quiz', c, q, i, g);
    });
    return h;
  }
  function qaHTML(c) {
    return '<div class="nc-card" style="--c:139,92,246"><h4>📘 NCERT exercise — answers</h4><div class="nc-note" style="margin:0 0 6px">Pehle khud likhne ki koshish karo, phir answer match karo. [Extra] wale parts NCERT text ke bahar ke hain.</div>' +
      c.ncertQs.map(function (x) { return '<div class="nc-qa"><b class="q">' + F(x.q) + '</b><p>' + F(x.a) + '</p></div>'; }).join('') + '</div>';
  }

  /* --------------------------------------------------------------- views */
  function homeHTML() {
    var list = chapters().filter(function (c) { return c.subject === st.subj; }).sort(function (a, b) { return a.no - b.no; });
    var nB = chapters().filter(function (c) { return c.subject === 'Biology'; }).length, nP = chapters().filter(function (c) { return c.subject === 'Physics'; }).length, nC = chapters().filter(function (c) { return c.subject === 'Chemistry'; }).length;
    var total = 0, done = 0;
    chapters().forEach(function (c) { var s = stats(c); total += s.total; done += s.done; });
    var h = '<div class="nc-hero"><h2>📚 NCERT Lab</h2><p>Chapter-wise concept revision: step-by-step notes, tables, diagrams, flow charts, NEET traps, PYQ analysis aur practice questions — padhne ke baad turant test.</p><div class="nc-chips">' +
      chip('📖 ' + chapters().length + ' chapter ready', '56,189,248') + chip('✅ ' + done + '/' + total + ' steps done', '34,197,94') + chip(nC ? '🧪 Chemistry live' : nP ? '⚛️ Physics live' : '🧬 Biology first', '236,72,153') + '</div></div>';
    h += '<div class="nc-subj"><button type="button" class="nc-sbtn' + (st.subj === 'Biology' ? ' on' : '') + '" style="--c:34,197,94" onclick="ncSubj(\'Biology\')">🧬 Biology · ' + nB + '</button>' + (nP ? '<button type="button" class="nc-sbtn' + (st.subj === 'Physics' ? ' on' : '') + '" style="--c:245,158,11" onclick="ncSubj(\'Physics\')">⚛️ Physics · ' + nP + '</button>' : '<button type="button" class="nc-sbtn soon" style="--c:245,158,11" disabled>⚛️ Physics · soon</button>') + (nC ? '<button type="button" class="nc-sbtn' + (st.subj === 'Chemistry' ? ' on' : '') + '" style="--c:236,72,153" onclick="ncSubj(\'Chemistry\')">🧪 Chemistry · ' + nC + '</button>' : '<button type="button" class="nc-sbtn soon" style="--c:236,72,153" disabled>🧪 Chemistry · soon</button>') + '</div>';
    h += '<div class="nc-grid">';
    list.forEach(function (c) {
      var s = stats(c);
      h += '<button type="button" class="nc-ch" style="--c:' + c.c + '" onclick="ncOpen(\'' + c.id + '\')"><span class="em">' + c.emoji + '</span><div class="no">CLASS ' + E(c.cls) + ' · CH ' + c.no + '</div><h3>' + E(c.title) + '</h3><div class="nc-note" style="margin:0">' + E(c.unit) + '</div><div class="nc-bar"><i style="width:' + s.pct + '%"></i></div><div class="nc-note" style="margin:0">' + s.done + '/' + s.total + ' steps · Quiz ' + s.qRight + '/' + s.qTotal + ' · Revised ' + s.rev + '×</div></button>';
    });
    h += '<div class="nc-add">➕ Agla ' + st.subj + ' chapter (NCERT PDF + PYQ blueprint + apni formula sheet) bhejo — main isi format me add kar dunga.</div></div>';
    return h;
  }
  function chapterHTML(c) {
    var s = stats(c);
    var h = '<div class="nc-top"><button type="button" class="nc-btn" onclick="ncBack()">← NCERT Lab</button><button type="button" class="nc-btn" style="--c:34,197,94" onclick="ncRevise(\'' + c.id + '\')">✔ Revision done</button><button type="button" class="nc-btn" style="--c:245,158,11" onclick="ncMission(\'' + c.id + '\')">➕ Mission</button></div>';
    h += '<div class="nc-hero" style="--c:' + c.c + '"><div class="nc-chips" style="margin:0 0 6px">' + chip('CLASS ' + c.cls + ' · CH ' + c.no, c.c) + chip(c.unit, '236,72,153') + '</div><h2>' + c.emoji + ' ' + E(c.title) + '</h2><p>' + F(c.lead) + '</p><div class="nc-bar" style="--c:' + c.c + '"><i style="width:' + s.pct + '%"></i></div><p>' + s.done + '/' + s.total + ' steps done · Quiz ' + s.qRight + '/' + s.qTotal + ' sahi · PYQ ' + s.pRight + '/' + s.pTotal + (s.cyuTotal ? ' · Self-check ' + s.cyuYes + '/' + s.cyuTotal : '') + ' · Revised ' + s.rev + '×' + (s.last ? ' (last: ' + E(s.last) + ')' : '') + '</p><p style="margin-top:6px">🎯 ' + F(c.weight) + '</p></div>';
    h += '<div class="nc-tabs">' + tabsFor(c).map(function (t) { return '<button type="button" class="nc-tab' + (st.tab === t[0] ? ' on' : '') + '" onclick="ncTab(\'' + t[0] + '\')">' + t[1] + ' ' + t[2] + '</button>'; }).join('') + '</div>';
    var body = ({ learn: learnHTML, formulas: formulasHTML, links: linksHTML, viz: vizHTML, tables: tablesHTML, diagrams: diagramsHTML, lab: labHTML, traps: trapsHTML, pyq: pyqHTML, rapid: rapidHTML, quiz: quizHTML, qa: qaHTML }[st.tab] || learnHTML)(c);
    return h + body;
  }

  window.ncertView = function () {
    try { title('NCERT Lab'); } catch (_) {}
    injectCSS();
    var body;
    try {
      var c = st.open ? chap(st.open) : null;
      body = c ? chapterHTML(c) : homeHTML();
    } catch (e) {
      console.error('NCERT Lab render error', e);
      body = '<div class="card"><p class="muted">NCERT Lab load nahi hua: ' + E(String(e && e.message || e)) + '</p></div>';
    }
    if (!chapters().length) body = '<div class="card"><p class="muted" style="font-size:12px">NCERT content load nahi hua. Page refresh karo (ncert-ch17.js check karo).</p></div>';
    return '<div class="nc-wrap">' + body + '</div>';
  };

  /* ------------------------------------------------------------ actions */
  window.ncOpen = function (id) { var c = chap(id); if (c) st.subj = c.subject; st.open = id; st.tab = 'learn'; rr(true); };
  window.ncSubj = function (sj) { st.subj = sj; rr(true); };
  window.ncShow = function (k) { st.show[k] = 1; rr(false); };
  window.ncCyu = function (cid, k, v) { var g = store(cid); g.cyu[k] = v; persist(); rr(false); };
  window.ncBack = function () { st.open = null; rr(true); };
  window.ncTab = function (t) { st.tab = t; rr(true); };
  window.ncStep = function (cid, sid) { var g = store(cid); if (g.steps[sid]) delete g.steps[sid]; else g.steps[sid] = 1; persist(); rr(false); };
  window.ncAns = function (kind, cid, qid, i) {
    var g = store(cid); if (typeof g[kind][qid] === 'number') return;
    g[kind][qid] = i; persist(); rr(false);
  };
  window.ncReset = function (kind, cid) {
    if (!confirm('Is section ke saare answers reset karne hain?')) return;
    store(cid)[kind] = {}; st.wrongOnly[kind] = false; persist(); rr(true);
  };
  window.ncWrongOnly = function (kind) { st.wrongOnly[kind] = !st.wrongOnly[kind]; rr(true); };
  window.ncRevise = function (cid) {
    var g = store(cid); var d = (typeof today === 'function') ? today() : new Date().toISOString().slice(0, 10);
    g.rev.push(d); persist();
    try { toast('Revision #' + g.rev.length + ' logged ✅'); } catch (_) {}
    rr(false);
  };
  window.ncMission = function (cid) {
    var c = chap(cid); if (!c) return;
    try {
      var text = 'NCERT Revision: Class ' + c.cls + ' Ch ' + c.no + ' ' + c.title;
      var d = today();
      if ((db.tasks || []).some(function (t) { return t && t.date === d && t.text === text && !t.done; })) { toast('Ye mission aaj ke liye already hai'); return; }
      db.tasks.push({ id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : ('nc' + Date.now()), date: d, text: text, subject: c.subject, stage: 'today', missionType: 'Revision', difficulty: 'medium', done: false, focusMins: 45, source: 'ncert-lab' });
      save(); toast('Mission add ho gaya ✅');
    } catch (e) { console.error(e); }
  };
  window.ncZoom = function (src) {
    var d = document.createElement('div');
    d.className = 'nc-lb';
    d.innerHTML = '<img src="' + E(src) + '" alt="">';
    d.onclick = function () { d.remove(); };
    document.body.appendChild(d);
  };
})();
