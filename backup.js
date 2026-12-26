/* IGRIS full backup + safe restore. Loads after app.js; old backups still import. */
(function(){
const SKIP=/^igris-(neet-v1|boot-v|upd-tried|last-version)|corrupt/;
const toURL=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no(r.error);r.readAsDataURL(b)});
const req=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const files=async()=>req((await openFilesDB()).transaction(STORE_NAME).objectStore(STORE_NAME).getAll());

async function exportFull(withFiles){
  try{
    save();
    const data={...db,settings:{...db.settings}};
    delete data.settings.geminiKey; // API key never goes in a shared file
    const ls={};
    Object.keys(localStorage).forEach(k=>{if(/^igris/.test(k)&&!SKIP.test(k))ls[k]=localStorage.getItem(k)});
    let list=[];
    try{list=await files()}catch(_){toast('PDFs read nahi hue, baaki data ka backup ban raha hai')}
    if(withFiles===undefined)withFiles=!!list.length&&confirm(list.length+' files (PDF/screenshots, '+Math.ceil(list.reduce((s,f)=>s+(f.blob?.size||0),0)/1048576)+' MB) bhi backup me daalein?');
    // built in parts so big files don't become one giant string
    const parts=[JSON.stringify({...data,_igrisExtra:{v:1,ls}}).slice(0,-2),',"files":['];
    if(withFiles)for(let i=0;i<list.length;i++){const {blob,...meta}=list[i];parts.push((i?',':'')+JSON.stringify({...meta,data:await toURL(blob)}))}
    parts.push(']}}');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob(parts,{type:'application/json'}));
    a.download='igris-backup-'+today()+(withFiles?'-full':'')+'.json';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    localStorage.setItem('igris-last-backup',String(Date.now()));
    igrisDismissBar('backup');
    toast('Backup downloaded ✅');
  }catch(e){toast('Backup fail: '+(e.message||e))}
}
window.igrisExportBackup=()=>exportFull();

async function restore(file){
  const d=JSON.parse(await file.text());
  if(!d||!Array.isArray(d.tasks))throw new Error('Ye IGRIS backup nahi hai');
  const x=d._igrisExtra||{};delete d._igrisExtra;
  if(!confirm('Backup: '+d.tasks.length+' missions, '+(x.files||[]).length+' files.\nCurrent data replace hoga. Pehle current data ki safety copy download hogi. Continue?'))return;
  await exportFull(false);
  // files first; only adds/updates, never deletes
  for(const {data,...meta} of x.files||[]){
    const blob=await (await fetch(data)).blob();
    const idb=await openFilesDB();
    await req(idb.transaction(STORE_NAME,'readwrite').objectStore(STORE_NAME).put({...meta,blob}));
  }
  const next={...seed(),...d};
  if(db.settings?.geminiKey)next.settings={...next.settings,geminiKey:db.settings.geminiKey};
  const writes={...(x.ls||{}),[KEY]:JSON.stringify({...next,quizzes:[]})};
  if(Array.isArray(d.quizzes))writes[QUIZ_KEY]=JSON.stringify(d.quizzes);else next.quizzes=db.quizzes;
  const old=Object.keys(writes).map(k=>[k,localStorage.getItem(k)]);
  try{Object.entries(writes).forEach(([k,v])=>localStorage.setItem(k,v))}
  catch(e){ // roll back
    old.forEach(([k])=>localStorage.removeItem(k));
    old.forEach(([k,v])=>{if(v!==null)localStorage.setItem(k,v)});
    throw new Error('Storage full, purana data wapas rakh diya');
  }
  db=next;
  alert('Restore ho gaya ✅ App reload hoga.');
  location.reload();
}
const input=document.getElementById('importFile');
if(input)input.onchange=async()=>{const f=input.files[0];if(!f)return;try{await restore(f)}catch(e){alert('Restore fail: '+e.message)}input.value=''};
})();
