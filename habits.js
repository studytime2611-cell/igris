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
  if(r)return r.skip?'skip':r.q>=p.target?'done':r.q>0?'part':r.no||k<today()?'miss':'pending';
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
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],EM={done:'✅',part:'🌓',pending:'⏳',miss:'❌',skip:'⏭',off:'😴'};
function score(list,k){let d=0,n=0;list.forEach(h=>{const s=st(h,k);if(s==='skip'||!(L(h.id)[k]||active(h,k))||(s==='off'&&plan(h,k).per))return;n++;if(s==='done')d++});return{d,n,p:n?Math.round(d/n*100):null}}
function avg(list,a,b){let d=0,n=0;for(let k=a;k<=b&&k<=today();k=add(k,1)){const x=score(list,k);d+=x.d;n+=x.n}return n?Math.round(d/n*100):null}
function graph(list,t){let pts=[],dots='';for(let i=0;i<30;i++){const k=add(t,i-29),x=score(list,k);if(!x.n)continue;const X=30+i*9.5,Y=100-x.p*.9;pts.push(X+','+Y);dots+=`<circle cx="${X}" cy="${Y}" r="3.5"><title>${k}: ${x.d}/${x.n}</title></circle>`}
return `<svg class="hb-line" viewBox="0 0 315 120"><path d="M28 10H310M28 55H310M28 100H310"/><text x="0" y="13">100%</text><text x="6" y="58">50%</text><text x="12" y="103">0</text><text x="28" y="115">${add(t,-29).slice(5)}</text><text x="292" y="115">Aaj</text><polyline points="${pts.join(' ')}"/>${dots}</svg>`}
const QS=[[/study/i,['Aaj kitne questions attempt karne hain?','Kaunsa subject / chapter?','Accuracy target (%)?']],[/personal/i,['Book reading ya journaling?','Kitne pages / lines?','Kis topic pe?']],[/fitness/i,['Kaunsi exercise?','Kitne minute / reps?','Kahan karoge?']],[/mind/i,['Kaunsi practice?','Kitne minute?']],[/routine/i,['Kis time karna hai?','Pehle aur baad me kya?']],[/product/i,['Kaunsa kaam?','Done kab maanoge?']]];
const qsFor=c=>(QS.find(x=>x[0].test(c))?.[1]||['Is habit ka goal kya hai?']).map(q=>({q,a:''}));
const qRow=(x,ro)=>`<div class="hb-qa"><div class="hb-q"><input name="qq" value="${esc(x.q)}" placeholder="Apna question" ${ro?'readonly':''}><button type="button" data-qe>✎ Edit</button></div><input name="qa" value="${esc(x.a)}" placeholder="Jawab"></div>`;
const whyHTML=r=>(r?.why||[]).filter(x=>x.a).map(x=>`<p>❓ ${esc(x.q)}<br>${esc(x.a)}</p>`).join('');
function steps(h,items,text,finish){
  let i=0;const ans=[];dlg.onclose=dlg.onclick=null;
  const show=()=>{
    dlg.innerHTML=`<form class="hb-check"><small>${esc(h.name)} · ${i+1}/${items.length}</small><p>${items[i]}</p>${text?`<textarea rows="3" aria-label="Jawab" ${i?'':'required'}></textarea>`:''}<div class="hb-row"><button class="hb-main">${text?(i===items.length-1?'Save':'Next →'):'✓ Yes'}</button><button type="button" data-x>${text?'Close':'✗ No'}</button></div></form>`;
    const f=dlg.firstChild;
    f.querySelector('[data-x]').onclick=()=>dlg.close();
    f.onsubmit=e=>{e.preventDefault();if(text)ans[i]=f.querySelector('textarea').value;if(++i<items.length)return show();dlg.close();finish(ans);save();render()};
  };
  show();dlg.showModal();
}
function markDone(h,k){
  const p=plan(h,k),qs=h.qa||qsFor(h.cat||'');
  steps(h,[`Aaj ka target (${p.target}) pura hua?`,...qs.map(x=>`${esc(x.q)}<br><small>${x.a?'Plan: '+esc(x.a)+' · ':''}Ye ho gaya?</small>`)],false,()=>{L(h.id)[k]={...L(h.id)[k],q:p.target,skip:false,no:false}});
}
function notDone(h,k){
  const ask=['Kyun nahi hua?','Beech me kya aaya?','Agli baar kya badloge?'];
  steps(h,ask,true,a=>{L(h.id)[k]={q:0,skip:false,no:true,final:true,note:a[0],why:ask.map((q,i)=>({q,a:a[i]}))}});
}
function hist(h){const rows=Object.entries(L(h.id)).sort().reverse().map(([k,r])=>`<p><b>${k}</b> · ${statusLabel[st(h,k)]} · ${r.q||0}${r.note?' · 📝 '+esc(r.note):''}</p>${whyHTML(r)}`).join('');open(`<h3>📜 ${esc(h.name)}</h3><p>${h.start} → ${h.arch||'abhi'}</p>${rows||'<p>Koi log nahi.</p>'}`,()=>{})}
function streak(h){
  let cur=0,best=0,br=0,wk,total=0;
  const miss=n=>{if(n&&(br+=n)>=2)cur=0};
  for(let k=h.start;k<=today();k=add(k,1)){const w=range('week',k)[0];if(w!==wk){wk=w;br=0}const s=st(h,k);if(s==='done')best=Math.max(best,++cur);else if(s==='miss'||(s==='part'&&k<today()))miss(1);miss(short(h,k))}
  if(wk!==range('week',today())[0])br=0;
  if(h.end){let days=0;for(let k=h.start;k<=h.end;k=add(k,1)){days++;const p=plan(h,k);if(!p.per&&p.days.includes(P(k).getDay()))total++}const p=plan(h,h.end);if(p.per)total=Math.ceil(days/(p.per==='week'?7:30)*p.times)}
  return{cur,best,br,total};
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
  return `<article class="card hb-card hb-${s}${x.br>=2?' hb-broken':''}" data-id="${h.id}" style="--hb-card-accent:${tone}">
  <div class="hb-card-top">
    <div class="hb-card-icon">${esc(h.icon||'✦')}</div>
    <div class="hb-card-top-right"><span class="hb-card-idx">${String(index+1).padStart(2,'0')}</span><span class="hb-card-badge">${esc(badge)}</span></div>
  </div>
  <div class="hb-card-title-row"><h3>${esc(h.name)}</h3><span class="hb-card-streak" title="Current / best streak">🔥 ${x.cur}${x.total?'/'+x.total:''}${x.br?' · 💔 '+x.br:''}</span></div>
  ${x.br>=2?'<p class="hb-warn">⚠️ Is hafte 2 streak break. Count 0 se shuru.</p>':''}
  <div class="hb-card-meta">
    <span>◈ ${esc(h.cat||'Study')}</span>
    ${p.per?`<span>${p.times} times / ${p.per==='week'?'week':'month'}</span>`:`<span>${p.days.length===7?'Daily':p.days.map(d=>DN[d]).join(' ')}</span>`}
    <span>Since ${esc(h.start)}</span>
  </div>
  ${h.cue?`<div class="hb-card-cue"><b>TRIGGER / CUE</b><span>🎯 ${esc(h.cue)}</span></div>`:''}
  ${h.min?`<div class="hb-card-min"><small>MINIMUM VERSION</small><span>${esc(h.min)}</span></div>`:''}
  <div class="hb-card-progress-head"><small>TODAY'S TARGET</small><b>${s==='off'?'Rest day':s==='skip'?'Skipped':p.target>1?`${q} / ${p.target}`:q?'Kiya ✅':'Abhi baaki'}</b></div>
  <div class="hb-card-progress"><progress max="${p.target}" value="${q}"></progress><span>${progress}%</span></div>
  <div class="hb-card-foot"><small>7-day completion <b>${pc(w.rate)}</b>${h.time?' · ⏰ '+esc(h.time):''}</small></div>
  ${r?.note?`<div class="hb-card-cue"><b>Note</b><span>📝 ${esc(r.note)}</span></div>`:''}
  <div class="hb-row">${h.arch
    ?`<button data-a="stats">📊 Stats</button><button data-a="hist">📜 History</button><button data-a="restore">Restore</button><button data-a="del">Delete</button>`
    :r?.final?`<button disabled>✅ Saved</button><button data-a="log">Log</button><button data-a="hist">📜 History</button><button data-a="stats">Stats</button><button data-a="edit">Edit</button><button data-a="arch">Archive</button>`:`<button data-a="done" class="hb-main">${s==='done'?'✓ Done · Undo':'✓ Mark done'}</button><button data-a="no">✗ Not done</button><button data-a="log">Log</button><button data-a="hist">📜 History</button><button data-a="stats">Stats</button><button data-a="edit">Edit</button><button data-a="arch">Archive</button>`}
  </div>
  ${insight(h)}
  </article>`;
}
function yearHeat(list,t){return [...Array(12)].map((_,i)=>{const a=year+'-'+String(i+1).padStart(2,'0')+'-01',b=range('month',a)[1];let c='<i></i>'.repeat(P(a).getDay());
for(let k=a;k<=b;k=add(k,1)){const x=score(list,k),cl=k>t?'future':!x.n?'off':x.d?'l'+Math.ceil(x.d/x.n*4):k<t?'miss':'off';c+=`<button class="hb-c ${cl}" data-d="${k}" title="${x.d}/${x.n} done">${+k.slice(8)}</button>`}
return `<div class="hb-m"><b>${P(a).toLocaleDateString('en-IN',{month:'long'})}</b><div>${c}</div></div>`}).join('')}
function view(){
  const t=today(),all=H(),live=all.filter(h=>!h.arch),list=sel==='all'?all:all.filter(h=>h.id===sel);
  const ss=live.map(h=>st(h,t)),S=score(live,t),n=S.n;
  const y=stats(list,year+'-01-01',year+'-12-31');
  const cells=yearHeat(list,t);
  const months=[...Array(12)].map((_,i)=>{const m=year+'-'+String(i+1).padStart(2,'0'),r=avg(list,m+'-01',K(new Date(year,i+1,0,12)));return `<div><small>${pc(r)}</small><b style="height:${Math.max(3,(r||0)*0.7)}px"></b><small>${'JFMAMJJASOND'[i]}</small></div>`}).join('');
  const ranked=live.map(h=>({h,r:stats([h],year+'-01-01',t)})).filter(x=>x.r.n>=4).sort((a,b)=>b.r.rate-a.r.rate);
  const completedToday=S.d;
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
    <div class="hb-year">${cells}</div>
    <small>Gehra purple = zyada done · laal border = missed · dashed = skipped · khaali = rest/future. Date dabao to edit.</small>
    <p style="margin:10px 0 6px">Done <b>${y.done}</b> · partial ${y.part} · missed ${y.miss} · skipped ${y.skip} · completion <b>${pc(avg(list,year+'-01-01',year+'-12-31'))}</b></p>
    <h3 style="margin:14px 0 8px;font-size:14px">Month-wise completion</h3>
    <div class="hb-bars">${months}</div>
    ${ranked.length?`<p style="margin-top:12px">Sabse consistent: <b>${esc(ranked[0].h.name)}</b> (${ranked[0].r.rate}%)${ranked.length>1?` · Dhyan chahiye: <b>${esc(ranked.at(-1).h.name)}</b> (${ranked.at(-1).r.rate}%)`:''}</p>`:''}
  </div>
  ${all.some(h=>h.arch)?`<details class="card"><summary>Archived habits</summary>${all.filter(h=>h.arch).map(card).join('')}</details>`:''}
  <section class="card hb-consistency"><div class="hb-section-head"><h3>📈 Consistency graph · ${year}</h3><small>Last 30 din</small></div>${graph(list,t)}<p>Har din: done ÷ total habits.</p></section>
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
  const p=h?plan(h,today()):{days:[0,1,2,3,4,5,6],target:1},f=(n,l,v,x='',i='')=>`<label>${l}<input name="${n}" value="${esc(v||'')}" ${x}><small>${i}</small></label>`;
  open(`<h3>${h?'Edit habit':'Nayi habit'}</h3>`+
    f('name','Habit ka naam',h?.name,'required','Jo karna hai. e.g. 7 hr sleep, Wake up, 20 Biology Qs')+
    f('icon','Icon',h?.icon||'🌱','','Card pe dikhne wala emoji')+
    `<label>Category<select name="cat">${[...new Set([...cats(),h?.cat||cats()[0]])].map(c=>`<option ${c===h?.cat?'selected':''}>${esc(c)}</option>`).join('')}</select><small>Habit ka group</small></label><div id="hbq"></div><button type="button" data-qadd>＋ Naya question</button>`+
    `<label>Kab karni hai?<select name="per"><option value="">Fixed din (roz ya chune hue din)</option>${['week','month'].map(x=>`<option value="${x}" ${p.per===x?'selected':''}>${x==='week'?'Hafte':'Mahine'} mein kuch baar, din koi bhi</option>`).join('')}</select><small>Sleep / wake up = Fixed din, saaton tick. Gym 3 baar/hafta = Hafte mein.</small></label>`+
    '<fieldset><legend>Kaunse din?</legend>'+DN.map((d,i)=>`<label><input type="checkbox" name="d" value="${i}" ${p.days.includes(i)?'checked':''}>${d}</label>`).join('')+'</fieldset>'+
    f('times','Kitne din? (hafte/mahine mein)',p.times||3,'type="number" min="1" max="31"','e.g. 3 = koi bhi 3 din')+
    f('target','Ek din mein kitna? (Target)',p.target,'type="number" min="1" required','Sirf kiya/nahi kiya (sleep, wake up) → 1. 20 questions → 20.')+
    f('start','Start date',h?.start||today(),'type="date" required'+(h?' disabled':''),'Is din se tracking shuru')+
    f('end','End date (optional)',h?.end,'type="date"','Khaali = hamesha chalegi')+
    f('cue','Trigger',h?.cue,'','Kis kaam ke baad karoge. e.g. Dinner ke baad')+
    f('min','Minimum version',h?.min,'','Kharab din ka chhota version. e.g. 5 Qs')+
    f('time','Time',h?.time,'type="time"','Kab karna pasand hai')+
    `<label><input type="checkbox" name="remind" ${h?.remind?'checked':''}> Is time pe reminder (app khula ho)</label>`+
    f('notes','Kyun? (optional)',h?.notes,'','Tumhari wajah'),
  fd=>{
    const qa=fd.getAll('qq').map((q,i)=>({q:q.trim(),a:fd.getAll('qa')[i]})).filter(x=>x.q);const o={...Object.fromEntries(fd),qa};delete o.qq;const s={days:fd.getAll('d').map(Number),target:Math.max(1,+o.target),per:o.per,times:Math.max(1,+o.times||1)};delete o.d;delete o.target;delete o.per;delete o.times;
    o.qa=qa;o.remind=!!o.remind;if(o.remind&&window.Notification)Notification.requestPermission();
    if(s.per)s.days=[0,1,2,3,4,5,6];
    if(!s.days.length)return toast('Kam se kam ek din chuno');
    if(!h)return H().push({id:'h'+Date.now(),...o,sched:[{from:o.start,...s}]});
    Object.assign(h,o);
    const from=today()>h.start?today():h.start;
    h.sched=h.sched.filter(x=>x.from<from).concat({from,...s});
  });
  const e=dlg.querySelector('[name=per]'),sync=()=>{dlg.querySelector('[name=times]').closest('label').hidden=!e.value;dlg.querySelector('fieldset').hidden=!!e.value};e.onchange=sync;sync();
  const c=dlg.querySelector('[name=cat]'),box=dlg.querySelector('#hbq'),fill=()=>box.innerHTML=(h?.qa&&c.value===h.cat?h.qa:qsFor(c.value)).map(x=>qRow(x,1)).join('');c.onchange=fill;fill();
  dlg.onclick=ev=>{if(ev.target.closest('[data-qadd]'))box.insertAdjacentHTML('beforeend',qRow({q:'',a:''}));const b=ev.target.closest('[data-qe]');if(b){const i=b.previousElementSibling;i.readOnly=false;i.focus()}};
}
function log(h,k){
  const r=L(h.id)[k]||{},p=plan(h,k);
  open(`<h3>${esc(h.name)} · ${k}</h3><label>Kitna kiya (target ${p.target})<input name="q" type="number" min="0" value="${r.q??p.target}"></label><label><input type="checkbox" name="skip" ${r.skip?'checked':''}> Intentionally skipped</label><label>Note<input name="note" value="${esc(r.note||'')}"></label>`,fd=>{
    const q=+fd.get('q'),skip=!!fd.get('skip'),note=fd.get('note');
    if(!q&&!skip&&!note)delete L(h.id)[k];else L(h.id)[k]={...(r.why&&!q&&!skip?{why:r.why,final:true,no:true}:{}),q,skip,note};
  });
}
function day(k,id){
  const list=H().filter(h=>(!id||h.id===id)&&(L(h.id)[k]||(k>=h.start&&!(h.end&&k>h.end)&&!(h.arch&&k>h.arch))));
  const detail=h=>{
    const p=plan(h,k),r=L(h.id)[k]||{},status=st(h,k);
    return `<section class="hb-day-detail"><div class="hb-day-head"><b>${esc(h.icon||'✦')} ${esc(h.name)}</b><span class="hb-card-badge">${esc(statusLabel[status]||status)}</span></div>
    ${[['📂 Category',h.cat||'Study'],['🎯 Target',p.target],['⚡ Frequency',p.per?p.times+' times per '+p.per:p.days.map(d=>DN[d]).join(', ')],['🔗 Cue',h.cue],['🌱 Minimum',h.min],['⏰ Time',h.time],['📈 Progress',(r.q??0)+'/'+p.target],['🗓 Dates',h.start+' → '+(h.end||h.arch||'abhi')],...(h.qa||[]).map(x=>['❓ '+x.q,x.a]),['📝 Note',r.note]].map(([a,b])=>`<div class="hb-kv"><b>${esc(a)}</b><span>${esc(String(b||'Not set'))}</span></div>`).join('')}${whyHTML(r)}
    <button data-l="${h.id}">Edit this date's log</button>${insight(h)}</section>`;
  };
  dlg.innerHTML=`<div style="padding:16px;max-height:82vh;overflow:auto"><h3>Habit details · ${k}</h3>${list.map(detail).join('')||'<p>Is date tak koi habit start nahi hui thi.</p>'}<button data-l="">Close</button></div>`;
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
    const q=score(list,k),s=k>today()||!q.n?'':q.d===q.n?'done':q.d?'part':k===today()?'pending':'miss';
    c+=`<button data-d="${k}" class="${s}${k===today()?' today':''}" aria-label="${k} ${s}">${+k.slice(8)}<br>${mark[s]||'·'}</button>`;
  }
  const [x,y]=range(rv,t),[m,n]=range(rv,add(x,-1)),now=stats(list,x,y),was=stats(list,m,n);
  const each=list.filter(h=>!h.arch).map(h=>({h,r:stats([h],x,y)})).filter(e=>e.r.n).sort((p,q)=>q.r.rate-p.r.rate),low=each.at(-1);
  const key=rv+x;
  const names=f=>list.filter(f).map(h=>esc(h.name)).join(', ')||'–';
  return `<div class="card"><div class="hb-section-head"><h3>📅 Monthly calendar</h3><div class="hb-row" style="margin:0"><button data-a="mprev">‹</button><b>${P(a).toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</b><button data-a="mnext">›</button></div></div><div class="hb-cal">${c}</div><small>✓ done · ◐ partial · ✕ missed · ⏭ skipped · … pending</small></div>
  <div class="card"><h3>Review</h3><div class="hb-row">${['week','month'].map(q=>`<button data-a="${q}" class="${rv===q?'hb-main':''}">This ${q}</button>`).join('')}</div>
  <p>Done ${now.done} · missed ${now.miss} · completion ${pc(avg(list,x,y))} (pichhla ${rv}: ${pc(avg(list,m,n))})</p>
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
    const {n,d}=score(live,t);
    const miss=ss.filter(s=>s==='miss').length;
    const items=live.slice(0,5).map(h=>{
      const s=st(h,t),p=plan(h,t),r=L(h.id)[t],q=r&&!r.skip?r.q:0;
      return `<button type="button" class="hb-dash-item" onclick="habitOpen('${h.id}')"><div class="hb-card-icon">${esc(h.icon||'✦')}</div>
      <div class="grow"><b>${esc(h.name)}</b><small>🔥 ${streak(h).cur} din${h.time?' · ⏰ '+esc(h.time):''}${h.cue?' · 🎯 '+esc(h.cue):''}</small><progress max="${p.target}" value="${q}"></progress></div><span class="hb-card-badge">${EM[s]||''} ${statusLabel[s]||s}</span></button>`;
    }).join('');
    return `<section class="hb-dash-banner" aria-label="Habits" onclick="navigate('habits')"><div class="hb-cubes">${[...'HABITS'].map(c=>`<b>${c}</b>`).join('')}</div></section>
    <div class="hb-dash card">
      <div class="hb-dash-head">
        <h3>Aaj ka habit board</h3>
        <button type="button" class="btn secondary mini" onclick="navigate('habits')">Open Habit Tracker</button>
      </div>
      <div class="hb-dash-stats">
        <div class="hb-dash-stat"><b>${n}</b><small>📚 Scheduled</small></div>
        <div class="hb-dash-stat"><b>${d}</b><small>✅ Done</small></div>
        <div class="hb-dash-stat"><b>${Math.max(0,n-d-miss)}</b><small>⏳ Pending</small></div>
        <div class="hb-dash-stat"><b>${miss}</b><small>❌ Missed</small></div>
      </div>
      <div class="hb-dash-list">${items||'<div class="empty" style="padding:12px;text-align:center">Koi habit nahi. Add habit se shuru karo.</div>'}</div>
      ${live.length>5?`<div class="actions" style="margin-top:10px"><button type="button" class="btn secondary mini" onclick="navigate('habits')">+${live.length-5} more →</button></div>`:''}
    </div>`;
  }catch(e){return ''}
};
window.habitOpen=id=>day(today(),id);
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
    if(a==='hist')return hist(h);
    if(a==='no')return notDone(h,t);
    if(a==='week'||a==='month'){rv=a;return render()}
    if(a==='mprev'||a==='mnext'){const d=P(mon+'-15');d.setMonth(d.getMonth()+(a==='mprev'?-1:1));mon=K(d).slice(0,7);return render()}
    if(a==='done'){if(st(h,t)!=='done')return markDone(h,t);delete L(h.id)[t]}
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
