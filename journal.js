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
  let gal = { camX: 0, camY: 0, zoom: 1, dragging: false, lastX: 0, lastY: 0, anim: 0, raf: 0, needsDraw: true };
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
    galCanvas = null;
    galCtx = null;
  }

  function initGalaxy(canvas) {
    stopGalaxy();
    galCanvas = canvas;
    if (!canvas) return;
    galCtx = canvas.getContext('2d');
    resizeGalaxy();
    bindGalaxyInput(canvas);
    gal.needsDraw = true;
    loopGalaxy();
  }

  function resizeGalaxy() {
    if (!galCanvas) return;
    const r = galCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    galCanvas.width = Math.max(1, Math.floor(r.width * dpr));
    galCanvas.height = Math.max(1, Math.floor(r.height * dpr));
    galCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gal.needsDraw = true;
  }

  function worldToScreen(wx, wy) {
    const w = galCanvas.clientWidth, h = galCanvas.clientHeight;
    return {
      x: w / 2 + (wx - gal.camX) * gal.zoom,
      y: h / 2 + (wy - gal.camY) * gal.zoom
    };
  }

  function screenToWorld(sx, sy) {
    const w = galCanvas.clientWidth, h = galCanvas.clientHeight;
    return {
      x: gal.camX + (sx - w / 2) / gal.zoom,
      y: gal.camY + (sy - h / 2) / gal.zoom
    };
  }

  function hitStar(sx, sy) {
    const stars = ensureDb().stars;
    let best = null, bestD = 18;
    for (const st of stars) {
      const p = worldToScreen(st.x, st.y);
      const d = Math.hypot(p.x - sx, p.y - sy);
      const r = 6 + (st.size || 1) * 5 * gal.zoom;
      if (d < Math.max(bestD, r + 4)) {
        best = st;
        bestD = d;
      }
    }
    return best;
  }

  function drawGalaxy(t) {
    if (!galCtx || !galCanvas) return;
    const w = galCanvas.clientWidth, h = galCanvas.clientHeight;
    const ctx = galCtx;
    ctx.clearRect(0, 0, w, h);

    // nebula
    const g1 = ctx.createRadialGradient(w * 0.3, h * 0.25, 0, w * 0.3, h * 0.25, w * 0.55);
    g1.addColorStop(0, 'rgba(76,29,149,0.22)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);
    const g2 = ctx.createRadialGradient(w * 0.75, h * 0.7, 0, w * 0.75, h * 0.7, w * 0.45);
    g2.addColorStop(0, 'rgba(49,46,129,0.2)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);
    const g3 = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.7);
    g3.addColorStop(0, 'rgba(30,27,75,0.15)');
    g3.addColorStop(1, 'transparent');
    ctx.fillStyle = g3;
    ctx.fillRect(0, 0, w, h);

    // background stars (parallax)
    const seed = 42;
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 120; i++) {
      const sx = ((i * 97 + seed) % 1000) / 1000;
      const sy = ((i * 53 + seed * 3) % 1000) / 1000;
      const tw = reducedMotion ? 0.5 : 0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 + i));
      const px = (sx * w + gal.camX * 0.02 * gal.zoom) % w;
      const py = (sy * h + gal.camY * 0.015 * gal.zoom) % h;
      ctx.globalAlpha = tw * 0.5;
      ctx.beginPath();
      ctx.arc(px < 0 ? px + w : px, py < 0 ? py + h : py, (i % 3 === 0 ? 1.2 : 0.7), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const db = ensureDb();

    // connections
    ctx.lineWidth = 1.2;
    for (const c of db.connections) {
      const a = db.stars.find(s => s.id === c.a);
      const b = db.stars.find(s => s.id === c.b);
      if (!a || !b) continue;
      const pa = worldToScreen(a.x, a.y);
      const pb = worldToScreen(b.x, b.y);
      ctx.strokeStyle = 'rgba(196,181,253,0.35)';
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
    }

    // stars
    for (const st of db.stars) {
      const p = worldToScreen(st.x, st.y);
      if (p.x < -40 || p.y < -40 || p.x > w + 40 || p.y > h + 40) continue;
      const r = (5 + (st.size || 1) * 5) * Math.min(gal.zoom, 2.2);
      const tw = reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(t * 0.002 + st.x * 0.01);
      const selected = jStarSel === st.id;

      // glow
      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.5);
      glow.addColorStop(0, (st.color || '#c4b5fd') + '99');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.globalAlpha = 0.55 * tw;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.fillStyle = st.color || '#e9d5ff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();

      if (selected) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (gal.zoom > 0.85 && st.title) {
        ctx.globalAlpha = Math.min(1, (gal.zoom - 0.7) * 2);
        ctx.fillStyle = 'rgba(230,228,245,0.9)';
        ctx.font = '10px Manrope, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(st.title.slice(0, 28), p.x, p.y + r + 12);
        ctx.globalAlpha = 1;
      }
    }
  }

  function loopGalaxy(ts) {
    if (!galCanvas) return;
    gal.anim = ts || 0;
    if (gal.needsDraw || !reducedMotion) {
      drawGalaxy(gal.anim);
      gal.needsDraw = false;
    }
    gal.raf = requestAnimationFrame(loopGalaxy);
  }

  function bindGalaxyInput(canvas) {
    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      if (e.touches && e.touches[0]) return { x: e.touches[0].clientX - r.left, y: e.touches[0].clientY - r.top };
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    let moved = false;

    const onDown = (e) => {
      const p = getPos(e);
      gal.dragging = true;
      gal.lastX = p.x;
      gal.lastY = p.y;
      moved = false;
      canvas.parentElement && canvas.parentElement.classList.add('panning');
      e.preventDefault();
    };
    const onMove = (e) => {
      if (!gal.dragging) return;
      const p = getPos(e);
      const dx = p.x - gal.lastX;
      const dy = p.y - gal.lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      gal.camX -= dx / gal.zoom;
      gal.camY -= dy / gal.zoom;
      gal.lastX = p.x;
      gal.lastY = p.y;
      gal.needsDraw = true;
      e.preventDefault();
    };
    const onUp = (e) => {
      canvas.parentElement && canvas.parentElement.classList.remove('panning');
      if (gal.dragging && !moved) {
        const p = getPos(e.changedTouches ? e.changedTouches[0] ? { clientX: e.changedTouches[0].clientX, clientY: e.changedTouches[0].clientY, touches: null } : e : e);
        // fix for touch end
        let sx, sy;
        if (e.changedTouches && e.changedTouches[0]) {
          const r = canvas.getBoundingClientRect();
          sx = e.changedTouches[0].clientX - r.left;
          sy = e.changedTouches[0].clientY - r.top;
        } else {
          const pp = getPos(e);
          sx = pp.x; sy = pp.y;
        }
        const hit = hitStar(sx, sy);
        if (jConnMode && hit) {
          if (!jConnFrom) {
            jConnFrom = hit.id;
            jStarSel = hit.id;
            notify('Select another star to connect');
          } else {
            toggleConnection(jConnFrom, hit.id);
            jConnFrom = null;
            jConnMode = false;
          }
          keepJournalRender();
        } else if (hit) {
          jStarSel = hit.id;
          keepJournalRender();
        } else {
          jStarSel = null;
          keepJournalRender();
        }
      }
      gal.dragging = false;
    };

    canvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    canvas.addEventListener('touchstart', onDown, { passive: false });
    canvas.addEventListener('touchmove', onMove, { passive: false });
    canvas.addEventListener('touchend', onUp);

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const p = getPos(e);
      const before = screenToWorld(p.x, p.y);
      const factor = e.deltaY > 0 ? 0.9 : 1.1;
      gal.zoom = Math.max(0.35, Math.min(3.5, gal.zoom * factor));
      const after = screenToWorld(p.x, p.y);
      gal.camX += before.x - after.x;
      gal.camY += before.y - after.y;
      gal.needsDraw = true;
    }, { passive: false });
  }

  function focusStar(id) {
    const st = ensureDb().stars.find(s => s.id === id);
    if (!st) return;
    gal.camX = st.x;
    gal.camY = st.y;
    gal.zoom = Math.max(gal.zoom, 1.4);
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
    keepJournalRender();
    setTimeout(() => {
      const el = document.getElementById('jgEditBody');
      if (el) el.focus();
    }, 50);
  }

  function closeEditor() {
    jEditor = null;
    keepJournalRender();
  }

  function saveEditor() {
    if (!jEditor) return;
    const titleEl = document.getElementById('jgEditTitle');
    const bodyEl = document.getElementById('jgEditBody');
    const title = (titleEl && titleEl.value || jEditor.draft.title || '').trim() || 'Untitled';
    const body = bodyEl ? bodyEl.innerHTML : jEditor.draft.body;
    const d = jEditor.draft;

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
        createFreeStar({ title, body: stripHtml(body), category: d.category, color: d.color });
      }
      notify('Star saved ⭐');
      closeEditor();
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
          n.updatedAt = Date.now();
        }
      } else {
        db.notes.unshift({
          id: uid(),
          title,
          body,
          folderId: d.folderId || null,
          favorite: !!d.favorite,
          tags: d.tags || [],
          createdAt: Date.now(),
          updatedAt: Date.now()
        });
      }
      jSave();
      notify('Note saved');
      closeEditor();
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
    if (d.addToUniverse && entry && !entry.starId) {
      createStarFromEntry(entry.id, { category: d.type, color: d.color });
    }
    notify('Entry saved ✨');
    closeEditor();
  }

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
            <button type="button" class="icon-btn" onclick="window.jgCloseEditor()">×</button>
          </div>
        </div>
        <div class="jg-toolbar">
          <button type="button" onclick="window.jgFmt('bold')" title="Bold"><b>B</b></button>
          <button type="button" onclick="window.jgFmt('italic')" title="Italic"><i>I</i></button>
          <button type="button" onclick="window.jgFmt('underline')" title="Underline"><u>U</u></button>
          <button type="button" onclick="window.jgFmt('insertUnorderedList')">• List</button>
          <button type="button" onclick="window.jgFmt('insertOrderedList')">1. List</button>
          <button type="button" onclick="window.jgFmt('formatBlock','H3')">H</button>
        </div>
        <div class="jg-editor-body">
          <input name="title" id="jgEditTitle" value="${esc(d.title)}" placeholder="Title…">
          <div id="jgEditBody" contenteditable="true" data-placeholder="Write freely…">${d.body || ''}</div>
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
            <button type="button" class="btn secondary" onclick="window.jgCloseEditor()">Cancel</button>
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
      <div class="jg-gal-top">
        <div class="jg-gal-tools">
          <button type="button" class="btn" onclick="window.jgWriteStar()">✦ Write a Star</button>
          <button type="button" class="btn secondary" onclick="window.jgToggleConn()">${jConnMode ? 'Connecting…' : 'Link stars'}</button>
          <button type="button" class="btn secondary" onclick="window.jgDiscoverStar()">Discover</button>
          <button type="button" class="icon-btn" onclick="window.jgResetGal()" title="Reset view">⌂</button>
          <button type="button" class="icon-btn" onclick="window.jgZoom(1.2)" title="Zoom in">+</button>
          <button type="button" class="icon-btn" onclick="window.jgZoom(0.8)" title="Zoom out">−</button>
        </div>
        <input class="jg-gal-search" type="search" placeholder="Search stars…" oninput="window.jgStarSearch(this.value)" style="padding:8px 10px;border-radius:8px;border:1px solid;color:inherit;max-width:180px">
      </div>
      <div class="jg-galaxy-wrap" id="jgGalaxyWrap">
        ${db.stars.length === 0 ? `<div class="jg-empty-gal"><b>Your universe is waiting</b><span>Write a thought — it becomes a star.</span></div>` : ''}
        <canvas id="jgGalaxy"></canvas>
        <div class="jg-galaxy-ui">${starPanelHTML()}</div>
        <div class="jg-gal-hint">Drag to pan · Scroll / pinch to zoom · Tap a star to open</div>
      </div>
      <div class="jg-stats" style="margin-top:12px">
        <div class="jg-stat"><span>STARS</span><b>${st.stars}</b></div>
        <div class="jg-stat"><span>LINKS</span><b>${st.connections}</b></div>
        <div class="jg-stat"><span>ENTRIES</span><b>${st.entries}</b></div>
        <div class="jg-stat"><span>TOP</span><b style="font-size:13px">${esc(st.topCategory)}</b></div>
      </div>
    `;
  }

  function diaryHTML() {
    const list = ensureDb().entries.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.updatedAt - a.updatedAt));
    return `
      <div class="actions" style="margin-bottom:12px">
        <button type="button" class="btn" onclick="window.jgNewEntry()">＋ New entry</button>
      </div>
      <div class="jg-grid">
        ${list.length ? list.map(e => `
          <div class="jg-card" onclick="window.jgOpenEntry('${e.id}')">
            ${e.favorite ? '<span class="jg-fav">★</span>' : ''}
            <div class="jg-date">${esc(fmtDate(e.date))} · ${esc(e.type)}</div>
            <h4>${esc(e.title)}</h4>
            <div class="prev">${esc(preview(e.body, 120))}</div>
            <div class="jg-meta">
              ${e.mood ? `<span class="jg-mood">${moodEmoji(e.mood)}</span>` : ''}
              ${e.starId ? '<span class="tag purple">⭐ Universe</span>' : ''}
              ${(e.tags || []).slice(0, 2).map(t => `<span class="tag">${esc(t)}</span>`).join('')}
            </div>
          </div>
        `).join('') : `<div class="empty" style="grid-column:1/-1;text-align:center;padding:40px"><b>No entries yet</b><div class="muted" style="margin-top:6px">Your first page is a blank sky.</div></div>`}
      </div>
    `;
  }

  function notesHTML() {
    const db = ensureDb();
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
        ${folders.map(f => {
          const n = db.notes.filter(x => x.folderId === f.id).length;
          return `<div class="jg-card jg-folder-card" onclick="window.jgOpenFolder('${f.id}')">
            <div class="jg-folder-ico" style="border-color:${esc(f.color)}40;background:${esc(f.color)}22">${f.icon || '📁'}</div>
            <div class="info">
              <b>${esc(f.name)} ${f.pinned ? '📌' : ''}</b>
              <small>${n} note${n === 1 ? '' : 's'}</small>
            </div>
          </div>`;
        }).join('')}
      </div>
      <div class="section-head"><h3 style="font-size:13px;margin:0">Unfiled notes</h3></div>
      <div class="jg-grid">
        ${db.notes.filter(n => !n.folderId).map(n => `
          <div class="jg-card" onclick="window.jgOpenNote('${n.id}')">
            <h4>${esc(n.title)}</h4>
            <div class="prev">${esc(preview(n.body, 80))}</div>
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
    db.entries.forEach(e => {
      if (!e.date) return;
      byDate[e.date] = byDate[e.date] || { n: 0, mood: false, mem: false };
      byDate[e.date].n++;
    });
    Object.keys(db.moods).forEach(d => {
      byDate[d] = byDate[d] || { n: 0, mood: false, mem: false };
      byDate[d].mood = true;
    });
    const t = todayISO();
    const sel = jCalSel || t;
    const dayEntries = db.entries.filter(e => e.date === sel);

    let cells = '';
    for (let i = 0; i < startPad; i++) cells += `<div class="jg-cal-day out"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      const info = byDate[iso];
      cells += `<div class="jg-cal-day ${iso === t ? 'today' : ''} ${iso === sel ? 'sel' : ''}" onclick="window.jgCalPick('${iso}')">
        <span>${d}</span>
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
      ${dayEntries.map(e => `
        <div class="list-item" style="cursor:pointer" onclick="window.jgOpenEntry('${e.id}')">
          <div><b>${esc(e.title)}</b><div class="muted">${esc(preview(e.body, 60))}</div></div>
          ${e.mood ? `<span>${moodEmoji(e.mood)}</span>` : ''}
        </div>
      `).join('') || '<div class="empty">No entries this day</div>'}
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
      <div class="jg-hero">
        <div class="eyebrow">LIVING MEMORY UNIVERSE</div>
        <h1>Your personal cosmos</h1>
        <p>Every thought can become a star. Every connection a constellation. Write, remember, and explore the sky you build.</p>
        <div class="actions" style="margin-top:14px">
          <button type="button" class="btn" onclick="window.jgSetTab('universe')">Open Universe</button>
          <button type="button" class="btn secondary" onclick="window.jgNewEntry()">Write entry</button>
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
      <div class="jg-grid">
        <div class="jg-card" onclick="window.jgSetTab('universe')"><h4>🌌 Universe</h4><div class="prev">Interactive galaxy of your thoughts</div></div>
        <div class="jg-card" onclick="window.jgSetTab('diary')"><h4>📖 Diary</h4><div class="prev">Daily pages & reflections</div></div>
        <div class="jg-card" onclick="window.jgSetTab('notes')"><h4>📁 Notes</h4><div class="prev">Folders & organized ideas</div></div>
        <div class="jg-card" onclick="window.jgSetTab('calendar')"><h4>📅 Calendar</h4><div class="prev">Time map of your writing</div></div>
        <div class="jg-card" onclick="window.jgSetTab('mind')"><h4>🧠 Mind Space</h4><div class="prev">Dumps, prompts, lessons</div></div>
        <div class="jg-card" onclick="window.jgSetTab('mood')"><h4>😊 Mood</h4><div class="prev">Gentle daily check-in</div></div>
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
          ${jTab === 'universe' ? universeHTML() :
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
      ${editorHTML()}
    `;
    return body;
  }

  function afterJournalRender() {
    if (jTab === 'universe') {
      const c = document.getElementById('jgGalaxy');
      if (c) {
        initGalaxy(c);
        window.addEventListener('resize', resizeGalaxy);
      }
    } else {
      stopGalaxy();
    }
  }

  // ── Public API (window) ────────────────────────────────
  window.jgSetTab = (t) => {
    jTab = t;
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
    openEditor({ mode: 'entry', id });
  };
  window.jgNewNote = () => openEditor({ mode: 'note', draft: { folderId: jFolderId } });
  window.jgOpenNote = (id) => openEditor({ mode: 'note', id });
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
  window.jgSaveEditor = () => {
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
    saveEditor();
  };
  window.jgFmt = execFmt;
  window.jgToggleFav = () => {
    if (jEditor) {
      jEditor.draft.favorite = !jEditor.draft.favorite;
      keepJournalRender();
    }
  };
  window.jgDeleteStar = (id) => {
    if (!confirm('Remove this star from the Universe?')) return;
    deleteStar(id);
    keepJournalRender();
  };
  window.jgCloseStarPanel = () => { jStarSel = null; keepJournalRender(); };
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
  window.jgOpenFolder = (id) => { jFolderId = id; keepJournalRender(); };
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
  window.jgCalPick = (iso) => { jCalSel = iso; keepJournalRender(); };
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
  window.jgExport = () => {
    const data = JSON.stringify(ensureDb(), null, 2);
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
    reader.onload = () => {
      try {
        const p = JSON.parse(reader.result);
        if (!p || !Array.isArray(p.entries)) throw new Error('Invalid journal file');
        if (!confirm('Replace current journal data with import?')) return;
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
