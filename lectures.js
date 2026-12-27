/* IGRIS Subject HQ — YouTube Lecture System
   Official: lectures.json (GitHub Pages)
   Custom: localStorage igris_custom_lectures_v1
   Completion: localStorage igris_lecture_completion_v1
*/
(function (global) {
  'use strict';

  const CUSTOM_KEY = 'igris_custom_lectures_v1';
  const COMPLETION_KEY = 'igris_lecture_completion_v1';
  const LAST_KEY = 'igris_lecture_last_v1';
  const OFFICIAL_URL = './lectures.json';

  let officialCache = null;
  let officialPromise = null;
  let hqLectureTab = 'oneshot'; // oneshot | revision | pyq
  let hqActiveLecture = null; // { id, source:'official'|'custom', videoId, title, teacher, duration, category, chapterId, subject }
  let hqLectureSearch = '';
  let hqLectureSort = 'default'; // default | completed | incomplete
  let hqShowAddForm = false;
  let hqEditCustomId = null;

  const TAB_MAP = {
    oneshot: { label: '🎬 One-Shots', key: 'oneshot' },
    revision: { label: '🔄 Revision', key: 'revision' },
    pyq: { label: '🎯 PYQs', key: 'pyq' }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractYoutubeId(url) {
    if (!url) return null;
    const u = String(url).trim();
    let m = u.match(/(?:youtube\.com\/watch\?[^#]*v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|youtube\.com\/live\/|youtube-nocookie\.com\/embed\/)([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    m = u.match(/^[A-Za-z0-9_-]{11}$/);
    return m ? m[0] : null;
  }

  function thumbUrl(videoId) {
    return videoId ? `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg` : '';
  }

  function loadCustom() {
    try {
      const raw = localStorage.getItem(CUSTOM_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveCustom(list) {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(list));
    } catch (e) {
      if (global.toast) global.toast('Could not save custom lectures (storage full?)');
    }
  }

  function loadCompletion() {
    try {
      const raw = localStorage.getItem(COMPLETION_KEY);
      const o = raw ? JSON.parse(raw) : {};
      return o && typeof o === 'object' ? o : {};
    } catch (_) {
      return {};
    }
  }

  function saveCompletion(map) {
    try {
      localStorage.setItem(COMPLETION_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function completionKey(lec) {
    return `${lec.source || 'official'}::${lec.id}`;
  }

  function isDone(lec) {
    const map = loadCompletion();
    const e = map[completionKey(lec)];
    return !!(e && e.done);
  }

  function getDoneDate(lec) {
    const map = loadCompletion();
    const e = map[completionKey(lec)];
    return e && e.done && e.date ? e.date : null;
  }

  function formatDoneDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso + (iso.length === 10 ? 'T12:00:00' : ''));
      if (isNaN(d)) return iso;
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
    } catch (_) {
      return iso;
    }
  }

  function todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function fetchOfficial() {
    if (officialCache) return Promise.resolve(officialCache);
    if (officialPromise) return officialPromise;
    officialPromise = fetch(OFFICIAL_URL + '?t=' + Date.now())
      .then(r => (r.ok ? r.json() : { lectures: [] }))
      .then(data => {
        const list = Array.isArray(data) ? data : (data && Array.isArray(data.lectures) ? data.lectures : []);
        officialCache = list;
        try {
          if (global.hqFocusChapterId && typeof global.render === 'function') {
            if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
            else global.render();
          }
        } catch (_) {}
        return list;
      })
      .catch(() => {
        officialCache = [];
        return [];
      });
    return officialPromise;
  }

  function normalizeChapterKey(name) {
    return String(name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function matchChapter(lecChapter, chapterName) {
    if (!lecChapter || !chapterName) return false;
    const known = window.pyqSameChapter ? window.pyqSameChapter(lecChapter, chapterName) : null;
    if (known !== null) return known;
    const a = normalizeChapterKey(lecChapter);
    const b = normalizeChapterKey(chapterName);
    if (a === b) return true;
    if (a.includes(b) || b.includes(a)) return true;
    return false;
  }

  function getLecturesFor(subject, chapterName, category) {
    const cat = category || hqLectureTab;
    const official = (officialCache || []).filter(
      l =>
        (l.category || 'oneshot') === cat &&
        (!l.subject || !subject || String(l.subject).toLowerCase() === String(subject).toLowerCase()) &&
        matchChapter(l.chapter, chapterName)
    );
    const custom = loadCustom().filter(
      l =>
        l.category === cat &&
        String(l.subject || '').toLowerCase() === String(subject || '').toLowerCase() &&
        matchChapter(l.chapter, chapterName)
    );
    return { official, custom };
  }

  function applySearchSort(list) {
    let out = list.slice();
    const q = (hqLectureSearch || '').trim().toLowerCase();
    if (q) out = out.filter(l => String(l.title || '').toLowerCase().includes(q) || String(l.teacher || '').toLowerCase().includes(q));
    if (hqLectureSort === 'completed') {
      out.sort((a, b) => (isDone(b) ? 1 : 0) - (isDone(a) ? 1 : 0));
    } else if (hqLectureSort === 'incomplete') {
      out.sort((a, b) => (isDone(a) ? 1 : 0) - (isDone(b) ? 1 : 0));
    }
    return out;
  }

  function saveLast(subject, chapterId, category, lec) {
    try {
      const map = JSON.parse(localStorage.getItem(LAST_KEY) || '{}') || {};
      const k = `${subject}::${chapterId}::${category}`;
      map[k] = { id: lec.id, source: lec.source, videoId: lec.videoId, at: Date.now() };
      localStorage.setItem(LAST_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function getLast(subject, chapterId, category) {
    try {
      const map = JSON.parse(localStorage.getItem(LAST_KEY) || '{}') || {};
      return map[`${subject}::${chapterId}::${category}`] || null;
    } catch (_) {
      return null;
    }
  }

  /* ===== UI builders ===== */

  function lectureCardHTML(lec, activeId, subject, chapterName, chapterId) {
    const done = isDone(lec);
    const date = getDoneDate(lec);
    const active = activeId && lec.id === activeId && lec.source === (hqActiveLecture && hqActiveLecture.source);
    const thumb = thumbUrl(lec.videoId);
    const badge = lec.source === 'custom' ? '<span class="lec-badge custom">👤 My</span>' : '<span class="lec-badge official">📚 Official</span>';
    return `<div class="lec-card ${active ? 'active' : ''} ${done ? 'done' : ''}" data-id="${esc(lec.id)}" data-src="${esc(lec.source)}">
      <button type="button" class="lec-card-main" onclick="IGRIS_LECTURES.play('${esc(lec.id)}','${esc(lec.source)}')">
        <div class="lec-thumb-wrap">
          ${thumb ? `<img class="lec-thumb" src="${esc(thumb)}" alt="" loading="lazy">` : `<div class="lec-thumb placeholder">▶</div>`}
          <span class="lec-play-ico">▶</span>
          ${lec.duration ? `<span class="lec-dur">${esc(lec.duration)}</span>` : ''}
        </div>
        <div class="lec-meta">
          <div class="lec-title">${esc(lec.title || 'Untitled')}</div>
          <div class="lec-sub">${esc(lec.teacher || '—')} ${badge}</div>
          ${done ? `<div class="lec-done-line">✓ Done${date ? ' · ' + esc(formatDoneDate(date)) : ''}</div>` : `<div class="lec-done-line incomplete">Incomplete</div>`}
        </div>
      </button>
      <div class="lec-card-actions">
        ${done
          ? `<button type="button" class="btn secondary lec-mini" onclick="event.stopPropagation();IGRIS_LECTURES.unmarkDone('${esc(lec.id)}','${esc(lec.source)}')">↩ Undo</button>`
          : `<button type="button" class="btn lec-mini" onclick="event.stopPropagation();IGRIS_LECTURES.markDone('${esc(lec.id)}','${esc(lec.source)}')">✓ Mark as Done</button>`}
        <button type="button" class="btn secondary lec-mini" onclick="event.stopPropagation();IGRIS_LECTURES.addToToday('${esc(lec.id)}','${esc(lec.source)}','${esc(subject)}','${esc(chapterName)}','${esc(chapterId)}','${esc(hqLectureTab)}')">＋ Daily Mission</button>
        ${lec.source === 'custom'
          ? `<button type="button" class="btn secondary lec-mini" onclick="event.stopPropagation();IGRIS_LECTURES.editCustom('${esc(lec.id)}')">Edit</button>
             <button type="button" class="btn danger lec-mini" onclick="event.stopPropagation();IGRIS_LECTURES.deleteCustom('${esc(lec.id)}')">Delete</button>`
          : ''}
      </div>
    </div>`;
  }

  function playerHTML(lec) {
    if (!lec || !lec.videoId) {
      return `<div class="lec-player-empty">
        <div class="lec-player-empty-ico">🎬</div>
        <b>Select a lecture</b>
        <div class="muted" style="font-size:12px;margin-top:6px">Choose from the playlist to play inside this chapter.</div>
      </div>`;
    }
    const embed = `https://www.youtube.com/embed/${encodeURIComponent(lec.videoId)}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`;
    return `<div class="lec-player-wrap">
      <div class="lec-iframe-box">
        <iframe
          id="igrisLecPlayer"
          src="${esc(embed)}"
          title="${esc(lec.title || 'Lecture')}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
      <div class="lec-now-playing">
        <div>
          <div class="lec-now-title">${esc(lec.title || '')}</div>
          <div class="muted" style="font-size:11px">${esc(lec.teacher || '')}${lec.duration ? ' · ' + esc(lec.duration) : ''}</div>
        </div>
        ${isDone(lec)
          ? `<button type="button" class="btn secondary" style="padding:6px 10px" onclick="IGRIS_LECTURES.unmarkDone('${esc(lec.id)}','${esc(lec.source)}')">↩ Undo Done</button>`
          : `<button type="button" class="btn" style="padding:6px 10px" onclick="IGRIS_LECTURES.markDone('${esc(lec.id)}','${esc(lec.source)}')">✓ Mark as Done</button>`}
      </div>
    </div>`;
  }

  function addFormHTML(subject, chapterName) {
    const edit = hqEditCustomId ? loadCustom().find(x => x.id === hqEditCustomId) : null;
    return `<div class="lec-add-form card" style="margin:10px 0">
      <div class="section-head" style="margin:0 0 8px"><h3 style="margin:0;font-size:12px">${edit ? 'Edit My Lecture' : '+ Add My Lecture'}</h3>
        <button type="button" class="btn secondary" style="padding:4px 10px" onclick="IGRIS_LECTURES.closeForm()">Close</button>
      </div>
      <form onsubmit="return IGRIS_LECTURES.saveCustom(event)">
        <div class="field"><label>LECTURE TITLE *</label>
          <input name="title" required value="${esc(edit ? edit.title : '')}" placeholder="e.g. Motion in a Straight Line — One Shot" maxlength="120">
        </div>
        <div class="field"><label>YOUTUBE LINK *</label>
          <input name="url" required value="${esc(edit ? (edit.url || ('https://youtu.be/' + edit.videoId)) : '')}" placeholder="https://youtube.com/watch?v=... or youtu.be/...">
        </div>
        <div class="field"><label>TEACHER NAME (optional)</label>
          <input name="teacher" value="${esc(edit ? edit.teacher || '' : '')}" placeholder="e.g. Physics Wallah" maxlength="60">
        </div>
        <input type="hidden" name="subject" value="${esc(subject)}">
        <input type="hidden" name="chapter" value="${esc(chapterName)}">
        <input type="hidden" name="category" value="${esc(hqLectureTab)}">
        <div class="actions">
          <button type="submit" class="btn">${edit ? 'Update' : 'Add Lecture'}</button>
          <button type="button" class="btn secondary" onclick="IGRIS_LECTURES.closeForm()">Cancel</button>
        </div>
      </form>
      <div class="muted" style="font-size:10px;margin-top:8px">Saved only on this device (localStorage). Not shared with other users.</div>
    </div>`;
  }

  function buildSectionHTML(subject, chapterName, chapterId) {
    const { official, custom } = getLecturesFor(subject, chapterName, hqLectureTab);
    const all = [
      ...official.map(l => ({ ...l, source: 'official', id: l.id || `off-${l.videoId}` })),
      ...custom.map(l => ({ ...l, source: 'custom' }))
    ];
    const filtered = applySearchSort(all);
    const total = all.length;
    const completed = all.filter(isDone).length;
    const remaining = total - completed;

    // restore last active if none
    if (!hqActiveLecture && all.length) {
      const last = getLast(subject, chapterId, hqLectureTab);
      if (last) {
        const found = all.find(x => x.id === last.id && x.source === last.source);
        if (found) hqActiveLecture = found;
      }
    }
    if (hqActiveLecture && !all.some(x => x.id === hqActiveLecture.id && x.source === hqActiveLecture.source)) {
      hqActiveLecture = null;
    }

    const activeId = hqActiveLecture ? hqActiveLecture.id : null;

    const tabs = Object.keys(TAB_MAP)
      .map(k => {
        const t = TAB_MAP[k];
        return `<button type="button" class="lec-tab ${hqLectureTab === k ? 'active' : ''}" onclick="IGRIS_LECTURES.setTab('${k}')">${t.label}</button>`;
      })
      .join('');

    const listOfficial = filtered.filter(l => l.source === 'official');
    const listCustom = filtered.filter(l => l.source === 'custom');

    return `<div class="lec-section" id="igrisLecSection">
      <div class="section-head" style="margin:16px 0 10px">
        <h3 style="margin:0">📺 Lectures</h3>
        <small>ONE-SHOTS · REVISION · PYQs</small>
      </div>
      <div class="lec-tabs">${tabs}</div>
      <div class="lec-summary">
        <span>Total: <b>${total}</b></span>
        <span>Completed: <b>${completed}</b></span>
        <span>Remaining: <b>${remaining}</b></span>
      </div>
      <div class="lec-toolbar">
        <input type="search" class="lec-search" placeholder="Search lectures…" value="${esc(hqLectureSearch)}" oninput="IGRIS_LECTURES.setSearch(this.value)">
        <select class="lec-sort" onchange="IGRIS_LECTURES.setSort(this.value)">
          <option value="default" ${hqLectureSort === 'default' ? 'selected' : ''}>Default order</option>
          <option value="completed" ${hqLectureSort === 'completed' ? 'selected' : ''}>Completed first</option>
          <option value="incomplete" ${hqLectureSort === 'incomplete' ? 'selected' : ''}>Incomplete first</option>
        </select>
        <button type="button" class="btn secondary" style="padding:6px 10px" onclick="IGRIS_LECTURES.openForm()">+ Add My Lecture</button>
      </div>
      ${hqShowAddForm || hqEditCustomId ? addFormHTML(subject, chapterName) : ''}
      <div class="lec-layout">
        <div class="lec-player-col">
          ${playerHTML(hqActiveLecture)}
        </div>
        <div class="lec-playlist-col">
          <div class="lec-group-label">📚 Official Lectures</div>
          ${listOfficial.length ? listOfficial.map(l => lectureCardHTML(l, activeId, subject, chapterName, chapterId)).join('') : '<div class="muted" style="font-size:11px;padding:8px 0">No official lectures for this chapter yet.</div>'}
          <div class="lec-group-label" style="margin-top:12px">👤 My Custom Lectures</div>
          ${listCustom.length ? listCustom.map(l => lectureCardHTML(l, activeId, subject, chapterName, chapterId)).join('') : '<div class="muted" style="font-size:11px;padding:8px 0">No custom lectures. Use + Add My Lecture.</div>'}
        </div>
      </div>
    </div>`;
  }

  /* ===== Public API ===== */

  const API = {
    ensureLoaded() {
      return fetchOfficial();
    },

    setTab(tab) {
      if (!TAB_MAP[tab]) return;
      hqLectureTab = tab;
      hqShowAddForm = false;
      hqEditCustomId = null;
      hqActiveLecture = null;
      hqLectureSearch = '';
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    setSearch(q) {
      hqLectureSearch = q || '';
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    setSort(s) {
      hqLectureSort = s || 'default';
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    openForm() {
      hqShowAddForm = true;
      hqEditCustomId = null;
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    closeForm() {
      hqShowAddForm = false;
      hqEditCustomId = null;
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    editCustom(id) {
      hqEditCustomId = id;
      hqShowAddForm = true;
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    deleteCustom(id) {
      if (!confirm('Delete this custom lecture?')) return;
      const list = loadCustom().filter(x => x.id !== id);
      saveCustom(list);
      if (hqActiveLecture && hqActiveLecture.id === id && hqActiveLecture.source === 'custom') {
        hqActiveLecture = null;
      }
      if (global.toast) global.toast('Custom lecture deleted');
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    saveCustom(ev) {
      ev.preventDefault();
      const fd = new FormData(ev.target);
      const title = String(fd.get('title') || '').trim();
      const url = String(fd.get('url') || '').trim();
      const teacher = String(fd.get('teacher') || '').trim();
      const subject = String(fd.get('subject') || '').trim();
      const chapter = String(fd.get('chapter') || '').trim();
      const category = String(fd.get('category') || hqLectureTab).trim();
      const videoId = extractYoutubeId(url);
      if (!title) {
        if (global.toast) global.toast('Title required');
        return false;
      }
      if (!videoId) {
        if (global.toast) global.toast('Invalid YouTube link');
        return false;
      }
      const list = loadCustom();
      const wasEditing = !!hqEditCustomId;
      if (hqEditCustomId) {
        const idx = list.findIndex(x => x.id === hqEditCustomId);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            title,
            url,
            videoId,
            teacher,
            subject,
            chapter,
            category,
            updatedAt: Date.now()
          };
        }
      } else {
        list.push({
          id: 'c-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
          title,
          url,
          videoId,
          teacher,
          subject,
          chapter,
          category,
          createdAt: Date.now()
        });
      }
      saveCustom(list);
      hqShowAddForm = false;
      hqEditCustomId = null;
      if (global.toast) global.toast(wasEditing ? 'Lecture updated' : 'Custom lecture added');
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
      return false;
    },

    play(id, source) {
      fetchOfficial().then(() => {
        let lec = null;
        if (source === 'custom') {
          lec = loadCustom().find(x => x.id === id);
          if (lec) lec = { ...lec, source: 'custom' };
        } else {
          const found = (officialCache || []).find(x =>
            String(x.id) === String(id) ||
            ('off-' + x.videoId) === String(id) ||
            String(x.videoId) === String(id)
          );
          if (found) lec = { ...found, source: 'official', id: found.id || ('off-' + found.videoId) };
        }
        if (!lec || !lec.videoId) {
          if (global.toast) global.toast('Lecture not found');
          return;
        }
        hqActiveLecture = lec;
        try {
          const focusId = global.hqFocusChapterId;
          let sub = '';
          try {
            if (global.trackTab && global.TRACK && global.TRACK[global.trackTab])
              sub = global.TRACK[global.trackTab].sub || global.trackTab;
          } catch (_) {}
          if (focusId) saveLast(sub, focusId, hqLectureTab, lec);
        } catch (_) {}
        if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
        else if (typeof global.render === 'function') global.render();
      });
    },

    addToToday(id, source, subject, chapterName, chapterId, category) {
      let lec = null;
      if (source === 'custom') {
        lec = loadCustom().find(x => String(x.id) === String(id));
      } else {
        const found = (officialCache || []).find(x => String(x.id) === String(id) || ('off-' + x.videoId) === String(id) || String(x.videoId) === String(id));
        if (found) lec = found;
      }
      if (!lec) { if (global.toast) global.toast('Lecture not found'); return; }
      if (typeof global.hqAddLectureMission !== 'function') {
        if (global.toast) global.toast('Daily Mission integration unavailable'); return;
      }
      global.hqAddLectureMission({
        lectureId: id, source: source || 'custom', title: lec.title || 'Untitled',
        subject: subject || lec.subject || 'Physics', chapter: chapterName || lec.chapter || '',
        chapterId: chapterId || '', category: category || lec.category || 'oneshot'
      });
    },

    markDone(id, source) {
      const map = loadCompletion();
      const key = `${source || 'official'}::${id}`;
      if (map[key] && map[key].done) return;
      map[key] = { done: true, date: todayISO(), at: Date.now() };
      saveCompletion(map);
      if (global.toast) global.toast('Marked as Done ✓');
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    unmarkDone(id, source) {
      const map = loadCompletion();
      const key = `${source || 'official'}::${id}`;
      if (map[key]) {
        delete map[key];
        saveCompletion(map);
      }
      if (global.toast) global.toast('Marked incomplete');
      if (typeof global.keepScroll === 'function') global.keepScroll(global.render);
      else if (typeof global.render === 'function') global.render();
    },

    /** Called from subjects() when building chapter modal */
    renderForChapter(subject, chapterName, chapterId) {
      return buildSectionHTML(subject, chapterName, chapterId);
    },

    resetOnClose() {
      hqShowAddForm = false;
      hqEditCustomId = null;
      // keep tab & active for when reopened same chapter
    },

    getTab() {
      return hqLectureTab;
    }
  };

  // preload
  fetchOfficial();

  global.IGRIS_LECTURES = API;
})(typeof window !== 'undefined' ? window : this);
