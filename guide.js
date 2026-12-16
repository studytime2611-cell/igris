/* IGRIS — NEET Playbook (problem → pattern → solution guide).
 * Standalone add-on. Needs: guide-content-a.js + guide-content-b.js (window.NG_DATA).
 * Uses app globals: db, save, today, toast, title, render.  Exposes: window.guideView
 */
(function () {
  'use strict';
  if (window.__ngLoaded) return;
  window.__ngLoaded = true;

  var PALETTE = ['244,63,94', '245,158,11', '34,197,94', '56,189,248', '139,92,246', '236,72,153', '45,212,191', '251,146,60'];
  var LEVELS = ['Kabhi nahi', 'Kabhi-kabhi', 'Aksar', 'Hamesha'];
  var LEVEL_C = ['34,197,94', '250,204,21', '251,146,60', '239,68,68'];

  var tab = 'home', partF = 'all', openId = null;

  var D = function () { return window.NG_DATA || {}; };
  var chapters = function () { return D().chapters || []; };
  var parts = function () { return D().parts || []; };
  var partOf = function (ch) { return parts().find(function (p) { return p.id === ch.part; }) || { c: '139,92,246', name: '', emoji: '' }; };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var F = function (s) { return E(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); };
  var pad = function (n) { return String(n).padStart(2, '0'); };

  function G() {
    var g;
    try { db.guide = db.guide || {}; g = db.guide; } catch (_) { g = window.__ngTmp = window.__ngTmp || {}; }
    g.read = g.read || {}; g.fav = g.fav || {}; g.ticks = g.ticks || {};
    return g;
  }
  function persist() { try { save(); } catch (_) {} }

  /* re-render but keep scroll (or jump to top) */
  function rr(top) {
    var els = [document.scrollingElement, document.querySelector('main'), (document.getElementById('view') || {}).parentElement].filter(Boolean);
    var pos = els.map(function (e) { return e.scrollTop; });
    render();
    requestAnimationFrame(function () {
      els.forEach(function (e, i) { try { e.scrollTop = top ? 0 : pos[i]; } catch (_) {} });
      if (top) { try { window.scrollTo(0, 0); } catch (_) {} }
    });
  }

  /* ---------------------------------------------------------------- CSS */
  function injectCSS() {
    if (document.getElementById('ngStyle')) return;
    var st = document.createElement('style');
    st.id = 'ngStyle';
    st.textContent = [
      '.ng-wrap{position:relative;isolation:isolate;max-width:980px;margin:0 auto}',
      '.ng-wrap::before{content:"";position:absolute;inset:-24px -14px auto -14px;height:640px;z-index:-1;pointer-events:none;filter:blur(8px);background:radial-gradient(380px 250px at 6% 0,rgba(139,92,246,.30),transparent 70%),radial-gradient(380px 250px at 58% 2%,rgba(244,63,94,.22),transparent 70%),radial-gradient(360px 250px at 100% 0,rgba(34,211,238,.24),transparent 70%)}',
      'html.theme-light .ng-wrap::before{opacity:.5}',
      '.ng-wrap *{box-sizing:border-box}',
      '.ng-wrap p{margin:0}',
      /* tabs */
      '.ng-tabs{display:flex;gap:7px;overflow-x:auto;padding:2px 0 12px;scrollbar-width:none}',
      '.ng-tabs::-webkit-scrollbar{display:none}',
      '.ng-tab,.ng-chip{flex:0 0 auto;border:1px solid var(--line);background:transparent;color:inherit;border-radius:999px;padding:8px 14px;font:700 12px Manrope,system-ui,sans-serif;cursor:pointer;white-space:nowrap;transition:.15s}',
      '.ng-chip{padding:6px 12px;font-size:11px}',
      '.ng-tab:hover,.ng-chip:hover{border-color:rgba(167,139,250,.7)}',
      '.ng-tab.on,.ng-chip.on{color:#fff;border-color:transparent;background:linear-gradient(90deg,#8b5cf6,#ec4899);box-shadow:0 0 16px rgba(139,92,246,.55)}',
      /* hero */
      '.ng-hero{position:relative;border-radius:20px;padding:28px 22px;overflow:hidden;border:1px solid rgba(167,139,250,.55);background:linear-gradient(120deg,rgba(139,92,246,.30),rgba(244,63,94,.22) 48%,rgba(34,211,238,.22));box-shadow:0 0 44px rgba(139,92,246,.30),inset 0 0 70px rgba(244,63,94,.08)}',
      '.ng-hero::after{content:"⚔";position:absolute;right:14px;top:-18px;font-size:150px;opacity:.07;transform:rotate(-14deg);pointer-events:none}',
      '.ng-eyebrow{font:10px "DM Mono",monospace;letter-spacing:2px;color:#c4b5fd}',
      'html.theme-light .ng-eyebrow{color:#6d28d9}',
      '.ng-title{font-size:clamp(30px,8vw,52px);font-weight:900;letter-spacing:-1.2px;line-height:1.02;margin:10px 0 10px;background:linear-gradient(90deg,#fb7185,#fbbf24,#a78bfa,#38bdf8,#fb7185);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ngShift 9s linear infinite;filter:drop-shadow(0 0 14px rgba(167,139,250,.6))}',
      'html.theme-light .ng-title{filter:drop-shadow(0 0 8px rgba(139,92,246,.35))}',
      '@keyframes ngShift{to{background-position:300% 0}}',
      '.ng-lead{font-size:14px;line-height:1.8;max-width:620px;color:var(--text)}',
      '.ng-row{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}',
      '.ng-pills{display:flex;gap:7px;flex-wrap:wrap;margin-top:14px}',
      '.ng-pill{font:700 10px "DM Mono",monospace;letter-spacing:.8px;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.07)}',
      'html.theme-light .ng-pill{border-color:rgba(0,0,0,.12);background:rgba(255,255,255,.65)}',
      /* stats */
      '.ng-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:11px;margin:16px 0}',
      '.ng-stat{border-radius:14px;padding:14px;border:1px solid rgba(var(--c),.5);background:linear-gradient(135deg,rgba(var(--c),.22),transparent 72%);box-shadow:0 0 22px rgba(var(--c),.18)}',
      '.ng-stat small{display:block;font:9px "DM Mono",monospace;letter-spacing:1.2px;color:var(--muted)}',
      '.ng-stat b{display:block;font-size:24px;margin:7px 0 2px;color:rgb(var(--c));text-shadow:0 0 14px rgba(var(--c),.55)}',
      '.ng-stat span{font-size:11px;color:var(--muted)}',
      /* headings */
      '.ng-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:26px 0 12px;flex-wrap:wrap}',
      '.ng-h h2{margin:0;font-size:18px;font-weight:900;letter-spacing:-.3px;color:rgb(var(--c,244,63,94));text-shadow:0 0 16px rgba(var(--c,244,63,94),.5)}',
      '.ng-h small{font:10px "DM Mono",monospace;letter-spacing:1.2px;color:var(--muted)}',
      /* notes / generic card */
      '.ng-box{border-radius:16px;padding:16px;border:1px solid rgba(var(--c,139,92,246),.42);background:linear-gradient(135deg,rgba(var(--c,139,92,246),.14),rgba(var(--c,139,92,246),.03) 72%);box-shadow:0 0 22px rgba(var(--c,139,92,246),.13)}',
      '.ng-box p{font-size:13.5px;line-height:1.85}',
      '.ng-box ul{margin:8px 0 0;padding-left:18px;font-size:13.5px;line-height:1.85}',
      /* truth wall */
      '.ng-wall{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}',
      '.ng-truth{border-radius:15px;padding:15px;border:1px solid rgba(var(--c),.5);background:linear-gradient(150deg,rgba(var(--c),.2),rgba(var(--c),.04) 70%);box-shadow:0 0 20px rgba(var(--c),.16)}',
      '.ng-truth span{display:inline-block;font-size:22px;margin-bottom:6px;filter:drop-shadow(0 0 8px rgba(var(--c),.8))}',
      '.ng-truth p{font-size:13px;line-height:1.75;font-weight:600}',
      /* part map & chapter cards */
      '.ng-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}',
      '.ng-pcard,.ng-ccard{--c:139,92,246;text-align:left;color:inherit;font-family:inherit;width:100%;cursor:pointer;border-radius:16px;padding:15px;border:1px solid rgba(var(--c),.45);background:linear-gradient(145deg,rgba(var(--c),.20),rgba(var(--c),.04) 68%);box-shadow:0 0 20px rgba(var(--c),.14);transition:transform .15s,box-shadow .15s}',
      '.ng-pcard:hover,.ng-ccard:hover{transform:translateY(-2px);box-shadow:0 0 32px rgba(var(--c),.34)}',
      '.ng-pcard b{display:block;font-size:15px;margin:6px 0 4px;color:rgb(var(--c));text-shadow:0 0 12px rgba(var(--c),.5)}',
      '.ng-pcard small{display:block;font-size:11.5px;line-height:1.6;color:var(--muted)}',
      '.ng-pcard i{font-style:normal;font-size:24px}',
      '.ng-ccard .no{font:10px "DM Mono",monospace;letter-spacing:1.4px;color:rgb(var(--c))}',
      '.ng-ccard b{display:block;font-size:14px;line-height:1.4;margin:6px 0 5px}',
      '.ng-ccard small{display:block;font-size:12px;line-height:1.6;color:var(--muted)}',
      '.ng-ccard .em{font-size:24px;float:right;filter:drop-shadow(0 0 8px rgba(var(--c),.7))}',
      '.ng-badges{display:flex;gap:6px;margin-top:9px;font-size:10px;font-weight:700}',
      '.ng-badges span{padding:2px 8px;border-radius:99px;background:rgba(var(--c),.22);border:1px solid rgba(var(--c),.4)}',
      '.ng-filters{display:flex;gap:6px;overflow-x:auto;padding:2px 0 12px;scrollbar-width:none}',
      '.ng-filters::-webkit-scrollbar{display:none}',
      /* reader */
      '.ng-rhead{--c:139,92,246;position:relative;border-radius:20px;padding:22px 20px;overflow:hidden;border:1px solid rgba(var(--c),.6);background:linear-gradient(130deg,rgba(var(--c),.34),rgba(var(--c),.08) 70%);box-shadow:0 0 40px rgba(var(--c),.3)}',
      '.ng-rhead .em{position:absolute;right:12px;top:8px;font-size:70px;opacity:.22}',
      '.ng-rhead .no{font:10px "DM Mono",monospace;letter-spacing:1.6px;color:rgb(var(--c))}',
      '.ng-rhead h1{font-size:clamp(21px,5.2vw,30px);font-weight:900;line-height:1.2;margin:9px 0 8px;letter-spacing:-.5px;color:rgb(var(--c));text-shadow:0 0 18px rgba(var(--c),.6)}',
      'html.theme-light .ng-rhead h1{text-shadow:0 0 10px rgba(var(--c),.3)}',
      '.ng-rhead p{font-size:13.5px;line-height:1.7;color:var(--muted);max-width:560px}',
      '.ng-sec{--s:139,92,246;border-radius:16px;padding:16px;margin:13px 0;border:1px solid rgba(var(--s),.45);background:linear-gradient(135deg,rgba(var(--s),.14),rgba(var(--s),.03) 72%);box-shadow:0 0 22px rgba(var(--s),.13)}',
      '.ng-sec h4{margin:0 0 11px;font-size:11.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:rgb(var(--s));text-shadow:0 0 12px rgba(var(--s),.6)}',
      '.ng-sec p{font-size:14px;line-height:1.9}',
      '.ng-sec p+p{margin-top:11px}',
      '.ng-big{font-size:15.5px!important;font-weight:600;line-height:1.85!important}',
      '.ng-sign{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;color:inherit;font:inherit;background:transparent;border:1px solid transparent;border-radius:12px;padding:9px 8px;cursor:pointer;font-size:13.5px;line-height:1.7}',
      '.ng-sign:hover{background:rgba(var(--s),.1)}',
      '.ng-sign .bx{flex:0 0 22px;height:22px;border-radius:7px;border:2px solid rgba(var(--s),.7);display:grid;place-items:center;font-size:13px;line-height:1;margin-top:1px;color:transparent;transition:.15s}',
      '.ng-sign.on{background:rgba(var(--s),.16);border-color:rgba(var(--s),.45)}',
      '.ng-sign.on .bx{background:rgb(var(--s));color:#fff;box-shadow:0 0 14px rgba(var(--s),.8)}',
      '.ng-verdict{margin-top:10px;font-size:12.5px;font-weight:700;color:rgb(var(--s))}',
      '.ng-step{display:flex;gap:12px;padding:12px 0;border-bottom:1px dashed rgba(var(--s),.3)}',
      '.ng-step:last-child{border-bottom:0;padding-bottom:2px}',
      '.ng-step .n{flex:0 0 30px;height:30px;border-radius:10px;display:grid;place-items:center;font-weight:900;font-size:13px;color:#fff;background:linear-gradient(135deg,rgb(var(--s)),rgba(var(--s),.55));box-shadow:0 0 14px rgba(var(--s),.6)}',
      '.ng-step b{display:block;font-size:14px;margin-bottom:3px}',
      '.ng-step div div{font-size:13.5px;line-height:1.8}',
      '.ng-dont{display:flex;gap:9px;font-size:13.5px;line-height:1.75;padding:5px 0}',
      '.ng-rule{text-align:center;border-radius:18px;padding:22px 16px;margin:14px 0;border:1px solid rgba(251,191,36,.65);background:radial-gradient(ellipse at 50% 0,rgba(251,191,36,.26),rgba(251,191,36,.04) 70%);box-shadow:0 0 38px rgba(251,191,36,.28)}',
      '.ng-rule small{display:block;font:10px "DM Mono",monospace;letter-spacing:2px;color:#fbbf24;margin-bottom:8px}',
      'html.theme-light .ng-rule small{color:#a16207}',
      '.ng-rule b{display:block;font-size:clamp(17px,4.4vw,23px);line-height:1.45;font-weight:900;background:linear-gradient(90deg,#fbbf24,#fb7185,#a78bfa);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 12px rgba(251,191,36,.5))}',
      '.ng-note{border-radius:14px;padding:13px 15px;margin:13px 0;font-size:13.5px;line-height:1.8;border:1px solid rgba(56,189,248,.5);background:linear-gradient(135deg,rgba(56,189,248,.16),transparent);box-shadow:0 0 18px rgba(56,189,248,.14)}',
      '.ng-bar{display:flex;gap:9px;flex-wrap:wrap;margin:14px 0}',
      '.ng-bar .btn{flex:1 1 150px}',
      '.ng-pn{display:flex;gap:10px;justify-content:space-between;margin-top:12px}',
      '.ng-pn .btn{flex:1 1 0;min-width:0}',
      /* leak test */
      '.ng-q{border-radius:14px;padding:14px;margin:10px 0;border:1px solid var(--line);background:linear-gradient(135deg,rgba(139,92,246,.08),transparent)}',
      '.ng-q.done{border-color:rgba(139,92,246,.45)}',
      '.ng-q p{font-size:13.5px;line-height:1.75;margin-bottom:10px}',
      '.ng-q p span{font:10px "DM Mono",monospace;color:#a78bfa;letter-spacing:1px;margin-right:6px}',
      '.ng-opts{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}',
      '@media(max-width:560px){.ng-opts{grid-template-columns:repeat(2,1fr)}}',
      '.ng-opt{border:1px solid rgba(var(--c),.5);background:transparent;color:inherit;border-radius:10px;padding:9px 4px;font:700 11.5px Manrope,system-ui,sans-serif;cursor:pointer;transition:.15s}',
      '.ng-opt:hover{background:rgba(var(--c),.18)}',
      '.ng-opt.on{background:rgb(var(--c));border-color:transparent;color:#fff;box-shadow:0 0 16px rgba(var(--c),.7)}',
      '.ng-prog{height:9px;border-radius:99px;background:rgba(139,92,246,.18);overflow:hidden;margin:6px 0}',
      '.ng-prog span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#8b5cf6,#ec4899,#fbbf24);box-shadow:0 0 14px rgba(236,72,153,.7);transition:width .3s}',
      '.ng-leak{display:block;width:100%;text-align:left;color:inherit;font:inherit;cursor:pointer;background:transparent;border:1px solid rgba(var(--c),.4);border-radius:12px;padding:10px 12px;margin:7px 0}',
      '.ng-leak:hover{background:rgba(var(--c),.1)}',
      '.ng-leak b{font-size:13.5px}',
      '.ng-leak .bar{height:7px;border-radius:99px;background:rgba(var(--c),.18);margin-top:7px;overflow:hidden}',
      '.ng-leak .bar i{display:block;height:100%;border-radius:99px;background:rgb(var(--c));box-shadow:0 0 12px rgba(var(--c),.8)}',
      '.ng-leak small{display:block;font-size:11px;color:var(--muted);margin-top:4px}',
      /* SOS card */
      '.ng-sos{border-radius:20px;padding:20px;border:1px solid rgba(239,68,68,.65);background:radial-gradient(ellipse at 20% 0,rgba(239,68,68,.30),rgba(245,158,11,.08) 70%);box-shadow:0 0 42px rgba(239,68,68,.28)}',
      '.ng-sos h2{margin:0 0 4px;font-size:20px;font-weight:900;color:#fb7185;text-shadow:0 0 18px rgba(251,113,133,.7)}',
      '.ng-sosrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:14px}',
      '.ng-sosrow div{border-radius:13px;padding:12px;background:rgba(255,255,255,.07);border:1px solid rgba(239,68,68,.35)}',
      'html.theme-light .ng-sosrow div{background:rgba(255,255,255,.7)}',
      '.ng-sosrow b{display:block;font-size:12px;letter-spacing:1.4px;color:#fb7185;margin-bottom:5px}',
      '.ng-sosrow p{font-size:13px;line-height:1.7}',
      '.ng-emerg{margin-top:14px;text-align:center;font-size:15px;font-weight:800;line-height:1.7;color:#fbbf24;text-shadow:0 0 14px rgba(251,191,36,.5)}',
      'html.theme-light .ng-emerg{color:#b45309}',
      /* details accordions */
      '.ng-det{--c:139,92,246;border-radius:15px;margin:10px 0;border:1px solid rgba(var(--c),.45);background:linear-gradient(135deg,rgba(var(--c),.13),rgba(var(--c),.03) 70%);box-shadow:0 0 18px rgba(var(--c),.12);overflow:hidden}',
      '.ng-det summary{list-style:none;cursor:pointer;padding:14px 15px;font-weight:800;font-size:14px;display:flex;align-items:center;gap:10px}',
      '.ng-det summary::-webkit-details-marker{display:none}',
      '.ng-det summary em{font-style:normal;font-size:20px;filter:drop-shadow(0 0 8px rgba(var(--c),.8))}',
      '.ng-det summary span{flex:1;color:rgb(var(--c));text-shadow:0 0 12px rgba(var(--c),.45)}',
      '.ng-det summary small{font-weight:600;color:var(--muted);font-size:11px;display:block;margin-top:2px;text-shadow:none}',
      '.ng-det summary:after{content:"＋";font-size:18px;color:rgb(var(--c))}',
      '.ng-det[open] summary:after{content:"－"}',
      '.ng-det .in{padding:2px 15px 15px}',
      '.ng-det ol,.ng-det ul{margin:0;padding-left:20px;font-size:13.5px;line-height:1.85}',
      '.ng-det li{margin:5px 0}',
      '.ng-det .intro{font-size:13px;color:var(--muted);line-height:1.7;margin:0 0 10px}',
      '.ng-det .rl{margin-top:12px;font-weight:800;font-size:13.5px;line-height:1.7;color:rgb(var(--c));text-shadow:0 0 12px rgba(var(--c),.4)}',
      '.ng-tbl{overflow-x:auto;margin:6px 0}',
      '.ng-tbl table{border-collapse:collapse;width:100%;min-width:420px;font-size:13px;line-height:1.65}',
      '.ng-tbl th{text-align:left;font:700 10px "DM Mono",monospace;letter-spacing:1.1px;color:rgb(var(--c));padding:8px 10px;border-bottom:1px solid rgba(var(--c),.5)}',
      '.ng-tbl td{padding:9px 10px;border-bottom:1px dashed rgba(var(--c),.25);vertical-align:top}',
      '.ng-tbl td:first-child{font-weight:800;white-space:nowrap}',
      '.ng-audit{font:12.5px/2.1 "DM Mono",monospace;white-space:pre-wrap;overflow-wrap:anywhere}',
      /* closing */
      '.ng-final{margin-top:20px;border-radius:20px;padding:22px 18px;border:1px solid rgba(34,211,238,.55);background:linear-gradient(135deg,rgba(34,211,238,.18),rgba(139,92,246,.16) 60%,rgba(236,72,153,.14));box-shadow:0 0 40px rgba(34,211,238,.2)}',
      '.ng-final h3{margin:0 0 10px;font-size:18px;font-weight:900;color:#67e8f9;text-shadow:0 0 16px rgba(103,232,249,.6)}',
      'html.theme-light .ng-final h3{color:#0e7490}',
      '.ng-final ol{margin:0 0 12px;padding-left:20px;font-size:14px;line-height:1.9}',
      '.ng-final .lt{font-size:13.5px;line-height:1.95;font-style:italic;color:var(--text);opacity:.92}',
      '.ng-final .fn{margin-top:14px;text-align:center;font-size:17px;font-weight:900;background:linear-gradient(90deg,#67e8f9,#a78bfa,#f472b6);-webkit-background-clip:text;background-clip:text;color:transparent}',
      '@media (prefers-reduced-motion:reduce){.ng-title{animation:none}.ng-ccard,.ng-pcard{transition:none}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------------------------------------------------------------- helpers */
  function tabsHTML() {
    var T = [['home', '🏠 Home'], ['chapters', '📚 Chapters'], ['test', '🧪 Leak Test'], ['systems', '🗓 Systems'], ['sos', '🆘 SOS Room'], ['toolkit', '🧰 Life Toolkit']];
    return '<div class="ng-tabs">' + T.map(function (t) {
      return '<button type="button" class="ng-tab' + (tab === t[0] && !openId ? ' on' : '') + '" onclick="ngGo(\'' + t[0] + '\')">' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  function head(h, sub, c) {
    return '<div class="ng-h" style="--c:' + (c || '244,63,94') + '"><h2>' + F(h) + '</h2>' + (sub ? '<small>' + E(sub) + '</small>' : '') + '</div>';
  }
  function chapterIndex(id) { return chapters().findIndex(function (c) { return c.id === id; }); }
  function chapterCard(ch) {
    var g = G(), p = partOf(ch), i = chapterIndex(ch.id);
    return '<button type="button" class="ng-ccard" style="--c:' + p.c + '" onclick="ngOpen(\'' + ch.id + '\')">' +
      '<span class="em">' + ch.emoji + '</span><span class="no">CH ' + pad(i + 1) + ' · ' + E(p.name).toUpperCase() + '</span>' +
      '<b>' + E(ch.title) + '</b><small>' + E(ch.hook) + '</small>' +
      ((g.read[ch.id] || g.fav[ch.id]) ? '<div class="ng-badges">' + (g.read[ch.id] ? '<span>✓ Padh liya</span>' : '') + (g.fav[ch.id] ? '<span>⭐ Saved</span>' : '') + '</div>' : '') +
      '</button>';
  }

  /* ---------------------------------------------------------------- HOME */
  function quizResult() {
    var g = G(), a = (g.quiz && g.quiz.a) || {}, Q = D().quiz || [];
    if (!Q.length || Object.keys(a).length < Q.length) return null;
    var rows = Q.map(function (q, i) { return { ch: q.ch, s: a[i] | 0 }; });
    var avg = rows.reduce(function (x, r) { return x + r.s; }, 0) / rows.length;
    var sorted = rows.slice().sort(function (x, y) { return y.s - x.s; });
    return { rows: rows, sorted: sorted, avg: avg };
  }

  function homeHTML() {
    var g = G(), d = D(), chs = chapters();
    var read = chs.filter(function (c) { return g.read[c.id]; }).length;
    var fav = chs.filter(function (c) { return g.fav[c.id]; }).length;
    var qr = quizResult(), top = qr && qr.sorted[0] && qr.sorted[0].s > 0 ? chs.find(function (c) { return c.id === qr.sorted[0].ch; }) : null;
    var h = '<div class="ng-hero"><div class="ng-eyebrow">PROBLEM → PATTERN → SOLUTION</div>' +
      '<div class="ng-title">NEET PLAYBOOK</div>' +
      '<p class="ng-lead">Kadwa sach, seedha solution — har NEET aspirant ke liye. Ye motivation book nahi hai. Ye ek working manual hai: tumhari padhai me marks kahan leak ho raha hai, kyun, aur use kaise band karna hai. <b>Comfort nahi, clarity.</b></p>' +
      '<div class="ng-pills"><span class="ng-pill">🔥 NO-MERCY MODE</span><span class="ng-pill">' + chs.length + ' DEEP CHAPTERS</span><span class="ng-pill">🧪 LEAK TEST</span><span class="ng-pill">🆘 SOS ROOM</span></div>' +
      '<div class="ng-row"><button type="button" class="btn" onclick="ngGo(\'test\')">🧪 Apna Leak Test do</button><button type="button" class="btn secondary" onclick="ngGo(\'chapters\')">📚 Chapters padho</button></div></div>';

    h += '<div class="ng-stats">' +
      '<div class="ng-stat" style="--c:139,92,246"><small>CHAPTERS READ</small><b>' + read + '/' + chs.length + '</b><span>padhe aur mark kiye</span></div>' +
      '<div class="ng-stat" style="--c:245,158,11"><small>SAVED</small><b>⭐ ' + fav + '</b><span>baar-baar kholne wale</span></div>' +
      '<div class="ng-stat" style="--c:' + (qr ? '244,63,94' : '56,189,248') + '"><small>TOP LEAK</small><b style="font-size:' + (top ? '15px' : '24px') + '">' + (top ? top.emoji + ' ' + E(top.title.split(':')[0]) : '—') + '</b><span>' + (qr ? 'tumhare Leak Test se' : 'Leak Test abhi baaki') + '</span></div>' +
      '</div>';

    h += '<div class="ng-box" style="--c:56,189,248"><p><b>Ye guide kya hai, kya nahi.</b> Ye patterns describe karta hai — kisi ko diagnose nahi karta. “Overthinking”, “avoidance”, “restart loop” jaise words yahan study-behaviour ke liye hain, kisi disorder ke label ke liye nahi. Exam ke pattern/marking jaise facts ke liye hamesha <b>latest NTA bulletin</b> dekho. Aur agar kuch bahut bhaari lag raha hai, to <button type="button" class="btn ghost" style="padding:2px 8px;font-size:12px" onclick="ngOpen(\'burnout\')">🫂 ye chapter</button> pehle padho.</p></div>';

    h += head('🔥 Kadwe Sach (jo koi seedha nahi bolta)', 'HARD TRUTHS', '244,63,94') +
      '<div class="ng-wall">' + (d.truths || []).map(function (t, i) {
        return '<div class="ng-truth" style="--c:' + PALETTE[i % PALETTE.length] + '"><span>' + t.e + '</span><p>' + F(t.t) + '</p></div>';
      }).join('') + '</div>';

    h += head('🗺️ Playbook ka map', '5 PARTS', '139,92,246') +
      '<div class="ng-grid">' + parts().map(function (p) {
        var n = chs.filter(function (c) { return c.part === p.id; }).length;
        return '<button type="button" class="ng-pcard" style="--c:' + p.c + '" onclick="ngPartGo(\'' + p.id + '\')"><i>' + p.emoji + '</i><b>' + E(p.name) + '</b><small>' + E(p.sub) + '</small><small style="margin-top:7px;font-weight:800;color:rgb(' + p.c + ')">' + n + ' chapters →</small></button>';
      }).join('') +
      '<button type="button" class="ng-pcard" style="--c:239,68,68" onclick="ngGo(\'sos\')"><i>🆘</i><b>SOS Room</b><small>Low mock, missed day, ghabrahat — jab turant kuch chahiye.</small></button>' +
      '<button type="button" class="ng-pcard" style="--c:34,211,238" onclick="ngGo(\'toolkit\')"><i>🧰</i><b>Life Toolkit</b><small>Paise, baat-cheet, decisions, digital safety — NEET ke bahar ki skills.</small></button>' +
      '</div>';

    h += head('📌 Is guide ko kaise use karo', 'ROUTINE', '34,197,94') +
      '<div class="ng-box" style="--c:34,197,94"><ul>' +
      '<li><b>Ek baar padhkar band mat karo.</b> Jab wahi problem wapas aaye, related chapter kholo aur uska ek step lagao.</li>' +
      '<li><b>Ek saath saare changes nahi.</b> Ek chapter, ek action, 7 din.</li>' +
      '<li><b>Sirf wo track karo jo chapter ke end me “Track this” me hai.</b> Ek useful metric > das nayi habits.</li>' +
      '<li><b>“Aaj ke mission me daalo”</b> button se chapter ka action seedha apne Daily Missions me bhejo.</li></ul></div>';

    var c = d.closing;
    if (c) {
      h += '<div class="ng-final"><h3>🎬 ' + E(c.title) + '</h3><ol>' + c.steps.map(function (s) { return '<li>' + F(s) + '</li>'; }).join('') + '</ol>' +
        '<div class="lt">' + E(c.letter) + '</div><div class="fn">' + E(c.final) + '</div></div>';
    }
    return h;
  }

  /* ---------------------------------------------------------------- CHAPTERS */
  function chaptersHTML() {
    var g = G(), chs = chapters();
    var chips = [['all', 'Sab'], ['saved', '⭐ Saved'], ['unread', 'Baaki']].concat(parts().map(function (p) { return [p.id, p.emoji + ' ' + p.name]; }));
    var list = chs.filter(function (c) {
      if (partF === 'all') return true;
      if (partF === 'saved') return g.fav[c.id];
      if (partF === 'unread') return !g.read[c.id];
      return c.part === partF;
    });
    var h = head('📚 Chapters', chs.length + ' DEEP DIVES', '139,92,246') +
      '<div class="ng-filters">' + chips.map(function (x) { return '<button type="button" class="ng-chip' + (partF === x[0] ? ' on' : '') + '" onclick="ngPart(\'' + x[0] + '\')">' + E(x[1]) + '</button>'; }).join('') + '</div>';
    if (!list.length) h += '<div class="ng-box"><p>Is filter me abhi kuch nahi hai.</p></div>';
    else h += '<div class="ng-grid">' + list.map(chapterCard).join('') + '</div>';
    return h;
  }

  /* ---------------------------------------------------------------- READER */
  function readerHTML(id) {
    var chs = chapters(), i = chapterIndex(id);
    if (i < 0) { openId = null; return chaptersHTML(); }
    var ch = chs[i], p = partOf(ch), g = G();
    var ticks = g.ticks[id] || [];
    var nSigns = (ch.signs || []).length, nTick = ticks.length;
    var verdict = '';
    if (nTick) {
      verdict = nTick >= Math.ceil(nSigns / 2)
        ? '🎯 ' + nTick + '/' + nSigns + ' match — ye tumhara chapter hai. Pehle isi ko fix karo.'
        : nTick + '/' + nSigns + ' match — tumhare saath kabhi-kabhi hota hai. Solution steps ek baar dekh lo.';
    }
    var h = '<div class="ng-rhead" style="--c:' + p.c + '"><span class="em">' + ch.emoji + '</span>' +
      '<div class="no">' + p.emoji + ' ' + E(p.name).toUpperCase() + ' · CHAPTER ' + pad(i + 1) + '/' + pad(chs.length) + '</div>' +
      '<h1>' + E(ch.title) + '</h1><p>' + E(ch.hook) + '</p></div>';

    h += '<div class="ng-bar">' +
      '<button type="button" class="btn secondary" onclick="ngClose()">← Chapters</button>' +
      '<button type="button" class="btn ' + (g.read[id] ? '' : 'secondary') + '" onclick="ngRead(\'' + id + '\')">' + (g.read[id] ? '✅ Padh liya' : '☐ Padh liya mark karo') + '</button>' +
      '<button type="button" class="btn ' + (g.fav[id] ? '' : 'secondary') + '" onclick="ngFav(\'' + id + '\')">' + (g.fav[id] ? '⭐ Saved' : '☆ Save') + '</button></div>';

    h += '<div class="ng-sec" style="--s:244,63,94"><h4>🔥 Kadwa Sach</h4><p class="ng-big">' + F(ch.truth) + '</p></div>';

    if (nSigns) {
      h += '<div class="ng-sec" style="--s:245,158,11"><h4>👀 Pehchano — kya ye tumhare saath hota hai? (tap karke tick karo)</h4>' +
        ch.signs.map(function (s, k) {
          return '<button type="button" class="ng-sign' + (ticks.indexOf(k) > -1 ? ' on' : '') + '" onclick="ngTick(\'' + id + '\',' + k + ')"><span class="bx">✔</span><span>' + F(s) + '</span></button>';
        }).join('') + (verdict ? '<div class="ng-verdict">' + E(verdict) + '</div>' : '') + '</div>';
    }

    if (ch.why && ch.why.length) {
      h += '<div class="ng-sec" style="--s:56,189,248"><h4>🧠 Kyun hota hai</h4>' + ch.why.map(function (w) { return '<p>' + F(w) + '</p>'; }).join('') + '</div>';
    }

    if (ch.note) h += '<div class="ng-note">' + F(ch.note) + '</div>';

    if (ch.fix && ch.fix.length) {
      h += '<div class="ng-sec" style="--s:34,197,94"><h4>🛠️ Solution — step by step</h4>' +
        ch.fix.map(function (f, k) { return '<div class="ng-step"><div class="n">' + (k + 1) + '</div><div><b>' + E(f.t) + '</b><div>' + F(f.d) + '</div></div></div>'; }).join('') + '</div>';
    }

    if (ch.donts && ch.donts.length) {
      h += '<div class="ng-sec" style="--s:236,72,153"><h4>🚫 Ye galtiyan mat karna</h4>' + ch.donts.map(function (d) { return '<div class="ng-dont"><span>✖</span><span>' + F(d) + '</span></div>'; }).join('') + '</div>';
    }

    if (ch.track) h += '<div class="ng-sec" style="--s:139,92,246"><h4>📏 Track this (sirf ek metric)</h4><p>' + F(ch.track) + '</p></div>';

    if (ch.rule) h += '<div class="ng-rule"><small>⚔ GOLDEN RULE</small><b>' + E(ch.rule) + '</b></div>';

    if (ch.mission) {
      h += '<div class="ng-bar"><button type="button" class="btn" onclick="ngMission(\'' + id + '\')">➕ Aaj ke mission me daalo</button></div>' +
        '<div class="muted" style="font-size:11.5px;line-height:1.7;text-align:center;margin-top:-4px">“' + E(ch.mission.text) + '”</div>';
    }

    var prev = chs[i - 1], next = chs[i + 1];
    h += '<div class="ng-pn">' +
      (prev ? '<button type="button" class="btn secondary" onclick="ngNav(-1)">← ' + E(prev.emoji) + ' Pichhla</button>' : '<span style="flex:1"></span>') +
      (next ? '<button type="button" class="btn secondary" onclick="ngNav(1)">Agla ' + E(next.emoji) + ' →</button>' : '<button type="button" class="btn secondary" onclick="ngClose()">Sab chapters ✓</button>') + '</div>';
    return h;
  }

  /* ---------------------------------------------------------------- LEAK TEST */
  function testHTML() {
    var g = G(), Q = D().quiz || [], a = (g.quiz && g.quiz.a) || {}, done = Object.keys(a).length;
    var qr = quizResult(), chs = chapters();
    var h = head('🧪 Leak Test', Q.length + ' SAWAAL · 5 MINUTE', '139,92,246');
    h += '<div class="ng-box" style="--c:139,92,246"><p>Har statement ko <b>honestly</b> rate karo — “kaisa dikhna chahta hoon” nahi, “asal me kaisa hoon.” Koi dekh nahi raha. Test ke end me tumhare top leaks dikhenge aur seedha wahi chapter khulega jo tumhe sabse zyada chahiye.</p>' +
      '<div class="ng-prog"><span style="width:' + Math.round(done / Math.max(1, Q.length) * 100) + '%"></span></div><small class="muted">' + done + '/' + Q.length + ' jawab diye</small></div>';

    if (qr) {
      var tops = qr.sorted.filter(function (r) { return r.s > 0; }).slice(0, 3);
      var verdict = qr.avg >= 2
        ? 'Seedha bolun? Tumhara system kai jagah se leak kar raha hai. Ye normal hai — par ab “aur mehnat” ka time nahi, “ek-ek leak band karne” ka time hai. Neeche ke top 3 me se sirf ek chapter chuno aur 7 din uska ek step test karo.'
        : qr.avg >= 1.2
          ? 'Kuch bade leaks hain, baaki theek-thaak. Achhi baat: sab kuch fix karne ki zaroorat nahi — top leaks pe focus karo, farak jaldi dikhega.'
          : 'Ya to tum kaafi strong ho, ya thoda comfortable jawab de rahe ho. Dono me ek hi cheez kaam aati hai: apne last 3 mocks ka data dekho aur check karo ki ye jawab wahan se match karte hain ya nahi.';
      h += '<div class="ng-sec" style="--s:244,63,94;margin-top:14px"><h4>🎯 Tumhara result — Honesty Score ' + qr.avg.toFixed(1) + '/3</h4><p>' + E(verdict) + '</p>' +
        (tops.length ? '<div style="margin-top:10px"><b style="font-size:12px;letter-spacing:1px">TOP LEAKS — pehle inhe padho</b>' + tops.map(function (r) {
          var ch = chs.find(function (c) { return c.id === r.ch; }); if (!ch) return '';
          return '<button type="button" class="ng-leak" style="--c:' + LEVEL_C[r.s] + '" onclick="ngOpen(\'' + ch.id + '\')"><b>' + ch.emoji + ' ' + E(ch.title) + '</b><div class="bar"><i style="width:' + Math.round(r.s / 3 * 100) + '%"></i></div><small>' + LEVELS[r.s] + ' · chapter kholo →</small></button>';
        }).join('') + '</div>' : '<p style="margin-top:8px">Sab kuch “Kabhi nahi”? Mock data se verify karo — ye shayad hi sach ho.</p>') +
        '<div class="ng-bar" style="margin-bottom:0"><button type="button" class="btn secondary" onclick="ngOpen(\'burnout\')">🫂 Jab sab bhaari lage</button><button type="button" class="btn secondary" onclick="ngQuizReset()">↺ Test dobara do</button></div></div>';
    }

    var list = Q.map(function (q, i) {
      var ans = a[i];
      return '<div class="ng-q' + (ans != null ? ' done' : '') + '"><p><span>Q' + pad(i + 1) + '</span>' + E(q.q) + '</p><div class="ng-opts">' +
        LEVELS.map(function (l, v) { return '<button type="button" class="ng-opt' + (ans === v ? ' on' : '') + '" style="--c:' + LEVEL_C[v] + '" onclick="ngAns(' + i + ',' + v + ')">' + l + '</button>'; }).join('') + '</div></div>';
    }).join('');
    h += qr ? '<details class="ng-det" style="--c:139,92,246"><summary><em>📝</em><span>Jawab dekho / badlo<small>Kisi bhi sawal ka jawab badal sakte ho</small></span></summary><div class="in">' + list + '</div></details>' : list;
    return h;
  }

  /* ---------------------------------------------------------------- SYSTEMS */
  function tableHTML(t, c) {
    return '<div class="ng-tbl" style="--c:' + c + '"><table><thead><tr>' + t.head.map(function (x) { return '<th>' + E(x).toUpperCase() + '</th>'; }).join('') + '</tr></thead><tbody>' +
      t.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + F(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function systemsHTML() {
    var S = D().systems || [];
    var h = head('🗓️ Systems — repeatable operating system', 'DAILY · WEEKLY · RESET', '34,211,238') +
      '<div class="ng-box" style="--c:34,211,238"><p>Goal ek <b>sundar plan</b> nahi hai. Goal <b>visible feedback</b> hai. Neeche ke systems chhote hain — kyunki jo system tum mahino tak chala sako wahi kaam ka hai.</p></div>';
    h += S.map(function (s, i) {
      return '<details class="ng-det" style="--c:' + s.c + '"' + (i === 0 ? ' open' : '') + '><summary><em>' + s.e + '</em><span>' + E(s.t) + '</span></summary><div class="in">' +
        (s.intro ? '<p class="intro">' + F(s.intro) + '</p>' : '') +
        (s.table ? tableHTML(s.table, s.c) : '') +
        (s.list ? '<ul>' + s.list.map(function (x) { return '<li>' + F(x) + '</li>'; }).join('') + '</ul>' : '') +
        (s.rule ? '<div class="rl">⚔ ' + F(s.rule) + '</div>' : '') + '</div></details>';
    }).join('');
    return h;
  }

  /* ---------------------------------------------------------------- SOS */
  function sosHTML() {
    var s = D().sos || {}, card = s.card || { steps: [] };
    var h = head('🆘 SOS Room', 'JAB TURANT KUCH CHAHIYE', '239,68,68');
    h += '<div class="ng-sos"><h2>🚨 ' + E(card.title) + '</h2><p class="muted" style="font-size:13px;line-height:1.7">Focus toot jaaye ya urge aaye — har chapter ke rules yaad karne ki zaroorat nahi. Bas ye 4 step.</p>' +
      '<div class="ng-sosrow">' + card.steps.map(function (x, i) { return '<div><b>' + (i + 1) + '. ' + E(x.k) + '</b><p>' + F(x.d) + '</p></div>'; }).join('') + '</div>' +
      '<div class="ng-emerg">' + E(card.sentence) + '</div></div>';

    h += head('Situation chuno', '7 RECOVERY PROTOCOLS', '245,158,11');
    h += (s.rooms || []).map(function (r) {
      return '<details class="ng-det" style="--c:' + r.c + '"><summary><em>' + r.e + '</em><span>' + E(r.t) + '</span></summary><div class="in"><ol>' + r.steps.map(function (x) { return '<li>' + F(x) + '</li>'; }).join('') + '</ol></div></details>';
    }).join('');

    h += head('🌙 Daily 5-minute audit', 'RAAT KO · SONE SE PEHLE', '139,92,246');
    h += '<div class="ng-box" style="--c:139,92,246"><div class="ng-audit">' + (s.audit || []).map(E).join('\n') + '</div><p class="muted" style="font-size:12px;margin-top:8px">Kaagaz/notes me copy karke bharo. 5 minute, bas.</p></div>';

    h += '<div class="ng-box" style="--c:34,197,94;margin-top:16px"><p><b>🫂 Agar ye sab “sirf study problem” se zyada bhaari lag raha hai</b> — kai hafton se udaasi, neend/bhookh me badlav, ya roz ke kaam manage nahi ho rahe — to kisi bharose ke insaan, counsellor ya doctor se baat karo. India me Tele-MANAS: <b>14416</b> (free, 24x7). Khud ko nuksaan pahunchane ke vichar aayein to turant kisi apne ko batao aur <b>112</b> ya nazdiki hospital se sampark karo.</p>' +
      '<div class="ng-bar" style="margin-bottom:0"><button type="button" class="btn secondary" onclick="ngOpen(\'burnout\')">🫂 Chapter padho</button></div></div>';
    return h;
  }

  /* ---------------------------------------------------------------- TOOLKIT */
  function toolkitHTML() {
    var T = D().toolkit || [];
    return head('🧰 Life Toolkit', 'NEET KE BAHAR BHI KAAM AANE WALA', '34,211,238') +
      '<div class="ng-box" style="--c:34,211,238"><p>Ek student ko sirf marks nahi — <b>ek achha insaan banne ke tools</b> bhi chahiye. Ye chhote cards hain: roz nahi, jab zaroorat ho tab kholo.</p></div>' +
      T.map(function (t) {
        return '<details class="ng-det" style="--c:' + t.c + '"><summary><em>' + t.e + '</em><span>' + E(t.t) + (t.sub ? '<small>' + E(t.sub) + '</small>' : '') + '</span></summary><div class="in"><ul>' + t.pts.map(function (x) { return '<li>' + F(x) + '</li>'; }).join('') + '</ul></div></details>';
      }).join('');
  }

  /* ---------------------------------------------------------------- VIEW */
  window.guideView = function () {
    try { title('NEET Playbook'); } catch (_) {}
    injectCSS();
    var body;
    try {
      if (openId) body = readerHTML(openId);
      else body = ({ home: homeHTML, chapters: chaptersHTML, test: testHTML, systems: systemsHTML, sos: sosHTML, toolkit: toolkitHTML }[tab] || homeHTML)();
    } catch (e) {
      console.error('NEET Playbook render error', e);
      body = '<div class="ng-box"><p>Playbook load nahi ho paya: ' + E(String(e && e.message || e)) + '</p></div>';
    }
    if (!chapters().length) body = '<div class="ng-box"><p>Playbook ka content load nahi hua. Page refresh karke dekho (guide-content-a.js / guide-content-b.js files check karo).</p></div>';
    return '<div class="ng-wrap">' + tabsHTML() + body + '</div>';
  };

  /* ---------------------------------------------------------------- actions */
  window.ngGo = function (t) { tab = t; openId = null; rr(true); };
  window.ngPart = function (p) { partF = p; rr(); };
  window.ngPartGo = function (p) { partF = p; tab = 'chapters'; openId = null; rr(true); };
  window.ngOpen = function (id) { openId = id; rr(true); };
  window.ngClose = function () { openId = null; if (tab === 'home') tab = 'chapters'; rr(true); };
  window.ngNav = function (d) {
    var chs = chapters(), i = chapterIndex(openId) + d;
    if (i >= 0 && i < chs.length) { openId = chs[i].id; rr(true); }
  };
  window.ngRead = function (id) { var g = G(); if (g.read[id]) delete g.read[id]; else g.read[id] = Date.now(); persist(); rr(); };
  window.ngFav = function (id) { var g = G(); if (g.fav[id]) delete g.fav[id]; else g.fav[id] = 1; persist(); rr(); };
  window.ngTick = function (id, k) {
    var g = G(), t = g.ticks[id] || [], at = t.indexOf(k);
    if (at > -1) t.splice(at, 1); else t.push(k);
    g.ticks[id] = t; persist(); rr();
  };
  window.ngAns = function (i, v) {
    var g = G(); g.quiz = g.quiz || { a: {} }; g.quiz.a = g.quiz.a || {};
    var wasDone = quizResult() != null;
    g.quiz.a[i] = v; g.quiz.ts = Date.now(); persist();
    var nowDone = quizResult() != null;
    rr(!wasDone && nowDone);
  };
  window.ngQuizReset = function () {
    if (!confirm('Leak Test ke saare jawab hata ke dobara dena hai?')) return;
    var g = G(); g.quiz = null; persist(); rr(true);
  };
  window.ngMission = function (id) {
    var ch = chapters().find(function (c) { return c.id === id; });
    if (!ch || !ch.mission) return;
    try {
      var m = ch.mission, d = today();
      db.tasks = db.tasks || [];
      var exists = db.tasks.some(function (t) { return !t.done && t.date === d && t.text === m.text; });
      if (exists) { toast('Ye mission aaj ke liye pehle se hai.'); return; }
      db.tasks.push({ id: crypto.randomUUID(), date: d, text: m.text, subject: m.sub || 'General', stage: 'today', missionType: m.type || 'Practice', difficulty: 'medium', done: false, focusMins: 30, source: 'playbook' });
      save();
      toast('Mission add ho gaya ✅ ' + m.text);
    } catch (e) { console.warn('ngMission', e); toast('Mission add nahi ho paya.'); }
  };
})();
