/* IGRIS online Squad Leaderboard (Supabase). Never writes to the app's own data. */
(function(){
'use strict';
const SB_URL='https://jeyakduxgbxlimzkrstt.supabase.co';
const SB_KEY='sb_publishable_UZEmhFJWavN8Ohp9J_EQrg_KGkxDDxN';
const LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
const LINK='igris-online-link-v1';
let sb,starting,user=null,me=null,rows=null,rank=0,busy=false,mode='login',msg='',held=false,since=null,lastXp=null,lastAt=0;
const form={name:'',email:'',pass:''};
const xp=()=>Math.max(0,Math.floor(Number(db&&db.xp)||0));
const e=s=>esc(String(s==null?'':s));
const fmt=n=>Number(n||0).toLocaleString('en-IN');
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(_){return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};

function paint(){const el=document.getElementById('igBoard');if(el)el.innerHTML=inner()}
function start(){
  if(sb)return Promise.resolve();
  if(starting)return starting;
  starting=new Promise((ok,no)=>{const s=document.createElement('script');s.src=LIB;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)})
  .then(()=>{
    sb=window.supabase.createClient(SB_URL,SB_KEY);
    sb.auth.onAuthStateChange((event,session)=>{setTimeout(async()=>{
      if(event==='PASSWORD_RECOVERY'){
        const p=prompt('New password (6+ characters):');
        if(p){const r=await sb.auth.updateUser({password:p});alert(r.error?r.error.message:'Password changed.')}
      }
      const u=session&&session.user||null,changed=(u&&u.id)!==(user&&user.id);
      user=u;if(changed){me=rows=since=null;held=false;sync()}paint();
    },0)});
  }).catch(()=>{starting=null;msg='Could not reach the online service. Check internet, then tap Retry.';paint()});
  return starting;
}

async function sync(){
  if(!user||busy||!navigator.onLine)return;
  busy=true;const uid=user.id,local=xp();lastXp=local;lastAt=Date.now();paint();
  const table=()=>sb.from('igris_profiles');
  try{
    let r=await table().select('display_name,xp').eq('id',uid).maybeSingle();
    if(r.error)throw r.error;
    if(!r.data)throw new Error('No profile row for this account. See the setup notes.');
    let p=r.data;
    const links=read(LINK,{}),seen=links[uid],patch={};
    const wanted=(user.user_metadata||{}).display_name;
    if(wanted&&wanted!==p.display_name)patch.display_name=wanted;
    const other=!!links.owner&&links.owner!==uid;
    const push=!other&&(seen===undefined?local>=Number(p.xp):local!==seen);
    held=other?'other':seen===undefined&&!push?'higher':false;
    if(push&&local!==Number(p.xp))patch.xp=local;
    if(Object.keys(patch).length){
      r=await table().update(patch).eq('id',uid).select('display_name,xp').single();
      if(r.error)throw r.error;p=r.data;
    }
    if(push)links[uid]=local;
    if(!other&&(push||seen!==undefined)){links.owner=uid;write(LINK,links)}
    const board=await sb.rpc('igris_focus_board');
    if(board.error)throw board.error;
    const run=await sb.rpc('igris_focus',{action:'status'});
    if(run.error)throw run.error;
    if(user&&user.id===uid){me=p;rows=board.data;since=run.data;const mine=rows.find(r=>r.is_me);rank=mine?mine.place:0;msg=''}
  }catch(x){msg='Sync failed: '+(x.message||'unknown error')}
  busy=false;
  if(user&&user.id!==uid)return sync();
  paint();
}

window.igrisBoard={
  input(k,v){form[k]=v},
  mode(){mode=mode==='login'?'signup':'login';msg='';paint()},
  async submit(){
    if(busy)return;
    const email=form.email.trim(),password=form.pass,name=form.name.trim().slice(0,32);
    if(!navigator.onLine){msg='You are offline.';return paint()}
    if(!email||password.length<6||(mode==='signup'&&!name)){msg='Fill every field. Password needs at least 6 characters.';return paint()}
    await start();if(!sb)return;
    busy=true;msg='Please wait…';paint();
    let r;
    try{r=mode==='signup'
      ?await sb.auth.signUp({email,password,options:{data:{display_name:name},emailRedirectTo:location.origin+location.pathname}})
      :await sb.auth.signInWithPassword({email,password})}catch(x){r={error:x}}
    busy=false;
    if(r.error)msg=r.error.message;
    else{form.pass='';msg='';if(!r.data.session){mode='login';msg='Check your email to confirm, then log in. Already registered? Just log in.'}else{user=r.data.session.user;sync()}}
    paint();
  },
  async forgot(){
    const email=form.email.trim();
    if(!email||!navigator.onLine){msg='Type your email first, and check you are online.';return paint()}
    await start();if(!sb)return;
    const r=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
    msg=r.error?r.error.message:'If that account exists, a reset link is on its way. Open it in this browser.';paint();
  },
  async focus(action){
    if(!navigator.onLine){msg='You are offline. Try again when connected.';return paint()}
    const r=await sb.rpc('igris_focus',{action});
    if(r.error){msg=r.error.message;return paint()}
    since=r.data;paint();sync();
  },
  async rename(){
    const name=(prompt('Display name:',me&&me.display_name||'')||'').trim().slice(0,32);
    if(!name||!navigator.onLine)return;
    const r=await sb.auth.updateUser({data:{display_name:name}});
    if(r.error){msg=r.error.message;return paint()}
    user=r.data.user;sync();
  },
  useLocal(){
    if(!confirm('Replace your online XP with the '+fmt(xp())+' XP on this device?'))return;
    const links=read(LINK,{});links[user.id]=-1;links.owner=user.id;write(LINK,links);sync();
  },
  async logout(){await sb.auth.signOut({scope:'local'});user=me=rows=since=null;msg='';paint()},
  async refresh(){await start();sync();paint()}
};

function authForm(){
  const up=mode==='signup';
  const field=(k,type,label,auto)=>`<label>${label}<input type="${type}" autocomplete="${auto}" value="${e(form[k])}" oninput="igrisBoard.input('${k}',this.value)"></label>`;
  return `<div class="card igris-board-card igris-board-form"><h3>${up?'Create your account':'Log in to join the squad'}</h3>
  ${up?field('name','text','Display name (everyone sees this)','nickname'):''}${field('email','email','Email','email')}${field('pass','password','Password',up?'new-password':'current-password')}
  <div class="igris-board-actions"><button class="btn" onclick="igrisBoard.submit()">${up?'Sign up':'Log in'}</button><button class="btn secondary" onclick="igrisBoard.mode()">${up?'I have an account':'Create account'}</button>${up?'':'<button class="btn secondary" onclick="igrisBoard.forgot()">Forgot password</button>'}</div></div>`;
}
function ranking(){
  const list=(rows||[]).map(r=>`<div class="igris-board-row ${r.is_me?'is-self':''}"><div class="igris-board-place">${['👑','🥈','🥉'][r.place-1]||'#'+r.place}</div><div class="igris-board-person"><b>${e(r.name||'Aspirant')}</b>${r.is_me?'<small>You</small>':''}</div><div class="igris-board-score"><strong>${Math.floor(r.minutes/60)}h ${r.minutes%60}m</strong></div></div>`).join('');
  return `<div class="card igris-board-card"><h3>Squad focus</h3><p class="muted">${since?'Running since '+e(new Date(since).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}))+'. Stop within 2 hours; extra time is not counted.':'Start before you study. Stop when you finish.'}</p>
  <button class="btn" onclick="igrisBoard.focus('${since?'stop':'start'}')">${since?'Stop and save':'Start focus'}</button></div>
  <div class="card igris-board-card"><div class="igris-board-head"><div><h3>🏆 Focus rankings</h3><small>Last 7 days</small></div><button class="btn secondary" onclick="igrisBoard.refresh()">${busy?'Loading…':'Refresh'}</button></div>
  ${list||`<p class="muted">${busy?'Loading rankings…':'Rankings not loaded yet.'}</p>`}
  <div class="igris-board-actions"><button class="btn secondary" onclick="igrisBoard.rename()">Change name</button><button class="btn secondary" onclick="igrisBoard.logout()">Log out</button></div></div>`;
}
function inner(){
  const old=read('igris-squad-board-v1',[]);
  return `<div class="igris-board-hero card"><h2>Squad Leaderboard</h2><p>Apna XP aur squad ka XP, live ek jagah.</p>
  <div class="igris-board-hero-stats"><div><small>Your XP</small><b>${fmt(xp())}</b></div><div><small>Your position</small><b>${user&&me?'#'+rank:'—'}</b></div></div></div>
  ${navigator.onLine?'':'<div class="igris-board-note">📴 Offline. Your XP is safe on this device and will sync when you reconnect.</div>'}
  ${msg?`<div class="igris-board-note" role="status">${e(msg)} <button class="btn secondary" onclick="igrisBoard.refresh()">Retry</button></div>`:''}
  ${user?ranking():authForm()}
  ${Array.isArray(old)&&old.length?`<details class="igris-board-note"><summary>Your old manual entries</summary>${old.map(f=>`<p>${e(f.name)}: ${fmt(f.xp)} XP</p>`).join('')}</details>`:''}`;
}
window.igrisLeaderboardView=function(){
  title('Squad Leaderboard');
  start().then(()=>{if(user&&Date.now()-lastAt>15000)sync()});
  return `<div class="igris-board-wrap" id="igBoard">${inner()}</div>`;
};
// Watch XP without changing app.js logic
setInterval(()=>{if(user&&(xp()!==lastXp||(document.getElementById('igBoard')&&Date.now()-lastAt>60000)))sync()},5000);
addEventListener('online',()=>{start().then(()=>{sync();paint()})});
addEventListener('offline',paint);
try{if(location.hash.includes('access_token')||localStorage.getItem('sb-jeyakduxgbxlimzkrstt-auth-token'))addEventListener('load',start)}catch(_){}
})();
