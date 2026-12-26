/* IGRIS upgrade 26-Dec-2026: add-on only, stored dates stay YYYY-MM-DD */
(function(){
const M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const fmt=window.igFmt=d=>/^\d{4}-\d\d-\d\d/.test(d||'')?d.slice(8,10)+'-'+M[d.slice(5,7)-1]+'-'+d.slice(0,4):(d||'');
const hm=m=>Math.floor(m/60)+'h '+Math.round(m%60)+'m';
const clock=t=>new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
const realSub=s=>['Physical','Inorganic','Organic'].includes(s)?'Chemistry':s;
const logsOf=(sub,ch,src)=>(db.practiceLogs||[]).filter(p=>p.subject===realSub(sub)&&hqNormChapter(p.chapter)===hqNormChapter(ch)&&(src===undefined||p.source===src));
const sum=(a,k)=>a.reduce((n,p)=>n+(+p[k]||0),0);
const acc=a=>{const c=sum(a,'c'),t=c+sum(a,'w');return t?Math.round(c*100/t)+'%':'—'};

window.igCardStats=(c,sub,ticks,max)=>{
  const td=c.todos||[],total=max+td.length,l=logsOf(sub,c.name);
  const pct=(c.t||{}).done?100:total?Math.round((ticks+td.filter(t=>t.done).length)*100/total):0;
  return `<span class="ig-chips"><span>${sum(l,'questions')} Qs</span><span>🎯 ${acc(l)}</span></span><span class="ig-ring" style="background:conic-gradient(var(--acc) ${pct*3.6}deg,#8884 0)"><b>${pct}%</b></span>`;
};
window.igSourceExtra=(sub,src,ch)=>{
  const l=logsOf(sub,ch,src),last=l.map(p=>p.date).sort().pop();
  return `<div style="font-size:10px">🎯 ${acc(l)} · Last: ${last?fmt(last):'—'} ${src.startsWith('Sheet · ')?'':`<button type="button" class="btn ghost" style="padding:2px 7px;font-size:10px" onclick='igEditSource(${hqArg(sub)},${hqArg(src)},${hqArg(ch)})'>✏️ Edit</button>`}</div>`;
};
window.igEditSource=(sub,src,ch)=>{
  const t=getPracticeTarget(sub,src,ch);
  const name=(prompt('Sheet ka naam',src)||'').trim();if(!name)return;
  const tot=prompt('Total questions (0 = set nahi)',t?t.total:0);if(tot===null)return;
  if(name!==src){
    if(logsOf(sub,ch,name).length&&!confirm('Is naam ki sheet pehle se hai. Dono merge karein?'))return;
    const logs=logsOf(sub,ch,src),ids=logs.map(p=>p.qtId).filter(Boolean);
    logs.forEach(p=>p.source=name);
    (db.qtSessions||[]).forEach(r=>{if(ids.includes(r.id))r.source=name});
    const cs=db.customPracticeSources=db.customPracticeSources||{};
    cs[sub]=cs[sub]||[];if(!cs[sub].includes(name))cs[sub].push(name);
  }
  db.practiceTargets=db.practiceTargets||[];
  const total=Math.max(0,parseInt(tot,10)||0);
  if(t){t.source=name;t.total=total}else db.practiceTargets.push({id:crypto.randomUUID(),subject:sub,source:name,chapter:ch,total});
  save();render();
};
window.igAddMission=id=>{
  const [sub,c]=Object.entries(db.chapters).flatMap(([s,a])=>a.map(c=>[s,c])).find(x=>x[1].id===id)||[];
  if(!c)return;
  const m=document.createElement('div');m.className='hq-modal';m.style.zIndex=10000;
  m.innerHTML=`<div class="hq-modal-card mb-deploy-modal" style="max-width:460px"><div class="hq-eyebrow">MISSION DEPLOY</div><h2 class="hq-glow-title" style="font-size:22px">Deploy a new mission</h2><p class="muted">${esc(sub)} · ${esc(c.name)}</p>
  <form class="ig-form"><input name="text" required maxlength="140" value="${esc(c.name)} — " aria-label="Mission">
  <label>Date<input type="date" name="date" value="${today()}" required></label>
  <label>Difficulty<select name="diff"><option value="easy">Easy</option><option value="medium" selected>Medium</option><option value="hard">Hard</option></select></label>
  <button class="btn">⚔️ Deploy mission</button><button type="button" class="btn ghost">Cancel</button></form></div>`;
  const close=()=>m.remove(),f=m.querySelector('form');
  m.onclick=e=>{if(e.target===m)close()};
  f.querySelector('[type=button]').onclick=close;
  f.onsubmit=e=>{e.preventDefault();const text=f.elements.text.value.trim();if(!text)return;
    db.tasks.push({id:crypto.randomUUID(),date:f.elements.date.value,text,subject:realSub(sub),chapter:c.name,stage:'today',missionType:'Practice',difficulty:f.elements.diff.value,done:false});
    save();close();render();toast('Mission deploy ho gaya ✅')};
  document.body.appendChild(m);f.elements.text.focus();
};

function timesChart(){
  const days=focusWeekSeries().map(d=>{
    const s=(db.sessions||[]).filter(x=>x.date===d.date&&x.startTs&&x.endTs),base=new Date(d.date+'T00:00').getTime();
    const a=s.length?Math.min(...s.map(x=>x.startTs)):0,b=s.length?Math.max(...s.map(x=>x.endTs)):0;
    return {...d,a,b,am:(a-base)/60000,bm:(b-base)/60000};
  });
  const have=days.filter(d=>d.a);
  const lo=have.length?Math.floor(Math.min(...have.map(d=>d.am))/180)*180-180:360,hi=have.length?Math.ceil(Math.max(...have.map(d=>d.bm))/180)*180+60:1440;
  const max=Math.max(1,...days.map(d=>d.mins)),x=i=>56+i*46,y=m=>180-(m-lo)/(hi-lo)*165;
  let grid='';for(let m=lo;m<=hi;m+=180){const h=((m/60)%24+24)%24;grid+=`<line x1="32" x2="356" y1="${y(m)}" y2="${y(m)}" stroke="#8884" stroke-dasharray="3 3"/><text x="16" y="${y(m)+3}" fill="currentColor">${h%12||12} ${h<12?'AM':'PM'}</text>`}
  grid+=days.map((d,i)=>`<line x1="${x(i)}" x2="${x(i)}" y1="15" y2="180" stroke="#8882"/>`).join('')+'<path d="M32 10V180H356" fill="none" stroke="currentColor" opacity=".5"/>';
  const bars=days.map((d,i)=>{const h=d.mins/max*110;return `<rect x="${x(i)-13}" y="${180-h}" width="26" height="${h}" rx="4" fill="#f59e0b44" stroke="#f59e0b"/>${d.mins?`<text x="${x(i)}" y="${177-h}" fill="#d97706">${(d.mins/60).toFixed(1)}h</text>`:''}<text x="${x(i)}" y="192" fill="currentColor" font-weight="bold">${d.label}</text><text x="${x(i)}" y="201" fill="currentColor" opacity=".6">${d.date.slice(8)}</text>`}).join('');
  const line=(k,t,col,dy)=>`<polyline fill="none" stroke="${col}" stroke-width="2.5" style="filter:drop-shadow(0 0 3px ${col})" points="${days.map((d,i)=>d.a?x(i)+','+y(d[k]):'').join(' ')}"/>`+days.map((d,i)=>d.a?`<circle cx="${x(i)}" cy="${y(d[k])}" r="3.5" fill="#fff" stroke="${col}" stroke-width="2"/><text x="${x(i)}" y="${y(d[k])+dy}" fill="currentColor">${clock(d[t])}</text>`:'').join('');
  return `<div class="card ig-times" style="margin:12px 0"><div class="section-head" style="margin-top:0"><h3>Start & End time</h3><small><span style="color:#10b981">● START</span> <span style="color:#8b5cf6">● END</span> · BAR = STUDY</small></div>
  <svg viewBox="0 0 360 205" style="width:100%;font-size:7px;text-anchor:middle">${grid}${bars}${have.length?line('am','a','#10b981',12)+line('bm','b','#8b5cf6',-7):''}</svg></div>`;
}
const banner=(img,title,sub)=>`<div class="ig-banner" style="background-image:linear-gradient(135deg,#000a,#0000 50%),url(bg-${img}.jpg)"><h2>${title}</h2><p>${sub}</p></div>`;
const week=focusWeekChartHTML;
focusWeekChartHTML=()=>{
  const s=focusWeekSeries(),t=sum(s,'mins'),best=s.reduce((a,b)=>b.mins>a.mins?b:a),diff=s[6].mins-s[5].mins;
  const tile=(k,v)=>`<div><small>${k}</small><b>${v}</b></div>`;
  return week()+`<div class="ig-premium"><div class="ig-tiles">${tile('TOTAL · 7 DAYS',hm(t))}${tile('DAILY AVG',hm(t/7))}${tile('BEST · '+fmt(best.date),hm(best.mins))}${tile('AAJ VS KAL',(diff<0?'−':'+')+hm(Math.abs(diff)))}</div><div class="ig-days">${s.map(d=>`<span>${d.label}<br><b>${(d.mins/60).toFixed(1)}h</b></span>`).join('')}</div></div>`;
};
const room=focus;
focus=()=>{const h=room(),w=focusWeekChartHTML();return banner('focus','Focus Time','Aaj: '+hm(focusWeekSeries()[6].mins))+h.replace(w,()=>'')+w+timesChart()};
const cal=calendarView;
calendarView=()=>{const al=calAlertsHTML(),h=cal().replace('class="cal-hero"','class="cal-hero ig-hero"');return al?h.replace(al,()=>'')+al:h};
const pl=practiceLogView;
practiceLogView=()=>banner('practice','Practice Log','Har question count hota hai')+pl();
function place(){
  const view=document.getElementById('view');if(!view)return;
  const ins=view.querySelector('.cal-insights');
  if(ins&&!ins.parentNode.classList.contains('ig-two')){const w=document.createElement('div');w.className='ig-two';ins.before(w);w.appendChild(ins);w.insertAdjacentHTML('beforeend',timesChart())}
  const row=document.getElementById('customMinInput')?.closest('.custom-time-row');
  const br=[...view.querySelectorAll('h3')].find(h=>h.textContent.includes('☕ Break'))?.closest('.card');
  if(row&&br&&row.nextElementSibling!==br)row.after(br);
}
new MutationObserver(place).observe(document.getElementById('view'),{childList:true,subtree:true});
const st=document.createElement('style');
st.textContent=`
.ig-banner{min-height:210px;border-radius:18px;background-size:cover;background-position:center;display:flex;flex-direction:column;justify-content:flex-start;padding:14px 18px;margin-bottom:14px;box-shadow:0 8px 24px #0004}
.ig-banner h2,.ig-banner p{color:#fff;margin:0;text-shadow:0 2px 8px #000}
.hq-hero{background:linear-gradient(180deg,#000b,#0000 60%),url(bg-subject.jpg) center 65%/cover!important;min-height:270px;align-items:flex-start!important}
.hq-hero .hq-circles{background:#fffaf0ee;border-radius:16px;padding:8px}
.hq-hero h1,.hq-hero h2,.hq-hero p,.hq-hero .hq-eyebrow{color:#fff!important;-webkit-text-fill-color:#fff}
.hq-hero [class*=ring]{background-color:#fffd;border-radius:14px}
.hq-card{position:relative;padding-bottom:56px!important}
.hq-card-meta{display:flex;flex-wrap:wrap;gap:4px}
.hq-card-meta>span:not(.ig-chips),.ig-chips>span{background:#1c1917;color:#e8c98f;border-radius:7px;padding:3px 7px;font-size:10px;box-shadow:0 0 8px #e8c98f66}
.ig-chips{display:contents}
.ig-ring{position:absolute;right:9px;bottom:9px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;box-shadow:0 0 10px #e8c98f88}
.ig-ring b{width:32px;height:32px;border-radius:50%;background:#1c1917;color:#e8c98f;display:grid;place-items:center;font-size:9px}
.ig-form{display:grid;gap:10px}
.ig-premium{margin:10px 0;padding:14px;border-radius:18px;background:linear-gradient(135deg,#171410,#2b2316);color:#f5e6c4;border:1px solid #d4a84b88;box-shadow:0 0 18px #d4a84b44}
.ig-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
.ig-tiles>div{padding:10px;border-radius:12px;background:#ffffff0d;border:1px solid #d4a84b44}
.ig-tiles small{display:block;font-size:9px;opacity:.7}.ig-tiles b{font-size:18px}
.ig-days{display:flex;justify-content:space-between;text-align:center;font-size:11px;margin-top:10px}
.ig-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;grid-column:1/-1;align-items:start}
.ig-two>*{margin:0!important;min-width:0}
.ig-hero{background:linear-gradient(90deg,#061a33dd,#061a3355),url(cal-bg.jpg) center/cover!important}.ig-hero h2,.ig-hero p,.ig-hero .eyebrow{color:#fff!important}`;
document.head.appendChild(st);
render();
})();
