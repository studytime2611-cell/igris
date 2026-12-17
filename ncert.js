/* =====================================================================
   IGRIS NCERT Biology Revision Section — Standalone View Module
   Plug into app.js with ONE route case: case 'ncert': return renderNcertView();
   ===================================================================== */
(function(){
  let ncertActiveChapterId = null;
  let ncertActiveTab = 'all';

  function _esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  window.setNcertChapter = function(id){
    ncertActiveChapterId = id;
    if (typeof render === 'function') render();
  };

  window.setNcertTab = function(tab){
    ncertActiveTab = tab;
    if (typeof render === 'function') render();
  };

  window.renderNcertView = function(){
    if (typeof title === 'function') title('NCERT Revision');
    const list = Array.isArray(window.NCERT_DATA) ? window.NCERT_DATA : [];
    if (!list.length){
      return '<div class="card"><div class="empty">Abhi koi NCERT chapter add nahi hua hai. <code>ncert-data.js</code> me chapter add karo.</div></div>';
    }
    const ch = list.find(x => x.id === ncertActiveChapterId) || list[0];
    ncertActiveChapterId = ch.id;

    const show = k => ncertActiveTab === 'all' || ncertActiveTab === k;

    const conceptsHTML = (show('concepts') && ch.concepts && ch.concepts.length)
      ? ch.concepts.map(c => `
          <div class="nc-card ${_esc(c.color || 'nc-cyan')}">
            <div class="nc-head">
              <h3>${_esc(c.title)}</h3>
              <span class="nc-badge">${_esc(c.badge || 'CONCEPT')}</span>
            </div>
            <ol class="nc-steps">
              ${(c.steps || []).map((st, idx) => `
                <li class="nc-step">
                  <div class="nc-step-num">${idx + 1}</div>
                  <div><b>${_esc(st.h)}</b><span>${_esc(st.t)}</span></div>
                </li>
              `).join('')}
            </ol>
          </div>
        `).join('')
      : '';

    const flowHTML = (show('flow') && ch.flowcharts && ch.flowcharts.length)
      ? ch.flowcharts.map(f => `
          <div class="nc-card nc-emerald">
            <div class="nc-head">
              <h3>🔀 ${_esc(f.title)}</h3>
              <span class="nc-badge">FLOWCHART</span>
            </div>
            <div class="nc-flow">
              ${(f.nodes || []).map((n, i) => `
                <div class="nc-flow-node">
                  <b>${_esc(n.label)}</b>
                  ${n.sub ? `<small>${_esc(n.sub)}</small>` : ''}
                </div>
                ${i < f.nodes.length - 1 ? '<div class="nc-flow-arrow">↓</div>' : ''}
              `).join('')}
            </div>
          </div>
        `).join('')
      : '';

    const tablesHTML = (show('tables') && ch.tables && ch.tables.length)
      ? ch.tables.map(tb => `
          <div class="nc-card nc-violet">
            <div class="nc-head">
              <h3>📊 ${_esc(tb.title)}</h3>
              <span class="nc-badge">TABLE</span>
            </div>
            <div class="nc-table-wrap">
              <table class="nc-table">
                <thead><tr>${(tb.headers || []).map(h => `<th>${_esc(h)}</th>`).join('')}</tr></thead>
                <tbody>
                  ${(tb.rows || []).map(r => `<tr>${r.map(cell => `<td>${_esc(cell)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `).join('')
      : '';

    const trapsHTML = (show('traps') && ch.traps && ch.traps.length)
      ? `
          <div class="nc-card nc-amber">
            <div class="nc-head">
              <h3>🪤 NEET Traps & Exceptions</h3>
              <span class="nc-badge">${ch.traps.length} TRAPS</span>
            </div>
            <div class="nc-trap-list">
              ${ch.traps.map(tr => `
                <div class="nc-trap">
                  <div class="nc-trap-wrong">❌ <b>Trap:</b> ${_esc(tr.wrong)}</div>
                  <div class="nc-trap-right">✅ ${_esc(tr.right)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `
      : '';

    const pyqHTML = (show('pyq') && ch.pyqs && ch.pyqs.length)
      ? `
          <div class="nc-card nc-rose">
            <div class="nc-head">
              <h3>🔥 PYQ Analysis & Rapid Check</h3>
              <span class="nc-badge">${ch.pyqs.length} PYQs</span>
            </div>
            <div class="nc-pyq-list">
              ${ch.pyqs.map(p => `
                <div class="nc-pyq">
                  <div class="nc-pyq-top">
                    <span class="nc-pyq-yr">${_esc(p.yr)}</span>
                  </div>
                  <p>${_esc(p.q)}</p>
                  <small><b>Ans:</b> ${_esc(p.a)}</small>
                </div>
              `).join('')}
            </div>
          </div>
        `
      : '';

    return `
      <div class="ncert-hero">
        <div>
          <div class="ncert-eyebrow">${_esc(ch.subject)} • ${_esc(ch.classLevel)} • ${_esc(ch.unit)}</div>
          <h1>${_esc(ch.title)} <span>✦</span></h1>
          <p>${_esc(ch.subtitle)}</p>
        </div>
        <div class="ncert-hero-stats">
          <div class="ncert-stat"><small>WEIGHTAGE</small><b>${_esc(ch.pyqWeight)}</b></div>
          <div class="ncert-stat"><small>READ TIME</small><b>${_esc(ch.readTime)}</b></div>
          <div class="ncert-stat"><small>CHAPTERS</small><b>${list.length}</b></div>
        </div>
      </div>

      <div class="ncert-ch-bar">
        ${list.map(item => `
          <button type="button" class="ncert-ch-pill ${item.id === ch.id ? 'active' : ''}" onclick="setNcertChapter('${_esc(item.id)}')">
            ${_esc(item.title)}
          </button>
        `).join('')}
      </div>

      <div class="ncert-tabs">
        <button type="button" class="ncert-tab ${ncertActiveTab === 'all' ? 'active' : ''}" data-tab="all" onclick="setNcertTab('all')">✨ Full Chapter</button>
        <button type="button" class="ncert-tab ${ncertActiveTab === 'concepts' ? 'active' : ''}" data-tab="concepts" onclick="setNcertTab('concepts')">📘 Concepts</button>
        <button type="button" class="ncert-tab ${ncertActiveTab === 'flow' ? 'active' : ''}" data-tab="flow" onclick="setNcertTab('flow')">🔀 Flowchart</button>
        <button type="button" class="ncert-tab ${ncertActiveTab === 'tables' ? 'active' : ''}" data-tab="tables" onclick="setNcertTab('tables')">📊 Tables</button>
        <button type="button" class="ncert-tab ${ncertActiveTab === 'traps' ? 'active' : ''}" data-tab="traps" onclick="setNcertTab('traps')">🪤 NEET Traps</button>
        <button type="button" class="ncert-tab ${ncertActiveTab === 'pyq' ? 'active' : ''}" data-tab="pyq" onclick="setNcertTab('pyq')">🔥 PYQ</button>
      </div>

      ${conceptsHTML}
      ${flowHTML}
      ${tablesHTML}
      ${trapsHTML}
      ${pyqHTML}
    `;
  };
})();
