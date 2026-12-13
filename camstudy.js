/* IGRIS Cam Study + local timelapse add-on.
 * All captures and videos remain in this browser's IndexedDB. No network uploads.
 * Capture is foreground-only; browser/OS termination can interrupt the session.
 */
(function () {
  'use strict';

  const DB_NAME = 'igris-camstudy-local-v1';
  const DB_VERSION = 1;
  const CAPTURE_EVERY_MS = 30_000;
  const VIDEO_FRAME_MS = 100; // 10 fps output, one captured still per frame
  const MAX_CAPTURE_WIDTH = 1280;
  const MAX_CAPTURE_HEIGHT = 720;

  let idbPromise = null;
  let activeSessionId = null;
  let captureTick = null;
  let captureBusy = false;
  let capturePromise = null;
  let captureRetryAfter = 0;
  let wakeLockSentinel = null;
  let libraryCache = [];
  let storageCache = null;
  let lastFrameUrl = null;
  const videoUrls = new Map();
  const frameUrls = new Map();
  let libraryBusy = false;
  let videoBuildBusy = false;
  let lastError = '';

  const byId = (id) => document.getElementById(id);
  const safe = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const niceBytes = (n) => {
    if (!Number.isFinite(n) || n <= 0) return '0 B';
    const u = ['B','KB','MB','GB','TB']; const i = Math.min(u.length - 1, Math.floor(Math.log(n) / Math.log(1024)));
    return `${(n / Math.pow(1024, i)).toFixed(i ? 1 : 0)} ${u[i]}`;
  };
  const niceDuration = (ms) => {
    const sec = Math.max(0, Math.floor((ms || 0) / 1000));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };
  const dateTime = (ts) => ts ? new Date(ts).toLocaleString('en-IN', {day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit'}) : '—';
  const makeId = () => (window.crypto && window.crypto.randomUUID) ? window.crypto.randomUUID() : `cam-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const tell = (msg) => { try { if (typeof toast === 'function') toast(msg); else console.info('[IGRIS Cam Study]', msg); } catch (_) {} };

  function openDB() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) { reject(new Error('IndexedDB is unavailable in this browser.')); return; }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('sessions')) db.createObjectStore('sessions', {keyPath:'id'});
        if (!db.objectStoreNames.contains('frames')) {
          const s = db.createObjectStore('frames', {keyPath:'id'});
          s.createIndex('sessionId', 'sessionId', {unique:false});
          s.createIndex('sessionTs', ['sessionId','ts'], {unique:false});
        }
        if (!db.objectStoreNames.contains('videos')) {
          const s = db.createObjectStore('videos', {keyPath:'id'});
          s.createIndex('sessionId', 'sessionId', {unique:false});
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => { db.close(); idbPromise = null; };
        resolve(db);
      };
      req.onerror = () => reject(req.error || new Error('Could not open local recording storage.'));
      req.onblocked = () => reject(new Error('Close other IGRIS tabs to update local recording storage.'));
    });
    return idbPromise;
  }

  async function idbRequest(store, method, value, key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const mode = method === 'get' || method === 'getAll' || method === 'getAllKeys' || method === 'count' ? 'readonly' : 'readwrite';
      const tx = db.transaction(store, mode);
      const os = tx.objectStore(store);
      let req;
      let settled = false;
      try { req = key === undefined ? os[method](value) : os[method](value, key); }
      catch (e) { reject(e); return; }
      // Wait for the full transaction to commit so quota aborts are not reported as success.
      req.onsuccess = () => {
        if (mode === 'readonly') { settled = true; resolve(req.result); }
      };
      req.onerror = () => { if (!settled) { settled = true; reject(req.error || new Error(`IndexedDB ${method} failed.`)); } };
      tx.oncomplete = () => { if (!settled) { settled = true; resolve(req.result); } };
      tx.onabort = () => { if (!settled) { settled = true; reject(tx.error || new Error('Local storage transaction aborted (quota or blocked).')); } };
      tx.onerror = () => { if (!settled) { settled = true; reject(tx.error || new Error(`IndexedDB ${method} failed.`)); } };
    });
  }

  async function saveRecord(store, record) { return idbRequest(store, 'put', record); }
  async function getRecord(store, key) { return idbRequest(store, 'get', key); }
  async function allRecords(store) { return idbRequest(store, 'getAll'); }
  async function framesForSession(sessionId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('frames', 'readonly');
      const req = tx.objectStore('frames').index('sessionId').getAll(sessionId);
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error || new Error('Could not read capture frames.'));
    });
  }
  async function frameKeysForSession(sessionId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('frames', 'readonly');
      const req = tx.objectStore('frames').index('sessionId').getAllKeys(sessionId);
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error || new Error('Could not read frame index.'));
    });
  }
  async function frameMetaForSession(sessionId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const out = []; const tx = db.transaction('frames', 'readonly');
      const req = tx.objectStore('frames').index('sessionId').openCursor(IDBKeyRange.only(sessionId));
      req.onsuccess = () => { const cur = req.result; if (!cur) return resolve(out); out.push({key:cur.primaryKey, ts:cur.value && cur.value.ts || 0}); cur.continue(); };
      req.onerror = () => reject(req.error || new Error('Could not read frame metadata.'));
    });
  }

  async function removeSessionData(sessionId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['sessions','frames','videos'], 'readwrite');
      tx.objectStore('sessions').delete(sessionId);
      for (const name of ['frames','videos']) {
        const store = tx.objectStore(name);
        const req = store.index('sessionId').openCursor(IDBKeyRange.only(sessionId));
        req.onsuccess = () => { const cursor = req.result; if (cursor) { cursor.delete(); cursor.continue(); } };
      }
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error('Could not delete local recording.'));
      tx.onabort = () => reject(tx.error || new Error('Delete operation aborted.'));
    });
  }
  async function removeFrames(sessionId) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('frames', 'readwrite');
      const req = tx.objectStore('frames').index('sessionId').openCursor(IDBKeyRange.only(sessionId));
      req.onsuccess = () => { const cursor = req.result; if (cursor) { cursor.delete(); cursor.continue(); } };
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error('Could not remove frames.'));
    });
  }

  async function acquireWakeLock() {
    if (document.hidden || !('wakeLock' in navigator)) return false;
    try {
      if (wakeLockSentinel && !wakeLockSentinel.released) return true;
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => { wakeLockSentinel = null; });
      return true;
    } catch (err) {
      lastError = `Screen Wake Lock unavailable: ${err && err.message ? err.message : 'permission denied'}`;
      return false;
    }
  }
  async function releaseWakeLock() {
    if (wakeLockSentinel) { try { await wakeLockSentinel.release(); } catch (_) {} wakeLockSentinel = null; }
  }

  function getVideoElement() { return byId('camStudyVideo'); }
  function cameraReady() {
    const video = getVideoElement();
    return !!(video && video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0 && camStream);
  }
  function resizeForCapture(w, h) {
    // Limit long/short edges separately so portrait frames are not squashed to 405×720.
    const long = Math.max(w, h), short = Math.min(w, h);
    const longLimit = Math.max(MAX_CAPTURE_WIDTH, MAX_CAPTURE_HEIGHT);
    const shortLimit = Math.min(MAX_CAPTURE_WIDTH, MAX_CAPTURE_HEIGHT);
    const ratio = Math.min(1, longLimit / long, shortLimit / short);
    return {w: Math.max(1, Math.round(w * ratio)), h: Math.max(1, Math.round(h * ratio))};
  }
  /** Draw image letterboxed into canvas (no stretch when mixing portrait/landscape). */
  function drawLetterbox(ctx, image, cw, ch) {
    const iw = image.width || image.naturalWidth || cw;
    const ih = image.height || image.naturalHeight || ch;
    if (!iw || !ih) { ctx.drawImage(image, 0, 0, cw, ch); return; }
    const scale = Math.min(cw / iw, ch / ih);
    const dw = Math.max(1, Math.round(iw * scale));
    const dh = Math.max(1, Math.round(ih * scale));
    const dx = Math.floor((cw - dw) / 2);
    const dy = Math.floor((ch - dh) / 2);
    ctx.fillStyle = '#0a0a0e';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(image, dx, dy, dw, dh);
  }
  function blobFromCanvas(canvas, type, quality) {
    return new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('Browser could not encode the captured frame.')), type, quality));
  }
  async function decodeFrameBlob(blob) {
    if (typeof createImageBitmap === 'function') { const bitmap = await createImageBitmap(blob); return {image:bitmap, release:() => { if (bitmap.close) bitmap.close(); }}; }
    const url = URL.createObjectURL(blob);
    try { const image = new Image(); image.src = url; await new Promise((resolve,reject) => { image.onload=resolve; image.onerror=()=>reject(new Error('This browser could not decode a saved frame.')); }); return {image, release:() => URL.revokeObjectURL(url)}; }
    catch (e) { URL.revokeObjectURL(url); throw e; }
  }

  async function captureFrame(force) {
    if (!activeSessionId || document.hidden) return false;
    if (captureBusy) return capturePromise || false;
    const sessionId = activeSessionId;
    captureBusy = true;
    capturePromise = (async () => {
      try {
        const session = await getRecord('sessions', sessionId);
        if (!session || session.status !== 'recording') return false;
        if (!cameraReady()) {
          setCaptureStatus('Camera preview is not ready. Keep Cam Study open and camera enabled.');
          return false;
        }
        // Pause cleanly near quota so writes are not lost after a successful request that later aborts.
        try {
          if (navigator.storage && navigator.storage.estimate) {
            const est = await navigator.storage.estimate();
            if (est && est.quota && Number.isFinite(est.usage) && est.usage / est.quota >= 0.97) {
              setCaptureStatus('Storage almost full (≥97%). Capture paused — export videos or free space.');
              tell('Storage almost full. Capture paused at 97% quota.');
              captureRetryAfter = Date.now() + 60_000;
              return false;
            }
            if (est && est.quota && Number.isFinite(est.usage) && est.usage / est.quota >= 0.85) {
              setCaptureStatus(`Storage high (${Math.round(100 * est.usage / est.quota)}%). Export soon.`);
            }
          }
        } catch (_) {}
        const video = getVideoElement();
        const size = resizeForCapture(video.videoWidth, video.videoHeight);
        const canvas = document.createElement('canvas'); canvas.width = size.w; canvas.height = size.h;
        const ctx = canvas.getContext('2d', {alpha:false});
        ctx.drawImage(video, 0, 0, size.w, size.h);
        try { bakeSticker(ctx, size.w, size.h); } catch (_) {}
        const blob = await blobFromCanvas(canvas, 'image/jpeg', 0.74);
        const ts = Date.now();
        const id = `${session.id}:${ts}:${makeId().slice(-6)}`;
        await saveRecord('frames', {id, sessionId:session.id, ts, blob, mime:blob.type || 'image/jpeg', bytes:blob.size});
        if (session.lastCaptureTs) {
          const intervals = Math.max(1, Math.round((ts - session.lastCaptureTs) / CAPTURE_EVERY_MS));
          const missed = Math.max(0, intervals - 1);
          session.missedIntervals = (session.missedIntervals || 0) + missed;
          if (missed) {
            session.gaps = session.gaps || [];
            session.gaps.push({from:session.lastCaptureTs + CAPTURE_EVERY_MS, to:ts - CAPTURE_EVERY_MS, missed});
            if (session.gaps.length > 100) session.gaps.shift();
          }
        }
        session.lastCaptureTs = ts;
        session.lastCaptureId = id;
        session.captureCount = (session.captureCount || 0) + 1;
        session.nextCaptureTs = ts + CAPTURE_EVERY_MS;
        await saveRecord('sessions', session);
        setLatestFrame(blob, ts);
        captureRetryAfter = 0;
        setCaptureStatus(`Saved locally · ${session.captureCount} frame${session.captureCount === 1 ? '' : 's'} captured`);
        // Lightweight status update only — full library rebuild was killing video playback every 30s.
        updateCaptureCountdown();
        return true;
      } catch (err) {
        lastError = err && err.message ? err.message : 'Frame capture failed.';
        captureRetryAfter = Date.now() + CAPTURE_EVERY_MS;
        setCaptureStatus(`Capture issue: ${lastError}`);
        tell(lastError);
        return false;
      } finally {
        captureBusy = false;
        capturePromise = null;
      }
    })();
    return capturePromise;
  }

  function setLatestFrame(blob, ts) {
    const img = byId('camLatestFrame');
    const text = byId('camLatestFrameTime');
    if (lastFrameUrl) { URL.revokeObjectURL(lastFrameUrl); lastFrameUrl = null; }
    lastFrameUrl = URL.createObjectURL(blob);
    if (img) { img.src = lastFrameUrl; img.hidden = false; }
    const empty = byId('camNoFrame'); if (empty) empty.hidden = true;
    if (text) text.textContent = `Latest capture · ${dateTime(ts)}`;
    // Full-screen PiP still
    try {
      const still = byId('tfCamPipStill');
      if (still) { still.src = lastFrameUrl; still.hidden = false; still.style.transform = (typeof camFacingMode !== 'undefined' && camFacingMode === 'environment') ? 'scaleX(1)' : 'scaleX(-1)'; }
      const live = byId('tfCamPip'); if (live) live.hidden = true;
    } catch (_) {}
  }
  function setCaptureStatus(message) { const el = byId('camCaptureStatus'); if (el) el.textContent = message; }
  function camRefreshStats() { updateCaptureCountdown(); }
  function updateCaptureCountdown() {
    const el = byId('camNextCapture');
    const status = byId('camCaptureStatus');
    if (!el) return;
    if (!activeSessionId) { el.textContent = '—'; return; }
    getRecord('sessions', activeSessionId).then(s => {
      if (!s || s.status !== 'recording') { el.textContent = '—'; return; }
      const left = Math.max(0, Math.ceil(((s.nextCaptureTs || Date.now()) - Date.now()) / 1000));
      el.textContent = `${String(Math.floor(left / 60)).padStart(2,'0')}:${String(left % 60).padStart(2,'0')}`;
      if (status && !captureBusy) status.textContent = !camCameraEnabled ? `Camera is off · ${s.captureCount || 0} frames saved; capture will resume when camera is on.` : `Recording locally · ${s.captureCount || 0} frames saved`;
    }).catch(() => { el.textContent = '—'; });
  }
  function startCaptureLoop() {
    if (captureTick) clearInterval(captureTick);
    captureTick = setInterval(async () => {
      if (!activeSessionId || document.hidden) return;
      const s = await getRecord('sessions', activeSessionId).catch(() => null);
      if (!s || s.status !== 'recording') { stopCaptureLoop(); return; }
      if (Date.now() - (s.lastCheckpointTs || 0) >= 5000) await updateSessionActiveTime(s, false);
      if (camCameraEnabled && Date.now() >= Math.max((s.nextCaptureTs || 0), captureRetryAfter)) await captureFrame(false);
      updateCaptureCountdown();
    }, 1000);
    captureFrame(true).then(updateCaptureCountdown).catch(() => {});
  }
  function stopCaptureLoop() { if (captureTick) { clearInterval(captureTick); captureTick = null; } }

  async function activateCamera() {
    if (camCameraEnabled && camStream) return true;
    if (typeof window.toggleCamStudyCamera !== 'function') throw new Error('Camera controls are unavailable.');
    await window.toggleCamStudyCamera();
    // The existing IGRIS camera handler renders the video element after permission is granted.
    for (let i = 0; i < 20; i++) {
      await new Promise(r => setTimeout(r, 100));
      if (camCameraEnabled && camStream && getVideoElement()) break;
    }
    const video = getVideoElement();
    if (!camCameraEnabled || !camStream || !video) throw new Error('Camera could not be started. Check browser permission and HTTPS.');
    video.muted = true; video.playsInline = true;
    await video.play().catch(() => {});
    if (video.readyState < 2) await new Promise((resolve, reject) => {
      const done = () => { cleanup(); resolve(); };
      const fail = () => { cleanup(); reject(new Error('Camera preview did not become ready.')); };
      const cleanup = () => { video.removeEventListener('loadeddata', done); video.removeEventListener('error', fail); };
      video.addEventListener('loadeddata', done, {once:true}); video.addEventListener('error', fail, {once:true});
      setTimeout(() => { cleanup(); reject(new Error('Camera preview timed out.')); }, 6000);
    });
    return true;
  }

  async function createSession() {
    const subjectEl = byId('camStudySubject'), topicEl = byId('camStudyTopic');
    if (typeof window.saveCamStudyPrefs === 'function') window.saveCamStudyPrefs();
    const session = {
      id:makeId(), status:'recording', subject:(subjectEl && subjectEl.value) || (db.settings && db.settings.camStudySubject) || 'Physics',
      topic:(topicEl && topicEl.value.trim()) || (db.settings && db.settings.camStudyTopic) || '',
      startTs:Date.now(), activeSegmentStartTs:Date.now(), totalActiveMs:0, lastCaptureTs:0, nextCaptureTs:Date.now(),
      captureCount:0, missedIntervals:0, gaps:[], intervalMs:CAPTURE_EVERY_MS, videoId:null, framesRemoved:false, lastActiveCheckpointTs:Date.now(), createdAt:Date.now()
    };
    await saveRecord('sessions', session);
    activeSessionId = session.id;
    return session;
  }

  async function startSharedStudyTimer() {
    if (typeof window.saveCamStudyPrefs === 'function') window.saveCamStudyPrefs();
    const subjectEl = byId('camStudySubject'), topicEl = byId('camStudyTopic');
    camStudySessionSubject = (subjectEl && subjectEl.value) || (db.settings && db.settings.camStudySubject) || 'Physics';
    camStudySessionTopic = (topicEl && topicEl.value.trim()) || (db.settings && db.settings.camStudyTopic) || '';
    const missionLinked = !!(typeof timerMissionId !== 'undefined' && timerMissionId);
    // Mission timer already running → keep it (linked Cam Study). Don't overwrite mission label/clock.
    if (missionLinked) {
      if (!timerRunning) {
        try { if (typeof startTimer === 'function') startTimer(); } catch (_) {}
      }
      return;
    }
    // Plain Focus Room segment: flush then switch label to Cam Study
    if (timerRunning && timerLabel !== 'Cam Study') {
      try { if (typeof startTimer === 'function') startTimer(); } catch (_) {}
    } else if (!timerRunning && timerLabel !== 'Cam Study' && timerSeconds > 0 && timerSeconds < timerInitial) {
      try { if (typeof flushPlainTimerSession === 'function') flushPlainTimerSession(); } catch (_) {}
      try { if (typeof resetCurrentTimer === 'function') resetCurrentTimer(); } catch (_) {}
    }
    timerLabel = 'Cam Study';
    if (!timerRunning) {
      if (timerSeconds <= 0) { timerInitial = 12 * 60 * 60; timerSeconds = timerInitial; }
      startTimer();
    }
  }

  async function startCamStudy() {
    if (activeSessionId) { tell('A Cam Study capture session is already active.'); return; }
    const startBtn = byId('camStartCaptureSession'); if (startBtn) { startBtn.disabled = true; startBtn.textContent = 'Starting…'; }
    try {
      await activateCamera();
      await startSharedStudyTimer();
      const session = await createSession();
      // Tag linked mission on the capture session for later stats
      try {
        if (typeof timerMissionId !== 'undefined' && timerMissionId) {
          session.missionId = timerMissionId;
          session.linkedMission = true;
          await saveRecord('sessions', session);
        }
      } catch (_) {}
      await acquireWakeLock();
      startCaptureLoop();
      renderExtraControls();
      const linked = !!(typeof timerMissionId !== 'undefined' && timerMissionId);
      tell(linked ? 'Cam Study + mission timer linked · capture every 30s 🔒' : 'Cam Study started · local capture every 30 seconds 🔒');
    } catch (err) {
      stopCaptureLoop();
      if (camCameraEnabled && typeof window.stopCamStudyCamera === 'function') window.stopCamStudyCamera(true);
      // Only stop timer if it was a pure Cam Study clock (not a mission)
      if (timerRunning && timerLabel === 'Cam Study' && !(typeof timerMissionId !== 'undefined' && timerMissionId)) {
        try { startTimer(); } catch (_) {}
        timerLabel = '';
      }
      tell(err && err.message ? err.message : 'Cam Study could not start.');
    } finally { const b = byId('camStartCaptureSession'); if (b) { b.disabled = false; b.textContent = 'Start Cam Study'; } }
  }

  async function updateSessionActiveTime(session, closeSegment) {
    const now = Date.now();
    const from = session.lastActiveCheckpointTs || session.activeSegmentStartTs || 0;
    if (from) session.totalActiveMs = (session.totalActiveMs || 0) + Math.max(0, now - from);
    session.lastActiveCheckpointTs = closeSegment ? 0 : now;
    if (closeSegment) session.activeSegmentStartTs = 0;
    session.lastCheckpointTs = now;
    await saveRecord('sessions', session);
  }

  async function endCamStudy(markComplete, quiet) {
    if (!activeSessionId) return;
    const id = activeSessionId;
    stopCaptureLoop();
    try {
      if (capturePromise) await capturePromise;
      if (markComplete && !document.hidden && camCameraEnabled) await captureFrame(true);
      const session = await getRecord('sessions', id);
      activeSessionId = null;
      if (session) {
        await updateSessionActiveTime(session, true);
        session.status = markComplete ? 'complete' : 'interrupted';
        session.endTs = markComplete ? Date.now() : null;
        session.interruptionReason = markComplete ? '' : 'Cam Study was left or the page became inactive.';
        session.durationMs = session.totalActiveMs || 0;
        await saveRecord('sessions', session);
      }
    } catch (err) { activeSessionId = null; tell(err.message || 'Could not finish local session metadata.'); }
    activeSessionId = null;
    const missionLinked = !!(typeof timerMissionId !== 'undefined' && timerMissionId);
    if (missionLinked) {
      // Keep mission focus timer running; only stop camera capture
      try { if (typeof flushMissionSession === 'function') flushMissionSession(); } catch (_) {}
    } else if (timerRunning && timerLabel === 'Cam Study') {
      try { startTimer(); } catch (_) {}
      timerLabel = '';
    } else if (typeof window.flushPlainTimerSession === 'function') {
      try { window.flushPlainTimerSession(); } catch (_) {}
      if (timerLabel === 'Cam Study') timerLabel = '';
    }
    if (typeof window.stopCamStudyCamera === 'function') window.stopCamStudyCamera(current === 'camstudy');
    await releaseWakeLock();
    if (current === 'camstudy') { render(); }
    camRefreshLibrary();
    if (!quiet) tell(markComplete ? 'Cam Study ended. Your frames are saved locally; generate the timelapse when ready.' : 'Cam Study paused. Saved frames are available for recovery.');
  }

  async function markInterrupted(reason) {
    if (!activeSessionId) return;
    const id = activeSessionId;
    stopCaptureLoop();
    if (capturePromise) { try { await capturePromise; } catch (_) {} }
    activeSessionId = null;
    try {
      const session = await getRecord('sessions', id);
      if (session) {
        await updateSessionActiveTime(session, true);
        session.status = 'interrupted'; session.endTs = null; session.interruptionReason = reason || 'Page became inactive';
        await saveRecord('sessions', session);
      }
    } catch (_) {}
    activeSessionId = null;
    if (timerRunning && timerLabel === 'Cam Study') startTimer();
    timerLabel = '';
    if (typeof window.stopCamStudyCamera === 'function') window.stopCamStudyCamera(current === 'camstudy');
    releaseWakeLock();
    if (current === 'camstudy') render();
    camRefreshLibrary();
  }

  async function resumeSession(sessionId) {
    if (activeSessionId) { tell('Another Cam Study capture is running.'); return; }
    try {
      await activateCamera();
      const session = await getRecord('sessions', sessionId);
      if (!session || !['interrupted','recording','complete'].includes(session.status)) throw new Error('Recovery session was not found.');
      session.status = 'recording'; session.activeSegmentStartTs = Date.now(); session.lastActiveCheckpointTs = Date.now(); session.endTs = null; session.interruptionReason = '';
      session.nextCaptureTs = Date.now();
      await saveRecord('sessions', session);
      activeSessionId = session.id;
      if (timerRunning && timerLabel !== 'Cam Study') startTimer();
      timerLabel = 'Cam Study';
      if (!timerRunning) {
        if (timerSeconds <= 0) { timerInitial = 12 * 60 * 60; timerSeconds = timerInitial; }
        startTimer();
      }
      await acquireWakeLock();
      startCaptureLoop();
      if (current === 'camstudy') render();
      tell('Saved Cam Study resumed. The inactive period will not be counted as capture time.');
    } catch (err) { tell(err.message || 'Could not resume this recording.'); }
  }

  async function finishRecoveredSession(sessionId) {
    const session = await getRecord('sessions', sessionId);
    if (!session) return;
    if (!confirm('Finish this saved Cam Study session? Its existing frames will be kept and can be turned into a timelapse. No frames are created for the time the app was inactive.')) return;
    session.status = 'complete'; session.endTs = Date.now(); session.interruptionReason = '';
    session.durationMs = session.totalActiveMs || 0;
    await saveRecord('sessions', session);
    camRefreshLibrary();
    tell('Saved session marked complete.');
  }

  function sessionHtml(s) {
    const isReady = !!s.videoId;
    const unfinished = ['interrupted','processing'].includes(s.status) || (s.status === 'recording' && activeSessionId !== s.id);
    const dur = Number.isFinite(s.durationMs) ? s.durationMs : (Number.isFinite(s.totalActiveMs) ? s.totalActiveMs : 0);
    const status = s.status === 'ready' || isReady ? 'VIDEO READY' : s.status === 'recording' ? 'CAPTURING' : s.status === 'complete' ? 'READY TO BUILD' : s.status === 'processing' ? 'PROCESSING' : 'INTERRUPTED';
    const actions = s.status === 'recording' && activeSessionId === s.id ? '<span class="tag green">LIVE SESSION</span>' : unfinished
      ? `<button class="btn mini" onclick="IGRISCAM.resume('${safe(s.id)}')">Resume</button><button class="btn secondary mini" onclick="IGRISCAM.finishRecovered('${safe(s.id)}')">Finish</button>`
      : (!isReady && (s.captureCount || 0) > 0 ? `<button class="btn mini" onclick="IGRISCAM.buildVideo('${safe(s.id)}')">Generate timelapse</button>` : '');
    const download = isReady ? `<button class="btn secondary mini" onclick="IGRISCAM.download('${safe(s.id)}')">Download</button><button class="btn ghost mini" onclick="IGRISCAM.rename('${safe(s.id)}')">Rename</button>${!s.framesRemoved?`<button class="btn ghost mini" onclick="IGRISCAM.removeFrames('${safe(s.id)}')">Remove source frames</button>`:''}<button class="btn danger mini" onclick="IGRISCAM.remove('${safe(s.id)}')">Delete</button>` : `<button class="btn danger mini" onclick="IGRISCAM.remove('${safe(s.id)}')">Delete</button>`;
    const video = isReady ? `<video class="cam-timelapse-video" controls playsinline preload="metadata" poster="${safe(frameUrlFor(s.id) || '')}" src="${safe(videoUrlFor(s.videoId) || '')}"></video>` : (frameUrlFor(s.id) ? `<img class="cam-timelapse-poster" src="${safe(frameUrlFor(s.id))}" alt="Latest saved frame">` : '');
    return `<article class="cam-video-card"><div class="cam-video-card-top"><div><b>${safe(s.title || s.topic || s.subject || 'Cam Study')}</b><small>${s.isDayMerge ? `Daily merge · ${new Date(s.startTs).toLocaleDateString('en-IN')}` : `${dateTime(s.startTs)} · ${safe(s.subject || 'Study')}`}</small></div><span class="tag ${isReady?'green':unfinished?'gold':'blue'}">${status}</span></div>${video}<div class="cam-video-meta"><span>Study ${niceDuration(dur)}</span><span>${s.captureCountKept || s.captureCount || 0} frames</span><span>${s.videoBytes ? niceBytes(s.videoBytes) : 'Video not generated'}</span><span>Video ${s.videoDurationMs ? niceDuration(s.videoDurationMs) : '—'}</span><span>${s.isDayMerge ? `${(s.sourceSessionIds||[]).length} source sessions` : (s.missedIntervals ? `${s.missedIntervals} missed interval(s)` : 'No recorded gaps')}</span></div><div class="actions cam-video-actions">${actions}${download}</div>${s.gaps && s.gaps.length ? `<small class="muted">Capture gaps: ${s.gaps.slice(0,4).map(g => `${dateTime(g.from)}–${dateTime(g.to)} (${g.missed} missed)`).join(' · ')}</small>` : ''}${s.isDayMerge ? '<small class="muted">Daily merge video. Original session frames were kept separately.</small>' : (s.framesRemoved ? '<small class="muted">Source frames were removed. This session cannot be included in a future daily merge.</small>' : (isReady ? '<small class="muted">Keep source frames until you have created your End-of-Day merged video.</small>' : ''))}</article>`;
  }

  function videoUrlFor(videoId) {
    return videoUrls.get(videoId) || '';
  }
  function frameUrlFor(sessionId) { return frameUrls.get(sessionId) || ''; }

  async function loadVideoUrl(s) {
    let videoRecord = null;
    if (s.videoId) {
      videoRecord = await getRecord('videos', s.videoId).catch(() => null);
      if (videoRecord && videoRecord.blob && !videoUrls.has(s.videoId)) videoUrls.set(s.videoId, URL.createObjectURL(videoRecord.blob));
      if (videoRecord && videoRecord.thumbnail && !frameUrls.has(s.id)) frameUrls.set(s.id, URL.createObjectURL(videoRecord.thumbnail));
    }
    if (!frameUrls.has(s.id) && !s.framesRemoved) {
      const keys = await frameKeysForSession(s.id).catch(() => []);
      if (keys.length) { const frame = await getRecord('frames', keys[0]).catch(() => null); if (frame && frame.blob) frameUrls.set(s.id, URL.createObjectURL(frame.blob)); }
    }
  }

  async function camRefreshLibrary() {
    if (libraryBusy) return;
    libraryBusy = true;
    try {
      const sessions = await allRecords('sessions');
      libraryCache = (sessions || []).sort((a,b) => (b.startTs || 0) - (a.startTs || 0));
      for (const s of libraryCache) if (s.videoId) await loadVideoUrl(s);
      storageCache = await storageEstimate();
      if (current === 'camstudy') renderExtraControls();
    } catch (err) {
      lastError = err.message || 'Could not load local timelapses.';
      const list = byId('camTimelapseList'); if (list) list.innerHTML = `<p class="cam-warning">${safe(lastError)}</p>`;
    } finally { libraryBusy = false; }
  }

  async function sumStoreBytes(storeName) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      let sum = 0; const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).openCursor();
      req.onsuccess = () => { const cur = req.result; if (!cur) return resolve(sum); const v = cur.value || {}; sum += v.bytes || (v.blob && v.blob.size) || 0; cur.continue(); };
      req.onerror = () => reject(req.error || new Error('Storage summary failed.'));
    });
  }
  async function storageEstimate() {
    let est = null;
    try { if (navigator.storage && navigator.storage.estimate) est = await navigator.storage.estimate(); } catch (_) {}
    let framesBytes = 0, videosBytes = 0;
    try { framesBytes = await sumStoreBytes('frames'); videosBytes = await sumStoreBytes('videos'); } catch (_) {}
    return {usage:est && Number.isFinite(est.usage) ? est.usage : null, quota:est && Number.isFinite(est.quota) ? est.quota : null, framesBytes, videosBytes, recordings:libraryCache.length};
  }

  function capturePanelHtml() {
    const running = !!activeSessionId;
    return `<section class="card cam-capture-panel"><div class="cam-capture-panel-head"><div><span class="cam-kicker">LOCAL TIMELAPSE CAPTURE</span><h2>30-second study snapshots</h2><p>Images are saved on this device in IndexedDB. No audio and no cloud upload.</p></div><span class="tag ${running?'green':'blue'}" id="camCaptureStatusTag">${running?'CAPTURING':'STANDBY'}</span></div><div class="cam-capture-panel-grid"><div class="cam-latest-frame-wrap"><img id="camLatestFrame" alt="Latest local study capture" hidden><div class="cam-no-frame" id="camNoFrame">◉<span>Latest frame appears here</span></div><small id="camLatestFrameTime">No capture yet</small></div><div class="cam-capture-info"><div><small>NEXT CAPTURE IN</small><b id="camNextCapture">${running?'00:30':'—'}</b></div><div><small>CAPTURE INTERVAL</small><b>30 seconds</b></div><div><small>CAMERA / MIC</small><b>Video only · no audio</b></div><p id="camCaptureStatus">${running?'Recording locally':'Start a Cam Study session to begin automatic captures.'}</p></div></div><div class="actions cam-capture-actions"><button class="btn" id="camStartCaptureSession" onclick="IGRISCAM.start()" ${running?'disabled':''}>Start Cam Study</button><button class="btn danger" id="camEndCaptureSession" onclick="IGRISCAM.end()" ${running?'':'disabled'}>End Cam Study</button><button class="btn secondary" onclick="IGRISCAM.storagePersist()" title="Asks the browser not to auto-delete this site's offline data under storage pressure">Protect storage (keep data)</button></div><small class="muted cam-limit-note">Foreground-only: capture pauses when this tab is hidden, when you leave this section, or when Android suspends the browser. Existing saved frames remain available for recovery. A PWA cannot guarantee a 12-hour background camera session.</small></section>`;
  }

  function renderExtraControls() {
    if (current !== 'camstudy') return;
    const panel = byId('camCapturePanelMount');
    if (!panel) return;
    panel.innerHTML = capturePanelHtml();
    const recoveryMount = byId('camRecoveryMount');
    if (recoveryMount) { const recoveries = libraryCache.filter(s => s.status === 'interrupted' && (s.captureCount || 0) > 0); recoveryMount.innerHTML = recoveries.length ? `<section class="card cam-recovery-card"><div class="cam-card-head"><div><span class="cam-kicker">RECOVERY</span><h2>Unfinished Cam Study session</h2></div><span class="tag gold">SAVED LOCALLY</span></div>${recoveries.map(s => `<div class="cam-recovery-row"><div><b>${safe(s.title || s.topic || s.subject || 'Cam Study')}</b><small>${dateTime(s.startTs)} · ${s.captureCount || 0} frames · ${s.missedIntervals || 0} missed interval(s)</small><p>Inactive time is not recorded. Resume needs camera permission again; Finish keeps the captured frames for timelapse creation.</p></div><div class="actions"><button class="btn mini" onclick="IGRISCAM.resume('${safe(s.id)}')">Resume</button><button class="btn secondary mini" onclick="IGRISCAM.finishRecovered('${safe(s.id)}')">Finish</button></div></div>`).join('')}</section>` : ''; }
    if (activeSessionId) {
      getRecord('sessions', activeSessionId).then(s => {
        if (!s) return;
        const tag = byId('camCaptureStatusTag'); if (tag) tag.textContent = 'CAPTURING';
        const no = byId('camNoFrame'); if (no && s.lastCaptureId) no.hidden = true;
        if (s.lastCaptureId) getRecord('frames', s.lastCaptureId).then(f => { if (f && f.blob) setLatestFrame(f.blob, f.ts); }).catch(() => {});
      }).catch(() => {});
    }
    const btn = byId('camStartCaptureSession'); if (btn && activeSessionId) btn.disabled = true;
    const end = byId('camEndCaptureSession'); if (end) end.disabled = !activeSessionId;
    const next = byId('camNextCapture'); if (next && activeSessionId) updateCaptureCountdown();
    renderLibrary();
    try { musicSegInit(); } catch (_) {}
  }

  function renderLibrary() {
    const list = byId('camTimelapseList'); if (!list) return;
    if (!libraryCache.length) { list.innerHTML = '<div class="empty">No Cam Study recordings yet. Start a session to create your first local timelapse.</div>'; }
    else list.innerHTML = libraryCache.map(sessionHtml).join('');
    const status = byId('camStorageMeta');
    if (status) {
      const st = storageCache || {};
      status.innerHTML = `<b>${libraryCache.length}</b> recordings · <b>${niceBytes(st.framesBytes || 0)}</b> frames · <b>${niceBytes(st.videosBytes || 0)}</b> videos${st.usage != null && st.quota ? ` · origin ${niceBytes(st.usage)} / ${niceBytes(st.quota)} · approx. ${niceBytes(Math.max(0,st.quota-st.usage))} available` : ''}`;
    }
    const warn = byId('camStorageWarning');
    if (warn) {
      if (storageCache && storageCache.quota && storageCache.usage / storageCache.quota > .85) { warn.textContent = 'Storage is getting low. Export videos and remove only recordings you no longer need.'; warn.hidden = false; }
      else { warn.hidden = true; }
    }
  }

  /* ---------- Cam Study page layout: tabs (Capture / Timelapses / Customize / Today) ---------- */
  let camTabSel = 'capture';
  function recoveryBlockHtml() {
    const recoveries = libraryCache.filter(s => s.status === 'interrupted' && (s.captureCount || 0) > 0);
    const recoveryHtml = recoveries.length ? `<section class="card cam-recovery-card"><div class="cam-card-head"><div><span class="cam-kicker">RECOVERY</span><h2>Unfinished Cam Study session</h2></div><span class="tag gold">SAVED LOCALLY</span></div>${recoveries.map(s => `<div class="cam-recovery-row"><div><b>${safe(s.title || s.topic || s.subject || 'Cam Study')}</b><small>${dateTime(s.startTs)} · ${s.captureCount || 0} frames · ${s.missedIntervals || 0} missed interval(s)</small><p>Inactive time is not recorded. Resume needs camera permission again; Finish keeps the captured frames for timelapse creation.</p></div><div class="actions"><button class="btn mini" onclick="IGRISCAM.resume('${safe(s.id)}')">Resume</button><button class="btn secondary mini" onclick="IGRISCAM.finishRecovered('${safe(s.id)}')">Finish</button></div></div>`).join('')}</section>` : '';
    return recoveryHtml;
  }
  function libraryHtml() { return `<section class="cam-library-section"><div class="section-head"><h2>My Timelapses</h2><small>LOCAL DEVICE LIBRARY</small></div><div class="card cam-merge-day-card"><div><span class="cam-kicker">END-OF-DAY EXPORT</span><h3>Merge Day Timelapses</h3><p>Combine all saved Cam Study captures from one date into a single daily video. Sessions must still have their source frames; export the merged video before removing those frames.</p></div><div class="cam-merge-controls"><label for="camMergeDate">Study date</label><input id="camMergeDate" type="date" value="${(typeof today==='function'?today():(new Date().getFullYear()+'-'+String(new Date().getMonth()+1).padStart(2,'0')+'-'+String(new Date().getDate()).padStart(2,'0')))}"><button class="btn" onclick="IGRISCAM.mergeDay()">Merge selected day</button></div><small id="camMergeStatus" class="muted">Videos are generated locally on this device. Long days may take several minutes.</small></div><div class="card cam-storage-card"><div><b>Storage manager</b><p id="camStorageMeta">Checking local storage…</p><small id="camStorageWarning" class="cam-storage-warning" hidden></small></div><div class="actions"><button class="btn secondary mini" onclick="IGRISCAM.refresh()">Refresh storage</button></div></div><div id="camTimelapseList" class="cam-timelapse-list"><div class="empty">Loading your local recordings…</div></div></section>`; }
  const CAM_TABS = [['capture','◉ Capture'],['library','🎞 Timelapses'],['custom','🎛 Customize'],['today','📋 Today']];
  function extraPanel(todayHtml) {
    const pane = (id, inner) => `<div class="cam-pane" data-pane="${id}" ${camTabSel === id ? '' : 'hidden'}>${inner}</div>`;
    const bar = `<nav class="cam-tabs" id="camTabs">${CAM_TABS.map(t => `<button type="button" class="cam-tab ${camTabSel === t[0] ? 'active' : ''}" data-tab="${t[0]}" onclick="IGRISCAM.tab('${t[0]}')">${t[1]}</button>`).join('')}</nav>`;
    return bar
      + pane('capture', `<div id="camRecoveryMount">${recoveryBlockHtml()}</div><div id="camCapturePanelMount">${capturePanelHtml()}</div>`)
      + pane('library', libraryHtml())
      + pane('custom', `${stickerPanelHtml()}${musicCardHtml()}`)
      + pane('today', todayHtml || '');
  }
  function switchCamTab(id) {
    camTabSel = id;
    document.querySelectorAll('.cam-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === id));
    document.querySelectorAll('.cam-pane').forEach(p => { p.hidden = p.dataset.pane !== id; });
    if (id === 'custom') musicSegInit();
    if (id === 'library') camRefreshLibrary();
    setTimeout(refreshStickers, 0);
  }

  // Wrap the existing Cam Study view so its shared timer and all other IGRIS UI remain intact.
  const originalCamStudy = camStudy;
  camStudy = function () {
    let html = originalCamStudy();
    html = html.replace(
      'IGRIS does not record, take snapshots, or upload your camera. Microphone access is not requested.',
      () => 'After Start Cam Study, one compressed still is saved every 30 seconds to this device only. No audio is captured and nothing is uploaded.'
    );
    const marker = '<div class="section-head"><h2>Today\'s linked study sessions</h2>';
    const i = html.indexOf(marker);
    return i > -1 ? html.slice(0, i) + extraPanel(html.slice(i)) : html + extraPanel('');
  };

  const originalNavigate = navigate;
  navigate = function (view) {
    if (current === 'camstudy' && view !== 'camstudy' && activeSessionId) markInterrupted('Navigated away from Cam Study');
    return originalNavigate(view);
  };

  const originalRender = render;
  render = function () {
    const result = originalRender.apply(this, arguments);
    if (current === 'camstudy') {
      renderExtraControls();
      camRefreshLibrary();
    }
    return result;
  };

  // Page-hidden capture must stop. Saved frames remain recoverable; never fabricate frames for gaps.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && activeSessionId) markInterrupted('Browser tab became hidden');
  });
  window.addEventListener('pagehide', () => {
    if (activeSessionId) markInterrupted('Page was closed or moved to the background');
  });
  window.addEventListener('beforeunload', () => {
    if (activeSessionId) markInterrupted('Page was unloaded');
  });

  async function buildVideo(sessionId) {
    if (videoBuildBusy) { tell('A timelapse is already being generated.'); return; }
    videoBuildBusy = true;
    let recorder = null, stream = null, musicRig = null;
    try {
      const session = await getRecord('sessions', sessionId);
      if (!session || !['complete','interrupted'].includes(session.status)) throw new Error('Finish or pause the session before generating its timelapse.');
      const keys = await frameKeysForSession(sessionId);
      if (!keys.length) throw new Error('No saved frames are available for this session.');
      if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) throw new Error('This browser cannot generate a local video from canvas. Saved frames are still available.');
      session.status = 'processing'; await saveRecord('sessions', session); camRefreshLibrary();
      const first = await getRecord('frames', keys[0]);
      const firstBitmap = await decodeFrameBlob(first.blob);
      const canvas = document.createElement('canvas');
      const dims = resizeForCapture(firstBitmap.image.width || firstBitmap.image.naturalWidth, firstBitmap.image.height || firstBitmap.image.naturalHeight);
      canvas.width = dims.w; canvas.height = dims.h;
      const ctx = canvas.getContext('2d', {alpha:false});
      drawLetterbox(ctx, firstBitmap.image, canvas.width, canvas.height);
      const thumbCanvas = document.createElement('canvas');
      const thumbWidth = Math.min(320, canvas.width);
      const thumbHeight = Math.max(1, Math.round(canvas.height * (thumbWidth / canvas.width)));
      thumbCanvas.width = thumbWidth; thumbCanvas.height = thumbHeight;
      drawLetterbox(thumbCanvas.getContext('2d', {alpha:false}), firstBitmap.image, thumbWidth, thumbHeight);
      const thumbnail = await blobFromCanvas(thumbCanvas, 'image/jpeg', 0.64);
      firstBitmap.release();
      stream = canvas.captureStream(10);
      musicRig = await prepareMusic(stream);
      const candidates = mimeCandidates(!!musicRig);
      const mime = candidates.find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
      recorder = mime ? new MediaRecorder(stream, Object.assign({mimeType:mime, videoBitsPerSecond:900000}, musicRig ? {audioBitsPerSecond:128000} : {})) : new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      const stopped = new Promise((resolve, reject) => { recorder.onstop = resolve; recorder.onerror = e => reject(e.error || new Error('Video encoder failed.')); });
      recorder.start(1000); if (musicRig) musicRig.start();
      // Load and draw one image at a time; the entire frame collection is never held in RAM.
      for (let i = 0; i < keys.length; i++) {
        const frame = await getRecord('frames', keys[i]);
        if (!frame || !frame.blob) continue;
        let bitmap;
        try { bitmap = await decodeFrameBlob(frame.blob); drawLetterbox(ctx, bitmap.image, canvas.width, canvas.height); }
        finally { if (bitmap) bitmap.release(); }
        await new Promise(r => setTimeout(r, VIDEO_FRAME_MS));
      }
      await new Promise(r => setTimeout(r, 150));
      recorder.stop();
      await stopped;
      const actualMime = recorder.mimeType || mime || 'video/webm';
      const blob = new Blob(chunks, {type:actualMime});
      if (!blob.size) throw new Error('The browser produced an empty video file.');
      const videoId = makeId();
      const ext = actualMime.includes('mp4') ? 'mp4' : 'webm';
      const filename = `IGRIS-Cam-Study-${new Date(session.startTs).toISOString().slice(0,10)}-${videoId.slice(0,6)}.${ext}`;
      await saveRecord('videos', {id:videoId, sessionId, blob, thumbnail, mime:actualMime, bytes:blob.size + thumbnail.size, fileBytes:blob.size, filename, createdAt:Date.now()});
      session.videoId = videoId; session.videoMime = actualMime; session.videoBytes = blob.size; session.videoFileName = filename;
      session.status = 'complete'; session.videoDurationMs = keys.length * VIDEO_FRAME_MS; session.framesRemoved = false;
      await saveRecord('sessions', session);
      videoUrls.set(videoId, URL.createObjectURL(blob));
      tell(`Timelapse saved locally (${ext.toUpperCase()}, ${niceBytes(blob.size)}).`);
      await camRefreshLibrary();
    } catch (err) {
      const s = await getRecord('sessions', sessionId).catch(() => null);
      if (s && s.status === 'processing') { s.status = 'complete'; await saveRecord('sessions', s).catch(() => {}); }
      tell(err.message || 'Timelapse generation failed. Your original frames were kept.');
      camRefreshLibrary();
    } finally {
      if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch (_) {} }
      if (stream) stream.getTracks().forEach(t => t.stop());
      if (musicRig) musicRig.stop();
      videoBuildBusy = false;
    }
  }

  async function mergeDayVideos(dayValue) {
    if (videoBuildBusy) { tell('A timelapse is already being generated.'); return; }
    // Use app day window (custom "day starts at") so merge matches Study Calendar / today().
    const day = dayValue || (byId('camMergeDate') && byId('camMergeDate').value) || (typeof today === 'function' ? today() : null);
    if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return tell('Choose a valid study date.');
    const dayStartMin = (typeof igDayStartMin === 'function') ? igDayStartMin() : 0;
    const [yy, mm, dd] = day.split('-').map(Number);
    const dayStart = new Date(yy, (mm || 1) - 1, dd || 1, 0, 0, 0, 0).getTime() + dayStartMin * 60 * 1000;
    const dayEnd = dayStart + 24 * 60 * 60 * 1000;
    const all = await allRecords('sessions');
    const sources = (all || []).filter(s => !s.isDayMerge && s.startTs >= dayStart && s.startTs < dayEnd && ['complete','interrupted','ready'].includes(s.status));
    if (!sources.length) return tell('No finished Cam Study sessions found for this date.');
    const frameRefs = [];
    for (const source of sources) {
      if (source.framesRemoved) continue;
      const refs = await frameMetaForSession(source.id);
      for (const ref of refs) frameRefs.push({...ref, sourceSessionId:source.id});
    }
    frameRefs.sort((a,b) => a.ts - b.ts);
    if (!frameRefs.length) return tell('No source frames are available. A previously generated video cannot be merged from deleted frames.');
    const includedSessionIds = [...new Set(frameRefs.map(x => x.sourceSessionId))];
    const includedSources = sources.filter(x => includedSessionIds.includes(x.id));
    const missing = sources.length - includedSources.length;
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return tell('This browser cannot generate a local merged video. Your source recordings remain safe.');
    if (missing && !confirm(`${missing} session(s) have no remaining source frames and cannot be included. Merge the ${frameRefs.length} available frames from ${includedSources.length} session(s)?`)) return;
    videoBuildBusy = true;
    const status = byId('camMergeStatus'); if (status) status.textContent = `Preparing ${frameRefs.length} frames from ${sources.length - missing} session(s)…`;
    let recorder = null, stream = null, musicRig = null;
    try {
      const first = await getRecord('frames', frameRefs[0].key);
      if (!first || !first.blob) throw new Error('A source frame is missing. No source data was deleted.');
      const firstBitmap = await decodeFrameBlob(first.blob);
      const canvas = document.createElement('canvas');
      const dims = resizeForCapture(firstBitmap.image.width || firstBitmap.image.naturalWidth, firstBitmap.image.height || firstBitmap.image.naturalHeight);
      canvas.width = dims.w; canvas.height = dims.h;
      const ctx = canvas.getContext('2d', {alpha:false});
      drawLetterbox(ctx, firstBitmap.image, canvas.width, canvas.height);
      const thumbCanvas = document.createElement('canvas');
      const tw = Math.min(320, canvas.width), th = Math.max(1, Math.round(canvas.height * tw / canvas.width));
      thumbCanvas.width = tw; thumbCanvas.height = th;
      drawLetterbox(thumbCanvas.getContext('2d', {alpha:false}), firstBitmap.image, tw, th);
      const thumbnail = await blobFromCanvas(thumbCanvas, 'image/jpeg', 0.64);
      firstBitmap.release();
      stream = canvas.captureStream(10);
      musicRig = await prepareMusic(stream);
      const candidates = mimeCandidates(!!musicRig);
      const mime = candidates.find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
      recorder = mime ? new MediaRecorder(stream, Object.assign({mimeType:mime, videoBitsPerSecond:900000}, musicRig ? {audioBitsPerSecond:128000} : {})) : new MediaRecorder(stream);
      const chunks = []; recorder.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      const stopped = new Promise((resolve,reject) => { recorder.onstop=resolve; recorder.onerror=e=>reject(e.error || new Error('Daily video encoder failed.')); });
      recorder.start(1000); if (musicRig) musicRig.start();
      for (let i=0; i<frameRefs.length; i++) {
        const frame = await getRecord('frames', frameRefs[i].key);
        if (!frame || !frame.blob) throw new Error('A frame could not be read. Original sessions remain unchanged.');
        let bitmap;
        try { bitmap = await decodeFrameBlob(frame.blob); drawLetterbox(ctx, bitmap.image, canvas.width, canvas.height); }
        finally { if (bitmap) bitmap.release(); }
        if (i % 10 === 0 && status) status.textContent = `Merging ${i+1} / ${frameRefs.length} frames…`;
        await new Promise(r=>setTimeout(r,VIDEO_FRAME_MS));
      }
      await new Promise(r=>setTimeout(r,150)); recorder.stop(); await stopped;
      const actualMime=recorder.mimeType || mime || 'video/webm';
      const blob=new Blob(chunks,{type:actualMime});
      if (!blob.size) throw new Error('The browser produced an empty daily video.');
      const id=makeId(), ext=actualMime.includes('mp4')?'mp4':'webm';
      const sourceDuration=includedSources.reduce((sum,x)=>sum+(x.totalActiveMs||x.durationMs||0),0);
      const mergeSession={id, isDayMerge:true, title:`Daily Timelapse · ${day}`, subject:'Daily Merge', topic:`${includedSources.length} Cam Study session(s)`, startTs:dayStart, endTs:Date.now(), status:'ready', durationMs:sourceDuration, totalActiveMs:sourceDuration, captureCount:frameRefs.length, captureCountKept:frameRefs.length, missedIntervals:includedSources.reduce((n,x)=>n+(x.missedIntervals||0),0), sourceSessionIds:includedSessionIds, videoDurationMs:frameRefs.length*VIDEO_FRAME_MS, videoBytes:blob.size, framesRemoved:true};
      const filename=`IGRIS-Daily-Timelapse-${day}-${id.slice(0,6)}.${ext}`;
      await saveRecord('videos',{id,sessionId:mergeSession.id,blob,thumbnail,mime:actualMime,bytes:blob.size+thumbnail.size,fileBytes:blob.size,filename,createdAt:Date.now(),isDayMerge:true});
      mergeSession.videoId=id; mergeSession.videoMime=actualMime; mergeSession.videoFileName=filename;
      await saveRecord('sessions',mergeSession);
      videoUrls.set(id,URL.createObjectURL(blob));
      if (status) status.textContent=`Daily video saved locally · ${niceBytes(blob.size)} · source sessions unchanged.`;
      tell(`Daily timelapse created (${ext.toUpperCase()}). Original sessions and frames were kept.`);
      await camRefreshLibrary();
    } catch(err) {
      if (status) status.textContent=err.message || 'Daily merge failed. Original sessions remain safe.';
      tell(err.message || 'Daily merge failed. Source frames were kept.');
    } finally {
      if (recorder && recorder.state!=='inactive') { try { recorder.stop(); } catch(_){} }
      if (stream) stream.getTracks().forEach(t=>t.stop());
      if (musicRig) musicRig.stop();
      videoBuildBusy=false;
    }
  }

  async function downloadVideo(sessionId) {
    const s = await getRecord('sessions', sessionId); if (!s || !s.videoId) return tell('Video is not ready yet.');
    const v = await getRecord('videos', s.videoId); if (!v || !v.blob) return tell('Saved video file was not found.');
    const url = URL.createObjectURL(v.blob);
    const a = document.createElement('a'); a.href = url; a.download = v.filename || `IGRIS-Timelapse.${v.mime.includes('mp4')?'mp4':'webm'}`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30_000);
    tell('Download started. Your local library copy is unchanged.');
  }

  async function renameVideo(sessionId) {
    const s = await getRecord('sessions', sessionId); if (!s) return;
    const title = prompt('Timelapse name:', s.title || s.topic || s.subject || 'Cam Study');
    if (title == null) return;
    s.title = title.trim().slice(0,80) || 'Cam Study'; await saveRecord('sessions', s); camRefreshLibrary();
  }

  async function deleteRecording(sessionId) {
    const s = await getRecord('sessions', sessionId); if (!s) return;
    const msg = `Delete “${s.title || s.topic || 'Cam Study'}” and all of its local frames/video? This cannot be undone.`;
    if (!confirm(msg)) return;
    if (activeSessionId === sessionId) await endCamStudy(false, true);
    if (s.videoId && videoUrls.has(s.videoId)) { URL.revokeObjectURL(videoUrls.get(s.videoId)); videoUrls.delete(s.videoId); }
    if (frameUrls.has(sessionId)) { URL.revokeObjectURL(frameUrls.get(sessionId)); frameUrls.delete(sessionId); }
    await removeSessionData(sessionId); await camRefreshLibrary(); tell('Recording and its local data deleted.');
  }

  async function deleteFramesAfterVideo(sessionId) {
    const s = await getRecord('sessions', sessionId);
    if (!s || !s.videoId) return tell('Generate and save the video before deleting frames.');
    if (!confirm('Delete the original still frames to free storage? The session video will remain, but this session will no longer be available for End-of-Day Merge. Keep frames until you have created your daily merged video. Continue?')) return;
    await removeFrames(sessionId); if (frameUrls.has(sessionId)) { URL.revokeObjectURL(frameUrls.get(sessionId)); frameUrls.delete(sessionId); } s.framesRemoved = true; s.captureCountKept = s.captureCount; s.captureCount = 0; await saveRecord('sessions', s);
    camRefreshLibrary(); tell('Source frames removed. The generated video remains saved locally.');
  }

  async function persistStorage() {
    if (!navigator.storage || !navigator.storage.persist) return tell('Persistent storage request is not supported in this browser.');
    try { const ok = await navigator.storage.persist(); tell(ok ? 'Browser granted persistent storage for this site.' : 'Browser did not grant persistent storage. Keep exported copies of important videos.'); }
    catch (_) { tell('Could not request persistent storage.'); }
  }

  async function refreshStorage() { await camRefreshLibrary(); tell('Local storage information refreshed.'); }
  async function captureLatestOnResume() {
    if (!activeSessionId) return;
    const s = await getRecord('sessions', activeSessionId).catch(() => null);
    if (s && s.lastCaptureId) {
      const f = await getRecord('frames', s.lastCaptureId).catch(() => null);
      if (f && f.blob) setLatestFrame(f.blob, f.ts);
    }
  }

  let nextCaptureLeftCached = 30;
  function getNextCaptureLeft() {
    return nextCaptureLeftCached;
  }
  // Keep a sync cache of countdown for the full-screen PiP
  const _origUpdateCaptureCountdown = updateCaptureCountdown;
  updateCaptureCountdown = function () {
    _origUpdateCaptureCountdown();
    if (!activeSessionId) { nextCaptureLeftCached = 30; return; }
    getRecord('sessions', activeSessionId).then(s => {
      if (!s || s.status !== 'recording') { nextCaptureLeftCached = 30; return; }
      nextCaptureLeftCached = Math.max(0, Math.ceil(((s.nextCaptureTs || Date.now()) - Date.now()) / 1000));
    }).catch(() => {});
  };



  /* ================= Timelapse background music =================
   * Music library (music.js) ka koi song timelapse video me audio track ban ke mix hota hai. */
  function mimeCandidates(withAudio) {
    return withAudio
      ? ['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4']
      : ['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
  }
  async function prepareMusic(stream) {
    try {
      const id = db.settings && db.settings.camVideoMusic;
      if (!id || !window.IGMUSIC || !IGMUSIC.getBlob) return null;
      const blob = await IGMUSIC.getBlob(id);
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!blob || !AC) return null;
      const ac = new AC();
      const buf = await ac.decodeAudioData(await blob.arrayBuffer());
      const dest = ac.createMediaStreamDestination();
      const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      const gain = ac.createGain(); gain.gain.value = 0.85;
      const st0 = Number(db.settings.camVideoMusicStart) || 0, en0 = Number(db.settings.camVideoMusicEnd) || 0;
      const ls = Math.min(Math.max(0, st0), Math.max(0, buf.duration - 1));
      const le = (en0 > ls + 1) ? Math.min(en0, buf.duration) : buf.duration;
      src.loopStart = ls; src.loopEnd = le; src._ls = ls;
      src.connect(gain); gain.connect(dest);
      const tracks = dest.stream.getAudioTracks();
      if (!tracks.length) { ac.close(); return null; }
      tracks.forEach(t => stream.addTrack(t));
      return { start: () => { try { ac.resume(); src.start(0, src._ls || 0); } catch (_) {} }, stop: () => { try { src.stop(); } catch (_) {} try { ac.close(); } catch (_) {} } };
    } catch (e) { console.warn('[IGRIS timelapse music]', e); tell('Song load nahi hua — video bina music ke banega.'); return null; }
  }
  function musicCardHtml() {
    const cur = (db.settings && db.settings.camVideoMusic) || '';
    const list = (window.IGMUSIC && IGMUSIC.getTracks) ? IGMUSIC.getTracks() : [];
    const opts = `<option value="">🔇 No music</option>` + list.map(t => `<option value="${safe(t.id)}" ${t.id === cur ? 'selected' : ''}>${safe(t.name)}</option>`).join('');
    return `<section class="card cam-sticker-card" id="camMusicCard"><div class="cam-capture-panel-head"><div><span class="cam-kicker">TIMELAPSE AUDIO</span><h2>Timelapse music 🎶</h2><p>Song chuno aur uska <b>beech ka part</b> select karo — wahi part naye timelapse / daily merge video ke background me chalega (video lamba ho to part repeat hoga). Songs 🎵 player se add karo.</p></div></div><div class="actions" style="gap:8px;align-items:center;flex-wrap:wrap"><select id="camVideoMusicSel" style="min-width:200px;max-width:100%" onfocus="IGRISCAM.refreshMusicOptions()" onchange="IGRISCAM.setMusic(this.value)">${opts}</select><button type="button" class="btn secondary mini" onclick="window.IGMUSIC&&IGMUSIC.open()">🎵 Add songs</button></div><div class="cam-seg" id="camMusicSeg" hidden><div class="cam-seg-row"><span>Start</span><input type="range" id="camSegStart" min="0" max="100" value="0" step="1" oninput="IGRISCAM.segChange('start')"><b id="camSegStartT">0:00</b></div><div class="cam-seg-row"><span>End</span><input type="range" id="camSegEnd" min="0" max="100" value="100" step="1" oninput="IGRISCAM.segChange('end')"><b id="camSegEndT">0:00</b></div><div class="cam-seg-info" id="camSegLen"></div><div class="actions" style="gap:8px"><button type="button" class="btn secondary mini" id="camSegPrev" onclick="IGRISCAM.segPreview()">▶ Preview</button><button type="button" class="btn ghost mini" onclick="IGRISCAM.segReset()">Poora song</button></div></div><small class="muted cam-limit-note">Video abhi ki tarah real-time me banta hai (frames × 0.1s). Video banate waqt screen on rakho aur tab open rakho. Purane videos me music nahi judta.</small></section>`;
  }


  /* ---------- Timelapse music: choose middle part of the song ---------- */
  let segDur = 0, segPrev = null, segPrevUrl = null;
  const fmtT = (sec) => { sec = Math.max(0, Math.round(sec || 0)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
  function segStop() { if (segPrev) { try { segPrev.pause(); } catch (_) {} segPrev = null; } if (segPrevUrl) { URL.revokeObjectURL(segPrevUrl); segPrevUrl = null; } const b = byId('camSegPrev'); if (b) b.textContent = '▶ Preview'; }
  async function musicSegInit() {
    segStop();
    const box = byId('camMusicSeg'); if (!box) return;
    const id = db.settings && db.settings.camVideoMusic;
    if (!id || !window.IGMUSIC || !IGMUSIC.getBlob) { box.hidden = true; return; }
    const blob = await IGMUSIC.getBlob(id); if (!blob) { box.hidden = true; return; }
    const url = URL.createObjectURL(blob), a = new Audio();
    a.preload = 'metadata';
    a.onloadedmetadata = () => {
      segDur = Math.floor(a.duration || 0); URL.revokeObjectURL(url);
      if (!segDur) { box.hidden = true; return; }
      const s0 = Math.min(Number(db.settings.camVideoMusicStart) || 0, Math.max(0, segDur - 2));
      const e0 = Number(db.settings.camVideoMusicEnd) || segDur;
      const S = byId('camSegStart'), E = byId('camSegEnd');
      S.max = E.max = segDur; S.value = s0; E.value = Math.min(segDur, Math.max(e0, s0 + 1));
      box.hidden = false; segLabels();
    };
    a.onerror = () => { URL.revokeObjectURL(url); box.hidden = true; };
    a.src = url;
  }
  function segLabels() {
    const S = byId('camSegStart'), E = byId('camSegEnd'); if (!S || !E) return;
    const s = Number(S.value), e = Number(E.value);
    byId('camSegStartT').textContent = fmtT(s); byId('camSegEndT').textContent = fmtT(e);
    byId('camSegLen').textContent = 'Selected part: ' + fmtT(s) + ' → ' + fmtT(e) + ' (' + fmtT(e - s) + ')';
  }
  function segChange(which) {
    const S = byId('camSegStart'), E = byId('camSegEnd'); if (!S || !E) return;
    let s = Number(S.value), e = Number(E.value);
    if (which === 'start' && s > e - 1) { s = Math.max(0, e - 1); S.value = s; }
    if (which === 'end' && e < s + 1) { e = Math.min(segDur, s + 1); E.value = e; }
    db.settings.camVideoMusicStart = s; db.settings.camVideoMusicEnd = (e >= segDur) ? 0 : e;
    segLabels(); clearTimeout(window.__segSaveT); window.__segSaveT = setTimeout(() => { try { save(); } catch (_) {} }, 400);
    if (segPrev) { segStop(); }
  }
  async function segPreview() {
    if (segPrev) { segStop(); return; }
    const id = db.settings && db.settings.camVideoMusic; if (!id) return;
    const blob = await IGMUSIC.getBlob(id); if (!blob) return;
    try { if (IGMUSIC.pause) IGMUSIC.pause(); } catch (_) {}
    const s = Number(byId('camSegStart').value), e = Number(byId('camSegEnd').value);
    segPrevUrl = URL.createObjectURL(blob); segPrev = new Audio(segPrevUrl);
    segPrev.currentTime = s;
    segPrev.addEventListener('timeupdate', () => { if (segPrev && segPrev.currentTime >= e) segStop(); });
    segPrev.addEventListener('ended', segStop);
    const p = segPrev.play(); if (p && p.catch) p.catch(() => { segStop(); });
    const b = byId('camSegPrev'); if (b) b.textContent = '⏹ Stop';
  }
  function segReset() {
    db.settings.camVideoMusicStart = 0; db.settings.camVideoMusicEnd = 0; try { save(); } catch (_) {}
    const S = byId('camSegStart'), E = byId('camSegEnd'); if (S) S.value = 0; if (E) E.value = segDur; segLabels(); segStop();
  }

  /* ================= Face-hide sticker (emoji / device photo) =================
   * Preview pe overlay + har captured frame me bake hota hai => timelapse video me bhi face hide.
   * Position/size "display space" (jo tum preview me dekhte ho) me save hota hai. */
  const STK_DEFAULT = { on: false, kind: 'emoji', emoji: '🙈', img: '', size: 0.5, x: 0.5, y: 0.45 };
  const STK_EMOJIS = ['🙈', '🫥', '😎', '🥀', '🤧', '😶', '🐼', '🦊', '🌚', '⬛', '🤖', '🎭'];
  let stkImg = null, stkImgSrc = '';
  const stkEmojiFont = '"Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif';

  function stk() {
    try {
      db.settings = db.settings || {};
      if (!db.settings.camSticker || typeof db.settings.camSticker !== 'object') db.settings.camSticker = Object.assign({}, STK_DEFAULT);
      const st = db.settings.camSticker;
      for (const k in STK_DEFAULT) if (st[k] === undefined) st[k] = STK_DEFAULT[k];
      return st;
    } catch (_) { return Object.assign({}, STK_DEFAULT); }
  }
  function stkSave() { try { save(); } catch (_) {} }
  function stkLoadImg() {
    const st = stk();
    if (st.kind !== 'img' || !st.img) { stkImg = null; stkImgSrc = ''; return; }
    if (stkImgSrc === st.img && stkImg) return;
    stkImgSrc = st.img; const im = new Image(); im.onload = () => { stkImg = im; refreshStickers(); }; im.src = st.img;
  }
  function stkIsFront() { try { return camFacingMode !== 'environment'; } catch (_) { return true; } }

  function bakeSticker(ctx, w, h) {
    const st = stk(); if (!st.on) return;
    const cx = (stkIsFront() ? 1 - st.x : st.x) * w, cy = st.y * h, sz = st.size * Math.min(w, h);
    ctx.save();
    if (st.kind === 'img' && stkImg && stkImg.naturalWidth) {
      const r = Math.min(sz / stkImg.naturalWidth, sz / stkImg.naturalHeight);
      const dw = stkImg.naturalWidth * r, dh = stkImg.naturalHeight * r;
      ctx.drawImage(stkImg, cx - dw / 2, cy - dh / 2, dw, dh);
    } else {
      ctx.font = `${Math.round(sz * 0.85)}px ${stkEmojiFont}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(st.emoji || '🙈', cx, cy);
    }
    ctx.restore();
  }

  function stkGeom(host, video) {
    const hr = host.getBoundingClientRect(), vr = video.getBoundingClientRect();
    if (!vr.width || !vr.height) return null;
    const vw = video.videoWidth || vr.width, vh = video.videoHeight || vr.height;
    const sc = Math.max(vr.width / vw, vr.height / vh); // object-fit: cover
    const dispW = vw * sc, dispH = vh * sc;
    return {
      offX: (vr.left - hr.left) + (vr.width - dispW) / 2, offY: (vr.top - hr.top) + (vr.height - dispH) / 2, dispW, dispH,
      clip: `inset(${vr.top - hr.top}px ${hr.right - vr.right}px ${hr.bottom - vr.bottom}px ${vr.left - hr.left}px)`
    };
  }
  function stkOverlay(host, id, draggable) {
    let ov = byId(id);
    if (ov && ov.parentElement !== host) { ov.remove(); ov = null; }
    if (!ov) {
      ov = document.createElement('div'); ov.id = id; ov.className = 'cam-stk-ov';
      const it = document.createElement('div'); it.className = 'cam-stk-item' + (draggable ? ' draggable' : '');
      ov.appendChild(it); host.appendChild(ov);
      if (draggable) stkMakeDraggable(host, it);
    }
    return ov;
  }
  function stkUpdate(host, video, ov) {
    const st = stk(), it = ov.firstChild;
    if (!st.on || !video || video.hidden || video.style.display === 'none') { ov.style.display = 'none'; return; }
    const g = stkGeom(host, video); if (!g) { ov.style.display = 'none'; return; }
    ov.style.display = 'block'; ov.style.clipPath = g.clip;
    const sz = st.size * Math.min(g.dispW, g.dispH);
    it.style.width = it.style.height = sz + 'px';
    it.style.left = (g.offX + st.x * g.dispW) + 'px'; it.style.top = (g.offY + st.y * g.dispH) + 'px';
    if (st.kind === 'img' && st.img) {
      if (it.dataset.k !== 'img:' + st.img.length) { it.dataset.k = 'img:' + st.img.length; it.innerHTML = ''; const im = document.createElement('img'); im.src = st.img; im.draggable = false; it.appendChild(im); }
      it.style.fontSize = '';
    } else {
      if (it.dataset.k !== 'e:' + st.emoji) { it.dataset.k = 'e:' + st.emoji; it.textContent = st.emoji || '🙈'; }
      it.style.fontSize = Math.round(sz * 0.85) + 'px';
    }
  }
  function stkMakeDraggable(host, it) {
    let drag = false;
    const move = (e) => {
      if (!drag) return;
      const v = byId('camStudyVideo'); if (!v) return;
      const g = stkGeom(host, v); if (!g) return;
      const hr = host.getBoundingClientRect(), st = stk();
      st.x = Math.min(1, Math.max(0, (e.clientX - hr.left - g.offX) / g.dispW));
      st.y = Math.min(1, Math.max(0, (e.clientY - hr.top - g.offY) / g.dispH));
      refreshStickers(); stkSyncPanel(); e.preventDefault();
    };
    it.addEventListener('pointerdown', (e) => { drag = true; try { it.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
    it.addEventListener('pointermove', move);
    const end = () => { if (drag) { drag = false; stkSave(); } };
    it.addEventListener('pointerup', end); it.addEventListener('pointercancel', end);
  }
  function refreshStickers() {
    try {
      const v = byId('camStudyVideo');
      if (v) { const host = v.closest('.cam-stage') || v.parentElement; if (host) stkUpdate(host, v, stkOverlay(host, 'camStickerOverlay', true)); }
      const wrap = byId('tfCamPipWrap'), pv = byId('tfCamPip');
      if (wrap && pv) {
        const ov = stkOverlay(wrap, 'tfStickerOverlay', false);
        stkUpdate(wrap, pv, ov);
      }
    } catch (_) {}
  }
  // Existing preview hooks: har baar preview attach/refresh hone par sticker bhi update.
  const origAttachPreview = attachCamStudyPreview;
  attachCamStudyPreview = function () { const r = origAttachPreview.apply(this, arguments); stkLoadImg(); setTimeout(refreshStickers, 0); const v = byId('camStudyVideo'); if (v && !v.__stk) { v.__stk = 1; v.addEventListener('loadedmetadata', refreshStickers); } return r; };
  const origAttachPip = attachCamPipPreview;
  attachCamPipPreview = function () { const r = origAttachPip.apply(this, arguments); refreshStickers(); return r; };
  window.addEventListener('resize', refreshStickers);
  setInterval(refreshStickers, 800);
  stkLoadImg();

  function stickerPanelHtml() {
    const st = stk();
    return `<section class="card cam-sticker-card" id="camStickerCard"><div class="cam-capture-panel-head"><div><span class="cam-kicker">PRIVACY</span><h2>Face hide sticker 🫥</h2><p>Emoji ya apni photo camera ke upar lagao — preview, fullscreen aur timelapse frames me face chhup jayega. Preview pe sticker ko <b>drag</b> bhi kar sakte ho.</p></div><label class="cam-stk-switch"><input type="checkbox" id="camStkOn" ${st.on ? 'checked' : ''} onchange="IGRISSTK.toggle(this.checked)"><span>${st.on ? 'ON' : 'OFF'}</span></label></div>
    <div class="cam-stk-emojis" id="camStkEmojis">${STK_EMOJIS.map(e => `<button type="button" class="cam-stk-emoji ${st.kind === 'emoji' && st.emoji === e ? 'sel' : ''}" onclick="IGRISSTK.emoji('${e}')">${e}</button>`).join('')}<button type="button" class="cam-stk-emoji cam-stk-photo ${st.kind === 'img' ? 'sel' : ''}" onclick="IGRISSTK.pickImage()" title="Device se photo / sticker">🖼️ Photo</button></div>
    <div class="cam-stk-sliders"><label>Size <input type="range" id="camStkSize" min="10" max="100" value="${Math.round(st.size * 100)}" oninput="IGRISSTK.set('size',this.value)"></label><label>Left ↔ Right <input type="range" id="camStkX" min="0" max="100" value="${Math.round(st.x * 100)}" oninput="IGRISSTK.set('x',this.value)"></label><label>Up ↕ Down <input type="range" id="camStkY" min="0" max="100" value="${Math.round(st.y * 100)}" oninput="IGRISSTK.set('y',this.value)"></label></div>
    <div class="actions"><button type="button" class="btn secondary mini" onclick="IGRISSTK.reset()">Reset position</button></div><small class="muted cam-limit-note">Sticker agle captured frames se lagna shuru hoga. Pehle se saved frames/videos change nahi hote.</small></section>`;
  }
  function stkSyncPanel() {
    const st = stk(), set = (id, v) => { const e = byId(id); if (e) e.value = v; };
    set('camStkSize', Math.round(st.size * 100)); set('camStkX', Math.round(st.x * 100)); set('camStkY', Math.round(st.y * 100));
  }
  function stkRerenderPanel() {
    const c = byId('camStickerCard'); if (!c) return;
    const t = document.createElement('div'); t.innerHTML = stickerPanelHtml(); c.replaceWith(t.firstElementChild);
  }
  function stkPickImage() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.hidden = true;
    inp.addEventListener('change', () => {
      const f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
      const url = URL.createObjectURL(f), im = new Image();
      im.onload = () => {
        try {
          const MAX = 320, r = Math.min(1, MAX / Math.max(im.naturalWidth, im.naturalHeight));
          const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * r)); c.height = Math.max(1, Math.round(im.naturalHeight * r));
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          let data = c.toDataURL('image/webp', 0.85); if (!data.startsWith('data:image/webp')) data = c.toDataURL('image/png');
          const st = stk(); st.kind = 'img'; st.img = data; st.on = true; stkSave(); stkLoadImg(); stkRerenderPanel(); refreshStickers();
          tell('Photo sticker set ho gaya ✅');
        } catch (e) { tell('Photo load nahi hui'); }
        URL.revokeObjectURL(url);
      };
      im.onerror = () => { URL.revokeObjectURL(url); tell('Ye image open nahi ho paayi'); };
      im.src = url;
    });
    document.body.appendChild(inp); inp.click();
  }
  window.IGRISSTK = {
    toggle(on) { const st = stk(); st.on = !!on; if (st.kind === 'img' && !st.img) st.kind = 'emoji'; stkSave(); stkRerenderPanel(); refreshStickers(); },
    emoji(e) { const st = stk(); st.kind = 'emoji'; st.emoji = e; st.on = true; stkSave(); stkRerenderPanel(); refreshStickers(); },
    pickImage: stkPickImage,
    set(k, v) { const st = stk(); st[k] = Math.min(1, Math.max(k === 'size' ? 0.1 : 0, Number(v) / 100)); refreshStickers(); clearTimeout(window.__stkSaveT); window.__stkSaveT = setTimeout(stkSave, 400); },
    reset() { const st = stk(); st.x = 0.5; st.y = 0.45; st.size = 0.5; stkSave(); stkSyncPanel(); refreshStickers(); }
  };

  window.IGRISCAM = {
    start:startCamStudy,
    end:() => endCamStudy(true, false),
    resume:resumeSession,
    finishRecovered:finishRecoveredSession,
    buildVideo,
    mergeDay:mergeDayVideos,
    download:downloadVideo,
    rename:renameVideo,
    remove:deleteRecording,
    removeFrames:deleteFramesAfterVideo,
    storagePersist:persistStorage,
    refresh:refreshStorage,
    getLastFrameUrl:() => lastFrameUrl,
    getNextCaptureLeft,
    isCapturing:() => !!activeSessionId,
    tab:switchCamTab, segChange, segPreview, segReset,
    setMusic:(id) => { db.settings = db.settings || {}; db.settings.camVideoMusic = id || ''; db.settings.camVideoMusicStart = 0; db.settings.camVideoMusicEnd = 0; musicSegInit(); try { save(); } catch (_) {} tell(id ? 'Timelapse music set ✅' : 'Timelapse music off'); },
    refreshMusicOptions:() => { const sel = byId('camVideoMusicSel'); if (!sel || !window.IGMUSIC || !IGMUSIC.getTracks) return; const cur = (db.settings && db.settings.camVideoMusic) || ''; sel.innerHTML = '<option value="">🔇 No music</option>' + IGMUSIC.getTracks().map(t => `<option value="${safe(t.id)}" ${t.id === cur ? 'selected' : ''}>${safe(t.name)}</option>`).join(''); }
  };

  // Recover sessions left in a recording/processing state by browser termination.
  (async function init() {
    try {
      await openDB();
      const sessions = await allRecords('sessions');
      for (const s of sessions) {
        if (s.status === 'recording' || s.status === 'processing') {
          s.status = 'interrupted'; s.endTs = null;
          s.interruptionReason = 'The browser closed or the device interrupted the page.';
          // Only committed checkpoints count. Never include time while the browser was closed.
          s.activeSegmentStartTs = 0; s.lastActiveCheckpointTs = 0;
          await saveRecord('sessions', s);
        }
      }
      await camRefreshLibrary();
    } catch (err) { lastError = err.message || 'Local timelapse storage is unavailable.'; console.warn('[IGRIS Cam Study]', err); }
  })();


  // Expose latest frame when returning to the Cam Study section.
  window.addEventListener('pageshow', captureLatestOnResume);
})();
