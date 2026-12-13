/* IGRIS Music Player — study ke time background music, apne device ki audio files se.
 * Songs sirf is browser ke IndexedDB me save hote hain (no upload, no internet).
 * Timer start/pause ke saath auto play/pause (optional), lock-screen controls (MediaSession).
 */
(function () {
  'use strict';
  if (window.IGMUSIC) return;

  const DB_NAME = 'igris-music-v1', STORE = 'tracks', PREF_KEY = 'igris-music-prefs';
  const AUDIO_EXT = /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|weba|webm|mp4|3gp|amr)$/i;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const say = (m) => { try { if (typeof toast === 'function') toast(m); } catch (_) {} };
  const niceSize = (n) => n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  const clock = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  const DEFAULTS = { vol: 0.7, loop: 'all', shuffle: false, sync: true, last: null };
  let prefs = (() => { try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(PREF_KEY) || '{}')); } catch (_) { return Object.assign({}, DEFAULTS); } })();
  const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (_) {} };

  let tracks = [];
  let curId = null;
  let objUrl = null;
  let panelOpen = false;
  let autoStarted = false;
  let seeking = false;
  let lastRunning = false;
  const audio = new Audio();
  audio.preload = 'auto';
  audio.volume = prefs.vol;

  /* ---------- IndexedDB ---------- */
  let dbp = null;
  function openDB() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const rq = indexedDB.open(DB_NAME, 1);
      rq.onupgradeneeded = () => { const d = rq.result; if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE, { keyPath: 'id' }); };
      rq.onsuccess = () => resolve(rq.result);
      rq.onerror = () => reject(rq.error || new Error('Music storage open nahi hua'));
    });
    return dbp;
  }
  async function tx(mode, fn) {
    const d = await openDB();
    return new Promise((resolve, reject) => {
      const t = d.transaction(STORE, mode); const st = t.objectStore(STORE);
      const rq = fn(st);
      t.oncomplete = () => resolve(rq && rq.result);
      t.onerror = () => reject(t.error); t.onabort = () => reject(t.error || new Error('Storage full ya blocked'));
    });
  }
  async function loadTracks() {
    try { tracks = (await tx('readonly', s => s.getAll())) || []; tracks.sort((a, b) => (a.added || 0) - (b.added || 0)); }
    catch (e) { tracks = []; console.warn('[IGMUSIC]', e); }
    if (!curId && prefs.last && tracks.some(t => t.id === prefs.last)) curId = prefs.last;
    renderPanel(); updateFab();
  }

  /* ---------- Add / remove ---------- */
  async function addFiles(fileList) {
    const files = Array.from(fileList || []).filter(f => (f.type && f.type.startsWith('audio/')) || AUDIO_EXT.test(f.name || ''));
    if (!files.length) { say('Koi audio file select nahi hui 🎵'); return; }
    let ok = 0;
    for (const f of files) {
      try {
        await tx('readwrite', s => s.put({
          id: (crypto.randomUUID ? crypto.randomUUID() : 'm' + Date.now() + Math.random().toString(36).slice(2)),
          name: (f.name || 'Song').replace(/\.[^.]+$/, ''), size: f.size, type: f.type || 'audio/mpeg', added: Date.now() + ok, blob: f
        }));
        ok++;
      } catch (e) { console.warn('[IGMUSIC] add failed', e); say('Storage full ho sakta hai — kuch songs hata ke try karo'); break; }
    }
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (_) {}
    await loadTracks();
    if (ok) say(ok + ' song' + (ok > 1 ? 's' : '') + ' add ho gaye 🎶');
  }
  async function removeTrack(id) {
    const wasCur = id === curId;
    try { await tx('readwrite', s => s.delete(id)); } catch (_) {}
    if (wasCur) { audio.pause(); audio.removeAttribute('src'); audio.load(); if (objUrl) { URL.revokeObjectURL(objUrl); objUrl = null; } curId = null; prefs.last = null; savePrefs(); autoStarted = false; }
    await loadTracks();
  }
  async function clearAll() {
    if (!tracks.length) return;
    if (!confirm('Saare songs is app se hata dun? (Tumhari original files device me safe rahengi)')) return;
    audio.pause(); audio.removeAttribute('src'); audio.load();
    if (objUrl) { URL.revokeObjectURL(objUrl); objUrl = null; }
    curId = null; prefs.last = null; savePrefs(); autoStarted = false;
    try { await tx('readwrite', s => s.clear()); } catch (_) {}
    await loadTracks();
  }

  /* ---------- Playback ---------- */
  function curTrack() { return tracks.find(t => t.id === curId) || null; }
  function setMeta(t) {
    try {
      if ('mediaSession' in navigator && window.MediaMetadata) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: t ? t.name : 'IGRIS', artist: 'IGRIS Study Music', album: 'NEET 2027' });
      }
    } catch (_) {}
  }
  function playId(id) {
    const t = tracks.find(x => x.id === id); if (!t) return;
    curId = id; prefs.last = id; savePrefs();
    if (objUrl) URL.revokeObjectURL(objUrl);
    objUrl = URL.createObjectURL(t.blob);
    audio.src = objUrl; audio.loop = prefs.loop === 'one'; audio.volume = prefs.vol;
    const p = audio.play(); if (p && p.catch) p.catch(() => say('Play nahi hua — ek baar ▶ tap karo'));
    setMeta(t); renderPanel(); updateFab();
  }
  function pickNext(dir, auto) {
    if (!tracks.length) return null;
    const i = tracks.findIndex(t => t.id === curId);
    if (prefs.shuffle && tracks.length > 1) { let j; do { j = Math.floor(Math.random() * tracks.length); } while (j === i); return tracks[j].id; }
    let j = i + dir;
    if (j >= tracks.length) { if (prefs.loop === 'all' || !auto) j = 0; else return null; }
    if (j < 0) j = tracks.length - 1;
    return tracks[j].id;
  }
  function toggle() {
    if (!tracks.length) { pickFiles(); return; }
    if (audio.paused) {
      if (!curId || !audio.src) playId(curId || tracks[0].id);
      else { const p = audio.play(); if (p && p.catch) p.catch(() => {}); }
    } else { audio.pause(); autoStarted = false; }
  }
  function next() { const id = pickNext(1, false); if (id) playId(id); }
  function prev() { if (audio.currentTime > 4) { audio.currentTime = 0; return; } const id = pickNext(-1, false); if (id) playId(id); }

  audio.addEventListener('ended', () => { const id = pickNext(1, true); if (id) playId(id); else { renderPanel(); updateFab(); } });
  audio.addEventListener('play', () => { renderPanel(); updateFab(); try { navigator.mediaSession.playbackState = 'playing'; } catch (_) {} });
  audio.addEventListener('pause', () => { renderPanel(); updateFab(); try { navigator.mediaSession.playbackState = 'paused'; } catch (_) {} });
  audio.addEventListener('timeupdate', updateSeek);
  audio.addEventListener('loadedmetadata', updateSeek);
  audio.addEventListener('error', () => { if (audio.src) say('Ye file play nahi ho pa rahi — format support nahi ho sakta'); });
  try {
    const ms = navigator.mediaSession;
    if (ms) {
      ms.setActionHandler('play', () => toggle());
      ms.setActionHandler('pause', () => { audio.pause(); autoStarted = false; });
      ms.setActionHandler('previoustrack', prev);
      ms.setActionHandler('nexttrack', next);
    }
  } catch (_) {}

  /* ---------- Timer sync (study start → music on, pause → music off) ---------- */
  setInterval(() => {
    let running = false;
    try { running = typeof timerRunning !== 'undefined' && !!timerRunning; } catch (_) {}
    if (running === lastRunning) return;
    lastRunning = running;
    if (!prefs.sync || !tracks.length) return;
    if (running) {
      if (audio.paused) { autoStarted = true; if (!curId || !audio.src) playId(curId || tracks[0].id); else { const p = audio.play(); if (p && p.catch) p.catch(() => {}); } }
    } else if (autoStarted && !audio.paused) { audio.pause(); autoStarted = false; }
  }, 700);

  /* ---------- UI ---------- */
  function injectStyle() {
    if ($('igMusicStyle')) return;
    const st = document.createElement('style'); st.id = 'igMusicStyle';
    st.textContent = `
#igMusicFab{position:fixed;right:16px;bottom:22px;z-index:9990;width:46px;height:46px;border-radius:50%;border:1px solid rgba(227,59,75,.55);background:linear-gradient(135deg,#e34a5a,#7d1c2a);color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px -8px rgba(227,59,75,.7);cursor:pointer;padding:0}
#igMusicFab.playing::after{content:'';position:absolute;inset:-5px;border-radius:50%;border:2px solid rgba(227,59,75,.55);animation:igMusPulse 1.6s ease-out infinite}
@keyframes igMusPulse{0%{transform:scale(.9);opacity:.9}100%{transform:scale(1.35);opacity:0}}
body.timer-full-open #igMusicFab{bottom:auto;top:calc(64px + env(safe-area-inset-top,0px));right:14px}
#igMusicPanel{position:fixed;right:14px;bottom:78px;z-index:9991;width:min(360px,calc(100vw - 24px));max-height:min(78vh,620px);display:none;flex-direction:column;background:var(--panel,#111117);color:var(--text,#f2f1f5);border:1px solid rgba(227,59,75,.35);border-radius:16px;box-shadow:0 24px 60px -18px rgba(0,0,0,.75);overflow:hidden;font-family:inherit}
#igMusicPanel.open{display:flex}
body.timer-full-open #igMusicPanel{bottom:auto;top:calc(116px + env(safe-area-inset-top,0px));max-height:70vh}
.igm-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line,#272731)}
.igm-head b{font-size:13px;letter-spacing:.3px}.igm-head small{display:block;font:9px 'DM Mono',monospace;color:var(--muted,#92919e);margin-top:2px;letter-spacing:.6px}
.igm-x{background:none;border:0;color:var(--muted,#92919e);font-size:20px;cursor:pointer;padding:2px 6px}
.igm-now{padding:14px;display:grid;gap:10px}
.igm-title{font-weight:700;font-size:14px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.igm-sub{font:10px 'DM Mono',monospace;color:var(--muted,#92919e)}
.igm-seek{display:flex;align-items:center;gap:8px;font:10px 'DM Mono',monospace;color:var(--muted,#92919e)}
.igm-seek input{flex:1;accent-color:#e34a5a;min-width:0}
.igm-ctrls{display:flex;align-items:center;justify-content:center;gap:10px}
.igm-btn{width:40px;height:40px;border-radius:50%;border:1px solid var(--line,#272731);background:var(--panel2,#17171f);color:var(--text,#f2f1f5);font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.igm-btn.big{width:52px;height:52px;font-size:20px;background:linear-gradient(135deg,#e34a5a,#922332);border-color:transparent;color:#fff}
.igm-btn.on{border-color:#e34a5a;color:#ff8490;box-shadow:0 0 0 1px rgba(227,59,75,.35) inset}
.igm-vol{display:flex;align-items:center;gap:8px;font-size:13px}.igm-vol input{flex:1;accent-color:#e34a5a;min-width:0}
.igm-sync{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--muted,#92919e);cursor:pointer}.igm-sync input{accent-color:#e34a5a;width:16px;height:16px}
.igm-bar{display:flex;gap:8px;padding:0 14px 12px;flex-wrap:wrap}
.igm-add{flex:1;min-width:140px;padding:10px 12px;border-radius:10px;border:0;background:linear-gradient(135deg,#e34a5a,#922332);color:#fff;font-weight:700;font-size:12px;cursor:pointer}
.igm-clear{padding:10px 12px;border-radius:10px;border:1px solid var(--line,#272731);background:transparent;color:var(--muted,#92919e);font-size:11px;cursor:pointer}
.igm-list{overflow:auto;border-top:1px solid var(--line,#272731);flex:1;min-height:60px}
.igm-item{display:flex;align-items:center;gap:8px;padding:9px 14px;border-bottom:1px solid rgba(127,127,127,.12);cursor:pointer}
.igm-item.cur{background:rgba(227,59,75,.1)}
.igm-item .nm{flex:1;min-width:0;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.igm-item .sz{font:9px 'DM Mono',monospace;color:var(--muted,#92919e)}
.igm-item .ic{width:18px;text-align:center;color:#ff8490;font-size:12px}
.igm-del{background:none;border:0;color:var(--muted,#92919e);font-size:15px;cursor:pointer;padding:4px 6px}
.igm-empty{padding:22px 16px;text-align:center;color:var(--muted,#92919e);font-size:12px;line-height:1.6}
.igm-note{padding:8px 14px 12px;font-size:9px;color:var(--muted,#92919e);line-height:1.5}`;
    document.head.appendChild(st);
  }

  let fileInput = null;
  function pickFiles() {
    if (!fileInput) {
      fileInput = document.createElement('input');
      fileInput.type = 'file'; fileInput.multiple = true; fileInput.accept = 'audio/*,.mp3,.m4a,.aac,.wav,.ogg,.opus,.flac';
      fileInput.hidden = true;
      fileInput.addEventListener('change', async () => { const f = fileInput.files; await addFiles(f); fileInput.value = ''; });
      document.body.appendChild(fileInput);
    }
    fileInput.click();
  }

  function ensureUI() {
    injectStyle();
    if (!$('igMusicFab')) {
      const b = document.createElement('button');
      b.id = 'igMusicFab'; b.type = 'button'; b.title = 'Study Music'; b.setAttribute('aria-label', 'Study music'); b.textContent = '🎵';
      b.onclick = () => togglePanel();
      document.body.appendChild(b);
    }
    if (!$('igMusicPanel')) {
      const p = document.createElement('div'); p.id = 'igMusicPanel';
      document.body.appendChild(p);
    }
  }
  function updateFab() {
    const b = $('igMusicFab'); if (!b) return;
    b.classList.toggle('playing', !audio.paused && !!audio.src);
    b.textContent = (!audio.paused && audio.src) ? '🎶' : '🎵';
  }
  function updateSeek() {
    const r = $('igmSeek'), a = $('igmCur'), d = $('igmDur');
    if (!r) return;
    if (!seeking) { r.max = Math.floor(audio.duration || 0) || 0; r.value = Math.floor(audio.currentTime || 0); }
    if (a) a.textContent = clock(audio.currentTime);
    if (d) d.textContent = clock(audio.duration);
  }
  function renderPanel() {
    const p = $('igMusicPanel'); if (!p) return;
    p.classList.toggle('open', panelOpen);
    if (!panelOpen) return;
    const t = curTrack();
    const playing = !audio.paused && !!audio.src;
    const loopIcon = prefs.loop === 'one' ? '🔂' : '🔁';
    p.innerHTML = `
<div class="igm-head"><div><b>🎵 Study Music</b><small>${tracks.length} SONG${tracks.length === 1 ? '' : 'S'} · LOCAL ONLY</small></div><button class="igm-x" type="button" onclick="IGMUSIC.close()" aria-label="Close">×</button></div>
<div class="igm-now">
  <div><div class="igm-title">${t ? esc(t.name) : 'Koi song select nahi'}</div><div class="igm-sub">${t ? (playing ? '▶ Playing' : '⏸ Paused') + ' · ' + niceSize(t.size) : 'Neeche se song add karo ya list me tap karo'}</div></div>
  <div class="igm-seek"><span id="igmCur">0:00</span><input id="igmSeek" type="range" min="0" max="0" value="0" step="1"><span id="igmDur">0:00</span></div>
  <div class="igm-ctrls">
    <button class="igm-btn ${prefs.shuffle ? 'on' : ''}" type="button" onclick="IGMUSIC.shuffle()" title="Shuffle">🔀</button>
    <button class="igm-btn" type="button" onclick="IGMUSIC.prev()" title="Previous">⏮</button>
    <button class="igm-btn big" type="button" onclick="IGMUSIC.toggle()" title="Play / Pause">${playing ? '⏸' : '▶'}</button>
    <button class="igm-btn" type="button" onclick="IGMUSIC.next()" title="Next">⏭</button>
    <button class="igm-btn ${prefs.loop !== 'off' ? 'on' : ''}" type="button" onclick="IGMUSIC.loop()" title="Repeat: ${prefs.loop}">${prefs.loop === 'off' ? '➡️' : loopIcon}</button>
  </div>
  <div class="igm-vol"><span>🔈</span><input id="igmVol" type="range" min="0" max="100" value="${Math.round(prefs.vol * 100)}"><span>🔊</span></div>
  <label class="igm-sync"><input id="igmSync" type="checkbox" ${prefs.sync ? 'checked' : ''}> Timer start hote hi music play, pause pe music pause</label>
</div>
<div class="igm-bar"><button class="igm-add" type="button" onclick="IGMUSIC.add()">＋ Device se songs add karo</button>${tracks.length ? '<button class="igm-clear" type="button" onclick="IGMUSIC.clear()">Sab hatao</button>' : ''}</div>
<div class="igm-list">${tracks.length ? tracks.map(x => `<div class="igm-item ${x.id === curId ? 'cur' : ''}" onclick="IGMUSIC.play('${esc(x.id)}')"><span class="ic">${x.id === curId ? (playing ? '♫' : '▸') : '·'}</span><span class="nm">${esc(x.name)}</span><span class="sz">${niceSize(x.size)}</span><button class="igm-del" type="button" title="Remove" onclick="event.stopPropagation();IGMUSIC.remove('${esc(x.id)}')">✕</button></div>`).join('') : '<div class="igm-empty">Abhi koi song nahi 🎧<br>“Device se songs add karo” dabao aur apni mp3 / m4a files chuno.</div>'}</div>
<div class="igm-note">Songs sirf is browser me save hote hain (backup JSON me nahi jaate). Screen off hone par bhi music chalega; lock-screen se control kar sakte ho.</div>`;
    const seek = $('igmSeek');
    seek.addEventListener('input', () => { seeking = true; const c = $('igmCur'); if (c) c.textContent = clock(seek.value); });
    seek.addEventListener('change', () => { audio.currentTime = Number(seek.value) || 0; seeking = false; });
    $('igmVol').addEventListener('input', (e) => { prefs.vol = Number(e.target.value) / 100; audio.volume = prefs.vol; savePrefs(); });
    $('igmSync').addEventListener('change', (e) => { prefs.sync = !!e.target.checked; savePrefs(); });
    updateSeek();
  }
  function togglePanel(force) { panelOpen = typeof force === 'boolean' ? force : !panelOpen; renderPanel(); }

  window.IGMUSIC = {
    pause: () => { audio.pause(); autoStarted = false; },
    getTracks: () => tracks.map(t => ({ id: t.id, name: t.name, size: t.size })),
    getBlob: async (id) => { const t = tracks.find(x => x.id === id); return t ? t.blob : null; },
    open: () => togglePanel(true), close: () => togglePanel(false), toggle, next, prev,
    play: playId, remove: removeTrack, clear: clearAll, add: pickFiles,
    shuffle: () => { prefs.shuffle = !prefs.shuffle; savePrefs(); renderPanel(); },
    loop: () => { prefs.loop = prefs.loop === 'all' ? 'one' : (prefs.loop === 'one' ? 'off' : 'all'); audio.loop = prefs.loop === 'one'; savePrefs(); renderPanel(); }
  };

  function boot() { ensureUI(); loadTracks(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
