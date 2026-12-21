/* IGRIS Squad Leaderboard — local-only add-on. No network or backend. */
(function(){
  'use strict';
  const STORAGE_KEY='igris-squad-board-v1';
  const safeName=s=>String(s||'').trim().slice(0,32);
  const readFriends=()=>{
    try{const v=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');return Array.isArray(v)?v.filter(x=>x&&typeof x.name==='string'&&Number.isFinite(Number(x.xp))):[]}
    catch(_){return[]}
  };
  const saveFriends=list=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(list));if(typeof toast==='function')toast('Squad board saved 💾')}catch(_){if(typeof toast==='function')toast('Could not save scoreboard')}}; 
  window.igrisAddSquadMember=function(){
    const name=safeName(prompt('Friend / squad member name:'));
    if(!name)return;
    const xpRaw=prompt('Their XP score (number):','0');
    if(xpRaw===null)return;
    const xp=Number(xpRaw);
    if(!Number.isFinite(xp)||xp<0){alert('XP must be a non-negative number.');return}
    const friends=readFriends();
    friends.push({id:'sq-'+Date.now()+'-'+Math.random().toString(36).slice(2,7),name,xp:Math.floor(xp)});
    saveFriends(friends);window.igrisLeaderboardView();
  };
  window.igrisEditSquadMember=function(id){
    const friends=readFriends(),i=friends.findIndex(x=>x.id===id);if(i<0)return;
    const name=safeName(prompt('Update member name:',friends[i].name));if(!name)return;
    const raw=prompt('Update XP score:',String(friends[i].xp));if(raw===null)return;
    const xp=Number(raw);if(!Number.isFinite(xp)||xp<0){alert('XP must be a non-negative number.');return}
    friends[i]={...friends[i],name,xp:Math.floor(xp)};saveFriends(friends);window.igrisLeaderboardView();
  };
  window.igrisRemoveSquadMember=function(id){
    if(!confirm('Remove this member from your local squad board?'))return;
    saveFriends(readFriends().filter(x=>x.id!==id));window.igrisLeaderboardView();
  };
  window.igrisClearSquadBoard=function(){
    if(!confirm('Clear all manually added squad members? Your IGRIS XP will not be changed.'))return;
    saveFriends([]);window.igrisLeaderboardView();
  };
  window.igrisLeaderboardView=function(){
    if(typeof title==='function')title('Squad Leaderboard');
    const myName=(db&&db.settings&&db.settings.name)||'IGRIS';
    const myXp=Math.max(0,Number(db&&db.xp)||0);
    const rows=[{id:'self',name:myName,xp:myXp,self:true},...readFriends()].sort((a,b)=>b.xp-a.xp||a.name.localeCompare(b.name));
    const escapedId=id=>String(id).replace(/[^a-zA-Z0-9_-]/g,'');
    const body=rows.map((r,i)=>`<div class="igris-board-row ${r.self?'is-self':''}">
      <div class="igris-board-place">${i===0?'👑':i===1?'🥈':i===2?'🥉':'#'+(i+1)}</div>
      <div class="igris-board-person"><b>${typeof esc==='function'?esc(r.name):r.name}</b><small>${r.self?'Your live IGRIS XP':'Squad member • manually entered'}</small></div>
      <div class="igris-board-score"><strong>${Math.floor(r.xp).toLocaleString('en-IN')}</strong><small>XP</small></div>
      ${r.self?'':`<div class="igris-board-tools"><button class="btn secondary" onclick="igrisEditSquadMember('${escapedId(r.id)}')">Edit</button><button class="btn secondary" onclick="igrisRemoveSquadMember('${escapedId(r.id)}')">×</button></div>`}
    </div>`).join('');
    return `<div class="igris-board-wrap">
      <div class="igris-board-hero card">
        <div class="igris-board-kicker">⚔️ IGRIS • TRAINING SQUAD</div>
        <h2>Squad Leaderboard</h2>
        <p>Apna XP aur squad members ke XP ko ek jagah compare karo.</p>
        <div class="igris-board-hero-stats"><div><small>YOUR XP</small><b>${myXp.toLocaleString('en-IN')}</b></div><div><small>YOUR POSITION</small><b>#${rows.findIndex(r=>r.self)+1} / ${rows.length}</b></div><div><small>SQUAD SIZE</small><b>${rows.length}</b></div></div>
      </div>
      <div class="card igris-board-card">
        <div class="igris-board-head"><div><h3>🏆 XP Rankings</h3><small>Sorted by XP • personal score updates automatically</small></div><button class="btn" onclick="igrisAddSquadMember()">＋ Add Member</button></div>
        ${body||'<p class="muted">Squad empty.</p>'}
        <div class="igris-board-actions"><button class="btn secondary" onclick="igrisAddSquadMember()">＋ Add squad member</button><button class="btn secondary" onclick="igrisClearSquadBoard()">Clear squad</button></div>
      </div>
      <div class="igris-board-note"><b>ℹ️ Local scoreboard</b><p>This board is stored only on this device/browser. Friends’ XP is entered manually; it is not shared online. Global sync needs a secure backend and user accounts.</p></div>
    </div>`;
  };
})();
