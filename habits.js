/* IGRIS Habit Tracker. Loads after app.js; data: db.habits + db.habitLog */
(function(){
const P=k=>new Date(k+'T12:00:00');
const K=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(k,n)=>{const d=P(k);d.setDate(d.getDate()+n);return K(d)};
const H=()=>db.habits||(db.habits=[]), L=id=>(db.habitLog||(db.habitLog={}))[id]||(db.habitLog[id]={});
const plan=(h,k)=>[...h.sched].reverse().find(s=>s.from<=k)||h.sched[0];
const active=(h,k)=>k>=h.start&&!(h.end&&k>h.end)&&!(h.arch&&k>=h.arch);
function range(per,k){
  if(per==='month'){const d=P(k);return[k.slice(0,8)+'01',K(new Date(d.getFullYear(),d.getMonth()+1,0,12))]}
  const a=add(k,-((P(k).getDay()+6)%7));return[a,add(a,6)];
}
function quota(h,k){
  const p=plan(h,k),[a,b]=range(p.per,k);let n=0,used=0;
  for(let x=a;x<=b;x=add(x,1)){const c=L(h.id)[x];if(c?.skip)continue;if(active(h,x))n++;if(c?.q)used++}
  return Math.min(p.times,n)-used;
}
const short=(h,k)=>{const p=plan(h,k);return p.per&&k<today()&&k===range(p.per,k)[1]?Math.max(0,quota(h,k)):0};
let mon=today().slice(0,7),rv='week';
let year=P(today()).getFullYear(), sel='all';
function st(h,k){
  const r=L(h.id)[k],p=plan(h,k);
  if(r)return r.skip?'skip':r.q>=p.target?'done':'part';
  if(!active(h,k))return 'off';
  if(p.per)return k>today()?'future':k===today()&&quota(h,k)>0?'pending':'off';
  if(!p.days.includes(P(k).getDay()))return 'off';
  return k>today()?'future':k===today()?'pending':'miss';
}
function stats(list,a,b){
  const c={done:0,part:0,miss:0,skip:0};
  list.forEach(h=>{for(let k=a;k<=b&&k<=today();k=add(k,1)){const s=st(h,k);if(s in c)c[s]++;c.miss+=short(h,k)}});
  c.n=c.done+c.part+c.miss;c.rate=c.n?Math.round(c.done/c.n*100):null;return c;
}
function streak(h){
  let cur=0,best=0;
  for(let k=h.start;k<=today();k=add(k,1)){const s=st(h,k);if(s==='done')best=Math.max(best,++cur);else if(s==='miss'||(s==='part'&&k<today()))cur=0;if(short(h,k))cur=0}
  return{cur,best};
}
const pc=r=>r===null?'–':r+'%';
const statusLabel={done:'Done',part:'Partial',pending:'Pending',miss:'Missed',skip:'Skipped',off:'Rest',future:'Upcoming'};
function insight(h){
  const t=today(),now=stats([h],add(t,-13),t),old=stats([h],add(t,-27),add(t,-14));
  const why=`Pichhle 14 din: ${now.done} done, ${now.part} partial, ${now.miss} missed, ${now.skip} skipped. Usse pehle: ${pc(old.rate)}.`;
  let m='Abhi data kam hai. Kuch scheduled din track karo.';
  if(now.n>=4){
    if(old.n>=4&&now.rate-old.rate>=15)m='Pehle se behtar ho raha hai. Same cue aur time rakho.';
    else if(now.rate>=75)m='Cue aur target kaam karte dikh rahe hain. Aise hi chalne do.';
    else if(now.done+now.part===0)m=`Gap aa gaya, koi baat nahi. Agle cue pe bas "${h.min||'sabse chhota step'}" se wapas shuru karo.`;
    else m='Kaafi din miss hue. Check karo: target bhaari hai, cue unclear hai, ya timing clash ho rahi hai?';
  }
  return `<details class="hb-insight"><summary>Insight</summary><p>${esc(m)}</p><small>${why}</small></details>`;
}
function card(h,index=0){
  const t=today(),s=st(h,t),p=plan(h,t),r=L(h.id)[t],w=stats([h],add(t,-6),t),x=streak(h);
  const q=r&&!r.skip?r.q:0;
  const badge=statusLabel[s]||s;
  const tone=s==='done'?'#34d399':s==='miss'?'#fb7185':s==='part'?'#fbbf24':s==='skip'?'#94a3b8':'#a78bfa';
  const progress=Math.max(0,Math.min(100,Math.round((q/Math.max(1,p.target))*100)));
  return `<article class="card hb-card hb-${s}" data-id="${h.id}" style="--hb-card-accent:${tone}">
  <div class="hb-card-top">
    <div class="hb-card-icon">${esc(h.icon||'✦')}</div>
    <div class="hb-card-top-right"><span class="hb-card-idx">${String(index+1).padStart(2,'0')}</span><span class="hb-card-badge">${esc(badge)}</span></div>
  </div>
  <div class="hb-card-title-row"><h3>${esc(h.name)}</h3><span class="hb-card-streak" title="Current / best streak">🔥 ${x.cur}<small> / ${x.best}</small></span></div>
  <div class="hb-card-meta">
    <span>◈ ${esc(h.cat||'Study')}</span>
    ${p.per?`<span>${p.times} times / ${p.per==='week'?'week':'month'}</span>`:`<span>${(p.days||[]).length} selected days / week</span>`}
    <span>Since ${esc(h.start)}</span>
  </div>
  ${h.cue?`<div class="hb-card-cue"><b>TRIGGER / CUE</b><span>🎯 ${esc(h.cue)}</span></div>`:''}
  ${h.min?`<div class="hb-card-min"><small>MINIMUM VERSION</small><span>${esc(h.min)}</span></div>`:''}
  <div class="hb-card-progress-head"><small>TODAY'S TARGET</small><b>${s==='off'?'Rest day':s==='skip'?'Skipped':`${q} / ${p.target}`}</b></div>
  <div class="hb-card-progress"><progress max="${p.target}" value="${q}"></progress><span>${progress}%</span></div>
  <div class="hb-card-foot"><small>7-day completion <b>${pc(w.rate)}</b>${h.time?' · ⏰ '+esc(h.time):''}</small></div>
  <div class="hb-row">${h.arch
    ?`<button data-a="restore">Restore</button><button data-a="del">Delete</button>`
    :`<button data-a="done" class="hb-main">${s==='done'?'✓ Done · Undo':'✓ Mark done'}</button><button data-a="log">Log</button><button data-a="stats">Stats</button><button data-a="edit">Edit</button><button data-a="arch">Archive</button>`}
  </div>
  ${insight(h)}
  </article>`;
}
function yearHeat(list,t){
  let cells='<i></i>'.repeat(P(year+'-01-01').getDay());
  for(let k=year+'-01-01';k.startsWith(String(year));k=add(k,1)){
    const a=list.map(h=>st(h,k)),done=a.filter(s=>s==='done').length,part=a.filter(s=>s==='part').length,miss=a.filter(s=>s==='miss').length,skip=a.filter(s=>s==='skip').length,tot=done+part+miss;
    const level=tot?Math.max(1,Math.min(4,Math.ceil((done+part*.5)/tot*4))):0;
    const c=k>t?'future':done||part?(level?'l'+level:'off'):miss?'miss':skip?'skip':'off';
    cells+=`<button class="hb-c ${c}" data-d="${k}" title="${k}: ${done}/${tot} done" aria-label="${k}: ${done} of ${tot} done"></button>`;
  }
  return cells;
}
function view(){
  const t=today(),all=H(),live=all.filter(h=>!h.arch),list=sel==='all'?all:all.filter(h=>h.id===sel);
  const ss=live.map(h=>st(h,t)),n=ss.filter(s=>['done','part','pending'].includes(s)).length,d=ss.filter(s=>s==='done').length;
  const y=stats(list,year+'-01-01',year+'-12-31');
  const cells=yearHeat(list,t);
  const months=[...Array(12)].map((_,i)=>{const m=year+'-'+String(i+1).padStart(2,'0'),r=stats(list,m+'-01',K(new Date(year,i+1,0,12))).rate;return `<div><small>${pc(r)}</small><b style="height:${Math.max(3,(r||0)*0.7)}px"></b><small>${'JFMAMJJASOND'[i]}</small></div>`}).join('');
  const ranked=live.map(h=>({h,r:stats([h],year+'-01-01',t)})).filter(x=>x.r.n>=4).sort((a,b)=>b.r.rate-a.r.rate);
  const completedToday=ss.filter(s=>s==='done').length;
  const todayRate=n?Math.round(completedToday/n*100):0;
  return `<div class="hb">
  <section class="hb-hero hq-hero" aria-label="Habit Tracker dashboard">
    <div class="hb-hero-content"><span class="hb-hero-kicker hq-eyebrow">IGRIS SYSTEM · PERSONAL GROWTH</span><h2 class="hq-glow-title">🌱 Habit Tracker</h2><p>Small actions. Clear cues. Consistent progress.</p></div>
    <div class="hb-hero-stats" aria-label="Habit overview">
      <div class="hb-hero-stat"><b>${live.length}</b><small>ACTIVE</small></div>
      <div class="hb-hero-stat"><b>${completedToday}</b><small>DONE TODAY</small></div>
      <div class="hb-hero-stat"><b>${todayRate}%</b><small>COMPLETION</small></div>
    </div>
  </section>
  <div class="card hb-today"><div class="hb-today-copy"><span class="hb-today-kicker">TODAY'S OVERVIEW</span><h2>Aaj, ${P(t).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short'})}</h2><small>${n} scheduled · ${completedToday} done · ${Math.max(0,n-completedToday)} remaining · ${ss.filter(s=>s==='skip').length} skipped</small><progress max="${n||1}" value="${completedToday}"></progress></div><div class="hb-today-rate"><strong>${n?todayRate+'%':'–'}</strong><small>DAILY SCORE</small></div><div class="hb-today-actions"><button data-a="new" class="hb-main">＋ Add habit</button><button data-a="cats">Categories</button></div></div>
  <div class="hb-section-label"><div><span>YOUR ROUTINES</span><h3>Habit cards</h3></div><small>${live.length} ACTIVE HABITS</small></div>
  <div class="hb-grid">${live.map((h,i)=>card(h,i)).join('')||'<div class="card hb-empty">Koi habit nahi hai. "Add habit" se ek chhoti habit shuru karo — cue + chhota target.</div>'}</div>
  ${extra(list)}
  <div class="card">
    <div class="hb-section-head"><h3>📊 Saal ka record · ${year}</h3>
      <div class="hb-row" style="margin:0">
        <button data-a="prev">‹ ${year-1}</button><button data-a="now">Today</button><button data-a="next">${year+1} ›</button>
        <select aria-label="Habit filter"><option value="all">All habits</option>${all.map(h=>`<option value="${h.id}" ${sel===h.id?'selected':''}>${esc(h.name)}</option>`).join('')}</select>
      </div>
    </div>
    <div class="hb-scroll"><div class="hb-heat">${cells}</div></div>
    <small>Gehra purple = zyada done · laal border = missed · dashed = skipped · khaali = rest/future. Date dabao to edit.</small>
    <p style="margin:10px 0 6px">Done <b>${y.done}</b> · partial ${y.part} · missed ${y.miss} · skipped ${y.skip} · completion <b>${pc(y.rate)}</b></p>
    <h3 style="margin:14px 0 8px;font-size:14px">Month-wise completion</h3>
    <div class="hb-bars">${months}</div>
    ${ranked.length?`<p style="margin-top:12px">Sabse consistent: <b>${esc(ranked[0].h.name)}</b> (${ranked[0].r.rate}%)${ranked.length>1?` · Dhyan chahiye: <b>${esc(ranked.at(-1).h.name)}</b> (${ranked.at(-1).r.rate}%)`:''}</p>`:''}
  </div>
  ${all.some(h=>h.arch)?`<details class="card"><summary>Archived habits</summary>${all.filter(h=>h.arch).map(card).join('')}</details>`:''}
  <section class="card hb-consistency"><div class="hb-section-head"><h3>📈 Consistency graph · ${year}</h3><small>Monthly completion trend</small></div><div class="hb-consistency-grid">${months}</div><p>Monthly score recorded from scheduled/logged activity.</p></section>
  <details class="card hb-how" ${all.length?'':'open'}>
    <summary>✦ How habits work</summary>
    <div class="hb-how-grid">
      <div class="hb-how-chip"><b>1 · Cue</b>Fixed trigger se jodo — “Physics lecture ke baad 20 Qs”.</div>
      <div class="hb-how-chip"><b>2 · Tiny target</b>Chhota daily number; minimum version rakh lo fail-safe ke liye.</div>
      <div class="hb-how-chip"><b>3 · Same context</b>Same time / jagah / pehle wala step — automaticity badhti hai.</div>
      <div class="hb-how-chip"><b>4 · Weekly review</b>Miss ho to cue, target ya timing badlo — guilt nahi, adjust.</div>
    </div>
    <p style="font-size:13px;line-height:1.55;margin:8px 0">Habit matlab cue milte hi kaam ka lagbhag apne aap shuru hona. Ek din miss hone se seekha hua mit nahi jaata — streak sirf lagataar record hai; strength automaticity hai.</p>
    <p style="font-size:13px;line-height:1.55;margin:8px 0">Miss ho raha hai? Cue unclear, target bada, routine clash, ya bahut saari habits. Target / cue / time badlo; zarurat ho to archive karo.</p>
    <div class="hb-how-refs">
      <a href="https://doi.org/10.1002/ejsp.674" target="_blank" rel="noopener">Lally 2010 · 18–254 din</a>
      <a href="https://doi.org/10.1016/S0065-2601(06)38002-1" target="_blank" rel="noopener">Gollwitzer · if-then</a>
      <a href="https://doi.org/10.1037/bul0000025" target="_blank" rel="noopener">Harkin · monitor</a>
    </div>
  </details>
  </div>`;
}
const dlg=document.createElement('dialog');dlg.className='hb-dlg';document.body.appendChild(dlg);
const open=(html,ok)=>{dlg.innerHTML=`<form method="dialog">${html}<div class="hb-row"><button value="ok" class="hb-main">Save</button><button value="no" formnovalidate>Close</button></div></form>`;dlg.returnValue='';dlg.onclose=()=>{if(dlg.returnValue==='ok'){ok(new FormData(dlg.firstChild));save();render()}};dlg.showModal()};
function form(h){
  const p=h?plan(h,today()):{days:[0,1,2,3,4,5,6],target:1},f=(n,l,v,x='')=>`<label>${l}<input name="${n}" value="${esc(v||'')}" ${x}></label>`;
  open(`<h3>${h?'Edit habit':'Nayi habit'}</h3>`+
    f('name','Habit name',h?.name,'required placeholder="e.g. NCERT Biology 20 Qs"')+
    f('icon','Icon (emoji)',h?.icon||'🌱','placeholder="🌱"')+
    `<label>Category<select name="cat">${[...new Set([...cats(),h?.cat||cats()[0]])].map(c=>`<option ${c===h?.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></label>`+
    `<label>How often? (Frequency)<select name="per"><option value="">Choose specific weekdays</option>${['week','month'].map(x=>`<option value="${x}" ${p.per===x?'selected':''}>Any days in a ${x}</option>`).join('')}</select><small>Week = Monday–Sunday ke beech jitni baar. Month = ek calendar month ke andar jitni baar.</small></label>`+
    f('times','Kitni baar? (week/month)',p.times||3,'type="number" min="1" max="31"')+
    `<small class="hb-form-help">Target = har baar ka goal (jaise 20 questions). Selected weekdays = kin dino karna hai. Minimum version = busy day par chhota fallback. Cue = kis kaam ke baad habit shuru hogi.</small>`+
    `<label><input type="checkbox" name="remind" ${h?.remind?'checked':''}> Reminder at preferred time (app khula ho tab)</label>`+
    f('cue','Cue / trigger',h?.cue,'placeholder="Lecture ke baad · subah 7 baje"')+
    f('min','Minimum version',h?.min,'placeholder="Sirf 5 Qs / 2 min"')+
    f('target','Daily target (number)',p.target,'type="number" min="1" required')+
    f('start','Start date',h?.start||today(),'type="date" required'+(h?' disabled':''))+
    f('end','End date (optional)',h?.end,'type="date"')+
    f('time','Preferred time',h?.time,'type="time"')+
    f('notes','Purpose / notes',h?.notes,'placeholder="Kyun important hai?"')+
    '<fieldset><legend>Days</legend>'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=>`<label><input type="checkbox" name="d" value="${i}" ${p.days.includes(i)?'checked':''}>${d}</label>`).join('')+'</fieldset>',
  fd=>{
    const o=Object.fromEntries(fd),s={days:fd.getAll('d').map(Number),target:Math.max(1,+o.target),per:o.per,times:Math.max(1,+o.times||1)};delete o.d;delete o.target;delete o.per;delete o.times;
    o.remind=!!o.remind;if(o.remind&&window.Notification)Notification.requestPermission();
    if(s.per)s.days=[0,1,2,3,4,5,6];
    if(!s.days.length)return toast('Kam se kam ek din chuno');
    if(!h)return H().push({id:'h'+Date.now(),...o,sched:[{from:o.start,...s}]});
    Object.assign(h,o);
    const from=today()>h.start?today():h.start;
    h.sched=h.sched.filter(x=>x.from<from).concat({from,...s});
  });
}
function log(h,k){
  const r=L(h.id)[k]||{},p=plan(h,k);
  open(`<h3>${esc(h.name)} · ${k}</h3><label>Kitna kiya (target ${p.target})<input name="q" type="number" min="0" value="${r.q??p.target}"></label><label><input type="checkbox" name="skip" ${r.skip?'checked':''}> Intentionally skipped</label><label>Note<input name="note" value="${esc(r.note||'')}"></label>`,fd=>{
    const q=+fd.get('q'),skip=!!fd.get('skip'),note=fd.get('note');
    if(!q&&!skip&&!note)delete L(h.id)[k];else L(h.id)[k]={q,skip,note};
  });
}
function day(k){
  const list=H().filter(h=>active(h,k)&&(st(h,k)!=='off'||(plan(h,k).per&&active(h,k)))||h.arch&&h.arch===k);
  const detail=h=>{
    const p=plan(h,k),r=L(h.id)[k]||{},status=st(h,k);
    return `<section class="hb-day-detail"><div class="hb-day-head"><b>${esc(h.icon||'✦')} ${esc(h.name)}</b><span class="hb-card-badge">${esc(statusLabel[status]||status)}</span></div>
    <p><b>Category:</b> ${esc(h.cat||'Study')} · <b>Target:</b> ${p.target} · <b>Frequency:</b> ${p.per?`${p.times} times per ${p.per}`:(p.days||[]).map(d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d]).join(', ')}</p>
    <p><b>Cue:</b> ${esc(h.cue||'Not set')} · <b>Minimum:</b> ${esc(h.min||'Not set')} · <b>Preferred time:</b> ${esc(h.time||'Not set')}</p>
    <p><b>Progress:</b> ${r.q??0}/${p.target} · <b>Note:</b> ${esc(r.note||'No note')} · <b>Started:</b> ${h.start}${h.end?' · End: '+h.end:''}${h.arch?' · Archived: '+h.arch:''}</p>
    <button data-l="${h.id}">Edit this date's log</button>${insight(h)}</section>`;
  };
  dlg.innerHTML=`<div style="padding:16px;max-height:82vh;overflow:auto"><h3>Habit details · ${k}</h3>${list.map(detail).join('')||'<p>Is din koi habit scheduled/logged nahi.</p>'}<button data-l="">Close</button></div>`;
  dlg.onclose=null;dlg.onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const id=b.dataset.l;dlg.close();dlg.onclick=null;const h=H().find(x=>x.id===id);if(h)log(h,k)};dlg.showModal();
}
const cats=()=>db.habitCats||['Study & Learning','Personal Development','Fitness & Movement','Mindfulness','Daily Routine','Productivity'];
function editCats(){
  const old=cats();
  open('<h3>Categories</h3><small>Naam badlo, ya khaali karke hatao.</small>'+[...old,''].map(c=>`<input name="c" value="${esc(c)}" aria-label="Category" placeholder="Nayi category">`).join(''),fd=>{
    const now=fd.getAll('c').map(x=>x.trim()),keep=[...new Set(now.filter(Boolean))];if(!keep.length)return;
    H().forEach(h=>{const i=old.indexOf(h.cat);if(i>=0)h.cat=now[i]||keep[0]});db.habitCats=keep;
  });
}
function extra(list){
  const t=today(),[a,b]=range('month',mon+'-01'),mark={done:'✓',part:'◐',miss:'✕',skip:'⏭',pending:'…'};
  let c=['S','M','T','W','T','F','S'].map(d=>`<small>${d}</small>`).join('')+'<i></i>'.repeat(P(a).getDay());
  for(let k=a;k<=b;k=add(k,1)){
    const z=list.map(h=>st(h,k)).filter(x=>x!=='off'&&x!=='future');
    const s=!z.length?'':z.every(x=>x==='done')?'done':z.some(x=>x==='done'||x==='part')?'part':z.includes('pending')?'pending':z.includes('miss')?'miss':'skip';
    c+=`<button data-d="${k}" class="${s}" aria-label="${k} ${s}">${+k.slice(8)}<br>${mark[s]||'·'}</button>`;
  }
  const [x,y]=range(rv,t),[m,n]=range(rv,add(x,-1)),now=stats(list,x,y),was=stats(list,m,n);
  const each=list.filter(h=>!h.arch).map(h=>({h,r:stats([h],x,y)})).filter(e=>e.r.n).sort((p,q)=>q.r.rate-p.r.rate),low=each.at(-1);
  const key=rv+x;
  const names=f=>list.filter(f).map(h=>esc(h.name)).join(', ')||'–';
  return `<div class="card"><div class="hb-section-head"><h3>📅 Monthly calendar</h3><div class="hb-row" style="margin:0"><button data-a="mprev">‹</button><b>${P(a).toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</b><button data-a="mnext">›</button></div></div><div class="hb-cal">${c}</div><small>✓ done · ◐ partial · ✕ missed · ⏭ skipped · … pending</small></div>
  <div class="card"><h3>Review</h3><div class="hb-row">${['week','month'].map(q=>`<button data-a="${q}" class="${rv===q?'hb-main':''}">This ${q}</button>`).join('')}</div>
  <p>Done ${now.done} · missed ${now.miss} · completion ${pc(now.rate)} (pichhla ${rv}: ${pc(was.rate)})</p>
  ${each.length?`<p>Sabse consistent: <b>${esc(each[0].h.name)}</b><br>${low.r.rate<60?`Adjust karo: <b>${esc(low.h.name)}</b>. Agla step: minimum version se shuru karo ya cue badlo.`:'Agla step: jo chal raha hai wahi rakho.'}</p>`:'<p>Abhi review ke liye data nahi hai.</p>'}
  <small>Nayi habits: ${names(h=>h.start>=x&&h.start<=y)}<br>Archived: ${names(h=>h.arch>=x&&h.arch<=y)}</small>
  <textarea name="${key}" rows="3" placeholder="Apna reflection (optional)">${esc(db.habitReviews?.[key]||'')}</textarea></div>`;
}
function report(h){
  const t=today(),all=stats([h],h.start,t),x=streak(h),w=range('week',t)[0];
  const weeks=[...Array(8)].map((_,i)=>{const a=add(w,(i-7)*7),v=stats([h],a,add(a,6)).rate;return `<div><small>${pc(v)}</small><b style="height:${Math.max(2,(v||0)/2)}px"></b><small>${a.slice(8)}/${a.slice(5,7)}</small></div>`}).join('');
  const q=Object.entries(L(h.id)).filter(([k,v])=>k>=add(t,-29)&&!v.skip),avg=q.length?Math.round(q.reduce((s,[k,v])=>s+Math.min(1,v.q/plan(h,k).target),0)/q.length*100):null;
  const badge=[100,30,7].find(n=>all.done>=n);
  const ask=['Ye main apne aap karta hoon','Yaad karne ki koshish nahi karni padti','Bina soche kar leta hoon','Realise hone se pehle shuru kar deta hoon'];
  open(`<h3>${esc(h.name)}</h3><p>7 din ${pc(stats([h],add(t,-6),t).rate)} · 30 din ${pc(stats([h],add(t,-29),t).rate)} · saal ${pc(stats([h],t.slice(0,4)+'-01-01',t).rate)}<br>Done ${all.done} · missed ${all.miss} · skipped ${all.skip} · streak ${x.cur} (best ${x.best})<br>Target progress (logged days, 30d): ${pc(avg)}${badge?`<br>🏅 ${badge}+ completions`:''}</p>
  <small>Weekly trend</small><div class="hb-bars">${weeks}</div>
  <h4>Automaticity (self-reported, optional)</h4><small>1 = bilkul nahi, 7 = bilkul haan. Ye andaaza hai, proof nahi. <a href="https://doi.org/10.1186/1479-5868-9-102" target="_blank" rel="noopener">SRBAI</a></small>
  ${ask.map(l=>`<label>${l}<select name="s"><option value="">–</option>${[1,2,3,4,5,6,7].map(n=>`<option>${n}</option>`).join('')}</select></label>`).join('')}
  <small>History: ${(h.auto||[]).map(e=>e.d+': '+e.v).join(' · ')||'abhi nahi'}</small>`,fd=>{
    const v=fd.getAll('s').map(Number);if(v.every(Boolean))h.auto=[...(h.auto||[]).filter(e=>e.d!==t),{d:t,v:(v.reduce((a,b)=>a+b)/4).toFixed(1)}];
  });
}
/* Dashboard widget — calendar-style section for main dashboard */
window.habitsDashHTML=function(){
  try{
    if(typeof db==='undefined'||!db)return '';
    const t=today(),live=H().filter(h=>!h.arch);
    const ss=live.map(h=>st(h,t));
    const n=ss.filter(s=>['done','part','pending'].includes(s)).length;
    const d=ss.filter(s=>s==='done').length;
    const miss=ss.filter(s=>s==='miss').length;
    const items=live.slice(0,5).map(h=>{
      const s=st(h,t),p=plan(h,t),r=L(h.id)[t],q=r&&!r.skip?r.q:0;
      return `<div class="hb-dash-item">
        <div class="hb-card-icon">${esc(h.icon||'✦')}</div>
        <div class="grow"><b>${esc(h.name)}</b><progress max="${p.target}" value="${q}"></progress></div>
        <span class="hb-card-badge">${esc(statusLabel[s]||s)}</span>
      </div>`;
    }).join('');
    return `<section class="hb-dash-banner"><div><span>IGRIS • PERSONAL GROWTH</span><h2>🌱 Habit Tracker</h2><p>TODAY · CUE → ACTION</p></div></section>
    <div class="hb-dash card">
      <div class="hb-dash-head">
        <h3>Aaj ka habit board</h3>
        <button type="button" class="btn secondary mini" onclick="navigate('habits')">Open Habit Tracker</button>
      </div>
      <div class="hb-dash-stats">
        <div class="hb-dash-stat"><b>${n}</b><small>Scheduled</small></div>
        <div class="hb-dash-stat"><b>${d}</b><small>Done</small></div>
        <div class="hb-dash-stat"><b>${Math.max(0,n-d)}</b><small>Pending</small></div>
        <div class="hb-dash-stat"><b>${miss}</b><small>Missed</small></div>
      </div>
      <div class="hb-dash-list">${items||'<div class="empty" style="padding:12px;text-align:center">Koi habit nahi. Add habit se shuru karo.</div>'}</div>
      ${live.length>5?`<div class="actions" style="margin-top:10px"><button type="button" class="btn secondary mini" onclick="navigate('habits')">+${live.length-5} more →</button></div>`:''}
    </div>`;
  }catch(e){return ''}
};
setInterval(()=>{
  const d=new Date(),m=d.getHours()*60+d.getMinutes(),t=today();
  H().forEach(h=>{
    if(!h.remind||!h.time||h.arch||h.reminded===t||st(h,t)!=='pending')return;
    const [a,b]=h.time.split(':').map(Number),late=m-a*60-b;if(late<0||late>30)return;
    h.reminded=t;save();toast('Habit: '+h.name);
    if(window.Notification&&Notification.permission==='granted')navigator.serviceWorker?.ready.then(g=>g.showNotification('IGRIS habit',{body:h.name+(h.cue?' · '+h.cue:'')}));
  });
},30000);
const base=window.render;
window.render=function(){
  if(current!=='habits')return base.apply(this,arguments);
  title('Habit Tracker');const v=document.getElementById('view');v.innerHTML=view();
  v.querySelector('.hb').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.d)return b.dataset.d<=today()&&day(b.dataset.d);
    const a=b.dataset.a,h=H().find(x=>x.id===b.closest('[data-id]')?.dataset.id),t=today();
    if(a==='new')return form();
    if(a==='edit')return form(h);
    if(a==='log')return log(h,t);
    if(a==='cats')return editCats();
    if(a==='stats')return report(h);
    if(a==='week'||a==='month'){rv=a;return render()}
    if(a==='mprev'||a==='mnext'){const d=P(mon+'-15');d.setMonth(d.getMonth()+(a==='mprev'?-1:1));mon=K(d).slice(0,7);return render()}
    if(a==='done'){if(st(h,t)==='done')delete L(h.id)[t];else L(h.id)[t]={...L(h.id)[t],q:plan(h,t).target,skip:false}}
    if(a==='arch')h.arch=t;
    if(a==='restore'){for(let k=h.arch;k<t;k=add(k,1))if(!L(h.id)[k]&&plan(h,k).days.includes(P(k).getDay()))L(h.id)[k]={q:0,skip:true};delete h.arch}
    if(a==='del'){if(b.textContent==='Delete'){b.textContent='Pakka delete?';return}db.habits=H().filter(x=>x!==h);delete db.habitLog?.[h.id]}
    if(a==='prev')year--;if(a==='next')year++;if(a==='now')year=P(t).getFullYear();
    if(!['prev','next','now'].includes(a))save();
    render();
  };
  const ta=v.querySelector('textarea');if(ta)ta.onchange=e=>{(db.habitReviews||(db.habitReviews={}))[e.target.name]=e.target.value;save()};
  const selEl=v.querySelector('select[aria-label="Habit filter"]');if(selEl)selEl.onchange=e=>{sel=e.target.value;render()};
};
})();
