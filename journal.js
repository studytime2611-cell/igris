/**
 * IGRIS Journal — Living Memory Universe
 * Self-contained module. Integrates via navigate('journal') + render patch.
 * Storage: localStorage key igris-journal-v1 (does not touch main NEET db).
 */
(function (global) {
  'use strict';

  const JKEY = 'igris-journal-v1';
  const JVER = 1;

  const CATEGORIES = [
    'Personal Thoughts', 'Memories', 'Dreams', 'Goals', 'Psychology',
    'Life Lessons', 'Ideas', 'NEET Journey', 'Gratitude', 'Custom'
  ];
  const MOODS = [
    { id: 'happy', emoji: '😊', label: 'Happy' },
    { id: 'calm', emoji: '😌', label: 'Calm' },
    { id: 'motivated', emoji: '💪', label: 'Motivated' },
    { id: 'excited', emoji: '✨', label: 'Excited' },
    { id: 'neutral', emoji: '😐', label: 'Neutral' },
    { id: 'tired', emoji: '😴', label: 'Tired' },
    { id: 'stressed', emoji: '😣', label: 'Stressed' },
    { id: 'sad', emoji: '😔', label: 'Sad' },
    { id: 'reflective', emoji: '🪞', label: 'Reflective' }
  ];
  const STAR_COLORS = ['#c4b5fd', '#a78bfa', '#818cf8', '#67e8f9', '#6ee7b7', '#fcd34d', '#fb923c', '#f9a8d4', '#e9d5ff', '#93c5fd'];
  const FOLDER_ICONS = ['📁', '💜', '🧠', '📖', '🎯', '🌱', '💡', '🪞', '📚', '⭐', '🌙', '🔥'];
  const DIARY_TYPES = ['Daily Diary', 'Personal Journal', 'Life Reflections', 'NEET Journey', 'Psychology Notes', 'Gratitude Journal', 'Custom'];
  const REFLECT_TPL = [
    'What did I learn today?',
    'What was on my mind?',
    'What did I understand about myself?',
    'What could I do differently?',
    'What am I grateful for?'
  ];

  // ── State ──────────────────────────────────────────────
  let jdb = null;
  let jTab = 'home'; // home | universe | diary | notes | calendar | mind | memories | mood | search
  let jEditor = null; // { mode, id, draft }
  let jFolderId = null;
  let jCalCursor = new Date();
  let jCalSel = null;
  let jSearchQ = '';
  let jSearchFilters = { fav: false, mood: '', cat: '' };
  let jStarSel = null;
  let jConnMode = false;
  let jConnFrom = null;
  let gal = { camX: 0, camY: 0, zoom: 1, dragging: false, lastX: 0, lastY: 0, anim: 0, raf: 0, needsDraw: true, pointers: new Map(), pinchDist: 0, bound: false, lastTap: 0, meteors: [], nextMeteorAt: 0 };
  let galCanvas = null;
  let galCtx = null;
  let reducedMotion = false;

  try {
    reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (_) {}

  // ── Storage ────────────────────────────────────────────
  function jSeed() {
    return {
      v: JVER,
      entries: [],      // diary / journal entries
      notes: [],        // folder notes
      folders: [
        { id: uid(), name: 'Personal Life', icon: '💜', color: '#a78bfa', parent: null, pinned: false, updatedAt: Date.now() },
        { id: uid(), name: 'NEET Journey', icon: '🎯', color: '#818cf8', parent: null, pinned: true, updatedAt: Date.now() },
        { id: uid(), name: 'Ideas', icon: '💡', color: '#fcd34d', parent: null, pinned: false, updatedAt: Date.now() },
        { id: uid(), name: 'Self Reflection', icon: '🪞', color: '#67e8f9', parent: null, pinned: false, updatedAt: Date.now() }
      ],
      stars: [],        // universe stars
      connections: [],  // { id, a, b }
      constellations: [], // { id, name, color, starIds[], desc }
      moods: {},        // dateISO -> { mood, note }
      memories: [],     // photo/memory items
      milestones: [],
      settings: { lockEnabled: false, lockPin: '', defaultType: 'Daily Diary' },
      recentSearch: []
    };
  }

  function uid() {
    try { return crypto.randomUUID(); } catch (_) { return 'j' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  }

  function jLoad() {
    try {
      const raw = localStorage.getItem(JKEY);
      if (!raw) { jdb = jSeed(); jSave(); return jdb; }
      const p = JSON.parse(raw);
      const s = jSeed();
      jdb = {
        v: JVER,
        entries: Array.isArray(p.entries) ? p.entries : [],
        notes: Array.isArray(p.notes) ? p.notes : [],
        folders: Array.isArray(p.folders) && p.folders.length ? p.folders : s.folders,
        stars: Array.isArray(p.stars) ? p.stars : [],
        connections: Array.isArray(p.connections) ? p.connections : [],
        constellations: Array.isArray(p.constellations) ? p.constellations : [],
        moods: p.moods && typeof p.moods === 'object' ? p.moods : {},
        memories: Array.isArray(p.memories) ? p.memories : [],
        milestones: Array.isArray(p.milestones) ? p.milestones : [],
        settings: Object.assign(s.settings, p.settings || {}),
        recentSearch: Array.isArray(p.recentSearch) ? p.recentSearch : []
      };
      return jdb;
    } catch (e) {
      console.warn('journal load', e);
      jdb = jSeed();
      return jdb;
    }
  }

  function jSave() {
    try {
      localStorage.setItem(JKEY, JSON.stringify(jdb));
    } catch (e) {
      if (typeof toast === 'function') toast('Journal save failed — storage full?');
      console.warn(e);
    }
  }

  function ensureDb() {
    if (!jdb) jLoad();
    return jdb;
  }

  // ── Helpers ────────────────────────────────────────────
  function todayISO() {
    if (typeof today === 'function') return today();
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function esc(s) {
    if (typeof global.esc === 'function') return global.esc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function stripHtml(html) {
    const d = document.createElement('div');
    d.innerHTML = html || '';
    return (d.textContent || d.innerText || '').trim();
  }

  function preview(text, n) {
    const t = stripHtml(text || '');
    return t.length > n ? t.slice(0, n) + '…' : t;
  }

  function moodEmoji(id) {
    const m = MOODS.find(x => x.id === id);
    return m ? m.emoji : '';
  }

  function fmtDate(iso) {
    if (!iso) return '';
    try {
      const [y, m, d] = iso.split('-').map(Number);
      return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    } catch (_) { return iso; }
  }

  function notify(msg) {
    if (typeof toast === 'function') toast(msg);
  }

  // ── CRUD: Entries ──────────────────────────────────────
  function entryById(id) {
    return ensureDb().entries.find(e => e.id === id);
  }

  function createEntry(partial) {
    const e = {
      id: uid(),
      type: partial.type || 'Daily Diary',
      title: (partial.title || '').trim() || 'Untitled',
      body: partial.body || '',
      date: partial.date || todayISO(),
      mood: partial.mood || '',
      tags: Array.isArray(partial.tags) ? partial.tags : [],
      favorite: !!partial.favorite,
      folderId: partial.folderId || null,
      images: Array.isArray(partial.images) ? partial.images : [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      starId: null
    };
    ensureDb().entries.unshift(e);
    jSave();
    maybeMilestone('first_entry');
    return e;
  }

  function updateEntry(id, patch) {
    const e = entryById(id);
    if (!e) return null;
    Object.assign(e, patch, { updatedAt: Date.now() });
    jSave();
    // sync linked star
    if (e.starId) {
      const st = ensureDb().stars.find(s => s.id === e.starId);
      if (st) {
        st.title = e.title;
        st.preview = preview(e.body, 80);
        st.updatedAt = Date.now();
        jSave();
      }
    }
    return e;
  }

  function deleteEntry(id) {
    const db = ensureDb();
    const e = entryById(id);
    if (!e) return;
    if (e.starId) {
      db.stars = db.stars.filter(s => s.id !== e.starId);
      db.connections = db.connections.filter(c => c.a !== e.starId && c.b !== e.starId);
      db.constellations.forEach(co => { co.starIds = (co.starIds || []).filter(x => x !== e.starId); });
    }
    db.entries = db.entries.filter(x => x.id !== id);
    jSave();
  }

  // ── Stars ──────────────────────────────────────────────
  function randomStarPos() {
    // stable-ish spread in a disk
    const a = Math.random() * Math.PI * 2;
    const r = 80 + Math.random() * 420;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.65 };
  }

  function createStarFromEntry(entryId, opts) {
    const e = entryById(entryId);
    if (!e) return null;
    if (e.starId) {
      notify('Already a star in your Universe');
      return ensureDb().stars.find(s => s.id === e.starId);
    }
    const pos = randomStarPos();
    const st = {
      id: uid(),
      entryId: e.id,
      title: e.title,
      preview: preview(e.body, 80),
      category: opts && opts.category || e.type || 'Personal Thoughts',
      color: (opts && opts.color) || STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      size: (opts && opts.size) || (0.7 + Math.random() * 0.6),
      x: pos.x,
      y: pos.y,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      milestone: false
    };
    ensureDb().stars.push(st);
    e.starId = st.id;
    jSave();
    maybeMilestone('first_star');
    gal.needsDraw = true;
    notify('⭐ Added to Universe');
    return st;
  }

  function createFreeStar(data) {
    const pos = randomStarPos();
    const st = {
      id: uid(),
      entryId: null,
      title: (data.title || 'Thought').trim(),
      preview: preview(data.body || '', 80),
      body: data.body || '',
      category: data.category || 'Personal Thoughts',
      color: data.color || STAR_COLORS[0],
      size: data.size || 1,
      x: pos.x,
      y: pos.y,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      milestone: false
    };
    ensureDb().stars.push(st);
    jSave();
    gal.needsDraw = true;
    return st;
  }

  function deleteStar(id) {
    const db = ensureDb();
    const st = db.stars.find(s => s.id === id);
    if (st && st.entryId) {
      const e = entryById(st.entryId);
      if (e) e.starId = null;
    }
    db.stars = db.stars.filter(s => s.id !== id);
    db.connections = db.connections.filter(c => c.a !== id && c.b !== id);
    db.constellations.forEach(co => { co.starIds = (co.starIds || []).filter(x => x !== id); });
    if (jStarSel === id) jStarSel = null;
    jSave();
    gal.needsDraw = true;
  }

  function toggleConnection(a, b) {
    if (!a || !b || a === b) return;
    const db = ensureDb();
    const i = db.connections.findIndex(c => (c.a === a && c.b === b) || (c.a === b && c.b === a));
    if (i >= 0) {
      db.connections.splice(i, 1);
      notify('Connection removed');
    } else {
      db.connections.push({ id: uid(), a, b });
      notify('Stars connected ✦');
      maybeMilestone('first_constellation');
    }
    jSave();
    gal.needsDraw = true;
  }

  function maybeMilestone(kind) {
    const db = ensureDb();
    if (db.milestones.some(m => m.kind === kind)) return;
    const labels = {
      first_entry: 'First journal entry',
      first_star: 'First star in the Universe',
      first_constellation: 'First constellation',
      stars_100: '100 thoughts among the stars'
    };
    if (kind === 'stars_100' && db.stars.length < 100) return;
    if (kind === 'stars_100' && db.stars.length >= 100 && db.milestones.some(m => m.kind === 'stars_100')) return;
    db.milestones.push({ id: uid(), kind, label: labels[kind] || kind, at: Date.now() });
    // special star
    if (kind === 'first_star' || kind === 'first_entry') {
      /* already created */
    }
    jSave();
  }

  // ── Galaxy canvas ──────────────────────────────────────
  function stopGalaxy() {
    if (gal.raf) cancelAnimationFrame(gal.raf);
    gal.raf = 0;
    // keep canvas ref if still in DOM; only clear ctx loop
    if (!document.getElementById('jgGalaxy')) {
      galCanvas = null;
      galCtx = null;
      gal.bound = false;
    }
  }

  function initGalaxy(canvas) {
    if (!canvas) return;
    // Reuse existing loop if same canvas already running
    if (galCanvas === canvas && gal.raf && gal.bound) {
      resizeGalaxy();
      gal.needsDraw = true;
      return;
    }
    if (gal.raf) cancelAnimationFrame(gal.raf);
    galCanvas = canvas;
    galCtx = canvas.getContext('2d', { alpha: true });
    resizeGalaxy();
    if (!gal.bound) {
      bindGalaxyInput(canvas);
      gal.bound = true;
    }
    gal.needsDraw = true;
    loopGalaxy();
  }

  function resizeGalaxy() {
    if (!galCanvas) return;
    const r = galCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(r.width * dpr));
    const h = Math.max(1, Math.floor(r.height * dpr));
    if (galCanvas.width !== w || galCanvas.height !== h) {
      galCanvas.width = w;
      galCanvas.height = h;
    }
    if (galCtx) galCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gal.needsDraw = true;
  }

  function worldToScreen(wx, wy) {
    if (!galCanvas) return { x: 0, y: 0 };
    const w = galCanvas.clientWidth, h = galCanvas.clientHeight;
    return {
      x: w / 2 + (wx - gal.camX) * gal.zoom,
      y: h / 2 + (wy - gal.camY) * gal.zoom
    };
  }

  function screenToWorld(sx, sy) {
    if (!galCanvas) return { x: 0, y: 0 };
    const w = galCanvas.clientWidth, h = galCanvas.clientHeight;
    return {
      x: gal.camX + (sx - w / 2) / gal.zoom,
      y: gal.camY + (sy - h / 2) / gal.zoom
    };
  }

  function hitStar(sx, sy) {
    const stars = ensureDb().stars;
    let best = null, bestD = 22;
    for (const st of stars) {
      const p = worldToScreen(st.x, st.y);
      const d = Math.hypot(p.x - sx, p.y - sy);
      const r = 10 + (st.size || 1) * 7 * Math.min(gal.zoom, 2.5);
      if (d < Math.max(bestD, r + 6)) {
        best = st;
        bestD = d;
      }
    }
    return best;
  }

  function drawStarShape(ctx, cx, cy, spikes, outerR, innerR) {
    let rot = -Math.PI / 2;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
  }

  function drawGalaxy(t) {
    if (!galCtx || !galCanvas) return;
    const w = galCanvas.clientWidth, h = galCanvas.clientHeight;
    if (w < 2 || h < 2) return;
    const ctx = galCtx;
    ctx.clearRect(0, 0, w, h);

    // deep space base
    ctx.fillStyle = '#06040f';
    ctx.fillRect(0, 0, w, h);

    // nebula blobs (cheap)
    const g1 = ctx.createRadialGradient(w * 0.28, h * 0.22, 0, w * 0.28, h * 0.22, w * 0.5);
    g1.addColorStop(0, 'rgba(76,29,149,0.28)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);
    const g2 = ctx.createRadialGradient(w * 0.78, h * 0.72, 0, w * 0.78, h * 0.72, w * 0.42);
    g2.addColorStop(0, 'rgba(49,46,129,0.22)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);

    // background stars — real star shapes that twinkle and slowly spin
    const TINT = ['#ffffff', '#c4b5fd', '#bae6fd', '#fde68a'];
    for (let i = 0; i < 70; i++) {
      const sx = ((i * 97 + 42) % 1000) / 1000;
      const sy = ((i * 53 + 126) % 1000) / 1000;
      const big = i % 7 === 0, mid = i % 3 === 0;
      const rad = big ? 11 : mid ? 6.5 : 3.5;
      const par = big ? 0.03 : 0.015;
      const ph = Math.abs(Math.sin((t || 0) * (big ? 0.0016 : 0.0011) + i * 1.7));
      const tw = reducedMotion ? 0.7 : 0.35 + 0.65 * ph;
      let px = (sx * w + gal.camX * par * gal.zoom) % w;
      let py = (sy * h + gal.camY * par * 0.8 * gal.zoom) % h;
      if (px < 0) px += w;
      if (py < 0) py += h;
      const col = TINT[i % 4];
      ctx.save();
      ctx.translate(px, py);
      if (!reducedMotion) ctx.rotate(((t || 0) * 0.0002 * (i % 2 ? 1 : -1)) + i);
      ctx.globalAlpha = tw * (big ? 0.95 : 0.7);
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = big ? 14 : 6;
      drawStarShape(ctx, 0, 0, 5, rad * (0.8 + 0.25 * tw), rad * 0.42);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // occasional falling stars 🌠 (not a rain)
    if (!reducedMotion) {
      const now = t || performance.now();
      if (!gal.nextMeteorAt) gal.nextMeteorAt = now + 4000 + Math.random() * 6000;
      if (now >= gal.nextMeteorAt && gal.meteors.length < 2) {
        const x = Math.random() * w * 0.85;
        const y = Math.random() * h * 0.35;
        gal.meteors.push({
          x, y,
          vx: 2.2 + Math.random() * 2.8,
          vy: 1.4 + Math.random() * 1.8,
          life: 1,
          decay: 0.012 + Math.random() * 0.01,
          len: 40 + Math.random() * 50
        });
        gal.nextMeteorAt = now + 5000 + Math.random() * 10000; // sparse
      }
      for (let i = gal.meteors.length - 1; i >= 0; i--) {
        const m = gal.meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= m.decay;
        if (m.life <= 0 || m.x > w + 40 || m.y > h + 40) {
          gal.meteors.splice(i, 1);
          continue;
        }
        const tx = m.x - m.vx * (m.len / 4);
        const ty = m.y - m.vy * (m.len / 4);
        const grad = ctx.createLinearGradient(tx, ty, m.x, m.y);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.6, 'rgba(196,181,253,' + (0.55 * m.life) + ')');
        grad.addColorStop(1, 'rgba(255,255,255,' + (0.95 * m.life) + ')');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,' + (0.9 * m.life) + ')';
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const db = ensureDb();

    // connections
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = 'rgba(196,181,253,0.4)';
    for (const c of db.connections) {
      const a = db.stars.find(s => s.id === c.a);
      const b = db.stars.find(s => s.id === c.b);
      if (!a || !b) continue;
      const pa = worldToScreen(a.x, a.y);
      const pb = worldToScreen(b.x, b.y);
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
    }

    // stars (5-point star shape ⭐)
    for (const st of db.stars) {
      const p = worldToScreen(st.x, st.y);
      if (p.x < -50 || p.y < -50 || p.x > w + 50 || p.y > h + 50) continue;
      const r = (7 + (st.size || 1) * 6) * Math.min(gal.zoom, 2.4);
      const tw = reducedMotion ? 1 : 0.78 + 0.22 * Math.sin((t || 0) * 0.002 + st.x * 0.01);
      const selected = jStarSel === st.id;
      const col = st.color || '#e9d5ff';

      // soft glow disc behind star
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.4);
      glow.addColorStop(0, col + 'bb');
      glow.addColorStop(0.45, col + '33');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.globalAlpha = 0.7 * tw;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 3.4, 0, Math.PI * 2);
      ctx.fill();

      // star polygon
      ctx.globalAlpha = 1;
      drawStarShape(ctx, p.x, p.y, 5, r, r * 0.42);
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = selected ? 18 : 10;
      ctx.fill();
      ctx.shadowBlur = 0;

      // bright core
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      drawStarShape(ctx, p.x, p.y, 5, r * 0.38, r * 0.16);
      ctx.fill();

      if (selected) {
        ctx.strokeStyle = 'rgba(255,255,255,0.95)';
        ctx.lineWidth = 1.8;
        drawStarShape(ctx, p.x, p.y, 5, r + 5, (r + 5) * 0.42);
        ctx.stroke();
      }

      if (gal.zoom > 0.85 && st.title) {
        ctx.globalAlpha = Math.min(1, (gal.zoom - 0.7) * 2);
        ctx.fillStyle = 'rgba(230,228,245,0.95)';
        ctx.font = '11px Manrope, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(st.title).slice(0, 26), p.x, p.y + r + 16);
        ctx.globalAlpha = 1;
      }
    }
  }

  function loopGalaxy(ts) {
    if (!galCanvas || !document.getElementById('jgGalaxy')) {
      gal.raf = 0;
      return;
    }
    gal.anim = ts || 0;
    // always draw lightly so pan feels live; cheap enough at 90 bg stars
    drawGalaxy(gal.anim);
    gal.needsDraw = false;
    gal.raf = requestAnimationFrame(loopGalaxy);
  }

  function pointerPos(e, canvas) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function pinchDistance() {
    const pts = [...gal.pointers.values()];
    if (pts.length < 2) return 0;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }

  function pinchCenter() {
    const pts = [...gal.pointers.values()];
    if (pts.length < 2) return null;
    return { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
  }

  function updateStarPanelDOM() {
    const host = document.getElementById('jgStarPanelHost');
    if (!host) return;
    host.innerHTML = starPanelHTML();
  }

  function selectStar(id, fullRender) {
    jStarSel = id || null;
    gal.needsDraw = true;
    if (fullRender) keepJournalRender();
    else updateStarPanelDOM();
  }

  function bindGalaxyInput(canvas) {
    // Avoid double-binding
    if (canvas.dataset.jgBound === '1') return;
    canvas.dataset.jgBound = '1';

    const onPointerDown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      const p = pointerPos(e, canvas);
      gal.pointers.set(e.pointerId, p);
      if (gal.pointers.size === 1) {
        gal.dragging = true;
        gal.lastX = p.x;
        gal.lastY = p.y;
        gal._moved = false;
        canvas.parentElement && canvas.parentElement.classList.add('panning');
      } else if (gal.pointers.size === 2) {
        gal.dragging = false;
        gal.pinchDist = pinchDistance();
      }
      e.preventDefault();
    };

    const onPointerMove = (e) => {
      if (!gal.pointers.has(e.pointerId)) return;
      const p = pointerPos(e, canvas);
      gal.pointers.set(e.pointerId, p);

      if (gal.pointers.size === 2) {
        const dist = pinchDistance();
        const center = pinchCenter();
        if (gal.pinchDist > 0 && center) {
          const before = screenToWorld(center.x, center.y);
          const factor = dist / gal.pinchDist;
          gal.zoom = Math.max(0.35, Math.min(4, gal.zoom * factor));
          const after = screenToWorld(center.x, center.y);
          gal.camX += before.x - after.x;
          gal.camY += before.y - after.y;
          gal.pinchDist = dist;
          gal.needsDraw = true;
        }
      } else if (gal.dragging && gal.pointers.size === 1) {
        const dx = p.x - gal.lastX;
        const dy = p.y - gal.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 4) gal._moved = true;
        gal.camX -= dx / gal.zoom;
        gal.camY -= dy / gal.zoom;
        gal.lastX = p.x;
        gal.lastY = p.y;
        gal.needsDraw = true;
      }
      e.preventDefault();
    };

    const onPointerUp = (e) => {
      const p = pointerPos(e, canvas);
      const wasPinch = gal.pointers.size >= 2;
      gal.pointers.delete(e.pointerId);
      if (gal.pointers.size < 2) gal.pinchDist = 0;
      if (gal.pointers.size === 0) {
        canvas.parentElement && canvas.parentElement.classList.remove('panning');
        if (gal.dragging && !gal._moved && !wasPinch) {
          const hit = hitStar(p.x, p.y);
          if (jConnMode && hit) {
            if (!jConnFrom) {
              jConnFrom = hit.id;
              selectStar(hit.id, false);
              notify('Tap another star to connect');
            } else {
              toggleConnection(jConnFrom, hit.id);
              jConnFrom = null;
              jConnMode = false;
              selectStar(hit.id, true);
            }
          } else if (hit) {
            selectStar(hit.id, false);
          } else {
            selectStar(null, false);
          }
        }
        gal.dragging = false;
      } else if (gal.pointers.size === 1) {
        const only = [...gal.pointers.values()][0];
        gal.dragging = true;
        gal.lastX = only.x;
        gal.lastY = only.y;
        gal._moved = true;
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown, { passive: false });
    canvas.addEventListener('pointermove', onPointerMove, { passive: false });
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('lostpointercapture', onPointerUp);

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const p = pointerPos(e, canvas);
      const before = screenToWorld(p.x, p.y);
      const factor = e.deltaY > 0 ? 0.88 : 1.12;
      gal.zoom = Math.max(0.35, Math.min(4, gal.zoom * factor));
      const after = screenToWorld(p.x, p.y);
      gal.camX += before.x - after.x;
      gal.camY += before.y - after.y;
      gal.needsDraw = true;
    }, { passive: false });

    // prevent browser gestures stealing the canvas
    canvas.style.touchAction = 'none';
  }

  function focusStar(id) {
    const st = ensureDb().stars.find(s => s.id === id);
    if (!st) return;
    gal.camX = st.x;
    gal.camY = st.y;
    gal.zoom = Math.max(gal.zoom, 1.5);
    jStarSel = id;
    gal.needsDraw = true;
    jTab = 'universe';
    keepJournalRender();
  }

  function resetGalaxyView() {
    gal.camX = 0;
    gal.camY = 0;
    gal.zoom = 1;
    gal.needsDraw = true;
  }

  // ── Editor ─────────────────────────────────────────────
  function openEditor(opts) {
    jEditor = {
      mode: opts.mode || 'entry', // entry | note | star
      id: opts.id || null,
      draft: Object.assign({
        title: '',
        body: '',
        type: 'Daily Diary',
        date: todayISO(),
        mood: '',
        tags: [],
        favorite: false,
        folderId: jFolderId,
        category: 'Personal Thoughts',
        color: STAR_COLORS[0],
        addToUniverse: false
      }, opts.draft || {})
    };
    if (opts.id && opts.mode === 'entry') {
      const e = entryById(opts.id);
      if (e) {
        jEditor.draft = {
          title: e.title,
          body: e.body,
          type: e.type,
          date: e.date,
          mood: e.mood || '',
          tags: (e.tags || []).slice(),
          favorite: !!e.favorite,
          folderId: e.folderId,
          category: e.type,
          color: STAR_COLORS[0],
          addToUniverse: !!e.starId
        };
      }
    }
    if (opts.id && opts.mode === 'note') {
      const n = ensureDb().notes.find(x => x.id === opts.id);
      if (n) jEditor.draft = Object.assign(jEditor.draft, { title: n.title, body: n.body, folderId: n.folderId, favorite: !!n.favorite, tags: n.tags || [] });
    }
    keepJournalRender();
    setTimeout(() => {
      const el = document.getElementById('jgEditBody');
      if (el) el.focus();
    }, 50);
  }

  function closeEditor(noSave) {
    if (jEditor && !noSave) { try { window.jgAutoNow(); } catch (e) { console.warn(e); } }
    jEditor = null;
    keepJournalRender();
  }

  function saveEditor(silent) {
    if (!jEditor) return;
    const titleEl = document.getElementById('jgEditTitle');
    const bodyEl = document.getElementById('jgEditBody');
    const title = (titleEl && titleEl.value || jEditor.draft.title || '').trim() || 'Untitled';
    const body = bodyEl ? bodyEl.innerHTML : jEditor.draft.body;
    const d = jEditor.draft;
    const rawTitle = (titleEl && titleEl.value || jEditor.draft.title || '').trim();
    if (silent && !rawTitle && !stripHtml(body) && !/data-jf|<img/.test(body)) return;

    if (jEditor.mode === 'star') {
      if (jEditor.id) {
        const st = ensureDb().stars.find(s => s.id === jEditor.id);
        if (st) {
          st.title = title;
          st.body = stripHtml(body);
          st.preview = preview(body, 80);
          st.category = d.category;
          st.color = d.color;
          st.updatedAt = Date.now();
          jSave();
        }
      } else {
        const ns = createFreeStar({ title, body: stripHtml(body), category: d.category, color: d.color });
        if (ns && ns.id) jEditor.id = ns.id;
      }
      if (!silent) { notify('Star saved ⭐'); closeEditor(true); } else savedMark();
      return;
    }

    if (jEditor.mode === 'note') {
      const db = ensureDb();
      if (jEditor.id) {
        const n = db.notes.find(x => x.id === jEditor.id);
        if (n) {
          n.title = title;
          n.body = body;
          n.folderId = d.folderId;
          n.favorite = !!d.favorite;
          n.updatedAt = Date.now();
        }
      } else {
        const nn = {
          id: uid(),
          title,
          body,
          folderId: d.folderId || null,
          favorite: !!d.favorite,
          tags: d.tags || [],
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        db.notes.unshift(nn);
        jEditor.id = nn.id;
      }
      jSave();
      if (!silent) { notify('Note saved'); closeEditor(true); } else savedMark();
      return;
    }

    // entry
    let entry;
    if (jEditor.id) {
      entry = updateEntry(jEditor.id, {
        title, body, type: d.type, date: d.date, mood: d.mood,
        tags: d.tags, favorite: d.favorite, folderId: d.folderId
      });
    } else {
      entry = createEntry({
        title, body, type: d.type, date: d.date, mood: d.mood,
        tags: d.tags, favorite: d.favorite, folderId: d.folderId
      });
    }
    if (entry) jEditor.id = entry.id;
    if (d.addToUniverse && entry && !entry.starId) {
      createStarFromEntry(entry.id, { category: d.type, color: d.color });
    }
    if (!silent) { notify('Entry saved ✨'); closeEditor(true); } else savedMark();
  }
  function savedMark() { const el = document.getElementById('jgSaveState'); if (el) el.textContent = 'Saved ✓'; }

  function execFmt(cmd, val) {
    try { document.execCommand(cmd, false, val || null); } catch (_) {}
    const body = document.getElementById('jgEditBody');
    if (body) body.focus();
  }

  // ── Folders ────────────────────────────────────────────
  function createFolder(name) {
    const f = {
      id: uid(),
      name: (name || 'New Folder').trim(),
      icon: FOLDER_ICONS[Math.floor(Math.random() * FOLDER_ICONS.length)],
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      parent: null,
      pinned: false,
      updatedAt: Date.now()
    };
    ensureDb().folders.push(f);
    jSave();
    return f;
  }

  function deleteFolder(id) {
    const db = ensureDb();
    db.folders = db.folders.filter(f => f.id !== id);
    db.notes.forEach(n => { if (n.folderId === id) n.folderId = null; });
    if (jFolderId === id) jFolderId = null;
    jSave();
  }

  // ── Mood ───────────────────────────────────────────────
  function setMood(date, moodId, note) {
    ensureDb().moods[date] = { mood: moodId, note: note || '', at: Date.now() };
    jSave();
  }

  // ── Search ─────────────────────────────────────────────
  function searchAll(q) {
    q = (q || '').trim().toLowerCase();
    if (!q) return [];
    const db = ensureDb();
    const out = [];
    db.entries.forEach(e => {
      const hay = (e.title + ' ' + stripHtml(e.body) + ' ' + (e.tags || []).join(' ') + ' ' + e.type).toLowerCase();
      if (hay.includes(q)) out.push({ kind: 'entry', id: e.id, title: e.title, date: e.date, preview: preview(e.body, 100) });
    });
    db.notes.forEach(n => {
      const hay = (n.title + ' ' + stripHtml(n.body)).toLowerCase();
      if (hay.includes(q)) out.push({ kind: 'note', id: n.id, title: n.title, date: '', preview: preview(n.body, 100) });
    });
    db.stars.forEach(s => {
      const hay = (s.title + ' ' + (s.preview || '') + ' ' + s.category).toLowerCase();
      if (hay.includes(q)) out.push({ kind: 'star', id: s.id, title: s.title, date: '', preview: s.preview || '' });
    });
    return out.slice(0, 50);
  }

  // ── On This Day ────────────────────────────────────────
  function onThisDay() {
    const t = todayISO();
    const md = t.slice(5); // MM-DD
    const db = ensureDb();
    return db.entries.filter(e => e.date && e.date.slice(5) === md && e.date !== t);
  }

  // ── Stats ──────────────────────────────────────────────
  function universeStats() {
    const db = ensureDb();
    const catCount = {};
    db.stars.forEach(s => { catCount[s.category] = (catCount[s.category] || 0) + 1; });
    const topCat = Object.entries(catCount).sort((a, b) => b[1] - a[1])[0];
    return {
      stars: db.stars.length,
      entries: db.entries.length,
      constellations: db.constellations.length,
      connections: db.connections.length,
      notes: db.notes.length,
      memories: db.memories.length,
      topCategory: topCat ? topCat[0] : '—'
    };
  }

  // ── Render helpers ─────────────────────────────────────
  function keepJournalRender() {
    if (typeof render === 'function') render();
  }

  function editorHTML() {
    if (!jEditor) return '';
    const d = jEditor.draft;
    const isStar = jEditor.mode === 'star';
    return `<div class="jg-editor-overlay" id="jgEditorOverlay" onclick="if(event.target===this)window.jgCloseEditor()">
      <div class="jg-editor" role="dialog" aria-label="Journal editor">
        <div class="jg-editor-head">
          <b>${isStar ? '✦ Write a Star' : jEditor.mode === 'note' ? '📝 Note' : '📖 Journal Entry'}</b>
          <div class="actions">
            <span class="jg-autosave" id="jgAutoHint">Draft</span>
            <span id="jgSaveState" class="jg-savestate">Auto-save on</span><button type="button" class="icon-btn" onclick="window.jgCloseEditor()">×</button>
          </div>
        </div>
        <div class="jg-toolbar">
          <button type="button" onclick="window.jgFmt('bold')" title="Bold"><b>B</b></button>
          <button type="button" onclick="window.jgFmt('italic')" title="Italic"><i>I</i></button>
          <button type="button" onclick="window.jgFmt('underline')" title="Underline"><u>U</u></button>
          ${isStar ? '' : `<button type="button" onclick="window.jgMark();document.getElementById('jgFile').click()">📎 File</button><button type="button" onmousedown="event.preventDefault()" onclick="window.jgLink()">🔗 Link</button><input type="file" id="jgFile" multiple hidden onchange="window.jgAttach(this)">`}
          <button type="button" onclick="window.jgFmt('insertUnorderedList')">• List</button>
          <button type="button" onclick="window.jgFmt('insertOrderedList')">1. List</button>
          <button type="button" onclick="window.jgFmt('formatBlock','H3')">H</button>
        </div>
        <div class="jg-editor-body">
          <input name="title" id="jgEditTitle" oninput="window.jgKeep('title',this.value)" value="${esc(d.title)}" placeholder="Title…">
          <div id="jgEditBody" oninput="window.jgKeep('body',this.innerHTML)" contenteditable="true" data-placeholder="Write freely…">${d.body || ''}</div>
          <div style="margin-top:14px">
            ${!isStar && jEditor.mode !== 'note' ? `
              <div class="field"><label>Type</label>
                <select id="jgEditType">${DIARY_TYPES.map(t => `<option value="${esc(t)}" ${d.type === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
              </div>
              <div class="form-grid">
                <div class="field"><label>Date</label><input type="date" id="jgEditDate" value="${esc(d.date)}"></div>
                <div class="field"><label>Mood</label>
                  <select id="jgEditMood"><option value="">—</option>${MOODS.map(m => `<option value="${m.id}" ${d.mood === m.id ? 'selected' : ''}>${m.emoji} ${m.label}</option>`).join('')}</select>
                </div>
              </div>
            ` : ''}
            ${isStar ? `
              <div class="form-grid">
                <div class="field"><label>Category</label>
                  <select id="jgEditCat">${CATEGORIES.map(c => `<option value="${esc(c)}" ${d.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
                </div>
                <div class="field"><label>Star color</label>
                  <select id="jgEditColor">${STAR_COLORS.map(c => `<option value="${c}" ${d.color === c ? 'selected' : ''} style="background:${c}">${c}</option>`).join('')}</select>
                </div>
              </div>
            ` : ''}
            ${jEditor.mode === 'entry' ? `
              <label class="list-item" style="cursor:pointer;border:0;padding:8px 0">
                <div style="display:flex;align-items:center;gap:8px">
                  <input type="checkbox" id="jgAddStar" ${d.addToUniverse ? 'checked' : ''}>
                  <span>⭐ Add to Universe (Living Memory)</span>
                </div>
              </label>
            ` : ''}
          </div>
        </div>
        <div class="jg-editor-foot">
          <div class="jg-chip-row">
            <button type="button" class="jg-chip ${d.favorite ? 'on' : ''}" onclick="window.jgToggleFav()">★ Favorite</button>
          </div>
          <div class="actions">
            <button type="button" class="btn secondary" onclick="window.jgCloseEditor()">Close</button>
            <button type="button" class="btn" onclick="window.jgSaveEditor()">Save</button>
          </div>
        </div>
      </div>
    </div>`;
  }

  function starPanelHTML() {
    if (!jStarSel) return '';
    const st = ensureDb().stars.find(s => s.id === jStarSel);
    if (!st) return '';
    const entry = st.entryId ? entryById(st.entryId) : null;
    return `<div class="jg-star-panel">
      <h3>${esc(st.title)}</h3>
      <div class="muted">${esc(st.category)} · ${st.createdAt ? new Date(st.createdAt).toLocaleDateString() : ''}</div>
      <p class="muted" style="margin:10px 0">${esc(st.preview || st.body || '')}</p>
      ${entry ? `<div class="muted" style="font-size:11px">Linked entry · ${esc(entry.date)}</div>` : ''}
      <div class="actions">
        ${entry ? `<button type="button" class="btn" onclick="window.jgOpenEntry('${entry.id}')">Open entry</button>` : `<button type="button" class="btn" onclick="window.jgEditStar('${st.id}')">Edit</button>`}
        <button type="button" class="btn secondary" onclick="window.jgStartConn('${st.id}')">Connect</button>
        <button type="button" class="btn danger" onclick="window.jgDeleteStar('${st.id}')">Delete</button>
        <button type="button" class="btn secondary" onclick="window.jgCloseStarPanel()">Close</button>
      </div>
    </div>`;
  }

  function universeHTML() {
    const st = universeStats();
    const db = ensureDb();
    return `
      <div class="jg-galaxy-wrap" id="jgGalaxyWrap">
        ${db.stars.length === 0 ? `<div class="jg-empty-gal"><b>Your universe is waiting</b><span>Write a thought — it becomes a star.</span>
          <button type="button" class="btn jg-empty-cta" onclick="window.jgWriteStar()">✦ Write a Star</button>
        </div>` : ''}
        <canvas id="jgGalaxy"></canvas>
        <div class="jg-galaxy-ui">
          <div id="jgStarPanelHost">${starPanelHTML()}</div>
        </div>
        <div class="jg-gal-dock">
          <button type="button" class="btn jg-write-btn" onclick="window.jgWriteStar()">✦ Write a Star</button>
          <button type="button" class="btn secondary jg-dock-btn" onclick="window.jgToggleConn()">${jConnMode ? 'Connecting…' : 'Link'}</button>
          <button type="button" class="btn secondary jg-dock-btn" onclick="window.jgDiscoverStar()">Discover</button>
          <button type="button" class="icon-btn jg-dock-btn" onclick="window.jgZoom(1.25)" title="Zoom in">+</button>
          <button type="button" class="icon-btn jg-dock-btn" onclick="window.jgZoom(0.8)" title="Zoom out">−</button>
          <button type="button" class="icon-btn jg-dock-btn" onclick="window.jgResetGal()" title="Reset">⌂</button>
          <button type="button" class="icon-btn jg-dock-btn" onclick="window.jgToggleFullscreen()" title="Full screen">⛶</button>
        </div>
        <div class="jg-gal-hint">Drag to pan · Pinch to zoom · Tap a star</div>
      </div>
      <div class="jg-stats" style="margin-top:12px">
        <button type="button" class="jg-stat jg-stat-btn" onclick="window.jgStars()"><span>STARS ▾</span><b>${st.stars}</b></button>
        <div class="jg-stat"><span>LINKS</span><b>${st.connections}</b></div>
        <div class="jg-stat"><span>ENTRIES</span><b>${st.entries}</b></div>
        <div class="jg-stat"><span>TOP</span><b style="font-size:13px">${esc(st.topCategory)}</b></div>
      </div>
      <div class="jg-search-bar" style="margin-top:10px">
        <input type="search" placeholder="Search stars by title…" oninput="window.jgStarSearch(this.value)">
      </div>
    `;
  }

  // ── Reading views, all-writing cards, attachments ──
  let jView = null, jNoteId = null, jShowStars = false, jRange = null;
  const jUrls = {};
  const isoOf = (t) => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const asItem = (k, x) => ({ k, id: x.id, title: x.title || 'Untitled', body: k === 'star' ? esc(x.body || x.preview || '').replace(/\n/g, '<br>') : x.body || '', date: x.date || isoOf(x.createdAt), mood: x.mood || '', at: x.updatedAt || 0 });
  function allItems() {
    const db = ensureDb(), linked = new Set(db.entries.map(e => e.starId));
    return [].concat(db.entries.map(e => asItem('entry', e)), db.notes.map(n => asItem('note', n)), db.stars.filter(s => !linked.has(s.id)).map(s => asItem('star', s)))
      .sort((a, b) => b.date.localeCompare(a.date) || b.at - a.at);
  }
  const findItem = (k, id) => { const x = ensureDb()[k === 'entry' ? 'entries' : k + 's'].find(v => v.id === id); return x && asItem(k, x); };
  const acts = (i) => `<div class="jg-acts" onclick="event.stopPropagation()"><button type="button" title="Edit" onclick="window.jgEdit('${i.k}','${i.id}')">✎</button><button type="button" title="Copy" onclick="window.jgCopy('${i.k}','${i.id}')">⧉</button><button type="button" title="Delete" onclick="window.jgDel('${i.k}','${i.id}')">🗑</button></div>`;
  const cards = (list, fn) => `<div class="jg-grid jg-cubes">${list.map(i => `<div class="jg-card" onclick="window.${fn || 'jgPeek'}('${i.k}','${i.id}')"><div class="jg-date">${esc(fmtDate(i.date))} · ${i.k === 'entry' ? 'Diary' : i.k === 'note' ? 'Note' : 'Star'} ${i.mood ? moodEmoji(i.mood) : ''}</div><h4>${esc(i.title)}</h4><div class="prev">${esc(preview(i.body, 90))}</div>${acts(i)}</div>`).join('') || '<div class="empty">Nothing written yet</div>'}</div>`;
  const reader = (i) => `<div class="jg-date">${esc(fmtDate(i.date))} ${i.mood ? moodEmoji(i.mood) : ''}</div><h3>${esc(i.title)}</h3><div class="jg-read">${i.body}</div>`;
  const editBtn = (i) => `<button type="button" class="btn" onclick="window.jgEdit('${i.k}','${i.id}')">✎ Edit</button><button type="button" class="btn secondary" onclick="window.jgCopy('${i.k}','${i.id}')">⧉ Copy</button><button type="button" class="btn danger" onclick="window.jgDel('${i.k}','${i.id}')">🗑 Delete</button>`;
  function viewHTML() {
    if (!jView) return '';
    const i = !jView.day && findItem(jView.k, jView.id);
    if (!jView.day && !i) return '';
    return `<div class="jg-editor-overlay" onclick="if(event.target===this)window.jgCloseView()"><div class="jg-editor" role="dialog">
      <div class="jg-editor-head"><b>${jView.day ? esc(fmtDate(jView.day)) : 'Reading'}</b><button type="button" class="icon-btn" aria-label="Close" onclick="window.jgCloseView()">×</button></div>
      <div class="jg-editor-body">${jView.day ? cards(allItems().filter(x => x.date === jView.day), 'jgGo') : reader(i)}</div>
      ${i ? `<div class="jg-editor-foot"><span></span>${editBtn(i)}</div>` : ''}</div></div>`;
  }
  const idb = (mode, fn) => new Promise((res, rej) => {
    const o = indexedDB.open('igris-journal-files', 1);
    o.onupgradeneeded = () => o.result.createObjectStore('f');
    o.onerror = () => rej(o.error);
    o.onsuccess = () => {
      const t = o.result.transaction('f', mode), r = fn(t.objectStore('f'));
      t.oncomplete = () => { o.result.close(); res(r.result); };
      t.onabort = () => rej(t.error);
    };
  });
  function hydrate() {
    document.querySelectorAll('[data-jf]').forEach(async el => {
      const id = el.dataset.jf;
      try {
        if (!jUrls[id]) { const b = await idb('readonly', s => s.get(id)); if (!b) return; jUrls[id] = URL.createObjectURL(b); }
        if (el.tagName === 'IMG') el.src = jUrls[id]; else { el.href = jUrls[id]; el.download = el.dataset.name || 'file'; }
      } catch (e) { console.warn(e); }
    });
  }
  function insertHTML(html) {
    const body = document.getElementById('jgEditBody');
    if (!body) return;
    const t = document.createElement('template');
    t.innerHTML = html + '<br>';
    if (jRange && body.contains(jRange.commonAncestorContainer)) { jRange.collapse(false); jRange.insertNode(t.content); jRange.collapse(false); }
    else body.appendChild(t.content);
    if (jEditor) { jEditor.draft.body = body.innerHTML; window.jgAuto(); }
    hydrate();
  }
  window.jgMark = () => { const s = getSelection(); jRange = s.rangeCount ? s.getRangeAt(0).cloneRange() : null; };
  window.jgAttach = async (input) => {
    for (const f of Array.from(input.files || [])) {
      const id = uid(), name = esc(f.name);
      try { await idb('readwrite', s => s.put(f, id)); } catch (e) { notify('File save failed'); continue; }
      insertHTML(f.type.startsWith('image/') ? `<img data-jf="${id}" alt="${name}">` : `<a data-jf="${id}" data-name="${name}" contenteditable="false">📎 ${name}</a>`);
    }
    input.value = '';
  };
  window.jgLink = () => {
    window.jgMark();
    let u = (prompt('Paste link') || '').trim();
    if (!u) return;
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    insertHTML(`<a href="${esc(u)}" target="_blank" rel="noopener" contenteditable="false">🔗 ${esc(u)}</a>`);
  };
  window.jgCopy = async (k, id) => {
    const i = findItem(k, id); if (!i) return;
    const d = document.createElement('div');
    d.innerHTML = i.body.replace(/<br\s*\/?>|<\/(div|p|li)>/gi, '$&\n');
    const text = i.title + '\n\n' + (d.textContent || '').trim();
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); }
    notify('Copied 📋');
  };
  window.jgDel = (k, id) => {
    if (!confirm('Delete this permanently?')) return;
    const db = ensureDb();
    if (k === 'entry') deleteEntry(id);
    else if (k === 'note') { db.notes = db.notes.filter(n => n.id !== id); jSave(); }
    else deleteStar(id);
    jView = null; jNoteId = null; keepJournalRender(); notify('Deleted');
  };
  window.jgPeek = (k, id) => { jView = { k, id }; keepJournalRender(); };
  window.jgCloseView = () => { jView = null; keepJournalRender(); };
  window.jgEdit = (k, id) => { jView = null; if (k === 'star') window.jgEditStar(id); else openEditor({ mode: k, id }); };
  window.jgGo = (k, id) => {
    if (k !== 'note') { jTab = 'diary'; return window.jgPeek(k, id); }
    const n = ensureDb().notes.find(x => x.id === id);
    jTab = 'notes'; jView = null; jNoteId = id; jFolderId = n && n.folderId || null; keepJournalRender();
  };
  window.jgStars = () => { jShowStars = !jShowStars; keepJournalRender(); const el = document.getElementById('jgStarList'); if (el) el.scrollIntoView({ behavior: 'smooth' }); };

  function diaryHTML() {
    return `<div class="actions" style="margin-bottom:12px"><button type="button" class="btn" onclick="window.jgNewEntry()">＋ New entry</button></div>${cards(allItems())}`;
  }

  function notesHTML() {
    const db = ensureDb();
    const open = jNoteId && findItem('note', jNoteId);
    if (open) return `<div class="actions" style="margin-bottom:12px"><button type="button" class="btn secondary" onclick="window.jgCloseNote()">← Back</button></div><div class="card">${reader(open)}<div class="actions" style="margin-top:16px">${editBtn(open)}</div></div>`;
    const folders = db.folders.slice().sort((a, b) => (b.pinned - a.pinned) || a.name.localeCompare(b.name));
    if (jFolderId) {
      const f = folders.find(x => x.id === jFolderId);
      const notes = db.notes.filter(n => n.folderId === jFolderId).sort((a, b) => b.updatedAt - a.updatedAt);
      return `
        <div class="actions" style="margin-bottom:12px">
          <button type="button" class="btn secondary" onclick="window.jgOpenFolder(null)">← Folders</button>
          <button type="button" class="btn" onclick="window.jgNewNote()">＋ Note</button>
          <button type="button" class="btn secondary" onclick="window.jgRenameFolder('${jFolderId}')">Rename</button>
        </div>
        <h3 style="margin:0 0 12px">${f ? f.icon + ' ' + esc(f.name) : 'Folder'}</h3>
        <div class="jg-grid">
          ${notes.map(n => `
            <div class="jg-card" onclick="window.jgOpenNote('${n.id}')">
              <h4>${esc(n.title)}</h4>
              <div class="prev">${esc(preview(n.body, 100))}</div>
              <div class="jg-date" style="margin-top:8px">${new Date(n.updatedAt).toLocaleDateString()}</div>
              ${acts({ k: 'note', id: n.id })}
            </div>
          `).join('') || '<div class="empty">Empty folder</div>'}
        </div>
      `;
    }
    return `
      <div class="actions" style="margin-bottom:12px">
        <button type="button" class="btn" onclick="window.jgNewFolder()">＋ Folder</button>
        <button type="button" class="btn secondary" onclick="window.jgNewNote()">＋ Quick note</button>
      </div>
      <div class="jg-grid">
        <div class="jg-folder-grid">
        ${folders.map(f => {
          const n = db.notes.filter(x => x.folderId === f.id).length;
          const updated = f.updatedAt ? new Date(f.updatedAt).toLocaleDateString() : '';
          return `<div class="jg-folder-cube" onclick="window.jgOpenFolder('${f.id}')" style="--fc:${esc(f.color || '#a78bfa')}">
            <div class="jg-folder-cube-top"></div>
            <div class="jg-folder-cube-face">
              <div class="jg-folder-emoji">${f.icon || '📁'}</div>
              <b class="jg-folder-name">${esc(f.name)}</b>
              <div class="jg-folder-meta">
                <span>${n} note${n === 1 ? '' : 's'}</span>
                ${f.pinned ? '<span class="jg-pin">📌</span>' : ''}
              </div>
              ${updated ? `<div class="jg-folder-date">${esc(updated)}</div>` : ''}
            </div>
          </div>`;
        }).join('')}
        </div>
      </div>
      <div class="section-head"><h3 style="font-size:13px;margin:0">Unfiled notes</h3></div>
      <div class="jg-grid">
        ${db.notes.filter(n => !n.folderId).map(n => `
          <div class="jg-card" onclick="window.jgOpenNote('${n.id}')">
            <h4>${esc(n.title)}</h4>
            <div class="prev">${esc(preview(n.body, 80))}</div>
            ${acts({ k: 'note', id: n.id })}
          </div>
        `).join('') || '<div class="empty">No unfiled notes</div>'}
      </div>
    `;
  }

  function calendarHTML() {
    const y = jCalCursor.getFullYear();
    const m = jCalCursor.getMonth();
    const first = new Date(y, m, 1);
    const startPad = first.getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const db = ensureDb();
    const byDate = {};
    const items = allItems();
    items.forEach(e => {
      byDate[e.date] = byDate[e.date] || { n: 0, mood: false, mem: false };
      byDate[e.date].n++;
      (byDate[e.date].t = byDate[e.date].t || []).push(e.title);
    });
    Object.keys(db.moods).forEach(d => {
      byDate[d] = byDate[d] || { n: 0, mood: false, mem: false };
      byDate[d].mood = true;
    });
    const t = todayISO();
    const sel = jCalSel || t;
    const dayItems = items.filter(e => e.date === sel);

    let cells = '';
    for (let i = 0; i < startPad; i++) cells += `<div class="jg-cal-day out"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      const info = byDate[iso];
      cells += `<div class="jg-cal-day ${iso === t ? 'today' : ''} ${iso === sel ? 'sel' : ''}" onclick="window.jgCalPick('${iso}')">
        <span>${d}</span>
        ${info && info.t ? info.t.slice(0, 2).map(x => `<em>${esc(x)}</em>`).join('') + (info.t.length > 2 ? `<em>+${info.t.length - 2}</em>` : '') : ''}
        ${info ? `<div class="jg-cal-dots">${info.n ? '<i></i>' : ''}${info.mood ? '<i class="mood"></i>' : ''}</div>` : ''}
      </div>`;
    }

    // heatmap last 90 days
    let heat = '';
    for (let i = 89; i >= 0; i--) {
      const dt = new Date();
      dt.setDate(dt.getDate() - i);
      const iso = dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
      const n = (byDate[iso] && byDate[iso].n) || 0;
      const lv = n >= 4 ? 'l4' : n === 3 ? 'l3' : n === 2 ? 'l2' : n === 1 ? 'l1' : '';
      heat += `<i class="${lv}" title="${iso}"></i>`;
    }

    return `
      <div class="jg-cal-nav">
        <button type="button" class="icon-btn" onclick="window.jgCalNav(-1)">‹</button>
        <b>${jCalCursor.toLocaleString(undefined, { month: 'long', year: 'numeric' })}</b>
        <button type="button" class="icon-btn" onclick="window.jgCalNav(1)">›</button>
      </div>
      <div class="jg-cal-grid">
        ${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<div class="jg-cal-dow">${d}</div>`).join('')}
        ${cells}
      </div>
      <div class="section-head"><h3 style="font-size:12px;margin:0">Activity</h3></div>
      <div class="jg-heat">${heat}</div>
      <div class="section-head">
        <h3 style="font-size:13px;margin:0">${esc(fmtDate(sel))}</h3>
        <button type="button" class="btn" style="padding:6px 10px" onclick="window.jgNewEntryOn('${sel}')">＋ Entry</button>
      </div>
      ${cards(dayItems, 'jgGo')}
    `;
  }

  function mindHTML() {
    return `
      <div class="jg-grid">
        <div class="jg-card" onclick="window.jgNewEntry({type:'Personal Journal',title:'Thought dump'})">
          <h4>🌊 Thought Dump</h4>
          <div class="prev">Write freely — no structure required.</div>
        </div>
        <div class="jg-card" onclick="window.jgNewEntry({type:'Ideas',title:'Idea'})">
          <h4>💡 Idea Vault</h4>
          <div class="prev">Capture concepts for later.</div>
        </div>
        <div class="jg-card" onclick="window.jgNewEntry({type:'Psychology Notes'})">
          <h4>🧠 Psychology Notes</h4>
          <div class="prev">Patterns, behavior, insights.</div>
        </div>
        <div class="jg-card" onclick="window.jgNewEntry({type:'Life Reflections',title:'Life lesson'})">
          <h4>🌱 Life Lessons</h4>
          <div class="prev">What experience taught you.</div>
        </div>
      </div>
      <div class="section-head"><h3 style="font-size:13px;margin:0">Reflection prompts</h3></div>
      ${REFLECT_TPL.map(p => `
        <div class="jg-tpl" onclick="window.jgNewEntry({type:'Life Reflections',title:'${esc(p)}'})">${esc(p)}</div>
      `).join('')}
    `;
  }

  function memoriesHTML() {
    const db = ensureDb();
    const favs = db.entries.filter(e => e.favorite);
    const withStar = db.entries.filter(e => e.starId);
    return `
      <p class="muted" style="font-size:12px;margin:0 0 12px">Favorites and Universe-linked memories. Photo scrapbook can store image URLs in entries.</p>
      <div class="section-head"><h3 style="font-size:13px;margin:0">★ Favorites</h3></div>
      <div class="jg-grid">
        ${favs.map(e => `
          <div class="jg-card" onclick="window.jgOpenEntry('${e.id}')">
            <div class="jg-date">${esc(fmtDate(e.date))}</div>
            <h4>${esc(e.title)}</h4>
            <div class="prev">${esc(preview(e.body, 90))}</div>
          </div>
        `).join('') || '<div class="empty">Star an entry as favorite to see it here</div>'}
      </div>
      <div class="section-head"><h3 style="font-size:13px;margin:0">Universe memories</h3></div>
      <div class="jg-grid">
        ${withStar.map(e => `
          <div class="jg-card" onclick="window.jgOpenEntry('${e.id}')">
            <div class="jg-date">⭐ ${esc(fmtDate(e.date))}</div>
            <h4>${esc(e.title)}</h4>
          </div>
        `).join('') || '<div class="empty">Add entries to the Universe from the editor</div>'}
      </div>
    `;
  }

  function moodHTML() {
    const t = todayISO();
    const cur = ensureDb().moods[t];
    return `
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin-top:0">Today · ${esc(fmtDate(t))}</h3>
        <div class="jg-mood-grid">
          ${MOODS.map(m => `
            <button type="button" class="jg-mood-btn ${cur && cur.mood === m.id ? 'on' : ''}" onclick="window.jgSetMood('${m.id}')">
              <span>${m.emoji}</span>${m.label}
            </button>
          `).join('')}
        </div>
        <div class="field" style="margin-top:12px">
          <label>Optional note</label>
          <input id="jgMoodNote" value="${esc(cur && cur.note || '')}" placeholder="A few words…" onchange="window.jgMoodNote(this.value)">
        </div>
      </div>
      <div class="section-head"><h3 style="font-size:13px;margin:0">Recent</h3></div>
      ${Object.entries(ensureDb().moods).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 14).map(([d, v]) => `
        <div class="list-item">
          <div><b>${esc(fmtDate(d))}</b><div class="muted">${esc(v.note || '')}</div></div>
          <span style="font-size:18px">${moodEmoji(v.mood)}</span>
        </div>
      `).join('') || '<div class="empty">No mood logs yet</div>'}
    `;
  }

  function searchHTML() {
    const results = jSearchQ ? searchAll(jSearchQ) : [];
    return `
      <div class="jg-search-bar">
        <input type="search" placeholder="Search diary, notes, stars…" value="${esc(jSearchQ)}" oninput="window.jgSearch(this.value)">
      </div>
      ${results.map(r => `
        <div class="list-item" style="cursor:pointer" onclick="window.jgSearchOpen('${r.kind}','${r.id}')">
          <div>
            <span class="tag">${esc(r.kind)}</span>
            <b style="margin-left:6px">${esc(r.title)}</b>
            <div class="muted">${esc(r.preview)}</div>
          </div>
          <span class="muted">${esc(r.date || '')}</span>
        </div>
      `).join('') || (jSearchQ ? '<div class="empty">No matches</div>' : '<div class="empty">Type to search your personal universe</div>')}
    `;
  }

  function homeHTML() {
    const st = universeStats();
    const otd = onThisDay();
    return `
      <div class="jg-hero jg-hero-cosmos">
        <div class="jg-hero-overlay"></div>
        <div class="jg-hero-content">
          <div class="eyebrow">LIVING MEMORY UNIVERSE</div>
          <div class="jg-hero-tag">✦ A little universe of your own ✦</div>
          <h1>Your personal cosmos</h1>
          <p class="jg-hero-quote">“Within these pages, even the quietest thoughts become stars.”</p>
          <p>Every thought can become a star. Every connection a constellation. Write, remember, and explore the sky you build.</p>
          <div class="actions" style="margin-top:14px">
            <button type="button" class="btn" onclick="window.jgSetTab('universe')">Open Universe</button>
            <button type="button" class="btn secondary" onclick="window.jgNewEntry()">Write entry</button>
          </div>
        </div>
      </div>
      ${otd.length ? `
        <div class="jg-otd">
          <h3>🌙 Your Universe remembers…</h3>
          <div class="muted" style="font-size:12px;margin-bottom:8px">On this day in previous years</div>
          ${otd.slice(0, 3).map(e => `
            <div class="list-item" style="cursor:pointer;border-color:rgba(230,189,104,.2)" onclick="window.jgOpenEntry('${e.id}')">
              <div><b>${esc(e.title)}</b><div class="muted">${esc(e.date)} · ${esc(preview(e.body, 50))}</div></div>
              <button type="button" class="btn secondary" style="padding:4px 8px" onclick="event.stopPropagation();window.jgOpenEntry('${e.id}')">Explore</button>
            </div>
          `).join('')}
        </div>
      ` : ''}
      <div class="jg-stats">
        <div class="jg-stat"><span>STARS</span><b>${st.stars}</b></div>
        <div class="jg-stat"><span>DIARY</span><b>${st.entries}</b></div>
        <div class="jg-stat"><span>NOTES</span><b>${st.notes}</b></div>
        <div class="jg-stat"><span>LINKS</span><b>${st.connections}</b></div>
      </div>
      <div class="jg-home-grid">
        <div class="jg-home-cube" onclick="window.jgSetTab('universe')" style="--hc:#818cf8">
          <div class="jg-home-ico">🌌</div>
          <b>Universe</b>
          <span>Interactive galaxy of your thoughts</span>
        </div>
        <div class="jg-home-cube" onclick="window.jgSetTab('diary')" style="--hc:#c4b5fd">
          <div class="jg-home-ico">📖</div>
          <b>Diary</b>
          <span>Daily pages & reflections</span>
        </div>
        <div class="jg-home-cube" onclick="window.jgSetTab('notes')" style="--hc:#fcd34d">
          <div class="jg-home-ico">📁</div>
          <b>Notes</b>
          <span>Folders & organized ideas</span>
        </div>
        <div class="jg-home-cube" onclick="window.jgSetTab('calendar')" style="--hc:#67e8f9">
          <div class="jg-home-ico">📅</div>
          <b>Calendar</b>
          <span>Time map of your writing</span>
        </div>
        <div class="jg-home-cube" onclick="window.jgSetTab('mind')" style="--hc:#f9a8d4">
          <div class="jg-home-ico">🧠</div>
          <b>Mind Space</b>
          <span>Dumps, prompts, lessons</span>
        </div>
        <div class="jg-home-cube" onclick="window.jgSetTab('mood')" style="--hc:#6ee7b7">
          <div class="jg-home-ico">${moodEmoji((ensureDb().moods[todayISO()] || {}).mood) || '😊'}</div>
          <b>Mood</b>
          <span>Gentle daily check-in</span>
        </div>
      </div>
      <div class="actions" style="margin-top:16px">
        <button type="button" class="btn secondary" onclick="window.jgExport()">Export JSON</button>
        <button type="button" class="btn secondary" onclick="document.getElementById('jgImportFile').click()">Import JSON</button>
        <input type="file" id="jgImportFile" accept="application/json" hidden onchange="window.jgImport(event)">
      </div>
    `;
  }

  function journalView() {
    ensureDb();
    if (typeof title === 'function') title('Journal');
    const tabs = [
      ['home', 'Home'],
      ['universe', 'Universe'],
      ['diary', 'Diary'],
      ['notes', 'Notes'],
      ['calendar', 'Calendar'],
      ['mind', 'Mind'],
      ['memories', 'Memories'],
      ['mood', 'Mood'],
      ['search', 'Search']
    ];
    let body = `
      <div class="jg-shell">
        <div class="jg-tabs">
          ${tabs.map(([id, label]) => `<button type="button" class="jg-tab ${jTab === id ? 'on' : ''}" onclick="window.jgSetTab('${id}')">${label}</button>`).join('')}
        </div>
        <div id="jgBody">
          ${jTab === 'universe' ? universeHTML() + (jShowStars ? `<div id="jgStarList" style="margin-top:14px">${cards(ensureDb().stars.map(x => asItem('star', x)))}</div>` : '') :
            jTab === 'diary' ? diaryHTML() :
            jTab === 'notes' ? notesHTML() :
            jTab === 'calendar' ? calendarHTML() :
            jTab === 'mind' ? mindHTML() :
            jTab === 'memories' ? memoriesHTML() :
            jTab === 'mood' ? moodHTML() :
            jTab === 'search' ? searchHTML() :
            homeHTML()}
        </div>
      </div>
      ${viewHTML()}
      ${editorHTML()}
    `;
    return body;
  }

  function afterJournalRender() {
    hydrate();
    if (jTab === 'universe') {
      const c = document.getElementById('jgGalaxy');
      if (c) {
        // new canvas element after each full render → allow bind once per element
        if (c.dataset.jgBound !== '1') gal.bound = false;
        initGalaxy(c);
        window.addEventListener('resize', resizeGalaxy);
      }
    } else {
      stopGalaxy();
      gal.bound = false;
      galCanvas = null;
      galCtx = null;
    }
  }

  // ── Public API (window) ────────────────────────────────
  window.jgSetTab = (t) => {
    jTab = t;
    jView = null; jNoteId = null; jShowStars = false;
    jStarSel = null;
    jConnMode = false;
    jConnFrom = null;
    keepJournalRender();
  };
  window.jgNewEntry = (opts) => {
    openEditor({ mode: 'entry', draft: Object.assign({ date: todayISO() }, opts || {}) });
  };
  window.jgNewEntryOn = (date) => {
    openEditor({ mode: 'entry', draft: { date } });
  };
  window.jgOpenEntry = (id) => {
    window.jgPeek('entry', id);
  };
  window.jgNewNote = () => openEditor({ mode: 'note', draft: { folderId: jFolderId } });
  window.jgOpenNote = (id) => window.jgGo('note', id);
  window.jgCloseNote = () => { jNoteId = null; keepJournalRender(); };
  window.jgWriteStar = () => openEditor({ mode: 'star' });
  window.jgEditStar = (id) => {
    const st = ensureDb().stars.find(s => s.id === id);
    if (!st) return;
    openEditor({
      mode: 'star', id,
      draft: { title: st.title, body: st.body || st.preview || '', category: st.category, color: st.color }
    });
  };
  window.jgCloseEditor = closeEditor;
  const syncDraft = () => {
    const d = jEditor && jEditor.draft;
    if (!d) return;
    const typeEl = document.getElementById('jgEditType');
    const dateEl = document.getElementById('jgEditDate');
    const moodEl = document.getElementById('jgEditMood');
    const catEl = document.getElementById('jgEditCat');
    const colEl = document.getElementById('jgEditColor');
    const starEl = document.getElementById('jgAddStar');
    if (typeEl) d.type = typeEl.value;
    if (dateEl) d.date = dateEl.value;
    if (moodEl) d.mood = moodEl.value;
    if (catEl) d.category = catEl.value;
    if (colEl) d.color = colEl.value;
    if (starEl) d.addToUniverse = starEl.checked;
  };
  window.jgSaveEditor = () => { syncDraft(); saveEditor(); };
  let jAutoT = 0;
  window.jgAutoNow = () => { clearTimeout(jAutoT); if (!jEditor) return; syncDraft(); saveEditor(true); };
  window.jgAuto = () => { clearTimeout(jAutoT); const el = document.getElementById('jgSaveState'); if (el) el.textContent = 'Typing…'; jAutoT = setTimeout(window.jgAutoNow, 400); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) window.jgAutoNow(); });
  window.addEventListener('pagehide', () => window.jgAutoNow());
  window.jgFmt = execFmt;
  window.jgKeep = (k, v) => { if (jEditor) { jEditor.draft[k] = v; window.jgAuto(); } };
  window.jgToggleFav = () => {
    if (jEditor) {
      jEditor.draft.favorite = !jEditor.draft.favorite;
      const b = document.querySelector('.jg-editor-foot .jg-chip');
      if (b) b.classList.toggle('on', jEditor.draft.favorite);
    }
  };
  window.jgDeleteStar = (id) => {
    if (!confirm('Remove this star from the Universe?')) return;
    deleteStar(id);
    keepJournalRender();
  };
  window.jgCloseStarPanel = () => { jStarSel = null; updateStarPanelDOM(); gal.needsDraw = true; };
  window.jgStartConn = (id) => {
    jConnMode = true;
    jConnFrom = id;
    notify('Tap another star to link');
  };
  window.jgToggleConn = () => {
    jConnMode = !jConnMode;
    jConnFrom = jConnMode ? jStarSel : null;
    notify(jConnMode ? 'Connection mode: tap two stars' : 'Connection mode off');
    keepJournalRender();
  };
  window.jgResetGal = () => { resetGalaxyView(); };
  window.jgToggleFullscreen = () => {
    const el = document.getElementById('jgGalaxyWrap');
    if (!el) return;
    try {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
        if (req) req.call(el);
        else {
          el.classList.toggle('jg-fs-pseudo');
          document.body.classList.toggle('jg-fs-active', el.classList.contains('jg-fs-pseudo'));
        }
      } else {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document);
      }
    } catch (_) {
      el.classList.toggle('jg-fs-pseudo');
      document.body.classList.toggle('jg-fs-active', el.classList.contains('jg-fs-pseudo'));
    }
    setTimeout(() => { try { resizeGalaxy(); gal.needsDraw = true; } catch(e){} }, 120);
  };
  document.addEventListener('fullscreenchange', () => { setTimeout(() => { try { resizeGalaxy(); gal.needsDraw = true; } catch(e){} }, 80); });
  document.addEventListener('webkitfullscreenchange', () => { setTimeout(() => { try { resizeGalaxy(); gal.needsDraw = true; } catch(e){} }, 80); });
  window.jgZoom = (f) => {
    gal.zoom = Math.max(0.35, Math.min(3.5, gal.zoom * f));
    gal.needsDraw = true;
  };
  window.jgDiscoverStar = () => {
    const stars = ensureDb().stars;
    if (!stars.length) { notify('No stars yet'); return; }
    const st = stars[Math.floor(Math.random() * stars.length)];
    focusStar(st.id);
    notify('Discovering: ' + st.title);
  };
  window.jgStarSearch = (q) => {
    q = (q || '').toLowerCase();
    if (!q) return;
    const st = ensureDb().stars.find(s => (s.title || '').toLowerCase().includes(q));
    if (st) focusStar(st.id);
  };
  window.jgOpenFolder = (id) => { jNoteId = null; jFolderId = id; keepJournalRender(); };
  window.jgNewFolder = () => {
    const name = prompt('Folder name');
    if (!name) return;
    createFolder(name);
    keepJournalRender();
  };
  window.jgRenameFolder = (id) => {
    const f = ensureDb().folders.find(x => x.id === id);
    if (!f) return;
    const n = prompt('Rename folder', f.name);
    if (!n) return;
    f.name = n.trim();
    f.updatedAt = Date.now();
    jSave();
    keepJournalRender();
  };
  window.jgCalNav = (dir) => {
    jCalCursor = new Date(jCalCursor.getFullYear(), jCalCursor.getMonth() + dir, 1);
    keepJournalRender();
  };
  window.jgCalPick = (iso) => { jCalSel = iso; jView = allItems().some(x => x.date === iso) ? { day: iso } : null; keepJournalRender(); };
  window.jgSetMood = (id) => {
    const noteEl = document.getElementById('jgMoodNote');
    setMood(todayISO(), id, noteEl ? noteEl.value : '');
    keepJournalRender();
    notify(moodEmoji(id) + ' Mood saved');
  };
  window.jgMoodNote = (v) => {
    const t = todayISO();
    const cur = ensureDb().moods[t] || { mood: 'neutral' };
    setMood(t, cur.mood, v);
  };
  window.jgSearch = (q) => { jSearchQ = q; keepJournalRender(); };
  window.jgSearchOpen = (kind, id) => {
    if (kind === 'entry') window.jgOpenEntry(id);
    else if (kind === 'note') window.jgOpenNote(id);
    else if (kind === 'star') { jTab = 'universe'; focusStar(id); }
  };
  window.jgExport = async () => {
    const files = {};
    const ids = JSON.stringify(ensureDb()).match(/data-jf=\\"[^\\"]+/g) || [];
    for (const m of ids) {
      const id = m.split('"')[1];
      const b = await idb('readonly', s => s.get(id)).catch(() => null);
      if (b) files[id] = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
    }
    const data = JSON.stringify(Object.assign({}, ensureDb(), { files }), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'igris-journal-' + todayISO() + '.json';
    a.click();
    notify('Journal exported');
  };
  window.jgImport = (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const p = JSON.parse(reader.result);
        if (!p || !Array.isArray(p.entries)) throw new Error('Invalid journal file');
        if (!confirm('Replace current journal data with import?')) return;
        for (const [id, url] of Object.entries(p.files || {})) {
          const b = await (await fetch(url)).blob();
          await idb('readwrite', s => s.put(b, id));
        }
        delete p.files;
        jdb = Object.assign(jSeed(), p, { v: JVER });
        jSave();
        notify('Journal imported');
        keepJournalRender();
      } catch (e) {
        notify('Import failed');
        console.warn(e);
      }
    };
    reader.readAsText(f);
  };

  // ── Integration: patch render like backlog ─────────────
  function install() {
    jLoad();
    const tryPatch = () => {
      if (typeof render !== 'function') {
        setTimeout(tryPatch, 50);
        return;
      }
      if (window.__jgPatched) return;
      window.__jgPatched = true;
      const _orig = render;
      window.render = function () {
        if (typeof current !== 'undefined' && current === 'journal') {
          try {
            const html = journalView();
            const viewEl = document.getElementById('view');
            if (viewEl) viewEl.innerHTML = html;
            if (typeof bindForms === 'function') bindForms();
            afterJournalRender();
            if (typeof updateTopFocusUI === 'function') updateTopFocusUI();
            return;
          } catch (err) {
            console.error('journal render', err);
            const viewEl = document.getElementById('view');
            if (viewEl) viewEl.innerHTML = `<div class="card"><h3>Journal error</h3><p class="muted">${esc(String(err && err.message || err))}</p></div>`;
            return;
          }
        }
        stopGalaxy();
        return _orig.apply(this, arguments);
      };
    };
    tryPatch();
  }

  // Export for debugging
  window.IGRIS_JOURNAL = {
    load: jLoad,
    save: jSave,
    db: () => ensureDb(),
    view: journalView,
    install
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install);
  } else {
    install();
  }
})(typeof window !== 'undefined' ? window : globalThis);
