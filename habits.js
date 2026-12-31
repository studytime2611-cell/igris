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
  return `<p>${esc(m)}</p><details><summary>Ye insight kyun?</summary><small>${why}</small></details>`;
}
function card(h){
  const t=today(),s=st(h,t),p=plan(h,t),r=L(h.id)[t],w=stats([h],add(t,-6),t),x=streak(h);
  return `<article class="card hb-card hb-${s}"><h3>${esc(h.icon||'✦')} ${esc(h.name)}</h3>
  <small>${esc(h.cat||'Study')} · since ${h.start}${p.per?` · ${p.times}×/${p.per}`:''}${h.cue?'<br>Cue: '+esc(h.cue):''}${h.min?'<br>Minimum: '+esc(h.min):''}</small>
  <progress max="${p.target}" value="${r&&!r.skip?r.q:0}"></progress>
  <small>${s==='off'?'Aaj rest':s==='skip'?'Skipped':`${r?r.q:0}/${p.target}`} · 7 din ${pc(w.rate)} · streak ${x.cur} (best ${x.best})</small>
  <div class="hb-row">${h.arch?`<button data-a="restore">Restore</button><button data-a="del">Delete</button>`:`<button data-a="done" class="hb-main">${s==='done'?'Undo':'Done'}</button><button data-a="log">Log</button><button data-a="stats">Stats</button><button data-a="edit">Edit</button><button data-a="arch">Archive</button>`}</div>
  ${h.arch?'':insight(h)}</article>`.replace('<article ',`<article data-id="${h.id}" `);
}
function view(){
  const t=today(),all=H(),live=all.filter(h=>!h.arch),list=sel==='all'?all:all.filter(h=>h.id===sel);
  const ss=live.map(h=>st(h,t)),n=ss.filter(s=>['done','part','pending'].includes(s)).length,d=ss.filter(s=>s==='done').length;
  const y=stats(list,year+'-01-01',year+'-12-31');
  let cells='<i></i>'.repeat(P(year+'-01-01').getDay());
  for(let k=year+'-01-01';k.startsWith(String(year));k=add(k,1)){
    const a=list.map(h=>st(h,k)),done=a.filter(s=>s==='done').length,tot=a.filter(s=>['done','part','miss','pending'].includes(s)).length;
    const c=k>t?'future':done?'l'+Math.ceil(done/tot*4):a.includes('part')?'l1':a.includes('miss')?'miss':a.includes('skip')?'skip':'off';
    cells+=`<button class="hb-c ${c}" data-d="${k}" title="${k}: ${done}/${tot} done" aria-label="${k}: ${done} of ${tot} done"></button>`;
  }
  const months=[...Array(12)].map((_,i)=>{const m=year+'-'+String(i+1).padStart(2,'0'),r=stats(list,m+'-01',K(new Date(year,i+1,0,12))).rate;return `<div><small>${pc(r)}</small><b style="height:${r||0}px"></b><small>${'JFMAMJJASOND'[i]}</small></div>`}).join('');
  const ranked=live.map(h=>({h,r:stats([h],year+'-01-01',t)})).filter(x=>x.r.n>=4).sort((a,b)=>b.r.rate-a.r.rate);
  return `<div class="hb">
  <div class="card hb-today"><div><h2>Aaj, ${P(t).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short'})}</h2><small>${n} scheduled · ${d} done · ${n-d} pending · ${ss.filter(s=>s==='skip').length} skipped</small><progress max="${n||1}" value="${d}"></progress></div><strong>${n?Math.round(d/n*100)+'%':'–'}</strong><button data-a="new" class="hb-main">Add habit</button><button data-a="cats">Categories</button></div>
  <div class="hb-grid">${live.map(card).join('')||'<div class="card">Koi habit nahi hai. "Add habit" se ek chhoti habit shuru karo.</div>'}</div>
  <div class="card"><h3>Saal ka record</h3><div class="hb-row"><button data-a="prev">‹ ${year-1}</button><b>${year}</b><button data-a="next">${year+1} ›</button><button data-a="now">Today</button><select aria-label="Habit filter"><option value="all">All habits</option>${all.map(h=>`<option value="${h.id}" ${sel===h.id?'selected':''}>${esc(h.name)}</option>`).join('')}</select></div>
  <div class="hb-scroll"><div class="hb-heat">${cells}</div></div><small>Gehra purple = zyada done · laal border = missed · dashed = skipped · khaali = rest/future. Date dabao to edit.</small>
  <p>Done ${y.done} · partial ${y.part} · missed ${y.miss} · skipped ${y.skip} · completion ${pc(y.rate)}</p>
  <h3>Month-wise completion</h3><div class="hb-bars">${months}</div>
  ${ranked.length?`<p>Sabse consistent: ${esc(ranked[0].h.name)} (${ranked[0].r.rate}%)${ranked.length>1?` · Dhyan chahiye: ${esc(ranked.at(-1).h.name)} (${ranked.at(-1).r.rate}%)`:''}</p>`:''}</div>
  ${extra(list)}
  ${all.some(h=>h.arch)?`<details class="card"><summary>Archived habits</summary>${all.filter(h=>h.arch).map(card).join('')}</details>`:''}
  <details class="card" ${all.length?'':'open'}><summary>How habits work</summary>
  <p>Habit matlab cue milte hi kaam ka lagbhag apne aap shuru hona. Ek behaviour chuno, chhota target rakho, fixed cue se jodo ("Physics lecture ke baad 20 questions"), same context mein repeat karo, aur har hafte review karo.</p>
  <p>Miss ho raha hai? Cue unclear, target bada, routine clash, ya bahut saari habits. Target, cue ya time badlo; zarurat ho to archive karo.</p>
  <p>Ek din miss hone se seekha hua mit nahi jaata. Streak sirf lagataar record hai; habit strength automaticity hai, jo streak se nahi napi jaati.</p>
  <p><a href="https://doi.org/10.1002/ejsp.674" target="_blank">Lally 2010</a>: automaticity ka time logon mein 18–254 din tak alag tha. <a href="https://doi.org/10.1016/S0065-2601(06)38002-1" target="_blank">Gollwitzer & Sheeran 2006</a>: if-then plans madad karte hain. <a href="https://doi.org/10.1037/bul0000025" target="_blank">Harkin 2016</a>: progress monitor karna goal mein madad karta hai.</p></details></div>`;
}
const dlg=document.createElement('dialog');dlg.className='hb-dlg';document.body.appendChild(dlg);
const open=(html,ok)=>{dlg.innerHTML=`<form method="dialog">${html}<div class="hb-row"><button value="ok" class="hb-main">Save</button><button value="no" formnovalidate>Close</button></div></form>`;dlg.returnValue='';dlg.onclose=()=>{if(dlg.returnValue==='ok'){ok(new FormData(dlg.firstChild));save();render()}};dlg.showModal()};
function form(h){
  const p=h?plan(h,today()):{days:[0,1,2,3,4,5,6],target:1},f=(n,l,v,x='')=>`<label>${l}<input name="${n}" value="${esc(v||'')}" ${x}></label>`;
  open(f('name','Habit name',h?.name,'required')+f('icon','Icon (emoji)',h?.icon)+`<label>Category<select name="cat">${[...new Set([...cats(),h?.cat||cats()[0]])].map(c=>`<option ${c===h?.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></label><label>Frequency<select name="per"><option value="">Selected days</option>${['week','month'].map(x=>`<option value="${x}" ${p.per===x?'selected':''}>X times per ${x}</option>`).join('')}</select></label>`+f('times','X (week/month wale ke liye)',p.times||3,'type="number" min="1" max="31"')+`<label><input type="checkbox" name="remind" ${h?.remind?'checked':''}>Reminder at preferred time (app khula ho tab)</label>`+f('cue','Cue / trigger',h?.cue)+f('min','Minimum version',h?.min)+f('target','Daily target (number)',p.target,'type="number" min="1" required')+f('start','Start date',h?.start||today(),'type="date" required'+(h?' disabled':''))+f('end','End date (optional)',h?.end,'type="date"')+f('time','Preferred time',h?.time,'type="time"')+f('notes','Purpose / notes',h?.notes)+'<fieldset><legend>Days</legend>'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=>`<label><input type="checkbox" name="d" value="${i}" ${p.days.includes(i)?'checked':''}>${d}</label>`).join('')+'</fieldset>',fd=>{
    const o=Object.fromEntries(fd),s={days:fd.getAll('d').map(Number),target:Math.max(1,+o.target),per:o.per,times:Math.max(1,+o.times||1)};delete o.d;delete o.target;delete o.per;delete o.times;
    o.remind=!!o.remind;if(o.remind&&window.Notification)Notification.requestPermission();
    if(s.per)s.days=[0,1,2,3,4,5,6];
    if(!s.days.length)return toast('Kam se kam ek din chuno');
    if(!h)return H().push({id:'h'+Date.now(),...o,sched:[{from:o.start,...s}]});
    Object.assign(h,o);
    /* naya schedule aaj se; purana history same */
    const from=today()>h.start?today():h.start;
    h.sched=h.sched.filter(x=>x.from<from).concat({from,...s});
  });
}
function log(h,k){
  const r=L(h.id)[k]||{},p=plan(h,k);
  open(`<h3>${esc(h.name)} · ${k}</h3><label>Kitna kiya (target ${p.target})<input name="q" type="number" min="0" value="${r.q??p.target}"></label><label><input type="checkbox" name="skip" ${r.skip?'checked':''}>Intentionally skipped</label><label>Note<input name="note" value="${esc(r.note||'')}"></label>`,fd=>{
    const q=+fd.get('q'),skip=!!fd.get('skip'),note=fd.get('note');
    if(!q&&!skip&&!note)delete L(h.id)[k];else L(h.id)[k]={q,skip,note};
  });
}
function day(k){
  const list=H().filter(h=>st(h,k)!=='off'||(plan(h,k).per&&active(h,k)));
  dlg.innerHTML=`<h3>${k}</h3>${list.map(h=>`<button data-l="${h.id}">${esc(h.name)}: ${st(h,k)}${L(h.id)[k]?.note?' · '+esc(L(h.id)[k].note):''}</button>`).join('')||'<p>Is din kuch scheduled nahi.</p>'}<button data-l="">Close</button>`;
  dlg.onclose=null;dlg.onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;dlg.close();dlg.onclick=null;const h=H().find(x=>x.id===b.dataset.l);if(h)log(h,k)};dlg.showModal();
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
  const each=list.filter(h=>!h.arch).map(h=>({h,r:stats([h],x,y)})).filter(e=>e.r.n).sort((p,q)=>q.r.rate-p.r.rate),low=each.at(-1),key=rv+x;
  const names=f=>list.filter(f).map(h=>esc(h.name)).join(', ')||'–';
  return `<div class="card"><h3>Monthly calendar</h3><div class="hb-row"><button data-a="mprev">‹</button><b>${P(a).toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</b><button data-a="mnext">›</button></div><div class="hb-cal">${c}</div><small>✓ done · ◐ partial · ✕ missed · ⏭ skipped · … pending</small></div>
  <div class="card"><h3>Review</h3><div class="hb-row">${['week','month'].map(q=>`<button data-a="${q}" class="${rv===q?'hb-main':''}">This ${q}</button>`).join('')}</div>
  <p>Done ${now.done} · missed ${now.miss} · completion ${pc(now.rate)} (pichhla ${rv}: ${pc(was.rate)})</p>
  ${each.length?`<p>Sabse consistent: ${esc(each[0].h.name)}<br>${low.r.rate<60?`Adjust karo: ${esc(low.h.name)}. Agla step: minimum version se shuru karo ya cue badlo.`:'Agla step: jo chal raha hai wahi rakho.'}</p>`:'<p>Abhi review ke liye data nahi hai.</p>'}
  <small>Nayi habits: ${names(h=>h.start>=x&&h.start<=y)}<br>Archived: ${names(h=>h.arch>=x&&h.arch<=y)}</small>
  <textarea name="${key}" rows="3" placeholder="Apna reflection (optional)">${esc(db.habitReviews?.[key]||'')}</textarea></div>`;
}
function report(h){
  const t=today(),all=stats([h],h.start,t),x=streak(h),w=range('week',t)[0];
  const weeks=[...Array(8)].map((_,i)=>{const a=add(w,(i-7)*7),v=stats([h],a,add(a,6)).rate;return `<div><small>${pc(v)}</small><b style="height:${(v||0)/2}px"></b><small>${a.slice(8)}/${a.slice(5,7)}</small></div>`}).join('');
  const q=Object.entries(L(h.id)).filter(([k,v])=>k>=add(t,-29)&&!v.skip),avg=q.length?Math.round(q.reduce((s,[k,v])=>s+Math.min(1,v.q/plan(h,k).target),0)/q.length*100):null;
  const badge=[100,30,7].find(n=>all.done>=n);
  const ask=['Ye main apne aap karta hoon','Yaad karne ki koshish nahi karni padti','Bina soche kar leta hoon','Realise hone se pehle shuru kar deta hoon'];
  open(`<h3>${esc(h.name)}</h3><p>7 din ${pc(stats([h],add(t,-6),t).rate)} · 30 din ${pc(stats([h],add(t,-29),t).rate)} · saal ${pc(stats([h],t.slice(0,4)+'-01-01',t).rate)}<br>Done ${all.done} · missed ${all.miss} · skipped ${all.skip} · streak ${x.cur} (best ${x.best})<br>Target progress (logged days, 30d): ${pc(avg)}${badge?`<br>🏅 ${badge}+ completions`:''}</p>
  <small>Weekly trend</small><div class="hb-bars">${weeks}</div>
  <h4>Automaticity (self-reported, optional)</h4><small>1 = bilkul nahi, 7 = bilkul haan. Ye andaaza hai, proof nahi. <a href="https://doi.org/10.1186/1479-5868-9-102" target="_blank">SRBAI</a></small>
  ${ask.map(l=>`<label>${l}<select name="s"><option value="">–</option>${[1,2,3,4,5,6,7].map(n=>`<option>${n}</option>`).join('')}</select></label>`).join('')}
  <small>History: ${(h.auto||[]).map(e=>e.d+': '+e.v).join(' · ')||'abhi nahi'}</small>`,fd=>{
    const v=fd.getAll('s').map(Number);if(v.every(Boolean))h.auto=[...(h.auto||[]).filter(e=>e.d!==t),{d:t,v:(v.reduce((a,b)=>a+b)/4).toFixed(1)}];
  });
}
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
    if(a==='restore'){ /* archive wale din skip nahi ginte */ for(let k=h.arch;k<t;k=add(k,1))if(!L(h.id)[k]&&plan(h,k).days.includes(P(k).getDay()))L(h.id)[k]={q:0,skip:true};delete h.arch}
    if(a==='del'){if(b.textContent==='Delete'){b.textContent='Pakka delete?';return}db.habits=H().filter(x=>x!==h);delete db.habitLog?.[h.id]}
    if(a==='prev')year--;if(a==='next')year++;if(a==='now')year=P(t).getFullYear();
    if(!['prev','next','now'].includes(a))save();
    render();
  };
  v.querySelector('textarea').onchange=e=>{(db.habitReviews||(db.habitReviews={}))[e.target.name]=e.target.value;save()};
  v.querySelector('select').onchange=e=>{sel=e.target.value;render()};
};
})();
