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
  return `<div style="font-size:10px;margin-top:6px;width:100%"><div style="height:5px;border-radius:5px;background:#8883"><div style="height:5px;border-radius:5px;width:${pct}%;background:var(--acc)"></div></div><b>${pct}% done</b> · ${sum(l,'questions')} Qs · 🎯 ${acc(l)}</div>`;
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
  const text=(prompt('Aaj ka mission',c.name+' — ')||'').trim();if(!text)return;
  db.tasks.push({id:crypto.randomUUID(),date:today(),text,subject:realSub(sub),chapter:c.name,stage:'today',missionType:'Practice',difficulty:'medium',done:false});
  save();toast('Daily Mission me add ho gaya ✅');
};

function timesChart(){
  const days=focusWeekSeries().map(d=>{
    const s=(db.sessions||[]).filter(x=>x.date===d.date&&x.startTs&&x.endTs),base=new Date(d.date+'T00:00').getTime();
    const a=s.length?Math.min(...s.map(x=>x.startTs)):0,b=s.length?Math.max(...s.map(x=>x.endTs)):0;
    return {...d,a,b,am:(a-base)/60000,bm:(b-base)/60000};
  });
  const have=days.filter(d=>d.a),lo=Math.min(...have.map(d=>d.am))-120,hi=Math.max(...have.map(d=>d.bm))+90;
  const max=Math.max(1,...days.map(d=>d.mins)),x=i=>25+i*50,y=m=>175-(m-lo)/(hi-lo)*155;
  const line=(k,t,col,dy)=>`<polyline fill="none" stroke="${col}" stroke-width="2" points="${days.map((d,i)=>d.a?x(i)+','+y(d[k]):'').join(' ')}"/>`+days.map((d,i)=>d.a?`<circle cx="${x(i)}" cy="${y(d[k])}" r="3" fill="${col}"/><text x="${x(i)}" y="${y(d[k])+dy}" fill="currentColor">${clock(d[t])}</text>`:'').join('');
  return `<div class="card" style="margin:12px 0"><div class="section-head" style="margin-top:0"><h3>Start & End time</h3><small><span style="color:#10b981">● START</span> <span style="color:#8b5cf6">● END</span> · BAR = STUDY</small></div>
  <svg viewBox="0 0 350 195" style="width:100%;max-height:340px;font-size:8px;text-anchor:middle">${days.map((d,i)=>{const h=d.mins/max*120;return `<rect x="${x(i)-15}" y="${178-h}" width="30" height="${h}" rx="3" fill="#f59e0b55"/><text x="${x(i)}" y="190" fill="currentColor">${d.label}</text>`}).join('')}${have.length?line('am','a','#10b981',11)+line('bm','b','#8b5cf6',-6):''}</svg></div>`;
}
const week=focusWeekChartHTML;
focusWeekChartHTML=()=>{
  const s=focusWeekSeries(),t=sum(s,'mins'),best=s.reduce((a,b)=>b.mins>a.mins?b:a),diff=s[6].mins-s[5].mins;
  return week()+`<div class="card" style="margin-top:8px;font-size:12px">Total <b>${hm(t)}</b> · Daily avg <b>${hm(t/7)}</b> · Active <b>${s.filter(d=>d.mins).length}/7</b><br>Best <b>${fmt(best.date)} (${hm(best.mins)})</b> · Aaj vs kal <b>${diff<0?'−':'+'}${hm(Math.abs(diff))}</b><div style="display:flex;justify-content:space-between;margin-top:6px">${s.map(d=>`<span style="text-align:center">${d.label}<br><b>${(d.mins/60).toFixed(1)}h</b></span>`).join('')}</div></div>`;
};
const room=focus;
focus=()=>room()+timesChart();
const cal=calendarView;
calendarView=()=>{
  const al=calAlertsHTML();
  let h=cal().replace('class="cal-hero"','class="cal-hero ig-hero"');
  if(al)h=h.replace(al,()=>timesChart())+al;else h+=timesChart();
  return h;
};
const st=document.createElement('style');
st.textContent='.ig-hero{background:linear-gradient(90deg,#061a33dd,#061a3355),url(cal-bg.jpg) center/cover!important}.ig-hero h2,.ig-hero p,.ig-hero .eyebrow{color:#fff!important}';
document.head.appendChild(st);
render();
})();
