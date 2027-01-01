const KEY='igris-neet-v1';
const QUIZ_KEY='igris-neet-v1-quizzes';
const APP_VERSION='2027.01.01-1'; // bump this AND version.json on every release
const BASE_TITLE='IGRIS — NEET Command Center';
const MISSION_TYPES=['Practice','Revision','Lecture'];
/* Custom "day starts at" (default 12:00 AM). Stored in db.settings.dayStartMin (+ localStorage mirror for early boot). */
let __igDS=null;
function igSetDayStartCache(v){__igDS=v}
function igDayStartMin(){
  try{if(typeof db!=='undefined'&&db&&db.settings){const v=Number.isFinite(db.settings.dayStartMin)?Math.min(720,Math.max(0,db.settings.dayStartMin)):0;if(__igDS!==v){__igDS=v;try{localStorage.setItem('igris-daystart',String(v))}catch(_){}}return v}}catch(_){}
  if(__igDS===null){try{const v=parseInt(localStorage.getItem('igris-daystart'),10);__igDS=Number.isFinite(v)&&v>=0&&v<=720?v:0}catch(_){__igDS=0}}
  return __igDS;
}
function igNow(){const d=new Date();const off=igDayStartMin();if(off)d.setMinutes(d.getMinutes()-off);return d}
const today=()=>{const d=igNow();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const addDays=(isoDate,days)=>{
  const [y,m,d]=String(isoDate||today()).split('-').map(Number);
  const dt=new Date(y,(m||1)-1,(d||1)+days,12,0,0);
  return dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
};
const isDaily=t=>!t.stage||t.stage==='today';
const daysBetween=(a,b)=>{const p=x=>{const [y,m,d]=String(x).split('-').map(Number);return Date.UTC(y,(m||1)-1,d||1)};return Math.round((p(b)-p(a))/86400000)};
const seed=()=>({
  tasks:[],
  streakDays:{},
  chapters:{Physics:[],Chemistry:[],Biology:[]},
  sessions:[],
  mistakes:[],
  revisions:[],
  tests:[],
  mockLabs:[],
  testAnalyses:[],
  vault:[],
  quizzes:[],
  quizAttempts:[],
  upcomingTests:[],
  practiceLogs:[],
  practiceTargets:[],
  streakFreezes:{},
  breakLogs:[],
  qtSessions:[],
  calendarEvents:[],
  backlogs:[],
  customPracticeSources:{Physics:[],Chemistry:[],Biology:[]},
  xp:0,
  xpHistory:[],
  lastStreakXpDate:null,
  settings:{name:'IGRIS',currentRank:'4 Lakh',upcomingRank:'10k',geminiKey:'',notifyEnabled:true,soundEnabled:true,theme:'light',dailyGoals:{mins:120,qs:40,missions:3},timerWall:'soft',camStudySubject:'Physics',camStudyTopic:''}
});

/* ===== Practice Log sources (subject-wise) ===== */
const PRACTICE_SOURCES = {
  Physics: [
    'Allen module 🥀',
    'NCERT PUNCH 👊',
    'Pw MODULE ⚡',
    'KPP 🔥',
    'Mr ⭐',
    'Neet PYQ 🍂',
    'Jee PYQ 🪻'
  ],
  Chemistry: [
    'Allen module 🥀',
    'NCERT PUNCH 👊',
    'Pw MODULE ⚡',
    'Practice sheet ✨',
    'Magic remedy ⚡',
    'Class notes question ❓',
    'Neet PYQ 🍂'
  ],
  Biology: [
    'Allen module 🥀',
    'NCERT to NCERT',
    'NCERT PUNCH 👊',
    'Pw MODULE ⚡',
    'Neet PYQ 🍂',
    'MTG fingertips 🍁'
  ]
};

/* ===== XP / Rank System ===== */
const XP_DIFFICULTY = {easy:10, medium:15, hard:20};
const XP_RANKS = [
  {min:0,     title:'Recruit',      tag:'Rookie',       emoji:'🪙'},
  {min:100,   title:'Cadet',        tag:'Rising',       emoji:'🥉'},
  {min:250,   title:'Lieutenant',   tag:'Focused',      emoji:'🥈'},
  {min:500,   title:'Captain',      tag:'Consistent',   emoji:'🥇'},
  {min:1000,  title:'Major',        tag:'Serious',      emoji:'🏅'},
  {min:2000,  title:'Colonel',      tag:'Elite',        emoji:'🎖️'},
  {min:3500,  title:'General',      tag:'Command',      emoji:'⚔️'},
  {min:5000,  title:'Legend',       tag:'AIIMS Bound',  emoji:'🗡️'},
  {min:8000,  title:'Grandmaster',  tag:'Top 100',      emoji:'🏆'},
  {min:12000, title:'Immortal',     tag:'AIR Legend',   emoji:'💎'}
];
function getXpRank(xp){
  let r = XP_RANKS[0];
  for(const x of XP_RANKS){ if((xp||0) >= x.min) r = x; }
  return r;
}
function nextXpRank(xp){
  const cur = getXpRank(xp);
  const idx = XP_RANKS.findIndex(x => x.title === cur.title);
  return XP_RANKS[idx+1] || null;
}
/** amount can be negative (untick / wrong answer). meta optional: {taskId, name} */
function addXp(amount, reason, meta={}){
  if(!amount) return;
  const prevXp = db.xp || 0;
  db.xp = Math.max(0, prevXp + amount);
  db.xpHistory = db.xpHistory || [];
  db.xpHistory.unshift({
    amount,
    reason: reason || 'XP',
    date: today(),
    at: Date.now(),
    taskId: meta.taskId || null,
    name: meta.name || null
  });
  if(db.xpHistory.length > 80) db.xpHistory.length = 80;
  const rank = getXpRank(db.xp);
  const prevRank = getXpRank(prevXp);
  if(rank.title !== prevRank.title && amount > 0){
    toast(`${rank.emoji} Rank Up! ${rank.title} (${rank.tag}) • +${amount} XP`);
    playSfx('sparkle');
  }else if(amount > 0){
    toast(`+${amount} XP 🌼 • ${reason||''}`.trim());
  }else{
    toast(`${amount} XP • ${reason||''}`.trim());
  }
  save();
}
function removeXpForTask(taskId){
  if(!taskId) return;
  db.xpHistory = db.xpHistory || [];
  const idx = db.xpHistory.findIndex(h => h.taskId === taskId && h.amount > 0);
  if(idx === -1) return;
  const entry = db.xpHistory[idx];
  db.xp = Math.max(0, (db.xp || 0) - entry.amount);
  db.xpHistory.splice(idx, 1);
  save();
}
function timerXpForMins(mins){
  if(mins < 25) return 5;
  if(mins < 45) return 8;
  if(mins < 60) return 12;
  if(mins < 90) return 15;
  if(mins < 120) return 20;
  if(mins < 180) return 28;
  return 35;
}

let practiceSheetQuery='', practiceSheetGroupOpen={sources:true,topics:false};
let calendarCursor=new Date(igNow().getFullYear(),igNow().getMonth(),1), calendarSelected=today(), calendarMode='month', calendarFilter='all', calTrendMode='week', calWinDays=7, igRunStart=0;
let db=load(), current='dashboard', missionTab='closed', mistakeTab='open', practiceTab='quiz', trackTab='Physics', strengthFilter='All', vaultFilter='All', attemptChapterFilter='All', selectedQuizSubject=null, analysisTab='Physics';let timerSeconds=25*60, timerInitial=25*60, timerRunning=false, timerInterval=null, clockInterval=null, quizClockInterval=null, reminderInterval=null, toastTimer=null;
let activeQuiz=null, activeQuizMeta={subject:'All',chapter:'All'}, quizIdx=0, quizScore=0, quizAnswered=false, quizPickedIdx=null, quizWrongList=[], quizElapsedSec=0, retestIdx=0, aiOutput='';
let quizAnswers={};
let topBannerHidden=false, activeReminderTaskId=null;
let timerEndAt=0, timerLabel='', wakeLock=null, ongoingNotifLast=0;
let plainTimerSessionId=null, lastPlainTimerFlush=0;
let camStream=null, camCameraEnabled=false, camCameraStartedAt=0, camCameraInterval=null, camRequestPending=false, camFacingMode='user';
let camStudySessionSubject='Physics', camStudySessionTopic='';
let breakMode=false, breakStartedAt=0, breakEndAt=0, breakInterval=null, breakSeconds=0;
let timerMissionId=null, missionRanSecs=0, runStartedAt=0, missionSessionId=null, lastMissionFlush=0;
let vaultChapterFilter='All', mistakeOpenGroups=new Set(), vaultOpenGroups=new Set(), topicOpenGroups=new Set(), activeQuizKey=null, activeQuizArgs=null;
let hqFocusChapterId=null, hqShowMaterialForm=false, hqShowTodoForm=false, hqPanelTab='cards', showMissionDeploy=false, showTrackColsEditor=false;
/* Lecture system state lives in IGRIS_LECTURES (lectures.js) */
let showMistakeForm=false;
let mockLabFix=8, mockLabFocusId=null;
let testCenterTab='log', testLogMode='detailed', analysisFocusTestId=null;
let practiceLogTab='progress', practiceLogSubject='Biology', practiceLogFilterSource='All', showPracticeLogForm=false, showRevisionForm=false, practiceLogPrefill=null;
let skipDrill=false, drillNet=0, drillForced=0, drillRight=0, drillWrong=0, drillSkip=0;
let mockBuild={step:'subject', subjects:['Physics','Chemistry','Biology'], chapters:[], source:'both', count:45};
let quizReview=new Set(); // question ids marked for review in active quiz
let mistakeTypeFilter='All';
let mistakeSubjectFilter='All';
let quizPaceLeft=0, quizPaceInterval=null;

const SAMPLE_JSON=JSON.stringify([
  {
    "subject":"Biology",
    "chapter":"Cell Cycle and Cell Division",
    "q":"Crossing over takes place between non-sister chromatids of homologous chromosomes during which stage of meiosis I?",
    "opts":["Leptotene","Pachytene","Diplotene","Diakinesis"],
    "ans":1,
    "mark":"Imp",
    "exp":"Recombination nodules appear during Pachytene where crossing over occurs between non-sister chromatids."
  },
  {
    "subject":"Physics",
    "chapter":"Laws of Motion",
    "q":"A block of mass 5 kg rests on a horizontal surface (mu = 0.2). What horizontal force is just sufficient to move it? (g = 10 m/s^2)",
    "opts":["5 N","10 N","15 N","20 N"],
    "ans":1,
    "mark":"Hard",
    "exp":"Limiting friction f_max = mu * N = 0.2 * (5 * 10) = 10 N."
  }
],null,2);

/* ===== Practice Sheets (curated NCERT / coaching packs) =====
   Add new sheets here + matching key in PRACTICE_SHEET_DATA (practice-sheets-data.js).
   Clicking a sheet starts the same quiz runner as Bulk JSON Practice. */
const PRACTICE_SHEET_CATALOG = [
  {
    id: "bio-ncert-cell-cycle",
    subject: "Biology",
    book: "NCERT to NCERT",
    chapter: "Cell cycle and cell division",
    count: 139,
    dataKey: "cell_cycle_ncert"
  },
  {
    id: "bio-ncert-living-world",
    subject: "Biology",
    book: "NCERT to NCERT",
    chapter: "The Living World",
    count: 108,
    dataKey: "the_living_world_ncert"
  },
  {
    id: "bio-allen-soa-all",
    subject: "Biology",
    book: "Allen module",
    chapter: "Structural Organisation in Animals — Full Pack",
    count: 43,
    dataKey: "bio_soa_allen_all"
  },
  {
    id: "bio-allen-soa-tissues",
    subject: "Biology",
    book: "Allen module",
    chapter: "Topic · Animal tissues",
    count: 23,
    dataKey: "bio_soa_allen_topic_tissues",
    group: "topics"
  },
  {
    id: "bio-allen-soa-cockroach",
    subject: "Biology",
    book: "Allen module",
    chapter: "Topic · Cockroach",
    count: 12,
    dataKey: "bio_soa_allen_topic_cockroach",
    group: "topics"
  },
  {
    id: "bio-allen-soa-frog",
    subject: "Biology",
    book: "Allen module",
    chapter: "Topic · Frog",
    count: 8,
    dataKey: "bio_soa_allen_topic_frog",
    group: "topics"
  },
  {
    id: "phy-allen-basic-math",
    subject: "Physics",
    book: "Allen module",
    chapter: "Basic Mathematics used in Physics",
    count: 27,
    dataKey: "allen_basic_math"
  },
  {
    id: "phy-allen-vectors",
    subject: "Physics",
    book: "Allen module",
    chapter: "Vectors",
    count: 41,
    dataKey: "allen_vectors"
  },
  {
    id: "chem-periodic-class-notes",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Class Notes",
    count: 80,
    dataKey: "chem_periodic_class_notes"
  },
  {
    id: "chem-periodic-kattar-neet",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Kattar NEET",
    count: 60,
    dataKey: "chem_periodic_kattar_neet"
  },
  {
    id: "chem-periodic-magic-remedy-01",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Magic Remedy 01",
    count: 15,
    dataKey: "chem_periodic_magic_remedy_01"
  },
  {
    id: "chem-periodic-magic-remedy-02",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Magic Remedy 02",
    count: 15,
    dataKey: "chem_periodic_magic_remedy_02"
  },
  {
    id: "chem-periodic-all-170",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Full Pack (All 170)",
    count: 170,
    dataKey: "chem_periodic_all_170"
  },
  {
    id: "chem-periodic-topic-electronic-configuration",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Topic \u00b7 Electronic configuration",
    count: 48,
    dataKey: "chem_periodic_topic_electronic_configuration"
  },
  {
    id: "chem-periodic-topic-periodic-table-periods-groups",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Topic \u00b7 Periodic table (periods & groups)",
    count: 29,
    dataKey: "chem_periodic_topic_periodic_table_periods_groups"
  },
  {
    id: "chem-periodic-topic-general-periodicity",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Topic \u00b7 General periodicity",
    count: 25,
    dataKey: "chem_periodic_topic_general_periodicity"
  },
  {
    id: "chem-periodic-topic-s-p-d-f-block-character",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Topic \u00b7 s/p/d/f block & character",
    count: 19,
    dataKey: "chem_periodic_topic_s_p_d_f_block_character"
  },
  {
    id: "chem-periodic-topic-ionisation-enthalpy",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Topic \u00b7 Ionisation enthalpy",
    count: 18,
    dataKey: "chem_periodic_topic_ionisation_enthalpy"
  },
  {
    id: "chem-periodic-topic-atomic-ionic-radius",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Topic \u00b7 Atomic & ionic radius",
    count: 17,
    dataKey: "chem_periodic_topic_atomic_ionic_radius"
  },
  {
    id: "chem-periodic-topic-electron-gain-enthalpy",
    subject: "Chemistry",
    book: "Classification and Periodicity",
    chapter: "Topic \u00b7 Electron gain enthalpy",
    count: 11,
    dataKey: "chem_periodic_topic_electron_gain_enthalpy"
  },
  {
    id: "phy-msl-book",
    subject: "Physics",
    book: "Motion in a Straight Line",
    chapter: "Book · Topicwise / PYQ",
    count: 110,
    dataKey: "phy_msl_book"
  },
  {
    id: "phy-msl-kpp02",
    subject: "Physics",
    book: "Motion in a Straight Line",
    chapter: "KPP-02 Final Revision",
    count: 74,
    dataKey: "phy_msl_kpp02"
  },
  {
    id: "phy-msl-kpp03",
    subject: "Physics",
    book: "Motion in a Straight Line",
    chapter: "KPP-03 Motion in a Plane",
    count: 84,
    dataKey: "phy_msl_kpp03"
  },
  {
    id: "bio-tapasya-body-fluids",
    subject: "Biology",
    book: "Tapasya Practice Sheet",
    chapter: "Body Fluids and Circulation",
    count: 63,
    dataKey: "bio_tapasya_body_fluids"
  },
  {
    id: "bio-ncert-w2w-body-fluids",
    subject: "Biology",
    book: "NCERT Word to Word",
    chapter: "Body Fluids and Circulation",
    count: 138,
    dataKey: "bio_ncert_w2w_body_fluids"
  }
];
let practiceSheetSubject = 'Biology';
let practiceSheetBook = null;

function resolveQuizImg(src){
  if(!src) return '';
  const s = String(src).trim();
  if(!s) return '';
  if(/^(https?:|data:|blob:)/i.test(s)) return s;
  try{ return new URL(s.replace(/^\.\//,''), document.baseURI || location.href).href; }
  catch(_){ return s; }
}
function quizImgCandidates(src){
  if(!src) return [];
  const s = String(src).trim();
  if(!s) return [];
  if(/^(https?:|data:|blob:)/i.test(s)) return [s];
  const base = s.split('/').pop();
  // Try common layouts: nested folder (recommended) + repo root (user upload style)
  const list = [
    s,
    s.replace(/^\.\//,''),
    'images/biology/' + base,
    'images/physics/' + base,
    'images/chemistry/' + base,
    './images/biology/' + base,
    './images/chemistry/' + base,
    './images/physics/' + base,
    'images/' + base,
    base,
    './' + base
  ];
  // unique preserve order
  return [...new Set(list.filter(Boolean))];
}
window.quizImgError = function(el){
  try{
    const cands = (el.dataset.cands || '').split('|').filter(Boolean);
    let i = parseInt(el.dataset.i || '0', 10);
    i += 1;
    if(i < cands.length){
      el.dataset.i = String(i);
      el.src = resolveQuizImg(cands[i]);
      return;
    }
    el.style.display = 'none';
    const n = el.nextElementSibling;
    if(n) n.hidden = false;
  }catch(e){ console.warn(e); }
}

function getPracticeSheetQuestions(sheet){
  const bank = (typeof window !== 'undefined' && window.PRACTICE_SHEET_DATA) ? window.PRACTICE_SHEET_DATA : {};
  const raw = bank[sheet.dataKey];
  if(!Array.isArray(raw) || !raw.length) return [];
  return raw.map((q,i)=>({
    id: q.id || (`sheet-${sheet.id}-${i}`),
    subject: q.subject || sheet.subject,
    chapter: q.chapter || sheet.chapter,
    q: q.q,
    opts: Array.isArray(q.opts) ? q.opts.slice() : [],
    ans: typeof q.ans === 'number' ? q.ans : 0,
    mark: normalizeMark(q.mark || q.tag || 'Imp'),
    exp: q.exp || '',
    img: q.img || '',
    sheetId: sheet.id,
    book: sheet.book
  }));
}

window.setPracticeSheetSubject = sub => {
  practiceSheetSubject = sub;
  practiceSheetBook = null;
  render();
};
window.setPracticeSheetQuery = q => { practiceSheetQuery = (q||'').trim(); keepScroll(render); };
window.togglePracticeSheetGroup = g => {
  practiceSheetGroupOpen[g] = !practiceSheetGroupOpen[g];
  keepScroll(render);
};
window.setPracticeSheetBook = book => {
  practiceSheetBook = book;
  render();
};
window.startPracticeSheet = (id, markFilter='All', forceRestart=false) => {
  const sheet = PRACTICE_SHEET_CATALOG.find(s => s.id === id);
  if(!sheet){ toast('Sheet not found.'); return; }
  let items = getPracticeSheetQuestions(sheet);
  if(!items.length){
    toast('Sheet data missing — practice-sheets-data.js load check karo.');
    return;
  }
  const mk = markFilter && markFilter !== 'All' ? normalizeMark(markFilter) : 'All';
  if(mk !== 'All'){
    items = items.filter(q => normalizeMark(q.mark || q.tag) === mk);
    if(!items.length){
      toast(`Is sheet me "${mk}" level ke questions nahi mile. All try karo.`);
      return;
    }
  }
  // Merge into quiz bank (dedupe by q text + chapter)
  db.quizzes = db.quizzes || [];
  const existing = new Set(db.quizzes.map(x => `${String(x.chapter||'').toLowerCase()}||${String(x.q||'').trim()}`));
  let added = 0;
  for(const q of getPracticeSheetQuestions(sheet)){
    const k = `${String(q.chapter||'').toLowerCase()}||${String(q.q||'').trim()}`;
    if(!existing.has(k)){
      db.quizzes.push({...q});
      existing.add(k);
      added++;
    }
  }
  if(added) save();
  const key = 'sheet:' + sheet.id + (mk !== 'All' ? ':' + mk : '');
  // Resume prompt
  const prog = (db.quizProgress || {})[key];
  if(!forceRestart && prog && prog.ids && prog.idx < prog.ids.length){
    const go = confirm(`Last attempt milaa: Q${(prog.idx||0)+1}/${prog.ids.length} (score ${prog.score||0}).\n\nOK = Continue last attempt\nCancel = Restart from Q1`);
    if(go){
      // rebuild from progress ids against sheet items
      const byId = {};
      items.forEach(q => { byId[q.id] = q; });
      const rebuilt = (prog.ids || []).map(i => byId[i]).filter(Boolean);
      if(rebuilt.length === prog.ids.length){
        activeQuizKey = key;
        activeQuizArgs = null;
        activeQuiz = rebuilt.map(x => ({...x, mark: normalizeMark(x.mark || x.tag)}));
        activeQuizMeta = prog.meta || { subject: sheet.subject, chapter: `${sheet.book} • ${sheet.chapter}`, sheetId: sheet.id, markFilter: mk };
        quizIdx = prog.idx || 0;
        quizScore = prog.score || 0;
        quizWrongList = prog.wrong || [];
        quizElapsedSec = prog.elapsed || 0;
        quizAnswers = prog.answers || {};
        if(quizAnswers[quizIdx] && quizAnswers[quizIdx].picked !== undefined && quizAnswers[quizIdx].picked !== -1 && !quizAnswers[quizIdx].skipped){
          quizAnswered = true;
          quizPickedIdx = quizAnswers[quizIdx].picked;
        }else{
          quizAnswered = false;
          quizPickedIdx = (quizAnswers[quizIdx] && quizAnswers[quizIdx].picked >= 0) ? quizAnswers[quizIdx].picked : null;
        }
        skipDrill = false;
        practiceTab = 'quiz';
        render();
        toast(`Continue: Q${quizIdx+1}/${activeQuiz.length}`);
        return;
      }
    }else{
      delete db.quizProgress[key];
      save();
    }
  }
  beginQuizSession(items, {
    subject: sheet.subject,
    chapter: `${sheet.book} • ${sheet.chapter}` + (mk !== 'All' ? ` • ${mk}` : ''),
    sheetId: sheet.id,
    markFilter: mk
  }, key, null);
  toast(`${sheet.chapter}${mk!=='All'?' ['+mk+']':''}: ${items.length} Q started${added?` (+${added} bank)`:''}`);
};

window.promptStartPracticeSheet = id => {
  const sheet = PRACTICE_SHEET_CATALOG.find(s => s.id === id);
  if(!sheet){ toast('Sheet not found.'); return; }
  const all = getPracticeSheetQuestions(sheet);
  if(!all.length){ toast('Sheet data missing.'); return; }
  const counts = { All: all.length, Imp: 0, Easy: 0, Medium: 0, Hard: 0 };
  all.forEach(q => {
    const m = normalizeMark(q.mark || q.tag);
    if(counts[m] !== undefined) counts[m]++;
  });
  // level picker via simple prompt chain — UI chips are preferred in sheet list
  const levels = ['All','Imp','Easy','Medium','Hard'].filter(l => l==='All' || counts[l] > 0);
  const label = levels.map(l => `${l}(${counts[l]})`).join(' / ');
  const pick = prompt(`Level select karo:\n${label}\n\nType: All / Imp / Easy / Medium / Hard`, 'All');
  if(pick === null) return;
  const chosen = String(pick).trim();
  const norm = chosen.toLowerCase() === 'all' ? 'All' : normalizeMark(chosen);
  if(norm !== 'All' && !counts[norm]){ toast(`"${chosen}" level is sheet me nahi hai.`); return; }
  startPracticeSheet(id, norm);
};


function loadQuizzesBucket(fallback=[]){
  try{
    const raw=localStorage.getItem(QUIZ_KEY);
    if(raw!==null){
      const parsed=JSON.parse(raw);
      return Array.isArray(parsed)?parsed:[];
    }
  }catch(_){}
  return Array.isArray(fallback)?fallback:[];
}
function saveQuizzesBucket(list){
  try{
    localStorage.setItem(QUIZ_KEY,JSON.stringify(Array.isArray(list)?list:[]));
  }catch(e){
    console.warn('quiz save failed',e);
    try{igrisSaveFailed(e)}catch(_){}
  }
}
function load(){
  try{
    const parsed=JSON.parse(localStorage.getItem(KEY)||'{}');
    const base=seed();
    const merged={...base,...parsed,settings:{...base.settings,...(parsed.settings||{})}};
    merged.chapters=merged.chapters||{};
    for(const s of ['Physics','Chemistry','Biology']){
      if(!Array.isArray(merged.chapters[s]))merged.chapters[s]=Array.isArray(base.chapters[s])?base.chapters[s].slice():[];
    }
    merged.tasks=Array.isArray(merged.tasks)?merged.tasks:[];
    merged.sessions=Array.isArray(merged.sessions)?merged.sessions:[];
    merged.mistakes=Array.isArray(merged.mistakes)?merged.mistakes:[];
    const bucketQuizzes=loadQuizzesBucket(parsed.quizzes);
    merged.quizzes=bucketQuizzes.length?bucketQuizzes:(Array.isArray(parsed.quizzes)?parsed.quizzes:[]);
    if(Array.isArray(parsed.quizzes)&&parsed.quizzes.length&&localStorage.getItem(QUIZ_KEY)===null){
      saveQuizzesBucket(merged.quizzes);
    }
    merged.topics=merged.topics&&typeof merged.topics==='object'?merged.topics:{};
    merged.xp = typeof merged.xp === 'number' ? merged.xp : 0;
    merged.xpHistory = Array.isArray(merged.xpHistory) ? merged.xpHistory : [];
    merged.lastStreakXpDate = merged.lastStreakXpDate || null;
    merged.mockLabs = Array.isArray(merged.mockLabs) ? merged.mockLabs : [];
    merged.testAnalyses = Array.isArray(merged.testAnalyses) ? merged.testAnalyses : [];
    merged.upcomingTests = Array.isArray(merged.upcomingTests) ? merged.upcomingTests : [];
    merged.tests = Array.isArray(merged.tests) ? merged.tests : [];
    merged.practiceLogs = Array.isArray(merged.practiceLogs) ? merged.practiceLogs : [];
    merged.practiceTargets = Array.isArray(merged.practiceTargets) ? merged.practiceTargets : [];
    merged.streakFreezes = merged.streakFreezes && typeof merged.streakFreezes==='object' ? merged.streakFreezes : {};
    merged.streakDays = merged.streakDays && typeof merged.streakDays==='object' ? merged.streakDays : {};
    merged.breakLogs = Array.isArray(merged.breakLogs) ? merged.breakLogs : [];
    merged.qtSessions = Array.isArray(merged.qtSessions) ? merged.qtSessions : [];
    qtFixTotals(merged);
    merged.calendarEvents = Array.isArray(merged.calendarEvents) ? merged.calendarEvents : [];
    merged.backlogs = Array.isArray(merged.backlogs) ? merged.backlogs : [];
    merged.customPracticeSources = merged.customPracticeSources && typeof merged.customPracticeSources==='object'
      ? merged.customPracticeSources
      : {Physics:[],Chemistry:[],Biology:[]};
    for(const s of ['Physics','Chemistry','Biology']){
      if(!Array.isArray(merged.customPracticeSources[s])) merged.customPracticeSources[s]=[];
      /* old form bug could save the placeholder '__custom__' as a real source — clean it */
      merged.customPracticeSources[s]=merged.customPracticeSources[s].filter(x=>x&&x!=='__custom__'&&x!=='__add_new__');
    }
    merged.practiceLogs=merged.practiceLogs.filter(x=>x&&typeof x==='object').map(x=>{
      if(!x.id)x.id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():('pl'+Date.now()+Math.random().toString(36).slice(2));
      if(x.source==='__custom__'||x.source==='__add_new__')x.source='Custom';
      return x;
    });
    return merged;
  }catch(e){
    try{const raw=localStorage.getItem(KEY);if(raw){localStorage.setItem(KEY+'-corrupt-'+Date.now(),raw);window.__igrisCorruptLoad=true}}catch(_){}
    return seed();
  }
}
function save(){
  try{
    const quizzesCopy=Array.isArray(db.quizzes)?db.quizzes:[];
    saveQuizzesBucket(quizzesCopy);
    const slimDb={...db,quizzes:[]};
    localStorage.setItem(KEY,JSON.stringify(slimDb));
  }
  catch(e){console.warn('save failed',e);try{igrisSaveFailed(e)}catch(_){try{toast('Storage full — export backup / clear old quizzes.')}catch(_){}}}
}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(s){
  let t=document.getElementById('toast');
  if(!t)return;
  t.textContent=s;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),2300);
}
function dateText(d=today()){return new Date(d+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}

const SFX={ohno:'sfx-ohno.mp3',aachi:'sfx-aachi.mp3',sparkle:'sfx-sparkle.wav',guitar:'sfx-guitar.wav',bell:'sfx-bell.wav'};
const sfxCache={};
function playSfx(name){
  try{
    if(db.settings&&db.settings.soundEnabled===false)return;
    const src=SFX[name];
    if(!src)return;
    let a=sfxCache[name];
    if(!a){a=new Audio(src);a.preload='auto';sfxCache[name]=a}
    a.pause();
    a.currentTime=0;
    const p=a.play();
    if(p&&p.catch)p.catch(()=>{});
  }catch(_){}
}
window.toggleAppSound=()=>{
  db.settings=db.settings||{};
  const on=db.settings.soundEnabled!==false;
  db.settings.soundEnabled=!on;
  save();
  toast(db.settings.soundEnabled?'Sounds ON 🔊':'Sounds OFF 🔇');
  render();
  syncFocusMedia();
};

async function askNotifyPermission(showToast=true){
  if(!('Notification' in window)){
    if(showToast)toast('Browser notifications are not supported here.');
    return false;
  }
  let perm=Notification.permission;
  if(perm==='default'){
    try{perm=await Notification.requestPermission()}catch(_){perm=Notification.permission}
  }
  const ok=perm==='granted';
  db.settings.notifyEnabled=ok;
  save();
  if(current==='focus'||current==='missions')render();
  if(showToast){
    if(ok){
      const err=await sendTopNotification('IGRIS test ✅','Notification bar working hai.','igris-test');
      toast(err?('Notification error: '+err):'Test notification bhej di, shade check karo.');
    }else toast('Notification permission blocked.');
  }
  return ok;
}
window.requestBrowserNotifyPermission=()=>askNotifyPermission(true);

async function sendTopNotification(titleText,bodyText,tag='igris-top',opts={}){
  if(!('Notification' in window))return 'Notification not supported';
  if(Notification.permission!=='granted')return 'Permission: '+Notification.permission;
  if(db.settings.notifyEnabled===false)return 'Notifications disabled in settings';
  const o={body:bodyText,tag,icon:'./icon-192.png',badge:'./icon-192.png',...opts};
  if(o.silent)delete o.vibrate;
  else if(!o.vibrate)o.vibrate=[200,100,200];
  try{
    if('serviceWorker' in navigator){
      const reg=await navigator.serviceWorker.getRegistration();
      if(reg){await reg.showNotification(titleText,o);return null}
    }
    const n=new Notification(titleText,o);
    n.onclick=()=>{try{window.focus();n.close()}catch(_){}};
    return null;
  }catch(e){return String(e&&e.message||e)}
}
async function closeOngoingNotif(){
  try{
    if('serviceWorker' in navigator){
      const reg=await navigator.serviceWorker.getRegistration();
      if(reg){(await reg.getNotifications({tag:'igris-focus-timer'})).forEach(n=>n.close())}
    }
  }catch(_){}
}

function updateTopFocusUI(){
  const banner=document.getElementById('topFocusBanner');
  const txtEl=document.getElementById('topFocusText');
  const activeOrPaused=timerRunning || timerSeconds!==timerInitial;
  if(banner && txtEl){
    if(activeOrPaused && !topBannerHidden){
      banner.hidden=false;
      txtEl.textContent=`${timerRunning?'FOCUS RUNNING':'FOCUS PAUSED'} • ${fmtMMSS(timerSeconds)} REMAINING`;
    }else{
      banner.hidden=true;
    }
  }
  document.title=timerRunning?`⏱ ${fmtMMSS(timerSeconds)} — IGRIS`:BASE_TITLE;
}

window.hideTopFocusBanner=()=>{
  topBannerHidden=true;
  updateTopFocusUI();
};

function formatReminderLabel(isoLocal){
  if(!isoLocal)return '';
  const dt=new Date(isoLocal);
  if(Number.isNaN(dt.getTime()))return isoLocal;
  return dt.toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
}

function showReminderAlert(task,opts={}){
  activeReminderTaskId=task.id;
  const bar=document.getElementById('reminderAlertBar');
  const tEl=document.getElementById('reminderAlertTitle');
  const bEl=document.getElementById('reminderAlertBody');
  const openBtn=document.getElementById('reminderOpenBtn');
  if(bar && tEl && bEl){
    tEl.textContent=opts.title||`MISSION REMINDER • ${task.subject||'GENERAL'}`;
    bEl.textContent=opts.body||`${task.text} (${formatReminderLabel(task.reminderAt)})`;
    bar.hidden=false;
  }
  if(openBtn){
    openBtn.textContent=opts.openLabel||'Open Missions';
    openBtn.onclick=()=>{
      dismissReminderAlert();
      navigate(opts.view||'missions');
      if(opts.after){try{opts.after()}catch(_){}}
    };
  }
  toast(opts.toast||`Reminder: ${task.text}`);
  if(!opts.noPush)sendTopNotification(opts.pushTitle||`IGRIS Mission Reminder (${task.subject||'General'})`,opts.pushBody||task.text,opts.tag||'igris-mission-reminder',{requireInteraction:true,renotify:true});
}

window.dismissReminderAlert=()=>{
  activeReminderTaskId=null;
  const bar=document.getElementById('reminderAlertBar');
  if(bar)bar.hidden=true;
};

window.clearTaskReminder=(id)=>{
  const t=db.tasks.find(x=>x.id===id);
  if(!t)return;
  delete t.reminderAt;
  delete t.reminded;
  save();
  render();
  toast('Mission reminder removed.');
};

window.snoozeTaskReminder=(id,mins=10)=>{
  const t=db.tasks.find(x=>x.id===id);
  if(!t)return;
  const nextDt=new Date(Date.now()+mins*60000);
  const localIso=`${nextDt.getFullYear()}-${String(nextDt.getMonth()+1).padStart(2,'0')}-${String(nextDt.getDate()).padStart(2,'0')}T${String(nextDt.getHours()).padStart(2,'0')}:${String(nextDt.getMinutes()).padStart(2,'0')}`;
  t.reminderAt=localIso;
  t.reminded=false;
  dismissReminderAlert();
  save();
  render();
  toast(`Snoozed for ${mins} mins.`);
};

function checkDueReminders(){
  const now=Date.now();
  let changed=false;
  for(const t of db.tasks){
    if(t.done || !isDaily(t) || !t.reminderAt || t.reminded)continue;
    const dueMs=new Date(t.reminderAt).getTime();
    if(!Number.isNaN(dueMs) && dueMs<=now){
      t.reminded=true;
      changed=true;
      showReminderAlert(t);
      break;
    }
  }
  const dueRev=typeof dueRevisionsList==='function'?dueRevisionsList():[];
  if(dueRev.length && db.settings.lastRevAlert!==today()){
    db.settings.lastRevAlert=today();
    changed=true;
    const first=dueRev[0];
    const more=dueRev.length>1?` (+${dueRev.length-1} more)`:'';
    showReminderAlert({
      id:'rev-'+first.id,
      subject:first.subject||'Revision',
      text:`Spaced revision due: ${first.chapter}${more}`,
      reminderAt:today()
    },{
      title:`REVISION DUE • ${(first.subject||'REVISION').toUpperCase()}`,
      body:`${first.chapter}${more} — spaced revision ka time ho gaya.`,
      toast:`Revision due: ${first.chapter}${more}`,
      pushTitle:'IGRIS Revision Due',
      pushBody:`${dueRev.length} chapter(s) need spaced revision`,
      tag:'igris-revision',
      view:'revision',
      openLabel:'Open Revision'
    });
  }
  try{if(checkUpcomingTests())changed=true}catch(e){console.warn('upcoming test check',e)}
  if(changed)save();
}

window.toggleZenMode=force=>{
  const next=typeof force==='boolean'?force:!document.body.classList.contains('zen-mode');
  document.body.classList.toggle('zen-mode',next);
  toast(next?'Full view enabled (Sidebar hidden).':'Sidebar restored.');
};
const zenBtn=document.getElementById('zenBtn');
if(zenBtn)zenBtn.onclick=()=>toggleZenMode();

const TIMER_WALLS=[
  {id:'soft',label:'🌸 Soft blush'},
  {id:'mint',label:'🌿 Mint calm'},
  {id:'dusk',label:'🌙 Night study'},
  {id:'peach',label:'🍑 Warm peach'},
  {id:'sky',label:'☁️ Soft sky'},
  {id:'plain',label:'⬜ Clean'},
  {id:'study1',label:'🛏️ Study desk'},
  {id:'study2',label:'🐱 Cat nap'},
  {id:'study3',label:'💜 Mom pride'},
  {id:'redsun',label:'🔴 Red sun'},
  {id:'knight',label:'⚔️ Knight'},
  {id:'ananya',label:'📖 Study girl'},
  {id:'cutecat',label:'🐱 I am cute'},
  {id:'guts',label:'🗡️ Guts'},
  {id:'anya',label:'🥜 Anya'},
  {id:'shinchan',label:'🖍️ Shinchan'},
  {id:'lbsnaa',label:'🦁 LBSNAA'},
  {id:'aiimsmotiv',label:'🩺 AIIMS Motiv'},
  {id:'aiimsnagpur',label:'🏥 AIIMS Nagpur'},
  {id:'iasfirst',label:'🎖️ First IAS'},
  {id:'vrainforest',label:'🌧️ Rain forest',video:'wall-vid-rainforest.mp4'},
  {id:'vheavyrain',label:'🌧️ Heavy rain',video:'wall-vid-heavyrain.mp4'},
  {id:'vrainywindow',label:'🪟 Rainy window',video:'wall-vid-rainywindow.mp4'},
  {id:'vmilkyway',label:'🌌 Milky Way',video:'wall-vid-milkyway.mp4'},
  {id:'vmatterhorn',label:'🏔️ Matterhorn',video:'wall-vid-matterhorn.mp4'},
  {id:'vtunnel',label:'🚇 Tunnel',video:'wall-vid-tunnel.mp4'},
  {id:'vblackhole',label:'🕳️ Black hole',video:'wall-vid-blackhole.mp4'},
  {id:'vnebula',label:'🌠 Nebula',video:'wall-vid-nebula.mp4'},
  {id:'vmeteor',label:'☄️ Meteor shower',video:'wall-vid-meteor.mp4'},
  {id:'vclouds',label:'☁️ Clouds',video:'wall-vid-clouds.mp4'}
];
const VIDEO_WALL_IDS=TIMER_WALLS.filter(w=>w.video).map(w=>w.id);
function applyTimerWallpaper(el){
  if(!el)return;
  const id=(db.settings&&db.settings.timerWall)||'soft';
  TIMER_WALLS.forEach(w=>el.classList.remove('wall-'+w.id));
  const valid=TIMER_WALLS.some(w=>w.id===id)?id:'soft';
  el.classList.add('wall-'+valid);
  el.style.backgroundImage='';
  el.style.backgroundSize='';
  el.style.backgroundPosition='';
  // video wallpaper (only loads the file when that wall is selected)
  const w=TIMER_WALLS.find(x=>x.id===valid);
  el.classList.toggle('wall-video',!!(w&&w.video));
  const v=el.querySelector('#tfVideo');
  if(v){
    if(w&&w.video){
      if(v.getAttribute('data-src')!==w.video){
        v.setAttribute('data-src',w.video);
        v.muted=true;v.loop=true;
        v.src=w.video;
        try{v.load()}catch(_){}
      }
      v.style.display='block';
    }else{
      if(v.getAttribute('data-src')){
        try{v.pause()}catch(_){}
        v.removeAttribute('data-src');v.removeAttribute('src');
        try{v.load()}catch(_){}
      }
      v.style.display='none';
    }
  }
}
window.setTimerWallpaper=id=>{
  db.settings=db.settings||{};
  db.settings.timerWall=id;
  save();
  const el=document.getElementById('timerFull');
  applyTimerWallpaper(el);
  const bar=document.getElementById('tfWallBar');
  if(bar){
    bar.querySelectorAll('[data-wall]').forEach(b=>{
      b.classList.toggle('active',b.getAttribute('data-wall')===id);
    });
  }
  syncFocusMedia();
};
function applyAppTheme(){
  const t=(db.settings&&db.settings.theme)==='dark'?'dark':'light';
  document.documentElement.classList.toggle('theme-dark',t==='dark');
  document.documentElement.classList.toggle('theme-light',t==='light');
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',t==='dark'?'#07060c':'#f5f6f8');
  const btn=document.getElementById('themeBtn');
  if(btn)btn.textContent=t==='dark'?'☀️':'🌙';
}
window.toggleAppTheme=()=>{
  db.settings=db.settings||{};
  const next=(db.settings.theme==='dark')?'light':'dark';
  db.settings.theme=next;
  // auto-suggest matching timer wall
  if(next==='dark' && !['redsun','knight','dusk','study1','study2','study3','guts',...VIDEO_WALL_IDS].includes(db.settings.timerWall)){
    db.settings.timerWall='redsun';
  }
  if(next==='light' && ['redsun','knight','guts'].includes(db.settings.timerWall)){
    db.settings.timerWall='soft';
  }
  save();
  applyAppTheme();
  const el=document.getElementById('timerFull');
  if(el)applyTimerWallpaper(el);
  toast(next==='dark'?'Dark / Galaxy theme 🌌':'Soft White theme ☀️');
};
// ---- Focus ambience: rain sound (toggle) + looping video wallpaper (only while timer runs) ----
let rainAudio=null;
function rainOn(){return !(db.settings&&db.settings.rainSound===false)}
function rainLabel(){return rainOn()?'🌧️ Rain: ON':'🌧️ Rain: OFF'}
function rainWanted(){return timerRunning&&rainOn()&&!(db.settings&&db.settings.soundEnabled===false)}
function syncFocusMedia(){
  try{
    if(rainWanted()){
      if(!rainAudio){rainAudio=new Audio('rain-loop.mp3');rainAudio.loop=true;rainAudio.volume=.55;rainAudio.preload='auto'}
      if(rainAudio.paused){const p=rainAudio.play();if(p&&p.catch)p.catch(()=>{})}
    }else if(rainAudio&&!rainAudio.paused){rainAudio.pause()}
    const el=document.getElementById('timerFull');
    const v=el&&el.querySelector('#tfVideo');
    if(v){
      const want=timerRunning&&!el.hidden&&!!v.getAttribute('data-src');
      if(want){if(v.paused){v.muted=true;const p=v.play();if(p&&p.catch)p.catch(()=>{})}}
      else if(!v.paused){v.pause()}
    }
  }catch(_){}
}
window.toggleRainSound=()=>{
  db.settings=db.settings||{};
  db.settings.rainSound=!rainOn();
  save();
  document.querySelectorAll('#tfRain,#rainBtn').forEach(b=>b.textContent=rainLabel());
  syncFocusMedia();
  toast(rainOn()?(db.settings.soundEnabled===false?'Rain ON (but app Sound OFF hai 🔇)':'Rain sound ON 🌧️'):'Rain sound OFF');
};
function ensureTimerFullEl(){
  let el=document.getElementById('timerFull');
  if(el)return el;
  el=document.createElement('div');
  el.id='timerFull';
  el.className='timer-full';
  el.hidden=true;
  const wallId=(db.settings&&db.settings.timerWall)||'soft';
  el.innerHTML=`<video class="tf-video" id="tfVideo" muted loop playsinline webkit-playsinline preload="none" aria-hidden="true" tabindex="-1"></video><div class="tf-video-shade"></div>
  <button type="button" class="icon-btn tf-close" aria-label="Close" onclick="toggleTimerFullscreen(false)">×</button>
  <div class="tf-wall-bar" id="tfWallBar">${TIMER_WALLS.map(w=>`<button type="button" class="tf-wall-chip ${w.id===wallId?'active':''}" data-wall="${w.id}" onclick="setTimerWallpaper('${w.id}')">${w.label}</button>`).join('')}</div>
  <div class="tf-label" id="tfLabel"></div>
  <div class="tf-time" id="tfTime">00:00:00</div>
  <div class="tf-state" id="tfState"></div>
  <div class="tf-cam-pip-wrap" id="tfCamPipWrap">
    <video class="tf-cam-pip" id="tfCamPip" autoplay muted playsinline webkit-playsinline hidden aria-label="Camera preview"></video>
    <img class="tf-cam-pip-still" id="tfCamPipStill" alt="Last capture" hidden>
    <div class="tf-cam-pip-cd" id="tfCamPipCd" hidden>30</div>
    <span class="tf-cam-pip-badge" id="tfCamPipBadge">CAM</span>
  </div>
  <div class="actions" style="justify-content:center;margin-top:30px"><button type="button" class="btn" id="tfToggle">Start focus</button><button type="button" class="btn secondary" id="tfReset">Reset</button><button type="button" class="btn ghost" id="tfRain" onclick="toggleRainSound()">🌧️ Rain: ON</button></div>`;
  document.body.appendChild(el);
  applyTimerWallpaper(el);
  el.querySelector('#tfToggle').onclick=()=>startTimer();
  el.querySelector('#tfReset').onclick=()=>resetCurrentTimer();
  return el;
}
function updateTimerFullDOM(){
  const el=document.getElementById('timerFull');
  if(!el||el.hidden)return;
  applyTimerWallpaper(el);
  const {h,m,s}=timerParts(timerSeconds);
  document.getElementById('tfTime').textContent=`${h}:${m}:${s}`;
  document.getElementById('tfToggle').textContent=timerRunning?'Pause':'Start focus';
  document.getElementById('tfState').textContent=timerRunning?'FOCUS SESSION ACTIVE':(timerSeconds<=0?'SESSION COMPLETE':(timerSeconds!==timerInitial?'PAUSED':'READY WHEN YOU ARE'));
  document.getElementById('tfLabel').textContent=timerLabel?('MISSION • '+timerLabel):(camCameraEnabled?'CAM STUDY':'');
  const rb=document.getElementById('tfRain');if(rb)rb.textContent=rainLabel();
  try{attachCamPipPreview()}catch(_){}
  const badge=document.getElementById('tfCamPipBadge');
  if(badge)badge.textContent=camFacingMode==='environment'?'BACK':'FRONT';
}
window.toggleTimerFullscreen=async force=>{
  const el=ensureTimerFullEl();
  const next=typeof force==='boolean'?force:el.hidden;
  el.hidden=!next;
  document.body.classList.toggle('timer-full-open',next);
  syncFocusMedia();
  try{qtFullSync()}catch(_){}
  if(next){
    updateTimerFullDOM();
    try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()}catch(_){}
    try{if('wakeLock' in navigator)wakeLock=await navigator.wakeLock.request('screen')}catch(_){}
  }else{
    el.classList.remove('cam-pip-mode');
    const pip=document.getElementById('tfCamPip');
    if(pip){pip.hidden=true;try{pip.srcObject=null}catch(_){}}
    try{if(document.fullscreenElement)await document.exitFullscreen()}catch(_){}
    try{if(wakeLock){await wakeLock.release();wakeLock=null}}catch(_){}
  }
};
window.resetCurrentTimer=()=>{
  const keepId=timerMissionId, keepLabel=timerLabel;
  setTimer(Math.round(timerInitial/60)||25);
  if(keepId){timerMissionId=keepId;timerLabel=keepLabel;updateTimerDOM();refreshFocusPanels()}
};

document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && document.body.classList.contains('zen-mode'))toggleZenMode(false);
  if(e.key==='Escape' && document.body.classList.contains('timer-full-open'))toggleTimerFullscreen(false);
  // Quiz shortcuts — ignore when typing in inputs
  const tag=(e.target&&e.target.tagName||'').toLowerCase();
  if(tag==='input'||tag==='textarea'||tag==='select'||e.target?.isContentEditable)return;
  if(!activeQuiz||quizIdx>=activeQuiz.length)return;
  if(current!=='practice')return;
  const k=e.key;
  if(k>='1'&&k<='4'){
    e.preventDefault();
    if(!quizAnswered)answerQuizOpt(parseInt(k,10)-1);
  }else if(k==='s'||k==='S'){
    e.preventDefault();
    if(!quizAnswered)skipQuizQuestion();
  }else if(k==='Enter'){
    e.preventDefault();
    if(!quizAnswered && quizPickedIdx!==null && quizPickedIdx>=0) submitQuizAnswer();
    else if(quizAnswered) nextQuizQuestion();
  }else if(k==='n'||k==='N'){
    e.preventDefault();
    if(quizAnswered)nextQuizQuestion();
  }else if(k==='p'||k==='P'||k==='Backspace'){
    e.preventDefault();
    prevQuizQuestion();
  }else if(k==='r'||k==='R'){
    e.preventDefault();
    toggleQuizReview();
  }
});

const IDB_NAME='igris-files-db', STORE_NAME='files';
function openFilesDB(){
  return new Promise((res,rej)=>{
    const req=indexedDB.open(IDB_NAME,1);
    req.onupgradeneeded=()=>req.result.createObjectStore(STORE_NAME,{keyPath:'id'});
    req.onsuccess=()=>res(req.result);
    req.onerror=()=>rej(req.error);
  });
}
async function storeFile(file){
  const id=crypto.randomUUID();
  const blob=file instanceof Blob?file:new Blob([file],{type:file?.type||'application/octet-stream'});
  const idb=await openFilesDB();
  await new Promise((res,rej)=>{
    const tx=idb.transaction(STORE_NAME,'readwrite');
    tx.objectStore(STORE_NAME).put({id,name:file.name,type:file.type||blob.type,blob});
    tx.oncomplete=res;
    tx.onerror=()=>rej(tx.error);
  });
  return {id,name:file.name,type:file.type||blob.type};
}
async function getStoredFile(id){
  const idb=await openFilesDB();
  return new Promise((res,rej)=>{
    const tx=idb.transaction(STORE_NAME,'readonly');
    const req=tx.objectStore(STORE_NAME).get(id);
    req.onsuccess=()=>res(req.result);
    req.onerror=()=>rej(req.error);
  });
}
async function deleteStoredFile(id){
  if(!id)return;
  try{
    const idb=await openFilesDB();
    await new Promise((res,rej)=>{
      const tx=idb.transaction(STORE_NAME,'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete=res;
      tx.onerror=()=>rej(tx.error);
    });
  }catch(_){}
}
let previewToken=0, previewPdf=null, previewObserver=null, activePreviewUrl=null;
function revokePreviewUrl(){
  if(activePreviewUrl){
    try{URL.revokeObjectURL(activePreviewUrl)}catch(_){}
    activePreviewUrl=null;
  }
}
async function blobOfRec(rec){
  if(rec&&rec.blob instanceof Blob)return rec.blob;
  if(rec&&rec.dataUrl)return (await fetch(rec.dataUrl)).blob();
  throw new Error('Empty file record');
}
window.downloadStoredFile=async id=>{
  const rec=await getStoredFile(id);
  if(!rec){toast('File not found.');return}
  const blob=await blobOfRec(rec);
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download=rec.name;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
  toast('Download ho gaya — ReadEra / Files se khol lo.');
};
window.shareStoredFile=async id=>{
  const rec=await getStoredFile(id);
  if(!rec){toast('File not found.');return}
  try{
    const blob=await blobOfRec(rec);
    const file=new File([blob],rec.name,{type:rec.type||blob.type});
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:rec.name});return}
  }catch(e){if(e&&e.name==='AbortError')return}
  toast('Share sheet nahi mili, download kar raha hoon.');
  downloadStoredFile(id);
};
function loadPdfJs(){
  if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
  return new Promise((res,rej)=>{
    const sc=document.createElement('script');
    sc.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    sc.onload=()=>{
      if(!window.pdfjsLib){rej(new Error('pdfjs missing'));return}
      window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      res(window.pdfjsLib);
    };
    sc.onerror=()=>rej(new Error('pdfjs load failed'));
    document.head.appendChild(sc);
  });
}
async function renderPdfInto(container,blob,token){
  const lib=await loadPdfJs();
  const buf=await blob.arrayBuffer();
  const pdf=await lib.getDocument({data:buf}).promise;
  if(token!==previewToken){try{pdf.destroy()}catch(_){}return}
  previewPdf=pdf;
  container.innerHTML='';
  const width=Math.max(280,Math.min((container.clientWidth||800)-4,1000));
  const first=await pdf.getPage(1);
  const v0=first.getViewport({scale:1});
  const estH=Math.round(width*v0.height/v0.width);
  if(previewObserver)previewObserver.disconnect();
  const dpr=Math.min(window.devicePixelRatio||1,2);
  previewObserver=new IntersectionObserver(entries=>{
    entries.forEach(async en=>{
      if(!en.isIntersecting)return;
      const holder=en.target;
      previewObserver&&previewObserver.unobserve(holder);
      if(token!==previewToken)return;
      try{
        const page=await pdf.getPage(+holder.dataset.n);
        const sc=width/page.getViewport({scale:1}).width;
        const vp=page.getViewport({scale:sc*dpr});
        const cv=document.createElement('canvas');
        cv.width=vp.width;cv.height=vp.height;
        cv.style.width=width+'px';cv.style.height=(vp.height/dpr)+'px';
        await page.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;
        if(token!==previewToken)return;
        holder.style.minHeight='';
        holder.innerHTML='';
        holder.appendChild(cv);
      }catch(_){}
    });
  },{rootMargin:'800px 0px'});
  for(let n=1;n<=pdf.numPages;n++){
    const h=document.createElement('div');
    h.className='pdf-page';h.dataset.n=n;h.style.minHeight=estH+'px';
    h.innerHTML=`<span class="muted" style="font-size:10px">Page ${n}</span>`;
    container.appendChild(h);
    previewObserver.observe(h);
  }
}
window.previewFile=async(fileId)=>{
  try{
    if(fileId&&typeof fileId==='object')fileId=fileId.id||null;
    if(!fileId){toast('File id missing');return}
    const rec=await getStoredFile(fileId);
    if(!rec){toast('File not found in local vault.');return}
    revokePreviewUrl();
    const token=++previewToken;
    const titleEl=document.getElementById('previewTitle');
    const body=document.getElementById('previewBody');
    const modal=document.getElementById('previewModal');
    if(!body||!modal){toast('Preview UI missing');return}
    if(titleEl)titleEl.textContent=rec.name||'Preview';
    const isPdf=rec.type==='application/pdf'||/\.pdf$/i.test(rec.name||'');
    const blob=await blobOfRec(rec);
    const imgSrc=isPdf?'':(activePreviewUrl=URL.createObjectURL(blob));
    const safeId=String(fileId).replace(/'/g,"\\'");
    body.innerHTML=`<div class="preview-actions"><button type="button" class="btn" onclick="shareStoredFile('${safeId}')">📤 Open with… (ReadEra / Drive)</button><button type="button" class="btn secondary" onclick="downloadStoredFile('${safeId}')">⬇ Download</button></div>`
      +(isPdf?'<div id="pdfPages" class="pdf-pages"><div class="muted" style="font-size:11px;padding:20px">PDF load ho rahi hai…</div></div>':`<img src="${imgSrc}" alt="${esc(rec.name||'file')}">`);
    modal.classList.add('open');
    if(isPdf){
      try{
        await renderPdfInto(document.getElementById('pdfPages'),blob,token);
      }catch(e){
        if(token===previewToken){
          const box=document.getElementById('pdfPages');
          if(box)box.innerHTML='<div class="muted" style="font-size:11px;line-height:1.7;padding:20px">In-app PDF viewer load nahi hua (internet chahiye). Upar <b>Open with…</b> ya <b>Download</b> se ReadEra / Drive me khol lo.</div>';
        }
      }
    }
  }catch(err){
    console.warn('previewFile',err);
    toast('File open nahi hui — Open with / Download try karo');
  }
};
window.closePreview=()=>{
  previewToken++;
  revokePreviewUrl();
  if(previewObserver){previewObserver.disconnect();previewObserver=null}
  if(previewPdf){try{previewPdf.destroy()}catch(_){}previewPdf=null}
  document.getElementById('previewModal').classList.remove('open');
  document.getElementById('previewBody').innerHTML='';
};

const dateChipEl=document.getElementById('dateChip');
if(dateChipEl)dateChipEl.textContent=dateText();
const menuBtnEl=document.getElementById('menuBtn');
if(menuBtnEl)menuBtnEl.onclick=()=>document.getElementById('sidebar').classList.toggle('open');
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>navigate(b.dataset.view));

function navigate(v){
  clearInterval(quizClockInterval);
  if(current==='camstudy' && v!=='camstudy')stopCamStudyCamera(false);
  current=v;
  document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.view===v));
  document.getElementById('sidebar').classList.remove('open');
  render();
}
function title(s){document.getElementById('viewTitle').textContent=s}
function stat(label,value,note){return `<div class="stat"><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-note">${note}</div></div>`}
function progress(label,done,total){let p=total?Math.round(done/total*100):0;return `<div class="progress-row"><div class="progress-meta"><span>${label}</span><span>${p}%</span></div><div class="bar"><span style="width:${p}%"></span></div></div>`}
function circleProgress(label,done,total,size){
  size=size||72;
  const p=total?Math.round(done/total*100):0;
  const r=(size/2)-6, c=2*Math.PI*r, dash=c*(p/100);
  return `<div class="hq-circle" style="--sz:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle class="hq-ring-bg" cx="${size/2}" cy="${size/2}" r="${r}" />
      <circle class="hq-ring-fg" cx="${size/2}" cy="${size/2}" r="${r}" style="stroke-dasharray:${dash} ${c};transform:rotate(-90deg);transform-origin:50% 50%" />
    </svg>
    <div class="hq-circle-val"><b>${p}%</b><small>${done}/${total||0}</small></div>
    <div class="hq-circle-label">${label}</div>
  </div>`;
}

function todayTasks(){
  // Include incomplete daily tasks from past days (carry-over / overdue)
  return db.tasks.filter(t => isDaily(t) && (t.date === today() || (!t.done && t.date < today())));
}
function totalMinutes(){return db.sessions.filter(s=>s.date===today()).reduce((a,s)=>a+s.minutes,0)}
function totalQuestionsToday(){
  let n = db.sessions.filter(s=>s.date===today()).reduce((a,s)=>a+(s.questions||0),0);
  // completed quiz attempts today
  for(const a of (db.quizAttempts||[])){
    if(a.date===today()) n += (a.total||0);
  }
  // in-progress quiz answers (not yet finished)
  if(activeQuiz && quizAnswers){
    const answered = Object.values(quizAnswers).filter(x=>x && (x.picked!==undefined)).length;
    n += answered;
  }
  // external / module practice log
  for(const p of (db.practiceLogs||[])){
    if(p.date===today()) n += (p.questions||0);
  }
  return n;
}
function examDate(){return db.settings.examDate||'2027-05-02'}
function examYear(){return String(examDate()).slice(0,4)}

function getCountdownParts(){
  const [y,m,d]=examDate().split('-').map(Number);
  const target=new Date(y,m-1,d,9,0,0);
  const diff=Math.max(0,target-new Date());
  return {
    diff,
    days:Math.floor(diff/864e5),
    hrs:Math.floor((diff%864e5)/36e5),
    mins:Math.floor((diff%36e5)/6e4),
    secs:Math.floor((diff%6e4)/1e3)
  };
}
function pad2(n){return String(n).padStart(2,'0')}
function fmtMMSS(sec){return `${pad2(Math.floor(sec/60))}:${pad2(sec%60)}`}

function countdown(){
  const {days,hrs,mins,secs}=getCountdownParts();
  const all=Object.values(db.chapters).flat(),total=all.length,left=all.filter(c=>!c.done).length,custom=!!db.settings.examDateSet;
  const dt=new Date(examDate()+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
  const pace=days>30&&total?`<div class="cd-note">Chapters left: <b>${left}</b> of ${total}. Aim for about <b>${(left/Math.max(Math.floor((days-30)/7),1)).toFixed(1)}</b> chapters/week to finish 30 days early.</div>`:'';
  return `<div class="card countdown">
    <div>
      <div class="eyebrow">NEET ${examYear()} LIVE COUNTDOWN • ${custom?'YOUR DATE':'TENTATIVE'}: ${dt}</div>
      <div class="flip-group">
        <div class="flip-unit"><div class="flip-val" id="cdDays">${pad2(days)}</div><div class="flip-lbl">DAYS</div></div>
        <div class="flip-unit"><div class="flip-val" id="cdHrs">${pad2(hrs)}</div><div class="flip-lbl">HRS</div></div>
        <div class="flip-unit"><div class="flip-val" id="cdMins">${pad2(mins)}</div><div class="flip-lbl">MINS</div></div>
        <div class="flip-unit"><div class="flip-val" id="cdSecs">${pad2(secs)}</div><div class="flip-lbl">SECS</div></div>
      </div>
      ${pace}
    </div>
    <div class="cd-set">
      <label class="eyebrow" for="examDateInput">EXAM DATE</label>
      <div class="actions" style="margin-top:6px">
        <input type="date" id="examDateInput" value="${examDate()}" style="width:auto">
        <button type="button" class="btn secondary" onclick="setExamDate()">Save</button>
      </div>
      <div class="muted" style="font-size:9px;margin-top:6px">Update once NTA releases the official bulletin.</div>
    </div>
  </div>`;
}

function startLiveCountdown(){
  clearInterval(clockInterval);
  clockInterval=setInterval(()=>{
    const elD=document.getElementById('cdDays');
    if(!elD)return;
    const {days,hrs,mins,secs}=getCountdownParts();
    elD.textContent=pad2(days);
    document.getElementById('cdHrs').textContent=pad2(hrs);
    document.getElementById('cdMins').textContent=pad2(mins);
    document.getElementById('cdSecs').textContent=pad2(secs);
  },1000);
}

window.setExamDate=()=>{
  const v=document.getElementById('examDateInput').value;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(v)){toast('Pick a valid date.');return}
  db.settings.examDate=v;db.settings.examDateSet=true;save();render();try{igrisSyncExamYear()}catch(_){}toast('Exam date saved.');
};

window.editRanks=()=>{
  const cur=prompt('Enter your Current Rank (e.g. 4 Lakh, 1.2 Lakh):',db.settings.currentRank||'4 Lakh');
  if(cur===null)return;
  const up=prompt('Enter your Upcoming Target Rank (e.g. 10k, 5k, AIR 500):',db.settings.upcomingRank||'10k');
  if(up===null)return;
  db.settings.currentRank=cur.trim()||'4 Lakh';
  db.settings.upcomingRank=up.trim()||'10k';
  save();render();toast('Rank targets updated.');
};

function backlogDueList(){
  const out=[];
  for(const sub of Object.keys(db.chapters)){
    for(const c of db.chapters[sub]){
      const revDone=['r1','r2','r3','r4','r5'].filter(k=>c.t&&c.t[k]).length;
      const isWeak=c.strength==='Weak'||(c.weakTopics&&c.weakTopics.trim());
      if(isWeak || (c.done && revDone===0)){
        const reason=isWeak?(c.weakTopics?`Weak: ${c.weakTopics}`:'Weak chapter'):'Completed • Rev 1 pending';
        out.push({sub,name:c.name,reason});
      }
    }
  }
  const have=new Set(out.map(x=>String(x.name).toLowerCase()));
  for(const o of mistakeInsights()){
    const weakN=Object.entries(o.types).filter(([k])=>WEAKISH_TYPES.includes(k)).reduce((a,[,n])=>a+n,0);
    const nm=String(o.chapter);
    if(weakN>=3&&!have.has(nm.toLowerCase())){
      out.push({sub:o.sub||'General',name:nm,reason:`${weakN} open mistakes • mostly ${o.topType}`});
      have.add(nm.toLowerCase());
    }
  }
  return out;
}

function dashboard(){
  title('Dashboard');
  let tasks=todayTasks(),done=tasks.filter(t=>t.done).length,mins=totalMinutes(),qCount=totalQuestionsToday();
  const curRank=esc(db.settings.currentRank||'4 Lakh'), upRank=esc(db.settings.upcomingRank||'10k');
  const dueList=backlogDueList().slice(0,5);
  const xp = db.xp || 0;
  const xpRank = getXpRank(xp);
  const nextR = nextXpRank(xp);
  const xpToNext = nextR ? Math.max(0, nextR.min - xp) : 0;
  return `<div class="hero">
    <div class="hero-row">
      <div>
        <div class="eyebrow">SYSTEM INITIALIZED • NEET ${examYear()}</div>
        <h1>Welcome back, 𓆩⚔️𓆪 Warrior 💙</h1>
        <p>Your mission is not to be perfect. Your mission is to show up, learn from errors, and make the next attempt better.</p>
      </div>
      <div class="rank-box">
        <div class="rank">
          <button type="button" class="rank-edit" title="Edit Ranks" onclick="editRanks()">✎</button>
          <small>CURRENT RANK</small>
          <b>${curRank}</b>
        </div>
        <div class="rank upcoming">
          <button type="button" class="rank-edit" title="Edit Ranks" onclick="editRanks()">✎</button>
          <small>UPCOMING RANK</small>
          <b>${upRank}</b>
        </div>
      </div>
    </div>
  </div>
  ${countdown()}
  ${dailyGoalsHTML()}
  ${streakStripHTML()}
  <div class="stats">
    ${stat('STREAK',streakLabel(),'6h focus or 60% missions daily')}
    ${stat('MISSIONS COMPLETED',`${done}/${tasks.length}`,'Today’s task progress')}
    ${stat('FOCUS TIME',`${Math.floor(mins/60)}h ${mins%60}m`,`${qCount} Qs logged today`)}
    ${stat('TOTAL XP 🌼',xp,`${xpRank.emoji} ${xpRank.title} · ${nextR ? xpToNext+' to '+nextR.title : 'Max rank'}`)}
  </div>
  <div class="two-col">
    <div>
      <div class="section-head"><h2>Today's Missions</h2><small>${dateText()}</small></div>
      <div class="card">
        ${tasks.length?tasks.map(t=>taskHTML(t)).join(''):'<div class="empty">No missions added yet. Create your first daily target.</div>'}
        <div class="actions" style="margin-top:12px"><button class="btn" onclick="navigate('missions')">Manage missions</button> <button class="btn secondary" onclick="shareDailyReport()">📲 Share today's report</button></div>
      </div>
    </div>
    <div>
      <div class="section-head"><h2>Quick Actions</h2><small>COMMAND SHORTCUTS</small></div>
      <div class="card">
        <div class="actions">
          <button class="btn" onclick="navigate('missions')">＋ Add mission</button>
          <button class="btn secondary" onclick="navigate('practice')">🩺 Practice & Quiz</button>
          <button class="btn secondary" onclick="navigate('aitutor')">✦ AI Tutor</button>
          <button class="btn secondary" onclick="navigate('vault')">🗂 Study Vault</button>
        </div>
      </div>
      ${quickLogHTML()}
      ${qsCardHTML()}
    </div>
  </div>
  <div class="section-head"><h2>Focus — last 7 days</h2><small>HOURS • deeper shade = more hours (5h · 10h marks)</small></div>
  <div class="card">${barChartHours(dayKeys(7).map(dayLabel),dayKeys(7).map(k=>db.sessions.filter(x=>x.date===k).reduce((a,x)=>a+x.minutes,0)))}</div>
  ${testCalHTML()}
  ${typeof window.habitsDashHTML==='function'?window.habitsDashHTML():''}
  <div class="section-head"><h2>Subject Progress</h2><small>CHAPTERS MARKED COMPLETE</small></div>
  <div class="card" style="margin-bottom:14px">${['Physics','Chemistry','Biology'].map(s=>{const arr=Array.isArray(db.chapters[s])?db.chapters[s]:[];return progress(s,arr.filter(c=>c.done).length,arr.length)}).join('')||'No chapters yet'}</div>
  ${revRadarRowHTML()}
  <div class="two-col" style="margin-top:14px">
    <div>
      <div class="section-head"><h2>Revision Due & Weak Backlog</h2><small>PRIORITY QUEUE</small></div>
      <div class="card">
        ${dueList.length?dueList.map(w=>`<div class="list-item"><div><b>${esc(w.name)}</b><div class="muted">${esc(w.sub)} • ${esc(w.reason)}</div></div><span class="tag gold">DUE</span></div>`).join(''):'<div class="empty">No weak or revision-due chapters flagged right now.</div>'}
        ${dueList.length?`<div class="actions" style="margin-top:10px"><button type="button" class="btn" onclick="generateWeakMissions()">＋ Auto missions from weak chapters</button></div>`:''}
      </div>
    </div>
    <div>
      <div class="section-head"><h2>Recent Activity</h2><small>LATEST RECORDS</small></div>
      <div class="card">${recentActivity()}</div>
    </div>
  </div>`;
}

function normalizeMissionType(t={}){
  if(t.missionType && MISSION_TYPES.includes(t.missionType))return t.missionType;
  const s=`${t.text||''} ${t.subject||''}`.toLowerCase();
  if(/\b(lec|lecture|class|video|oneshot|one shot)\b/.test(s))return 'Lecture';
  if(/\b(rev|revision|revise|notes|ncert|recall)\b/.test(s))return 'Revision';
  return 'Practice';
}

function missionTypeTagClass(mType){
  if(mType==='Practice')return 'tag blue';
  if(mType==='Revision')return 'tag gold';
  return 'tag purple';
}

window.startMissionFocus=(id, withCam)=>{
  const t=db.tasks.find(x=>x.id===id);
  const mins=parseInt(t?.focusMins,10);
  if(!t||!mins||mins<1){toast('Is mission ki focus duration set nahi hai.');return}
  pauseMissionClock();
  flushMissionSession();
  clearInterval(timerInterval);
  timerRunning=false;
  timerEndAt=0;
  resetMissionRun();
  timerMissionId=t.id;
  timerLabel=t.text;
  closeOngoingNotif();
  topBannerHidden=false;
  timerInitial=mins*60;
  timerSeconds=mins*60;
  // Prefill Cam Study subject from mission
  try{
    db.settings=db.settings||{};
    if(t.subject)db.settings.camStudySubject=t.subject;
    db.settings.camStudyTopic=String(t.text||'').slice(0,100);
    save();
  }catch(_){}
  if(withCam){
    navigate('camstudy');
    updateTimerDOM();
    // Start timer + Cam Study capture after view paints
    setTimeout(async()=>{
      try{if(!timerRunning)startTimer()}catch(_){}
      try{
        if(window.IGRISCAM&&typeof window.IGRISCAM.start==='function') await window.IGRISCAM.start();
        else toast('Cam Study module load nahi hua. Page refresh karke try karo.');
      }catch(e){toast((e&&e.message)||'Cam Study start fail')}
    },120);
    toast(`◉ Cam Study + mission · ${mins}m · "${t.text}"`);
  }else{
    navigate('focus');
    updateTimerDOM();
    toast(`Focus timer set to ${mins}m for "${t.text}" (bina camera)`);
  }
};
window.startMissionCamStudy=(id)=>startMissionFocus(id,true);


function taskHTML(t){
  const stage=t.stage||'today';
  const mType=normalizeMissionType(t);
  const tag=`<span class="${missionTypeTagClass(mType)}">${esc(mType)}</span>`;
  const sub=`<small>${esc(t.subject||'GENERAL')}</small>`;
  const del=`<button type="button" class="icon-btn" style="padding:2px 6px" onclick="deleteTask('${t.id}')">×</button>`;
  if(t.done){
    return `<label class="task done"><input type="checkbox" checked onchange="toggleTask('${t.id}',this.checked)"><span class="task-text">${esc(t.text)}</span>${tag}<span class="tag green">✅ ${esc(shortDate(t.doneAt||t.date))}</span>${sub}${del}</label>`;
  }
  if(stage==='open'||stage==='closed'){
    return `<div class="task"><span class="task-text">${esc(t.text)}</span>${tag}${sub}<button type="button" class="btn mini" title="Aaj ke daily mission me daalo" onclick="moveTask('${t.id}','today')">＋</button>${del}</div>`;
  }
  const dueDays = t.date < today() ? daysBetween(t.date, today()) : 0;
  const old = dueDays > 0
    ? `<span class="tag gold">${dueDays} day${dueDays>1?'s':''} due</span>`
    : '';
  const diff = (t.difficulty || 'medium').toLowerCase();
  const diffTag = `<span class="tag ${diff==='hard'?'red':diff==='easy'?'green':'blue'}">${diff==='hard'?'Hard':diff==='easy'?'Easy':'Med'} · ${XP_DIFFICULTY[diff]||15}XP</span>`;
  const rem=t.reminderAt?`<span class="reminder-chip">⏰ ${esc(formatReminderLabel(t.reminderAt))}${t.reminded?' • Sent':''}</span>`:'';
  const remActions=t.reminderAt?`<button type="button" class="icon-btn" style="padding:2px 6px;font-size:10px" title="Snooze 10m" onclick="snoozeTaskReminder('${t.id}',10)">+10m</button><button type="button" class="icon-btn" style="padding:2px 6px;font-size:10px" title="Clear reminder" onclick="clearTaskReminder('${t.id}')">🔕</button>`:'';
  const fBtn=t.focusMins?`<button type="button" class="btn secondary" style="padding:2px 7px;font-size:10px" onclick="startMissionFocus('${t.id}')" title="Bina camera focus">▶ ${t.focusMins}m</button>`:'';
  const camBtn=t.focusMins?`<button type="button" class="btn" style="padding:2px 7px;font-size:10px" onclick="startMissionCamStudy('${t.id}')" title="Cam Study + mission timer">◉ Cam</button>`:'';
  const lectureOpen=t.lectureHQLink?`<button type="button" class="btn secondary mini" style="padding:2px 7px;font-size:10px" onclick="openLectureMission('${t.id}')">▶ Open HQ</button>`:'';
  const back=`<button type="button" class="icon-btn" style="padding:2px 6px;font-size:10px" title="Closed list me wapas" onclick="moveTask('${t.id}','closed')">↩</button>`;
  return `<label class="task"><input type="checkbox" onchange="toggleTask('${t.id}',this.checked)"><span class="task-text">${esc(t.text)}</span>${tag}${diffTag}${old}${rem}${remActions}${fBtn}${camBtn}${lectureOpen}${sub}${back}${del}</label>`;
}

function groupedMissionsHTML(list,emptyMsg){
  if(!list.length)return `<div class="empty">${emptyMsg}</div>`;
  const subs=['Physics','Chemistry','Biology'];
  const subIcons={Physics:'⚛',Chemistry:'⚗',Biology:'🧬'};
  const blocks=subs.map(sub=>{
    const subItems=list.filter(t=>(t.subject||'General').toLowerCase()===sub.toLowerCase());
    if(!subItems.length)return '';
    return `<div class="sub-group-box">
      <div class="sub-group-head">
        <span class="sub-group-title">${subIcons[sub]} ${sub}</span>
        <span class="tag blue">${subItems.length}</span>
      </div>
      <div class="type-blocks-grid">
        ${MISSION_TYPES.map(mType=>{
          const items=subItems.filter(t=>normalizeMissionType(t)===mType);
          return `<div class="type-block">
            <div class="type-block-head"><span>${mType}</span><span>${items.length}</span></div>
            ${items.length?items.map(t=>taskHTML(t)).join(''):`<div class="muted" style="font-size:10px;padding:6px 0">No ${mType.toLowerCase()}</div>`}
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }).join('');

  const otherItems=list.filter(t=>!subs.some(s=>(t.subject||'General').toLowerCase()===s.toLowerCase()));
  const otherHtml=otherItems.length?`<div class="sub-group-box">
    <div class="sub-group-head">
      <span class="sub-group-title">📌 General / Other</span>
      <span class="tag gold">${otherItems.length}</span>
    </div>
    <div class="type-blocks-grid">
      ${MISSION_TYPES.map(mType=>{
        const items=otherItems.filter(t=>normalizeMissionType(t)===mType);
        return `<div class="type-block">
          <div class="type-block-head"><span>${mType}</span><span>${items.length}</span></div>
          ${items.length?items.map(t=>taskHTML(t)).join(''):`<div class="muted" style="font-size:10px;padding:6px 0">No ${mType.toLowerCase()}</div>`}
        </div>`;
      }).join('')}
    </div>
  </div>`:'';

  return blocks+otherHtml;
}

function recentActivity(){let items=[...db.sessions.map(x=>({date:x.date,text:`Focus session • ${x.subject} • ${x.minutes} min${x.questions?' • '+x.questions+' Qs':''}`})),...db.tests.map(x=>({date:x.date,text:`Mock test • ${x.name} • ${x.score} marks`})),...(db.quizAttempts||[]).map(x=>({date:x.date,text:`Quiz (${x.chapter}) • ${x.score}/${x.total} (${x.accuracy}%)`})),...allRevs().slice(0,5).map(x=>({date:x.date,text:`Revision • ${x.chapter} (${x.kind})`}))].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);return items.length?items.map(x=>`<div class="list-item"><span>${esc(x.text)}</span><span class="muted">${x.date}</span></div>`).join(''):'<div class="empty">Your activity will appear here as you use IGRIS.</div>'}
function tabsHTML(cur,open,closed,fn){return `<div class="tabs"><button type="button" class="tab ${cur==='open'?'active':''}" onclick="${fn}('open')">Open <b>${open}</b></button><button type="button" class="tab ${cur==='closed'?'active':''}" onclick="${fn}('closed')">Closed <b>${closed}</b></button></div>`}

function suggestMissionSubject(txt=''){
  const s=txt.toLowerCase();
  if(/\b(nlm|kinematics|projectile|friction|work power|rotational|gravitation|shm|wave|electrostatics|capacitor|current electricity|magnetism|emi|ac|optics|ray optics|wave optics|modern physics|atom|nuclei|semiconductor|vector|unit)\b/.test(s))return 'Physics';
  if(/\b(mole|stoichiometry|atomic|thermodynamics|equilibrium|electrochemistry|kinetics|chemical bonding|coordination|organic|aldehyde|ketone|carboxylic|amine|haloalkane|alcohol|phenol|biomolecule|iupac|isomerism|periodic|solution|physical chem|inorganic)\b/.test(s))return 'Chemistry';
  if(/\b(cell|mitosis|meiosis|genetics|dna|rna|transcription|translation|evolution|reproduction|human physiology|digestion|breathing|circulation|excretion|neural|endocrine|plant physiology|photosynthesis|respiration|ecology|biodiversity|biotech|microbe|human health|ncert|morphology|anatomy)\b/.test(s))return 'Biology';
  return null;
}

function suggestMissionType(txt=''){
  const s=txt.toLowerCase();
  if(/\b(lec|lecture|class|video|oneshot|one shot)\b/.test(s))return 'Lecture';
  if(/\b(rev|revision|revise|notes|ncert|recall)\b/.test(s))return 'Revision';
  if(/\b(mcq|pyq|dpp|practice|question|numerical|test)\b/.test(s))return 'Practice';
  return null;
}

window.onMissionDescInput=el=>{
  const sel=document.querySelector('#taskForm select[name="subject"]');
  if(sel && sel.dataset.manual!=='1'){
    const hit=suggestMissionSubject(el.value);
    if(hit)sel.value=hit;
  }
  const typeSel=document.querySelector('#taskForm select[name="missionType"]');
  if(typeSel && typeSel.dataset.manual!=='1'){
    const tHit=suggestMissionType(el.value);
    if(tHit)typeSel.value=tHit;
  }
};

function missionTabsHTML(counts){
  const tabs=[['closed','🔐 Closed'],['today','Today'],['done','✅ Done']];
  return `<div class="tabs three">${tabs.map(([k,l])=>`<button type="button" class="tab ${missionTab===k?'active':''}" onclick="setMissionTab('${k}')">${l} <b>${counts[k]}</b></button>`).join('')}</div>`;
}

function migrateOpenMissionsToClosed(){
  let n=0;
  for(const t of (db.tasks||[])){
    if(!t.done && t.stage==='open'){ t.stage='closed'; n++; }
  }
  if(n) save();
  return n;
}

function missions(){
  title('Daily Missions');
  migrateOpenMissionsToClosed();
  const tdy=today();
  const lists={
    closed:db.tasks.filter(t=>(t.stage==='closed'||t.stage==='open')&&!t.done),
    today:db.tasks.filter(t=>isDaily(t)&&(!t.done||(t.doneAt||t.date)===tdy)).sort((a,b)=>a.date.localeCompare(b.date)),
    done:db.tasks.filter(t=>t.done).sort((a,b)=>(b.doneAt||b.date).localeCompare(a.doneAt||a.date))
  };
  if(!['closed','today','done'].includes(missionTab)) missionTab='closed';
  const counts={closed:lists.closed.length,today:lists.today.filter(t=>!t.done).length,done:lists.done.length};
  const tt=todayTasks(),td=tt.filter(t=>t.done).length,list=lists[missionTab];
  const heads={closed:'🔐 Closed — queue',today:'Today — daily missions',done:'✅ Done'};
  const hints={
    closed:'Upcoming targets yahan. ＋ dabao → aaj ke daily mission (Today) me add ho jayega.',
    today:'Aaj ke missions. ✅ tick karo → Done list me date ke saath chala jayega.',
    done:'Complete hue missions, date ke saath. Untick karoge to wapas Today me aa jayega.'
  };
  const empty={
    closed:'Closed list khali hai. Upar se naya mission deploy karo.',
    today:'Aaj ka koi mission nahi. Deploy se add karo (streak ke liye zaruri hai 🔥).',
    done:'Abhi koi done mission nahi. Today me ✅ tick karo.'
  }[missionTab];
  const notifyStatus=('Notification' in window)?Notification.permission:'unsupported';
  const addTo=missionTab==='done'?'closed':missionTab;
  const opt=(v,l)=>'<option value="'+v+'" '+(addTo===v?'selected':'')+'>'+l+'</option>';
  const weakN=(typeof weakRadarList==='function')?weakRadarList(20).length:0;
  const openMist=(db.mistakes||[]).filter(m=>!m.closed).length;
  const totalAll=Math.max(1, counts.closed+counts.today+counts.done);

  // upcoming tests (next 5)
  const upTests=(db.upcomingTests||[]).slice().filter(t=>t.date&&t.date>=tdy).sort((a,b)=>String(a.date).localeCompare(String(b.date))||String(a.time||'').localeCompare(String(b.time||''))).slice(0,5);
  const upTestsHTML = upTests.length ? `<div class="card mb-tests-card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>📝 Upcoming tests</h3><small>SYLLABUS · PLAN</small></div>
    <div class="mb-tests-list">${upTests.map(t=>{
      const syl=String(t.syllabus||t.note||'').trim();
      return `<div class="mb-test-row">
        <div><b>${esc(t.name||'Test')}</b><div class="muted" style="font-size:10px;margin-top:3px">${esc(t.date)}${t.time?' · '+esc(t.time):''}${t.subject?' · '+esc(t.subject):''}</div>
        ${syl?`<div class="mb-test-syl">${esc(syl.slice(0,140))}${syl.length>140?'…':''}</div>`:''}
        </div>
        <div class="actions" style="flex-shrink:0">
          <button type="button" class="btn secondary mini" onclick="missionFromUpcomingTest('${t.id}')">＋ Mission</button>
          <button type="button" class="btn ghost mini" onclick="navigate('testcenter')">Open</button>
        </div>
      </div>`;
    }).join('')}</div>
    <div class="actions" style="margin-top:8px"><button type="button" class="btn secondary mini" onclick="navigate('testcenter')">Saare tests → Test Center</button></div>
  </div>` : `<div class="card mb-tests-card" style="margin-bottom:14px"><div class="section-head" style="margin-top:0"><h3>📝 Upcoming tests</h3><small>EMPTY</small></div><p class="muted" style="font-size:12px;margin:0">Koi upcoming test nahi. Test Center se schedule karo, yahan syllabus + mission add dikhega.</p><div class="actions" style="margin-top:8px"><button type="button" class="btn secondary mini" onclick="navigate('testcenter')">Open Test Center</button></div></div>`;

  const deployModal = showMissionDeploy ? `
  <div class="hq-modal" onclick="if(event.target===this){showMissionDeploy=false;render()}">
    <div class="hq-modal-card mb-deploy-modal">
      <div class="hq-detail-head">
        <div>
          <div class="hq-eyebrow">MISSION DEPLOY</div>
          <h2 class="hq-glow-title" style="font-size:22px">Deploy a new mission</h2>
        </div>
        <button type="button" class="icon-btn" onclick="showMissionDeploy=false;render()">×</button>
      </div>
      <form id="taskForm">
        <div class="field"><label>TASK DESCRIPTION</label><input name="text" placeholder="e.g. Redox rxn lec -02 / 30 MCQs" oninput="onMissionDescInput(this)" required autofocus></div>
        <div class="form-grid">
          <div class="field"><label>SUBJECT</label><select name="subject" onchange="this.dataset.manual='1'"><option>General</option><option>Physics</option><option>Chemistry</option><option>Biology</option></select></div>
          <div class="field"><label>MISSION TYPE</label><select name="missionType"><option>Practice</option><option>Revision</option><option>Lecture</option></select></div>
        </div>
        <div class="form-grid">
          <div class="field"><label>DIFFICULTY (XP)</label><select name="difficulty"><option value="easy">Easy · 10 XP</option><option value="medium" selected>Medium · 15 XP</option><option value="hard">Hard · 20 XP</option></select></div>
          <div class="field"><label>FOCUS DURATION (MINS)</label><input name="focusMins" type="number" min="1" max="720" placeholder="e.g. 45"></div>
        </div>
        <div class="form-grid">
          <div class="field"><label>REMINDER TIME (OPTIONAL)</label><input type="datetime-local" name="reminderAt"></div>
          <div class="field"><label>ADD TO</label><select name="stage">${opt('closed','🔐 Closed (queue)')}${opt('today','Today (daily mission)')}</select></div>
        </div>
        <div class="actions" style="margin-top:8px">
          <button type="submit" class="btn">＋ Add mission</button>
          <button type="button" class="btn secondary" onclick="requestBrowserNotifyPermission()">🔔 Top Alert (${esc(notifyStatus)})</button>
          <button type="button" class="btn ghost" onclick="showMissionDeploy=false;render()">Cancel</button>
        </div>
      </form>
      <p class="muted" style="font-size:10px;line-height:1.6;margin-top:12px">Flow: 🔐 Closed → Today → Done · Practice / Revision / Lecture</p>
    </div>
  </div>` : '';

  return `<div class="section-head"><h2>Mission Board</h2><small>${dateText()} • ${td}/${tt.length} TODAY</small></div>
  <div class="hq-circles" style="margin-bottom:14px">
    ${circleProgress('Today', td, Math.max(1,tt.length), 80)}
    ${circleProgress('Queue', counts.closed, totalAll, 80)}
    ${circleProgress('Done', counts.done, totalAll, 80)}
  </div>
  <div class="mb-track-row">
    <span class="hq-pill">⚔ Today ${td}/${tt.length}</span>
    <span class="hq-pill">🔐 Queue ${counts.closed}</span>
    <span class="hq-pill">✅ Done ${counts.done}</span>
    <span class="hq-pill">🎯 Weak ${weakN}</span>
    <span class="hq-pill">✧ Mistakes ${openMist}</span>
  </div>
  <div class="actions" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
    <button type="button" class="btn" onclick="showMissionDeploy=true;render()">＋ Deploy / Add mission</button>
    <button type="button" class="btn secondary" onclick="generateWeakMissions()">⚔ Weak → missions</button>
    <button type="button" class="btn secondary" onclick="navigate('subjects')">📊 HQ tracker</button>
    <button type="button" class="btn secondary" onclick="navigate('mistakes')">✧ Analysis</button>
  </div>
  ${upTestsHTML}
  <div class="card mb-board-card">
    <h3>${heads[missionTab]}</h3>
    ${missionTabsHTML(counts)}
    <p class="muted" style="font-size:10px;line-height:1.55;margin:0 0 10px">${hints[missionTab]}</p>
    ${groupedMissionsHTML(list,empty)}
    <div style="margin-top:14px;display:flex;gap:16px;flex-wrap:wrap;align-items:center">
      ${circleProgress("Today done", td, Math.max(1,tt.length), 72)}
      <div class="muted" style="font-size:11px;line-height:1.6;max-width:280px">Deploy form popup me khulta hai — board clean rehta hai.</div>
    </div>
  </div>
  ${deployModal}`;
}


window.hqAddLectureMission=(payload)=>{
  if(!payload)return;
  const todayDate=today();
  db.tasks=db.tasks||[];
  const exists=db.tasks.find(t=>!t.done&&t.date===todayDate&&t.lectureHQLink&&String(t.lectureHQLink.lectureId)===String(payload.lectureId)&&t.lectureHQLink.source===payload.source);
  if(exists){toast('Lecture already added to today');return}
  const chapter=(db.chapters[payload.subject==='Biology'?'Biology':payload.subject==='Physics'?'Physics':'Chemistry']||[]).find(c=>c.id===payload.chapterId);
  db.tasks.push({
    id:crypto.randomUUID(),date:todayDate,stage:'today',text:`Lecture: ${payload.title||'Untitled'}`,
    subject:payload.subject||'Physics',missionType:'Lecture',difficulty:'medium',done:false,focusMins:0,source:'lecture-hq',
    lectureHQLink:{lectureId:payload.lectureId,source:payload.source||'custom',subject:payload.subject||'Physics',
      chapter:payload.chapter||'',chapterId:payload.chapterId||'',category:payload.category||'oneshot',branch:chapter&&chapter.branch||''}
  });
  save();toast('Added to today’s Daily Mission ✅');render();
};

window.openLectureMission=(taskId)=>{
  const task=(db.tasks||[]).find(t=>t.id===taskId);
  const link=task&&task.lectureHQLink;
  if(!link){toast('Lecture link unavailable');return}
  const sub=String(link.subject||'Physics');
  let tab=sub==='Biology'?'Biology':sub==='Physics'?'Physics':(link.branch||'Physical');
  const cfg=TRACK[tab];
  if(!cfg){toast('Subject HQ mapping unavailable');return}
  const chapters=db.chapters[cfg.sub]||[];
  const chapter=chapters.find(c=>c.id===link.chapterId)||chapters.find(c=>String(c.name||'').toLowerCase()===String(link.chapter||'').toLowerCase()&&(!cfg.branch||c.branch===cfg.branch));
  if(!chapter){toast('Chapter not found in Subject HQ');navigate('subjects');return}
  trackTab=tab;hqFocusChapterId=chapter.id;
  navigate('subjects');
  if(window.IGRIS_LECTURES){
    IGRIS_LECTURES.setTab(link.category||'oneshot');
    IGRIS_LECTURES.play(link.lectureId,link.source||'custom');
  }
};

window.generateWeakMissions=()=>{
  const weak=backlogDueList().slice(0,5);
  if(!weak.length){toast('No weak / rev-pending chapters found.');return}
  let n=0;
  for(const w of weak){
    const text=`${w.name}: 20 MCQ + short revision`;
    const exists=db.tasks.some(t=>!t.done&&isDaily(t)&&t.date===today()&&String(t.text||'').includes(w.name));
    if(exists)continue;
    db.tasks.push({
      id:crypto.randomUUID(),
      date:today(),
      text,
      subject:w.sub||'General',
      stage:'today',
      missionType:'Practice',
      done:false,
      focusMins:45,
      source:'weak-auto'
    });
    n++;
  }
  save();
  missionTab='today';
  render();
  toast(n?`${n} weak-chapter mission(s) added for today.`:'Already queued for today.');
  if(n)navigate('missions');
};

function branchOf(c){if(c.branch)return c.branch;const i=NEET_SYLLABUS.Chemistry.findIndex(n=>n.toLowerCase()===c.name.trim().toLowerCase());return i<0||i<10?'Physical':i<16?'Inorganic':'Organic'}
function tabChapters(cfg){return(db.chapters[cfg.sub]||[]).filter(c=>!cfg.branch||branchOf(c)===cfg.branch)}
function shortDate(d){return new Date(d+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
function getTrackCustom(tab){
  try{
    db.settings=db.settings||{};
    db.settings.customTrackCols=db.settings.customTrackCols||{};
    return db.settings.customTrackCols[tab]||null;
  }catch(_){return null}
}
function effectiveTrackCfg(tab){
  const base=TRACK[tab]||TRACK.Physics;
  const custom=getTrackCustom(tab);
  if(!custom) return {...base, cols:(base.cols||[]).map(x=>[...x]), rev:base.rev};
  const cols=Array.isArray(custom.cols)&&custom.cols.length
    ? custom.cols.map(x=>[String(x[0]),String(x[1])])
    : (base.cols||[]).map(x=>[...x]);
  let rev=Number.isFinite(+custom.rev)?Math.min(10,Math.max(0,+custom.rev)):base.rev;
  return {...base, cols, rev};
}
function ensureTrackCustom(tab){
  db.settings=db.settings||{};
  db.settings.customTrackCols=db.settings.customTrackCols||{};
  if(!db.settings.customTrackCols[tab]){
    const base=TRACK[tab]||TRACK.Physics;
    db.settings.customTrackCols[tab]={cols:(base.cols||[]).map(x=>[...x]), rev:base.rev};
  }
  return db.settings.customTrackCols[tab];
}
function trackCols(cfg){
  const cols=cfg&&cfg.cols?cfg.cols:[];
  const rev=cfg&&Number.isFinite(+cfg.rev)?+cfg.rev:0;
  return[['done','Done',0],...cols.map(([k,l])=>[k,l,0]),...Array.from({length:rev},(_,i)=>['r'+(i+1),'Rev '+(i+1),1])];
}
function slugTrackColKey(label){
  const s=String(label||'').toLowerCase().replace(/[^a-z0-9]+/g,'').slice(0,18);
  return 'x_'+(s||'col')+'_'+Date.now().toString(36).slice(-4);
}
window.openTrackColsEditor=()=>{showTrackColsEditor=true;keepScroll(render)};
window.closeTrackColsEditor=()=>{showTrackColsEditor=false;keepScroll(render)};
window.addTrackCol=()=>{
  const name=prompt('New column name (e.g. KPP, Allen Module, Error Book):');
  if(!name||!name.trim())return;
  const tab=trackTab;
  const custom=ensureTrackCustom(tab);
  const key=slugTrackColKey(name.trim());
  custom.cols.push([key, name.trim()]);
  save();keepScroll(render);toast('Column added: '+name.trim());
};
window.renameTrackCol=idx=>{
  const tab=trackTab;
  const custom=ensureTrackCustom(tab);
  const cur=custom.cols[idx];
  if(!cur)return;
  const name=prompt('Rename column:', cur[1]);
  if(!name||!name.trim()||name.trim()===cur[1])return;
  custom.cols[idx]=[cur[0], name.trim()];
  save();keepScroll(render);toast('Renamed to '+name.trim());
};
window.deleteTrackCol=idx=>{
  const tab=trackTab;
  const custom=ensureTrackCustom(tab);
  const cur=custom.cols[idx];
  if(!cur)return;
  if(!confirm('Remove column "'+cur[1]+'"? Tick data stays in storage but column will hide.'))return;
  custom.cols.splice(idx,1);
  save();keepScroll(render);toast('Column removed');
};
window.moveTrackCol=(idx,dir)=>{
  const tab=trackTab;
  const custom=ensureTrackCustom(tab);
  const j=idx+dir;
  if(j<0||j>=custom.cols.length)return;
  const t=custom.cols[idx];custom.cols[idx]=custom.cols[j];custom.cols[j]=t;
  save();keepScroll(render);
};
window.setTrackRev=val=>{
  const tab=trackTab;
  const custom=ensureTrackCustom(tab);
  const n=Math.min(10,Math.max(0, parseInt(val,10)||0));
  custom.rev=n;
  save();keepScroll(render);toast('Revision columns: '+n);
};
window.resetTrackCols=()=>{
  if(!confirm('Reset columns for this subject to default?'))return;
  db.settings=db.settings||{};
  db.settings.customTrackCols=db.settings.customTrackCols||{};
  delete db.settings.customTrackCols[trackTab];
  save();keepScroll(render);toast('Columns reset to default');
};
function trackColsEditorHTML(cfg){
  if(!showTrackColsEditor) return '';
  const custom=getTrackCustom(trackTab);
  const cols=(custom&&custom.cols)||cfg.cols||[];
  const rev=(custom&&Number.isFinite(+custom.rev))?+custom.rev:cfg.rev;
  return `<div class="card" style="margin-bottom:12px;border-color:rgba(227,59,75,.35)">
    <div class="section-head" style="margin-top:0">
      <h3 style="margin:0">Matrix columns · ${esc(cfg.label||trackTab)}</h3>
      <button type="button" class="btn secondary" style="padding:4px 10px" onclick="closeTrackColsEditor()">Close</button>
    </div>
    <p class="muted" style="font-size:11px;margin:0 0 10px;line-height:1.55">Add / rename / reorder property columns for this subject. Ticks stay linked per chapter. Done + Rev columns are fixed; only middle properties are editable.</p>
    <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
      ${cols.map((c,i)=>`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <span class="tag" style="min-width:28px;text-align:center">${i+1}</span>
        <b style="font-size:12px;min-width:120px;flex:1">${esc(c[1])}</b>
        <button type="button" class="btn secondary" style="padding:4px 8px" onclick="moveTrackCol(${i},-1)" title="Move up">↑</button>
        <button type="button" class="btn secondary" style="padding:4px 8px" onclick="moveTrackCol(${i},1)" title="Move down">↓</button>
        <button type="button" class="btn secondary" style="padding:4px 8px" onclick="renameTrackCol(${i})">Edit</button>
        <button type="button" class="btn danger" style="padding:4px 8px" onclick="deleteTrackCol(${i})">Delete</button>
      </div>`).join('') || '<div class="empty">No property columns — add one.</div>'}
    </div>
    <div class="actions" style="margin-bottom:10px">
      <button type="button" class="btn" onclick="addTrackCol()">＋ Add column</button>
      <button type="button" class="btn secondary" onclick="resetTrackCols()">Reset defaults</button>
    </div>
    <div class="field" style="max-width:220px;margin:0">
      <label>REVISION COLUMNS (0–10)</label>
      <input type="number" min="0" max="10" value="${rev}" onchange="setTrackRev(this.value)">
    </div>
  </div>`;
}

window.setStrengthFilter=f=>{strengthFilter=f;render()};
window.updateChapterStrength=(sub,id,val)=>{
  const c=(db.chapters[sub]||[]).find(x=>x.id===id);
  if(c){c.strength=val;save();keepScroll(render);toast(`Marked as ${val}`)}
};
window.updateWeakTopics=(sub,id,val)=>{
  const c=(db.chapters[sub]||[]).find(x=>x.id===id);
  if(c){c.weakTopics=val.trim();save()}
};

function hqArg(v){return JSON.stringify(v).replace(/'/g,'\\u0027')}
function hqNormChapter(s){
  return String(s||'').replace(/^topic\s*·\s*/i,'').replace(/[—–]/g,'-').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
}
function hqSheetBelongsToChapter(sheet, chapterName){
  const sn=hqNormChapter(sheet.chapter), cn=hqNormChapter(chapterName);
  if(sn===cn || hqNormChapter(sheet.book)===cn) return true;
  if(hqNormChapter(sheet.book)===hqNormChapter('Classification and Periodicity') &&
     (cn===hqNormChapter('Classification of Elements and Periodicity') || cn===hqNormChapter('Classification of Elements and Periodicity in Properties') || cn===hqNormChapter('Classification and Periodicity'))) return true;
  const key=String(sheet.dataKey||sheet.id||'').toLowerCase();
  if(key.includes('bio_soa_allen_topic_') || key.includes('bio_soa_allen_all') || key.includes('bio-allen-soa-'))
    return cn===hqNormChapter('Structural Organisation in Animals');
  if(key.includes('chem_periodic_topic_'))
    return cn===hqNormChapter('Classification of Elements and Periodicity') || cn===hqNormChapter('Classification of Elements and Periodicity in Properties') || cn===hqNormChapter('Classification and Periodicity');
  return false;
}
function hqPracticeLogSectionHTML(focus, subject){
  const sub=['Physical','Inorganic','Organic'].includes(subject)?'Chemistry':subject;
  const sheets=(typeof PRACTICE_SHEET_CATALOG!=='undefined'?PRACTICE_SHEET_CATALOG:[]).filter(s=>s.subject===sub&&hqSheetBelongsToChapter(s,focus.name));
  const logs=(db.practiceLogs||[]).filter(p=>p&&p.subject===sub&&hqNormChapter(p.chapter)===hqNormChapter(focus.name));
  const targets=(db.practiceTargets||[]).filter(t=>t&&t.subject===sub&&hqNormChapter(t.chapter)===hqNormChapter(focus.name));
  const sourceKeys=[...new Set([...targets.map(t=>t.source),...logs.map(p=>p.source)])].filter(Boolean);
  const progressRows=sourceKeys.map(source=>{
    const target=getPracticeTarget(sub,source,focus.name);
    const done=(db.practiceLogs||[]).filter(p=>p.subject===sub&&p.source===source&&hqNormChapter(p.chapter)===hqNormChapter(focus.name)).reduce((n,p)=>n+(+p.questions||0),0);
    const total=target?Math.max(0,+target.total||0):0;
    return `<div class="list-item" style="align-items:center"><div style="min-width:0;flex:1"><b>${esc(source)}</b>${window.igSourceExtra?igSourceExtra(sub,source,focus.name):''}<div class="muted" style="font-size:10px">${total?`${done} / ${total} Q · ${Math.max(0,total-done)} remaining`:`${done} Q logged · total not set`}</div>${total?`<div class="bar" style="margin-top:5px;max-width:220px"><span style="width:${Math.min(100,Math.round(done/Math.max(1,total)*100))}%"></span></div>`:''}</div><button type="button" class="btn secondary mini" onclick='hqAddPracticeLog(${hqArg(sub)},${hqArg(source)},${hqArg(focus.name)},${hqArg(total||"")})'>＋ Log</button></div>`;
  }).join('');
  const sheetRows=sheets.map(sheet=>{
    const atts=(db.quizAttempts||[]).filter(q=>q.sheetId===sheet.id);
    const loggedSource=`Sheet · ${sheet.book} — ${sheet.chapter}`;
    const target=getPracticeTarget(sub,loggedSource,focus.name);
    const logged=(db.practiceLogs||[]).filter(p=>p.subject===sub&&p.source===loggedSource&&hqNormChapter(p.chapter)===hqNormChapter(focus.name)).reduce((n,p)=>n+(+p.questions||0),0);
    const total=target?Math.max(0,+target.total||0):(+sheet.count||0);
    const acc=atts.length?Math.round(atts.reduce((n,q)=>n+(+q.accuracy||0),0)/atts.length):0;
    const label=String(sheet.chapter||'').replace(/^Topic\s*·\s*/i,'');
    return `<div class="sub-group-box" style="margin:7px 0;padding:10px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div style="min-width:0"><b style="font-size:11px">${esc(sheet.book)} · ${esc(label)}</b><div class="muted" style="font-size:10px">${total?`${logged} / ${total} logged · ${Math.max(0,total-logged)} left`:`${sheet.count||0} Q total`} · ${atts.length?`${atts.length} quiz attempt${atts.length===1?'':'s'} · ${acc}% avg acc`:'Not attempted'}</div></div><button type="button" class="btn secondary mini" onclick='hqAddPracticeLog(${hqArg(sub)},${hqArg(loggedSource)},${hqArg(focus.name)},${hqArg(total||sheet.count||"")})'>＋ Log</button></div>${total?`<div class="bar" style="margin-top:6px"><span style="width:${Math.min(100,Math.round(logged/Math.max(1,total)*100))}%"></span></div>`:''}</div>`;
  }).join('');
  return `<div class="section-head" style="margin:14px 0 8px"><h3>Practice Log & Sheets</h3><small>${sheets.length} SHEETS · ${sourceKeys.length} TRACKED</small></div><div class="card" style="padding:11px">
    ${sheetRows||'<div class="muted" style="font-size:11px;margin-bottom:8px">Is chapter ke liye catalog sheet nahi mili.</div>'}
    ${progressRows?`<div class="section-head" style="margin:10px 0 4px"><h3>Tracked sources</h3><small>LOGGED PROGRESS</small></div>${progressRows}`:'<div class="muted" style="font-size:11px;margin:8px 0">Practice Log me is chapter ka source abhi tracked nahi hai.</div>'}
    <button type="button" class="btn" style="margin-top:8px" onclick='hqAddPracticeLog(${hqArg(sub)},${hqArg("Chapter practice")},${hqArg(focus.name)},${hqArg("")})'>＋ Add practice log</button>
  </div>`;
}
window.hqAddPracticeLog=(subject,source,chapter,total)=>{
  subject=['Physical','Inorganic','Organic'].includes(subject)?'Chemistry':subject;
  db.customPracticeSources=db.customPracticeSources||{Physics:[],Chemistry:[],Biology:[]};
  db.customPracticeSources[subject]=db.customPracticeSources[subject]||[];
  if(source&&!((PRACTICE_SOURCES[subject]||[]).includes(source))&&!db.customPracticeSources[subject].includes(source)){
    db.customPracticeSources[subject].push(source);save();
  }
  practiceLogSubject=subject; practiceLogPrefill={subject,source,chapter,total}; showPracticeLogForm=true; navigate('practicelog');
};

function subjects(){
  title('Subject HQ');
  chapterMigrate();chapterFixNames();
  try{if(window.IGRIS_LECTURES)IGRIS_LECTURES.ensureLoaded()}catch(_){}
  const cfg=effectiveTrackCfg(trackTab),cols=trackCols(cfg),allList=tabChapters(cfg),doneN=allList.filter(c=>c.done).length;
  const list=strengthFilter==='All'?allList:allList.filter(c=>(c.strength||'Medium')===strengthFilter);
  const cnt=k=>allList.filter(c=>k==='done'?c.done:(c.t||{})[k]).length;
  const weakCount=allList.filter(c=>c.strength==='Weak').length;
  const subName=cfg.sub||trackTab;
  let ovDone=0,ovTotal=0;
  for(const k of TRACK_ORDER){const L=tabChapters(TRACK[k]);ovTotal+=L.length;ovDone+=L.filter(c=>c.done).length}
  const anSub = (subName==='Physics'||subName==='Biology')?subName:(cfg.branch? 'Chemistry' : (['Physical','Inorganic','Organic'].includes(trackTab)?'Chemistry':subName));
  const anList=(typeof NEET_ANALYSIS!=='undefined'&&NEET_ANALYSIS[anSub])?NEET_ANALYSIS[anSub]:[];
  db.analysisDone=db.analysisDone||{};
  let anTopics=0,anDone=0;
  anList.forEach(b=>b.topics.forEach(([t])=>{anTopics++;if(db.analysisDone[analysisDoneKey(anSub,b.ch,t)])anDone++}));
  const vaultAll=db.vault||[];
  const vaultSubCount=vaultAll.filter(v=>v.subject===subName||(anSub==='Chemistry'&&v.subject==='Chemistry')).length;
  const focus=hqFocusChapterId?(allList.find(c=>c.id===hqFocusChapterId)||(db.chapters[cfg.sub]||[]).find(c=>c.id===hqFocusChapterId)||null):null;
  const strengthColor=st=>st==='Weak'?'#fb7185':st==='Strong'?'#34d399':'#fbbf24';
  if(!hqPanelTab) hqPanelTab='cards';

  const cardsHTML=list.length?`<div class="hq-cards">${list.map((c,i)=>{
    const st=c.strength||'Medium';
    const ticks=cols.filter(([k])=>k!=='done'&&(c.t||{})[k]).length;
    const maxT=cols.filter(([k])=>k!=='done').length;
    const matN=vaultAll.filter(v=>(v.chapter||'')===c.name&&(v.subject===subName||v.subject===anSub||v.subject==='Chemistry')).length;
    const todos=(c.todos||[]);
    const todoDone=todos.filter(t=>t.done).length;
    const active=focus&&focus.id===c.id?' active':'';
    return `<button type="button" class="hq-card${active}" onclick="hqOpenChapter('${c.id}')" style="--acc:${strengthColor(st)}">
      <div class="hq-card-top"><span class="hq-card-idx">${String(i+1).padStart(2,'0')}</span><span class="hq-badge st-${st}">${st}</span></div>
      <b class="hq-card-name">${esc(c.name)}</b>
      <div class="hq-card-meta">
        <span>✓ ${ticks}/${maxT}</span>
        <span>📁 ${matN}</span>
        <span>☐ ${todoDone}/${todos.length}</span>
      </div>
        ${window.igCardStats?igCardStats(c,subName,ticks,maxT):''}
      ${c.weakTopics?`<div class="hq-card-weak">⚡ ${esc(String(c.weakTopics).slice(0,48))}</div>`:''}
    </button>`;
  }).join('')}</div>`:'<div class="card"><div class="empty">No chapters match this filter. Load NEET chapters or add one below.</div></div>';

  const matrixHTML=list.length?`<div class="track-wrap hq-matrix"><table class="track">
    <thead>
      <tr>
        <th>CHAPTER</th>
        <th>LEVEL</th>
        <th>WEAK TOPICS</th>
        ${cols.map(([k,l,r])=>`<th class="${r?'rv':''}">${l}<small>${cnt(k)}/${allList.length}</small></th>`).join('')}
        <th></th>
      </tr>
    </thead>
    <tbody>
      ${list.map(c=>{
        const st=c.strength||'Medium';
        return `<tr class="${focus&&focus.id===c.id?'hq-row-active':''}">
          <td><div class="cn-wrap"><button type="button" class="cn hq-cn-btn" onclick="hqOpenChapter('${c.id}')">${esc(c.name)}</button></div></td>
          <td>
            <select class="str-select str-${st}" onchange="updateChapterStrength('${cfg.sub}','${c.id}',this.value)">
              <option value="Weak" ${st==='Weak'?'selected':''}>Weak</option>
              <option value="Medium" ${st==='Medium'?'selected':''}>Medium</option>
              <option value="Strong" ${st==='Strong'?'selected':''}>Strong</option>
            </select>
          </td>
          <td>
            <input type="text" class="weak-input" value="${esc(c.weakTopics||'')}" placeholder="Write weak subtopics..." onchange="updateWeakTopics('${cfg.sub}','${c.id}',this.value)">
          </td>
          ${cols.map(([k,l,r])=>{
            const v=k==='done'?(c.done?'1':''):((c.t||{})[k]||'');
            return`<td><button type="button" class="cell ${r?'rev':''} ${v?'on':''}" aria-label="${esc(l)}" onclick="toggleCell('${c.id}','${k}')">✓</button>${r?`<span class="cdate">${v&&v!=='1'?shortDate(v):''}</span>`:''}</td>`
          }).join('')}
          <td><button type="button" class="icon-btn" style="padding:2px 6px" title="Delete chapter" onclick="deleteChapter('${cfg.sub}','${c.id}')">×</button></td>
        </tr>`;
      }).join('')}
    </tbody>
  </table></div>`:'<div class="card"><div class="empty">No chapters match this filter.</div></div>';

  // Modal detail
  let modal='';
  if(focus){
    const st=focus.strength||'Medium';
    const todos=focus.todos||[];
    const mats=vaultAll.filter(v=>(v.chapter||'')===focus.name&&(v.subject===subName||v.subject===anSub||v.subject==='Chemistry'||v.subject==='Formula / Notes'));
    const anBlock=anList.find(b=>igrisSameChapter(b.ch,focus.name))||null;
    const anTopicsHtml=anBlock?anBlock.topics.map(([t,n])=>{
      const k=analysisDoneKey(anSub,anBlock.ch,t);
      const isOn=!!db.analysisDone[k];
      return `<label class="hq-todo ${isOn?'done':''}"><input type="checkbox" ${isOn?'checked':''} onchange='toggleAnalysisDone(${JSON.stringify(anSub)},${JSON.stringify(anBlock.ch)},${JSON.stringify(t)})'><span>${esc(t)}</span><span class="tag ${n>=10?'gold':n>=5?'blue':''}">${n} PYQ</span></label>`;
    }).join(''):'<div class="muted" style="font-size:11px">Is chapter ke liye PYQ topic map nahi mila.</div>';

    modal=`<div class="hq-modal" onclick="if(event.target===this)hqCloseChapter()">
      <div class="hq-modal-card">
        <div class="hq-detail-head">
          <div>
            <div class="hq-eyebrow">${esc(cfg.label)} · CHAPTER</div>
            <h2 class="hq-glow-title" style="font-size:22px">${esc(focus.name)}</h2>
          </div>
          <button type="button" class="icon-btn" onclick="hqCloseChapter()">×</button>
        </div>
        <div class="hq-detail-actions">
          <select class="str-select str-${st}" onchange="updateChapterStrength('${cfg.sub}','${focus.id}',this.value)">
            <option value="Weak" ${st==='Weak'?'selected':''}>Weak</option>
            <option value="Medium" ${st==='Medium'?'selected':''}>Medium</option>
            <option value="Strong" ${st==='Strong'?'selected':''}>Strong</option>
          </select>
          <input type="text" class="weak-input" style="flex:1;min-width:120px" value="${esc(focus.weakTopics||'')}" placeholder="Weak subtopics..." onchange="updateWeakTopics('${cfg.sub}','${focus.id}',this.value)">
          <button type="button" class="btn secondary" style="padding:6px 10px" onclick="toggleCell('${focus.id}','done')">${focus.done?'↩ Undone':'✓ Mark done'}</button>
        </div>
        <div class="hq-detail-grid">
          <div>
            <div class="section-head" style="margin:8px 0"><h3>Tracker</h3><small>TICKS</small></div>
            <div class="hq-ticks">${cols.map(([k,l,r])=>{
              const v=k==='done'?(focus.done?'1':''):((focus.t||{})[k]||'');
              return `<button type="button" class="hq-tick ${v?'on':''}" onclick="toggleCell('${focus.id}','${k}')"><span class="hq-tick-box">${v?'✓':''}</span><span>${esc(l)}</span>${r&&v&&v!=='1'?`<small>${shortDate(v)}</small>`:''}</button>`;
            }).join('')}</div>
            <div class="section-head" style="margin:14px 0 8px"><h3>To-do</h3><small>CHAPTER TASKS</small><button type="button" class="btn secondary mini" onclick="hqAddTodoPriority('${focus.id}')">＋ Priority</button></div>
            <div class="hq-todos">
              ${todos.length?todos.map(t=>`<label class="hq-todo ${t.done?'done':''}"><input type="checkbox" ${t.done?'checked':''} onchange="hqToggleTodo('${focus.id}','${t.id}')"><span>${esc(t.text)}</span>${t.priority?`<small class="tag blue">${esc(t.priority)}</small>`:''}<button type="button" class="icon-btn" style="padding:2px 6px;margin-left:auto" onclick="event.preventDefault();hqDeleteTodo('${focus.id}','${t.id}')">×</button></label>`).join(''):'<div class="muted" style="font-size:11px;margin-bottom:8px">Abhi koi to-do nahi.</div>'}
              <form class="hq-inline-form" onsubmit="hqAddTodo(event,'${focus.id}')">
                <input name="text" required placeholder="e.g. DPP 1 / NCERT revise" style="flex:1">
                <select name="priority" style="max-width:115px">${(focus.todoPriorities||['Lecture','DPP']).map(p=>`<option value="${esc(p)}">${esc(p)}</option>`).join('')}</select>
                <button class="btn" type="submit">＋ Add</button>
              </form>
              <button type="button" class="btn" style="margin-top:8px;width:100%" onclick="igAddMission('${focus.id}')">⚔️ Add to Daily Mission</button>
              ${hqPracticeLogSectionHTML(focus,subName)}
            </div>
          </div>
          <div>
            <div class="section-head" style="margin:8px 0"><h3>Study material</h3><small>VAULT</small></div>
            <div class="hq-mats">
              ${mats.length?`<div class="vault-grid">${mats.map(vaultCardHTML).join('')}</div>`:'<div class="muted" style="font-size:11px;margin-bottom:8px">Koi material nahi.</div>'}
              <details class="group" style="margin-top:8px">
                <summary><b>＋ Add study material</b></summary>
                <div class="group-body" style="padding:10px">
                  <form id="hqVaultForm" onsubmit="event.preventDefault();hqSaveMaterial('${focus.id}')">
                    <div class="field"><label>TITLE</label><input name="title" required placeholder="Notes / DPP name"></div>
                    <div class="field"><label>CATEGORY</label><select name="category"><option>Screenshot / Diagram</option><option>Short Notes PDF</option><option>DPP / Question Bank</option><option>NCERT Highlight</option><option>KPP</option><option>Allen Module</option><option>Assignment</option><option>Question Bank</option><option>JEE Mains PYQ</option><option>NEET PYQ</option><option>Error Less Book</option></select></div>
                    <div class="field"><label>IMAGE OR PDF</label><input type="file" name="file" accept="image/*,application/pdf"></div>
                    <div class="field"><label>OR LINK</label><input name="link" type="url" placeholder="https://drive.google.com/..."></div>
                    <button type="submit" class="btn">⬆ Save material</button>
                  </form>
                </div>
              </details>
            </div>

                        <div class="section-head" style="margin:14px 0 8px"><h3>High-yield topics</h3><small>PYQ · ${anBlock?anBlock.n+' signal':'—'}</small></div>
            <div class="hq-todos">${pyqTopicsHTML(anSub,focus.name)}</div>
            ${(() => {
              const om = openMistakesForChapter(anSub, focus.name);
              if(!om.length) return `<div class="section-head" style="margin:14px 0 8px"><h3>Open mistakes</h3><small>0</small></div><div class="muted" style="font-size:11px">Is chapter pe open mistake nahi 🎉</div>`;
              return `<div class="section-head" style="margin:14px 0 8px"><h3>Open mistakes</h3><small>${om.length} OPEN · RETEST</small></div>
              <div class="hq-mist-list">${om.slice(0,8).map(m=>`<div class="hq-mist-item"><div><b>${esc(((window.igSheet?igSheet(m):'')+(m.error||'')).slice(0,130))}</b><div class="muted" style="font-size:10px">${esc(m.type||'Untagged')}${m.fix?' · '+esc(String(m.fix).slice(0,40)):''}</div></div></div>`).join('')}</div>
              <div class="actions" style="margin-top:8px">
                <button type="button" class="btn" onclick="hqRetestChapterMistakes('${esc(anSub)}','${esc(focus.name).replace(/'/g,"\\'")}')">🔁 Retest ${om.length} mistakes</button>
                <button type="button" class="btn secondary" onclick="hqCloseChapter();mistakeSubjectFilter='${anSub}';navigate('mistakes')">Open Mistake Hunter</button>
              </div>`;
            })()}
          </div>
        </div>
        ${typeof IGRIS_LECTURES!=='undefined'?IGRIS_LECTURES.renderForChapter(subName,focus.name,focus.id):''}
      <div class="pyq-pair"><div>${window.igTips?igTips(subName):''}${hqRevHTML(anSub,focus.name)}</div>${pyqGraphHTML(focus.name,anSub)}</div>
      </div>
    </div>`;
  }

  return `<div class="hq-hero">
    <div>
      <div class="hq-eyebrow">SUBJECT COMMAND · VAULT + ANALYSIS MERGED</div>
      <h1 class="hq-glow-title">Subject HQ</h1>
      <p class="muted" style="font-size:12px;max-width:520px;line-height:1.65;margin:6px 0 0">Cards ya Matrix tab. Chapter card pe click → popup detail (to-do, material, tracker, PYQ).</p>
    </div>
    <div class="hq-circles">
      ${circleProgress(cfg.label, doneN, allList.length, 88)}
      ${circleProgress('Overall', ovDone, ovTotal, 88)}
      ${circleProgress('Topics', pyqCount(anSub).d, pyqCount(anSub).t||1, 88)}
    </div>
  </div>

  <div class="tabs three" style="margin-bottom:12px">
    <button type="button" class="tab ${hqPanelTab==='cards'?'active':''}" onclick="hqPanelTab='cards';render()">🃏 Chapter cards</button>
    <button type="button" class="tab ${hqPanelTab==='matrix'?'active':''}" onclick="hqPanelTab='matrix';render()">▦ Strength matrix</button>
  </div>

  <div class="section-head">
    <h2>${hqPanelTab==='matrix'?'Strength matrix':'Chapter cards'}</h2>
    <div class="actions" style="align-items:center">
      <select class="str-select" style="background:#14141d;color:#ddd" onchange="setStrengthFilter(this.value)">
        <option value="All" ${strengthFilter==='All'?'selected':''}>All Levels (${allList.length})</option>
        <option value="Weak" ${strengthFilter==='Weak'?'selected':''}>🔴 Weak (${weakCount})</option>
        <option value="Medium" ${strengthFilter==='Medium'?'selected':''}>🟡 Medium (${allList.filter(c=>(c.strength||'Medium')==='Medium').length})</option>
        <option value="Strong" ${strengthFilter==='Strong'?'selected':''}>🟢 Strong (${allList.filter(c=>(c.strength||'Medium')==='Strong').length})</option>
      </select>
      <button type="button" class="btn secondary" style="padding:7px 10px" onclick="loadSyllabus()">⬇ Load NEET chapters</button>
      ${hqPanelTab==='matrix'?`<button type="button" class="btn" style="padding:7px 10px" onclick="openTrackColsEditor()">＋ / Edit columns</button>`:''}
    </div>
  </div>
  <div class="tabs tracktabs">${TRACK_ORDER.map(k=>`<button type="button" class="tab ${trackTab===k?'active':''}" onclick="setTrackTab('${k}')">${TRACK[k].label}<b>${tabChapters(TRACK[k]).length}</b></button>`).join('')}</div>
  <div class="hq-stats-row">
    <span class="hq-pill">📁 Materials ${vaultSubCount}</span>
    <span class="hq-pill">🎯 Topics ${anDone}/${anTopics||0}</span>
    <span class="hq-pill">✅ Done ${doneN}/${allList.length}</span>
  </div>
  ${hqPanelTab==='matrix'?trackColsEditorHTML(cfg):''}
  ${hqPanelTab==='matrix'?matrixHTML:cardsHTML}
  ${modal}
  <form class="card addrow" onsubmit="addTrackChapter(event)" style="margin-top:12px">
    <div class="field" style="flex:1;margin:0"><label>ADD CHAPTER TO ${cfg.label.toUpperCase()}</label><input name="chapter" placeholder="Chapter name" required></div>
    <button class="btn secondary">＋ Add</button>
  </form>`;
}


function timerParts(sec){
  const h=Math.floor(sec/3600);
  const m=Math.floor((sec%3600)/60);
  const s=sec%60;
  return {h:pad2(h),m:pad2(m),s:pad2(s)};
}

function missionRunSecs(){return missionRanSecs+(runStartedAt?(Date.now()-runStartedAt)/1000:0)}
function pauseMissionClock(){if(timerMissionId&&runStartedAt){missionRanSecs+=(Date.now()-runStartedAt)/1000;runStartedAt=0}}
function resetMissionRun(){missionRanSecs=0;runStartedAt=0;missionSessionId=null}
function flushMissionSession(){
  if(!timerMissionId)return;
  const secs=Math.round(missionRunSecs());
  const mins=Math.round(secs/60);
  const t=db.tasks.find(x=>x.id===timerMissionId);
  const camOn=!!(window.IGRISCAM&&window.IGRISCAM.isCapturing&&window.IGRISCAM.isCapturing());
  let rec=missionSessionId?db.sessions.find(x=>x.id===missionSessionId):null;
  if(!rec){
    if(mins<1)return;
    rec={id:crypto.randomUUID(),date:today(),subject:(t&&t.subject)||'Focus Timer',minutes:mins,questions:0,topic:(t&&t.text)||timerLabel||'Mission focus',missionId:timerMissionId,plannedMins:Math.round(timerInitial/60),seconds:secs};
    rec.startTs=igRunStart||(Date.now()-secs*1000);rec.endTs=Date.now();
    if(camOn){rec.source='Cam Study';rec.camLinked=true}
    db.sessions.push(rec);
    missionSessionId=rec.id;
  }else{
    rec.minutes=mins;rec.seconds=secs;rec.endTs=Date.now();
    if(camOn){rec.source='Cam Study';rec.camLinked=true}
  }
  save();
  refreshFocusPanels();
}
function flushPlainTimerSession(){
  if(timerMissionId||!igRunStart)return null;
  const seconds=Math.max(0,Math.min(timerInitial,Math.round(timerInitial-timerSeconds)));
  const minutes=Math.floor(seconds/60);
  if(minutes<1)return null;
  db.sessions=Array.isArray(db.sessions)?db.sessions:[];
  let rec=plainTimerSessionId?db.sessions.find(x=>x.id===plainTimerSessionId):null;
  const isCamStudy=timerLabel==='Cam Study';
  const subject=isCamStudy?(camStudySessionSubject||(db.settings&&db.settings.camStudySubject)||'Physics'):'Focus Timer';
  const topic=isCamStudy?(camStudySessionTopic?`Cam Study · ${camStudySessionTopic}`:'Cam Study session'):'Focus Room session';
  if(!rec){
    rec={id:crypto.randomUUID(),date:today(),subject,minutes,questions:0,topic,source:isCamStudy?'Cam Study':'Focus Room',seconds,startTs:igRunStart,endTs:Date.now()};
    db.sessions.push(rec);
    plainTimerSessionId=rec.id;
  }else{
    rec.date=rec.date||today();rec.subject=subject;rec.minutes=minutes;rec.seconds=seconds;rec.topic=topic;rec.source=isCamStudy?'Cam Study':'Focus Room';rec.endTs=Date.now();
  }
  save();
  if(current==='focus')refreshFocusPanels();
  return rec;
}
window.missionRowAction=id=>{
  if(timerMissionId===id){
    if(timerRunning){startTimer();return}
    if(timerSeconds>0&&timerSeconds<timerInitial){startTimer();return}
  }
  startMissionFocus(id);
  startTimer();
};
function missionFocusRowsHTML(){
  const list=db.tasks.filter(t=>isDaily(t)&&t.focusMins>0&&(!t.done||t.date===today())).sort((a,b)=>(a.done?1:0)-(b.done?1:0)||String(a.date).localeCompare(String(b.date)));
  if(!list.length)return '<div class="empty">Koi mission focus time ke saath nahi hai. Daily Missions me mission add karte waqt focus minutes daalo.</div>';
  return list.map(t=>{
    const used=db.sessions.filter(x=>x.date===today()&&x.missionId===t.id).reduce((a,x)=>a+x.minutes,0);
    const active=timerMissionId===t.id;
    const running=active&&timerRunning;
    const label=running?'⏸ Pause':(active&&timerSeconds>0&&timerSeconds<timerInitial?'▶ Resume':'▶ Start');
    return `<div class="list-item" style="gap:8px;${active?'border-left:3px solid #e33b4b;padding-left:8px':''}">
      <div style="min-width:0;flex:1"><b style="font-size:12px;${t.done?'text-decoration:line-through;opacity:.6':''}">${esc(t.text)}</b>
        <div class="muted" style="font-size:10px;margin-top:3px">${esc(t.subject||'GENERAL')} • planned ${t.focusMins}m${used?` • <span style="color:${used>=t.focusMins?'#86efac':'#e7c477'}">${used}m of ${t.focusMins}m used today</span>`:''}${running?' • <b style="color:#fca5a5">RUNNING</b>':''}</div></div>
      <button type="button" class="btn ${running?'':'secondary'}" style="padding:6px 10px;white-space:nowrap" onclick="missionRowAction('${t.id}')">${label}</button>
      <button type="button" class="btn" style="padding:6px 10px;white-space:nowrap" onclick="startMissionCamStudy('${t.id}')" title="Cam Study ke saath">◉ Cam</button>
    </div>`;
  }).join('');
}
function todaySessionsHTML(){
  return db.sessions.filter(s=>s.date===today()).map(s=>`<div class="list-item"><span>${esc(s.subject)} — ${esc(s.topic||'Study session')}${calSessRange(s)?` <span class="muted" style="font-size:10px;display:block">🕐 ${calSessRange(s)}</span>`:''}${s.questions?` <span class="tag blue">${s.questions} Qs</span>`:''}${s.plannedMins&&s.minutes<s.plannedMins?` <span class="tag gold">${s.minutes}m of ${s.plannedMins}m planned</span>`:''}</span><div style="display:flex;align-items:center;gap:8px"><b>${s.minutes}m</b><button type="button" class="icon-btn" style="padding:2px 6px" onclick="removeItem('sessions','${s.id}')">×</button></div></div>`).join('')||'<div class="empty">No sessions logged today.</div>';
}
function refreshFocusPanels(){
  const a=document.getElementById('missionFocusList');if(a)a.innerHTML=missionFocusRowsHTML();
  const b=document.getElementById('todaySessionsList');if(b)b.innerHTML=todaySessionsHTML();
  const c=document.getElementById('todaySessionsMeta');if(c)c.textContent=`${totalMinutes()} MIN • ${totalQuestionsToday()} Qs`;
}

/* ===== Question Practice Timer (isolated feature; data lives in db.qtSessions only) ===== */
const QT_ST={c:['✅','Correct','#22c55e'],w:['❌','Wrong','#ef4444'],s:['⏭','Skip','#f59e0b']};
let qt={n:20,per:120,name:'',mode:'strict',phase:'setup',ask:false,q:1,t:0,last:0,run:false,alerted:false,items:[],iv:null,sid:null,subject:'Biology',source:'',pick:'',flag:false,opt:'abcd',rf:'all'};
try{if(localStorage.getItem('igris-qt-opt')==='num')qt.opt='num'}catch(_){}
try{const p=JSON.parse(localStorage.getItem('igris-qt-prefs')||'{}');if(p.n>0)qt.n=p.n;if(p.per>0)qt.per=p.per;if(typeof p.name==='string')qt.name=p.name;if(p.mode==='light')qt.mode='light';if(['Physics','Chemistry','Biology'].includes(p.subject))qt.subject=p.subject;if(typeof p.source==='string')qt.source=p.source}catch(_){}
(function(){const st=document.createElement('style');st.id='qtStyle';st.textContent=`
#qtBox,#qtFullBox{--qt-fg:#1b1b24;--qt-in:#ffffff;--qt-track:rgba(120,120,140,.22);--qt-acc:#4f46e5;--qt-over:#ef4444}
html.theme-dark #qtBox{--qt-fg:#f4f2ff;--qt-in:#15121f;--qt-track:rgba(255,255,255,.10);--qt-acc:#a78bfa}
#qtFullBox{--qt-fg:#f6f4ff;--qt-in:rgba(14,11,26,.86);--qt-track:rgba(255,255,255,.16);--qt-acc:#c4b5fd;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,400px);max-height:92vh;overflow:auto;padding:18px 18px 16px;border-radius:26px;background:rgba(10,8,20,.5);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:var(--qt-fg);z-index:6;text-align:center}
#qtFullBox .muted{color:rgba(246,244,255,.7)}
.timer-full.qt-on .tf-time,.timer-full.qt-on .tf-state,.timer-full.qt-on .tf-label,.timer-full.qt-on>.actions{display:none!important}
.qt-more-box{text-align:center;padding:6px 2px 2px}
.qt-more-box .qt-big{font:800 19px Manrope;color:var(--qt-fg);text-shadow:0 0 14px rgba(167,139,250,.65),0 0 30px rgba(244,114,182,.35)}
.qt-more-btn{min-width:74px;font-weight:800;border-color:rgba(167,139,250,.7)!important;box-shadow:0 0 14px -2px rgba(167,139,250,.75),inset 0 0 10px rgba(167,139,250,.18)}
.qt-more-btn:hover{box-shadow:0 0 22px 0 rgba(244,114,182,.8),inset 0 0 12px rgba(244,114,182,.25)}
.qtrow{border-bottom:1px solid var(--line);padding:7px 0}
.qtrow.m-ok{background:linear-gradient(90deg,rgba(34,197,94,.10),transparent 70%)}
.qtrow.m-bad{background:linear-gradient(90deg,rgba(239,68,68,.11),transparent 70%)}
.qt-keyrow{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin:6px 0 2px}
.qt-keyrow .qk-l{font-size:10px;color:var(--muted);margin-right:2px;letter-spacing:.04em}
.qtk{min-width:34px;padding:5px 0;border-radius:9px;border:1px solid var(--line);background:rgba(127,127,127,.06);color:inherit;font-weight:800;font-size:12px;cursor:pointer;transition:.15s}
.qtk[disabled]{opacity:.55;cursor:default}
.qtk.pk{border-color:#60a5fa;box-shadow:0 0 0 1px rgba(96,165,250,.65),0 0 9px -1px rgba(96,165,250,.7)}
.qtk.pk.wrongpick{border-color:#ef4444;box-shadow:0 0 0 1px rgba(239,68,68,.7),0 0 10px -1px rgba(239,68,68,.8);color:#fca5a5}
.qtk.on{background:#16a34a;border-color:#4ade80;color:#fff;box-shadow:0 0 14px 1px rgba(74,222,128,.8),inset 0 0 8px rgba(255,255,255,.25)}
.qtres{font-size:10px;font-weight:800;padding:3px 8px;border-radius:99px;border:1px solid var(--line);white-space:nowrap}
.qtres.ok{color:#4ade80;border-color:rgba(74,222,128,.6);box-shadow:0 0 10px -2px rgba(74,222,128,.8)}
.qtres.bad{color:#fca5a5;border-color:rgba(239,68,68,.65);box-shadow:0 0 10px -2px rgba(239,68,68,.85)}
.qtres.sk{color:#fbbf24;border-color:rgba(251,191,36,.55)}
.qtres.no{color:var(--muted);font-weight:600;white-space:normal}
.qt-tag-key{min-width:20px;text-align:center;color:#4ade80!important;border-color:rgba(74,222,128,.7)!important;box-shadow:0 0 10px -2px rgba(74,222,128,.9)}
.qt-tag-bad{min-width:20px;text-align:center;color:#fca5a5!important;border-color:rgba(239,68,68,.7)!important;box-shadow:0 0 10px -2px rgba(239,68,68,.9);text-decoration:line-through}
.qt-tag-ok{min-width:20px;text-align:center;color:#4ade80!important;border-color:rgba(74,222,128,.7)!important;box-shadow:0 0 10px -2px rgba(74,222,128,.9)}
.qt-keyhint{font-size:10px;color:var(--muted);line-height:1.5;margin:2px 0 8px;padding:7px 10px;border:1px dashed rgba(167,139,250,.45);border-radius:11px}
`;document.head.appendChild(st)})();
const qtEl=id=>document.getElementById(id);
function qtFmt(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function qtStats(items){let c=0,w=0,s=0,u=0;(items||[]).forEach(i=>{if(i.st==='c')c++;else if(i.st==='w')w++;else if(i.st==='s')s++;else u++});const a=c+w;return{c,w,s,u,acc:a?Math.round(c/a*100):0,score:c*4-w}}
function qtSegs(p){let h='';for(let i=qt.start||0;i<qt.n&&i<(qt.start||0)+300;i++){const it=qt.items[i-(qt.start||0)];const col=it?(QT_ST[it.st]?QT_ST[it.st][2]:'#64748b'):'var(--qt-track)';h+=`<i id="${p}S${i}" style="flex:1;height:8px;border-radius:3px;background:${col}"></i>`}return `<div style="display:flex;gap:2px;margin:12px 0 6px">${h}</div>`}
function qtCardHTML(){return `<div id="qtBox" class="card" style="margin:14px 0 12px;padding:14px;border-style:dashed">${qtInner()}</div>`}
function qtInner(){
  if(qt.phase==='run')return qtRunHTML('qt',false);
  if(qt.phase==='review')return qtReviewPageHTML();
  return qtSetupHTML();
}
const QT_NOTE={strict:'⚡ Strict: time khatam hote hi sound aayegi aur apne aap next question shuru ho jayega.',light:'🌿 Light: time ke baad sound aayegi, par timer chalta rahega jab tak Next/Skip/mark na karo. Extra time usi question me judta hai.'};
window.qtSubject=sub=>{qt.subject=sub;qt.source='';qtRefresh()};
window.qtSource=el=>{
  if(el.value==='__add_new__'){
    const nm=prompt('Naya source name likho (e.g. Allen Sheet-03 / Vipu sir sheet):');
    const c=(nm||'').trim();
    if(!c){qtRefresh();return}
    db.customPracticeSources=db.customPracticeSources||{Physics:[],Chemistry:[],Biology:[]};
    db.customPracticeSources[qt.subject]=db.customPracticeSources[qt.subject]||[];
    if(!practiceSourcesFor(qt.subject).includes(c)){db.customPracticeSources[qt.subject].push(c);save()}
    qt.source=c;qtRefresh();return;
  }
  qt.source=el.value;
};
function qtSetupHTML(){
  const srcs=practiceSourcesFor(qt.subject);
  if(!srcs.includes(qt.source))qt.source=srcs[0]||'';
  return `<div class="section-head" style="margin:0 0 8px"><h3 style="margin:0;font-size:12px">🎯 Question Practice Timer</h3><small>HAR QUESTION PE RESET</small></div>
  <div class="field"><label>SHEET NAME (HISTORY + PRACTICE LOG ME DIKHEGA)</label><input id="qtName" value="${esc(qt.name)}" maxlength="80" placeholder="e.g. Cell cycle — Vipu sir practice sheet" oninput="qt.name=this.value"></div>
  <div class="actions" style="justify-content:center;gap:6px;margin-bottom:8px">${['Physics','Chemistry','Biology'].map(x=>`<button type="button" class="btn ${qt.subject===x?'':'ghost'}" style="padding:5px 10px;font-size:11px" onclick="qtSubject('${x}')">${x}</button>`).join('')}</div>
  <div class="field"><label>SOURCE (PRACTICE LOG)</label><select id="qtSrc" onchange="qtSource(this)">${srcs.map(x=>`<option value="${esc(x)}" ${x===qt.source?'selected':''}>${esc(x)}</option>`).join('')}<option value="__add_new__">＋ Add new source…</option></select></div>
  <div class="form-grid">
    <div class="field"><label>QUESTIONS</label><input id="qtN" type="number" min="1" max="300" value="${qt.n}" oninput="qtHint()"></div>
    <div class="field"><label>SEC / QUESTION</label><input id="qtP" type="number" min="5" max="3600" value="${qt.per}" oninput="qtHint()"></div>
  </div>
  <div class="actions" style="justify-content:center;margin-bottom:6px">
    ${[60,90,120,180].map(x=>`<button type="button" class="btn ghost" style="padding:4px 9px;font-size:10px" onclick="document.getElementById('qtP').value=${x};qtHint()">${x}s</button>`).join('')}
  </div>
  <p class="muted" id="qtHint" style="font-size:11px;text-align:center;margin:0 0 10px">Total: ${qtFmt(qt.n*qt.per)}</p>
  <div class="actions" style="justify-content:center;gap:6px;margin-bottom:4px"><button type="button" class="btn ${qt.mode==='strict'?'':'ghost'}" onclick="qtMode('strict')">⚡ Strict</button><button type="button" class="btn ${qt.mode==='light'?'':'ghost'}" onclick="qtMode('light')">🌿 Light</button></div>
  <p class="muted" style="font-size:10px;text-align:center;margin:0 0 12px;line-height:1.5">${QT_NOTE[qt.mode]}</p>
  <div class="actions" style="justify-content:center"><button type="button" class="btn" onclick="qtStart()">▶ Start practice</button></div>
  <details class="group" style="margin-top:12px"><summary><b>📜 Practice history</b> <span class="muted" style="font-size:10px;font-weight:400">${(db.qtSessions||[]).length} sets</span></summary><div class="group-body" style="padding-bottom:8px">${qtHistoryHTML()}</div></details>`;
}
window.qtPick=l=>{if(qt.phase!=='run'||qt.ask)return;if(!qt.run){qt.run=true;qt.last=Date.now()}qt.pick=qt.pick===l?'':l;qtRefresh()};
function qtOptLbl(l){return qt.opt==='num'?({A:'1',B:'2',C:'3',D:'4'})[l]||l:l}
function qtOptAlt(l){return qt.opt==='num'?l:({A:'1',B:'2',C:'3',D:'4'})[l]||''}
window.qtOptStyle=()=>{qt.opt=qt.opt==='num'?'abcd':'num';try{localStorage.setItem('igris-qt-opt',qt.opt)}catch(_){}qtRefresh();qtRedrawAll()};
window.qtFlagNow=()=>{if(qt.phase!=='run'||qt.ask)return;qt.flag=!qt.flag;qtRefresh()};
window.qtPrev=()=>{
  if(qt.phase!=='run'||!qt.items.length)return;
  const wasAsk=qt.ask;qt.ask=false;
  if(qt.run)qtTick();
  if(qt.phase!=='run')return;
  if(wasAsk)qt.run=true;
  const it=qt.items.pop();
  qt.q=it.q;qt.pick=it.pick||'';qt.flag=!!it.flag;
  qt.t=qt.mode==='light'?(it.secs||0):Math.min(it.secs||0,Math.max(0,qt.per-1));
  qt.alerted=qt.t>=qt.per;qt.last=Date.now();
  qtRefresh();
};
function qtRunHTML(p,full){
  if(qt.ask)return qtMoreHTML(full);
  const pct=Math.min(100,qt.t/qt.per*100);
  const size=full?'clamp(190px,36vmin,250px)':'150px';
  const fs=full?'clamp(34px,8vmin,50px)':'32px';
  const onTxt=full?'#14102a':'#fff';
  const opt=l=>{const on=qt.pick===l;return `<button type="button" class="btn ${on?'':'ghost'}" style="flex:1;font-weight:800;font-size:16px;${on?`background:var(--qt-acc);border-color:var(--qt-acc);color:${onTxt}`:''}" onclick="qtPick('${l}')">${qtOptLbl(l)}<small style="opacity:.5;font-size:10px;margin-left:4px;font-weight:600">${qtOptAlt(l)}</small></button>`};
  const last=qt.q>=qt.n;
  const hasPrev=qt.items.length>0;
  const sm='padding:8px 6px;font-size:12px;';
  return `<div class="section-head" style="margin:0 0 6px"><h3 style="margin:0;font-size:12px">🎯 ${esc(qt.name||'Practice')} <span class="muted" style="font-weight:400">${qt.mode==='light'?'🌿':'⚡'}</span></h3><span style="display:flex;gap:8px;align-items:center"><small>Q ${qt.q} / ${qt.n}${qt.flag?' · 🚩':''}</small>${full?'':'<button type="button" class="btn ghost" style="padding:2px 8px;font-size:11px" title="Full screen" onclick="toggleTimerFullscreen(true)">⛶</button>'}</span></div>
  <div id="${p}Ring" style="width:${size};height:${size};border-radius:50%;margin:10px auto;display:flex;align-items:center;justify-content:center;background:conic-gradient(var(--qt-acc) ${pct}%,var(--qt-track) 0)">
    <div style="width:calc(100% - 26px);height:calc(100% - 26px);border-radius:50%;background:var(--qt-in);display:flex;flex-direction:column;align-items:center;justify-content:center"><b id="${p}Time" style="font:700 ${fs} Manrope;color:var(--qt-fg)">${qtFmt(qt.t)}</b><span class="muted" id="${p}Left" style="font-size:10px">limit ${qtFmt(qt.per)}</span></div>
  </div>
  ${qtSegs(p)}
  <p class="muted" id="${p}Tot" style="font-size:10px;text-align:center;margin:0 0 4px"></p>
  ${full?`<p class="muted" id="${p}Foc" style="font-size:10px;margin:0 0 8px"></p>`:'<div style="height:6px"></div>'}
  <div class="actions" style="gap:6px;flex-wrap:nowrap">${['A','B','C','D'].map(opt).join('')}</div>
  <div class="actions" style="gap:6px;flex-wrap:nowrap;margin-top:8px">
    <button type="button" class="btn ghost" style="flex:1;${sm}${hasPrev?'':'opacity:.4'}" ${hasPrev?'':'disabled'} onclick="qtPrev()">⬅ Prev</button>
    <button type="button" class="btn ${qt.flag?'':'ghost'}" style="flex:1.3;${sm}${qt.flag?'background:#a855f7;border-color:#a855f7;color:#fff':''}" onclick="qtFlagNow()">🚩 Review</button>
    <button type="button" class="btn" style="flex:1;${sm}background:#f59e0b;border-color:#f59e0b;color:#fff" onclick="qtMark('s')">⏭ Skip</button>
    <button type="button" class="btn" style="flex:1.3;${sm}background:#22c55e;border-color:#22c55e;color:#fff" onclick="qtMark('')">${last?'✔ Submit':'Next ➡'}</button>
  </div>
  <div class="actions" style="justify-content:center;gap:6px;margin-top:8px;flex-wrap:wrap">
    <button type="button" class="btn ghost" onclick="qtPause()">${qt.run?'⏸ Pause':'▶ Resume'}</button>
    <button type="button" class="btn ghost" onclick="qtAbort()">■ End</button>
    <button type="button" class="btn ghost" onclick="qtOptStyle()">${qt.opt==='num'?'🔤 A-B-C-D':'🔢 1-2-3-4'}</button>
  </div>`;
}

/* ---- set complete? ek click me +10 / +20 / custom aur, flow bina toote ---- */
function qtMoreHTML(full){
  const st=qtStats(qt.items),secs=qt.items.reduce((a,i)=>a+(i.secs||0),0),n=qt.items.length||1;
  const btn=k=>`<button type="button" class="btn qt-more-btn" onclick="qtMore(${k})">＋${k} Qs</button>`;
  return `<div class="qt-more-box">
    <div class="qt-big">🎯 ${qt.n} / ${qt.n} complete!</div>
    <div class="muted" style="font-size:11px;margin:5px 0 12px">${esc(qt.name||'Practice')} · ${qtFmt(secs)} total · avg ${qtFmt(secs/n)}/Q${st.s?` · ⏭ ${st.s} skip`:''}</div>
    <div style="font-size:13px;font-weight:800;margin-bottom:9px">Aur practice karni hai? 🔥</div>
    <div class="actions" style="justify-content:center;gap:7px;flex-wrap:wrap">${[10,20,30].map(btn).join('')}<button type="button" class="btn ghost qt-more-btn" onclick="qtMoreCustom()">✍️ Custom</button></div>
    <p class="muted" style="font-size:10px;margin:9px 4px 12px;line-height:1.55">Flow nahi tutega — timer seedha Q${qt.n+1} se chalu hoga aur sheet ka total badh jayega.</p>
    <div class="actions" style="justify-content:center;gap:7px;flex-wrap:wrap">
      <button type="button" class="btn ghost" style="font-size:11px" onclick="qtPrev()">⬅ Q${qt.n} wapas</button>
      <button type="button" class="btn" style="font-size:12px" onclick="qtFinishSet()">✔ Bas, end &amp; marks lagao</button>
    </div>
  </div>`;
}
window.qtMore=k=>{
  if(qt.phase!=='run'||!qt.ask)return;
  k=parseInt(k,10);if(!(k>=1))return;
  if(qt.n>=300){toast('Ek set me max 300 Qs — end karke naya set lo.');return}
  if(qt.n+k>300){k=300-qt.n;toast('Max 300 tak hi: +'+k+' add hua.')}
  qt.n+=k;qt.ask=false;qt.q++;qt.t=0;qt.alerted=false;qt.run=true;qt.last=Date.now();
  qtRefresh();
  toast('＋'+k+' Qs ✅ — Q'+qt.q+' chalu');
};
window.qtMoreCustom=()=>{
  const v=parseInt(prompt('Kitne aur questions add karne hain? (1–100)','15'),10);
  if(v>=1)qtMore(Math.min(v,100));
};
window.qtFinishSet=()=>{if(qt.phase!=='run')return;qt.ask=false;qtEnd(false)};
const QT_MT={silly:['🤦','Silly mistake'],concept:['🧠','Conceptual'],other:['✍️','Other']};
function qtAnalysisHTML(rec){
  const it=rec.items||[];if(!it.length)return '';
  const st=qtStats(it),att=st.c+st.w;
  const secs=it.reduce((a,i)=>a+(i.secs||0),0),avg=Math.round(secs/it.length);
  const over=it.filter(i=>i.secs>rec.per).length;
  const mt={silly:0,concept:0,other:0};it.forEach(i=>{if(i.st==='w'&&mt[i.mt]!==undefined)mt[i.mt]++});
  const typed=mt.silly+mt.concept+mt.other;
  const slow=it.reduce((m,i)=>i.secs>m.secs?i:m,it[0]);
  const L=[];
  if(st.u)L.push(`⏳ ${st.u} Qs abhi unchecked hain — har Q me 🔑 sahi option tap karo, auto ✅/❌ ho jayega aur analysis poora hoga.`);
  if(att){
    if(st.acc<60)L.push(`🔴 Accuracy ${st.acc}% — pehle concept/NCERT revise karo, phir ye sheet dobara lagao. Speed baad me.`);
    else if(st.acc<80)L.push(`🟡 Accuracy ${st.acc}% — theek hai, par 50-50 guesses skip karo (−1 se score girta hai).`);
    else L.push(`🟢 Accuracy ${st.acc}% — strong. Ab speed aur skipped Qs pe kaam karo.`);
  }
  if(mt.silly>0&&mt.silly>=mt.concept)L.push(`🤦 Silly mistakes ${mt.silly} — last 10 sec me option + NOT/EXCEPT/units dobara padho.`);
  if(mt.concept>0&&mt.concept>mt.silly)L.push(`🧠 Conceptual mistakes ${mt.concept} — in topics ko NCERT line-by-line revise karo aur Mistake Hunter me daalo.`);
  if(st.w>typed&&att)L.push(`✍️ ${st.w-typed} wrong Qs ka mistake type abhi select nahi kiya.`);
  if(st.s>0&&st.s>=it.length*0.2)L.push(`⏭ ${st.s} skips (${Math.round(st.s/it.length*100)}%) — skipped Qs alag se solve karke gap dhundho.`);
  if(over>0)L.push(`⏰ ${over} Qs time limit se upar gaye — hard Qs pehle skip karke baad me aao.`);
  const fl=it.filter(i=>i.flag).length;if(fl)L.push(`🚩 ${fl} Qs review ke liye mark kiye the — unhe dobara dekho.`);
  const nm=(rec.name||'').trim().toLowerCase();
  const prev=nm?(db.qtSessions||[]).filter(r=>r.id!==rec.id&&(r.name||'').trim().toLowerCase()===nm&&r.ts<rec.ts).sort((a,b)=>b.ts-a.ts)[0]:null;
  if(prev&&att){const ps=qtStats(prev.items);if(ps.c+ps.w){const d=st.acc-ps.acc;L.push(`📈 Pichli baar (${esc(prev.date)}) ${ps.acc}% tha → ab ${st.acc}% (${d>=0?'+':''}${d}%).`)}}
  return `<div style="border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0 10px;font-size:12px;line-height:1.7"><b style="font-size:12px">📊 Analysis</b><div class="muted" style="font-size:11px;margin:2px 0 6px">Avg ${qtFmt(avg)}/Q · slowest Q${slow.q} (${qtFmt(slow.secs)}) · 🤦 ${mt.silly} · 🧠 ${mt.concept} · ✍️ ${mt.other}</div>${L.map(x=>`<div>${x}</div>`).join('')}</div>`;
}
window.qtSetFilter=k=>{qt.rf=k;qtRedrawAll()};
function qtRedrawAll(){document.querySelectorAll('[id^="qtEntry_"]').forEach(e=>{const rec=(db.qtSessions||[]).find(r=>r.id===e.id.slice(8));if(rec)e.innerHTML=qtReviewBody(rec)})}
function qtLocked(rec){if(rec&&rec.final){toast('🔒 Final save ho chuka hai — edit nahi ho sakta.');return true}return false}
function qtReviewBody(rec){
  const lk=!!rec.final,dis=lk?' disabled':'';
  const st=qtStats(rec.items);
  const flagged=rec.items.filter(i=>i.flag).length;
  const f=qt.rf||'all';
  const pass=({all:()=>true,w:i=>i.st==='w',s:i=>i.st==='s',f:i=>!!i.flag,u:i=>!i.st,k:i=>!i.key})[f]||(()=>true);
  const inpCss='width:100%;margin-top:6px;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:inherit;font-size:12px';
  const rows=rec.items.map((it,idx)=>{
    if(!pass(it))return '';
    const hasKey=!!it.key,match=hasKey&&it.pick&&it.pick===it.key,miss=hasKey&&it.pick&&it.pick!==it.key;
    const pk=it.pick?`<span class="tag ${match?'qt-tag-ok':miss?'qt-tag-bad':'blue'}" style="min-width:20px;text-align:center">${esc(qtOptLbl(it.pick))}</span>`:'<span class="tag" style="opacity:.55;min-width:20px;text-align:center">–</span>';
    const kt=(miss||(hasKey&&!it.pick))?`<span class="muted" style="font-size:11px">→</span><span class="tag qt-tag-key" title="Sahi answer">${esc(qtOptLbl(it.key))} ✔</span>`:'';
    const marks=['c','w','s'].map(k=>`<button type="button"${dis} class="btn ${it.st===k?'':'ghost'}" style="padding:4px 10px;font-size:12px;${it.st===k?`background:${QT_ST[k][2]};border-color:${QT_ST[k][2]};color:#fff`:''}" onclick="qtSetMark('${rec.id}',${idx},'${k}')">${QT_ST[k][0]}</button>`).join('');
    const fb=`<button type="button"${dis} class="btn ${it.flag?'':'ghost'}" style="padding:4px 8px;font-size:12px;${it.flag?'background:#a855f7;border-color:#a855f7;color:#fff':''}" onclick="qtSetFlag('${rec.id}',${idx})">🚩</button>`;
    const kb=['A','B','C','D'].map(l=>`<button type="button"${dis} class="qtk${it.key===l?' on':''}${it.pick===l?' pk':''}${(it.pick===l&&miss)?' wrongpick':''}" onclick="qtSetKey('${rec.id}',${idx},'${l}')" title="Sahi answer ${l}">${qtOptLbl(l)}</button>`).join('');
    let res='';
    if(hasKey){
      if(match)res='<span class="qtres ok">✅ Match</span>';
      else if(miss)res=`<span class="qtres bad">❌ Tumhara ${esc(qtOptLbl(it.pick))} · Sahi ${esc(qtOptLbl(it.key))}</span>`;
      else if(it.st==='s')res=`<span class="qtres sk">⏭ Skip · Sahi ${esc(qtOptLbl(it.key))}</span>`;
      else res='<span class="qtres no">Attempt me option select nahi tha — ✅/❌ khud lagao</span>';
    }
    const keyrow=`<div class="qt-keyrow"><span class="qk-l">🔑 SAHI</span>${kb}${res}</div>`;
    let extra='';
    if(it.st==='w'){
      const chips=Object.keys(QT_MT).map(k=>`<button type="button"${dis} class="btn ${it.mt===k?'':'ghost'}" style="padding:3px 9px;font-size:11px" onclick="qtSetMT('${rec.id}',${idx},'${k}')">${QT_MT[k][0]} ${QT_MT[k][1]}</button>`).join('');
      const inp=it.mt==='other'?`<input value="${esc(it.mn||'')}" maxlength="120" placeholder="Kya mistake hui? (text)"${dis} onchange="qtSetMN('${rec.id}',${idx},this.value)" style="${inpCss}">`:'';
      extra=`<div style="margin:4px 0 6px"><div style="display:flex;gap:4px;flex-wrap:wrap">${chips}</div>${inp}</div>`;
    }else if(it.st==='s'){
      extra=`<div style="margin:4px 0 6px"><input value="${esc(it.sn||'')}" maxlength="120" placeholder="Skip kyu kiya? (text)"${dis} onchange="qtSetSN('${rec.id}',${idx},this.value)" style="${inpCss};margin-top:0"></div>`;
    }
    return `<div class="qtrow${match?' m-ok':miss?' m-bad':''}"><div class="list-item" style="padding:0;gap:6px;border:0"><span style="min-width:104px;display:flex;align-items:center;gap:6px;flex-wrap:wrap"><b>Q${it.q}</b>${pk}${kt}<span class="muted" style="font-size:10px">${qtFmt(it.secs)}${(it.auto||it.secs>rec.per)?' ⏰':''}</span></span><span style="display:flex;gap:4px">${fb}${marks}</span></div>${keyrow}${extra}</div>`;
  }).join('');
  const secs=rec.items.reduce((a,i)=>a+(i.secs||0),0);
  const fchip=(k,label)=>`<button type="button" class="btn ${f===k?'':'ghost'}" style="padding:3px 9px;font-size:11px" onclick="qtSetFilter('${k}')">${label}</button>`;
  const noKey=rec.items.filter(i=>!i.key).length;
  const filters=`<div class="qt-keyhint">🔑 <b>Auto-match:</b> har Q me <b>sahi option</b> tap karo — tumhare attempt se match hote hi ✅/❌ apne aap lag jayega, galat hone par sahi answer side me dikhega. ✅/❌/⏭ se manual override bhi ho sakta hai. <button type="button" class="btn ghost" style="padding:2px 8px;font-size:10px;margin-left:4px" onclick="qtOptStyle()">${qt.opt==='num'?'🔤 A-B-C-D':'🔢 1-2-3-4'}</button></div><div style="display:flex;gap:4px;flex-wrap:wrap;margin:0 0 4px">${fchip('all','All '+rec.items.length)}${fchip('w','❌ '+st.w)}${fchip('s','⏭ '+st.s)}${fchip('f','🚩 '+flagged)}${fchip('u','⏳ '+st.u)}${fchip('k','🔑 key baaki '+noKey)}</div>`;
  const tq=rec.totalQ>0?rec.totalQ:rec.items.length;
  const foot=`<div class="field" style="margin-top:12px"><label>SHEET ME KUL QUESTIONS (progress me X / total dikhega)</label><input type="number" min="1" max="999" value="${tq}"${dis} onchange="qtSetTotal('${rec.id}',this.value)"><div class="muted" style="font-size:10px;margin-top:4px">Practice log me <b>${rec.items.length}</b> Qs (attempted) jaayenge; total ${tq} sheet ka size hai → progress <b>${rec.items.length} / ${tq}</b>.</div></div>`
    +(lk?`<div style="text-align:center;margin:8px 0 2px"><span class="tag gold">🔒 Final saved — ab edit nahi hoga</span></div>`:`<div class="actions" style="justify-content:center;margin-top:6px"><button type="button" class="btn" onclick="qtFinal('${rec.id}')">🔒 Final save / Done</button></div><p class="muted" style="font-size:10px;text-align:center;margin:4px 0 0">Sab check karke Final dabao — uske baad marks edit nahi honge.</p>`);
  return `<div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0"><span class="tag">✅ ${st.c}</span><span class="tag">❌ ${st.w}</span><span class="tag">⏭ ${st.s}</span><span class="tag">🚩 ${flagged}</span><span class="tag gold">⏳ ${st.u} unchecked</span><span class="tag">Acc ${st.acc}%</span><span class="tag">Score ${st.score} (+4/−1)</span><span class="tag">${qtFmt(secs)}</span></div>${qtAnalysisHTML(rec)}${filters}${rows||'<div class="empty" style="padding:10px">Is filter me koi question nahi.</div>'}${foot}`;
}
function qtReviewPageHTML(){
  const rec=(db.qtSessions||[]).find(r=>r.id===qt.sid);
  if(!rec)return `<p class="muted">Session nahi mila.</p><button type="button" class="btn" onclick="qtNew()">Naya set</button>`;
  return `<div class="section-head" style="margin:0 0 6px"><h3 style="margin:0;font-size:12px">${rec.final?'🔒 Final saved':'✅ Set complete — ab answer key se match karo'}</h3><small>${(rec.start||0)+rec.items.length}/${rec.n} Qs</small></div>
  <div class="field"><label>SHEET NAME</label><input value="${esc(rec.name||'')}" maxlength="80" placeholder="Sheet name" onchange="qtRename('${rec.id}',this.value)"${rec.final?' readonly':''}></div>
  <div id="qtEntry_${rec.id}">${qtReviewBody(rec)}</div>${pyqContBtn(rec)}
  <div class="actions" style="justify-content:center;margin-top:10px"><button type="button" class="btn" onclick="qtNew()">＋ Naya set</button></div>`;
}
function qtHistoryHTML(){
  const list=(db.qtSessions||[]).slice().reverse().slice(0,60);
  if(!list.length)return '<div class="empty">Abhi koi practice set nahi. Pehla set khatam karo, yahan dikhega.</div>';
  return list.map(r=>{const st=qtStats(r.items);return `<details class="group" style="margin-bottom:6px"><summary style="display:flex;justify-content:space-between;gap:8px"><span><b>${r.final?'🔒 ':''}${esc(r.name||'Untitled sheet')}</b><span class="muted" style="font-size:10px;display:block">${esc(r.date)} · ${r.subject?esc(r.subject)+' · ':''}${r.items.length}/${r.n} Qs · ${r.per}s/Q · ${r.mode==='light'?'🌿 Light':'⚡ Strict'}</span></span><span class="tag">${st.c}✅ ${st.w}❌ ${st.s}⏭${st.u?' '+st.u+'⏳':''}</span></summary>
  <div class="group-body" style="padding-bottom:10px">${pyqContBtn(r)}<div class="field"><label>SHEET NAME</label><input value="${esc(r.name||'')}" maxlength="80" placeholder="Sheet name" onchange="qtRename('${r.id}',this.value)"${r.final?' readonly':''}></div><div id="qtEntry_${r.id}">${qtReviewBody(r)}</div><div class="actions" style="margin-top:8px"><button type="button" class="btn ghost" style="font-size:11px" onclick="qtDelete('${r.id}')">🗑 Delete</button></div></div></details>`}).join('');
}
function qtFullDoneHTML(){
  const rec=(db.qtSessions||[]).find(r=>r.id===qt.sid);const st=qtStats(rec&&rec.items);
  return `<div style="font:700 16px Manrope;margin-bottom:6px">✅ Set complete</div><div class="muted" style="font-size:12px;margin-bottom:12px">${esc((rec&&rec.name)||'Practice')} · ${rec?rec.items.length:0} Qs</div><div style="display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:14px"><span class="tag">✅ ${st.c}</span><span class="tag">❌ ${st.w}</span><span class="tag">⏭ ${st.s}</span><span class="tag gold">⏳ ${st.u} unchecked</span></div><div class="actions" style="justify-content:center"><button type="button" class="btn" onclick="toggleTimerFullscreen(false)">✍️ Marks lagao</button></div>`;
}
function qtFullSync(){
  const el=document.getElementById('timerFull');if(!el)return;
  let box=qtEl('qtFullBox');
  const on=!el.hidden&&(qt.phase==='run'||qt.phase==='review');
  if(!on){if(box)box.remove();el.classList.remove('qt-on');return}
  if(!box){box=document.createElement('div');box.id='qtFullBox';el.appendChild(box)}
  el.classList.add('qt-on');
  box.innerHTML=qt.phase==='run'?qtRunHTML('qtf',true):qtFullDoneHTML();
  qtPaint();
}
function qtPaint(){
  if(qt.phase!=='run')return;
  const over=qt.t>qt.per,pct=Math.min(100,qt.t/qt.per*100),col=over?'var(--qt-over)':'var(--qt-acc)';
  ['qt','qtf'].forEach(p=>{
    const t=qtEl(p+'Time');if(!t)return;
    t.textContent=qtFmt(qt.t);t.style.color=over?'var(--qt-over)':'var(--qt-fg)';
    const r=qtEl(p+'Ring');if(r)r.style.background=`conic-gradient(${col} ${pct}%,var(--qt-track) 0)`;
    const l=qtEl(p+'Left');if(l)l.textContent=over?`over +${qtFmt(qt.t-qt.per)} · limit ${qtFmt(qt.per)}`:`left ${qtFmt(Math.ceil(qt.per-qt.t))} · limit ${qtFmt(qt.per)}`;
    const s=qtEl(p+'S'+(qt.q-1));if(s)s.style.background=over?'var(--qt-over)':`linear-gradient(90deg,var(--qt-acc) ${pct}%,var(--qt-track) 0)`;
    const tot=qtEl(p+'Tot');if(tot){const d=qt.items.reduce((a,i)=>a+i.secs,0)+qt.t;tot.textContent=`Total ${qtFmt(d)} / ${qtFmt(qt.n*qt.per)}`}
    const f=qtEl(p+'Foc');if(f){try{f.textContent=timerRunning?('Focus timer ▶ '+fmtClock(timerSeconds)+' left'):''}catch(_){}}
  });
}
function qtRefresh(){const b=qtEl('qtBox');if(b){b.innerHTML=qtInner();b.classList.toggle('qt-live',qt.phase==='run'&&qt.run)}try{qtFullSync()}catch(_){}qtPaint()}
function qtTick(){
  if(qt.phase!=='run'||!qt.run)return;
  const now=Date.now();qt.t+=Math.max(0,(now-qt.last)/1000);qt.last=now;
  if(qt.mode==='light'){
    if(qt.t>=qt.per&&!qt.alerted){qt.alerted=true;playSfx('aachi');try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(_){}}
  }else{
    let g=0;
    while(qt.phase==='run'&&!qt.ask&&qt.t>=qt.per&&g++<400){const carry=qt.t-qt.per;qt.t=qt.per;qtFinishQ('',true);if(qt.phase==='run'&&!qt.ask){qt.t=carry}}
  }
  qtPaint();
}
function qtFinishQ(st,auto){
  const secs=qt.mode==='light'?Math.round(qt.t):Math.round(Math.min(qt.t,qt.per));
  qt.items.push({q:qt.q,secs,st:st||'',auto:!!auto,pick:st==='s'?'':(qt.pick||''),flag:!!qt.flag});qt.pick='';qt.flag=false;
  if(auto){playSfx('aachi');try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(_){}}
  if(qt.q>=qt.n){qt.run=false;qt.ask=true;qt.t=0;qt.alerted=false;qtRefresh();return}
  qt.q++;qt.t=0;qt.alerted=false;qt.last=Date.now();
  qtRefresh();
}
function qtEnd(natural){
  clearInterval(qt.iv);qt.run=false;qt.ask=false;
  if(!qt.items.length){qt.phase='setup';qtRefresh();return}
  db.qtSessions=Array.isArray(db.qtSessions)?db.qtSessions:[];
  const rec={id:crypto.randomUUID(),date:today(),ts:Date.now(),name:qt.name||'',subject:qt.subject||'Biology',source:qt.source||'',n:qt.n,per:qt.per,mode:qt.mode,startTs:qt.startTs||null,endTs:Date.now(),items:qt.items.map(i=>({...i}))};
  if(qt.start){rec.start=qt.start;if(qt.contTotal)rec.totalQ=qt.contTotal}
  db.qtSessions.push(rec);qt.sid=rec.id;qt.phase='review';qt.pick='';qt.flag=false;qt.rf='all';
  try{
    const totalSecs=rec.items.reduce((a,i)=>a+(i.secs||0),0);
    db.sessions=Array.isArray(db.sessions)?db.sessions:[];
    if(totalSecs>=5){
      const sess={id:crypto.randomUUID(),date:rec.date,subject:rec.subject,minutes:Math.max(1,Math.round(totalSecs/60)),questions:0,topic:'Practice Timer · '+(rec.name||'Practice set'),source:'Practice Timer',startTs:rec.startTs||(Date.now()-totalSecs*1000),endTs:rec.endTs,seconds:totalSecs,qtId:rec.id};
      db.sessions.push(sess);rec.sessId=sess.id;
    }
    db.practiceLogs=Array.isArray(db.practiceLogs)?db.practiceLogs:[];
    const lg={id:crypto.randomUUID(),date:rec.date,subject:rec.subject,source:rec.source||'Practice Timer',chapter:rec.name||'Practice timer set',questions:rec.items.length,note:'',qtId:rec.id,c:0,w:0,s:0,u:0};
    db.practiceLogs.push(lg);rec.logId=lg.id;qtSyncLog(rec);
  }catch(e){console.warn('qt link fail',e)}
  save();qtRefresh();
  toast('Set saved ✅ Ab answer key se mark kar sakte ho.');
}
window.qtMode=m=>{qt.mode=m==='light'?'light':'strict';qtRefresh()};
window.qtHint=()=>{const n=parseInt((qtEl('qtN')||{}).value,10)||0,p=parseInt((qtEl('qtP')||{}).value,10)||0,h=qtEl('qtHint');if(n>0)qt.n=n;if(p>0)qt.per=p;if(h)h.textContent='Total: '+qtFmt(n*p)};
window.qtStart=()=>{
  qt.start=0;
  const n=parseInt((qtEl('qtN')||{}).value,10),p=parseInt((qtEl('qtP')||{}).value,10);
  if(!(n>=1&&n<=300)||!(p>=5&&p<=3600)){toast('Questions 1–300 aur seconds 5–3600 daalo.');return}
  qt.n=n;qt.per=p;qt.name=((qtEl('qtName')||{}).value||qt.name||'').trim().slice(0,80);
  try{localStorage.setItem('igris-qt-prefs',JSON.stringify({n,per:p,name:qt.name,mode:qt.mode,subject:qt.subject,source:qt.source}))}catch(_){}
  qt.pick='';qt.flag=false;qt.ask=false;qt.startTs=Date.now();qt.phase='run';qt.q=1;qt.t=0;qt.alerted=false;qt.items=[];qt.sid=null;qt.run=true;qt.last=Date.now();
  clearInterval(qt.iv);qt.iv=setInterval(qtTick,250);
  qtRefresh();
};
window.qtMark=k=>{if(qt.phase!=='run'||qt.ask)return;if(!qt.run){qt.run=true;qt.last=Date.now()}qtTick();if(qt.phase!=='run')return;qtFinishQ(k,false)};
window.qtPause=()=>{if(qt.phase!=='run'||qt.ask)return;if(qt.run){qtTick();qt.run=false}else{qt.run=true;qt.last=Date.now()}qtRefresh()};
window.qtAbort=()=>{if(qt.phase!=='run')return;if(!confirm('Set yahin end karna hai? Ab tak ke questions save ho jayenge.'))return;qtEnd(false)};
window.qtNew=()=>{qt.phase='setup';qtRefresh()};
window.qtSetSN=(id,idx,v)=>{
  const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||!rec.items[idx]||qtLocked(rec))return;
  rec.items[idx].sn=String(v||'').trim().slice(0,120);save();
};
window.qtSetFlag=(id,idx)=>{
  const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||!rec.items[idx]||qtLocked(rec))return;
  rec.items[idx].flag=!rec.items[idx].flag;save();qtRedrawAll();
};
window.qtSetTotal=(id,v)=>{
  const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||qtLocked(rec))return;
  const n=parseInt(v,10);
  if(!(n>=1&&n<=999)||n<(rec.start||0)+rec.items.length){toast('Total questions kam se kam '+rec.items.length+' (attempted) hone chahiye.');qtRedrawEntry(rec);return}
  rec.totalQ=n;qtSyncLog(rec);save();toast('Sheet total '+n+' Qs — progress '+rec.items.length+' / '+n+' ✅');
};
window.qtFinal=id=>{
  const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||rec.final)return;
  const u=qtStats(rec.items).u;
  if(!confirm((u?u+' questions abhi unchecked hain.\n\n':'')+'Final save ke baad marks / mistake type / name edit nahi ho payenge. Pakka final karna hai?'))return;
  rec.final=true;rec.finalAt=Date.now();qtSyncLog(rec);save();toast('🔒 Final saved ✅');qtRefresh();
};
function qtSyncMistake(rec,idx){
  const it=rec.items[idx];if(!it)return;
  db.mistakes=Array.isArray(db.mistakes)?db.mistakes:[];
  const key=rec.id+':'+it.q;
  let m=db.mistakes.find(x=>x.qtKey===key);
  if(it.st!=='w'){if(m)db.mistakes=db.mistakes.filter(x=>x!==m);return}
  if(!m){m={id:crypto.randomUUID(),date:rec.date,qtKey:key};db.mistakes.push(m)}
  const nm=(rec.name||'').trim()||'Practice timer set';
  m.subject=rec.subject||'Biology';
  m.chapter=nm;
  m.type=({silly:'Silly mistake',concept:'Concept gap',other:'Other'})[it.mt]||'Untagged';
  m.whyNote=it.mt==='other'?(it.mn||''):'';
  m.error=nm+' — Q'+it.q+(it.pick?' (tumhara option: '+it.pick+(it.key?', sahi: '+it.key:'')+')':(it.key?' (sahi: '+it.key+')':''))+' · '+qtFmt(it.secs);
  m.fix='Apni sheet ka answer key / solution dekho, concept samjho, phir dobara solve karo.';
}
function qtSyncLog(rec){
  try{rec.items.forEach((_,i)=>{if(rec.items[i].st==='w'||(db.mistakes||[]).some(x=>x.qtKey===rec.id+':'+rec.items[i].q))qtSyncMistake(rec,i)})}catch(_){}
  const st=qtStats(rec.items);
  const l=(db.practiceLogs||[]).find(x=>x.qtId===rec.id);
  if(l){l.questions=rec.items.length;l.c=st.c;l.w=st.w;l.s=st.s;l.u=st.u;l.subject=rec.subject||l.subject;l.chapter=(rec.name||'').trim()||'Practice timer set';l.note='Practice Timer · ✅'+st.c+' ❌'+st.w+' ⏭'+st.s+(st.u?' · ⏳'+st.u:'')+(rec.final?' · 🔒 final':'')}
  const se=(db.sessions||[]).find(x=>x.qtId===rec.id);
  if(se)se.topic='Practice Timer · '+(rec.name||'Practice set');

  try{if(l)qtUpsertTarget(db,rec,l)}catch(_){}
}
/* Timer "TOTAL QUESTIONS" = sheet ke kul questions. Practice log me sirf attempted (items.length) jaata hai,
   total progress target ban jaata hai -> "25 / 98 Qs" */
function qtUpsertTarget(d,rec,l){
  d.practiceTargets=Array.isArray(d.practiceTargets)?d.practiceTargets:[];
  let t=d.practiceTargets.find(x=>x&&x.qtId===rec.id);
  const tot=rec.totalQ>0?rec.totalQ:0;
  if(!tot){if(t)d.practiceTargets=d.practiceTargets.filter(x=>x!==t);return}
  const key=practiceLogKey(l.subject,l.source,l.chapter);
  if(rec.start){const same=d.practiceTargets.filter(x=>x&&practiceLogKey(x.subject,x.source,x.chapter)===key);if(same.length){same.forEach(x=>x.total=tot);return}}
  if(!t){
    const manual=d.practiceTargets.find(x=>x&&!x.qtId&&practiceLogKey(x.subject,x.source,x.chapter)===key);
    if(manual)return;
    t={id:crypto.randomUUID(),qtId:rec.id};d.practiceTargets.push(t);
  }
  t.subject=l.subject;t.source=l.source;t.chapter=l.chapter;t.total=tot;
}
function qtFixTotals(m){
  try{
    (m.practiceLogs||[]).forEach(l=>{
      if(!l||!l.qtId)return;
      const rec=(m.qtSessions||[]).find(r=>r&&r.id===l.qtId);
      if(!rec||!Array.isArray(rec.items))return;
      l.questions=rec.items.length;
      qtUpsertTarget(m,rec,l);
    });
  }catch(_){}
}
function qtRedrawEntry(rec){document.querySelectorAll('[id="qtEntry_'+rec.id+'"]').forEach(e=>{e.innerHTML=qtReviewBody(rec)})}
window.qtSetMark=(id,idx,k)=>{
  const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||!rec.items[idx])return;if(qtLocked(rec))return;
  rec.items[idx].st=rec.items[idx].st===k?'':k;rec.items[idx].am=0;
  qtSyncMistake(rec,idx);qtSyncLog(rec);save();qtRedrawEntry(rec);
};
window.qtSetKey=(id,idx,l)=>{
  const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||!rec.items[idx])return;if(qtLocked(rec))return;
  const it=rec.items[idx];
  it.key=it.key===l?'':l;
  if(it.key){
    if(it.pick){it.st=it.pick===it.key?'c':'w';it.am=1}
    else if(it.st!=='s'){toast('Q'+it.q+': attempt me option select nahi tha — ✅/❌ khud lagao.')}
  }else if(it.am){it.st='';it.am=0}
  qtSyncMistake(rec,idx);qtSyncLog(rec);save();qtRedrawEntry(rec);
};
window.qtSetMT=(id,idx,k)=>{
  const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||!rec.items[idx])return;if(qtLocked(rec))return;
  rec.items[idx].mt=rec.items[idx].mt===k?'':k;
  qtSyncMistake(rec,idx);save();qtRedrawEntry(rec);
};
window.qtSetMN=(id,idx,v)=>{
  const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||!rec.items[idx])return;if(qtLocked(rec))return;
  rec.items[idx].mn=String(v||'').trim().slice(0,120);qtSyncMistake(rec,idx);save();
};
window.qtRename=(id,v)=>{const rec=(db.qtSessions||[]).find(r=>r.id===id);if(!rec||qtLocked(rec))return;rec.name=String(v||'').trim().slice(0,80);qtSyncLog(rec);save();toast('Sheet name saved ✅')};
window.qtDelete=id=>{
  if(!confirm('Ye practice set delete karna hai? (Practice log, Mistake Hunter + focus time se bhi hat jayega)'))return;
  db.qtSessions=(db.qtSessions||[]).filter(r=>r.id!==id);
  db.practiceLogs=(db.practiceLogs||[]).filter(x=>x.qtId!==id);
  db.practiceTargets=(db.practiceTargets||[]).filter(x=>!(x&&x.qtId===id));
  db.sessions=(db.sessions||[]).filter(x=>x.qtId!==id);
  db.mistakes=(db.mistakes||[]).filter(x=>!String(x.qtKey||'').startsWith(id+':'));
  save();qtRefresh();
};


function focusWeekSeries(){
  const out=[];
  for(let i=6;i>=0;i--){
    const d=igNow(); d.setDate(d.getDate()-i);
    const key=dateKeyFromDate?dateKeyFromDate(d):(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'));
    let mins=0, qs=0;
    for(const s of (db.sessions||[])){
      if(s.date===key){ mins+=(s.minutes||0); qs+=(s.questions||0); }
    }
    out.push({date:key, label:new Date(key+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short'}), mins, qs});
  }
  return out;
}
function focusWeekChartHTML(){
  const series=focusWeekSeries();
  const maxM=Math.max(1, ...series.map(x=>x.mins));
  const total=series.reduce((a,x)=>a+x.mins,0);
  const colors=['#60a5fa','#a78bfa','#f472b6','#34d399','#fbbf24','#fb7185','#2dd4bf'];
  return `<div class="card fr-week-card">
    <div class="section-head" style="margin-top:0"><h3>Last 7 days focus</h3><small>${total} MIN TOTAL · PREMIUM TRACK</small></div>
    <div class="fr-week-chart">
      ${series.map((x,i)=>{
        const h=Math.max(4, Math.round((x.mins/maxM)*110));
        return `<div class="fr-bar-col" title="${esc(x.date)} · ${x.mins} min">
          <b>${x.mins||''}</b>
          <div class="fr-bar" style="height:${h}px;background:linear-gradient(180deg,${colors[i]},${colors[i]}88);box-shadow:0 0 14px ${colors[i]}55"></div>
          <small>${esc(x.label)}</small>
        </div>`;
      }).join('')}
    </div>
    <div class="fr-week-meta muted">Highest day pe glow zyada · empty din = 0 min</div>
  </div>`;
}

function focus(){
  title('Focus Room');
  const {h,m,s}=timerParts(timerSeconds);
  const notifyStatus=('Notification' in window)?Notification.permission:'unsupported';
  return `<div class="section-head"><h2>Deep Work Protocol</h2><small>FLIP TIMER • TOP ALERT</small></div>
  ${focusWeekChartHTML()}
  <div class="two-col">
    <div class="card timer-wrap">
      <div class="timer-top-bar">
        <div class="timer-state" id="timerState">${timerRunning?'FOCUS SESSION ACTIVE':(breakMode?'ON BREAK ☕':'READY WHEN YOU ARE')}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn ghost" style="padding:4px 9px;font-size:10px" onclick="toggleTimerFullscreen(true)">⛶ Full screen</button><button type="button" class="btn ghost" style="padding:4px 9px;font-size:10px" onclick="requestBrowserNotifyPermission()">🔔 Alert: ${esc(notifyStatus)}</button><button type="button" class="btn ghost" style="padding:4px 9px;font-size:10px" onclick="toggleAppSound()">${(db.settings&&db.settings.soundEnabled===false)?'🔇 Sound OFF':'🔊 Sound ON'}</button><button type="button" class="btn ghost" id="rainBtn" style="padding:4px 9px;font-size:10px" onclick="toggleRainSound()">${rainLabel()}</button></div>
      </div>
      <div class="timer-flip-wrap">
        <div class="timer-flip-unit"><div class="timer-flip-val" id="tHrs">${h}</div><div class="timer-flip-lbl">HRS</div></div>
        <div class="timer-colon">:</div>
        <div class="timer-flip-unit"><div class="timer-flip-val" id="tMins">${m}</div><div class="timer-flip-lbl">MINS</div></div>
        <div class="timer-colon">:</div>
        <div class="timer-flip-unit"><div class="timer-flip-val" id="tSecs">${s}</div><div class="timer-flip-lbl">SECS</div></div>
      </div>
      <div class="actions" style="justify-content:center;margin-bottom:14px">
        <button type="button" class="btn" id="startTimer">${timerRunning?'Pause':(breakMode?'End break · Start focus':'Start focus')}</button>
        <button type="button" class="btn secondary" id="resetTimer">Reset</button>
      </div>
      <div style="text-align:center;margin:0 0 12px">
        <div style="font:700 18px Manrope;color:var(--text)">Today · ${todayFocusLabel()}</div>
        <div class="muted" style="font-size:11px;margin-top:4px">${totalQuestionsToday()} Qs logged · focus sessions only</div>
      </div>
      ${(!timerRunning)?`<div class="card" style="margin:0 0 12px;padding:12px;border-style:dashed">
        <div class="section-head" style="margin:0 0 8px"><h3 style="margin:0;font-size:12px">☕ Break</h3><small>${breakMode?'IN BREAK':'After pause / finish'}</small></div>
        ${breakMode?`<p style="font-size:13px;margin:0 0 8px;text-align:center">Break chal raha hai · <b id="breakCountdown">${fmtClock(breakSeconds)} left${breakEndAt?' · ends '+breakEndText():''}</b></p>`:'<p class="muted" style="font-size:11px;margin:0 0 8px">Timer pause/finish ke baad break lo. Preset ya custom minutes.</p>'}
        <div class="actions" style="justify-content:center;flex-wrap:wrap">
          <button type="button" class="btn ghost" onclick="startBreakCountdown(5)">5m</button>
          <button type="button" class="btn ghost" onclick="startBreakCountdown(10)">10m</button>
          <button type="button" class="btn ghost" onclick="startBreakCountdown(15)">15m</button>
          <button type="button" class="btn ghost" onclick="startBreakCountdown(25)">25m</button>
        </div>
        <div class="custom-time-row" style="margin-top:10px;justify-content:center">
          <input type="number" id="customBreakMin" min="1" max="180" placeholder="Custom break mins" style="max-width:140px">
          <button type="button" class="btn secondary" onclick="applyCustomBreak()">Set break</button>
        </div>
      </div>`:''}
      <div class="actions" style="justify-content:center">
        <button type="button" class="btn ghost" onclick="setTimer(25)">25 min</button>
        <button type="button" class="btn ghost" onclick="setTimer(50)">50 min</button>
        <button type="button" class="btn ghost" onclick="setTimer(90)">90 min</button>
        <button type="button" class="btn ghost" onclick="setTimer(180)">3 hrs (Mock)</button>
      </div>
      <div class="custom-time-row">
        <input type="number" id="customMinInput" min="1" max="720" placeholder="Custom mins">
        <button type="button" class="btn secondary" onclick="applyCustomTimer()">Set</button>
      </div>
      ${qtCardHTML()}
      <p class="muted" style="font-size:10px;margin-top:10px">Timer chalte waqt notification bar me live countdown dikhega aur session finish hone par alert aayega. Pehle 🔔 button se notification Allow kar do.</p>
      <p class="muted" id="tickDebug" style="font-size:9px;margin-top:6px"></p>
    </div>
    <div class="card">
      <h3>Mission focus timers</h3>
      <p class="muted" style="font-size:10px;line-height:1.6;margin-bottom:8px">Mission pe ▶ dabao, timer start ho jayega. Jitna timer chalega utna hi save hoga (planned se kam chala to wo bhi dikhega).</p>
      <div id="missionFocusList">${missionFocusRowsHTML()}</div>
      <details class="group" style="margin-top:14px"><summary><b>＋ Manual log (optional)</b></summary><div class="group-body" style="padding-bottom:12px">
        <form id="sessionForm">
          <div class="form-grid">
            <div class="field"><label>SUBJECT</label><select name="subject"><option>Physics</option><option>Chemistry</option><option>Biology</option><option>Revision</option></select></div>
            <div class="field"><label>DURATION (MINUTES) — ya neeche start/end time do</label><input name="minutes" type="number" min="1" max="1440" placeholder="e.g. 50"></div>
          </div>
          <div class="form-grid">
            <div class="field"><label>START TIME (OPTIONAL)</label><input name="startTime" type="time"></div>
            <div class="field"><label>END TIME (OPTIONAL)</label><input name="endTime" type="time"></div>
          </div>
          <div class="field"><label>DATE</label><input name="date" type="date" value="${today()}"></div>
          <div class="form-grid">
            <div class="field"><label>WHAT DID YOU WORK ON?</label><input name="topic" placeholder="e.g. Electrostatics numericals"></div>
            <div class="field"><label>MCQS SOLVED (OPTIONAL)</label><input name="questions" type="number" min="0" max="500" placeholder="e.g. 45"></div>
          </div>
          <button type="submit" class="btn">Save session</button>
        </form>
      </div></details>
      <details class="group" style="margin-top:8px;margin-bottom:12px">
        <summary style="display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer">
          <span><b>Break log</b> <span class="muted" style="font-size:10px;font-weight:400">LAST 7 DAYS · YPT STYLE</span></span>
          <span class="tag gold" style="font-size:10px">${(()=>{const n=(recentBreakLogs(7)||[]).length;return n?n+' entries':'empty'})()}</span>
        </summary>
        <div class="group-body" style="padding-bottom:8px">
          ${(()=>{const logs=recentBreakLogs(7); if(!logs.length) return '<div class="empty">Break log khali hai. Pause/finish ke baad break lo, phir focus start par tag save hoga.</div>'; return logs.map(b=>`<div class="list-item"><div><b>${esc(b.tag||'Break')}</b><div class="muted" style="font-size:10px">${esc(b.date)}${b.note?' · '+esc(b.note):''}</div></div><span class="tag gold">${b.mins}m</span></div>`).join('')})()}
        </div>
      </details>
      <div class="section-head"><h2>Today's sessions</h2><small id="todaySessionsMeta">${totalMinutes()} MIN • ${totalQuestionsToday()} Qs</small></div>
      <div id="todaySessionsList">${todaySessionsHTML()}</div>
    </div>
  </div>`;
}


/* ===== Cam Study: local-only camera preview + the shared Focus Room timer ===== */
function camStudy(){
  title('Cam Study');
  const {h,m,s}=timerParts(timerSeconds);
  const storedSubject=(db.settings&&db.settings.camStudySubject)||'Physics';
  const storedTopic=(db.settings&&db.settings.camStudyTopic)||'';
  if(db.settings&&(db.settings.camFacingMode==='user'||db.settings.camFacingMode==='environment'))camFacingMode=db.settings.camFacingMode;
  const runningLabel=timerRunning?'TIMER RUNNING':(breakMode?'ON BREAK':'READY WHEN YOU ARE');
  const todaySessions=(db.sessions||[]).filter(x=>x.date===today());
  const cameraHint=camCameraEnabled?'Your camera preview is active on this device.':'Camera is off. Your theme and shared timer stay visible.';
  return `<div class="cam-hero">
    <div class="cam-hero-copy"><div class="eyebrow">ACCOUNTABILITY ROOM · NEET 2027</div><h1>Cam Study <span>◉</span></h1><p>A calm study space with your existing Focus Room timer. One shared clock, one study log — no duplicate minutes.</p></div>
    <div class="cam-hero-stats"><div><small>TODAY · COMBINED TIME</small><b>${todayFocusLabel()}</b></div><div><small>LOGGED SESSIONS</small><b>${todaySessions.length}</b></div></div>
  </div>
  <div class="cam-layout">
    <section class="card cam-room-card">
      <div class="cam-card-head"><div><span class="cam-kicker">YOUR STUDY SPACE</span><h2>Camera room</h2></div><span class="tag ${camCameraEnabled?'green':'blue'}" id="camStatusTag">${camCameraEnabled?'CAMERA ON':'CAMERA OFF'}</span></div>
      <div class="cam-stage ${camCameraEnabled?'is-live':''}" id="camStage">
        ${camCameraEnabled?`<video class="cam-preview" id="camStudyVideo" autoplay muted playsinline webkit-playsinline aria-label="Local camera preview"></video><div class="cam-live-chip"><i></i> ${typeof window.IGRISCAM!=='undefined'&&window.IGRISCAM&&document.getElementById('camStartCaptureSession')&&document.getElementById('camStartCaptureSession').disabled?'CAPTURING':'LIVE PREVIEW'}</div>`:`<div class="cam-off-art"><div class="cam-orbit cam-orbit-one"></div><div class="cam-orbit cam-orbit-two"></div><div class="cam-off-symbol">◉</div><b>Camera is off</b><span>Your study theme stays here until you switch it on.</span></div>`}
      </div>
      <div class="cam-capture-row"><div><small>CAMERA ACTIVE TIME</small><b id="camCaptureElapsed">${camCameraEnabled?camCameraElapsedText():'00:00:00'}</b></div><div class="cam-capture-meta"><span id="camCaptureSince">${camCameraEnabled?'Started '+camCameraStartLabel():'No camera session'}</span><small id="camCaptureHint">${esc(camCameraEnabled?'After Start Cam Study: one still every 30s · local only':cameraHint)}</small></div></div>
      <div class="actions cam-camera-actions"><button type="button" class="btn ${camCameraEnabled?'danger':'cam-on-btn'}" id="camToggleButton" onclick="toggleCamStudyCamera()" ${camRequestPending?'disabled':''}>${camRequestPending?'Connecting…':(camCameraEnabled?'Turn camera off':'Turn camera on')}</button><button type="button" class="btn secondary" id="camFlipButton" onclick="switchCamStudyFacing()" title="Switch front / back camera">${camFacingMode==='environment'?'Front cam':'Back cam'}</button><button type="button" class="btn ghost" onclick="openCamStudyFullscreen()" title="Full screen timer + camera">⛶ Full screen</button><span class="muted cam-permission-note">Camera permission is requested only after you tap. Back cam = rear camera.</span></div>
      <div class="cam-privacy"><span>🔒</span><p><b>Privacy:</b> After Start Cam Study, one compressed still is saved every 30 seconds to this device only. No audio is captured and nothing is uploaded. Microphone access is not requested.</p></div>
      ${!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia?`<p class="cam-warning">Camera access needs a secure HTTPS connection (or localhost) and a browser that supports camera access.</p>`:''}
    </section>
    <section class="card cam-clock-card">
      <div class="cam-card-head"><div><span class="cam-kicker">LINKED WITH FOCUS ROOM</span><h2>Shared study timer ⏳</h2></div><span class="tag ${timerRunning?'green':(breakMode?'gold':'blue')}" id="camTimerState">${runningLabel}</span></div>
      <p class="cam-clock-note">This is the exact same countdown shown in Focus Room. Starting, pausing, or finishing it in either section updates both places and logs the time only once.</p>
      <div class="cam-clock-display" aria-live="off"><div class="timer-flip-unit"><div class="timer-flip-val" id="camTimerHrs">${h}</div><div class="timer-flip-lbl">HRS</div></div><span class="timer-colon">:</span><div class="timer-flip-unit"><div class="timer-flip-val" id="camTimerMins">${m}</div><div class="timer-flip-lbl">MINS</div></div><span class="timer-colon">:</span><div class="timer-flip-unit"><div class="timer-flip-val" id="camTimerSecs">${s}</div><div class="timer-flip-lbl">SECS</div></div></div>
      <div class="actions cam-clock-actions"><button type="button" class="btn" id="camTimerToggle" onclick="camStudyTimerToggle()">${timerRunning?'Pause shared timer':(breakMode?'Resume shared timer':'Start shared timer')}</button><button type="button" class="btn secondary" onclick="resetCurrentTimer()">Reset</button><button type="button" class="btn ghost" onclick="openCamStudyFullscreen()">⛶ Full screen</button></div>
      <div class="cam-presets"><button type="button" class="btn ghost" onclick="setTimer(25)">25 min</button><button type="button" class="btn ghost" onclick="setTimer(50)">50 min</button><button type="button" class="btn ghost" onclick="setTimer(90)">90 min</button><button type="button" class="btn ghost" onclick="setTimer(180)">3 hrs</button><button type="button" class="btn ghost" onclick="setTimer(360)">6 hrs</button><button type="button" class="btn ghost" onclick="setTimer(720)">12 hrs</button></div>
      <div class="cam-session-fields"><div class="field"><label>SUBJECT FOR NEW CAM STUDY SESSION</label><select id="camStudySubject" onchange="saveCamStudyPrefs()"><option ${storedSubject==='Physics'?'selected':''}>Physics</option><option ${storedSubject==='Chemistry'?'selected':''}>Chemistry</option><option ${storedSubject==='Biology'?'selected':''}>Biology</option><option ${storedSubject==='Revision'?'selected':''}>Revision</option></select></div><div class="field"><label>TOPIC (OPTIONAL)</label><input id="camStudyTopic" maxlength="100" value="${esc(storedTopic)}" placeholder="e.g. Current Electricity" oninput="saveCamStudyPrefs()"></div></div>
      <div class="cam-combined-total"><div><small>TODAY'S COMBINED FOCUS</small><b id="camCombinedTime">${todayFocusLabel()}</b></div><p>Cam Study + Focus Room sessions are included together in your existing study history and analytics.</p></div>
    </section>
  </div>
  <div class="section-head"><h2>Today's linked study sessions</h2><small id="camTodayMeta">${totalMinutes()} MIN · ${todaySessions.length} SESSIONS</small></div>
  <div class="card cam-session-list" id="camTodaySessions">${todaySessionsHTML()}</div>`;
}

function camCameraElapsedText(){
  const sec=camCameraStartedAt?Math.max(0,Math.floor((Date.now()-camCameraStartedAt)/1000)):0;
  return fmtClock(sec);
}
function camCameraStartLabel(){
  return camCameraStartedAt?new Date(camCameraStartedAt).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}):'';
}
function updateCamCameraDOM(){
  if(!camCameraEnabled)return;
  const elapsed=document.getElementById('camCaptureElapsed');
  if(elapsed)elapsed.textContent=camCameraElapsedText();
  const since=document.getElementById('camCaptureSince');
  if(since)since.textContent='Started '+camCameraStartLabel();
  const hint=document.getElementById('camCaptureHint');
  if(hint)hint.textContent='After Start Cam Study: one still every 30s · local only';
}
function attachCamStudyPreview(){
  const video=document.getElementById('camStudyVideo');
  if(!video||!camStream||!camCameraEnabled)return;
  if(video.srcObject!==camStream)video.srcObject=camStream;
  video.muted=true;
  video.playsInline=true;
  // Mirror only front camera
  video.style.transform = (camFacingMode==='environment') ? 'scaleX(1)' : 'scaleX(-1)';
  const p=video.play();
  if(p&&p.catch)p.catch(()=>{});
  // Keep full-screen PiP in sync if open
  try{attachCamPipPreview()}catch(_){}
}
function stopCamStudyCamera(shouldRender=true){
  if(camCameraInterval){clearInterval(camCameraInterval);camCameraInterval=null}
  if(camStream){try{camStream.getTracks().forEach(track=>track.stop())}catch(_){}}
  camStream=null;
  camCameraEnabled=false;
  camCameraStartedAt=0;
  camRequestPending=false;
  if(shouldRender&&current==='camstudy')render();
}
window.toggleCamStudyCamera=async()=>{
  if(camCameraEnabled){stopCamStudyCamera(true);toast('Camera off · preview stopped.');return}
  if(camRequestPending)return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('Camera needs HTTPS and a supported browser.');return}
  camRequestPending=true;
  const btn=document.getElementById('camToggleButton');
  if(btn){btn.disabled=true;btn.textContent='Connecting…'}
  let stream=null;
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:camFacingMode||'user'}},audio:false});
    if(current!=='camstudy'){
      stream.getTracks().forEach(track=>track.stop());
      camRequestPending=false;
      return;
    }
    camStream=stream;
    camCameraEnabled=true;
    camRequestPending=false;
    camCameraStartedAt=Date.now();
    render();
    attachCamStudyPreview();
    if(camCameraInterval)clearInterval(camCameraInterval);
    camCameraInterval=setInterval(updateCamCameraDOM,1000);
    toast('Camera preview on · local only 🔒');
  }catch(err){
    if(stream){try{stream.getTracks().forEach(track=>track.stop())}catch(_){}}
    camRequestPending=false;
    let msg='Could not start camera.';
    if(err&&err.name==='NotAllowedError')msg='Camera permission was denied. Browser settings se permission allow karo.';
    else if(err&&err.name==='NotFoundError')msg='No camera was found on this device.';
    else if(err&&err.name==='NotReadableError')msg='Camera is busy in another app. Close it and try again.';
    else if(err&&err.name==='SecurityError')msg='Camera needs a secure HTTPS connection.';
    toast(msg);
    const btn2=document.getElementById('camToggleButton');
    if(btn2){btn2.disabled=false;btn2.textContent='Turn camera on'}
  }
};

window.switchCamStudyFacing=async()=>{
  if(camRequestPending)return;
  const next=camFacingMode==='environment'?'user':'environment';
  const wasOn=camCameraEnabled;
  if(wasOn){
    // Stop without full re-render flicker; we'll restart
    if(camCameraInterval){clearInterval(camCameraInterval);camCameraInterval=null}
    if(camStream){try{camStream.getTracks().forEach(track=>track.stop())}catch(_){}}
    camStream=null;
    camCameraEnabled=false;
  }
  camFacingMode=next;
  try{if(db&&db.settings){db.settings.camFacingMode=next;save()}}catch(_){}
  if(!wasOn){
    toast(next==='environment'?'Back camera selected · Turn camera on':'Front camera selected · Turn camera on');
    if(current==='camstudy')render();
    return;
  }
  camRequestPending=true;
  const btn=document.getElementById('camFlipButton');
  if(btn){btn.disabled=true;btn.textContent='Switching…'}
  let stream=null;
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:next}},audio:false});
    camStream=stream;
    camCameraEnabled=true;
    camRequestPending=false;
    camCameraStartedAt=camCameraStartedAt||Date.now();
    if(current==='camstudy')render();
    attachCamStudyPreview();
    if(camCameraInterval)clearInterval(camCameraInterval);
    camCameraInterval=setInterval(updateCamCameraDOM,1000);
    toast(next==='environment'?'Back camera on 📷':'Front camera on 🤳');
  }catch(err){
    if(stream){try{stream.getTracks().forEach(track=>track.stop())}catch(_){}}
    camRequestPending=false;
    // Fall back to previous facing if switch failed
    camFacingMode=next==='environment'?'user':'environment';
    toast(err&&err.name==='OverconstrainedError'?'Is device me ye camera nahi mila.':'Camera switch fail. Try again.');
    if(current==='camstudy')render();
  }finally{
    const b=document.getElementById('camFlipButton');
    if(b){b.disabled=false;b.textContent=camFacingMode==='environment'?'Front cam':'Back cam'}
  }
};

function attachCamPipPreview(){
  const pip=document.getElementById('tfCamPip');
  const still=document.getElementById('tfCamPipStill');
  const cd=document.getElementById('tfCamPipCd');
  if(!pip)return;
  const capturing=!!(window.IGRISCAM&&window.IGRISCAM.isCapturing&&window.IGRISCAM.isCapturing());
  const lastUrl=(window.IGRISCAM&&window.IGRISCAM.getLastFrameUrl)?window.IGRISCAM.getLastFrameUrl():null;
  // Prefer last still + countdown while a Cam Study capture session is active (YPT-style)
  if(capturing&&lastUrl&&still){
    pip.hidden=true; try{pip.srcObject=null}catch(_){}
    still.hidden=false;
    if(still.src!==lastUrl)still.src=lastUrl;
    still.style.transform=(camFacingMode==='environment')?'scaleX(1)':'scaleX(-1)';
    if(cd){cd.hidden=false}
    return;
  }
  if(still){still.hidden=true}
  if(cd&&!capturing)cd.hidden=true;
  if(!camStream||!camCameraEnabled){
    pip.hidden=true;
    try{pip.srcObject=null}catch(_){}
    return;
  }
  // Live preview when camera on but capture not started yet
  pip.hidden=false;
  if(pip.srcObject!==camStream)pip.srcObject=camStream;
  pip.muted=true;
  pip.playsInline=true;
  pip.style.transform=(camFacingMode==='environment')?'scaleX(1)':'scaleX(-1)';
  const p=pip.play();
  if(p&&p.catch)p.catch(()=>{});
}
function updateCamPipCountdown(){
  const cd=document.getElementById('tfCamPipCd');
  if(!cd||cd.hidden)return;
  let left=30;
  try{
    if(window.IGRISCAM&&typeof window.IGRISCAM.getNextCaptureLeft==='function')
      left=window.IGRISCAM.getNextCaptureLeft();
  }catch(_){}
  cd.textContent=String(Math.max(0,left|0));
  // Refresh still if a newer frame landed
  try{
    const still=document.getElementById('tfCamPipStill');
    const url=window.IGRISCAM&&window.IGRISCAM.getLastFrameUrl&&window.IGRISCAM.getLastFrameUrl();
    if(still&&url&&still.src!==url){still.src=url;still.hidden=false}
  }catch(_){}
}
if(!window.__camPipCdTick){
  window.__camPipCdTick=setInterval(()=>{
    try{
      const el=document.getElementById('timerFull');
      if(el&&!el.hidden&&el.classList.contains('cam-pip-mode')){
        updateCamPipCountdown();
        attachCamPipPreview();
      }
    }catch(_){}
  },1000);
}


window.openCamStudyFullscreen=async()=>{
  // Ensure camera on for PiP (optional — works without too)
  await toggleTimerFullscreen(true);
  // Mark cam mode so PiP shows
  const el=document.getElementById('timerFull');
  if(el)el.classList.add('cam-pip-mode');
  attachCamPipPreview();
  updateTimerFullDOM();
};

window.saveCamStudyPrefs=()=>{
  const subject=document.getElementById('camStudySubject');
  const topic=document.getElementById('camStudyTopic');
  db.settings=db.settings||{};
  if(subject)db.settings.camStudySubject=subject.value;
  if(topic)db.settings.camStudyTopic=topic.value.trim().slice(0,100);
  save();
};
window.camStudyTimerToggle=()=>{
  if(!timerRunning&&!timerMissionId&&timerSeconds>=timerInitial){
    const subject=document.getElementById('camStudySubject');
    const topic=document.getElementById('camStudyTopic');
    camStudySessionSubject=(subject&&subject.value)||(db.settings&&db.settings.camStudySubject)||'Physics';
    camStudySessionTopic=(topic&&topic.value.trim())||(db.settings&&db.settings.camStudyTopic)||'';
    timerLabel='Cam Study';
  }
  startTimer();
};
function updateCamStudyTimerDOM(){
  if(current!=='camstudy')return;
  const {h,m,s}=timerParts(timerSeconds);
  const a=document.getElementById('camTimerHrs'),b=document.getElementById('camTimerMins'),c=document.getElementById('camTimerSecs');
  if(a)a.textContent=h;if(b)b.textContent=m;if(c)c.textContent=s;
  const toggle=document.getElementById('camTimerToggle');
  if(toggle)toggle.textContent=timerRunning?'Pause shared timer':(breakMode?'Resume shared timer':'Start shared timer');
  const status=document.getElementById('camTimerState');
  if(status){status.textContent=timerRunning?'TIMER RUNNING':(breakMode?'ON BREAK':'READY WHEN YOU ARE');status.className='tag '+(timerRunning?'green':(breakMode?'gold':'blue'))}
  const total=document.getElementById('camCombinedTime');if(total)total.textContent=todayFocusLabel();
  const meta=document.getElementById('camTodayMeta');
  if(meta)meta.textContent=`${totalMinutes()} MIN · ${(db.sessions||[]).filter(x=>x.date===today()).length} SESSIONS`;
}

function updateTimerDOM(){
  const {h,m,s}=timerParts(timerSeconds);
  const eh=document.getElementById('tHrs'),em=document.getElementById('tMins'),es=document.getElementById('tSecs');
  if(eh)eh.textContent=h;
  if(em)em.textContent=m;
  if(es)es.textContent=s;
  const b1=document.getElementById('startTimer');
  if(b1)b1.textContent=timerRunning?'Pause':'Start focus';
  try{document.body.classList.toggle('timer-live',!!timerRunning)}catch(_){}
  updateTopFocusUI();
  updateTimerFullDOM();
  updateCamStudyTimerDOM();
  syncFocusMedia();
}
window.setTimer=m=>{
  if(timerRunning)timerTick();
  pauseMissionClock();
  flushMissionSession();
  if(!timerMissionId)flushPlainTimerSession();
  plainTimerSessionId=null;lastPlainTimerFlush=0;igRunStart=0;
  timerMissionId=null;
  resetMissionRun();
  clearInterval(timerInterval);
  timerRunning=false;
  timerEndAt=0;
  timerLabel='';
  closeOngoingNotif();
  topBannerHidden=false;
  timerInitial=m*60;
  timerSeconds=m*60;
  render();
  updateTimerDOM();
};
window.applyCustomTimer=()=>{
  const v=parseInt(document.getElementById('customMinInput').value,10);
  if(!v||v<1||v>720){toast('Enter valid minutes (1–720).');return}
  setTimer(v);
  toast(`Timer set to ${v} mins.`);
};
function fmtClock(sec){const {h,m,s}=timerParts(sec);return (+h>0?h+':':'')+m+':'+s}
function updateOngoingNotif(force){
  if(!timerRunning)return;
  const now=Date.now();
  if(!force && now-ongoingNotifLast<igrisNotifGap())return;
  ongoingNotifLast=now;
  const endTxt=new Date(timerEndAt).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  sendTopNotification(`⏳ Focus • ${fmtClock(timerSeconds)} left`,`${timerLabel?timerLabel+' • ':''}Ends at ${endTxt}`,'igris-focus-timer',{silent:true,requireInteraction:true});
}
function setTimerStateText(txt){const st=document.getElementById('timerState');if(st)st.textContent=txt}
function finishTimer(){
  clearInterval(timerInterval);
  timerRunning=false;
  timerEndAt=0;
  const completedMins=Math.max(1,Math.round(timerInitial/60));
  if(timerMissionId){
    runStartedAt=0;
    missionRanSecs=timerInitial;
    flushMissionSession();
    resetMissionRun();
  }else{
    const rec=flushPlainTimerSession();
    if(!rec){
      const isCamStudy=timerLabel==='Cam Study';
      db.sessions.push({id:crypto.randomUUID(),date:today(),subject:isCamStudy?(camStudySessionSubject||'Physics'):'Focus Timer',minutes:completedMins,questions:0,topic:isCamStudy?(camStudySessionTopic?`Cam Study · ${camStudySessionTopic}`:'Cam Study session'):'Completed Focus Room session',source:isCamStudy?'Cam Study':'Focus Room',startTs:igRunStart||(Date.now()-completedMins*60000),endTs:Date.now(),seconds:completedMins*60});
    }
  }
  plainTimerSessionId=null;lastPlainTimerFlush=0;igRunStart=0;
  const xpGain = timerXpForMins(completedMins);
  addXp(xpGain, `Focus ${completedMins}m`);
  save();
  syncFocusMedia();
  playSfx('ohno');
  toast(`Focus complete! ${completedMins} min • +${xpGain} XP`);
  sendTopNotification('⏰ IGRIS Focus Complete!',`${completedMins} min focus session logged. +${xpGain} XP`,'igris-focus-timer',{requireInteraction:true,renotify:true,silent:false,vibrate:[300,150,300,150,600]});
  enterBreakMode();
  render();
}
function timerTick(){
  if(!timerRunning)return;
  try{
    timerSeconds=Math.max(0,Math.ceil((timerEndAt-Date.now())/1000));
    updateTimerDOM();
    const dbg=document.getElementById('tickDebug');
    if(dbg)dbg.textContent='sync '+new Date().toLocaleTimeString('en-IN');
    if(timerSeconds<=0){finishTimer();return}
    updateOngoingNotif(false);
    if(timerMissionId&&Date.now()-lastMissionFlush>15000){lastMissionFlush=Date.now();flushMissionSession()}
    else if(!timerMissionId&&Date.now()-lastPlainTimerFlush>15000){lastPlainTimerFlush=Date.now();flushPlainTimerSession()}
  }catch(e){console.error('timerTick',e)}
}

const BREAK_TAGS=['Restroom','Meal','Walk','Nap','Phone/Scroll','Water','Other'];
function todayFocusLabel(){
  const mins=totalMinutes();
  const h=Math.floor(mins/60), m=mins%60;
  return h>0?`${h}h ${m}m`:`${m}m`;
}
/** Minutes logged from Cam Study sessions only (source === 'Cam Study'). */
function camStudyMinsOn(date){
  return (db.sessions||[]).filter(x=>x.date===date&&x.source==='Cam Study').reduce((a,x)=>{const m=Number(x.minutes)||0;return a+(m>0?m:(Number(x.seconds)||0)/60)},0); /* FIX: minutes & seconds are the SAME duration — never add both (was doubling) */
}
function todayCamStudyMins(){return Math.round(camStudyMinsOn(today()))}
function camStudyLabel(mins){
  mins=Math.max(0,Math.round(mins||0));
  const h=Math.floor(mins/60), m=mins%60;
  return h>0?`${h}h ${m}m`:`${m}m`;
}
function camStudyDashHTML(){
  const mins=todayCamStudyMins();
  const week=dayKeys(7).map(k=>camStudyMinsOn(k));
  const weekTotal=Math.round(week.reduce((a,b)=>a+b,0));
  return `<div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>◉ Cam Study today</h3><small>WITH CAMERA · NOT FOCUS-ONLY</small></div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
      <div><div style="font:700 22px Manrope">${camStudyLabel(mins)}</div><div class="muted" style="font-size:10px;margin-top:4px">Today · source = Cam Study only</div></div>
      <div style="text-align:right"><div style="font:700 14px Manrope">${camStudyLabel(weekTotal)}</div><div class="muted" style="font-size:10px;margin-top:4px">Last 7 days</div></div>
    </div>
    <div class="actions" style="margin-top:10px"><button type="button" class="btn secondary" style="padding:6px 10px;font-size:10px" onclick="navigate('camstudy')">Open Cam Study</button></div>
  </div>`;
}

function pruneBreakLogs(){
  db.breakLogs=db.breakLogs||[];
  const cut=igNow(); cut.setDate(cut.getDate()-14);
  const cutKey=dateKeyFromDate(cut);
  db.breakLogs=db.breakLogs.filter(b=>(b.date||'')>=cutKey);
}
function recentBreakLogs(days=7){
  pruneBreakLogs();
  const cut=igNow(); cut.setDate(cut.getDate()-(days-1));
  const cutKey=dateKeyFromDate(cut);
  return (db.breakLogs||[]).filter(b=>(b.date||'')>=cutKey).slice().sort((a,b)=>(b.date+String(b.at||'')).localeCompare(a.date+String(a.at||'')));
}
function clearBreakTimer(){
  clearInterval(breakInterval); breakInterval=null; breakEndAt=0; breakSeconds=0;
}
function enterBreakMode(){
  breakMode=true;
  if(!breakStartedAt) breakStartedAt=Date.now();
  setTimerStateText('ON BREAK ☕');
  try{
    sendTopNotification('☕ IGRIS · On break',`Focus paused • Today ${todayFocusLabel()}`,'igris-focus-timer',{silent:true,requireInteraction:false});
  }catch(_){}
}
function breakEndText(){
  if(!breakEndAt) return '';
  return new Date(breakEndAt).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
}
function pushBreakNotif(force){
  if(!breakMode || !breakEndAt) return;
  const left=Math.max(0,Math.ceil((breakEndAt-Date.now())/1000));
  const endTxt=breakEndText();
  try{
    sendTopNotification(
      `☕ Break • ${fmtClock(left)} left`,
      `Ends at ${endTxt} · phir focus start karo`,
      'igris-focus-timer',
      {silent:true, requireInteraction:true}
    );
  }catch(_){}
}
function startBreakCountdown(mins){
  mins=Math.max(1,Math.min(180,parseInt(mins,10)||10));
  enterBreakMode();
  breakSeconds=mins*60;
  breakEndAt=Date.now()+breakSeconds*1000;
  clearInterval(breakInterval);
  pushBreakNotif(true);
  breakInterval=setInterval(()=>{
    if(!breakMode){clearBreakTimer();return}
    breakSeconds=Math.max(0,Math.ceil((breakEndAt-Date.now())/1000));
    const el=document.getElementById('breakCountdown');
    if(el) el.textContent=fmtClock(breakSeconds)+' left · ends '+breakEndText();
    if(breakSeconds<=0){
      clearBreakTimer();
      try{
        sendTopNotification('⏰ Break over!','Wapas focus start karo 💪','igris-break-done',{requireInteraction:true,renotify:true,silent:false,vibrate:[200,100,200]});
        playSfx('ohno');
      }catch(_){}
      toast('Break over — focus start karo');
      const st=document.getElementById('timerState'); if(st) st.textContent='BREAK OVER — READY';
    }else if(breakSeconds%(igrisNotifGap()===60000?60:10)===0){
      pushBreakNotif(false);
    }
  },1000);
  toast(`${mins} min break · ends ${breakEndText()}`);
  render();
}
window.startBreakCountdown=startBreakCountdown;
window.applyCustomBreak=()=>{
  const inp=document.getElementById('customBreakMin');
  const v=parseInt(inp&&inp.value,10);
  if(!v||v<1||v>180){toast('Break 1–180 min me daalo');return}
  startBreakCountdown(v);
};

function saveBreakLog(mins, tag, note){
  if(mins<1) return;
  db.breakLogs=db.breakLogs||[];
  db.breakLogs.push({
    id:crypto.randomUUID(),
    date:today(),
    at:new Date().toISOString(),
    mins,
    tag:tag||'Other',
    note:(note||'').trim()
  });
  pruneBreakLogs();
  save();
}
/** Call when leaving break (resume focus). Optional log prompt. */
function endBreakBeforeFocus(){
  clearBreakTimer();
  if(!breakStartedAt && !breakMode){ breakMode=false; return; }
  const mins=breakStartedAt?Math.max(0,Math.round((Date.now()-breakStartedAt)/60000)):0;
  breakStartedAt=0;
  breakMode=false;
  if(mins>=1){
    const tag=prompt(`Break ${mins} min ho gaya.\nKya kiya? (Cancel = skip log)\n\nOptions: ${BREAK_TAGS.join(' / ')}`,'Restroom');
    if(tag!==null){
      const cleaned=String(tag).trim()||'Other';
      saveBreakLog(mins, cleaned, '');
      toast(`Break logged · ${mins}m · ${cleaned}`);
    }
  }
}

function startTimer(){
  if(timerRunning){
    timerTick();
    if(!timerRunning)return;
    clearInterval(timerInterval);
    pauseMissionClock();
    timerRunning=false;
    timerEndAt=0;
    closeOngoingNotif();
    if(timerMissionId)flushMissionSession();else flushPlainTimerSession();
    setTimerStateText('PAUSED');
    updateTimerDOM();
    refreshFocusPanels();
    // YPT-style: pause = enter break mode
    enterBreakMode();
    refreshFocusPanels();
    return;
  }
  // Resuming / starting focus — close any break first
  endBreakBeforeFocus();
  if(timerSeconds<=0){timerSeconds=timerInitial;plainTimerSessionId=null;}
  if(!igRunStart||timerSeconds>=timerInitial){igRunStart=Date.now();plainTimerSessionId=null;}
  timerRunning=true;
  lastPlainTimerFlush=Date.now();
  if(timerMissionId)runStartedAt=Date.now();
  lastMissionFlush=Date.now();
  topBannerHidden=false;
  timerEndAt=Date.now()+timerSeconds*1000;
  ongoingNotifLast=0;
  clearInterval(timerInterval);
  timerInterval=setInterval(timerTick,500);
  setTimerStateText('FOCUS SESSION ACTIVE');
  updateTimerDOM();
  refreshFocusPanels();
  setTimeout(()=>{try{updateOngoingNotif(true)}catch(_){}},0);
}

const MARKS=['Imp','Easy','Medium','Hard'];
function normalizeMark(val){
  const raw=String(val||'').trim().toLowerCase();
  if(raw==='imp' || raw==='important')return 'Imp';
  if(raw==='easy')return 'Easy';
  if(raw==='hard')return 'Hard';
  if(raw==='medium' || raw==='med')return 'Medium';
  return 'Medium';
}
function markBadgeStyle(mk){
  if(mk==='Imp')return 'background:#5c3d08;color:#ffd369;border-color:#a36d10';
  if(mk==='Hard')return 'background:#5e141f;color:#ff9aa6;border-color:#b8283e';
  if(mk==='Easy')return 'background:#12442f;color:#86efac;border-color:#1f7a55';
  return 'background:#1d2742;color:#93c5fd;border-color:#2d4375';
}

window.setPracticeTab=t=>{clearInterval(quizClockInterval);practiceTab=t;render()};
window.setAttemptChapterFilter=ch=>{attemptChapterFilter=ch;render()};
window.selectQuizSubject=sub=>{selectedQuizSubject=sub;render()};
window.exitActiveQuiz=(force)=>{
  if(!force && activeQuiz && quizIdx < activeQuiz.length){
    const answered = Object.keys(quizAnswers||{}).length;
    const msg = answered
      ? `Quiz chhod rahe ho?\n\n• OK = Progress save karke exit (Q${quizIdx+1}/${activeQuiz.length}, ${answered} answered)\n• Cancel = wapas quiz pe`
      : `Quiz exit karein? Progress abhi nahi hai.`;
    if(!confirm(msg)) return;
  }
  clearQuizPace();
  clearInterval(quizClockInterval);
  if(activeQuiz && quizIdx < activeQuiz.length) saveQuizProgress();
  activeQuiz=null;quizIdx=0;quizAnswered=false;quizPickedIdx=null;quizElapsedSec=0;quizAnswers={};skipDrill=false;
  render();
};
window.finishQuizEarly=()=>{
  if(!activeQuiz)return;
  if(!confirm('Abhi tak ke answers submit karke attempt save karein?'))return;
  clearQuizPace();
  // mark remaining unanswered as skipped
  for(let i=0;i<activeQuiz.length;i++){
    if(!quizAnswers[i]) quizAnswers[i]={picked:-1,correct:false,skipped:true};
  }
  recomputeQuizScore();
  quizIdx=activeQuiz.length;
  saveQuizAttemptIfDone();
  render();
  playSfx('guitar');
};
window.launchChapterBtn=btn=>{
  const sub=btn?.dataset?.sub||'All';
  const chap=btn?.dataset?.chap||'All';
  startSavedQuiz(sub,chap,'All');
};

function startQuizStopwatch(){
  clearInterval(quizClockInterval);
  if(!activeQuiz || quizIdx>=activeQuiz.length)return;
  quizClockInterval=setInterval(()=>{
    quizElapsedSec++;
    const el=document.getElementById('quizLiveClock');
    if(el)el.textContent=fmtMMSS(quizElapsedSec);
  },1000);
}
function clearQuizPace(){
  clearInterval(quizPaceInterval);
  quizPaceInterval=null;
  quizPaceLeft=0;
}
function getQuizPaceSec(){
  const n=parseInt(db.settings&&db.settings.quizPaceSec,10);
  return [0,45,60,90].includes(n)?n:0;
}
window.setQuizPace=sec=>{
  db.settings=db.settings||{};
  db.settings.quizPaceSec=parseInt(sec,10)||0;
  save();
  if(activeQuiz&&quizIdx<activeQuiz.length&&!quizAnswered)startQuizPace();
  else render();
  toast(db.settings.quizPaceSec?`Pace: ${db.settings.quizPaceSec}s / Q`:'Pace timer OFF');
};
function startQuizPace(){
  clearQuizPace();
  const sec=getQuizPaceSec();
  if(!sec||!activeQuiz||quizIdx>=activeQuiz.length||quizAnswered)return;
  quizPaceLeft=sec;
  const tick=()=>{
    const el=document.getElementById('quizPaceClock');
    if(el){
      el.textContent=String(quizPaceLeft);
      el.style.color=quizPaceLeft<=10?'#ef4444':(quizPaceLeft<=20?'#f59e0b':'');
    }
  };
  tick();
  quizPaceInterval=setInterval(()=>{
    if(quizAnswered||!activeQuiz||quizIdx>=activeQuiz.length){clearQuizPace();return}
    quizPaceLeft--;
    tick();
    if(quizPaceLeft<=0){
      clearQuizPace();
      // time up → auto skip (NEET pressure)
      if(!quizAnswered){
        toast('Time up — skipped');
        skipQuizQuestion();
      }
    }
  },1000);
}

function getChaptersForSubject(sub){
  const fromDb=(db.chapters[sub]||[]).map(c=>c.name);
  const fromSyl=NEET_SYLLABUS[sub]||[];
  const fromQuiz=(db.quizzes||[]).filter(q=>q.subject===sub).map(q=>q.chapter).filter(Boolean);
  return [...new Set([...fromDb,...fromSyl,...fromQuiz])];
}

function topicKey(sub,ch){return String(sub||'')+'||'+String(ch||'').trim()}
function getTopics(sub,ch){db.topics=db.topics||{};return db.topics[topicKey(sub,ch)]||[]}
window.toggleTopicGroup=el=>{const k=el.dataset.key;if(el.open)topicOpenGroups.add(k);else topicOpenGroups.delete(k)};
window.addPracticeTopic=btn=>{
  const inp=btn.parentElement.querySelector('input');
  const name=(inp.value||'').trim();
  if(!name){toast('Topic ka naam likho.');return}
  const key=topicKey(btn.dataset.sub,btn.dataset.chap);
  db.topics=db.topics||{};
  const list=db.topics[key]=db.topics[key]||[];
  if(list.some(t=>t.toLowerCase()===name.toLowerCase())){toast('Ye topic pehle se hai.');return}
  list.push(name);
  topicOpenGroups.add(key);
  save();render();toast('Topic add ho gaya.');
};
window.deletePracticeTopic=btn=>{
  const key=topicKey(btn.dataset.sub,btn.dataset.chap);
  const list=(db.topics||{})[key]||[];
  const i=parseInt(btn.dataset.i,10);
  if(!(i>=0&&i<list.length))return;
  if(!confirm('Ye topic delete karein?'))return;
  list.splice(i,1);
  if(!list.length)delete db.topics[key];
  save();render();
};
window.startTopicQuiz=btn=>{
  const sub=btn.dataset.sub,chap=btn.dataset.chap,top=btn.dataset.topic;
  const pool=(db.quizzes||[]).filter(q=>String(q.subject||'').trim().toLowerCase()===sub.toLowerCase()&&String(q.chapter||'').trim().toLowerCase()===chap.trim().toLowerCase()&&String(q.topic||'').trim().toLowerCase()===top.trim().toLowerCase());
  if(!pool.length){
    toast('Is topic ke MCQs nahi hain. Bulk JSON mein "topic":"'+top+'" field daalo, phir Start chalega.');
    return;
  }
  beginQuizSession(pool,{subject:sub,chapter:chap+' • '+top});
};
function topicsBlockHTML(sub,ch,subBank){
  const key=topicKey(sub,ch),list=getTopics(sub,ch);
  return `<details class="group" style="margin:4px 0 10px" data-key="${esc(key)}" ${topicOpenGroups.has(key)?'open':''} ontoggle="toggleTopicGroup(this)">
    <summary><span>📑 Topics</span><span class="tag ${list.length?'green':''}">${list.length}</span></summary>
    <div class="group-body" style="padding:8px 12px 10px">
      ${list.map((t,i)=>{
        const n=subBank.filter(x=>String(x.chapter||'').trim().toLowerCase()===ch.trim().toLowerCase()&&String(x.topic||'').trim().toLowerCase()===t.toLowerCase()).length;
        return `<div class="list-item" style="gap:8px">
          <span style="flex:1;min-width:0"><b style="font-size:12px">${esc(t)}</b> <span class="tag ${n?'green':''}">${n} Qs</span></span>
          <span style="display:flex;gap:6px;align-items:center;flex-shrink:0">
            <button type="button" class="btn ${n?'secondary':'ghost'}" style="padding:4px 8px;font-size:10px" data-sub="${esc(sub)}" data-chap="${esc(ch)}" data-topic="${esc(t)}" onclick="startTopicQuiz(this)">${n?'Start':'0 Qs'}</button>
            <button type="button" class="icon-btn" style="padding:2px 6px" data-sub="${esc(sub)}" data-chap="${esc(ch)}" data-i="${i}" onclick="deletePracticeTopic(this)">×</button>
          </span>
        </div>`;
      }).join('')||'<div class="muted" style="font-size:11px;padding:6px 0">Abhi koi topic nahi. Neeche naam likh ke Add karo.</div>'}
      <div class="actions" style="margin-top:8px;gap:6px">
        <input placeholder="Naya topic (e.g. Meiosis)" style="flex:1;min-width:0" onkeydown="if(event.key==='Enter'){event.preventDefault();this.nextElementSibling.click()}">
        <button type="button" class="btn" style="padding:5px 10px" data-sub="${esc(sub)}" data-chap="${esc(ch)}" onclick="addPracticeTopic(this)">＋ Add</button>
      </div>
      <p class="muted" style="font-size:10px;margin:8px 0 0;line-height:1.5">Tip: Quiz start tab hota hai jab imported JSON mein same chapter + <b>"topic"</b> field match kare. Bina topic field ke sirf chapter quiz chalega.</p>
    </div>
  </details>`;
}

window.setQuestionMark=(markVal)=>{
  const norm=normalizeMark(markVal);
  if(!activeQuiz||!activeQuiz[quizIdx])return;
  const curQ=activeQuiz[quizIdx];
  curQ.mark=norm;
  const bankItem=(db.quizzes||[]).find(x=>x.id===curQ.id || x.q===curQ.q);
  if(bankItem)bankItem.mark=norm;
  save();
  render();
  toast(`Tagged as ${norm}`);
};

window.loadSampleJson=()=>{
  const ta=document.getElementById('bulkJsonInput');
  if(ta){ta.value=SAMPLE_JSON;toast('Sample NEET JSON loaded.')}
};

function quizKey(sub,chap,mark){return [sub,chap,mark].map(x=>String(x||'All').trim().toLowerCase()).join('|')}
function saveQuizProgress(){
  if(!activeQuizKey||!activeQuiz)return;
  db.quizProgress=db.quizProgress||{};
  if(quizIdx>=activeQuiz.length){delete db.quizProgress[activeQuizKey];save();return}
  db.quizProgress[activeQuizKey]={ids:activeQuiz.map(q=>q.id),idx:quizIdx,score:quizScore,wrong:quizWrongList,elapsed:quizElapsedSec,answered:quizAnswered,picked:quizPickedIdx,answers:quizAnswers,meta:activeQuizMeta,updatedAt:Date.now()};
  save();
}
window.restartActiveQuiz=()=>{
  if(!activeQuizKey){toast('Is quiz ko restart nahi kar sakte.');return}
  if(!confirm('Quiz reset karke pehle question se shuru karein?'))return;
  if(db.quizProgress)delete db.quizProgress[activeQuizKey];
  save();
  clearInterval(quizClockInterval);
  const key=activeQuizKey;
  activeQuiz=null;
  if(String(key).startsWith('sheet:')){
    const rest=String(key).slice(6); // id or id:Mark
    const parts=rest.split(':');
    const sid=parts[0];
    const mk=parts[1]||'All';
    startPracticeSheet(sid, mk, true);
    return;
  }
  if(!activeQuizArgs){toast('Is quiz ko restart nahi kar sakte.');return}
  const args=activeQuizArgs;
  startSavedQuiz(args[0],args[1],args[2]);
};
window.resetChapterProgress=btn=>{
  const key=quizKey(btn.dataset.sub,btn.dataset.chap,'All');
  if(db.quizProgress&&db.quizProgress[key]){delete db.quizProgress[key];save();render();toast('Is chapter ka progress reset ho gaya.')}
};
function beginQuizSession(items,meta,key=null,args=null){
  activeQuizKey=key;
  activeQuizArgs=args;
  activeQuiz=items.map(x=>({...x,mark:normalizeMark(x.mark||x.tag)}));
  activeQuizMeta=meta||{};
  quizIdx=0;
  quizScore=0;
  quizAnswered=false;
  quizPickedIdx=null;
  quizWrongList=[];
  quizAnswers={};
  quizReview=new Set();
  quizElapsedSec=0;
  clearQuizPace();
  skipDrill=!!(meta&&meta.skipDrill);
  drillNet=0;drillForced=0;drillRight=0;drillWrong=0;drillSkip=0;
  practiceTab='quiz';
  render();
  startQuizPace();
}
function restoreQuizAnswerState(idx){
  const saved=quizAnswers[idx];
  if(saved && saved.picked!==-1 && !saved.skipped){
    // previously answered — lock and show pick
    quizAnswered=true;
    quizPickedIdx=saved.picked;
  }else if(saved && (saved.skipped || saved.picked===-1)){
    // skipped earlier — allow re-attempt, don't show answer
    quizAnswered=false;
    quizPickedIdx=null;
    // clear skip so a new answer can replace it
  }else{
    quizAnswered=false;
    quizPickedIdx=null;
  }
}
function recomputeQuizScore(){
  if(!activeQuiz){quizScore=0;return}
  let s=0;
  const wrong=[];
  for(let i=0;i<activeQuiz.length;i++){
    const a=quizAnswers[i];
    if(!a||a.picked===-1)continue;
    const q=activeQuiz[i];
    if(a.picked===q.ans)s++;
    else wrong.push({q:q.q,picked:q.opts[a.picked],correct:q.opts[q.ans],mark:normalizeMark(q.mark||q.tag),exp:q.exp||''});
  }
  quizScore=s;
  quizWrongList=wrong;
}
window.startSkipDrill=(n=15)=>{
  const bank=db.quizzes||[];
  if(bank.length<3){toast('Pehle Practice tab se kam se kam 3 MCQ import karo.');return}
  const pool=[...bank].sort(()=>Math.random()-0.5).slice(0,Math.min(n,bank.length));
  beginQuizSession(pool,{subject:'Mixed',chapter:'NEET Skip Drill',skipDrill:true});
  toast(`Skip drill: ${pool.length} Qs • +4 / −1 / 0 skip`);
};

function parseQuizJsonText(raw){
  let t=String(raw||'').trim();
  if(!t || t==='Thinking...')throw new Error('Empty output');
  // strip markdown fences anywhere
  t=t.replace(/```json\s*/gi,'').replace(/```\s*/g,'');
  // common AI mess: smart quotes, trailing commas before ] or }
  t=t.replace(/[\u201C\u201D\u201E\u201F\u2033\u2036]/g,'"')
     .replace(/[\u2018\u2019\u201A\u201B\u2032\u2035]/g,"'")
     .replace(/,\s*([}\]])/g,'$1');
  let start=t.indexOf('['), end=t.lastIndexOf(']');
  if(start<0)throw new Error('No JSON array found ([ ... ])');
  // if response was truncated (no closing ]), recover complete objects
  if(end<=start){
    const slice=t.slice(start);
    const objs=[];
    let depth=0, objStart=-1, inStr=false, esc=false;
    for(let i=0;i<slice.length;i++){
      const c=slice[i];
      if(inStr){
        if(esc)esc=false;
        else if(c==='\\')esc=true;
        else if(c==='"')inStr=false;
        continue;
      }
      if(c==='"'){inStr=true;continue}
      if(c==='{'){if(depth===0)objStart=i;depth++}
      else if(c==='}'){
        depth--;
        if(depth===0&&objStart>=0){
          try{objs.push(JSON.parse(slice.slice(objStart,i+1)))}catch(_){}
          objStart=-1;
        }
      }
    }
    if(!objs.length)throw new Error('JSON incomplete / truncated');
    t=JSON.stringify(objs);
  }else{
    t=t.slice(start,end+1);
  }
  let arr;
  try{arr=JSON.parse(t)}catch(e){
    // last resort: extract individual {..} objects
    const objs=[];
    let depth=0, objStart=-1, inStr=false, escCh=false;
    for(let i=0;i<t.length;i++){
      const c=t[i];
      if(inStr){
        if(escCh)escCh=false;
        else if(c==='\\')escCh=true;
        else if(c==='"')inStr=false;
        continue;
      }
      if(c==='"'){inStr=true;continue}
      if(c==='{'){if(depth===0)objStart=i;depth++}
      else if(c==='}'){
        depth--;
        if(depth===0&&objStart>=0){
          try{objs.push(JSON.parse(t.slice(objStart,i+1)))}catch(_){}
          objStart=-1;
        }
      }
    }
    if(!objs.length)throw new Error('JSON parse failed: '+(e.message||e));
    arr=objs;
  }
  if(!Array.isArray(arr)||!arr.length)throw new Error('Empty array');
  const cleaned=[];
  for(const item of arr){
    if(!item||typeof item!=='object')continue;
    const q=item.q||item.question||item.Q;
    let opts=item.opts||item.options||item.opt;
    if(typeof opts==='string'){
      try{opts=JSON.parse(opts)}catch(_){opts=opts.split(/\n|\|/).map(s=>s.trim()).filter(Boolean)}
    }
    if(!q || !Array.isArray(opts) || opts.length<2)continue;
    let ansIdx=0;
    const ans=item.ans??item.answer??item.correct??0;
    if(typeof ans==='number')ansIdx=Math.max(0,Math.min(opts.length-1,ans));
    else if(typeof ans==='string'){
      const letterMap={A:0,B:1,C:2,D:3};
      const up=ans.trim().toUpperCase();
      if(up in letterMap)ansIdx=letterMap[up];
      else{
        const found=opts.findIndex(o=>String(o).trim().toLowerCase()===ans.trim().toLowerCase());
        ansIdx=found>=0?found:0;
      }
    }
    const mk=normalizeMark(item.mark||item.tag||item.difficulty);
    cleaned.push({
      id:crypto.randomUUID(),
      subject:item.subject||'Biology',
      chapter:item.chapter||'General Practice',
      q:String(q).trim(),
      opts:opts.map(o=>String(o)),
      ans:ansIdx,
      mark:mk,
      topic:String(item.topic||'').trim(),
      exp:String(item.exp||item.explanation||'').trim()
    });
  }
  if(!cleaned.length)throw new Error('No valid MCQs (need q + opts[2+])');
  return cleaned;
}
window.importBulkJson=()=>{
  const ta=document.getElementById('bulkJsonInput');
  if(!ta||!ta.value.trim()){toast('Paste JSON first.');return}
  try{
    const cleaned=parseQuizJsonText(ta.value);
    db.quizzes=db.quizzes||[];
    db.quizzes.push(...cleaned);
    save();
    const chapters=[...new Set(cleaned.map(x=>x.chapter))];
    beginQuizSession(cleaned,{subject:cleaned[0].subject||'Mixed',chapter:chapters.length===1?chapters[0]:'Mixed Chapters'});
    toast(`${cleaned.length} MCQs imported & quiz started!`);
  }catch(err){
    toast('Invalid JSON format. Check brackets and commas.');
  }
};
async function callGemini(prompt){
  const key=(db.settings.geminiKey||'').trim();
  if(!key)throw new Error('NO_KEY');
  if(!prompt)throw new Error('NO_PROMPT');
  const models=['gemini-3.8-flash','gemini-3.6-flash','gemini-flash-latest'];
  let lastErr='';
  for(const m of models){
    for(let t=0;t<2;t++){
      try{
        const url='https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent?key='+encodeURIComponent(key);
        const res=await fetch(url,{
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({
            contents:[{parts:[{text:prompt}]}],
            generationConfig:{temperature:0.4,maxOutputTokens:8192}
          })
        });
        const data=await res.json();
        if(data?.error?.message){lastErr=data.error.message;await new Promise(r=>setTimeout(r,1500));continue}
        const text=data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if(text)return text;
        lastErr='Empty Gemini response';
      }catch(e){lastErr=String(e.message||e)}
    }
  }
  throw new Error(lastErr||'Gemini failed');
}
window.vaultMakeQuiz=async(id)=>{
  const v=(db.vault||[]).find(x=>x.id===id);
  if(!v){toast('Vault item missing.');return}
  const sub=(v.subject&&v.subject!=='Formula / Notes')?v.subject:'Physics';
  const chap=(v.chapter||v.title||'General').trim();
  const topic=`Material: "${v.title}"${v.category?' ('+v.category+')':''}. NCERT + NEET PYQ style from this chapter.`;
  const prompt=`Act as a NEET exam question maker for ${sub} (Chapter: "${chap}", Topic: "${topic}"). Create 12 NCERT-aligned multiple choice questions. Return ONLY a valid JSON array in this exact schema with no extra text:\n[{"subject":"${sub}","chapter":"${chap}","q":"Question text","opts":["Option A","Option B","Option C","Option D"],"ans":0,"mark":"Imp","exp":"Short clear explanation"}]`;
  const key=(db.settings.geminiKey||'').trim();
  if(!key){
    aiOutput=prompt;
    navigate('aitutor');
    setTimeout(()=>{
      const box=document.getElementById('aiPromptBox');
      if(box)box.textContent=prompt;
      navigator.clipboard?.writeText(prompt).catch(()=>{});
      toast('Key nahi mili — prompt copy ho gaya. AI Tutor mein Gemini key save karo ya GPT mein paste karo.');
    },80);
    return;
  }
  toast('Gemini se 12 MCQ ban rahe hain…');
  try{
    const text=await callGemini(prompt);
    const cleaned=parseQuizJsonText(text);
    db.quizzes=db.quizzes||[];
    db.quizzes.push(...cleaned);
    save();
    beginQuizSession(cleaned,{subject:sub,chapter:chap});
    toast(`${cleaned.length} MCQs Vault se ban ke quiz start!`);
  }catch(e){
    const msg=String(e.message||e);
    if(msg==='NO_KEY')toast('Gemini key AI Tutor mein save karo.');
    else{
      aiOutput=prompt+'\n\n--- Gemini error ---\n'+msg;
      navigate('aitutor');
      setTimeout(()=>{
        const box=document.getElementById('aiPromptBox');
        if(box)box.textContent=prompt;
        toast('Gemini fail: '+msg.slice(0,80)+' — prompt ready, paste GPT/Claude mein.');
      },80);
    }
  }
};

window.startSavedQuiz=(subFilter='All',chapFilter='All',markFilter='All')=>{
  const targetMark=markFilter==='All'?'All':normalizeMark(markFilter);
  const normSub=String(subFilter||'All').trim().toLowerCase();
  const normChap=String(chapFilter||'All').trim().toLowerCase();
  const pool=(db.quizzes||[]).filter(q=>{
    const qMark=normalizeMark(q.mark||q.tag);
    const qSub=String(q.subject||'').trim().toLowerCase();
    const qChap=String(q.chapter||'').trim().toLowerCase();
    return (normSub==='all'||qSub===normSub) &&
           (normChap==='all'||qChap===normChap) &&
           (targetMark==='All'||qMark===targetMark);
  });
  if(!pool.length){toast(`No ${targetMark==='All'?'saved':targetMark} MCQs found for this selection.`);return}
  const labelChap=chapFilter==='All'?(targetMark==='All'?'All Chapters':`${targetMark} Marked`):chapFilter;
  const key=quizKey(subFilter,chapFilter,markFilter);
  const prog=(db.quizProgress||{})[key];
  if(prog&&prog.ids&&prog.idx<prog.ids.length){
    const go=confirm(`Last attempt: Q${(prog.idx||0)+1}/${prog.ids.length} (score ${prog.score||0}).\n\nOK = Continue\nCancel = Restart from Q1`);
    if(go){
      const bank=db.quizzes||[];
      const rebuilt=prog.ids.map(id=>bank.find(q=>q.id===id)).filter(Boolean);
      if(rebuilt.length===prog.ids.length){
        activeQuiz=rebuilt.map(x=>({...x,mark:normalizeMark(x.mark||x.tag)}));
        activeQuizMeta=prog.meta||{subject:subFilter,chapter:labelChap};
        activeQuizKey=key;
        activeQuizArgs=[subFilter,chapFilter,markFilter];
        quizIdx=prog.idx;quizScore=prog.score||0;quizWrongList=prog.wrong||[];quizElapsedSec=prog.elapsed||0;
        quizAnswers=prog.answers||{};
        if(quizAnswers[quizIdx] && quizAnswers[quizIdx].picked!==undefined && quizAnswers[quizIdx].picked!==-1 && !quizAnswers[quizIdx].skipped){
          quizAnswered=true;quizPickedIdx=quizAnswers[quizIdx].picked;
        }else{
          quizAnswered=false;
          quizPickedIdx=(quizAnswers[quizIdx]&&quizAnswers[quizIdx].picked>=0)?quizAnswers[quizIdx].picked:null;
        }
        skipDrill=!!(activeQuizMeta&&activeQuizMeta.skipDrill);
        practiceTab='quiz';
        render();
        toast(`Continue: Q${quizIdx+1}/${activeQuiz.length}`);
        return;
      }
    }
    delete db.quizProgress[key];
    save();
  }
  beginQuizSession(pool,{subject:subFilter,chapter:labelChap},key,[subFilter,chapFilter,markFilter]);
};

window.retryAttemptWrongQuestions=(attemptId)=>{
  const att=(db.quizAttempts||[]).find(a=>a.id===attemptId);
  const wrong=att && att.wrongItems ? att.wrongItems : [];
  if(!wrong.length){toast('No wrong questions in this attempt!');return}
  const qBank=db.quizzes||[];
  const rebuilt=wrong.map(w=>{
    const matched=qBank.find(q=>q.q===w.q);
    if(matched)return {...matched};
    const opts=[w.picked,w.correct].filter(Boolean);
    if(opts.length<2)opts.push('Option A','Option B');
    const ansIdx=Math.max(0,opts.indexOf(w.correct));
    return {
      id:crypto.randomUUID(),
      subject:att.subject||'Biology',
      chapter:att.chapter||'Wrong Q Re-Test',
      q:w.q,
      opts,
      ans:ansIdx,
      mark:normalizeMark(w.mark||'Hard'),
      exp:w.exp||`True Answer: ${w.correct}`
    };
  });
  beginQuizSession(rebuilt,{subject:att.subject||'Mixed',chapter:`${att.chapter} (Wrong Qs)`});
  toast(`Starting ${rebuilt.length} missed question(s)!`);
};

function saveQuizAttemptIfDone(){
  clearInterval(quizClockInterval);
  if(!activeQuiz||!activeQuiz.length)return;
  const total=activeQuiz.length;
  const acc=Math.round(quizScore/total*100);
  const avgSec=Math.max(1,Math.round(quizElapsedSec/total));
  db.quizAttempts=db.quizAttempts||[];
  db.quizAttempts.push({
    id:crypto.randomUUID(),
    date:today(),
    subject:activeQuizMeta.subject||'Mixed',
    chapter:activeQuizMeta.chapter||'General Practice',
    sheetId:activeQuizMeta.sheetId||null,
    score:quizScore,
    total,
    accuracy:acc,
    elapsedSec:quizElapsedSec,
    avgSec,
    marksSummary:activeQuiz.map(q=>({q:q.q,mark:normalizeMark(q.mark||q.tag)})),
    wrongItems:quizWrongList.slice()
  });
  if(activeQuizKey&&db.quizProgress)delete db.quizProgress[activeQuizKey];
  save();
  toast(`Attempt saved (${acc}% • ${avgSec}s/Q)!`);
}

const WHY_OPTS=['Silly mistake','Concept gap','Lack of revision','Not reading properly','Calculation','Formula recall','Other'];
function findMistakeForQuestion(q){
  if(!q) return null;
  // 1) linked id from this quiz answer
  const ans = quizAnswers && quizAnswers[quizIdx];
  if(ans && ans.mistakeId){
    const byId = db.mistakes.find(x => x.id === ans.mistakeId);
    if(byId) return byId;
  }
  // 2) match by question text (open mistakes first)
  const needle = String(q.q || '').slice(0, 60);
  if(!needle) return null;
  let m = db.mistakes.find(x => !x.closed && String(x.error || '').includes(needle));
  if(m) return m;
  // 3) any mistake (including closed) with same stem
  m = db.mistakes.find(x => String(x.error || '').includes(needle));
  return m || null;
}
function whyBoxInner(m){
  if(!m) return '<div class="muted" style="font-size:11px">Mistake link missing — Next pe jaake wapas aao.</div>';
  const cur = m.type;
  const mid = String(m.id || '');
  return `<div class="muted" style="font-size:11px;margin-bottom:8px">Kyu galat hua? <span style="opacity:.7">(Mistake Hunter me save)</span>${cur && cur!=='Untagged'?` · <b style="color:var(--red)">${esc(cur)}</b>`:''}</div>
  <div class="why-chips" data-mistake-id="${esc(mid)}">${WHY_OPTS.map(o=>`<button type="button" class="why-chip ${cur===o?'active':''}" data-why="${esc(o)}" onclick="event.preventDefault();event.stopPropagation();setWhyWrong('${mid.replace(/'/g,"\'")}','${o.replace(/'/g,"\'")}')">${o}</button>`).join('')}</div>
  ${cur==='Other'?`<input class="why-note" placeholder="Apna reason likho…" value="${esc(m.whyNote||'')}" oninput="setWhyNote('${mid.replace(/'/g,"\'")}',this.value)">`:''}`;
}
function whyForQuestionHTML(q){
  if(!quizAnswered||quizPickedIdx===-1||quizPickedIdx===q.ans)return '';
  let m = findMistakeForQuestion(q);
  // auto-create if somehow missing
  if(!m){
    m = {
      id: crypto.randomUUID(),
      date: today(),
      subject: q.subject || 'Biology',
      type: 'Untagged',
      chapter: q.chapter || 'Quiz Practice',
      error: `Wrong MCQ: ${q.q} (Picked: ${q.opts[quizPickedIdx]}) | True Answer: ${q.opts[q.ans]}`,
      fix: q.exp ? `True Answer: ${q.opts[q.ans]}. ${q.exp}` : `True Answer: ${q.opts[q.ans]}.`
    };
    db.mistakes = db.mistakes || [];
    db.mistakes.push(m);
    if(quizAnswers[quizIdx]) quizAnswers[quizIdx].mistakeId = m.id;
    save();
  } else if(quizAnswers[quizIdx] && !quizAnswers[quizIdx].mistakeId){
    quizAnswers[quizIdx].mistakeId = m.id;
  }
  return `<div class="why-box" id="whyBox">${whyBoxInner(m)}</div>`;
}
window.setWhyWrong=(id,opt)=>{
  try{
    if(!id || !opt){ toast('Why option missing'); return; }
    let m = db.mistakes.find(x => x.id === id);
    if(!m){
      // fallback: current question's mistake
      m = activeQuiz && activeQuiz[quizIdx] ? findMistakeForQuestion(activeQuiz[quizIdx]) : null;
    }
    if(!m){ toast('Mistake entry nahi mili — dubara answer submit karo'); return; }
    m.type = opt;
    if(opt !== 'Other') delete m.whyNote;
    if(quizAnswers[quizIdx]) quizAnswers[quizIdx].mistakeId = m.id;
    save();
    const el = document.getElementById('whyBox');
    if(el) el.innerHTML = whyBoxInner(m);
    // also paint chips directly in case DOM id drifted
    document.querySelectorAll('.why-chip').forEach(btn=>{
      btn.classList.toggle('active', btn.getAttribute('data-why') === opt);
    });
    toast(`Reason: ${opt}`);
  }catch(e){
    console.warn('setWhyWrong', e);
    toast('Why save fail');
  }
};
window.setWhyNote=(id,v)=>{
  const m = db.mistakes.find(x=>x.id===id) || (activeQuiz && activeQuiz[quizIdx] ? findMistakeForQuestion(activeQuiz[quizIdx]) : null);
  if(m){ m.whyNote=v; save(); }
};

window.answerQuizOpt=(choiceIdx)=>{
  // Select only — answer reveals after Submit
  if(quizAnswered||!activeQuiz||!activeQuiz[quizIdx])return;
  quizPickedIdx=choiceIdx;
  render();
};
window.submitQuizAnswer=()=>{
  if(quizAnswered||!activeQuiz||!activeQuiz[quizIdx])return;
  if(quizPickedIdx===null||quizPickedIdx===undefined||quizPickedIdx<0){
    toast('Pehle option select karo, phir Submit.');
    return;
  }
  quizAnswered=true;
  const choiceIdx=quizPickedIdx;
  const curQ=activeQuiz[quizIdx];
  const mk=normalizeMark(curQ.mark||curQ.tag);
  const isCorrect=choiceIdx===curQ.ans;
  const trueAnsText=curQ.opts[curQ.ans];
  quizAnswers[quizIdx]={picked:choiceIdx,correct:isCorrect};
  if(skipDrill){
    if(isCorrect){drillNet+=4;drillForced+=4;drillRight++}
    else{drillNet-=1;drillForced-=1;drillWrong++}
  }
  if(!isCorrect){
    playSfx('ohno');
    const needle = String(curQ.q||'').slice(0,60);
    let m = db.mistakes.find(x => !x.closed && String(x.error||'').includes(needle));
    if(!m){
      m = {
        id: crypto.randomUUID(),
        date: today(),
        subject: curQ.subject||'Biology',
        type: skipDrill ? 'Time management' : 'Untagged',
        chapter: curQ.chapter||'Quiz Practice',
        error: `Wrong MCQ [${mk}]: ${curQ.q} (Picked: ${curQ.opts[choiceIdx]}) | True Answer: ${trueAnsText}`,
        fix: curQ.exp ? `True Answer: ${trueAnsText}. ${curQ.exp}` : `True Answer: ${trueAnsText}.`
      };
      db.mistakes.push(m);
      toast('Saved to Mistake Hunter with True Answer.');
    }
    quizAnswers[quizIdx] = {picked: choiceIdx, correct: false, mistakeId: m.id};
    save();
  }
  if(isCorrect){
    playSfx('sparkle');
    addXp(2, 'Quiz correct');
  }else{
    addXp(-1, 'Quiz wrong');
  }
  clearQuizPace();
  recomputeQuizScore();
  if(quizIdx+1>=activeQuiz.length)saveQuizAttemptIfDone();else saveQuizProgress();
  render();
};
window.skipQuizQuestion=()=>{
  if(quizAnswered||!activeQuiz||!activeQuiz[quizIdx])return;
  clearQuizPace();
  playSfx('aachi');
  // Mark skipped — do NOT reveal answer; jump to next Q
  quizAnswers[quizIdx]={picked:-1,correct:false,skipped:true};
  if(skipDrill){
    drillSkip++;
    drillForced-=1;
  }
  recomputeQuizScore();
  if(quizIdx+1>=activeQuiz.length){
    quizIdx=activeQuiz.length;
    saveQuizAttemptIfDone();
    render();
    playSfx('guitar');
    return;
  }
  quizIdx++;
  restoreQuizAnswerState(quizIdx);
  saveQuizProgress();
  render();
  if(!quizAnswered)startQuizPace();
};

window.nextQuizQuestion=()=>{
  if(!activeQuiz)return;
  if(quizIdx+1>=activeQuiz.length){
    if(!quizAnswered && !quizAnswers[quizIdx]){toast('Answer or Skip before finishing.');return}
    clearQuizPace();
    quizIdx=activeQuiz.length;
    recomputeQuizScore();
    saveQuizAttemptIfDone();
    render();
    playSfx('guitar');
    return;
  }
  quizIdx++;
  restoreQuizAnswerState(quizIdx);
  saveQuizProgress();
  render();
  if(!quizAnswered)startQuizPace();
};
window.prevQuizQuestion=()=>{
  if(!activeQuiz||quizIdx<=0)return;
  clearQuizPace();
  quizIdx--;
  restoreQuizAnswerState(quizIdx);
  saveQuizProgress();
  render();
  if(!quizAnswered)startQuizPace();
};
window.toggleQuizReview=()=>{
  if(!activeQuiz||!activeQuiz[quizIdx])return;
  const id=activeQuiz[quizIdx].id||('idx-'+quizIdx);
  if(quizReview.has(id))quizReview.delete(id);else quizReview.add(id);
  // persist review marks on questions in db if they have real ids
  const q=activeQuiz[quizIdx];
  if(q&&q.id){
    const bank=db.quizzes||[];
    const found=bank.find(x=>x.id===q.id);
    if(found){found.review=quizReview.has(id);save()}
  }
  render();
  toast(quizReview.has(id)?'Marked for review 🚩':'Review mark removed');
};

window.deleteAttempt=(id)=>{
  db.quizAttempts=(db.quizAttempts||[]).filter(a=>a.id!==id);
  save();
  render();
  toast('Attempt deleted.');
};

window.clearSavedQuizzes=()=>{
  if(!confirm('Delete all imported MCQs?'))return;
  db.quizzes=[];
  db.quizProgress={};
  activeQuiz=null;
  save();
  render();
  toast('Saved MCQs cleared.');
};

window.retestResult=(mistakeId,passed)=>{
  const m=db.mistakes.find(x=>x.id===mistakeId);
  if(m){
    m.fixStreak=m.fixStreak||0;
    if(passed){
      m.fixStreak++;
      if(m.fixStreak>=2){
        m.closed=true;
        m.closedAt=today();
        toast('2 clears in a row — mistake closed.');
      }else{
        toast('1 more clear needed before it closes (fix loop).');
      }
    }else{
      m.fixStreak=0;
      toast('Still open. Loop resets — try again after a short revision.');
    }
    save();
  }
  retestIdx++;
  render();
};

window.focusMistakeRetest=(id)=>{
  const open=db.mistakes.filter(x=>!x.closed);
  const i=open.findIndex(x=>x.id===id);
  if(i<0){toast('Mistake already closed or missing.');return}
  retestIdx=i;
  practiceTab='retest';
  navigate('practice');
  toast('Fix loop opened for this mistake.');
};

function practiceView(){
  title('Practice & Quiz');
  const qBank=db.quizzes||[];
  const attempts=db.quizAttempts||[];
  const openMistakes=db.mistakes.filter(m=>!m.closed);
  const safeRetestIdx=openMistakes.length?(retestIdx%openMistakes.length):0;
  const curRetest=openMistakes[safeRetestIdx];
  const attemptChapters=['All',...new Set(attempts.map(a=>a.chapter).filter(Boolean))];
  const filteredAttempts=(attemptChapterFilter==='All'?attempts:attempts.filter(a=>a.chapter===attemptChapterFilter)).slice().reverse();

  const countByMark=(arr,mk)=>arr.filter(q=>normalizeMark(q.mark||q.tag)===mk).length;
  const impCount=countByMark(qBank,'Imp');
  const easyCount=countByMark(qBank,'Easy');
  const medCount=countByMark(qBank,'Medium');
  const hardCount=countByMark(qBank,'Hard');

  const chapStatsMap={};
  attempts.forEach(a=>{
    const ch=a.chapter||'General Practice';
    if(!chapStatsMap[ch])chapStatsMap[ch]={chapter:ch,subject:a.subject||'Mixed',count:0,totalQ:0,rightQ:0};
    chapStatsMap[ch].count++;
    chapStatsMap[ch].totalQ+=(a.total||0);
    chapStatsMap[ch].rightQ+=(a.score||0);
  });
  const chapSummaryList=Object.values(chapStatsMap).map(x=>({...x,acc:x.totalQ?Math.round(x.rightQ/x.totalQ*100):0}));

  const sheetCount = PRACTICE_SHEET_CATALOG.reduce((n,s)=>n+(s.count||0),0);
  return `<div class="tabs">
    <button type="button" class="tab ${practiceTab==='sheets'?'active':''}" onclick="setPracticeTab('sheets')">Practice Sheets <b>${PRACTICE_SHEET_CATALOG.length}</b></button>
    <button type="button" class="tab ${practiceTab==='quiz'?'active':''}" onclick="setPracticeTab('quiz')">Bulk JSON MCQ Quiz <b>${qBank.length}</b></button>
    <button type="button" class="tab ${practiceTab==='attempts'?'active':''}" onclick="setPracticeTab('attempts')">Saved Attempts <b>${attempts.length}</b></button>
    <button type="button" class="tab ${practiceTab==='retest'?'active':''}" onclick="setPracticeTab('retest')">Mistake Re-Test <b>${openMistakes.length}</b></button>
    <button type="button" class="tab ${practiceTab==='skipdrill'?'active':''}" onclick="setPracticeTab('skipdrill')">Skip Drill</button>
  </div>

  
  ${practiceTab==='sheets' && !(activeQuiz)?`
    <div class="card ps-hero" style="margin-bottom:14px">
      <div class="section-head" style="margin-top:0">
        <h2 class="ps-hero-title">Practice Sheets</h2>
        <small>CURATED PACKS • TRACKER + QUIZ RUNNER</small>
      </div>
      <p class="muted" style="font-size:12px;line-height:1.7;max-width:640px;margin:0 0 14px">Subject → Book → glowing sheet cards. Attempts, accuracy aur progress yahin dikhega. Keys 1–4 · skip · review · pace · resume.</p>
      <div class="tabs three" style="margin-bottom:14px">
        ${['Physics','Chemistry','Biology'].map(s=>`<button type="button" class="tab ${practiceSheetSubject===s?'active':''}" onclick="setPracticeSheetSubject('${s}')">${s}</button>`).join('')}
      </div>
      ${(()=>{
        const subSheets = PRACTICE_SHEET_CATALOG.filter(s=>s.subject===practiceSheetSubject);
        if(!subSheets.length){
          return `<div class="empty">Is subject ke liye abhi koi sheet nahi. Baad mein JSON pack add hoga 🤝</div>`;
        }
        const books = [...new Set(subSheets.map(s=>s.book))];
        if(practiceSheetBook && !books.includes(practiceSheetBook)) practiceSheetBook = null;
        const activeBook = practiceSheetBook || books[0];
        const bookSheets = subSheets.filter(s=>s.book===activeBook);
        const qStr = (practiceSheetQuery||'').toLowerCase();
        const filtered = qStr ? bookSheets.filter(s =>
          (s.chapter||'').toLowerCase().includes(qStr) ||
          (s.book||'').toLowerCase().includes(qStr) ||
          (s.id||'').toLowerCase().includes(qStr)
        ) : bookSheets;

        const isTopic = s => /^topic\s*·/i.test(s.chapter||'') || (s.group==='topics') || /topic_/i.test(s.dataKey||'');
        const sources = filtered.filter(s => !isTopic(s));
        const topics  = filtered.filter(s => isTopic(s));

        const sheetStats = (s) => {
            const atts = (db.quizAttempts||[]).filter(a => a.sheetId===s.id || (a.chapter||'').includes(s.chapter||'') && (a.subject===s.subject));
            const attempts = atts.length;
            let bestAcc = 0, lastAcc = 0, totalQ = 0, rightQ = 0;
            atts.forEach(a=>{
              const acc = Number(a.accuracy)||0;
              if(acc>bestAcc) bestAcc = acc;
              lastAcc = acc;
              totalQ += Number(a.total)||0;
              rightQ += Number(a.score)||0;
            });
            const overall = totalQ ? Math.round(rightQ/totalQ*100) : 0;
            return {attempts,bestAcc,lastAcc,overall,totalQ,rightQ,wrongQ:Math.max(0,totalQ-rightQ)};
        };
        const sheetCard = (s) => {
            const qs = getPracticeSheetQuestions(s);
            const n = qs.length || s.count || 0;
            const counts = {Imp:0,Easy:0,Medium:0,Hard:0};
            qs.forEach(q=>{const m=normalizeMark(q.mark||q.tag);if(counts[m]!==undefined)counts[m]++});
            const progKey = 'sheet:'+s.id;
            const prog = (db.quizProgress||{})[progKey];
            const hasProg = prog && prog.idx < (prog.ids||[]).length;
            const progNote = hasProg ? `▶ Resume Q${(prog.idx||0)+1}/${(prog.ids||[]).length}` : '';
            const title = (s.chapter||'').replace(/^Topic\s*·\s*/i,'');
            const st = sheetStats(s);
            const accColor = st.overall>=75?'#6ee7b7':st.overall>=50?'#fcd34d':st.attempts?'#fca5a5':'#94a3b8';
            return `<div class="ps-cube ${st.attempts?'done-ish':''} ${hasProg?'has-prog':''}">
              <div class="ps-cube-glow"></div>
              <div class="ps-cube-top">
                <span class="ps-cube-q">${n} Q</span>
                ${st.attempts?`<span class="ps-cube-acc" style="color:${accColor}">${st.overall}% acc</span>`:'<span class="ps-cube-acc muted">New</span>'}
              </div>
              <div class="ps-cube-title">${esc(title)}</div>
              <div class="ps-cube-meta">
                ${st.attempts?`<span>${st.attempts} attempt${st.attempts>1?'s':''}</span><span>Best ${st.bestAcc}%</span><span>✓${st.rightQ} / ✕${st.wrongQ}</span>`:'<span>Not attempted yet</span>'}
                ${progNote?`<span class="ps-prog">${progNote}</span>`:''}
              </div>
              <div class="ps-cube-bar"><i style="width:${Math.min(100,st.overall)}%;background:${accColor}"></i></div>
              <div class="ps-cube-actions">
                <button type="button" class="btn" style="padding:6px 12px" onclick="startPracticeSheet('${s.id}','All')">${hasProg?'▶ Continue':'Start All'} (${n})</button>
                ${['Imp','Easy','Medium','Hard'].map(m=>{
                  const c=counts[m]||0;
                  if(!c) return '';
                  return `<button type="button" class="btn ghost" style="padding:5px 9px;font-size:10px;${markBadgeStyle(m)}" onclick="startPracticeSheet('${s.id}','${m}')">${m} ${c}</button>`;
                }).join('')}
              </div>
            </div>`;
        };

        const groupBlock = (key, label, list, openDefault) => {
          if(!list.length) return '';
          const open = practiceSheetGroupOpen[key] !== undefined ? practiceSheetGroupOpen[key] : openDefault;
          const totalQ = list.reduce((a,s)=>a+(getPracticeSheetQuestions(s).length||s.count||0),0);
          const tried = list.filter(s=>sheetStats(s).attempts>0).length;
          return `<details class="ps-group" ${open?'open':''} ontoggle="practiceSheetGroupOpen['${key}']=this.open">
            <summary class="ps-group-sum">
              <span><b class="ps-glow-text">${esc(label)}</b> <span class="muted" style="font-size:11px">· ${list.length} sheet · ${totalQ} Q · ${tried} attempted</span></span>
              <span class="muted" style="font-size:11px">${open?'▾':'▸'}</span>
            </summary>
            <div class="ps-cube-grid">${list.map(sheetCard).join('')}</div>
          </details>`;
        };

        // Subject tracker strip
        const allSub = PRACTICE_SHEET_CATALOG.filter(s=>s.subject===practiceSheetSubject);
        const subAtt = (db.quizAttempts||[]).filter(a=>a.subject===practiceSheetSubject && (a.sheetId || (a.chapter||'')));
        let sQ=0,sR=0,sAtt=subAtt.length;
        subAtt.forEach(a=>{sQ+=Number(a.total)||0;sR+=Number(a.score)||0});
        const sAcc = sQ?Math.round(sR/sQ*100):0;
        const tracker = `<div class="ps-tracker">
          <div class="ps-track-item"><small>SHEETS</small><b>${allSub.length}</b></div>
          <div class="ps-track-item"><small>ATTEMPTS</small><b>${sAtt}</b></div>
          <div class="ps-track-item"><small>QUESTIONS</small><b>${sR}/${sQ||0}</b></div>
          <div class="ps-track-item"><small>ACCURACY</small><b style="color:${sAcc>=75?'#6ee7b7':sAcc>=50?'#fcd34d':sAtt?'#fca5a5':'inherit'}">${sAtt?sAcc+'%':'—'}</b></div>
          <div class="ps-track-bars" title="Correct vs Wrong">
            <div class="ps-track-bar-row"><span>✓ Correct</span><div class="ps-track-bar"><i style="width:${sQ?Math.round(sR/sQ*100):0}%;background:#34d399"></i></div><b>${sR}</b></div>
            <div class="ps-track-bar-row"><span>✕ Wrong</span><div class="ps-track-bar"><i style="width:${sQ?Math.round((sQ-sR)/sQ*100):0}%;background:#f87171"></i></div><b>${Math.max(0,sQ-sR)}</b></div>
          </div>
        </div>`;

        return `
          ${tracker}
          <div class="ps-book-row">
            ${books.map(b=>`<button type="button" class="ps-book-chip ${b===activeBook?'on':''}" onclick="setPracticeSheetBook('${esc(b)}')">${esc(b)}</button>`).join('')}
          </div>
          <div class="actions" style="margin-bottom:14px;gap:8px;flex-wrap:wrap;align-items:center">
            <input type="search" value="${esc(practiceSheetQuery)}" placeholder="Search sheets…" oninput="setPracticeSheetQuery(this.value)" style="flex:1;min-width:180px;max-width:320px;padding:8px 12px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:inherit">
            <span class="muted" style="font-size:11px">${esc(activeBook)} · ${filtered.length}/${bookSheets.length} shown</span>
          </div>
          ${filtered.length ? `
            ${groupBlock('sources','Source packs', sources, true)}
            ${groupBlock('topics','Topic drills', topics, false)}
            ${!sources.length && !topics.length ? `<div class="ps-cube-grid">${filtered.map(sheetCard).join('')}</div>` : ''}
          ` : `<div class="empty">No sheet match “${esc(practiceSheetQuery)}”.</div>`}
        `;
      })()}
    </div>
  `:''}

${practiceTab==='skipdrill'&&!(activeQuiz&&skipDrill)?`
    <div class="card">
      <h3>Negative marking drill (+4 / −1 / skip 0)</h3>
      <p class="muted" style="font-size:12px;line-height:1.7;max-width:560px">NEET mein har galat jawab −1. 50/50 pe attempt karna aksar score khaata hai. Is drill mein Skip allowed hai — end pe net marks vs “forced attempt” baseline dikhega.</p>
      <div class="actions" style="margin-top:12px">
        <button type="button" class="btn" onclick="startSkipDrill(10)">Start 10 Q</button>
        <button type="button" class="btn secondary" onclick="startSkipDrill(15)">15 Q</button>
        <button type="button" class="btn secondary" onclick="startSkipDrill(20)">20 Q</button>
      </div>
      <p class="muted" style="font-size:11px;margin-top:10px">Uses your imported MCQ bank (${qBank.length} available).</p>
    </div>
  `:''}

  ${practiceTab==='quiz'||(practiceTab==='skipdrill'&&activeQuiz&&skipDrill)?`
    <div class="two-col">
      <div class="card">
        <div class="section-head" style="margin-top:0">
          <h3>${activeQuiz && quizIdx < activeQuiz.length ? (skipDrill?`Skip Drill (${quizIdx+1}/${activeQuiz.length}) • Net ${drillNet}`:`Active Quiz (${quizIdx+1}/${activeQuiz.length}) • Score: ${quizScore}`) : activeQuiz && quizIdx >= activeQuiz.length ? (skipDrill?`Drill done • Net ${drillNet} (R${drillRight}/W${drillWrong}/S${drillSkip})`:'Quiz Completed & Saved!') : selectedQuizSubject ? `${selectedQuizSubject} — Select Chapter` : 'MCQ Quiz Runner'}</h3>
          <div class="actions" style="align-items:center">
            ${activeQuiz && quizIdx < activeQuiz.length ? `<span class="tag gold" style="font-size:11px">⏱ <b id="quizLiveClock">${fmtMMSS(quizElapsedSec)}</b> • ${Math.max(1,Math.round(quizElapsedSec/Math.max(quizIdx+(quizAnswered?1:0),1)))}s/Q</span>` : ''}
            ${activeQuiz && quizIdx < activeQuiz.length && getQuizPaceSec() ? `<span class="tag" style="font-size:11px;${quizPaceLeft<=10?'background:#4a1019;border-color:#ef4444;color:#fecaca':''}">⏳ <b id="quizPaceClock">${quizPaceLeft||getQuizPaceSec()}</b>s</span>` : ''}
            ${activeQuiz && quizIdx<activeQuiz.length && activeQuizKey ? `<button type="button" class="btn ghost" style="padding:5px 10px" onclick="restartActiveQuiz()">↺ Restart</button>` : ''}
            ${activeQuiz ? `<button type="button" class="btn ghost" style="padding:5px 10px" onclick="finishQuizEarly()" title="Submit attempt abhi">Submit quiz</button><button type="button" class="btn secondary" style="padding:5px 10px" onclick="exitActiveQuiz()">← Exit</button>` : selectedQuizSubject ? `<button type="button" class="btn ghost" style="padding:5px 10px" onclick="selectQuizSubject(null)">← Back</button>` : ''}
          </div>
        </div>
        ${!activeQuiz?`<div class="actions" style="margin-bottom:10px;flex-wrap:wrap;gap:6px;align-items:center">
          <span class="muted" style="font-size:11px">Pace / Q:</span>
          ${[0,45,60,90].map(s=>`<button type="button" class="btn ${getQuizPaceSec()===s?'':'ghost'}" style="padding:4px 9px;font-size:10px" onclick="setQuizPace(${s})">${s===0?'OFF':s+'s'}</button>`).join('')}
          <span class="muted" style="font-size:10px">• Keys: 1–4 select · Enter submit · S skip · N next · P prev</span>
        </div>`:''}

        ${activeQuiz && quizIdx < activeQuiz.length ? (()=>{
          const q=activeQuiz[quizIdx];
          const curMark=normalizeMark(q.mark||q.tag);
          return `<div>
            <div class="actions" style="justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap">
              <div class="actions" style="gap:6px;align-items:center">
                <span class="tag blue">${esc(q.subject)} • ${esc(q.chapter)}</span>
                <span class="tag" style="${markBadgeStyle(curMark)}">TAG: ${esc(curMark)}</span>
              </div>
              <div class="actions" style="gap:5px">
                ${MARKS.map(mk=>`<button type="button" class="btn ${curMark===mk?'':'ghost'}" style="padding:4px 8px;font-size:10px;${curMark===mk?markBadgeStyle(mk):''}" onclick="setQuestionMark('${mk}')">${mk}</button>`).join('')}
              </div>
            </div>
            <p style="font-size:13px;font-weight:700;line-height:1.65;margin:10px 0 12px;white-space:pre-wrap">${esc(q.q)}</p>
            ${q.img?`<div class="quiz-fig" style="margin:0 0 14px;text-align:center">
              <img src="${esc(resolveQuizImg(quizImgCandidates(q.img)[0]||q.img))}" alt="Figure"
                data-cands="${esc(quizImgCandidates(q.img).join('|'))}" data-i="0"
                style="max-width:min(100%,520px);max-height:360px;width:auto;height:auto;border-radius:10px;border:1px solid var(--line);background:#fff;display:inline-block"
                loading="eager" onerror="quizImgError(this)">
              <div hidden class="muted" style="font-size:11px;padding:10px;border:1px dashed var(--line);border-radius:8px;margin-top:6px">Figure load nahi hui.<br>Tried: <code style="font-size:10px">${esc(quizImgCandidates(q.img).join(' · '))}</code><br>GitHub pe image <b>root</b> ya <b>images/physics/</b> me honi chahiye.</div>
            </div>`:''}
            ${q.opts.map((opt,i)=>{
              let cls='opt-btn';
              let extraStyle='';
              if(quizAnswered && i===q.ans){
                cls+=' correct';
                extraStyle='background:#103827;border-color:#22c55e;color:#dcfce7';
              }else if(quizAnswered && i===quizPickedIdx && i!==q.ans){
                extraStyle='background:#4a1019;border-color:#ef4444;color:#fecaca';
              }else if(!quizAnswered && quizPickedIdx===i){
                extraStyle='background:var(--soft);border-color:var(--red);box-shadow:0 0 0 2px #c9273818';
              }
              return `<button type="button" class="${cls}" style="${extraStyle}" ${quizAnswered?'disabled':''} onclick="answerQuizOpt(${i})"><b>${String.fromCharCode(65+i)}.</b> <span>${esc(opt)}</span>${quizAnswered && i===q.ans ? ' <span style="margin-left:auto;font-size:10px;font-weight:800;color:#86efac">✓ TRUE ANSWER</span>' : quizAnswered && i===quizPickedIdx && i!==q.ans ? ' <span style="margin-left:auto;font-size:10px;font-weight:800;color:#fca5a5">✕ WRONG</span>' : (!quizAnswered && quizPickedIdx===i ? ' <span style="margin-left:auto;font-size:10px;font-weight:800;color:var(--red)">● SELECTED</span>' : '')}</button>`;
            }).join('')}
            ${(()=>{
              const qid=q.id||('idx-'+quizIdx);
              const isReview=quizReview.has(qid);
              const isSkipped=quizAnswered&&quizPickedIdx===-1;
              const didPick=quizAnswered&&quizPickedIdx!==-1&&quizPickedIdx!==null;
              return `
            <div class="actions" style="margin-top:10px;flex-wrap:wrap;gap:8px">
              ${!quizAnswered?`<button type="button" class="btn secondary" onclick="skipQuizQuestion()">⏭ Skip</button>`:''}
              <button type="button" class="btn ${isReview?'':'ghost'}" style="padding:6px 10px;${isReview?'background:#7c4a10;border-color:#f59e0b;color:#fde68a':''}" onclick="toggleQuizReview()">${isReview?'🚩 Review':'🚩 Mark for review'}</button>
              ${skipDrill&&!quizAnswered?`<span class="muted" style="font-size:11px">Net ${drillNet} • R${drillRight} W${drillWrong} S${drillSkip}</span>`:''}
            </div>
            ${isSkipped?`<div class="ai-reply-box" style="border-color:#64748b"><b>⏭ Skipped</b> — answer hidden. Previous pe wapas aake attempt kar sakte ho.</div>`:''}
            ${didPick?`<div class="ai-reply-box" style="${quizPickedIdx!==q.ans?'border-color:#ef4444':''}"><b>True Answer: ${String.fromCharCode(65+q.ans)}. ${esc(q.opts[q.ans])}</b> • Your pick: <b>${String.fromCharCode(65+quizPickedIdx)}</b> • Tag: <b>${esc(curMark)}</b>\n${esc(q.exp||'Review this concept before moving on.')}</div>
            ${whyForQuestionHTML(q)}`:''}
            <div class="actions" style="margin-top:12px;flex-wrap:wrap;justify-content:space-between">
              <button type="button" class="btn secondary" ${quizIdx<=0?'disabled style="opacity:.4"':''} onclick="prevQuizQuestion()">← Previous</button>
              <div class="actions" style="gap:8px;flex-wrap:wrap">
                ${!quizAnswered?`<button type="button" class="btn ghost" onclick="skipQuizQuestion()">Skip →</button>`:''}
                ${!quizAnswered?`<button type="button" class="btn" ${quizPickedIdx===null||quizPickedIdx<0?'disabled style="opacity:.45"':''} onclick="submitQuizAnswer()">Submit Answer</button>`:''}
                ${quizAnswered?`<button type="button" class="btn" onclick="nextQuizQuestion()">${quizIdx+1<activeQuiz.length?'Next Question →':'Finish & Save Attempt'}</button>`:''}
              </div>
            </div>`;
            })()}
          </div>`;
        })() : activeQuiz && quizIdx >= activeQuiz.length ? (()=>{
          const lastAtt=attempts[attempts.length-1];
          const avgS=lastAtt&&lastAtt.avgSec?lastAtt.avgSec:Math.max(1,Math.round(quizElapsedSec/Math.max(activeQuiz.length,1)));
          const skipCount=Object.values(quizAnswers).filter(a=>a&&(a.skipped||a.picked===-1)).length;
          const revCount=quizReview.size;
          return `<div class="card" style="background:#0c0c12;text-align:center;padding:24px">
            <div class="eyebrow">SAVED UNDER • ${esc(activeQuizMeta.chapter)}</div>
            <div style="font-size:36px;font-weight:800;margin:8px 0">${skipDrill?`${drillNet} net`:`${quizScore} / ${activeQuiz.length}`}</div>
            <div class="muted" style="font-size:12px;margin-bottom:6px">${skipCount?`⏭ ${skipCount} skipped • `:''}${revCount?`🚩 ${revCount} marked for review`:''}</div>
            <div class="muted" style="font-size:12px">${skipDrill?`Right ${drillRight} • Wrong ${drillWrong} • Skip ${drillSkip} • Forced-guess baseline ~${drillForced} (assumes skips would be wrong)`:`Accuracy: ${Math.round(quizScore/activeQuiz.length*100)}%`} • Time: ${fmtMMSS(quizElapsedSec)} (${avgS}s/Q)</div>
            ${skipDrill&&drillNet>drillForced?`<p style="color:#86efac;font-size:12px;margin-top:8px">Skipping saved ~${drillNet-drillForced} marks vs guessing every doubtful Q wrong.</p>`:''}
            <div class="actions" style="justify-content:center;margin-top:16px">
              ${quizWrongList.length && lastAtt ? `<button type="button" class="btn" style="background:#8f1e2b" onclick="retryAttemptWrongQuestions('${lastAtt.id}')">↺ Retry ${quizWrongList.length} Wrong Qs</button>` : ''}
              <button type="button" class="btn secondary" onclick="exitActiveQuiz()">← Back to Quiz Runner</button>
              <button type="button" class="btn ghost" onclick="setPracticeTab('attempts')">Saved Attempts</button>
            </div>
          </div>`;
        })() : selectedQuizSubject ? (()=>{
          const chList=getChaptersForSubject(selectedQuizSubject);
          const subBank=qBank.filter(x=>String(x.subject||'').trim().toLowerCase()===selectedQuizSubject.toLowerCase());
          return `<div>
            <div class="muted" style="margin-bottom:10px">Chapter select karke quiz start karein ya ${esc(selectedQuizSubject)} ke Imp / Hard / Easy / Medium questions filter karein.</div>
            <div class="actions" style="margin-bottom:14px;flex-wrap:wrap">
              <button type="button" class="btn" onclick="startSavedQuiz('${selectedQuizSubject}','All','All')">All ${esc(selectedQuizSubject)} (${subBank.length})</button>
              <button type="button" class="btn secondary" style="${markBadgeStyle('Imp')}" onclick="startSavedQuiz('${selectedQuizSubject}','All','Imp')">Imp (${countByMark(subBank,'Imp')})</button>
              <button type="button" class="btn secondary" style="${markBadgeStyle('Hard')}" onclick="startSavedQuiz('${selectedQuizSubject}','All','Hard')">Hard (${countByMark(subBank,'Hard')})</button>
              <button type="button" class="btn secondary" style="${markBadgeStyle('Medium')}" onclick="startSavedQuiz('${selectedQuizSubject}','All','Medium')">Medium (${countByMark(subBank,'Medium')})</button>
              <button type="button" class="btn secondary" style="${markBadgeStyle('Easy')}" onclick="startSavedQuiz('${selectedQuizSubject}','All','Easy')">Easy (${countByMark(subBank,'Easy')})</button>
            </div>
            <div style="max-height:320px;overflow:auto">
              ${chList.map(ch=>{
                const cnt=subBank.filter(x=>String(x.chapter||'').trim().toLowerCase()===ch.trim().toLowerCase()).length;
                const pg=(db.quizProgress||{})[quizKey(selectedQuizSubject,ch,'All')];
                const hasPg=pg&&pg.ids&&pg.idx<pg.ids.length;
                return `<div class="list-item">
                  <span><b>${esc(ch)}</b> <span class="tag ${cnt?'green':''}">${cnt} Qs ready</span>${hasPg?` <span class="tag gold">Q${pg.idx+1}/${pg.ids.length} saved</span>`:''}</span>
                  <span style="display:flex;gap:6px;align-items:center">${hasPg?`<button type="button" class="btn ghost" style="padding:5px 9px" title="Reset progress" data-sub="${esc(selectedQuizSubject)}" data-chap="${esc(ch)}" onclick="resetChapterProgress(this)">↺</button>`:''}<button type="button" class="btn ${cnt?'secondary':'ghost'}" style="padding:5px 10px" data-sub="${esc(selectedQuizSubject)}" data-chap="${esc(ch)}" onclick="launchChapterBtn(this)">${hasPg?'▶ Resume':'Start Chapter'}</button></span>
                </div>${topicsBlockHTML(selectedQuizSubject,ch,subBank)}`;
              }).join('')}
            </div>
          </div>`;
        })() : (()=>{
          const bankChapters=[...new Set(qBank.map(q=>q.chapter).filter(Boolean))];
          return `
            <div class="empty">Filter by Imp / Hard / Medium / Easy tags, select a subject first to open chapters, or start directly from saved chapters (${qBank.length} MCQs in bank).</div>
            <div class="actions" style="margin-top:8px;flex-wrap:wrap">
              <button type="button" class="btn secondary" onclick="startSavedQuiz('All','All','All')">Start All Saved (${qBank.length})</button>
              <button type="button" class="btn" style="${markBadgeStyle('Imp')}" onclick="startSavedQuiz('All','All','Imp')">Imp (${impCount})</button>
              <button type="button" class="btn" style="${markBadgeStyle('Hard')}" onclick="startSavedQuiz('All','All','Hard')">Hard (${hardCount})</button>
              <button type="button" class="btn" style="${markBadgeStyle('Medium')}" onclick="startSavedQuiz('All','All','Medium')">Medium (${medCount})</button>
              <button type="button" class="btn" style="${markBadgeStyle('Easy')}" onclick="startSavedQuiz('All','All','Easy')">Easy (${easyCount})</button>
            </div>
            <div class="actions" style="margin-top:10px;flex-wrap:wrap">
              <button type="button" class="btn" onclick="selectQuizSubject('Physics')">Physics Chapters →</button>
              <button type="button" class="btn" onclick="selectQuizSubject('Chemistry')">Chemistry Chapters →</button>
              <button type="button" class="btn" onclick="selectQuizSubject('Biology')">Biology Chapters →</button>
              ${qBank.length?`<button type="button" class="btn danger" onclick="clearSavedQuizzes()">Clear Bank</button>`:''}
            </div>
            ${bankChapters.length?`<div style="margin-top:14px"><div class="eyebrow" style="margin-bottom:6px">DIRECT CHAPTER SHORTCUTS</div><div class="actions" style="flex-wrap:wrap">${bankChapters.map(ch=>{
              const cQs=qBank.filter(x=>x.chapter===ch);
              const cSub=cQs[0]?.subject||'All';
              return `<button type="button" class="btn ghost" style="padding:5px 9px;font-size:10px" data-sub="${esc(cSub)}" data-chap="${esc(ch)}" onclick="launchChapterBtn(this)">${esc(ch)} (${cQs.length})</button>`;
            }).join('')}</div></div>`:''}
          `;
        })()}
      </div>

      <div class="card">
        <h3>Bulk JSON Import (No Manual Typing)</h3>
        <div class="field">
          <label>PASTE MCQ JSON ARRAY (TAG: "Imp" | "Easy" | "Medium" | "Hard")</label>
          <textarea id="bulkJsonInput" class="code-box" placeholder='[{"subject":"Biology","chapter":"Genetics","q":"...","opts":["A","B","C","D"],"ans":0,"mark":"Imp","exp":"..."}]'></textarea>
        </div>
        <div class="actions">
          <button type="button" class="btn" onclick="importBulkJson()">⚡ Import & Start Quiz</button>
          <button type="button" class="btn secondary" onclick="loadSampleJson()">Load Sample JSON</button>
        </div>
        <p class="muted" style="font-size:10px;line-height:1.6;margin-top:12px">Tip: PDF ya coaching sheet ko AI Tutor / Gemini / GPT mein dekar JSON banwayein, phir yahan paste karein.</p>
      </div>
    </div>
  ` : practiceTab==='attempts' ? `
    <div class="two-col">
      <div class="card">
        <div class="section-head" style="margin-top:0">
          <h3>Chapter-Wise Saved Attempts (${filteredAttempts.length})</h3>
          <select class="str-select" style="background:#14141d;color:#ddd" onchange="setAttemptChapterFilter(this.value)">
            ${attemptChapters.map(ch=>`<option value="${esc(ch)}" ${attemptChapterFilter===ch?'selected':''}>${ch==='All'?'All Chapters':ch}</option>`).join('')}
          </select>
        </div>
        ${filteredAttempts.length ? filteredAttempts.map(a=>{
          const markCounts={Imp:0,Easy:0,Medium:0,Hard:0};
          (a.marksSummary||[]).forEach(m=>{const nm=normalizeMark(m.mark||m.tag);if(markCounts[nm]!==undefined)markCounts[nm]++});
          const markBadges=MARKS.filter(k=>markCounts[k]>0).map(k=>`<span class="tag" style="${markBadgeStyle(k)}">${k}: ${markCounts[k]}</span>`).join(' ');
          const speedTag=a.avgSec?`<span class="tag blue">⏱ ${a.avgSec}s/Q</span>`:'';
          const wrongN=(a.wrongItems&&a.wrongItems.length)||0;
          return `<div class="list-item" style="align-items:flex-start;flex-wrap:wrap;gap:8px">
            <div style="flex:1;min-width:200px">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
                <b>${esc(a.chapter)}</b>
                <span class="tag blue">${esc(a.subject)}</span>
                <span class="tag green">${a.score}/${a.total} (${a.accuracy}%)</span>
                ${wrongN?`<span class="tag red">✕ ${wrongN} wrong</span>`:'<span class="tag green">100%</span>'}
                ${speedTag} ${markBadges}
              </div>
              <div class="muted" style="margin-top:4px;font-size:10px">${esc(a.date)}${a.elapsedSec?' • '+fmtMMSS(a.elapsedSec):''}</div>
              ${wrongN?`<details style="margin-top:6px"><summary style="cursor:pointer;font-size:11px;color:#fca5a5">Missed ${wrongN} — expand</summary>
                <div style="margin-top:6px;font-size:11px;line-height:1.5;color:#fca5a5">${a.wrongItems.map((w,i)=>`<div style="padding:4px 0;border-bottom:1px solid #3a1520"><b>${i+1}.</b> ${esc((w.q||'').slice(0,90))}${ (w.q||'').length>90?'…':'' } <span class="muted">→</span> <b style="color:#86efac">${esc(w.correct||'')}</b></div>`).join('')}</div>
              </details>`:''}
            </div>
            <div class="actions" style="flex-shrink:0">
              ${wrongN?`<button type="button" class="btn danger" style="padding:5px 9px" onclick="retryAttemptWrongQuestions('${a.id}')">Retry (${wrongN})</button>`:''}
              ${a.chapter && a.chapter!=='Mixed Chapters' && qBank.some(q=>q.chapter===a.chapter)?`<button type="button" class="btn secondary" style="padding:5px 9px" data-sub="${esc(a.subject)}" data-chap="${esc(a.chapter)}" onclick="launchChapterBtn(this)">Re-Attempt</button>`:''}
              <button type="button" class="icon-btn" onclick="deleteAttempt('${a.id}')">×</button>
            </div>
          </div>`;
        }).join('') : '<div class="empty">Complete a quiz to save chapter-wise attempt history here.</div>'}
      </div>

      <div class="card">
        <h3>Chapter-Wise Accuracy Summary</h3>
        ${chapSummaryList.length ? chapSummaryList.map(cs=>`
          <div class="list-item" style="flex-direction:column;align-items:stretch;gap:6px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <b>${esc(cs.chapter)}</b>
              <span class="tag ${cs.acc>=75?'green':'gold'}">${cs.acc}% • ${cs.count} attempt(s)</span>
            </div>
            <div class="bar"><span style="width:${cs.acc}%"></span></div>
          </div>
        `).join('') : '<div class="empty">Chapter accuracy stats appear once you complete quizzes.</div>'}
      </div>
    </div>
  ` : `
    <div class="two-col">
      <div class="card">
        <h3>Mistake Re-Test Queue (${openMistakes.length} Open)</h3>
        ${curRetest ? `
          <span class="tag">${esc(curRetest.subject)} • ${esc(curRetest.chapter)} • ${curRetest.date}</span>
          <div style="margin-top:10px;font-size:12px;color:#777682">ERROR LOGGED:</div>
          <p style="font-size:13px;font-weight:700;line-height:1.6;margin:4px 0 12px">${esc(curRetest.error)}</p>
          ${curRetest.fix?`<div class="ai-reply-box"><b>True Answer & Fix:</b>\n${esc(curRetest.fix)}</div>`:''}
          <p class="muted" style="font-size:11px;margin-top:8px">Fix loop: 2× “Solved” in a row closes it (streak now ${curRetest.fixStreak||0}/2). Still Tricky resets the streak.</p>
          <div class="actions" style="margin-top:14px">
            <button type="button" class="btn" style="background:#1b6e4d" onclick="retestResult('${curRetest.id}',true)">✓ Solved (${(curRetest.fixStreak||0)+1}/2)</button>
            <button type="button" class="btn secondary" onclick="retestResult('${curRetest.id}',false)">↺ Still Tricky — Next</button>
          </div>
        ` : '<div class="empty">No open mistakes in Re-Test queue. Great job!</div>'}
      </div>
      <div class="card">
        <h3>Open Mistakes List</h3>
        ${openMistakes.length?retestListHTML(openMistakes):'<div class="empty">All logged mistakes are fixed.</div>'}
      </div>
    </div>
  `}
  `;
}

window.buildTutorPrompt=(mode)=>{
  const sub=document.getElementById('aiSub')?.value||'Biology';
  const chap=document.getElementById('aiChap')?.value.trim()||'NCERT Chapter';
  const topic=document.getElementById('aiTopic')?.value.trim()||'High-yield NEET concepts & PYQs';
  const count=document.getElementById('aiCount')?.value||'10';
  let prompt='';
  if(mode==='json_quiz'){
    prompt=`Act as a NEET exam question maker for ${sub} (Chapter: "${chap}", Topic: "${topic}"). Create ${count} NCERT-aligned multiple choice questions. Return ONLY a valid JSON array in this exact schema with no extra text:\n[{"subject":"${sub}","chapter":"${chap}","q":"Question text","opts":["Option A","Option B","Option C","Option D"],"ans":0,"mark":"Imp","exp":"Short clear explanation"}]`;
  }else if(mode==='doubt'){
    prompt=`Explain "${topic}" from ${sub} (${chap}) for a NEET aspirant. Keep it crisp, highlight NCERT traps or common formula mistakes, and give 2 quick check questions at the end.`;
  }else{
    const openErrs=db.mistakes.filter(m=>!m.closed).slice(-5).map(m=>`- [${m.subject} - ${m.chapter}] ${m.error}`).join('\n') || '- Focus on NCERT exceptions and numerical speed.';
    prompt=`Here are my recent NEET mistakes:\n${openErrs}\n\nCreate a focused practice plan and 8 MCQs targeting these exact weak points in JSON format:\n[{"subject":"${sub}","chapter":"${chap}","q":"Question","opts":["A","B","C","D"],"ans":0,"mark":"Hard","exp":"Why this is right"}]`;
  }
  const box=document.getElementById('aiPromptBox');
  if(box)box.textContent=prompt;
  return prompt;
};

window.copyTutorPrompt=()=>{
  const txt=document.getElementById('aiPromptBox')?.textContent||'';
  if(!txt)return;
  navigator.clipboard?.writeText(txt).then(()=>toast('Prompt copied! Paste into Gemini, ChatGPT, or Claude.')).catch(()=>toast('Select and copy prompt from box.'));
};

window.saveGeminiKey=()=>{
  const inp=document.getElementById('geminiKeyInput');
  if(!inp)return;
  db.settings.geminiKey=inp.value.trim();
  save();
  toast(db.settings.geminiKey?'Gemini API key saved locally.':'API key cleared.');
};

window.runGeminiDirect=async()=>{
  const prompt=document.getElementById('aiPromptBox')?.textContent||'';
  if(!(db.settings.geminiKey||'').trim()){toast('Add a Gemini API key first or use Copy Prompt.');return}
  if(!prompt)return;
  aiOutput='Thinking...';
  render();
  try{
    aiOutput=await callGemini(prompt);
  }catch(e){
    const msg=String(e.message||e);
    aiOutput=msg==='NO_KEY'
      ?'Add a Gemini API key (Google AI Studio → free key).'
      :('Gemini error: '+msg+'\n\nYou can still Copy Prompt into ChatGPT / Claude.');
  }
  render();
};
window.importAiOutputAsQuiz=()=>{
  try{
    const cleaned=parseQuizJsonText(aiOutput||'');
    db.quizzes=db.quizzes||[];
    db.quizzes.push(...cleaned);
    save();
    const chapters=[...new Set(cleaned.map(x=>x.chapter))];
    beginQuizSession(cleaned,{subject:cleaned[0].subject||'Mixed',chapter:chapters.length===1?chapters[0]:'Mixed Chapters'});
    toast(`${cleaned.length} MCQs from AI → quiz started`);
  }catch(err){
    const why=String(err&&err.message||err);
    toast('Import fail: '+why);
    console.warn('importAiOutputAsQuiz',err);
  }
};

function aiTutorView(){
  title('AI Tutor');
  const defaultPrompt=`Act as a NEET exam question maker for Biology (Chapter: "Cell Cycle", Topic: "Meiosis"). Create 8 NCERT-aligned MCQs. Return ONLY a valid JSON array:\n[{"subject":"Biology","chapter":"Cell Cycle","q":"Question","opts":["A","B","C","D"],"ans":0,"mark":"Imp","exp":"Explanation"}]`;
  return `<div class="two-col">
    <div class="card">
      <h3>NEET Prompt & Quiz Builder</h3>
      <div class="form-grid">
        <div class="field"><label>SUBJECT</label><select id="aiSub"><option>Biology</option><option>Chemistry</option><option>Physics</option></select></div>
        <div class="field"><label>NO. OF MCQS</label><input id="aiCount" type="number" min="3" max="30" value="10"></div>
      </div>
      <div class="field"><label>CHAPTER</label><input id="aiChap" placeholder="e.g. Thermodynamics / Biomolecules"></div>
      <div class="field"><label>TOPIC / DOUBT / PDF CONTEXT</label><input id="aiTopic" placeholder="e.g. Exceptions, formulas, or paste topic name"></div>
      <div class="actions" style="margin-top:10px">
        <button type="button" class="btn" onclick="buildTutorPrompt('json_quiz')">Build Quiz JSON Prompt</button>
        <button type="button" class="btn secondary" onclick="buildTutorPrompt('doubt')">Build Doubt Prompt</button>
        <button type="button" class="btn ghost" onclick="buildTutorPrompt('mistake_fix')">Mistake-Based Quiz</button>
      </div>
      <div class="field" style="margin-top:14px">
        <label>GENERATED PROMPT (COPY TO GEMINI / GPT / CLAUDE OR RUN DIRECTLY)</label>
        <div id="aiPromptBox" class="prompt-preview">${esc(defaultPrompt)}</div>
      </div>
      <div class="actions">
        <button type="button" class="btn secondary" onclick="copyTutorPrompt()">📋 Copy Prompt</button>
        <button type="button" class="btn" onclick="runGeminiDirect()">✦ Ask Gemini</button>
        ${aiOutput?`<button type="button" class="btn" style="background:#1b6e4d" onclick="importAiOutputAsQuiz()">📥 Import AI → Quiz</button>`:''}
      </div>
      ${aiOutput?`<div class="ai-reply-box">${esc(aiOutput)}</div>`:''}
    </div>

    <div class="card">
      <h3>Gemini key (sirf is device pe)</h3>
      <div class="field">
        <label>GEMINI API KEY</label>
        <input type="password" id="geminiKeyInput" value="${esc(db.settings.geminiKey||'')}" placeholder="AIza... from Google AI Studio">
      </div>
      <button type="button" class="btn secondary" onclick="saveGeminiKey()">Save Key</button>
      <p class="muted" style="font-size:10px;line-height:1.65;margin-top:14px">
        Free key: <b>aistudio.google.com</b> → Get API key → yahan paste → Save.<br>
        Key kabhi code/GitHub mein share mat karna. Vault card pe <b>⚡ Quiz</b> ab isi key se MCQ bana sakta hai.<br>
        Bina key ke: Copy Prompt → ChatGPT/Gemini web → JSON → Practice paste, ya yahan Import AI → Quiz.
      </p>
    </div>
  </div>`;
}

window.refreshMistakeChapterOptions=(subVal)=>{
  const sel=document.getElementById('mistakeChapterSelect');
  const inp=document.getElementById('mistakeChapterInput');
  if(!sel)return;
  const list=getChaptersForSubject(subVal||'Physics');
  sel.innerHTML=list.map(ch=>`<option value="${esc(ch)}">${esc(ch)}</option>`).join('');
  if(inp && !inp.value.trim() && list.length)inp.value=list[0];
};

window.onMistakeChapterPick=(val)=>{
  const inp=document.getElementById('mistakeChapterInput');
  if(inp)inp.value=val;
};

window.toggleMistakeGroup=el=>{const k=el.dataset.key;if(el.open)mistakeOpenGroups.add(k);else mistakeOpenGroups.delete(k)};
function mistakeItemHTML(m){
  const isWrongMcq=!m.closed && String(m.error||'').includes('Wrong MCQ');
  return `<div class="list-item" style="align-items:flex-start;${isWrongMcq?'background:#2a0d14;border:1px solid #8f1e2b':''}">
          <div>
            <b>${esc(m.chapter)}</b> ${isWrongMcq?'<span class="tag" style="background:#5e141f;color:#fca5a5;border-color:#ef4444">WRONG MCQ</span>':''}
            <div class="muted" style="margin:4px 0">${esc(m.subject)} • ${esc(m.type)}${m.whyNote?` (${esc(m.whyNote)})`:''} • ${m.date}</div>
            <div style="${isWrongMcq?'color:#fecaca;font-weight:600':''}">${esc((window.igSheet?igSheet(m):'')+(m.error||''))}</div>
            ${m.fix?`<div style="color:#86efac;margin-top:5px"><b>True Answer / Fix:</b> ${esc(m.fix)}</div>`:''}
            <div class="actions" style="margin-top:8px">
              ${!m.closed?`<button type="button" class="btn" style="padding:6px 10px" onclick="focusMistakeRetest('${m.id}')">↺ Fix loop</button>`:''}${qtLinkBtn(m)}
              <button type="button" class="btn ${m.closed?'ghost':'secondary'}" style="padding:6px 10px" onclick="toggleMistake('${m.id}')">${m.closed?'↺ Reopen':'✓ Mark fixed'}</button>
              ${m.fileId?`<button type="button" class="btn ghost" style="padding:6px 10px" onclick="previewFile('${m.fileId}')">📎 View ${m.fileType==='application/pdf'?'PDF':'Screenshot'}</button>`:''}
            </div>
          </div>
          <button type="button" class="icon-btn" onclick="deleteMistake('${m.id}')">×</button>
        </div>`;
}
function retestListHTML(list){
  const g={};
  list.slice().reverse().forEach(m=>{const ch=String(m.chapter||'General').trim()||'General';const k='rt|'+(m.subject||'')+'|'+ch.toLowerCase();(g[k]=g[k]||{key:k,subject:m.subject||'',chapter:ch,list:[]}).list.push(m)});
  const arr=Object.values(g).sort((a,b)=>b.list.length-a.list.length||a.chapter.localeCompare(b.chapter));
  return `<div class="muted" style="font-size:10px;margin-bottom:8px">${list.length} open • ${arr.length} chapters (chapter pe tap karke kholo)</div><div class="rt-scroll">`
    +arr.map(x=>`<details class="group" data-key="${esc(x.key)}" ${mistakeOpenGroups.has(x.key)?'open':''} ontoggle="toggleMistakeGroup(this)"><summary><span><b>📂 ${esc(x.chapter)}</b> <span class="muted" style="font-size:10px">${esc(x.subject)}</span></span><span class="tag">${x.list.length} open</span></summary><div class="group-body">${x.list.map(m=>`<div class="list-item rt-row"><div class="rt-txt" title="tap = poora text" onclick="this.classList.toggle('open')">${esc(String(m.error||'').replace(/^Wrong MCQ\s*/i,''))}</div><div class="rt-act"><span class="tag">${esc(m.type||'Untagged')}</span><button type="button" class="btn secondary" style="padding:4px 9px;font-size:10px" onclick="focusMistakeRetest('${m.id}')">Fix</button>${qtLinkBtn(m)}</div></div>`).join('')}</div></details>`).join('')+'</div>';
}
function mistakeGroupsHTML(ml){
  const g={};
  ml.slice().reverse().forEach(m=>{
    const ch=String(m.chapter||'General').trim()||'General';
    const k=mistakeTab+'|'+(m.subject||'')+'|'+ch.toLowerCase();
    (g[k]=g[k]||{key:k,subject:m.subject||'',chapter:ch,list:[]}).list.push(m);
  });
  const arr=Object.values(g).sort((a,b)=>b.list.length-a.list.length||a.chapter.localeCompare(b.chapter));
  return `<div class="muted" style="font-size:10px;margin-bottom:10px">${ml.length} ${mistakeTab==='open'?'wrong':'fixed'} • ${arr.length} chapters (chapter pe tap karke kholo)</div>`
    +arr.map(x=>`<details class="group" data-key="${esc(x.key)}" ${mistakeOpenGroups.has(x.key)?'open':''} ontoggle="toggleMistakeGroup(this)"><summary><span><b>📂 ${esc(x.chapter)}</b> <span class="muted" style="font-size:10px">${esc(x.subject)}</span></span><span class="tag ${mistakeTab==='open'?'':'green'}">${x.list.length} ${mistakeTab==='open'?'wrong':'fixed'}</span></summary><div class="group-body">${x.list.map(mistakeItemHTML).join('')}</div></details>`).join('');
}

function mistakes(){
  title('Mistake Hunter');
  const TYPE_LIST=['All','Calculation','Silly mistake','Concept gap','Lack of revision','Not reading properly','Formula recall','Misread question','Memory / NCERT','Time management','Untagged','Other'];
  const SUB_LIST=['All','Physics','Chemistry','Biology'];
  const mo=db.mistakes.filter(x=>!x.closed),mc=db.mistakes.filter(x=>x.closed);
  let ml=mistakeTab==='open'?mo:mc;
  if(mistakeSubjectFilter!=='All')ml=ml.filter(m=>String(m.subject||'')===mistakeSubjectFilter);
  if(mistakeTypeFilter!=='All'){
    ml=ml.filter(m=>{
      const t=m.type||'Untagged';
      if(mistakeTypeFilter==='Untagged')return !m.type||m.type==='Untagged';
      return t===mistakeTypeFilter;
    });
  }
  const typeCounts={};
  (mistakeTab==='open'?mo:mc).forEach(m=>{
    const t=m.type||'Untagged';
    typeCounts[t]=(typeCounts[t]||0)+1;
  });
  const initChapters=getChaptersForSubject('Physics');
  const reviewQs=(db.quizzes||[]).filter(q=>q.review);
  return `<div class="section-head"><h2>Turn errors into insight</h2><small>${db.mistakes.length} RECORDS</small></div>
  <div class="hq-circles" style="margin-bottom:14px">
    ${circleProgress('Open', mo.length, Math.max(1, db.mistakes.length), 80)}
    ${circleProgress('Closed', mc.length, Math.max(1, db.mistakes.length), 80)}
    ${circleProgress('Filtered', ml.length, Math.max(1, (mistakeTab==='open'?mo:mc).length), 80)}
  </div>
  <div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>Filter by type / subject</h3><small>CALCULATION • CONCEPT • …</small></div>
    <div class="actions" style="flex-wrap:wrap;gap:6px;margin-bottom:10px">
      ${SUB_LIST.map(s=>`<button type="button" class="btn ${mistakeSubjectFilter===s?'':'ghost'}" style="padding:5px 10px;font-size:11px" onclick="setMistakeSubjectFilter('${s}')">${s}${s==='All'?'':''}</button>`).join('')}
    </div>
    <div class="actions" style="flex-wrap:wrap;gap:6px">
      ${TYPE_LIST.map(t=>{
        const c=t==='All'?(mistakeTab==='open'?mo:mc).length:(typeCounts[t]||0);
        return `<button type="button" class="btn ${mistakeTypeFilter===t?'':'ghost'}" style="padding:5px 10px;font-size:11px" onclick="setMistakeTypeFilter(${JSON.stringify(t)})">${t} <b>${c}</b></button>`;
      }).join('')}
    </div>
    <div class="actions" style="margin-top:12px;flex-wrap:wrap">
      <button type="button" class="btn" ${ml.length?'':'disabled style="opacity:.5"'} onclick="startMistakeTypeQuiz()">Practice filtered mistakes (${ml.length})</button>
      ${reviewQs.length?`<button type="button" class="btn secondary" onclick="startReviewMarkedQuiz()">🚩 Review marked Qs (${reviewQs.length})</button>`:''}
    </div>
  </div>
  ${(() => {
    const bars = Object.entries(typeCounts).filter(([k])=>k!=='All').sort((a,b)=>b[1]-a[1]).slice(0,8);
    const maxC = Math.max(1, ...bars.map(x=>x[1]));
    const colors = ['#fb7185','#fbbf24','#60a5fa','#34d399','#a78bfa','#f472b6','#2dd4bf','#f97316'];
    return bars.length ? `<div class="card" style="margin-bottom:14px">
      <div class="section-head" style="margin-top:0"><h3>Type tracker</h3><small>GRAPH · OPEN/CLOSED FILTER</small></div>
      <div class="mh-bars">${bars.map(([k,n],i)=>`<div class="mh-bar-row"><span class="mh-bar-lab">${esc(k)}</span><div class="mh-bar-track"><i style="width:${Math.round(n/maxC*100)}%;background:${colors[i%colors.length]}"></i></div><b>${n}</b></div>`).join('')}</div>
    </div>` : '';
  })()}
  <div class="actions" style="margin-bottom:12px">
    <button type="button" class="btn" onclick="showMistakeForm=!showMistakeForm;render()">${showMistakeForm?'✕ Form band karo':'＋ Naya mistake record karo'}</button>
  </div>
  <div class="two-col">
    ${showMistakeForm?`<div class="card mh-form-card">
      <h3>Record a mistake</h3>
      <form id="mistakeForm">
        <div class="form-grid">
          <div class="field"><label>SUBJECT</label><select name="subject" id="mistakeSubSelect" onchange="refreshMistakeChapterOptions(this.value)"><option>Physics</option><option>Chemistry</option><option>Biology</option></select></div>
          <div class="field"><label>ERROR TYPE</label><select name="type"><option>Silly mistake</option><option>Concept gap</option><option>Lack of revision</option><option>Not reading properly</option><option>Calculation</option><option>Formula recall</option><option>Misread question</option><option>Memory / NCERT</option><option>Time management</option><option>Other</option></select></div>
        </div>
        <div class="field">
          <label>SELECT CHAPTER (ALL SUBJECTS SUPPORTED)</label>
          <select id="mistakeChapterSelect" onchange="onMistakeChapterPick(this.value)">
            ${initChapters.map(ch=>`<option value="${esc(ch)}">${esc(ch)}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>CHAPTER / TOPIC (SELECTED OR CUSTOM)</label><input name="chapter" id="mistakeChapterInput" value="${esc(initChapters[0]||'')}" required placeholder="Chapter name"></div>
        <div class="field"><label>WHAT WENT WRONG?</label><textarea name="error" required placeholder="Describe the error briefly..."></textarea></div>
        <div class="field"><label>CORRECT APPROACH / TAKEAWAY</label><textarea name="fix" placeholder="What will you remember next time?"></textarea></div>
        <div class="field"><label>ATTACH QUESTION SCREENSHOT / PDF (OPTIONAL)</label><input type="file" name="attachment" accept="image/*,application/pdf"></div>
        <button type="submit" class="btn">＋ Save mistake</button>
      </form>
    </div>`:'<div class="card"><div class="empty">Mistake add karne ke liye upar <b>＋ Naya mistake record karo</b> dabao. Form click pe khulta hai.</div></div>'}
    <div class="card">
      <h3>Learning log ${mistakeTypeFilter!=='All'||mistakeSubjectFilter!=='All'?`<span class="tag blue" style="font-size:10px">${mistakeSubjectFilter!=='All'?mistakeSubjectFilter+' • ':''}${mistakeTypeFilter!=='All'?mistakeTypeFilter:''}</span>`:''}</h3>
      ${tabsHTML(mistakeTab,mo.length,mc.length,'setMistakeTab')}
      ${ml.length?mistakeGroupsHTML(ml):`<div class="empty">${mistakeTab==='open'?'No open mistakes for this filter.':'Nothing closed yet for this filter.'}</div>`}
    </div>
  </div>`;
}
window.setMistakeTypeFilter=t=>{mistakeTypeFilter=t;render()};
window.setMistakeSubjectFilter=s=>{mistakeSubjectFilter=s;render()};
window.startMistakeTypeQuiz=()=>{
  let list=db.mistakes.filter(x=>!x.closed);
  if(mistakeSubjectFilter!=='All')list=list.filter(m=>String(m.subject||'')===mistakeSubjectFilter);
  if(mistakeTypeFilter!=='All'){
    list=list.filter(m=>{
      const t=m.type||'Untagged';
      if(mistakeTypeFilter==='Untagged')return !m.type||m.type==='Untagged';
      return t===mistakeTypeFilter;
    });
  }
  if(!list.length){toast('Is filter pe open mistake nahi hai.');return}
  const bank=db.quizzes||[];
  const rebuilt=[];
  list.forEach(m=>{
    const matched=bank.find(q=> (m.error||'').includes((q.q||'').slice(0,40)) );
    if(matched){rebuilt.push({...matched});return}
    // fallback synthetic card from mistake text
    rebuilt.push({
      id:crypto.randomUUID(),
      subject:m.subject||'Biology',
      chapter:m.chapter||'Mistake Practice',
      q: (m.error||'Revise this mistake').replace(/^Wrong MCQ\s*\[[^\]]*\]:\s*/,'').split('|')[0].trim() || 'Revise this concept',
      opts:['I remember now','Still confused','Need NCERT check','Re-attempt later'],
      ans:0,
      mark:'Hard',
      exp:m.fix||'Fix this error before next mock.',
      topic:m.type||''
    });
  });
  beginQuizSession(rebuilt,{subject:mistakeSubjectFilter==='All'?'Mixed':mistakeSubjectFilter,chapter:`Mistakes • ${mistakeTypeFilter}`});
  navigate('practice');
  toast(`${rebuilt.length} mistake-based Qs started`);
};
window.startReviewMarkedQuiz=()=>{
  const pool=(db.quizzes||[]).filter(q=>q.review);
  if(!pool.length){toast('Koi question review ke liye marked nahi.');return}
  beginQuizSession(pool.map(q=>({...q})),{subject:'Mixed',chapter:'🚩 Marked for Review'});
  navigate('practice');
  toast(`Review set: ${pool.length} Qs`);
};

window.deleteMistake=async(id)=>{
  const m=db.mistakes.find(x=>x.id===id);
  if(m&&m.fileId)await deleteStoredFile(m.fileId);
  db.mistakes=db.mistakes.filter(x=>x.id!==id);
  save();render();toast('Mistake removed.');
};

window.setVaultFilter=f=>{vaultFilter=f;vaultChapterFilter='All';render()};
window.setVaultChapterFilter=ch=>{vaultChapterFilter=ch;render()};
window.toggleVaultGroup=el=>{const k=el.dataset.key;if(el.open)vaultOpenGroups.add(k);else vaultOpenGroups.delete(k)};
function chapterOptionsHTML(sub,selected=''){
  const list=(sub&&sub!=='Formula / Notes')?getChaptersForSubject(sub):[];
  return '<option value="">— General (no chapter) —</option>'+list.map(ch=>`<option value="${esc(ch)}" ${ch===selected?'selected':''}>${esc(ch)}</option>`).join('');
}
window.refreshVaultChapters=sub=>{const sel=document.getElementById('vaultChapterSelect');if(sel)sel.innerHTML=chapterOptionsHTML(sub)};
function vaultFileId(v){
  if(!v)return null;
  const f=v.fileId;
  if(!f)return null;
  if(typeof f==='object')return f.id||null;
  return f;
}
function normalizeVaultFileIds(){
  let changed=false;
  for(const v of (db.vault||[])){
    if(v&&v.fileId&&typeof v.fileId==='object'){
      const o=v.fileId;
      if(o.id){
        v.fileName=v.fileName||o.name||'';
        v.fileType=v.fileType||o.type||'';
        v.fileId=o.id;
        changed=true;
      }
    }
  }
  if(changed)try{save()}catch(_){}
}
window.openVaultLink=id=>{
  const v=(db.vault||[]).find(x=>x.id===id);
  if(v&&/^https?:\/\//i.test(v.link||''))window.open(v.link,'_blank','noopener');
  else toast('Valid link nahi mila');
};
window.openVaultItem=id=>{
  try{normalizeVaultFileIds()}catch(_){}
  const v=(db.vault||[]).find(x=>x.id===id);
  if(!v){toast('Material nahi mila');return}
  const fid=vaultFileId(v);
  if(fid){previewFile(fid);return}
  if(v.link&&/^https?:\/\//i.test(v.link)){openVaultLink(id);return}
  toast('Is material me file / link nahi hai');
};
window.deleteVaultItem=async(id)=>{
  const item=(db.vault||[]).find(x=>x.id===id);
  if(item&&item.fileId)await deleteStoredFile(item.fileId);
  db.vault=(db.vault||[]).filter(x=>x.id!==id);
  save();render();toast('File removed from Study Vault.');
};

function vaultCardHTML(v){
  return `
          <div class="vault-card${v.done?' ig-done':''}">
            <div class="vault-thumb" onclick="openVaultItem('${v.id}')">
              <div class="pdf-badge">${!v.fileId?'🔗 ONLINE LINK (DRIVE)':(v.fileType==='application/pdf'?'📄 PDF DOCUMENT':'🖼 SCREENSHOT / IMAGE')}<div style="font-size:9px;color:#8f8d99;margin-top:4px;text-align:center">Tap to open</div></div>
            </div>
            <div>
              <b style="font-size:12px;display:block">${esc(v.title)}</b>
              <div class="muted" style="font-size:10px;margin-top:3px">${esc(v.subject)}${v.chapter?' • '+esc(v.chapter):''} • ${esc(v.category)}</div>
            </div>
            <div class="actions" style="margin-top:auto;flex-wrap:wrap">
              <button type="button" class="btn secondary" style="flex:1;padding:6px" onclick="openVaultItem('${v.id}')">Open</button>
              <button type="button" class="btn" style="flex:1;padding:6px" onclick="igDone('${v.id}',this)">${v.done?'✅ Done':'Mark done ✅'}</button>
              ${v.fileId&&v.link?`<button type="button" class="icon-btn" style="padding:5px 9px" title="Open Drive link" onclick="openVaultLink('${v.id}')">🔗</button>`:''}
              <button type="button" class="icon-btn" style="padding:5px 9px" onclick="deleteVaultItem('${v.id}')">×</button>
            </div>
          </div>
        `;
}

function vault(){ navigate('subjects'); toast('Study Vault ab Subject HQ me merge ho chuka hai 💙'); return subjects(); }

const REV_STEPS=[['r3','+3d',3],['r7','+7d',7],['r21','+21d',21]];

function revisionScheduleDates(r){
  const base=r.date||today();
  const d3=r.r3||addDays(base,3);
  const d7=r.r7||addDays(base,7);
  const d21=r.r21||addDays(base,21);
  return {d3,d7,d21};
}

/** First milestone (+3 → +7 → +21) not yet marked done, with its due date and status. */
function revisionPending(r){
  const dates=revisionScheduleDates(r);
  const ms=r.milestones||{};
  const t=today();
  for(const [key,label,gap] of REV_STEPS){
    if(!ms[key]){
      const date=dates['d'+gap];
      return {key,label,gap,date,state:date<t?'red':date===t?'today':'upcoming',late:Math.max(0,daysBetween(date,t))};
    }
  }
  return null;
}

/** Entries whose current milestone is due today or overdue (red zone). Red zone first, oldest first. */
function dueRevisionsList(){
  return db.revisions
    .map(r=>({...r,pending:revisionPending(r)}))
    .filter(r=>r.pending&&(r.pending.state==='red'||r.pending.state==='today'))
    .map(r=>({...r,dueDates:[{key:r.pending.key,date:r.pending.date,label:r.pending.label}]}))
    .sort((a,b)=>a.pending.date.localeCompare(b.pending.date));
}

window.deleteRevision=id=>{
  const r=db.revisions.find(x=>x.id===id);if(!r)return;
  igAsk('"'+(r.chapter||'')+'" ki revision entry aur iski due dates hat jayengi.',()=>{
  db.revisions=db.revisions.filter(x=>x.id!==id);
  save();render();toast('Revision entry removed 🗑');});
};
window.deleteChapterRev=btn=>{
  const sub=btn.dataset.sub,ch=btn.dataset.ch,d=btn.dataset.d,k=(btn.dataset.k||'').replace(/^Revision\s*/,'');
  igAsk('"'+ch+'" ki '+btn.dataset.k+' entry hat jayegi.',()=>{
  const arr=(db.chapters&&db.chapters[sub])||[];
  const c=arr.find(x=>x.name===ch&&x.t&&x.t['r'+k]===d);
  if(!c){toast('Entry nahi mili.');return}
  delete c.t['r'+k];
  save();render();toast('Revision entry removed 🗑');});
};
window.markRevisionDone=id=>{
  const r=db.revisions.find(x=>x.id===id);
  if(!r)return;
  const p=revisionPending(r);
  if(!p){toast('Is chapter ke teeno revisions complete hain 🎉');return}
  const t=today();
  if(p.date>t){toast(`Ye revision ${shortDate(p.date)} ko due hai.`);return}
  r.milestones=r.milestones||{};
  r.milestones[p.key]=t;
  r.lastRevised=t;
  let msg='Revision done ✅';
  if(p.state==='red'){
    // late: aage ki dates us din se re-base (3-7-21 rule done-date se)
    const moved=[];
    for(const [key,label,gap] of REV_STEPS){
      if(r.milestones[key])continue;
      r[key]=addDays(t,gap);
      moved.push(`${label} → ${shortDate(r[key])}`);
    }
    r.rebasedOn=t;
    msg=moved.length?`Red zone se bahar ✅ — aage ki dates aaj se: ${moved.join(', ')}`:'Red zone se bahar ✅ — revision cycle complete 🎉';
  }else{
    const n=revisionPending(r);
    msg=n?`Done ✅ — next ${n.label}: ${shortDate(n.date)}`:'Done ✅ — revision cycle complete 🎉';
  }
  save();
  render();
  toast(msg);
};

function revChipsHTML(r){
  const dates=revisionScheduleDates(r);
  const ms=r.milestones||{};
  const p=revisionPending(r);
  return REV_STEPS.map(([key,label,gap])=>{
    const d=dates['d'+gap];
    if(ms[key])return `<span class="tag green">${label} ✓ ${shortDate(ms[key])}</span>`;
    if(p&&p.key===key&&p.state==='red')return `<span class="tag red">${label} ☠ ${shortDate(d)}</span>`;
    if(p&&p.key===key&&p.state==='today')return `<span class="tag gold">${label} • aaj</span>`;
    return `<span class="tag">${label} • ${shortDate(d)}</span>`;
  }).join(' ');
}

function revDueRowHTML(r,red){
  const p=r.pending;
  const status=red?`${p.label} • due ${shortDate(p.date)} • <b style="color:#fca5a5">${p.late} din late ☠️</b>`:`${p.label} • due aaj`;
  return `<div class="list-item" style="align-items:flex-start"><div><b>${esc(r.chapter)}</b> <span class="tag blue">${esc(r.subject)}</span><div class="muted" style="margin-top:3px">Logged ${shortDate(r.date)} • ${status}</div></div><button type="button" class="btn" style="padding:6px 10px;white-space:nowrap" onclick="markRevisionDone('${r.id}')">✅ Done</button></div>`;
}

function revision(){
  title('Revision Log');
  const dueList=dueRevisionsList();
  const red=dueList.filter(r=>r.pending.state==='red');
  const dueToday=dueList.filter(r=>r.pending.state==='today');
  const hist=allRevs();
  const weak=(typeof weakRadarList==='function'?weakRadarList(6):[]);

  const formModal = showRevisionForm ? `<div class="hq-modal" onclick="if(event.target===this){showRevisionForm=false;render()}">
    <div class="hq-modal-card">
      <div class="hq-detail-head">
        <div><div class="hq-eyebrow">REVISION LOG</div><h2 class="hq-glow-title" style="font-size:22px">Log a revision</h2></div>
        <button type="button" class="icon-btn" onclick="showRevisionForm=false;render()">×</button>
      </div>
      <form id="revisionForm">
        <div class="field"><label>CHAPTER / TOPIC</label><input name="chapter" required placeholder="e.g. Human Reproduction"></div>
        <div class="form-grid">
          <div class="field"><label>SUBJECT</label><select name="subject"><option>Biology</option><option>Chemistry</option><option>Physics</option></select></div>
          <div class="field"><label>REVISION TYPE</label><select name="kind"><option>Short notes</option><option>NCERT</option><option>Active recall</option><option>Questions / PYQs</option><option>Full chapter</option></select></div>
        </div>
        <div class="actions"><button class="btn">Save revision</button>
        <button type="button" class="btn ghost" onclick="showRevisionForm=false;render()">Cancel</button></div>
      </form>
      <div class="card" style="margin-top:12px;padding:12px">
        <b style="font-size:12px">💡 Quick tips</b>
        <p class="muted" style="font-size:11px;line-height:1.65;margin:6px 0 0">Active recall > re-read. Spaced: +3 / +7 / +21. Red zone = overdue — Done dabao to dates aaj se re-base hongi. Weak chapters neeche se suggest ho rahe hain.</p>
      </div>
    </div>
  </div>` : '';

  const suggest2 = weak.length ? `<div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>🎯 HQ suggestions</h3><small>WEAK / MISTAKE RADAR</small></div>
    ${weak.map(o=>`<div class="list-item"><div><b>${esc(o.name)}</b><div class="muted" style="font-size:10px">${esc(o.sub||'')} · ${esc((o.why||[]).slice(0,2).join(' · '))}</div></div>
      <button type="button" class="btn secondary mini" onclick='revisionPrefillChapter(${JSON.stringify(o.name)})'>Revise</button>
    </div>`).join('')}
  </div>` : '';

  return `<div class="section-head"><h2>Revision Tracker</h2><small>SPACED · +3 / +7 / +21</small></div>
  <div class="hq-circles" style="margin-bottom:14px">
    ${circleProgress('Red', red.length, Math.max(1,dueList.length||1), 80)}
    ${circleProgress('Today', dueToday.length, Math.max(1,dueList.length||1), 80)}
    ${circleProgress('Due', dueList.length, Math.max(1,dueList.length||1), 80)}
  </div>
  <div class="actions" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
    <button type="button" class="btn" onclick="showRevisionForm=true;render()">＋ Log revision</button>
    <button type="button" class="btn secondary" onclick="navigate('subjects')">Subject HQ</button>
  </div>
  ${suggest2}
  <div class="card red-zone" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>🟥 Red Zone (${red.length})</h3><span class="tag red">MISSED</span></div>
    <p class="muted" style="font-size:11px;margin-bottom:8px">Overdue spaced revision. ✅ Done → aage ki dates aaj se re-base.</p>
    ${red.length?red.map(r=>revDueRowHTML(r,true)).join(''):'<div class="empty">Red zone clear hai 💪</div>'}
  </div>
  <div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>Due Today (${dueToday.length})</h3><span class="tag gold">SPACED DUE</span></div>
    ${dueToday.length?dueToday.map(r=>revDueRowHTML(r,false)).join(''):'<div class="empty">Aaj koi revision due nahi.</div>'}
  </div>
  <div class="card">
    <div class="section-head" style="margin-top:0"><h3>Revision history</h3><small>LATEST</small></div>
    ${hist.length?hist.slice(0,40).map(revItemHTML).join(''):'<div class="empty">No revision history yet.</div>'}
  </div>
  ${formModal}`;
}


function daysUntil(iso){
  const [y,m,d]=String(iso).split('-').map(Number);
  const t=new Date(y,(m||1)-1,d||1).getTime();
  const n=igNow();
  const t0=new Date(n.getFullYear(),n.getMonth(),n.getDate()).getTime();
  return Math.round((t-t0)/86400000);
}
function upcomingTestsHTML(){
  const nowKey=today();
  const list=(db.upcomingTests||[]).slice().sort((a,b)=>{
    const ap=a.date<nowKey,bp=b.date<nowKey;
    if(ap!==bp)return ap?1:-1;
    const k=(a.date+(a.time||'')).localeCompare(b.date+(b.time||''));
    return ap?-k:k;
  });
  const perm=('Notification' in window)?Notification.permission:'unsupported';
  const alertLine=perm==='granted'
    ?'<div class="muted" style="font-size:10px;line-height:1.6;margin-bottom:10px">🔔 Alerts ON: 1 din pehle, 1 ghanta pehle aur test time par notification aayega (app/browser open rehna chahiye).</div>'
    :perm==='unsupported'?''
    :`<div style="margin-bottom:10px"><button type="button" class="btn secondary" style="padding:6px 10px" onclick="requestBrowserNotifyPermission()">🔔 Test alerts allow karo</button>${perm==='denied'?'<div class="muted" style="font-size:10px;margin-top:6px">Browser me blocked hai. Address bar ke lock icon se Notifications allow karo.</div>':''}</div>`;
  const chip=n=>n<0?`<span class="tag">Passed ${-n}d ago</span>`:n===0?'<span class="tag">TODAY</span>':n===1?'<span class="tag gold">Tomorrow</span>':`<span class="tag blue">in ${n} days</span>`;
  return `<div class="section-head" style="margin-top:6px"><h2>Upcoming tests</h2><small>DATE • SYLLABUS</small></div>
  <div class="two-col" style="margin-bottom:22px">
    <div class="card">
      <h3>Add upcoming test</h3>
      <form id="upcomingForm">
        <div class="field"><label>TEST NAME</label><input name="name" required placeholder="e.g. Allen Part Test 03"></div>
        <div class="form-grid">
          <div class="field"><label>TEST DATE</label><input name="date" type="date" required></div>
          <div class="field"><label>TIME (OPTIONAL)</label><input name="time" type="time"></div>
        </div>
        <div class="field"><label>SYLLABUS / TOPICS (TEXT)</label><textarea name="syllabus" placeholder="e.g. Physics: Kinematics, Laws of Motion | Chem: Mole concept | Bio: Cell cycle"></textarea></div>
        <div class="field"><label>SYLLABUS FILE (IMAGE OR PDF, OPTIONAL)</label><input type="file" name="file" accept="image/*,application/pdf"></div>
        <button type="submit" class="btn">＋ Add upcoming test</button>
      </form>
    </div>
    <div class="card">
      <h3>Scheduled (${list.length})</h3>
      ${alertLine}
      ${list.length?list.map(t=>`<div class="list-item" style="flex-direction:column;align-items:stretch;gap:8px${daysUntil(t.date)<0?';opacity:.55':''}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
          <div><b style="font-size:12px">${esc(t.name)}</b><div class="muted" style="font-size:10px;margin-top:3px">${dateText(t.date)}${t.time?' • '+esc(t.time):''}</div></div>
          ${chip(daysUntil(t.date))}
        </div>
        ${t.syllabus?`<div class="muted" style="font-size:11px;line-height:1.6;white-space:pre-wrap">${esc(t.syllabus)}</div>`:''}
        <div class="actions">
          ${t.fileId?`<button type="button" class="btn secondary" style="padding:6px 10px" onclick="previewFile('${t.fileId}')">📎 Open syllabus file</button>`:''}
          <button type="button" class="icon-btn" style="padding:5px 9px" onclick="deleteUpcomingTest('${t.id}')">×</button>
        </div>
      </div>`).join(''):'<div class="empty">No upcoming test added yet. Date aur syllabus daal do.</div>'}
    </div>
  </div>`;
}
window.deleteUpcomingTest=async id=>{
  const t=(db.upcomingTests||[]).find(x=>x.id===id);
  if(!t)return;
  const label=(t.name||'Upcoming test')+(t.date?(' · '+t.date):'');
  if(!confirm('Kya aap sach me is test ko remove karna chahte ho?\n\n"'+label+'"\n\nYe undo nahi hoga.'))return;
  if(t.fileId)await deleteStoredFile(t.fileId);
  db.upcomingTests=(db.upcomingTests||[]).filter(x=>x.id!==id);
  save();render();toast('Upcoming test removed.');
};

window.toggleTestAnalysis=id=>{const t=db.tests.find(x=>x.id===id);if(t){t.analysisDone=!t.analysisDone;save();render()}};
window.removeTest=async id=>{
  const t=db.tests.find(x=>x.id===id);
  if(!t)return;
  if(!confirm('Kya aap sach me is test record ko delete karna chahte ho?\n\n"'+(t.name||'Test')+'"\n\nYe undo nahi hoga.'))return;
  if(t.fileId)await deleteStoredFile(t.fileId);
  db.tests=db.tests.filter(x=>x.id!==id);
  save();render();toast('Record removed.');
};

function getMockPoolPreview(){
  const bank=db.quizzes||[];
  const openMistakes=db.mistakes.filter(m=>!m.closed);
  const subSet=new Set((mockBuild.subjects||[]).map(s=>s.toLowerCase()));
  const chapSet=new Set((mockBuild.chapters||[]).map(c=>String(c).trim()));
  const matchChap=q=>{
    if(!chapSet.size)return true; // empty = all
    return chapSet.has(String(q.chapter||'').trim());
  };
  const matchSub=q=>subSet.has(String(q.subject||'').trim().toLowerCase());
  let pool=[];
  if(mockBuild.source==='bank'||mockBuild.source==='both'){
    pool.push(...bank.filter(q=>matchSub(q)&&matchChap(q)));
  }
  if(mockBuild.source==='mistakes'||mockBuild.source==='both'){
    const fromMistakes=bank.filter(q=>{
      if(!matchSub(q)||!matchChap(q))return false;
      return openMistakes.some(m=>{
        const blob=`${m.error||''} ${m.fix||''}`;
        return blob.includes((q.q||'').slice(0,40));
      });
    });
    if(mockBuild.source==='mistakes')pool=fromMistakes;
    else{
      const ids=new Set(pool.map(q=>q.id));
      fromMistakes.forEach(q=>{if(!ids.has(q.id))pool.push(q)});
    }
  }
  const seen=new Set();
  pool=pool.filter(q=>{if(seen.has(q.id))return false;seen.add(q.id);return true});
  return pool;
}
function mockBuilderHTML(){
  const allSubs=['Physics','Chemistry','Biology'];
  const bank=db.quizzes||[];
  const chaptersAvailable=[...new Set(bank.filter(q=>mockBuild.subjects.map(s=>s.toLowerCase()).includes(String(q.subject||'').toLowerCase())).map(q=>String(q.chapter||'').trim()).filter(Boolean))].sort();
  const pool=getMockPoolPreview();
  const n=Math.min(mockBuild.count||45, pool.length);
  const selectedCh=mockBuild.chapters||[];
  const chapModeNote=selectedCh.length?`<span class="tag green">${selectedCh.length} chapter selected</span>`:`<span class="tag gold">All chapters (tap to pick specific)</span>`;
  return `<div class="card" style="margin-bottom:16px">
    <div class="section-head" style="margin-top:0"><h3>🎯 Build Mock from Question Bank</h3><small>SUBJECT → CHAPTER → SOURCE</small></div>
    <p class="muted" style="font-size:12px;line-height:1.6;margin-bottom:12px">Subject choose karo → chapters tap karke select/deselect → source → Start. Single chapter bhi select ho sakta hai.</p>
    <div class="field"><label>1. SUBJECTS</label>
      <div class="actions" style="flex-wrap:wrap;gap:8px">
        ${allSubs.map(s=>{
          const on=mockBuild.subjects.includes(s);
          return `<button type="button" class="btn ${on?'':'ghost'}" style="padding:6px 12px" onclick="toggleMockSubject('${s}')">${on?'✓ ':''}${s}</button>`;
        }).join('')}
      </div>
    </div>
    <div class="field"><label>2. CHAPTERS ${chapModeNote}</label>
      ${chaptersAvailable.length?`<div class="actions" style="flex-wrap:wrap;gap:6px;max-height:160px;overflow:auto">
        <button type="button" class="btn ghost" style="padding:4px 8px;font-size:11px" onclick="mockSelectAllChapters()">Select all</button>
        <button type="button" class="btn ghost" style="padding:4px 8px;font-size:11px" onclick="mockClearChapters()">Clear (use all)</button>
        ${chaptersAvailable.map(ch=>{
          const on=selectedCh.includes(ch);
          const cnt=bank.filter(q=>String(q.chapter||'').trim()===ch && mockBuild.subjects.map(s=>s.toLowerCase()).includes(String(q.subject||'').toLowerCase())).length;
          return `<button type="button" class="btn ${on?'':'ghost'}" style="padding:4px 9px;font-size:11px;${on?'border-color:#22c55e;background:#103827;color:#dcfce7':''}" onclick="toggleMockChapter(this.dataset.ch)" data-ch="${esc(ch)}">${on?'✓ ':''}${esc(ch)} <b style="opacity:.7">${cnt}</b></button>`;
        }).join('')}
      </div>`:'<div class="empty">Is subject ke liye bank me chapter nahi — pehle Practice me MCQ import karo.</div>'}
    </div>
    <div class="field"><label>3. QUESTION SOURCE</label>
      <div class="actions" style="flex-wrap:wrap;gap:8px">
        ${[['bank','Practice Quiz bank'],['mistakes','Mistake Hunter only'],['both','Bank + Mistakes']].map(([k,lab])=>
          `<button type="button" class="btn ${mockBuild.source===k?'':'ghost'}" style="padding:6px 12px" onclick="setMockSource('${k}')">${lab}</button>`
        ).join('')}
      </div>
    </div>
    <div class="form-grid">
      <div class="field"><label>QUESTION COUNT</label>
        <input type="number" min="5" max="200" value="${mockBuild.count}" onchange="setMockCount(this.value)" style="max-width:120px">
      </div>
      <div class="field"><label>AVAILABLE IN POOL</label>
        <div style="font-size:18px;font-weight:800;padding-top:6px">${pool.length} <span class="muted" style="font-size:12px;font-weight:500">→ will take ${n}</span></div>
      </div>
    </div>
    <div class="actions" style="margin-top:8px">
      <button type="button" class="btn" ${pool.length<3?'disabled style="opacity:.5"':''} onclick="startCustomMock()">Start Mock (${n} Qs)</button>
      <button type="button" class="btn secondary" onclick="navigate('practice')">Open Practice Bank</button>
    </div>
  </div>`;
}
window.toggleMockSubject=s=>{
  const i=mockBuild.subjects.indexOf(s);
  if(i>=0)mockBuild.subjects.splice(i,1);else mockBuild.subjects.push(s);
  mockBuild.chapters=mockBuild.chapters.filter(ch=>{
    const bank=db.quizzes||[];
    return bank.some(q=>q.chapter===ch && mockBuild.subjects.map(x=>x.toLowerCase()).includes(String(q.subject||'').toLowerCase()));
  });
  render();
};
window.toggleMockChapter=ch=>{
  ch=String(ch||'').trim();
  if(!ch)return;
  mockBuild.chapters=mockBuild.chapters||[];
  const i=mockBuild.chapters.indexOf(ch);
  if(i>=0)mockBuild.chapters.splice(i,1);
  else mockBuild.chapters.push(ch);
  render();
};
window.mockSelectAllChapters=()=>{
  const bank=db.quizzes||[];
  mockBuild.chapters=[...new Set(bank.filter(q=>mockBuild.subjects.map(s=>s.toLowerCase()).includes(String(q.subject||'').toLowerCase())).map(q=>String(q.chapter||'').trim()).filter(Boolean))];
  render();
};
window.mockClearChapters=()=>{mockBuild.chapters=[];render()};
window.setMockSource=s=>{mockBuild.source=s;render()};
window.setMockCount=v=>{mockBuild.count=Math.max(5,Math.min(200,parseInt(v,10)||45));render()};
window.startCustomMock=()=>{
  const pool=getMockPoolPreview();
  if(pool.length<3){toast('Kam se kam 3 questions chahiye. Bank me import karo ya chapters badlo.');return}
  const n=Math.min(mockBuild.count||45,pool.length);
  const picked=[...pool].sort(()=>Math.random()-0.5).slice(0,n);
  const subLabel=mockBuild.subjects.length===3?'Full':mockBuild.subjects.join('+');
  beginQuizSession(picked,{subject:subLabel,chapter:`Custom Mock • ${subLabel} (${n}Q)`});
  navigate('practice');
  toast(`Custom mock started: ${n} questions`);
};

function allMockPapers(){
  // Unified list from both old systems so no data is lost
  const fromTests = (db.tests||[]).map(t=>({
    id:t.id, name:t.name, date:t.date||today(), source:'quick',
    score:t.score||0, accuracy:t.accuracy||0,
    physics:t.physics, chemistry:t.chemistry, biology:t.biology,
    analysisDone:!!t.analysisDone, fileId:t.fileId, fileName:t.fileName, fileType:t.fileType,
    analysis:t.analysis||''
  }));
  const fromLab = (db.mockLabs||[]).map(m=>{
    const t=labTotals(m);
    return {
      id:m.id, name:m.name, date:m.date||today(), source:'detailed',
      score:t.score, accuracy:Math.round(t.accuracy*100),
      physics:m.physics, chemistry:m.chemistry, botany:m.botany, zoology:m.zoology,
      analysisDone:!!m.analysisDone, fileId:m.fileId, fileName:m.fileName, fileType:m.fileType
    };
  });
  return [...fromTests, ...fromLab].sort((a,b)=> (b.date+b.name).localeCompare(a.date+a.name));
}
window.setTestCenterTab=t=>{testCenterTab=t;render()};
window.setTestLogMode=m=>{testLogMode=m;render()};

function testCenterView(){
  title('Test Center');
  const papers=allMockPapers();
  const scores=papers.map(p=>p.score).filter(s=>s>0);
  const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0;
  const best=scores.length?Math.max(...scores):0;
  const latest=papers[0]||null;
  const tabs=`<div class="tabs three" style="margin-bottom:14px">
    <button type="button" class="tab ${testCenterTab==='upcoming'?'active':''}" onclick="setTestCenterTab('upcoming')">Upcoming</button>
    <button type="button" class="tab ${testCenterTab==='log'?'active':''}" onclick="setTestCenterTab('log')">Log Paper</button>
    <button type="button" class="tab ${testCenterTab==='history'?'active':''}" onclick="setTestCenterTab('history')">History & Trends</button>
  </div>`;

  if(testCenterTab==='upcoming'){
    return `<div class="stats">
      ${stat('UPCOMING',(db.upcomingTests||[]).length,'Scheduled tests')}
      ${stat('PAPERS LOGGED',papers.length,'Quick + Detailed')}
      ${stat('AVERAGE',avg||'—','Out of 720')}
      ${stat('BEST',best||'—','All time')}
    </div>${tabs}${upcomingTestsHTML()}${mockBuilderHTML()}`;
  }

  if(testCenterTab==='log'){
    const modeTabs=`<div class="actions" style="margin-bottom:12px">
      <button type="button" class="btn ${testLogMode==='detailed'?'':'secondary'}" onclick="setTestLogMode('detailed')">Detailed (Right/Wrong)</button>
      <button type="button" class="btn ${testLogMode==='quick'?'':'secondary'}" onclick="setTestLogMode('quick')">Quick Score</button>
    </div>`;
    if(testLogMode==='detailed'){
      return `<div class="stats">
        ${stat('LATEST',latest?latest.score:'—',latest?esc(latest.name):'Log a paper')}
        ${stat('PAPERS',papers.length,'Combined')}
        ${stat('AVERAGE',avg||'—','Out of 720')}
        ${stat('BEST',best||'—','Out of 720')}
      </div>${tabs}${modeTabs}
      <div class="card"><h3>Log paper — Detailed (+4 / −1)</h3>
        <form id="mockLabForm">
          <div class="form-grid">
            <div class="field"><label>NAME</label><input name="name" required placeholder="Full syllabus 10"></div>
            <div class="field"><label>DATE</label><input name="date" type="date" value="${today()}" required></div>
          </div>
          <div class="lab-grid">
            ${LAB_KEYS.map(([k,label,cap])=>`<fieldset class="sub-group-box" style="margin:0"><div class="sub-group-title">${label} · ${cap} Q</div><div class="form-grid"><div class="field"><label>RIGHT</label><input name="${k}C" inputmode="numeric" value="0"></div><div class="field"><label>WRONG</label><input name="${k}W" inputmode="numeric" value="0"></div></div></fieldset>`).join('')}
          </div>
          <div class="field" style="margin-top:10px"><label>ATTACH PAPER / OMR (OPTIONAL)</label><input type="file" name="file" accept="image/*,application/pdf"></div>
          <button class="btn" style="margin-top:12px">Save paper</button>
        </form>
      </div>`;
    }
    // quick mode
    return `<div class="stats">
      ${stat('LATEST',latest?latest.score:'—',latest?esc(latest.name):'Log a paper')}
      ${stat('PAPERS',papers.length,'Combined')}
      ${stat('AVERAGE',avg||'—','Out of 720')}
      ${stat('BEST',best||'—','Out of 720')}
    </div>${tabs}${modeTabs}
    <div class="card"><h3>Log paper — Quick score</h3>
      <form id="testForm" oninput="autoCalcMockScore()">
        <div class="field"><label>TEST NAME</label><input name="name" placeholder="e.g. Full syllabus test 04" required></div>
        <div class="form-grid">
          <div class="field"><label>SCORE ( / 720 )</label><input name="score" type="number" min="0" max="720" required></div>
          <div class="field"><label>ACCURACY (%)</label><input name="accuracy" type="number" min="0" max="100" placeholder="e.g. 72"></div>
        </div>
        <div class="form-grid">
          <div class="field"><label>PHYSICS</label><input name="physics" type="number" min="0" max="180" placeholder="Score"></div>
          <div class="field"><label>CHEMISTRY</label><input name="chemistry" type="number" min="0" max="180" placeholder="Score"></div>
        </div>
        <div class="field"><label>BIOLOGY</label><input name="biology" type="number" min="0" max="360" placeholder="Score"></div>
        <div class="field"><label>ATTACH TEST PAPER / ANALYSIS (IMAGE OR PDF, OPTIONAL)</label><input type="file" name="file" accept="image/*,application/pdf"></div>
        <label style="display:flex;align-items:center;gap:8px;font-size:12px;margin:2px 0 14px"><input type="checkbox" name="analysisDone" style="width:auto"> Analysis done ✅</label>
        <button class="btn">Save test</button>
      </form>
    </div>`;
  }

  // history + trends
  const list=labList();
  const labScores=list.map(m=>labTotals(m).score);
  const lt=list.length?labTotals(list.at(-1)):null;
  const prev=list.length>1?labTotals(list.at(-2)):null;
  const delta=lt&&prev?lt.score-prev.score:0;
  const projected=labProject(labScores);
  const target=db.settings.mockTarget??650;
  const focused=list.find(m=>m.id===mockLabFocusId)||list.at(-1);
  const ft=focused?labTotals(focused):null;
  const weak=list.length?labWeak(list.at(-1)):null;
  const band=lt?labBand(lt.score):null;
  const flip=ft?Math.max(0,Math.min(ft.wrong,mockLabFix)):0;
  const flipped=ft?Math.min(720,ft.score+flip*5):0;
  const labels=list.map(m=>new Date(m.date+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'}));

  return `<div class="stats">
    ${stat('LATEST',lt?lt.score:'—',list.length?`${esc(list.at(-1).name)} · ${delta>=0?'+':''}${delta}`:'Need detailed paper')}
    ${stat('BEST',labScores.length?Math.max(...labScores):best,'All papers')}
    ${stat('MEAN',labScores.length?Math.round(labMean(labScores)):avg,'Detailed mean preferred')}
    ${stat('TARGET GAP',lt?Math.max(0,target-lt.score):'—',`Target ${target}`)}
  </div>${tabs}
  <div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin:0 0 8px"><h2>Target</h2><small>OUT OF 720</small></div>
    <div class="actions" style="align-items:center">
      <input type="number" min="0" max="720" value="${target}" style="max-width:120px" onchange="setMockTarget(this.value)">
      <span class="muted">${lt?`Gap ${Math.max(0,target-lt.score)} marks`:'Set your real target score.'}</span>
    </div>
  </div>
  ${list.length?`<div class="grid2">
    <div class="card"><h3>Score trend (Detailed papers)</h3>${lineChart(labels,labScores,720)}</div>
    <div class="card"><h3>Unofficial band</h3><p style="font-size:22px;font-weight:800;margin:8px 0 6px">${band?band[0]:'—'}</p><p class="muted" style="font-size:12px;line-height:1.6">${band?band[1]:'Log a detailed paper first.'}</p>
      ${lt?`<div class="list-item"><span>Accuracy</span><b>${Math.round(lt.accuracy*100)}%</b></div>
      <div class="list-item"><span>Attempted</span><b>${lt.attempted} / 180</b></div>
      <div class="list-item"><span>Burned on wrongs</span><b style="color:var(--red)">−${lt.burned}</b></div>
      <div class="list-item"><span>Softest subject</span><b>${weak?weak[1]:'—'}</b></div>`:''}
    </div>
  </div>
  <div class="card" style="margin-top:14px;border-color:#51212b">
    <h3>Rank gap plan (this week)</h3>
    <p style="font-size:13px;line-height:1.7;margin:8px 0 0">${esc(labGapPlan(lt,weak,target))}</p>
  </div>
  ${ft?`<div class="card" style="margin-top:14px">
    <h3>If wrongs become rights</h3>
    <p style="font-size:32px;font-weight:800;margin:10px 0 0">${flipped}</p>
    <p class="muted" style="font-size:12px">+${flipped-ft.score} if ${flip} wrongs flip · now ${ft.score}</p>
    <input class="lab-range" type="range" min="0" max="${Math.max(1,ft.wrong)}" value="${flip}" oninput="setMockLabFix(this.value)">
  </div>`:''}`:''}
  <div class="card" style="margin-top:14px"><h3>All papers (Quick + Detailed)</h3>
    ${papers.length?`<div class="table-wrap"><table><thead><tr><th>PAPER</th><th>MODE</th><th>SCORE</th><th>ACC</th><th>DATE</th><th>ANALYSIS</th><th></th></tr></thead><tbody>
      ${papers.map(p=>`<tr>
        <td><b>${esc(p.name)}</b></td>
        <td><span class="tag ${p.source==='detailed'?'blue':'gold'}">${p.source==='detailed'?'Detailed':'Quick'}</span></td>
        <td><b>${p.score}</b></td>
        <td>${p.accuracy||'—'}%</td>
        <td>${esc(p.date)}</td>
        <td>
          <button type="button" class="tag ${p.analysisDone?'green':''}" style="cursor:pointer" onclick="goAnalyseTest('${p.id}','${p.source}')">${p.analysisDone?'✅ Done':'● Analyse'}</button>
          ${p.fileId?` <button type="button" class="icon-btn" onclick="previewFile('${p.fileId}')">📎</button>`:''}
        </td>
        <td><button class="icon-btn" onclick="${p.source==='detailed'?`deleteMockLab('${p.id}')`:`removeTest('${p.id}')`}">×</button></td>
      </tr>`).join('')}
    </tbody></table></div>`:'<div class="empty">No papers yet. Log from the Log Paper tab.</div>'}
  </div>`;
}

window.goAnalyseTest=(id,source)=>{
  analysisFocusTestId=id;
  // mark pending open
  navigate('testanalysis');
};

function tests(){ return testCenterView(); }
function dayKeys(n){return Array.from({length:n},(_,i)=>{const d=igNow();d.setDate(d.getDate()-(n-1-i));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})}
function dayLabel(k){return new Date(k+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short'})}
function barChart(labels,vals,id){const W=420,H=170,pt=20,pb=26,n=vals.length,max=Math.max(...vals,1),bw=W/n;let o=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f04a5b"/><stop offset="1" stop-color="#7c1d2a"/></linearGradient></defs><line x1="0" x2="${W}" y1="${H-pb}" y2="${H-pb}" stroke="#272731"/>`;vals.forEach((v,i)=>{const h=(H-pt-pb)*v/max,x=i*bw+bw*.18,y=H-pb-h;o+=`<rect x="${x}" y="${y}" width="${bw*.64}" height="${v?Math.max(h,3):0}" rx="4" fill="url(#${id})"/>`;if(v)o+=`<text x="${x+bw*.32}" y="${y-5}" text-anchor="middle" class="cv">${v}</text>`;o+=`<text x="${x+bw*.32}" y="${H-9}" text-anchor="middle" class="cl">${esc(labels[i])}</text>`});return o+'</svg>'}
/** Focus chart in hours with color bands: <5h red, 5–10h yellow, 10h+ green/blue */
function barChartHours(labels,minsArr,opts){
  opts=opts||{};
  const hrs=minsArr.map(m=>Math.round((m/60)*10)/10);
  const W=Math.max(420, opts.wide?560:420), H=180, pt=22, pb=28, n=hrs.length;
  if(!n) return '<div class="empty">No data</div>';
  const max=Math.max(...hrs, opts.minMax||10), bw=W/n;
  const colorFor=h=>{
    if(h>=10) return '#22c55e';
    if(h>=5) return '#eab308';
    if(h>0) return '#ef4444';
    return '#2a2935';
  };
  // label every k-th day when many bars
  const labelEvery = opts.labelEvery || (n>14 ? 2 : 1);
  const showVal = opts.showAllValues !== false;
  let o=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img"><defs><linearGradient id="igBarG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ch-a)"/><stop offset="1" style="stop-color:var(--ch-b)"/></linearGradient></defs>`;
  [5,10].forEach(g=>{
    if(g>max) return;
    const y=pt+(H-pt-pb)*(1-g/max);
    o+=`<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="rgba(167,139,250,${g>=10?'.34':'.2'})" stroke-dasharray="4 4"/>`;
  });
  o+=`<line x1="0" x2="${W}" y1="${H-pb}" y2="${H-pb}" stroke="#272731"/>`;
  hrs.forEach((v,i)=>{
    const h=(H-pt-pb)*v/max, x=i*bw+bw*.12, y=H-pb-h;
    const barW=Math.max(bw*.76, 2);
    o+=`<rect x="${x}" y="${y}" width="${barW}" height="${v?Math.max(h,2):0}" rx="4" fill="url(#igBarG)" opacity="${v>=10?1:v>=5?.78:.5}"${v>=10?' class="bar-hi"':''}/>`;
    if(v && showVal && (n<=16 || v>=5)) o+=`<text x="${x+barW/2}" y="${y-4}" text-anchor="middle" class="cv" font-size="9">${v}h</text>`;
    if(i%labelEvery===0 || i===n-1)
      o+=`<text x="${x+barW/2}" y="${H-8}" text-anchor="middle" class="cl">${esc(labels[i])}</text>`;
  });
  return o+'</svg>';
}
function lineChart(labels,vals,max){const W=420,H=190,pl=30,pr=12,pt=20,pb=26,n=vals.length,step=n>1?(W-pl-pr)/(n-1):0,X=i=>n>1?pl+i*step:W/2,Y=v=>pt+(H-pt-pb)*(1-v/max);let o=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img">`;[0,.25,.5,.75,1].forEach(f=>{const y=Y(max*f);o+=`<line x1="${pl}" x2="${W-pr}" y1="${y}" y2="${y}" stroke="#272731"/><text x="${pl-5}" y="${y+3}" text-anchor="end" class="cl">${Math.round(max*f)}</text>`});if(n>1)o+=`<polyline fill="none" stroke="#e33b4b" stroke-width="2.2" stroke-linejoin="round" points="${vals.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>`;vals.forEach((v,i)=>{o+=`<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="#09090d" stroke="#f04a5b" stroke-width="2"/><text x="${X(i)}" y="${Y(v)-9}" text-anchor="middle" class="cv">${v}</text><text x="${X(i)}" y="${H-9}" text-anchor="middle" class="cl">${esc(labels[i])}</text>`});return o+'</svg>'}
function hbars(items,unit=''){const max=Math.max(...items.map(x=>x.value),1);return items.map(x=>`<div class="progress-row"><div class="progress-meta"><span>${esc(x.label)}</span><span>${x.value}${unit}</span></div><div class="bar"><span style="width:${x.value/max*100}%"></span></div></div>`).join('')}
function dayFocusMins(dateKey){
  return db.sessions.filter(x=>x.date===dateKey).reduce((a,x)=>a+(x.minutes||0),0);
}
function dayTasksProgress(dateKey){
  const dayTasks=db.tasks.filter(t=>isDaily(t)&&t.date===dateKey);
  if(!dayTasks.length)return{total:0,done:0,pct:0};
  const done=dayTasks.filter(t=>t.done).length;
  return{total:dayTasks.length,done,pct:done/dayTasks.length};
}
/** A day counts toward streak if focus ≥ 6h (360 min) OR ≥60% of that day's missions are done. */
function dayQualifiesLive(dateKey){
  if(dayFocusMins(dateKey)>=360)return true;
  const p=dayTasksProgress(dateKey);
  return p.total>0 && p.pct>=0.6;
}
function dateKeyFromDate(d){
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
/** Current calendar week keys Sun → Sat */
function weekSunSatKeys(refDate){
  const d=refDate?new Date(refDate):igNow();
  const sun=new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay());
  const keys=[];
  for(let i=0;i<7;i++){
    const x=new Date(sun);x.setDate(sun.getDate()+i);
    keys.push(dateKeyFromDate(x));
  }
  return keys;
}
function weekIdFromKey(k){
  const d=new Date(k+'T12:00:00');
  const sun=new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay());
  return dateKeyFromDate(sun);
}
function freezesUsedInWeek(weekId){
  db.streakFreezes=db.streakFreezes||{};
  return Object.keys(db.streakFreezes).filter(k=>db.streakFreezes[k]&&weekIdFromKey(k)===weekId).length;
}
function dayStreakOk(k){
  db.streakDays=db.streakDays||{};
  db.streakFreezes=db.streakFreezes||{};
  return !!(db.streakDays[k]||db.streakFreezes[k]||dayQualifiesLive(k));
}
/**
 * Continuous streak with 1 freeze token per week.
 * Missed day can auto-freeze once/week so a long streak doesn't die to 0.
 */
function streak(){
  db.streakDays=db.streakDays||{};
  db.streakFreezes=db.streakFreezes||{};
  let changed=false;
  let newlyLocked=null;

  // Lock any recent day that qualifies (last 60 days)
  const scan=igNow();
  for(let i=0;i<60;i++){
    const k=dateKeyFromDate(scan);
    if(!db.streakDays[k]&&dayQualifiesLive(k)){
      db.streakDays[k]=true;
      if(db.streakFreezes[k]) delete db.streakFreezes[k];
      changed=true;
      if(i===0) newlyLocked=k;
    }
    scan.setDate(scan.getDate()-1);
  }

  // Auto-freeze yesterday if missed and weekly freeze still available
  const y=igNow(); y.setDate(y.getDate()-1);
  const yk=dateKeyFromDate(y);
  if(!dayStreakOk(yk)){
    const wid=weekIdFromKey(yk);
    if(freezesUsedInWeek(wid)<1){
      db.streakFreezes[yk]=true;
      changed=true;
    }
  }

  // Count continuous chain backwards
  let d=igNow(), c=0;
  const todayK=dateKeyFromDate(d);
  if(!dayStreakOk(todayK)) d.setDate(d.getDate()-1);
  for(let i=0;i<400;i++){
    const k=dateKeyFromDate(d);
    if(db.streakDays[k]||dayQualifiesLive(k)){
      if(!db.streakDays[k]){ db.streakDays[k]=true; changed=true; }
      c++; d.setDate(d.getDate()-1); continue;
    }
    if(db.streakFreezes[k]){ c++; d.setDate(d.getDate()-1); continue; }
    break;
  }

  if(newlyLocked && db.lastStreakXpDate!==newlyLocked){
    db.lastStreakXpDate=newlyLocked;
    addXp(10,'Daily streak 🔥');
    changed=true;
  }
  if(changed) save();
  return c;
}
function streakLabel(){
  return `D-${String(streak()).padStart(2,'0')}🔥`;
}
function updateStreakBadge(){
  const el=document.getElementById('streakBadge');
  if(el) el.textContent=streakLabel();
}
window.manualFreezeDay=()=>{
  const k=today();
  db.streakFreezes=db.streakFreezes||{};
  db.streakDays=db.streakDays||{};
  if(db.streakDays[k]||dayQualifiesLive(k)){ toast('Aaj already complete — freeze ki zarurat nahi'); return; }
  const wid=weekIdFromKey(k);
  if(freezesUsedInWeek(wid)>=1 && !db.streakFreezes[k]){ toast('Is week ka 1 freeze already use ho chuka ❄️'); return; }
  db.streakFreezes[k]=true;
  save(); render(); toast('Today frozen ❄️ • streak safe');
};
function dailyGoalsHTML(){
  db.settings=db.settings||{};
  const g=db.settings.dailyGoals||{mins:120,qs:40,missions:3};
  const mins=totalMinutes(), qs=totalQuestionsToday();
  const tasks=todayTasks(), done=tasks.filter(t=>t.done).length;
  const pct=(a,b)=>b?Math.min(100,Math.round(a/b*100)):0;
  const row=(label,cur,tgt,col)=>(
    `<div style="flex:1;min-width:120px">
      <div class="progress-meta"><span>${label}</span><span>${cur}/${tgt}</span></div>
      <div class="bar"><span style="width:${pct(cur,tgt)}%;background:${col}"></span></div>
    </div>`
  );
  return `<div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>🎯 Daily Goals</h3>
      <button type="button" class="btn ghost" style="padding:4px 8px;font-size:10px" onclick="editDailyGoals()">Edit</button>
    </div>
    <div class="actions" style="gap:14px;flex-wrap:wrap;align-items:stretch">
      ${row('Focus min',mins,g.mins||120,'#e33b4b')}
      ${row('Questions',qs,g.qs||40,'#3b82f6')}
      ${row('Missions',done,g.missions||Math.max(tasks.length,1),'#22c55e')}
    </div>
  </div>`;
}
window.editDailyGoals=()=>{
  db.settings=db.settings||{};
  const g=db.settings.dailyGoals||{mins:120,qs:40,missions:3};
  const mins=parseInt(prompt('Daily focus minutes target?',g.mins),10);
  const qs=parseInt(prompt('Daily questions target?',g.qs),10);
  const missions=parseInt(prompt('Daily missions target?',g.missions),10);
  if([mins,qs,missions].some(x=>Number.isNaN(x)||x<0)){toast('Invalid goals');return}
  db.settings.dailyGoals={mins,qs,missions};
  save();render();toast('Daily goals updated');
};
function streakStripHTML(){
  // Always show current week Sunday → Saturday
  const keys=weekSunSatKeys();
  const todayK=today();
  db.streakDays=db.streakDays||{};
  db.streakFreezes=db.streakFreezes||{};
  streak(); // lock + auto-freeze
  const wid=weekIdFromKey(todayK);
  const freezesLeft=Math.max(0,1-freezesUsedInWeek(wid));
  const cells=keys.map(k=>{
    const isToday=k===todayK;
    const frozen=!!db.streakFreezes[k];
    const ok=!!db.streakDays[k]||dayQualifiesLive(k);
    const future=k>todayK;
    let bg='#1a1a24', bd='#333', icon='·', cls='miss';
    if(future){ bg='#14141c'; bd='#2a2a35'; icon='·'; cls='miss'; }
    else if(ok){ bg='#103827'; bd='#22c55e'; icon='🔥'; cls='ok'; }
    else if(frozen){ bg='#1a2438'; bd='#3b82f6'; icon='❄️'; cls='freeze'; }
    const lab=new Date(k+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short'});
    return `<div style="text-align:center;flex:1">
      <div class="streak-cell ${cls}${isToday?' today':''}" style="width:30px;height:30px;margin:0 auto;border-radius:8px;display:grid;place-items:center;font-size:13px;background:${bg};border:1px solid ${bd};${isToday?'box-shadow:0 0 0 2px #e33b4b55':''}">${icon}</div>
      <div class="muted" style="font-size:9px;margin-top:4px;${isToday?'color:var(--text);font-weight:700':''}">${lab}</div>
    </div>`;
  }).join('');
  return `<div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0">
      <h3>🔥 Weekly streak</h3>
      <small>${streakLabel()} • Sun→Sat • freeze left: ${freezesLeft}/1</small>
    </div>
    <div class="actions" style="justify-content:space-between">${cells}</div>
    <p class="muted" style="font-size:10px;line-height:1.6;margin:10px 0 0">🔥 done · ❄️ freeze (1/week auto if miss) · · pending/miss. Long streak freeze pe break nahi hota. <button type="button" class="btn ghost" style="padding:3px 8px;font-size:10px;margin-left:6px" onclick="manualFreezeDay()">Freeze today ❄️</button></p>
  </div>`;
}
function revisionQueueHTML(embedded){
  let due=[];
  try{due=typeof dueRevisionsList==='function'?dueRevisionsList().slice(0,6):[]}catch(_){due=[]}
  if(!due.length){
    // fallback: analysis ticks incomplete high pyq or weak chapters
    const weak=[];
    for(const s of ['Physics','Chemistry','Biology']){
      (db.chapters[s]||[]).filter(c=>c.strength==='Weak'||c.strength==='weak').slice(0,2).forEach(c=>weak.push({subject:s,chapter:c.name,reason:'Marked weak'}));
    }
    if(!weak.length)return '';
    due=weak;
  }
  return `<div class="card" style="margin-bottom:${embedded?0:14}px${embedded?';height:100%':''}">
    <div class="section-head" style="margin-top:0"><h3>📚 Revision queue</h3><small>SPACED + WEAK</small></div>
    ${due.map(r=>`<div class="list-item"><div><b>${esc(r.chapter||r.name||'')}</b><div class="muted">${esc(r.subject||'')} ${r.reason?('• '+esc(r.reason)):''}</div></div><button type="button" class="btn secondary" style="padding:4px 8px;font-size:10px" onclick="navigate('revision')">Open</button></div>`).join('')}
  </div>`;
}

const WHY_FIX={
  'Silly mistake':'Option elimination + last 10 sec double-check',
  'Concept gap':'Lecture/NCERT dobara + us topic ke 10 PYQs',
  'Lack of revision':'Revision Log me +3/+7/+21 schedule karo',
  'Not reading properly':'Question 2 baar padho, NOT/EXCEPT/incorrect underline karo',
  'Misread question':'Question 2 baar padho, keywords underline karo',
  'Calculation':'Rough work neat rakho + unit check',
  'Formula recall':'Formula flashcards roz 5 min',
  'Memory / NCERT':'NCERT line-by-line + active recall',
  'Time management':'Timed drills + skip rule',
  'Other':'Note padho, pattern dhundo',
  'Untagged':'Quiz me galat ke baad reason chip tap karo'
};
const WEAKISH_TYPES=['Concept gap','Lack of revision','Memory / NCERT','Formula recall'];
/** Open (unfixed) mistakes grouped by chapter, with the most common reason per chapter. */
function mistakeInsights(){
  const by={};
  for(const m of db.mistakes){
    if(m.closed)continue;
    const key=(m.subject||'')+'||'+(m.chapter||'General');
    const o=by[key]=by[key]||{sub:m.subject,chapter:m.chapter||'General',total:0,types:{}};
    const ty=m.type||'Untagged';
    o.total++;o.types[ty]=(o.types[ty]||0)+1;
  }
  return Object.values(by).map(o=>{
    const top=Object.entries(o.types).sort((a,b)=>b[1]-a[1])[0];
    return {...o,topType:top[0],topCount:top[1]};
  }).sort((a,b)=>b.total-a.total);
}
function mistakeInsightsHTML(){
  const open=db.mistakes.filter(m=>!m.closed);
  if(!open.length)return `<div class="card" style="margin-top:14px"><h3>Why you go wrong</h3><div class="empty">Open mistakes aate hi yaha reason-wise pattern dikhega.</div></div>`;
  const cnt={};open.forEach(m=>{const t=m.type||'Untagged';cnt[t]=(cnt[t]||0)+1});
  const rows=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);
  const tagged=rows.filter(([k])=>k!=='Untagged');
  const top=tagged[0];
  const fixLine=top?`<p class="muted" style="font-size:11px;margin-top:12px;line-height:1.6">Sabse zyada: <b>${esc(top[0])}</b> (${top[1]}/${open.length}) → ${esc(WHY_FIX[top[0]]||'')}</p>`:`<p class="muted" style="font-size:11px;margin-top:12px">Abhi sab mistakes Untagged hain — quiz me galat ke baad reason chip tap karo.</p>`;
  const hot=mistakeInsights().filter(o=>o.total>=2).slice(0,6);
  return `<div class="grid2" style="margin-top:14px">
    <div class="card"><h3>Why you go wrong (open mistakes)</h3>${hbars(rows.map(([k,v])=>({label:k,value:v})))}${fixLine}</div>
    <div class="card"><h3>Chapter hotspots</h3>${hot.length?hot.map(o=>`<div class="list-item" style="align-items:flex-start"><div><b>${esc(o.chapter)}</b> <span class="tag blue">${esc(o.sub||'General')}</span><div class="muted" style="margin-top:3px">${o.total} open • mostly ${esc(o.topType)} (${o.topCount}) → ${esc(WHY_FIX[o.topType]||'')}</div></div></div>`).join(''):'<div class="empty">Jis chapter me 2+ open mistakes honge wo yaha aayega.</div>'}<p class="muted" style="font-size:10px;margin-top:10px;line-height:1.6">Concept gap / Revision / Memory / Formula wali 3+ mistakes wala chapter Weak backlog me bhi auto aa jata hai.</p></div>
  </div>`;
}

function analytics(){
  title('Analytics');
  const k7=dayKeys(7),lab=k7.map(dayLabel),focus7=k7.map(k=>db.sessions.filter(x=>x.date===k).reduce((a,x)=>a+x.minutes,0)),closed7=k7.map(k=>db.tasks.filter(t=>t.done&&(t.doneAt||t.date)===k).length);
  const totMin=db.sessions.reduce((a,x)=>a+x.minutes,0),totQ=db.sessions.reduce((a,x)=>a+(x.questions||0),0),closedAll=db.tasks.filter(t=>t.done).length,best=db.tests.length?Math.max(...db.tests.map(t=>t.score)):0;
  const last=db.tests.slice(-10),subs=['Physics','Chemistry','Biology'],subMax={Physics:180,Chemistry:180,Biology:360};
  const subAvg=subs.map(s=>{const arr=db.tests.filter(t=>t[s.toLowerCase()]>0);return{label:s,value:arr.length?Math.round(arr.reduce((a,t)=>a+t[s.toLowerCase()]/subMax[s]*100,0)/arr.length):0}});
  const mSub=subs.map(s=>({label:s,value:db.mistakes.filter(m=>m.subject===s).length}));
  const types=[...new Set(db.mistakes.map(m=>m.type))].map(t=>({label:t,value:db.mistakes.filter(m=>m.type===t).length})).sort((a,b)=>b.value-a.value);
  const fSub=['Physics','Chemistry','Biology'].map(s=>({label:s,value:db.sessions.filter(x=>x.subject===s).reduce((a,x)=>a+x.minutes,0)}));
  const sk=streak();
  return `<div class="stats">${stat('TOTAL FOCUS',`${Math.floor(totMin/60)}h ${totMin%60}m`,`${totQ} total MCQs logged`)}${stat('MISSIONS CLOSED',closedAll,'All time')}${stat('STREAK',`${sk} day${sk===1?'':'s'} 🔥`,'6h focus or 60% missions')}${stat('BEST SCORE',best,'Out of 720')}</div>
  <div class="grid2"><div class="card"><h3>Focus hours — last 7 days</h3>${barChartHours(lab,focus7)}<p class="muted" style="font-size:10px;margin-top:8px">deeper shade = more hours (5h · 10h marks)</p></div><div class="card"><h3>Missions closed — last 7 days</h3>${barChart(lab,closed7,'bar-m')}</div></div>
  ${(()=>{
    const now=igNow();
    const y=now.getFullYear(), m=now.getMonth();
    const todayD=now.getDate();
    const labels=[], vals=[];
    // Only 1 → today (future days hide — clean chart)
    for(let d=1;d<=todayD;d++){
      const key=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
      labels.push(String(d));
      vals.push(db.sessions.filter(x=>x.date===key).reduce((a,x)=>a+x.minutes,0));
    }
    const monthName=now.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
    const tot=vals.reduce((a,b)=>a+b,0);
    const totH=(tot/60).toFixed(1);
    const active=vals.filter(v=>v>0).length;
    const avg=active?(tot/active/60).toFixed(1):'0';
    return `<div class="card" style="margin-top:14px">
      <div class="section-head" style="margin-top:0"><h3>📅 Month · ${monthName}</h3><small>${totH}h total · ${active} active days · avg ${avg}h/active</small></div>
      ${barChartHours(labels, vals, {labelEvery: todayD>12?2:1, wide:true})}
      <p class="muted" style="font-size:10px;margin-top:8px">1 → aaj tak · deeper shade = more hours (5h · 10h marks)</p>
    </div>`;
  })()}
  <div class="grid2" style="margin-top:14px"><div class="card"><h3>Mock test score trend</h3>${last.length?lineChart(last.map((t,i)=>'T'+(db.tests.length-last.length+i+1)),last.map(t=>t.score),720):'<div class="empty">Record a mock test to see your trend.</div>'}</div><div class="card"><h3>Subject-wise mock average (%)</h3>${db.tests.length?hbars(subAvg,'%'):'<div class="empty">Add subject scores in a mock test to see this.</div>'}<h3 style="margin-top:22px">Focus time by subject (min)</h3>${totMin?hbars(fSub):'<div class="empty">Log focus sessions to see this.</div>'}</div></div>
  <div class="grid2" style="margin-top:14px"><div class="card"><h3>Mistakes by subject</h3>${db.mistakes.length?hbars(mSub):'<div class="empty">No mistakes recorded yet.</div>'}</div><div class="card"><h3>Mistakes by type</h3>${types.length?hbars(types):'<div class="empty">No mistakes recorded yet.</div>'}<p class="muted" style="font-size:10px;margin-top:14px">Open: ${db.mistakes.filter(m=>!m.closed).length} • Fixed: ${db.mistakes.filter(m=>m.closed).length}</p></div></div>
  ${mistakeInsightsHTML()}
  <div class="grid2" style="margin-top:14px"><div class="card"><h3>Chapters done (%)</h3>${hbars(TRACK_ORDER.map(k=>({label:TRACK[k].label,value:covg(k,'done')})),'%')}</div><div class="card"><h3>Revision 1 completed (%)</h3>${hbars(TRACK_ORDER.map(k=>({label:TRACK[k].label,value:covg(k,'r1')})),'%')}</div></div>`;
}

const NEET_SYLLABUS={
  Physics:PYQ_NAMES.Physics,
  Chemistry:PYQ_NAMES.Chemistry,
  Biology:['The Living World','Biological Classification','Plant Kingdom','Animal Kingdom','Morphology of Flowering Plants','Anatomy of Flowering Plants','Floral Families (Malvaceae, Cruciferae, Leguminosae, Compositae, Gramineae)','Animal Tissues','Frog (Morphology and Anatomy)','Cell: The Unit of Life','Biomolecules and Enzymes','Cell Cycle and Cell Division','Photosynthesis in Higher Plants','Respiration in Plants','Plant Growth and Development','Breathing and Exchange of Gases','Body Fluids and Circulation','Excretory Products and Their Elimination','Locomotion and Movement','Neural Control and Coordination','Chemical Coordination and Integration','Sexual Reproduction in Flowering Plants','Human Reproduction','Reproductive Health','Principles of Inheritance and Variation','Molecular Basis of Inheritance','Evolution','Human Health and Disease','Microbes in Human Welfare','Biotechnology: Principles and Processes','Biotechnology and Its Applications','Organisms and Populations','Ecosystem','Biodiversity and Conservation']
};
function loadSyllabus(silent){let added=0;for(const sub of Object.keys(NEET_SYLLABUS)){const have=new Set((db.chapters[sub]||[]).map(c=>c.name.trim().toLowerCase()));db.chapters[sub]=db.chapters[sub]||[];for(const [i,name] of NEET_SYLLABUS[sub].entries())if(!have.has(name.toLowerCase())){db.chapters[sub].push({id:crypto.randomUUID(),name,done:false,strength:'Medium',weakTopics:'',...(sub==='Chemistry'?{branch:i<10?'Physical':i<16?'Inorganic':'Organic'}:{})});added++}}db.syllabusLoaded=true;save();if(!silent){render();toast(added?`${added} chapters added.`:'All syllabus chapters already added.')}return added}
window.loadSyllabus=loadSyllabus;

const TRACK_ORDER=['Physics','Physical','Inorganic','Organic','Biology'];
const CHEM_COLS=[['module','Module'],['dpp','DPP'],['pyqj','JEE Mains PYQ'],['pyqn','NEET PYQ'],['air','AIR Assignment']];
const TRACK={
  Physics:{label:'Physics',sub:'Physics',cols:[['module','Module'],['dpp','DPP'],['pyqj','PYQ JEE'],['pyqn','PYQ NEET']],rev:4},
  Physical:{label:'Physical Chem',sub:'Chemistry',branch:'Physical',cols:CHEM_COLS,rev:4},
  Inorganic:{label:'Inorganic Chem',sub:'Chemistry',branch:'Inorganic',cols:CHEM_COLS,rev:4},
  Organic:{label:'Organic Chem',sub:'Chemistry',branch:'Organic',cols:CHEM_COLS,rev:4},
  Biology:{label:'Biology',sub:'Biology',cols:[['punch','NCERT Punch 👊'],['module','Module'],['ncert','NCERT Line-by-Line']],rev:5}
};

function keepScroll(fn){const w=document.querySelector('.track-wrap'),x=w?w.scrollLeft:0,y=window.scrollY;fn();const n=document.querySelector('.track-wrap');if(n)n.scrollLeft=x;window.scrollTo(0,y)}
window.setTrackTab=k=>{trackTab=k;hqFocusChapterId=null;render()};
window.toggleCell=(id,key)=>{const cfg=effectiveTrackCfg(trackTab),c=(db.chapters[cfg.sub]||[]).find(x=>x.id===id);if(!c)return;if(key==='done')c.done=!c.done;else{c.t=c.t||{};if(c.t[key])delete c.t[key];else c.t[key]=today()}save();keepScroll(render)};
window.addTrackChapter=e=>{e.preventDefault();const cfg=effectiveTrackCfg(trackTab),name=e.target.chapter.value.trim();if(!name)return;const ch={id:crypto.randomUUID(),name,done:false,strength:'Medium',weakTopics:''};if(cfg.branch)ch.branch=cfg.branch;db.chapters[cfg.sub].push(ch);save();keepScroll(render);toast('Chapter added.')};
function allRevs(){const out=db.revisions.map(r=>({id:r.id,date:r.date,chapter:r.chapter,subject:r.subject,kind:r.kind,r3:r.r3,r7:r.r7,r21:r.r21}));for(const sub of Object.keys(db.chapters))for(const c of db.chapters[sub])for(const [k,d] of Object.entries(c.t||{}))if(/^r\d$/.test(k))out.push({date:d,chapter:c.name,subject:sub,kind:'Revision '+k.slice(1)});return out.sort((a,b)=>b.date.localeCompare(a.date))}
function covg(k,key){const l=tabChapters(TRACK[k]);return l.length?Math.round(l.filter(c=>key==='done'?c.done:(c.t||{})[key]).length/l.length*100):0}

/* Past ~10 years chapter/topic weightage (Ankur Sir style analysis + Biology research). Counts = PYQ frequency. */
const NEET_ANALYSIS={
  Physics:[
    {ch:'Current Electricity',n:46,topics:[['Combination of resistances',9],['Resistance and resistivity',7],['Electric power and heating effect',6],['Potentiometer',5],['Current, density and drift velocity',4],["Kirchhoff's laws",3],['Colour coding of resistance',3],['Wheatstone bridge',3],['Cell, battery and combinations',3],['Galvanometer, voltmeter, ammeter',2],['Meter bridge',1]]},
    {ch:'Semiconductor',n:42,topics:[['Semiconductor and PN junction diode',20],['Digital circuits',15],['Transistors',8]]},
    {ch:'Heat and Thermodynamics',n:40,topics:[['KTG and gas laws',14],['Thermodynamic processes',11],['Heat engine, Second law, Carnot',4],['Heat transfer',3],['Zeroth and First law',3],['Degree of freedom / equipartition',3],['Specific heat, calorimetry',2]]},
    {ch:'Matter, Fluids and Solids',n:39,topics:[['Mechanical properties of solids',10],["Fluid flow, Bernoulli, viscosity",8],['Surface tension, excess pressure, capillarity',8],['Stress-strain, thermal stress',5],["Pressure, density, Pascal, Archimedes",4],["Newton's law of cooling",4]]},
    {ch:'Atoms and Nuclei',n:38,topics:[["Bohr's model and hydrogen spectrum",17],['Nucleus and radioactivity',13],['Nuclear fission, fusion, binding energy',4],['Alpha scattering and Rutherford model',4]]},
    {ch:'Geometrical Optics',n:37,topics:[['Refraction, TIR and Prism',16],['Lenses',11],['Optical instruments',6],['Reflection of light',4]]},
    {ch:'Alternating Current',n:34,topics:[['AC circuits and power',25],['Growth and decay of current',4],['AC generator and transformer',4],['Quality factor',1]]},
    {ch:'Electrostatics',n:32,topics:[['Electric potential energy and potential',11],['Electric dipole',8],["Charges and Coulomb's law",5],['Electric flux and Gauss law',4],['Electric field and intensity',4]]},
    {ch:'Rotational Motion',n:31,topics:[['Moment of inertia',12],['Combined translational and rotational',7],['Torque',7],['Angular momentum',5]]},
    {ch:'Units and Dimensions',n:29,topics:[['Dimensions of physical quantities',13],['Errors in measurements',6],['Screw gauge',4],['Significant figures',3],['Vernier calipers',2],['Units of physical quantities',1]]},
    {ch:'Moving Charges and Magnetism',n:29,topics:[["Biot-Savart's law and magnetic field",9],["Ampere's circuital law",7],['Force and torque on conductor',6],['Motion of charged particle in B-field',5],['Magnetic moment',1],['Moving coil galvanometer',1]]},
    {ch:'Dual Nature of Radiation and Matter',n:28,topics:[['Photoelectric effect',12],['Matter waves',12],['Particle nature of light / photon',4]]},
    {ch:'Wave Optics',n:24,topics:[['Huygens principle and interference',13],['Polarisation',7],['Diffraction and Doppler of light',2],['Optical instruments',2]]},
    {ch:'Oscillations',n:21,topics:[['Mathematical representation of SHM',5],['Spring-mass system',5],['Simple pendulum',4],['Energy in SHM',3],['SHM basics',3],['Damped and forced oscillations',1]]},
    {ch:'Capacitor',n:20,topics:[['Capacitance and combinations',12],['Energy stored in capacitor',5],['Dielectrics',3]]},
    {ch:'Magnetism and Matter',n:20,topics:[['Bar magnet and earth magnetism',10],['Magnetic materials and hysteresis',6],['Magnetic properties of materials',4]]},
    {ch:'Work, Energy and Power',n:19,topics:[['Work-energy theorem',8],['Conservation of energy',6],['Power and collisions energy',5]]},
    {ch:'Laws of Motion',n:18,topics:[["Newton's laws and applications",10],['Friction',5],['Circular motion dynamics',3]]},
    {ch:'COM and Collision',n:17,topics:[['Centre of mass',8],['Collisions (elastic/inelastic)',7],['Impulse and momentum',2]]},
    {ch:'Motion in a Plane',n:16,topics:[['Projectile motion',10],['Relative velocity in 2D',4],['Uniform circular motion',2]]},
    {ch:'Waves',n:16,topics:[['Progressive waves and superposition',8],['Beats and Doppler',5],['Standing waves',3]]},
    {ch:'Motion in a Straight Line',n:15,topics:[['Kinematic equations',8],['Graphs of motion',5],['Relative velocity 1D',2]]},
    {ch:'EMW',n:15,topics:[['EM spectrum and properties',10],['Displacement current',5]]},
    {ch:'EMI',n:12,topics:[['Faraday and Lenz law',7],['Self and mutual inductance',5]]}
  ],
  Chemistry:[
    {ch:'Chemical Bonding',n:47,topics:[['Hybridization and VSEPR',20],['Molecular orbital theory',8],['Dipole moment',5],['Hydrogen bonding',3],['Bond parameters',3],['Covalent and coordinate bond',2],['Van der Waals forces',2],['Lewis theory',1],['Resonance',1],['Ionic bond',1]]},
    {ch:'GOC',n:44,topics:[['Isomerism',11],['IUPAC nomenclature',7],['Stability of intermediates',7],['Purification of organic compounds',7],['Electron displacement effects',3],['Acid and base strength',3],['Qualitative analysis of organics',3],['Aromaticity',2],['Attacking reagents',1]]},
    {ch:'Periodic Table',n:44,topics:[['Periodic trends (IE, EN, size)',20],['s,p,d,f block classification',12],['Electronic configuration patterns',8],['Anomalous behaviour',4]]},
    {ch:'P-Block Elements',n:41,topics:[['Group 15–18 compounds and trends',18],['Important reactions of p-block',12],['Oxides, hydrides, halides',8],['Interhalogen compounds',3]]},
    {ch:'Aldehyde Ketones and Carboxylic acid',n:38,topics:[['Reactions of aldehydes and ketones',17],['Preparation, properties of carboxylic acids',11],['Preparation methods for carbonyls',5],['Tests for aldehydes and ketones',2],['Aldehyde preparation methods',2],['Reactions involving aldehydes',1]]},
    {ch:'Coordination Compounds',n:34,topics:[['Nomenclature and isomerism',12],['Werner theory and ligands',8],['CFT and colour/magnetic properties',8],['Stability and applications',6]]},
    {ch:'Chemical Kinetics',n:29,topics:[['Arrhenius equation',8],['Integrated rate law equations',7],['Rate laws and rate constant',6],['Rate of reaction',5],['Methods to determine order',2],['Nuclear chemistry',1]]},
    {ch:'Electrochemistry',n:28,topics:[['Electrochemical series, cell, EMF',16],['Conductance and electrolysis',11],['Batteries, fuel cells, corrosion',1]]},
    {ch:'Hydrocarbons',n:28,topics:[['Reactions of alkenes',9],['Aromatic hydrocarbons',7],['Reactions of alkanes',3],['Reactions of alkynes',3],['Properties/prep of alkanes',2],['Properties/prep of alkenes',2],['Properties/prep of alkynes',2]]},
    {ch:'D and F Block Elements',n:28,topics:[['Transition metals properties',14],['Lanthanoids and actinoids',8],['KMnO4 / K2Cr2O7',6]]},
    {ch:'Thermodynamics',n:26,topics:[['Enthalpies and Hess law',6],['Fundamentals of thermodynamics',6],['First law of thermodynamics',6],['Entropy, free energy, spontaneity',6],['Second law of thermodynamics',2]]},
    {ch:'Structure of Atom',n:23,topics:[['Quantum numbers and orbitals',10],['Hydrogen spectrum',3],["Bohr's model",3],['Electronic configuration and nodes',2],['Quantum mechanical model',1],['Photoelectric effect',1],['De-Broglie hypothesis',1],['Heisenberg uncertainty',1],['Thomson and Rutherford models',1]]},
    {ch:'Mole Concept',n:22,topics:[['Mole concept basics',11],['Quantitative measures in equations',5],['Concentration terms',3],['Laws of chemical combination',2],['Significant figures',1]]},
    {ch:'Amines',n:22,topics:[['Diazonium salts and N-compounds',9],['Aromatic amines',8],['Aliphatic amines',5]]},
    {ch:'Alcohol Phenols and Ethers',n:21,topics:[['Alcohols — prep, properties, uses',8],['Phenols — prep, properties, uses',7],['Ethers — prep, properties, uses',6]]},
    {ch:'Ionic Equilibrium',n:19,topics:[['Solubility product and common ion',7],['pH, buffer and indicators',7],["Ostwald dilution and acid-base concepts",5]]},
    {ch:'Solutions',n:19,topics:[["Relative lowering of VP and Raoult's law",6],['Elevation in boiling point',4],['Osmotic pressure',3],['Depression in freezing point',3],["Henry's law",2],["Abnormal colligative / van't Hoff",1]]},
    {ch:'Haloalkanes and Haloarenes',n:19,topics:[['Haloalkanes',12],['Haloarenes',5],['Polyhalogen compounds',2]]},
    {ch:'Biomolecules',n:19,topics:[['Carbohydrates',8],['Proteins and enzymes',7],['Vitamins and nucleic acids',4]]},
    {ch:'Chemical Equilibrium',n:14,topics:[['Law of mass action and Kc/Kp',11],["Le Chatelier's principle",3]]},
    {ch:'Redox Reactions',n:11,topics:[['Oxidation number',4],['Types of redox reactions',3],['Balancing redox',2],['Oxidation and reduction',2]]}
  ],
  Biology:[
    {ch:'Molecular Basis of Inheritance',n:60,topics:[['DNA structure and replication',18],['Transcription and genetic code',14],['Translation and gene expression',12],['Human genome and DNA fingerprinting',8],['Operon and regulation',8]]},
    {ch:'Morphology of Flowering Plants',n:49,topics:[['Root, stem, leaf morphology',16],['Inflorescence and flower',14],['Fruit and seed',10],['Families (Fabaceae, Solanaceae, Liliaceae)',9]]},
    {ch:'Cell: The Unit of Life',n:44,topics:[['Cell organelles structure/function',18],['Plasma membrane and cell wall',10],['Prokaryotic vs eukaryotic',8],['Nucleus and chromosomes',8]]},
    {ch:'Sexual Reproduction in Flowering Plants',n:38,topics:[['Microsporogenesis and male gametophyte',12],['Megasporogenesis and female gametophyte',10],['Pollination and fertilization',10],['Endosperm and seed development',6]]},
    {ch:'Principles of Inheritance and Variation',n:37,topics:[['Mendelian laws and crosses',14],['Linkage, recombination, maps',8],['Sex determination and disorders',8],['Pedigree analysis',7]]},
    {ch:'Biotechnology: Principles and Processes',n:36,topics:[['Tools (enzymes, vectors, hosts)',14],['Recombinant DNA technology steps',12],['PCR, gel electrophoresis, bioreactors',10]]},
    {ch:'Plant Kingdom',n:35,topics:[['Algae and bryophytes',12],['Pteridophytes and gymnosperms',10],['Angiosperm life cycles',8],['Plant classification systems',5]]},
    {ch:'Animal Kingdom',n:35,topics:[['Non-chordates (Porifera to Echinodermata)',18],['Chordates overview',10],['Basis of classification',7]]},
    {ch:'Structural Organisation in Animals',n:35,topics:[['Animal tissues',16],['Cockroach / frog morphology',12],['Earthworm anatomy',7]]},
    {ch:'Biomolecules',n:33,topics:[['Proteins and amino acids',10],['Carbohydrates and lipids',8],['Enzymes and kinetics',8],['Nucleic acids and metabolites',7]]},
    {ch:'Biotechnology and Its Applications',n:31,topics:[['Bt crops and transgenic plants',10],['Gene therapy and molecular diagnosis',10],['Ethical issues and biopiracy',6],['Insulin, vaccines, transgenic animals',5]]},
    {ch:'Human Reproduction',n:31,topics:[['Male and female reproductive systems',12],['Gametogenesis',8],['Menstrual cycle and fertilization',7],['Pregnancy and parturition',4]]},
    {ch:'Human Health and Disease',n:30,topics:[['Infectious diseases and pathogens',12],['Immunity and vaccines',10],['Cancer, AIDS, drugs',8]]},
    {ch:'Cell Cycle and Cell Division',n:28,topics:[['Mitosis',10],['Meiosis',10],['Cell cycle regulation',8]]},
    {ch:'Chemical Coordination and Integration',n:28,topics:[['Endocrine glands and hormones',16],['Mechanism of hormone action',8],['Disorders of endocrine system',4]]},
    {ch:'Photosynthesis in Higher Plants',n:26,topics:[['Light reaction and pigments',10],['Calvin cycle and C4 pathway',10],['Factors affecting photosynthesis',6]]},
    {ch:'Human Physiology — Neural Control',n:24,topics:[['Neuron and synapse',10],['CNS and PNS',8],['Reflex and sense organs',6]]},
    {ch:'Ecology — Organisms and Populations',n:24,topics:[['Population attributes and growth',12],['Adaptations',6],['Interactions',6]]},
    {ch:'Ecosystem',n:22,topics:[['Energy flow and trophic levels',10],['Ecological pyramids and productivity',7],['Nutrient cycles',5]]},
    {ch:'Breathing and Exchange of Gases',n:20,topics:[['Respiratory organs and mechanism',10],['Gas transport and exchange',7],['Disorders of respiration',3]]},
    {ch:'Body Fluids and Circulation',n:20,topics:[['Blood composition and groups',8],['Heart structure and cardiac cycle',8],['ECG and disorders',4]]},
    {ch:'Excretory Products and Their Elimination',n:18,topics:[['Kidney and nephron',10],['Urine formation and regulation',6],['Disorders of excretory system',2]]},
    {ch:'Locomotion and Movement',n:16,topics:[['Skeletal muscle and contraction',10],['Joints and disorders',6]]},
    {ch:'Reproductive Health',n:16,topics:[['Contraception and STIs',8],['Infertility and ARTs',5],['Population control',3]]},
    {ch:'Evolution',n:16,topics:[['Theories and evidences of evolution',8],['Hardy-Weinberg and speciation',5],['Human evolution',3]]},
    {ch:'Microbes in Human Welfare',n:14,topics:[['Microbes in industry and sewage',8],['Biofertilizers and biocontrol',6]]},
    {ch:'Biodiversity and Conservation',n:14,topics:[['Biodiversity patterns and loss',8],['Conservation strategies',6]]},
    {ch:'Respiration in Plants',n:14,topics:[['Glycolysis and Krebs cycle',8],['Electron transport and fermentation',6]]},
    {ch:'Plant Growth and Development',n:12,topics:[['Plant hormones',8],['Photoperiodism and vernalisation',4]]}
  ]
};

window.setAnalysisTab=t=>{analysisTab=t;render()};
function analysisDoneKey(sub,ch,topic){return [sub,ch,topic].map(x=>String(x||'').trim().toLowerCase()).join('||')}
window.toggleAnalysisDone=(sub,ch,topic)=>{
  db.analysisDone=db.analysisDone||{};
  const k=analysisDoneKey(sub,ch,topic);
  if(db.analysisDone[k])delete db.analysisDone[k];
  else db.analysisDone[k]=today();
  save();render();
};
window.markChapterAnalysisDone=(sub,ch,force)=>{
  db.analysisDone=db.analysisDone||{};
  const block=(NEET_ANALYSIS[sub]||[]).find(x=>x.ch===ch);
  if(!block)return;
  const allDone=block.topics.every(([t])=>db.analysisDone[analysisDoneKey(sub,ch,t)]);
  const next=typeof force==='boolean'?force:!allDone;
  block.topics.forEach(([t])=>{
    const k=analysisDoneKey(sub,ch,t);
    if(next)db.analysisDone[k]=db.analysisDone[k]||today();
    else delete db.analysisDone[k];
  });
  save();render();
  toast(next?`${ch}: all topics ticked.`:`${ch}: ticks cleared.`);
};
function seedAnalysisTopicsCore(){
  db.topics=db.topics||{};
  let added=0;
  for(const sub of ['Physics','Chemistry','Biology']){
    for(const block of (NEET_ANALYSIS[sub]||[])){
      const key=topicKey(sub,block.ch);
      const list=db.topics[key]=db.topics[key]||[];
      const have=new Set(list.map(t=>t.toLowerCase()));
      for(const [t] of block.topics){
        if(!have.has(t.toLowerCase())){list.push(t);have.add(t.toLowerCase());added++}
      }
    }
  }
  if(added)save();
  return added;
}
window.seedAnalysisTopicsToPractice=()=>{
  const n=seedAnalysisTopicsCore();
  toast(n?`${n} high-yield topics Practice me add ho gaye.`:'Saare analysis topics pehle se Practice me hain.');
  if(current==='practice')render();
};

function xpView(){
  title('XP & Command Ranks');
  const xp = db.xp || 0;
  const rank = getXpRank(xp);
  const next = nextXpRank(xp);
  const progressToNext = next ? Math.min(100, Math.round(((xp - rank.min) / (next.min - rank.min)) * 100)) : 100;
  const history = (db.xpHistory || []).slice(0, 15);
  const rankIdx = XP_RANKS.findIndex(r => r.title === rank.title);
  return `<div class="stats">
    ${stat('TOTAL XP 🌼', xp, rank.tag)}
    ${stat('COMMAND RANK', `${rank.emoji} ${rank.title}`, next ? `${next.min - xp} XP to ${next.title}` : 'Max rank unlocked')}
    ${stat('NEXT MILESTONE', next ? next.min : '—', next ? `${next.emoji} ${next.title}` : 'You are at the top')}
    ${stat('STREAK', streakLabel(), 'Daily streak bonus +10 XP')}
  </div>
  <div class="card xp-path-card" style="margin-bottom:14px">
    <div class="section-head" style="margin:0 0 10px"><h2>Progress path</h2><small>${rank.emoji} ${rank.title} → ${next ? next.emoji+' '+next.title : 'MAX'}</small></div>
    <div class="xp-path">
      ${XP_RANKS.map((r,i)=>{
        const unlocked = xp >= r.min;
        const isCurrent = rank.title === r.title;
        return `<div class="xp-node ${unlocked?'on':''} ${isCurrent?'current':''}" title="${r.title}">
          <div class="xp-cube">${r.emoji}</div>
          <b>${esc(r.title)}</b>
          <small>${r.min}</small>
        </div>${i<XP_RANKS.length-1?`<div class="xp-line ${xp>=XP_RANKS[i+1].min?'on':''}"></div>`:''}`;
      }).join('')}
    </div>
    <div class="progress-row" style="margin-top:14px">
      <div class="progress-meta"><span>${xp} XP 🌼</span><span>${next ? next.min + ' XP' : 'Max'}</span></div>
      <div class="bar xp-glow-bar"><span style="width:${progressToNext}%"></span></div>
    </div>
  </div>
  <div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin:0 0 10px"><h2>All Command Ranks</h2><small>CUBE GRID</small></div>
    <div class="xp-cube-grid">
    ${XP_RANKS.map(r => {
      const unlocked = xp >= r.min;
      const isCurrent = rank.title === r.title;
      return `<div class="xp-cube-card ${unlocked?'on':''} ${isCurrent?'current':''}">
        <div class="xp-cube big">${r.emoji}</div>
        <b>${esc(r.title)}</b>
        <span class="tag ${isCurrent?'gold':unlocked?'green':''}">${esc(r.tag)}</span>
        <small>${r.min} XP${isCurrent?' • YOU':unlocked?'':' • locked'}</small>
      </div>`;
    }).join('')}
    </div>
  </div>
  <div class="card">
    <div class="section-head" style="margin:0 0 10px"><h2>Recent XP</h2><small>LAST 15</small></div>
    ${history.length ? history.map(h => {
      const sign = h.amount > 0 ? '+' : '';
      const namePart = h.name ? ` · ${esc(h.name)}` : '';
      return `<div class="list-item"><span>${sign}${h.amount} · ${esc(h.reason||'XP')}${namePart}</span><span class="muted">${esc(h.date)}</span></div>`;
    }).join('') : '<div class="empty">Complete missions, focus sessions or quizzes to earn XP.</div>'}
  </div>
  <div class="card" style="margin-top:14px">
    <h3>How XP works</h3>
    <p class="muted" style="font-size:12px;line-height:1.7;margin:0">
      • Easy mission = 10 XP · Medium = 15 XP · Hard = 20 XP<br>
      • Focus timer finish = 5–35 XP (depends on duration)<br>
      • Quiz: Correct = +2 XP · Wrong = −1 XP<br>
      • Daily streak lock = +10 XP bonus<br>
      • Untick a completed mission → XP is removed<br>
      Ranks unlock automatically as your total XP grows. Keep stacking.
    </p>
  </div>`;
}

function analysisView(){ navigate('subjects'); toast('NEET Analysis ab Subject HQ me merge ho chuka hai 📊'); return subjects(); }

const LAB_KEYS=[['physics','Physics',45,180],['chemistry','Chemistry',45,180],['botany','Botany',45,180],['zoology','Zoology',45,180]];
function labList(){return (db.mockLabs||[]).slice().sort((a,b)=>a.date.localeCompare(b.date)||a.name.localeCompare(b.name))}
function labPart(a){return (a?.c||0)*4-(a?.w||0)}
function labTotals(m){
  let correct=0,wrong=0,score=0;
  for(const [k] of LAB_KEYS){correct+=m[k]?.c||0;wrong+=m[k]?.w||0;score+=labPart(m[k])}
  const attempted=correct+wrong, skipped=180-attempted;
  return {correct,wrong,attempted,skipped,score,accuracy:attempted?correct/attempted:0,burned:wrong,left:skipped*4};
}
function labMean(xs){return xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:0}
function labProject(scores){
  if(!scores.length)return 0;
  if(scores.length===1)return scores[0];
  const n=scores.length; let sx=0,sy=0,sxy=0,sx2=0;
  scores.forEach((y,i)=>{sx+=i;sy+=y;sxy+=i*y;sx2+=i*i});
  const den=n*sx2-sx*sx; if(!den)return scores[n-1];
  const slope=(n*sxy-sx*sy)/den, intercept=(sy-slope*sx)/n;
  return Math.round(Math.max(0,Math.min(720,intercept+slope*n)));
}
function labBand(score){
  if(score>=700)return ['Top band','Historically the first few hundred to low thousands. Not an AIR.'];
  if(score>=670)return ['High competitive','Often a serious government-seat conversation. Cutoffs move.'];
  if(score>=640)return ['Competitive','State merit and stronger private options usually open here.'];
  if(score>=600)return ['Mid competitive','Counselling range. Government seats get tight for general.'];
  if(score>=550)return ['Building','A 40–70 mark jump changes the map more than another full pass.'];
  if(score>=500)return ['Foundation','The paper is readable. Selection still needs a subject jump.'];
  return ['Early','Accuracy before volume. Negatives are eating the paper.'];
}
function labGapPlan(lt,weak,target){
  if(!lt)return 'Log a paper to unlock a week plan.';
  const gap=Math.max(0,target-lt.score);
  if(gap===0)return `Target ${target} already cleared on the latest paper. Hold accuracy; protect ${weak?weak[1]:'Biology'} from silly wrongs.`;
  const lines=[`Gap ${gap} marks to ${target}.`];
  if(weak)lines.push(`Priority subject: ${weak[1]} — raise % before adding new chapters.`);
  if(lt.burned>5)lines.push(`Cut about ${Math.min(lt.burned,Math.ceil(gap/5))} avoidable wrongs first (+5 each if they flip).`);
  if(lt.accuracy<0.75)lines.push(`Accuracy ${Math.round(lt.accuracy*100)}% — skip 50/50 guesses this week; use Skip drill in Practice.`);
  else if(lt.skipped>8)lines.push(`Accuracy is usable — selectively attempt ${Math.min(lt.skipped,Math.ceil(gap/4))} high-confidence blanks only.`);
  lines.push('This week: auto weak-chapter missions + one full mock analysis in Mock Lab.');
  return lines.join(' ');
}
function labWeak(m){
  return LAB_KEYS.slice().sort((a,b)=>labPart(m[a[0]])/a[3]-labPart(m[b[0]])/b[3])[0];
}
window.setMockTarget=v=>{db.settings.mockTarget=Math.max(0,Math.min(720,parseInt(v,10)||0));save()};
window.setMockLabFocus=id=>{mockLabFocusId=id;render()};
window.setMockLabFix=v=>{mockLabFix=parseInt(v,10)||0;render()};
window.deleteMockLab=id=>{db.mockLabs=(db.mockLabs||[]).filter(x=>x.id!==id);if(mockLabFocusId===id)mockLabFocusId=null;save();render();toast('Paper removed.')};

function mockLabView(){
  // Redirect old route to unified Test Center
  testCenterTab = 'history';
  return testCenterView();
}

function getAnalysisForTest(testId){
  db.testAnalyses = db.testAnalyses || [];
  let a = db.testAnalyses.find(x => x.testId === testId);
  if(!a){
    const papers = allMockPapers();
    const p = papers.find(x => x.id === testId) || {name:'Unknown', date:today()};
    a = {id: crypto.randomUUID(), testId, testName: p.name, date: p.date, items: []};
    db.testAnalyses.push(a);
    save();
  }
  return a;
}

window.setAnalysisFocusTest = id => {
  analysisFocusTestId = id || null;
  render();
};

window.addAnalysisItem = async (testId) => {
  const form = document.getElementById('analysisItemForm');
  if(!form) return;
  const qNum = (form.qNum.value || '').trim();
  const type = form.qType.value;
  const why = form.whyWrong.value;
  const whyOther = (form.whyOther.value || '').trim();
  const correctAns = (form.correctAns.value || '').trim();
  const explanation = (form.explanation.value || '').trim();
  if(!qNum && !form.qPhoto.files[0]){
    toast('Question number ya photo me se ek zaroor do.');
    return;
  }
  if(!correctAns){
    toast('Correct answer likhna zaroori hai.');
    return;
  }
  let fileMeta = {};
  if(form.qPhoto.files[0]){
    try{
      const saved = await storeFile(form.qPhoto.files[0]);
      fileMeta = {fileId: saved.id, fileName: saved.name, fileType: saved.type};
    }catch(e){
      toast('Photo save nahi hui, bina photo ke continue.');
    }
  }
  const a = getAnalysisForTest(testId);
  a.items.push({
    id: crypto.randomUUID(),
    qNum: qNum || null,
    type,
    why,
    whyOther: why === 'Other' ? whyOther : '',
    correctAns,
    explanation,
    ...fileMeta
  });
  // mark parent paper analysisDone
  const t = (db.tests||[]).find(x=>x.id===testId);
  if(t) t.analysisDone = true;
  const m = (db.mockLabs||[]).find(x=>x.id===testId);
  if(m) m.analysisDone = true;
  save();
  form.reset();
  render();
  toast('Missed question added to analysis.');
};

window.deleteAnalysisItem = (testId, itemId) => {
  const a = (db.testAnalyses||[]).find(x=>x.testId===testId);
  if(!a) return;
  a.items = a.items.filter(i => i.id !== itemId);
  save();
  render();
  toast('Item removed.');
};

function testAnalysisView(){
  title('Test Analysis');
  const papers = allMockPapers();
  db.testAnalyses = db.testAnalyses || [];

  // auto pick latest if none selected
  if(!analysisFocusTestId && papers.length){
    analysisFocusTestId = papers[0].id;
  }
  const focusId = analysisFocusTestId;
  const focusPaper = papers.find(p => p.id === focusId) || null;
  const analysis = focusId ? getAnalysisForTest(focusId) : null;

  const select = `<div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin:0 0 10px"><h2>Select test</h2><small>HAR TEST KA ALAG ANALYSIS</small></div>
    ${papers.length ? `<select onchange="setAnalysisFocusTest(this.value)" style="max-width:100%">
      ${papers.map(p => `<option value="${p.id}" ${p.id===focusId?'selected':''}>${esc(p.date)} · ${esc(p.name)} · ${p.score} marks (${p.source})</option>`).join('')}
    </select>` : '<div class="empty">Pehle Test Center me paper log karo.</div>'}
  </div>`;

  if(!focusPaper){
    return `<div class="stats">${stat('TESTS',0,'Log from Test Center')}${stat('ANALYSED',0,'—')}${stat('MISSED Qs',0,'—')}${stat('PENDING',0,'—')}</div>${select}
    <div class="card"><div class="empty">Koi paper nahi mila. Test Center → Log Paper se pehle ek mock save karo.</div></div>`;
  }

  const totalMissed = analysis.items.length;
  const byType = {Recall:0, Application:0, Analysis:0};
  const byWhy = {};
  analysis.items.forEach(i => {
    if(byType[i.type] !== undefined) byType[i.type]++;
    byWhy[i.why] = (byWhy[i.why]||0) + 1;
  });

  return `<div class="stats">
    ${stat('SELECTED', focusPaper.score, esc(focusPaper.name))}
    ${stat('MISSED LOGGED', totalMissed, 'In this analysis')}
    ${stat('RECALL', byType.Recall, 'Memory gaps')}
    ${stat('APPLICATION', byType.Application, 'Concept use')}
  </div>
  ${select}
  <div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin:0 0 8px"><h2>Add missed question</h2><small>PW STYLE ANALYSIS</small></div>
    <p class="muted" style="font-size:12px;line-height:1.6;margin:0 0 12px">Question number likho <b>ya</b> us question ki photo attach karo. Type + reason + correct answer zaroor bhara.</p>
    <form id="analysisItemForm" onsubmit="event.preventDefault();addAnalysisItem('${focusId}')">
      <div class="form-grid">
        <div class="field"><label>QUESTION # (OPTIONAL IF PHOTO)</label><input name="qNum" placeholder="e.g. 45 or Q-12"></div>
        <div class="field"><label>OR ATTACH QUESTION PHOTO</label><input type="file" name="qPhoto" accept="image/*"></div>
      </div>
      <div class="form-grid">
        <div class="field"><label>TYPE OF QUESTION</label>
          <select name="qType">
            <option value="Recall">Recall</option>
            <option value="Application">Application</option>
            <option value="Analysis">Analysis</option>
          </select>
        </div>
        <div class="field"><label>WHY WRONG?</label>
          <select name="whyWrong">
            <option value="Simple mistake">Simple mistake</option>
            <option value="Don't understand the question or concept">Don't understand the question or concept</option>
            <option value="I don't remember this being covered">I don't remember this being covered</option>
            <option value="Other">Other (explain)</option>
          </select>
        </div>
      </div>
      <div class="field"><label>OTHER REASON (IF SELECTED)</label><input name="whyOther" placeholder="Optional detail"></div>
      <div class="field"><label>CORRECT ANSWER</label><input name="correctAns" required placeholder="What is the right option / value?"></div>
      <div class="field"><label>WHY IS IT CORRECT? (EXPLANATION)</label><textarea name="explanation" placeholder="Short reason / concept / formula"></textarea></div>
      <button type="submit" class="btn">＋ Add to analysis</button>
    </form>
  </div>
  <div class="card">
    <div class="section-head" style="margin:0 0 10px"><h2>Missed questions — ${esc(focusPaper.name)}</h2><small>${totalMissed} ITEMS</small></div>
    ${totalMissed ? analysis.items.map((it,idx) => `
      <div class="list-item" style="flex-direction:column;align-items:stretch;gap:8px;padding:12px 0;border-bottom:1px solid var(--line)">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <div>
            <b>#${idx+1}</b>
            ${it.qNum ? `<span class="tag blue">Q ${esc(it.qNum)}</span>` : ''}
            <span class="tag gold">${esc(it.type)}</span>
            <span class="tag red">${esc(it.why)}</span>
          </div>
          <button type="button" class="icon-btn" onclick="deleteAnalysisItem('${focusId}','${it.id}')">×</button>
        </div>
        ${it.fileId ? `<button type="button" class="btn secondary" style="padding:6px 10px;align-self:flex-start" onclick="previewFile('${it.fileId}')">📷 Open question photo</button>` : ''}
        ${it.whyOther ? `<div class="muted" style="font-size:11px">Note: ${esc(it.whyOther)}</div>` : ''}
        <div style="font-size:12px"><b>Correct:</b> ${esc(it.correctAns)}</div>
        ${it.explanation ? `<div class="muted" style="font-size:11px;line-height:1.6">${esc(it.explanation)}</div>` : ''}
      </div>
    `).join('') : '<div class="empty">Abhi koi missed question nahi. Upar form se add karo.</div>'}
  </div>
  <div class="card" style="margin-top:14px">
    <h3>Pattern summary</h3>
    <div class="list-item"><span>Recall misses</span><b>${byType.Recall}</b></div>
    <div class="list-item"><span>Application misses</span><b>${byType.Application}</b></div>
    <div class="list-item"><span>Analysis misses</span><b>${byType.Analysis}</b></div>
    ${Object.keys(byWhy).length ? Object.entries(byWhy).map(([k,v])=>`<div class="list-item"><span>${esc(k)}</span><b>${v}</b></div>`).join('') : ''}
    <p class="muted" style="font-size:12px;line-height:1.6;margin-top:10px">Agar mostly <b>Simple mistake</b> hai to accuracy drill + calm attempt. Agar <b>Don't understand</b> zyada hai to concept revision priority. <b>Not covered</b> → syllabus gap fill karo.</p>
  </div>`;
}


function practiceLogKey(subject, source, chapter){
  return `${subject}||${source}||${(chapter||'').trim().toLowerCase()}`;
}
function practiceDoneMap(){
  const map = {};
  for(const p of (db.practiceLogs||[])){
    const k = practiceLogKey(p.subject, p.source, p.chapter);
    map[k] = (map[k]||0) + (p.questions||0);
  }
  return map;
}
function practiceTargetMap(){
  const map = {};
  for(const t of (db.practiceTargets||[])){
    const k = practiceLogKey(t.subject, t.source, t.chapter);
    map[k] = t;
  }
  return map;
}
function getPracticeTarget(subject, source, chapter){
  return (db.practiceTargets||[]).find(t =>
    t.subject===subject && t.source===source && (t.chapter||'').trim().toLowerCase()===(chapter||'').trim().toLowerCase()
  ) || null;
}
function syllabusChaptersFor(subject){
  const own=(db.chapters[subject]||[]).map(c=>c.name); if(own.length) return own;
  if(typeof NEET_SYLLABUS !== 'undefined' && NEET_SYLLABUS[subject]) return NEET_SYLLABUS[subject];
  return (db.chapters[subject]||[]).map(c=>c.name);
}

function practiceSourcesFor(subject){
  const base = PRACTICE_SOURCES[subject] || [];
  db.customPracticeSources = db.customPracticeSources || {Physics:[],Chemistry:[],Biology:[]};
  const custom = Array.isArray(db.customPracticeSources[subject]) ? db.customPracticeSources[subject] : [];
  // unique, custom after built-in
  const seen = new Set(base);
  const extra = custom.filter(s => s && !seen.has(s));
  return [...base, ...extra];
}
function sourceSelectHTML(subject, selected){
  const sources = practiceSourcesFor(subject);
  const opts = sources.map(s => `<option value="${esc(s)}" ${s===selected?'selected':''}>${esc(s)}</option>`).join('');
  return opts + `<option value="__add_new__">＋ Add new source…</option>`;
}
window.onPracticeLogSourceChange = el => {
  if(el.value !== '__add_new__') return;
  const form = document.getElementById('practiceLogForm');
  const subject = (form && form.subject.value) || practiceLogSubject || 'Physics';
  const name = prompt('Naya source name likho (e.g. Allen Sheet-03 / Aakash module):');
  if(!name || !name.trim()){
    // revert to first source
    const list = practiceSourcesFor(subject);
    el.value = list[0] || '';
    return;
  }
  const cleaned = name.trim();
  db.customPracticeSources = db.customPracticeSources || {Physics:[],Chemistry:[],Biology:[]};
  db.customPracticeSources[subject] = db.customPracticeSources[subject] || [];
  const already = (PRACTICE_SOURCES[subject]||[]).includes(cleaned) || db.customPracticeSources[subject].includes(cleaned);
  if(!already){
    db.customPracticeSources[subject].push(cleaned);
    save();
  }
  // rebuild options with new source selected
  el.innerHTML = sourceSelectHTML(subject, cleaned).replace(/&amp;/g,'&');
  // sourceSelectHTML uses esc which encodes - for option values we need raw in DOM
  el.innerHTML = '';
  for(const s of practiceSourcesFor(subject)){
    const o = document.createElement('option');
    o.value = s; o.textContent = s;
    if(s === cleaned) o.selected = true;
    el.appendChild(o);
  }
  const add = document.createElement('option');
  add.value = '__add_new__'; add.textContent = '＋ Add new source…';
  el.appendChild(add);
  el.value = cleaned;
  toast('Source added · ' + cleaned);
};
window.onPracticeLogSubjectChange = el => {
  practiceLogSubject = el.value;
  const form = document.getElementById('practiceLogForm');
  if(!form){ render(); return; }
  const sources = practiceSourcesFor(practiceLogSubject);
  const chapters = syllabusChaptersFor(practiceLogSubject);
  form.source.innerHTML = '';
  for(const s of sources){
    const o = document.createElement('option');
    o.value = s; o.textContent = s;
    form.source.appendChild(o);
  }
  const add = document.createElement('option');
  add.value = '__add_new__'; add.textContent = '＋ Add new source…';
  form.source.appendChild(add);
  form.chapter.innerHTML = `<option value="">— select or type below —</option>` + chapters.map(c => `<option value="${c}">${c}</option>`).join('');
};
window.setPracticeLogTab = t => { practiceLogTab = t; render(); };
window.setPracticeLogSubject = s => { practiceLogSubject = s; render(); };
window.setPracticeLogFilterSource = s => { practiceLogFilterSource = s; render(); };

window.savePracticeLogEntry = () => {
  const f = document.getElementById('practiceLogForm');
  if(!f) return;
  const subject = f.subject.value;
  const source = f.source.value;
  const chapter = (f.chapter.value || f.chapterText.value || '').trim();
  const questions = parseInt(f.questions.value, 10);
  const note = (f.note.value || '').trim();
  if(source === '__add_new__'){ toast('Pehle source select / add karo'); return; }
  if(!subject || !source){ toast('Subject aur source select karo'); return; }
  // persist custom source if new
  db.customPracticeSources = db.customPracticeSources || {Physics:[],Chemistry:[],Biology:[]};
  const builtins = PRACTICE_SOURCES[subject] || [];
  if(source && !builtins.includes(source)){
    db.customPracticeSources[subject] = db.customPracticeSources[subject] || [];
    if(!db.customPracticeSources[subject].includes(source))
      db.customPracticeSources[subject].push(source);
  }
  if(!chapter){ toast('Chapter / topic likho'); return; }
  if(!questions || questions < 1){ toast('Questions count galat hai'); return; }
  db.practiceLogs = db.practiceLogs || [];
  db.practiceLogs.push({
    id: crypto.randomUUID(),
    date: f.date.value || today(),
    subject, source, chapter, questions, note
  });
  // optional total target from same form
  const totalSet = parseInt(f.totalQs.value, 10);
  if(totalSet && totalSet > 0){
    let t = getPracticeTarget(subject, source, chapter);
    if(t) t.total = totalSet;
    else {
      db.practiceTargets = db.practiceTargets || [];
      db.practiceTargets.push({id:crypto.randomUUID(), subject, source, chapter, total: totalSet});
    }
  }
  showPracticeLogForm = false;
  practiceLogPrefill=null;
  save(); render(); toast(`+${questions} Qs logged • ${source}`);
};

window.setPracticeTarget = (subject, source, chapter) => {
  const cur = getPracticeTarget(subject, source, chapter);
  const doneMap = practiceDoneMap();
  const done = doneMap[practiceLogKey(subject, source, chapter)] || 0;
  const v = prompt(`Total questions in this source for "${chapter}"?\n(Done so far: ${done})`, cur ? cur.total : '');
  if(v === null) return;
  const total = parseInt(v, 10);
  if(Number.isNaN(total) || total < 0){ toast('Invalid total'); return; }
  if(cur) cur.total = total;
  else {
    db.practiceTargets = db.practiceTargets || [];
    db.practiceTargets.push({id:crypto.randomUUID(), subject, source, chapter, total});
  }
  save(); render(); toast('Total updated');
};

window.deletePracticeLog = id => {
  db.practiceLogs = (db.practiceLogs||[]).filter(x => x.id !== id);
  save(); render(); toast('Log removed');
};

window.setPracticeLogNote = (id, v) => {
  const l = (db.practiceLogs||[]).find(x => x.id === id);
  if(!l || l.qtId) return;
  l.note = String(v||'').trim().slice(0,200);
  save(); toast('Note saved ✅');
};
window.plDeleteEntry = id => {
  const l = (db.practiceLogs||[]).find(x => x.id === id);
  if(!l) return;
  if(l.qtId){ qtDelete(l.qtId); render(); return; }
  if(!confirm('Ye practice log entry delete karni hai?')) return;
  deletePracticeLog(id);
};
window.plOpenQt = id => {
  if(typeof qt!=='undefined' && qt.phase==='run'){ toast('Timer abhi chal raha hai — pehle usse end karo.'); navigate('focus'); return; }
  const rec = (db.qtSessions||[]).find(r => r.id === id);
  if(!rec){ toast('Ye timer set ab nahi mila (delete ho chuka hai).'); return; }
  qt.sid = id; qt.phase = 'review'; qt.rf = 'all';
  navigate('focus');
  setTimeout(() => { const b = document.getElementById('qtBox'); if(b && b.scrollIntoView) b.scrollIntoView({behavior:'smooth', block:'start'}); }, 200);
};

window.deletePracticeTarget = id => {
  db.practiceTargets = (db.practiceTargets||[]).filter(x => x.id !== id);
  save(); render(); toast('Target removed');
};


function openMistakesForChapter(sub, chapter){
  const list=(db.mistakes||[]).filter(m=>!m.closed && igrisSameChapter(m.chapter, chapter) && (!sub || !m.subject || m.subject===sub || m.subject==='General'));
  return list;
}
function practiceStreakDays(){
  const days=new Set((db.practiceLogs||[]).map(p=>p.date).filter(Boolean));
  let streak=0; let d=igNow();
  for(;;){
    const key=dateKeyFromDate(d);
    if(days.has(key)){ streak++; d.setDate(d.getDate()-1); continue; }
    // allow today empty if streak already counting from yesterday
    if(streak===0 && key===today()){ d.setDate(d.getDate()-1); continue; }
    break;
  }
  return streak;
}
function practiceWeekSeries(){
  const out=[];
  for(let i=6;i>=0;i--){
    const d=igNow(); d.setDate(d.getDate()-i);
    const key=dateKeyFromDate(d);
    const qs=(db.practiceLogs||[]).filter(p=>p.date===key).reduce((a,p)=>a+(p.questions||0),0);
    out.push({date:key, label:new Date(key+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short'}), qs});
  }
  return out;
}

function practiceLogView(){
  title('Practice Log');
  db.practiceLogs = db.practiceLogs || [];
  db.practiceTargets = db.practiceTargets || [];
  const subject = practiceLogSubject || 'Biology';
  const sources = practiceSourcesFor(subject);
  const chapters = syllabusChaptersFor(subject);
  const doneMap = practiceDoneMap();
  const targetMap = practiceTargetMap();
  const todayQs = (db.practiceLogs||[]).filter(p=>p.date===today()).reduce((a,p)=>a+(p.questions||0),0);
  const weekKeys = [];
  for(let i=0;i<7;i++){ const d=igNow(); d.setDate(d.getDate()-i); weekKeys.push(dateKeyFromDate(d)); }
  const weekQs = (db.practiceLogs||[]).filter(p=>weekKeys.includes(p.date)).reduce((a,p)=>a+(p.questions||0),0);
  const allQs = (db.practiceLogs||[]).reduce((a,p)=>a+(p.questions||0),0);
  const goalQs = (db.settings&&db.settings.dailyGoals&&db.settings.dailyGoals.qs)||40;
  const streak = practiceStreakDays();
  const series = practiceWeekSeries();
  const maxQ = Math.max(1, ...series.map(x=>x.qs));
  const colors=['#60a5fa','#a78bfa','#f472b6','#34d399','#fbbf24','#fb7185','#2dd4bf'];

  // default tab progress
  if(practiceLogTab==='log') practiceLogTab='progress';

  const tabs = `<div class="tabs three" style="margin-bottom:14px">
    <button type="button" class="tab ${practiceLogTab==='progress'?'active':''}" onclick="setPracticeLogTab('progress')">Progress</button>
    <button type="button" class="tab ${practiceLogTab==='history'?'active':''}" onclick="setPracticeLogTab('history')">History</button>
  </div>`;

  const subTabs = `<div class="tabs three" style="margin-bottom:12px">
    ${['Physics','Chemistry','Biology'].map(s=>`<button type="button" class="tab ${subject===s?'active':''}" onclick="setPracticeLogSubject('${s}')">${s}</button>`).join('')}
  </div>`;

  const formModal = showPracticeLogForm ? `<div class="hq-modal" onclick="if(event.target===this){showPracticeLogForm=false;render()}">
    <div class="hq-modal-card pl-form-modal">
      <div class="hq-detail-head">
        <div><div class="hq-eyebrow">PRACTICE LOG</div><h2 class="hq-glow-title" style="font-size:22px">Log practice</h2></div>
        <button type="button" class="icon-btn" onclick="showPracticeLogForm=false;render()">×</button>
      </div>
      <form id="practiceLogForm" onsubmit="event.preventDefault();savePracticeLogEntry();">
        <div class="form-grid">
          <div class="field"><label>SUBJECT</label>
            <select name="subject" onchange="onPracticeLogSubjectChange(this)">
              ${['Physics','Chemistry','Biology'].map(s=>`<option value="${s}" ${s===subject?'selected':''}>${s}</option>`).join('')}
            </select>
          </div>
          <div class="field"><label>SOURCE</label>
            <select name="source" onchange="onPracticeLogSourceChange(this)">${sourceSelectHTML(subject, (practiceLogPrefill&&practiceLogPrefill.subject===subject&&practiceLogPrefill.source)||sources[0])}</select>
          </div>
        </div>
        <div class="form-grid">
          <div class="field"><label>CHAPTER (LIST)</label>
            <select name="chapter" onchange="plNewChapter(this)"><option value="">— select or type below —</option>${[...new Set([...chapters,...((practiceLogPrefill&&practiceLogPrefill.subject===subject&&practiceLogPrefill.chapter)?[practiceLogPrefill.chapter]:[])])].map(c=>`<option value="${esc(c)}" ${(practiceLogPrefill&&practiceLogPrefill.subject===subject&&hqNormChapter(c)===hqNormChapter(practiceLogPrefill.chapter))?'selected':''}>${esc(c)}</option>`).join('')}<option value="__new__">＋ New chapter…</option></select>
          </div>
          <div class="field"><label>OR TYPE CHAPTER / TOPIC</label>
            <input name="chapterText" placeholder="e.g. Cell Cycle and Cell Division">
          </div>
        </div>
        <div class="form-grid">
          <div class="field"><label>QUESTIONS SOLVED</label>
            <input name="questions" type="number" min="1" max="2000" required placeholder="e.g. 50">
          </div>
          <div class="field"><label>DATE</label>
            <input name="date" type="date" value="${today()}">
          </div>
        </div>
        <div class="form-grid">
          <div class="field"><label>TOTAL Qs IN SOURCE (OPTIONAL)</label>
            <input name="totalQs" type="number" min="0" max="5000" value="${practiceLogPrefill&&practiceLogPrefill.subject===subject?esc(practiceLogPrefill.total||''):''}" placeholder="e.g. 200">
          </div>
          <div class="field"><label>NOTE (OPTIONAL)</label>
            <input name="note" placeholder="e.g. Exercise 1 only">
          </div>
        </div>
        <div class="actions"><button type="submit" class="btn">Save practice log</button>
        <button type="button" class="btn ghost" onclick="showPracticeLogForm=false;render()">Cancel</button></div>
      </form>
    </div>
  </div>` : '';

  const weekChart = practiceChartHTML();

  // progress rows
  const keys = new Set([...Object.keys(doneMap), ...Object.keys(targetMap)]);
  let rows = [...keys].map(k => {
    const [sub, source, chapKey] = k.split('||');
    if(sub !== subject) return null;
    if(practiceLogFilterSource !== 'All' && source !== practiceLogFilterSource) return null;
    const done = doneMap[k] || 0;
    const tgt = targetMap[k];
    const total = tgt ? tgt.total : 0;
    const chapter = tgt ? tgt.chapter : (db.practiceLogs||[]).find(p => practiceLogKey(p.subject,p.source,p.chapter)===k)?.chapter || chapKey;
    return {sub, source, chapter, done, total, remaining: total ? Math.max(0, total - done) : null, pct: total ? Math.min(100, Math.round(done/total*100)) : null};
  }).filter(Boolean).sort((a,b)=> b.done - a.done);

  const remainChart = rows.filter(r=>r.total>0&&r.done<r.total);
  const doneSheets = rows.filter(r=>r.total>0&&r.done>=r.total);
  const remainHTML = remainChart.length ? `<div class="card pl-remain-card">
    <div class="section-head" style="margin-top:0"><h3>Sheets remaining</h3><small>TARGET − DONE</small></div>
    <div class="pl-remain-list">${remainChart.map(r=>{
      const left=r.remaining||0; const pct=r.pct||0;
      return `<div class="pl-remain-row">
        <div class="pl-remain-lab"><b>${esc(r.chapter)}</b><small>${esc(r.source)}</small></div>
        <div class="pl-remain-bar"><i style="width:${pct}%"></i></div>
        <span class="pl-remain-n">${r.done}/${r.total}</span><button type="button" class="btn" style="padding:4px 9px;font-size:10px" onclick='hqAddPracticeLog(${hqArg(r.sub)},${hqArg(r.source)},${hqArg(r.chapter)},${r.total||0})'>＋ Log</button>
      </div>`;
    }).join('')}</div>
  </div>` : '';

  if(practiceLogTab === 'history'){
    const hist=(db.practiceLogs||[]).map((p,i)=>({p,i})).filter(x=>x.p&&x.p.subject===subject)
      .sort((a,b)=>String(b.p.date||'').localeCompare(String(a.p.date||''))||(b.i-a.i)).slice(0,80).map(x=>x.p);
    const histRow=p=>{
      const isQt=!!p.qtId;
      const qtRec=isQt?(db.qtSessions||[]).find(r=>r.id===p.qtId):null;
      const noteHTML=isQt
        ? (p.note?`<div class="muted" style="font-size:11px;margin-top:3px">📝 ${esc(p.note)}</div>`:'')
        : `<input value="${esc(p.note||'')}" maxlength="200" placeholder="📝 Note likho (optional)" onchange="setPracticeLogNote('${esc(p.id)}',this.value)" style="width:100%;margin-top:5px;padding:5px 9px;border-radius:9px;border:1px solid var(--line);background:var(--panel2);color:inherit;font-size:11px">`;
      const linkBtn=isQt?`<button type="button" class="btn ghost" style="padding:3px 8px;font-size:10px" onclick="plOpenQt('${esc(p.qtId)}')">${qtRec?'⏱ Open set':'⏱ Timer set'}</button>`:'';
      return `<div class="list-item" style="align-items:flex-start;gap:8px">
        <div style="flex:1;min-width:0"><div><b>${esc(p.chapter||'')}</b> · ${esc(p.source||'')} · ${p.questions||0} Qs${isQt?' <span class="tag">⏱ Timer</span>':''}</div>${noteHTML}</div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><span class="muted" style="font-size:11px">${esc(window.igFmt?igFmt(p.date):p.date||'')}</span><span style="display:flex;gap:4px">${linkBtn}<button type="button" class="icon-btn" style="padding:2px 7px;font-size:11px" title="Delete" onclick="plDeleteEntry('${esc(p.id)}')">🗑</button></span></div>
      </div>`;
    };
    return `<div class="stats">
      ${stat('TODAY', todayQs, 'Logged today')}
      ${stat('STREAK 🔥', streak, 'Practice days')}
      ${stat('THIS WEEK', weekQs, '7 days')}
      ${stat('ALL TIME', allQs, 'All subjects')}
    </div>${tabs}
    <div class="actions" style="margin-bottom:12px"><button type="button" class="btn" onclick="showPracticeLogForm=true;render()">＋ Add practice log</button></div>
    ${subTabs}
    <div class="card"><div class="section-head" style="margin-top:0"><h3>${esc(subject)} history</h3><small>LATEST</small></div>
    ${hist.length?hist.map(histRow).join(''):'<div class="empty">No logs yet.</div>'}
    </div>${formModal}`;
  }

  // progress (default)
  return `<div class="stats">
    ${stat('TODAY', todayQs, 'From practice log')}
    ${stat('STREAK 🔥', streak, 'Day streak')}
    ${stat('THIS WEEK', weekQs, 'Last 7 days')}
    ${stat('ALL TIME', allQs, 'All logged Qs')}
  </div>${tabs}
  <div class="hq-circles" style="margin-bottom:14px">
    ${circleProgress('Today', Math.min(todayQs,goalQs), goalQs, 80)}
    ${circleProgress('Week', weekQs, Math.max(weekQs, goalQs*7), 80)}
    ${circleProgress('Streak', Math.min(streak,30), 30, 80)}
  </div>
  <div class="actions" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
    <button type="button" class="btn pl-add-btn" onclick="practiceLogPrefill=null;showPracticeLogForm=true;render()">＋ Add practice log</button>
  </div>
  ${subTabs}
  ${pcCardHTML()}
  ${weekChart}
  <div class="pyq-pair">${remainHTML}${doneSheets.length?`<div class="card"><div class="section-head" style="margin-top:0"><h3>Sheets completed</h3><small>${doneSheets.length} DONE</small></div>${doneSheets.map(r=>`<div class="list-item"><div><b>${esc(r.chapter)}</b><div class="muted" style="font-size:10px">${esc(r.source)} · ${r.done}/${r.total}</div></div><span class="pl-done">COMPLETED</span></div>`).join('')}</div>`:''}</div>
  <div class="actions" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
    <button type="button" class="btn ${practiceLogFilterSource==='All'?'':'secondary'}" style="padding:6px 10px;font-size:11px" onclick="setPracticeLogFilterSource('All')">All sources</button>
    ${sources.map(s=>`<button type="button" class="btn ${practiceLogFilterSource===s?'':'secondary'}" style="padding:6px 10px;font-size:11px" onclick="setPracticeLogFilterSource('${s.replace(/'/g,"\\\\'")}')">${esc(s)}</button>`).join('')}
  </div>
  <div class="card">
    <div class="section-head" style="margin-top:0"><h3>${esc(subject)} progress</h3><small>SOURCE × CHAPTER</small></div>
    ${rows.length?rows.map(r=>`<div class="list-item" style="align-items:flex-start">
      <div><b>${esc(r.chapter)}</b><div class="muted" style="font-size:10px">${esc(r.source)}</div>
      ${r.total?`<div class="bar" style="margin-top:6px;max-width:220px"><span style="width:${r.pct||0}%"></span></div>`:''}
      </div>
      <span class="muted">${r.done}${r.total?(' / '+r.total):''} Qs${r.remaining!=null?' · left '+r.remaining:''}</span> <button type="button" class="btn" style="padding:4px 9px;font-size:10px" onclick='hqAddPracticeLog(${hqArg(r.sub)},${hqArg(r.source)},${hqArg(r.chapter)},${r.total||0})'>＋ Log</button>
    </div>`).join(''):'<div class="empty">Abhi progress nahi — ＋ Add practice log se pehli entry daalo.</div>'}
  </div>
  ${formModal}`;
}


/* ===== Study Calendar + misc helpers (restored in 2026.12.17-6) =====
   These were referenced all over the app but their definitions were missing,
   which caused "calMonthKey / calHoursOn is not defined" on Calendar + Challenges. */
function calISO(y,m,d){return y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0')}
function calMonthKey(y,m){return y+'-'+String(m+1).padStart(2,'0')}
function calMonthLabel(d){return d.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}
function igFmtClock(mins){mins=Math.max(0,Math.round(+mins||0));let h=Math.floor(mins/60)%24;const m=mins%60,ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+ap}
function calMinsOn(date){return (db.sessions||[]).reduce((a,x)=>x&&x.date===date?a+(+x.minutes||0):a,0)}
function calHoursOn(date){return calMinsOn(date)/60}
function calQuestionsOn(date){
  let q=(db.practiceLogs||[]).reduce((a,p)=>p&&p.date===date?a+(+p.questions||0):a,0);
  q+=(db.sessions||[]).reduce((a,x)=>x&&x.date===date?a+(+x.questions||0):a,0);
  return q;
}
function calFmtMins(m){m=Math.round(m||0);return Math.floor(m/60)+'h '+String(m%60).padStart(2,'0')+'m'}
function igTsFor(dateKey,hhmm){
  const hm=String(hhmm||'').split(':').map(Number),h=hm[0],m=hm[1]||0;if(isNaN(h))return 0;
  const p=String(dateKey).split('-').map(Number);
  const dt=new Date(p[0],p[1]-1,p[2],h,m,0,0);
  if(h*60+m<igDayStartMin())dt.setDate(dt.getDate()+1);
  return dt.getTime();
}
function calTimeStr(ts){if(!ts)return '';try{return new Date(ts).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',hour12:true}).toUpperCase()}catch(_){return ''}}
function calSessRange(x){const a=calTimeStr(x.startTs||x.startedAt),b=calTimeStr(x.endTs||x.endedAt);return (a&&b)?a+' → '+b:(a||b||'')}
function calSessList(ss){
  if(!ss||!ss.length)return '';
  const key=x=>x.startTs||x.startedAt||x.endTs||x.endedAt||9e15;
  const rows=ss.slice().sort((a,b)=>key(a)-key(b)).map(x=>{
    const t=calSessRange(x);
    return `<div class="cal-sess"><span class="cal-sess-t">${t?'🕐 '+esc(t):'🕐 time record nahi'}</span><span class="cal-sess-n">${esc(x.topic||x.subject||'Session')}</span><b>${calFmtMins(x.minutes)}</b></div>`;
  });
  return `<div class="cal-sess-list">${rows.join('')}</div>`;
}
function calDayWindow(iso){
  const ss=(db.sessions||[]).filter(x=>x&&x.date===iso&&(+x.minutes||0)>0);
  const starts=ss.map(x=>x.startTs||x.startedAt).filter(Boolean),ends=ss.map(x=>x.endTs||x.endedAt).filter(Boolean);
  if(!starts.length&&!ends.length)return '';
  const first=starts.length?Math.min(...starts):Math.min(...ends),last=ends.length?Math.max(...ends):Math.max(...starts);
  return `<div class="cal-rep-line">🕐 Pehla session <b>${calTimeStr(first)}</b> · aakhri khatam <b>${calTimeStr(last)}</b></div>`;
}
function calDaySummary(iso){
  const ev=calAllEventsFor(iso),c={};ev.forEach(e=>c[e.kind]=(c[e.kind]||0)+1);
  const L=[['mission','⚔','mission'],['revision','↻','revision'],['test','🧪','test'],['personal','✦','event']];
  const chips=L.filter(x=>c[x[0]]).map(x=>`<span><i class="dot-${x[0]}"></i> ${c[x[0]]} ${x[2]}${c[x[0]]>1?'s':''}</span>`);
  const q=pcDayQs(iso);if(q)chips.push(`<span><i class="dot-study"></i> 🎯 ${q} Qs practiced</span>`);
  return chips.length?`<div class="cal-day-summary">${chips.join('')}</div>`:'';
}
function calAlertsHTML(){
  const t=today(),A=[];
  try{dueRevisionsList().forEach(r=>{const q=r.pending;A.push({tone:q.state==='red'?'red':'gold',txt:(q.state==='red'?'🔴 Revision late: ':'🟡 Revision aaj: ')+(r.chapter||'Chapter')+' · '+q.label,small:q.state==='red'?q.late+'d late':'today',date:q.date,sort:q.state==='red'?0:2})})}catch(_){}
  try{
    const od=(db.tasks||[]).filter(x=>x&&!x.done&&isDaily(x)&&x.date&&x.date<t).sort((a,b)=>a.date.localeCompare(b.date));
    if(od.length)A.push({tone:'red',txt:'⚔ '+od.length+' mission'+(od.length>1?'s':'')+' pichhle dino ke pending',small:'since '+shortDate(od[0].date),date:od[0].date,sort:1});
    const td=(db.tasks||[]).filter(x=>x&&!x.done&&isDaily(x)&&x.date===t);
    if(td.length)A.push({tone:'gold',txt:'⚔ Aaj ke '+td.length+' mission baaki',small:'today',date:t,sort:2});
  }catch(_){}
  try{(db.upcomingTests||[]).filter(x=>x&&x.date&&x.date>=t).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3).forEach(x=>{const d=daysBetween(t,x.date);A.push({tone:d<=3?'gold':'blue',txt:'🧪 '+(x.name||'Test')+(x.time?' · '+x.time:''),small:d===0?'TODAY':d+'d left',date:x.date,sort:d<=3?2:3})})}catch(_){}
  try{(db.revisions||[]).forEach(r=>{const q=revisionPending(r);if(q&&q.state==='upcoming'&&daysBetween(t,q.date)<=3)A.push({tone:'purple',txt:'↻ Revision aane wala: '+(r.chapter||'')+' · '+q.label,small:shortDate(q.date),date:q.date,sort:4})})}catch(_){}
  if(!A.length)return '';
  A.sort((a,b)=>a.sort-b.sort);
  const show=A.slice(0,6);
  return `<section class="card cal-alert-card"><div class="section-head" style="margin-top:0"><h3>⚠ Calendar Alerts</h3><small>${A.length} ITEM${A.length>1?'S':''} · TAP TO OPEN</small></div><div class="cal-alert-list">${show.map(a=>`<button type="button" class="cal-alert-item tone-${a.tone}" onclick="selectCalendarDate('${a.date}')"><span>${esc(a.txt)}</span><small>${esc(a.small)}</small></button>`).join('')}${A.length>show.length?`<div class="muted" style="font-size:10px">+${A.length-show.length} aur…</div>`:''}</div></section>`;
}
function calAllEventsFor(iso){
  const out=[];
  (db.tasks||[]).forEach(t=>{if(t&&t.date===iso&&(t.done||isDaily(t)))out.push({id:t.id,kind:'mission',label:t.text||'Mission',sub:[t.subject,t.missionType].filter(Boolean).join(' · ')||'Mission',done:!!t.done})});
  (db.revisions||[]).forEach(r=>{
    const ds=revisionScheduleDates(r),ms=r.milestones||{};
    REV_STEPS.forEach(([key,label,gap])=>{if(ds['d'+gap]===iso)out.push({id:r.id+':'+key,kind:'revision',label:r.chapter||'Revision',sub:'Revision '+label+(r.subject?' · '+r.subject:''),done:!!ms[key]})});
  });
  (db.upcomingTests||[]).forEach(t=>{if(t&&t.date===iso)out.push({id:t.id,kind:'test',label:t.name||'Test',sub:'Upcoming test'+(t.time?' · '+t.time:''),done:false})});
  (db.tests||[]).forEach(t=>{if(t&&t.date===iso)out.push({id:t.id,kind:'test',label:t.name||'Test',sub:'Score '+(t.score!=null?t.score:'—')+' / 720',done:true})});
  const ss=(db.sessions||[]).filter(x=>x&&x.date===iso&&(+x.minutes||0)>0);
  if(ss.length){const subs=[...new Set(ss.map(x=>x.subject).filter(Boolean))];out.push({id:'study:'+iso,kind:'study',label:'Study · '+calFmtMins(ss.reduce((a,x)=>a+(+x.minutes||0),0)),sub:ss.length+' session'+(ss.length>1?'s':'')+(subs.length?' · '+subs.join(', '):''),done:true,sessions:ss})}
  (db.calendarEvents||[]).forEach(e=>{if(e&&e.date===iso)out.push({id:e.id,kind:'personal',label:e.title||'Event',sub:e.note||'Personal event',done:!!e.done,backlogId:e.backlogId||null})});
  // Auto-surface open backlogs due on this date (even if not manually pinned)
  try{
    const seen = new Set(out.filter(x=>x.backlogId).map(x=>x.backlogId));
    (db.backlogs||[]).forEach(b=>{
      if(!b || b.status==='Completed' || !b.dueDate || b.dueDate!==iso) return;
      if(seen.has(b.id)) return;
      out.push({id:'backlog:'+b.id, kind:'personal', label:'[Backlog] '+(b.taskType||'')+': '+(b.taskName||''), sub:(b.subject||'')+' · '+(b.chapter||'')+(b.estimatedMinutes?(' · '+b.estimatedMinutes+' min'):'')+(b.priority?(' · '+b.priority):''), done:false, backlogId:b.id});
    });
  }catch(_){ }
  return out;
}
function calEventsFor(iso){const all=calAllEventsFor(iso);return calendarFilter==='all'?all:all.filter(e=>e.kind===calendarFilter)}
function calDayClass(iso){
  const c=[];if(calMinsOn(iso)>0)c.push('has-study');
  const t=(db.tasks||[]).filter(x=>x.date===iso&&(x.done||isDaily(x)));
  if(t.length&&t.every(x=>x.done))c.push('all-done');
  return c.join(' ');
}
function calRender(){render()}

function calDayStats(iso){
  const mins=calMinsOn(iso),qs=calQuestionsOn(iso),tasks=(db.tasks||[]).filter(x=>x.date===iso&&(x.done||isDaily(x)));
  return{mins,qs,done:tasks.filter(x=>x.done).length,total:tasks.length,sessions:(db.sessions||[]).filter(x=>x.date===iso&&(+x.minutes||0)>0).length};
}
function calDayReport(iso){
  const s=calDayStats(iso),t=today(),prev=calDayStats(addDays(iso,-1));
  const when=iso===t?'Today':iso<t?(daysBetween(iso,t)===1?'Yesterday':daysBetween(iso,t)+'d ago'):'In '+daysBetween(t,iso)+'d';
  let line;
  if(iso>t)line='Future day — plan missions aur tests yahan se add karo.';
  else if(!s.mins&&!s.qs&&!s.total)line='Is din koi study record nahi.';
  else{
    const d=s.mins-prev.mins;
    line=(d>0?'Pichhle din se +'+calFmtMins(d):d<0?'Pichhle din se −'+calFmtMins(-d):'Pichhle din jitna hi')+' study · '+s.sessions+' session'+(s.sessions===1?'':'s');
  }
  return `<div class="cal-report"><div class="cal-rep-grid"><div><small>STUDY</small><b>${calFmtMins(s.mins)}</b></div><div><small>QUESTIONS</small><b>${s.qs}</b></div><div><small>MISSIONS</small><b>${s.done}/${s.total}</b></div><div><small>SESSIONS</small><b>${s.sessions}</b></div></div><div class="cal-rep-line"><span class="cal-when">${when}</span> ${esc(line)}</div>${calDayWindow(iso)}</div>`;
}
window.calCloseDayModal=()=>{const m=document.getElementById('calDayModal');if(m)m.remove()};
window.calOpenDayModal=iso=>{
  calCloseDayModal();
  const s=calDayStats(iso),ev=calAllEventsFor(iso).filter(e=>e.kind!=='study');
  const sessions=(db.sessions||[]).filter(x=>x.date===iso&&(+x.minutes||0)>0);
  const evHTML=ev.length?ev.map(e=>`<div class="cal-modal-item ${e.done?'done':''}"><span>${esc(e.label)}</span><small>${esc(e.sub)}</small></div>`).join(''):'<div class="muted" style="font-size:11px">Koi scheduled item nahi.</div>';
  const fmtTs=ts=>{if(!ts)return '';try{const d=new Date(ts);return d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}catch(_){return ''}};
  const sesHTML=sessions.length?sessions.slice().sort((a,b)=>(a.startTs||a.endTs||9e15)-(b.startTs||b.endTs||9e15)).map(x=>{const rg=calSessRange(x);const timeBit=rg?`🕐 ${rg} · `:'';return `<div class="cal-modal-item"><span>${esc(x.topic||x.subject||'Session')}</span><small>${timeBit}${calFmtMins(x.minutes)}${x.subject?' · '+esc(x.subject):''}</small></div>`}).join(''):'<div class="muted" style="font-size:11px">Koi study session nahi.</div>';
  const d=document.createElement('div');d.id='calDayModal';d.className='ig-modal';
  d.onclick=e=>{if(e.target===d)calCloseDayModal()};
  // Hourly study timeline (start→end) — 24h, day-start se shuru, exact minutes per hour
  const sH=Math.floor(igDayStartMin()/60);
  const hours=Array.from({length:24},(_,i)=>(sH+i)%24);
  const hourMins=hours.map(()=>0);let noTs=0;
  sessions.forEach(x=>{
    const st=x.startTs||x.startedAt,en=x.endTs||x.endedAt;
    if(st&&en&&en>st){
      let t=+st,g=0;const endT=+en;
      while(t<endT&&g++<60){
        const nh=new Date(t);nh.setMinutes(0,0,0);const next=nh.getTime()+3600000;
        const idx=hours.indexOf(new Date(t).getHours());
        if(idx>=0)hourMins[idx]+=(Math.min(endT,next)-t)/60000;
        t=next;
      }
    }else noTs++;
  });
  const maxH=Math.max(1,...hourMins);
  const timeline=sessions.length?`<div class="cal-modal-sec"><h4>Day timeline (start → end)</h4>
    <div style="display:flex;align-items:flex-end;gap:2px;height:96px;padding:6px 0 0">
      ${hours.map((h,i)=>`<div title="${h}:00 · ${Math.round(hourMins[i])}m" style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:3px;height:100%">
        <div style="width:100%;max-width:14px;height:${Math.max(hourMins[i]?3:1,Math.round(hourMins[i]/maxH*70))}px;border-radius:4px 4px 1px 1px;background:linear-gradient(180deg,#fb7185,#8b5cf6);opacity:${hourMins[i]?1:.2};${hourMins[i]?'box-shadow:0 0 8px rgba(251,113,133,.5)':''}"></div>
        <small style="font-size:7px;color:var(--muted)">${i%3===0?h:''}</small>
      </div>`).join('')}
    </div>${noTs?`<div class="muted" style="font-size:10px;margin-top:4px">⚠ ${noTs} session me start/end time record nahi (manual log) — Focus Room ke Manual log me ab start/end time daal sakte ho.</div>`:''}
  </div>`:'';

  d.innerHTML=`<div class="ig-modal-card" role="dialog" aria-modal="true"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3>${esc(dateText(iso))}</h3><button type="button" class="icon-btn" onclick="calCloseDayModal()">×</button></div>
  <div class="cal-modal-stats"><div><small>STUDY</small><b>${calFmtMins(s.mins)}</b></div><div><small>QS</small><b>${s.qs}</b></div><div><small>MISSIONS</small><b>${s.done}/${s.total}</b></div><div><small>SESSIONS</small><b>${s.sessions}</b></div></div>
  ${timeline}
  ${calMissionMini(iso)}<div class="cal-modal-sec"><h4>Schedule</h4>${evHTML}</div><div class="cal-modal-sec"><h4>Study sessions</h4>${sesHTML}</div>${pcDayQs(iso)?`<div class="actions" style="justify-content:center"><button type="button" class="btn secondary mini" onclick="calCloseDayModal();pcOpenDay('${iso}')">🎯 Practice detail (${pcDayQs(iso)} Qs)</button></div>`:''}</div>`;
  document.body.appendChild(d);
};

function calBars(days,valFn,labelFn,color){
  const vals=days.map(valFn),max=Math.max(1,...vals);
  return `<div style="display:flex;align-items:flex-end;gap:${days.length>14?2:6}px;height:110px;padding:4px 0">${days.map((d,i)=>`<div title="${d}: ${vals[i]}" style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:3px;height:100%"><div style="width:100%;max-width:26px;height:${Math.max(vals[i]?4:1,Math.round(vals[i]/max*86))}px;border-radius:5px 5px 2px 2px;background:${color};opacity:${vals[i]?1:.25}"></div>${days.length<=14?`<small style="font-size:8px;color:var(--muted)">${labelFn(d)}</small>`:''}</div>`).join('')}</div>`;
}
function calRange(end,n){return Array.from({length:n},(_,i)=>addDays(end,-(n-1-i)))}
function calTrendCard(){
  const n=calTrendMode==='month'?30:7,days=calRange(today(),n);
  const mins=days.map(calMinsOn),qs=days.map(calQuestionsOn),tot=mins.reduce((a,b)=>a+b,0),active=mins.filter(x=>x>0).length;
  const wd=d=>new Date(d+'T12:00:00').toLocaleDateString('en-IN',{weekday:'narrow'});
  return `<section class="card"><div class="section-head"><h3>Study Trend</h3><small>MINUTES / DAY</small></div>
  <div class="cal-seg"><button type="button" class="${calTrendMode==='week'?'on':''}" onclick="setCalTrend('week')">7 days</button><button type="button" class="${calTrendMode==='month'?'on':''}" onclick="setCalTrend('month')">30 days</button></div>
  <div class="cal-chips"><span class="cal-chip">Total ${calFmtMins(tot)}</span><span class="cal-chip">Avg ${calFmtMins(tot/n)}/day</span><span class="cal-chip">${active}/${n} active days</span><span class="cal-chip">${qs.reduce((a,b)=>a+b,0)} Qs</span></div>
  ${calBars(days,d=>calMinsOn(d),wd,'linear-gradient(180deg,#fb7185,#8b5cf6)')}</section>`;
}
function calWindowCard(){
  const n=calWinDays,cur=calRange(today(),n),prevEnd=addDays(today(),-n),prev=calRange(prevEnd,n);
  const sum=(arr,f)=>arr.reduce((a,d)=>a+f(d),0);
  const m=sum(cur,calMinsOn),pm=sum(prev,calMinsOn),q=sum(cur,calQuestionsOn),pq=sum(prev,calQuestionsOn),act=cur.filter(d=>calMinsOn(d)>0).length;
  const chip=(label,a,b,fmt)=>{const d=a-b,cls=d>0?'trend-up':d<0?'trend-down':'trend-steady';return `<span class="cal-chip ${cls}">${label}: ${fmt(a)} ${d>0?'▲ '+fmt(d):d<0?'▼ '+fmt(-d):'• same'}</span>`};
  const opt=v=>`<button type="button" class="${calWinDays===v?'on':''}" onclick="setCalWin(${v})">${v}d</button>`;
  return `<section class="card"><div class="section-head"><h3>Window Report</h3><small>VS PREVIOUS ${n} DAYS</small></div>
  <div class="cal-seg">${opt(7)}${opt(14)}${opt(30)}</div>
  <div class="cal-chips">${chip('Study',m,pm,calFmtMins)}${chip('Questions',q,pq,x=>String(Math.round(x)))}</div>
  <div class="cal-rep-grid"><div><small>STUDY</small><b>${calFmtMins(m)}</b></div><div><small>QUESTIONS</small><b>${q}</b></div><div><small>ACTIVE DAYS</small><b>${act}/${n}</b></div><div><small>AVG / DAY</small><b>${calFmtMins(m/n)}</b></div></div></section>`;
}

/* ---- other helpers that were referenced but missing ---- */
function igSectionAccents(){
  try{
    const act=document.querySelector('.nav.active'),rgb=act&&getComputedStyle(act).getPropertyValue('--nv').trim();
    if(rgb)document.documentElement.style.setProperty('--sw-rgb',rgb);
  }catch(_){}
}
window.missionFromUpcomingTest=id=>{
  const t=(db.upcomingTests||[]).find(x=>x.id===id);if(!t){toast('Test nahi mila.');return}
  const text=`Prep: ${t.name||'Test'}${t.syllabus?' — '+String(t.syllabus).slice(0,60):''}`;
  if((db.tasks||[]).some(x=>!x.done&&x.date===today()&&x.text===text)){toast('Ye mission already aaj ke liye added hai.');return}
  db.tasks.push({id:crypto.randomUUID(),date:today(),text,subject:t.subject||'General',stage:'today',missionType:'Practice',difficulty:'medium',done:false,focusMins:45,source:'upcoming-test'});
  save();render();toast('Mission added for '+(t.name||'test')+' ✅');
};
window.revisionPrefillChapter=name=>{
  showRevisionForm=true;render();
  setTimeout(()=>{
    const f=document.getElementById('revisionForm');if(!f)return;
    f.chapter.value=name||'';
    for(const sub of Object.keys(db.chapters||{})){if((db.chapters[sub]||[]).some(c=>String(c.name).trim().toLowerCase()===String(name).trim().toLowerCase())){f.subject.value=sub;break}}
    try{f.chapter.focus()}catch(_){}
  },30);
};
window.autoCalcMockScore=()=>{
  const f=document.getElementById('testForm');if(!f||!f.score)return;
  const ev=window.event,tg=ev&&ev.target&&ev.target.name;
  if(tg==='score'){f.score.dataset.manual='1';return}
  if(!['physics','chemistry','biology'].includes(tg)||f.score.dataset.manual==='1')return;
  const p=+f.physics.value||0,c=+f.chemistry.value||0,b=+f.biology.value||0;
  if(p||c||b)f.score.value=p+c+b;
};
window.hqRetestChapterMistakes=(sub,chapter)=>{
  const om=openMistakesForChapter(sub,chapter);
  if(!om.length){toast('Is chapter pe open mistake nahi 🎉');return}
  hqFocusChapterId=null;
  focusMistakeRetest(om[0].id);
};

/* ===== Practice Calendar (glow cubes) + detailed practice graph =====
   Source = Practice Log (db.practiceLogs). Timer sets, manual logs aur quick logs sab yahin judte hain.
   Study Calendar aur Practice Log dono page me dikhta hai. */
let pcCursor=null, pcSub='All', plRange=7;
const PC_COL={Physics:'#60a5fa',Chemistry:'#fbbf24',Biology:'#34d399',Other:'#c084fc'};
const PC_SUBS=['Physics','Chemistry','Biology'];
function pcGoal(){return Math.max(1,(db.settings&&db.settings.dailyGoals&&db.settings.dailyGoals.qs)||40)}
function pcCur(){if(!pcCursor){const n=igNow();pcCursor=new Date(n.getFullYear(),n.getMonth(),1)}return pcCursor}
function pcDayQs(iso){return (db.practiceLogs||[]).reduce((a,l)=>l&&l.date===iso?a+(+l.questions||0):a,0)}
function pcSubKey(x){return PC_SUBS.includes(x)?x:'Other'}
/* one pass: date -> {total, by:{...}, logs:[...]} for the given date filter */
function pcMap(dateOk,sub){
  const map={};
  (db.practiceLogs||[]).forEach(l=>{
    if(!l||!l.date||!dateOk(l.date))return;
    const n=+l.questions||0;if(n<=0)return;
    const k=pcSubKey(l.subject);if(sub&&sub!=='All'&&k!==sub)return;
    const d=map[l.date]||(map[l.date]={total:0,by:{Physics:0,Chemistry:0,Biology:0,Other:0},logs:[]});
    d.total+=n;d.by[k]+=n;d.logs.push(l);
  });
  return map;
}
function pcAcc(dateOk){
  let c=0,w=0;
  (db.qtSessions||[]).forEach(r=>{if(!r||!r.date||!dateOk(r.date))return;(r.items||[]).forEach(i=>{if(i.st==='c')c++;else if(i.st==='w')w++})});
  return {c,w,acc:(c+w)?Math.round(c/(c+w)*100):null};
}
function pcLevel(total){const g=pcGoal();if(total<=0)return 0;const r=total/g;return r<.5?1:r<1?2:r<1.5?3:4}
function pcSeries(n,offset){
  const keys=[];
  for(let i=n-1;i>=0;i--){const d=igNow();d.setDate(d.getDate()-(i+offset));keys.push(dateKeyFromDate(d))}
  const set=new Set(keys),map=pcMap(k=>set.has(k),'All');
  return keys.map(k=>{const m=map[k];return {date:k,wd:new Date(k+'T12:00:00').toLocaleDateString('en-IN',{weekday:'short'}),dn:+k.slice(8),total:m?m.total:0,by:m?m.by:{Physics:0,Chemistry:0,Biology:0,Other:0},logs:m?m.logs:[]}});
}

function pcCardHTML(){
  const cur=pcCur(),y=cur.getFullYear(),m=cur.getMonth(),mk=calMonthKey(y,m),goal=pcGoal();
  const map=pcMap(k=>k.slice(0,7)===mk,pcSub);
  const days=new Date(y,m+1,0).getDate(),offset=new Date(y,m,1).getDay(),t=today();
  let total=0,active=0,best=null;
  Object.keys(map).forEach(k=>{const d=map[k];total+=d.total;active++;if(!best||d.total>best.total)best={date:k,total:d.total}});
  const acc=pcAcc(k=>k.slice(0,7)===mk);
  const cells=[];for(let i=0;i<offset;i++)cells.push('<div class="pc-empty"></div>');
  for(let d=1;d<=days;d++){
    const iso=calISO(y,m,d),r=map[iso],tot=r?r.total:0,lv=pcLevel(tot);
    const sum=r?(r.by.Physics+r.by.Chemistry+r.by.Biology+r.by.Other):0;
    const bar=r&&sum?`<span class="pc-bar">${['Physics','Chemistry','Biology','Other'].filter(k=>r.by[k]>0).map(k=>`<i style="flex:${r.by[k]};background:${PC_COL[k]}"></i>`).join('')}</span>`:'<span class="pc-bar off"></span>';
    const dacc=pcAcc(k=>k===iso),mins=calMinsOn(iso);
    const ex=dacc.acc!=null?`<span class="pc-x">✅ ${dacc.acc}%</span>`:(mins>0?`<span class="pc-x">⏱ ${calFmtMins(mins).replace(' 00m','h')}</span>`:'<span class="pc-x">&nbsp;</span>');
    cells.push(`<button type="button" class="pc-cube lv${lv}${iso===t?' is-today':''}${iso>t?' is-future':''}" onclick="pcOpenDay('${iso}')" title="${iso}: ${tot} Qs"><span class="pc-d">${d}</span><span class="pc-q${tot?'':' zero'}">${tot?tot:'·'}${tot?'<small>Qs</small>':''}</span>${bar}${ex}</button>`);
  }
  const chip=(v,l)=>`<button type="button" class="pc-chip${pcSub===v?' on':''}" ${v!=='All'?`style="--c:${PC_COL[v]}"`:''} onclick="pcSetSub('${v}')">${l}</button>`;
  return `<section class="card pc-card" id="pcCard">
  <div class="cal-toolbar"><button class="icon-btn" onclick="pcNav(-1)" aria-label="Previous month">‹</button><div><h3>🎯 Practice Calendar · ${calMonthLabel(cur)}</h3><small>Roz kitne questions practice kiye — glow goal (${goal} Qs) ke hisaab se</small></div><button class="icon-btn" onclick="pcNav(1)" aria-label="Next month">›</button><button class="btn secondary mini" onclick="pcToday()">Today</button></div>
  <div class="pc-chips">${chip('All','All')}${PC_SUBS.map(x=>chip(x,x)).join('')}</div>
  <div class="pc-stats"><div><small>MONTH Qs</small><b>${total}</b></div><div><small>ACTIVE DAYS</small><b>${active}/${days}</b></div><div><small>BEST DAY</small><b>${best?best.total:'—'}</b><em>${best?shortDate(best.date):''}</em></div><div><small>${acc.acc!=null?'ACCURACY':'AVG / DAY'}</small><b>${acc.acc!=null?acc.acc+'%':(active?Math.round(total/active):'—')}</b><em>${acc.acc!=null?(acc.c+'✅ '+acc.w+'❌'):'active day'}</em></div></div>
  <div class="cal-weekdays">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>`<span>${x}</span>`).join('')}</div>
  <div class="pc-grid">${cells.join('')}</div>
  <div class="pc-legend"><span>Kam</span><i class="lv1"></i><i class="lv2"></i><i class="lv3"></i><i class="lv4"></i><span>Goal+ 🔥</span><span style="margin-left:auto">Niche bar = subject split · tap day = detail</span></div>
  </section>`;
}
function pcRefresh(){const el=document.getElementById('pcCard');if(el)el.outerHTML=pcCardHTML()}
window.pcNav=d=>{const c=pcCur();pcCursor=new Date(c.getFullYear(),c.getMonth()+d,1);pcRefresh()};
window.pcToday=()=>{const n=igNow();pcCursor=new Date(n.getFullYear(),n.getMonth(),1);pcRefresh()};
window.pcSetSub=v=>{pcSub=v;pcRefresh()};
window.pcCloseDay=()=>{const m=document.getElementById('pcDayModal');if(m)m.remove()};
window.pcOpenDay=iso=>{
  pcCloseDay();
  const map=pcMap(k=>k===iso,'All'),r=map[iso]||{total:0,by:{Physics:0,Chemistry:0,Biology:0,Other:0},logs:[]};
  const goal=pcGoal(),acc=pcAcc(k=>k===iso),sets=(db.qtSessions||[]).filter(x=>x&&x.date===iso);
  const split=['Physics','Chemistry','Biology','Other'].filter(k=>r.by[k]>0).map(k=>`<div class="pcm-split"><span style="color:${PC_COL[k]}">● ${k}</span><div class="pcm-track"><i style="width:${Math.round(r.by[k]/r.total*100)}%;background:${PC_COL[k]};box-shadow:0 0 9px ${PC_COL[k]}88"></i></div><b>${r.by[k]}</b></div>`).join('');
  const logs=r.logs.map(l=>{
    const rec=l.qtId?sets.find(x=>x.id===l.qtId):null,st=rec?qtStats(rec.items):null;
    return `<div class="cal-modal-item"><span><b>${esc(l.chapter||'Practice')}</b><br><small>${esc(pcSubKey(l.subject))} · ${esc(l.source||'')}${st?` · ⏱ Timer ✅${st.c} ❌${st.w} ⏭${st.s}`:''}${l.note&&!st?' · 📝 '+esc(l.note):''}</small></span><b>${l.questions||0} Qs</b></div>`;
  }).join('');
  const d=document.createElement('div');d.id='pcDayModal';d.className='ig-modal';
  d.onclick=e=>{if(e.target===d)pcCloseDay()};
  d.innerHTML=`<div class="ig-modal-card" role="dialog" aria-modal="true"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3>🎯 ${esc(dateText(iso))}</h3><button type="button" class="icon-btn" onclick="pcCloseDay()">×</button></div>
  <div class="cal-modal-stats"><div><small>QUESTIONS</small><b class="pcm-glow">${r.total}</b></div><div><small>GOAL</small><b>${Math.round(r.total/goal*100)}%</b></div><div><small>SETS</small><b>${sets.length}</b></div><div><small>ACCURACY</small><b>${acc.acc!=null?acc.acc+'%':'—'}</b></div></div>
  ${split?`<div class="cal-modal-sec"><h4>Subject split</h4>${split}</div>`:''}
  <div class="cal-modal-sec"><h4>Practice entries</h4>${logs||'<div class="muted" style="font-size:11px">Is din koi practice log nahi.</div>'}</div>
  <div class="actions" style="justify-content:center"><button type="button" class="btn secondary mini" onclick="pcCloseDay();navigate('practicelog')">📋 Practice Log kholo</button></div></div>`;
  document.body.appendChild(d);
};

/* ---- detailed Practice Log graph ---- */
function practiceChartHTML(){
  const n=plRange,goal=pcGoal(),cur=pcSeries(n,0),prev=pcSeries(n,n);
  const tot=cur.reduce((a,x)=>a+x.total,0),ptot=prev.reduce((a,x)=>a+x.total,0),active=cur.filter(x=>x.total>0).length;
  const best=cur.reduce((b,x)=>x.total>b.total?x:b,cur[0]);
  const avg=Math.round(tot/n),avgA=active?Math.round(tot/active):0;
  const by={Physics:0,Chemistry:0,Biology:0,Other:0},src={};
  cur.forEach(x=>{Object.keys(by).forEach(k=>by[k]+=x.by[k]);x.logs.forEach(l=>{const k=(l.source||'—');src[k]=(src[k]||0)+(+l.questions||0)})});
  const keySet=new Set(cur.map(x=>x.date)),acc=pcAcc(k=>keySet.has(k));
  const H=132,max=Math.max(goal*1.15,...cur.map(x=>x.total),10),px=v=>Math.round(v/max*H);
  const dense=n>14;
  const t=today();
  const cols=cur.map((x,i)=>{
    const h=px(x.total),segs=['Biology','Chemistry','Physics','Other'].filter(k=>x.by[k]>0).map(k=>`<i style="height:${Math.max(2,Math.round(x.by[k]/x.total*h))}px;background:linear-gradient(180deg,${PC_COL[k]},${PC_COL[k]}99);box-shadow:0 0 10px ${PC_COL[k]}55"></i>`).join('');
    return `<button type="button" class="plc-col${x.date===t?' is-today':''}" onclick="pcOpenDay('${x.date}')" title="${x.date}: ${x.total} Qs (P ${x.by.Physics} · C ${x.by.Chemistry} · B ${x.by.Biology})"><b class="plc-v">${x.total||''}</b><span class="plc-stack" style="height:${x.total?Math.max(3,h):2}px">${segs}</span></button>`;
  }).join('');
  const labs=cur.map((x,i)=>`<span class="plc-lab${x.date===t?' is-today':''}" onclick="pcOpenDay('${x.date}')">${dense?(i%3===0?x.dn:''):`${x.wd}<em>${x.dn}</em>`}</span>`).join('');
  const dlt=tot-ptot,cls=dlt>0?'trend-up':dlt<0?'trend-down':'trend-steady';
  const seg=v=>`<button type="button" class="${plRange===v?'on':''}" onclick="plSetRange(${v})">${v}d</button>`;
  const tp=['Physics','Chemistry','Biology'].map(k=>`<span class="plc-pill" style="--c:${PC_COL[k]}"><i></i>${k} <b>${by[k]}</b><em>${tot?Math.round(by[k]/tot*100):0}%</em></span>`).join('');
  const topSrc=Object.keys(src).sort((a,b)=>src[b]-src[a]).slice(0,3).map(k=>`<span class="cal-chip">${esc(k)} · ${src[k]}</span>`).join('');
  return `<div class="card pl-week-card" id="plChart">
    <div class="section-head" style="margin-top:0"><h3>Last ${n} days · questions</h3><small>${tot} Qs · STREAK ${practiceStreakDays()}🔥</small></div>
    <div class="cal-seg">${seg(7)}${seg(14)}${seg(30)}</div>
    <div class="cal-chips"><span class="cal-chip">Avg ${avg}/day</span><span class="cal-chip">${active}/${n} active days</span><span class="cal-chip">Best ${best.total} · ${shortDate(best.date)}</span>${acc.acc!=null?`<span class="cal-chip">🎯 Acc ${acc.acc}%</span>`:''}<span class="cal-chip ${cls}">vs prev ${n}d: ${dlt>0?'▲ '+dlt:dlt<0?'▼ '+(-dlt):'• same'}</span></div>
    <div class="plc-wrap${dense?' dense':''}">
      <div class="plc-plot" style="height:${H+22}px"><div class="plc-lines"><div class="plc-line goal" style="bottom:${px(goal)+0}px"><em>Goal ${goal}</em></div>${avg?`<div class="plc-line avg" style="bottom:${px(avg)}px"><em>Avg ${avg}</em></div>`:''}</div><div class="plc-cols">${cols}</div></div>
      <div class="plc-labs">${labs}</div>
    </div>
    <div class="plc-pills">${tp}</div>
    ${topSrc?`<div class="cal-chips" style="margin:8px 0 0"><span class="cal-chip" style="border:0;padding-left:0">Top sources</span>${topSrc}</div>`:''}
    <div class="muted" style="font-size:9px;margin-top:6px">Bar = subject-wise stack (P · C · B) · tap bar = us din ka detail</div>
  </div>`;
}
window.plSetRange=v=>{plRange=v;const el=document.getElementById('plChart');if(el)el.outerHTML=practiceChartHTML();else render()};

function calendarView(){
  title('Study Calendar');
  const y=calendarCursor.getFullYear(),m=calendarCursor.getMonth(),mk=calMonthKey(y,m);
  const first=new Date(y,m,1),offset=first.getDay(),days=new Date(y,m+1,0).getDate();
  const cells=[];for(let i=0;i<offset;i++)cells.push('<div class="cal-empty"></div>');
  let monthCount=0;
  for(let d=1;d<=days;d++){
    const iso=calISO(y,m,d),ev=calEventsFor(iso),counts={};ev.forEach(e=>{const k=(e.kind==='test'&&e.done)?'testdone':e.kind;counts[k]=(counts[k]||0)+1});monthCount+=ev.length;
    cells.push(`<button type="button" class="cal-day cal-cube ${calDayClass(iso)}${iso===calendarSelected?' is-selected':''}${iso===today()?' is-today':''}" onclick="selectCalendarDate('${iso}');calOpenDayModal('${iso}')"><span class="cal-day-num">${d}</span><span class="cal-dots">${Object.keys(counts).slice(0,4).map(k=>`<i class="dot-${k}"></i>`).join('')}${chCalDot(iso)}</span>${ev.length?`<small>${ev.length}</small>`:''}</button>`);
  }
  const selectedEvents=calEventsFor(calendarSelected);
  const mSessions=(db.sessions||[]).filter(x=>x.date&&x.date.slice(0,7)===mk);
  const studyMins=mSessions.reduce((a,x)=>a+(+x.minutes||0),0);
  const mTasks=(db.tasks||[]).filter(x=>x.date&&x.date.slice(0,7)===mk);
  const doneTasks=mTasks.filter(x=>x.done).length,totalTasks=mTasks.length;
  const activeDays=new Set(mSessions.filter(x=>x.minutes>0).map(x=>x.date)).size;
  const upcoming=(db.upcomingTests||[]).filter(t=>t.date>=today()).sort((a,b)=>a.date.localeCompare(b.date))[0];
  const timeline=selectedEvents.length?selectedEvents.map(e=>`<div class="cal-event k-${e.kind}${e.done?' is-done':''}"><span class="cal-event-mark dot-${e.kind}"></span><div class="cal-event-copy"><b>${esc(e.label)}</b><small>${esc(e.sub)}</small>${e.kind==='study'?calSessList(e.sessions):''}</div>${e.kind==='mission'?`<label class="cal-check"><input type="checkbox" ${e.done?'checked':''} onchange="toggleTask('${e.id}',this.checked)"><span>${e.done?'Done':'Done?'}</span></label>`:''}${e.kind==='mission'&&!e.done?`<button class="icon-btn" type="button" title="Reschedule" onclick="openCalendarRescheduleForm('${e.id}')">↗</button>`:''}${e.kind==='personal'?`<button class="icon-btn" type="button" title="Remove" onclick="deleteCalendarEvent('${e.id}')">×</button>`:''}</div>`).join(''):'<div class="cal-empty-state">No events for this date. Keep it light, or plan something new ✦</div>';
  const filt=(v,l)=>`<option value="${v}" ${calendarFilter===v?'selected':''}>${l}</option>`;
  const sel=new Date(calendarSelected+'T12:00:00'),mon=new Date(sel);mon.setDate(sel.getDate()-((sel.getDay()+6)%7));
  const week=Array.from({length:7},(_,i)=>{const day=new Date(mon);day.setDate(mon.getDate()+i);const iso=calISO(day.getFullYear(),day.getMonth(),day.getDate());const ev=(db.tasks||[]).filter(t=>t.date===iso);return `<button type="button" class="cal-week-day ${iso===calendarSelected?'active':''}" onclick="selectCalendarDate('${iso}')"><small>${day.toLocaleDateString('en-IN',{weekday:'short'})}</small><b>${day.getDate()}</b><span>${ev.filter(t=>t.done).length}/${ev.length}</span></button>`}).join('');
  const hb=new Date(today()+'T12:00:00');
  const heat=Array.from({length:84},(_,i)=>{const dt=new Date(hb);dt.setDate(hb.getDate()-(83-i));const iso=calISO(dt.getFullYear(),dt.getMonth(),dt.getDate());const mins=(db.sessions||[]).filter(x=>x.date===iso).reduce((a,x)=>a+(+x.minutes||0),0);const level=mins===0?0:mins<30?1:mins<90?2:mins<180?3:4;return `<span class="heat-${level}" title="${iso}: ${mins} minutes" onclick="selectCalendarDate('${iso}')"></span>`}).join('');return `<div class="cal-hero"><div><div class="eyebrow">PLAN WITH PURPOSE</div><h2>Your Study Timeline</h2><p>One calendar for missions, revisions, tests and study progress.</p><button type="button" class="btn secondary mini" style="margin-top:10px" onclick="openDayStartSetting()">⏰ Day resets at ${igFmtClock(igDayStartMin())}</button></div><div class="cal-hero-glow">✦</div></div>
  <div class="cal-stats stats">${stat('STUDY TIME',Math.floor(studyMins/60)+'h '+studyMins%60+'m','Recorded this month')}${stat('MISSIONS',doneTasks+'/'+totalTasks,'Completed this month')}${stat('ACTIVE DAYS',activeDays,'Days with study sessions')}${stat('NEXT TEST',upcoming?`${Math.max(0,daysBetween(today(),upcoming.date))}d`:'—',upcoming?esc(upcoming.name):'No upcoming test')}</div>
  ${calAlertsHTML()}<div class="cal-layout"><section class="card cal-month-card"><div class="cal-toolbar"><button class="icon-btn" onclick="shiftCalendarMonth(-1)" aria-label="Previous month">‹</button><div><h3>${calMonthLabel(calendarCursor)}</h3><small>${monthCount} scheduled items</small></div><button class="icon-btn" onclick="shiftCalendarMonth(1)" aria-label="Next month">›</button><button class="btn secondary mini" onclick="goCalendarToday()">Today</button></div>
  <div class="cal-weekdays">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>`<span>${x}</span>`).join('')}</div><div class="cal-grid">${cells.join('')}</div>
  <div class="cal-legend"><span><i class="dot-mission"></i>Missions</span><span><i class="dot-revision"></i>Revisions</span><span><i class="dot-test"></i>Tests</span><span><i class="dot-study"></i>Study</span><span><i class="dot-personal"></i>Personal</span></div></section>
  <section class="card cal-agenda"><div class="cal-agenda-head"><div><div class="eyebrow">DAILY TIMELINE</div><h3>${dateText(calendarSelected)}</h3></div><div class="actions" style="gap:6px"><button class="btn mini" onclick="openCalendarMissionForm()">＋ Mission</button><button class="btn secondary mini" onclick="openCalendarEventForm()">＋ Event</button></div></div>
  ${calDayReport(calendarSelected)}
  ${calDaySummary(calendarSelected)}
  <div class="cal-filter"><select onchange="setCalendarFilter(this.value)">${filt('all','All events')}${filt('mission','Missions')}${filt('revision','Revisions')}${filt('test','Tests')}${filt('study','Study sessions')}${filt('personal','Personal')}</select></div>
  <div id="calEventFormMount"></div><div class="cal-event-list">${timeline}</div></section></div>
  ${pcCardHTML()}
  <div class="cal-two">${calTrendCard()}${calWindowCard()}</div>
  <section class="card cal-insights"><div class="section-head"><h3>Consistency Heatmap</h3><small>STUDY MINUTES · LAST 12 WEEKS · TAP A DAY</small></div><div class="cal-heatmap">${heat}</div><div class="cal-heat-labels"><span>Less</span><span>More</span></div></section>
  <section class="card cal-weekly"><div class="section-head"><h3>Weekly Planner</h3><small>WEEK OF ${shortDate(calISO(mon.getFullYear(),mon.getMonth(),mon.getDate())).toUpperCase()} · MISSIONS</small></div><div class="cal-week-strip">${week}</div></section>`;
}
function calMount(html){const mount=document.getElementById('calEventFormMount');if(mount){mount.innerHTML=html;const f=mount.querySelector('input,select');if(f&&f.focus)try{f.focus({preventScroll:true})}catch(_){}}}
const calCancel='<button type="button" class="btn secondary mini" onclick="document.getElementById(\'calEventFormMount\').innerHTML=\'\'">Cancel</button>';
window.selectCalendarDate=iso=>{calendarSelected=iso;calendarCursor=new Date(+iso.slice(0,4),+iso.slice(5,7)-1,1);calRender()};
window.shiftCalendarMonth=delta=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+delta,1);calRender()};
window.goCalendarToday=()=>{calendarSelected=today();const n=igNow();calendarCursor=new Date(n.getFullYear(),n.getMonth(),1);calRender()};
window.setCalendarFilter=v=>{calendarFilter=v;calRender()};
window.setCalTrend=v=>{calTrendMode=v;calRender()};
window.setCalWin=n=>{calWinDays=n;calRender()};
window.openCalendarRescheduleForm=id=>{
  const t=(db.tasks||[]).find(x=>x.id===id);if(!t||t.done)return;
  calMount(`<form class="cal-add-form" onsubmit="saveCalendarReschedule(event,'${id}')"><b>Reschedule: ${esc(t.text||'Mission')}</b><input name="date" type="date" required min="${today()}" value="${esc(calendarSelected<today()?today():calendarSelected)}"><div class="actions"><button class="btn mini">Move mission</button>${calCancel}</div></form>`);
};
window.saveCalendarReschedule=(e,id)=>{
  e.preventDefault();const t=(db.tasks||[]).find(x=>x.id===id);if(!t||t.done)return;
  const next=e.target.date.value;if(!/^\d{4}-\d{2}-\d{2}$/.test(next))return toast('Valid date chuno.');
  t.date=next;if(t.reminderAt){t.reminderAt=null;t.reminded=false}
  calendarSelected=next;calendarCursor=new Date(+next.slice(0,4),+next.slice(5,7)-1,1);
  save();calRender();toast('Mission moved to '+shortDate(next)+' ✦');
};
window.deleteCalendarEvent=id=>{if(!confirm('Ye calendar event remove karna hai?'))return;db.calendarEvents=(db.calendarEvents||[]).filter(x=>x.id!==id);save();calRender();toast('Calendar event removed.')};
window.openCalendarEventForm=()=>{
  calMount(`<form class="cal-add-form" onsubmit="saveCalendarEvent(event)"><b>New calendar event</b><input name="title" required maxlength="90" placeholder="Event / study target"><input name="date" type="date" required value="${esc(calendarSelected)}"><input name="note" maxlength="120" placeholder="Note (optional)"><div class="actions"><button class="btn mini">Save event</button>${calCancel}</div></form>`);
};
window.saveCalendarEvent=e=>{
  e.preventDefault();const f=e.target;if(!f.title.value.trim())return;
  db.calendarEvents=Array.isArray(db.calendarEvents)?db.calendarEvents:[];
  db.calendarEvents.push({id:crypto.randomUUID(),title:f.title.value.trim(),date:f.date.value,note:f.note.value.trim()});
  calendarSelected=f.date.value;calendarCursor=new Date(+calendarSelected.slice(0,4),+calendarSelected.slice(5,7)-1,1);
  save();calRender();toast('Event added to calendar ✦');
};
window.openCalendarMissionForm=()=>{
  const subs=['Physics','Chemistry','Biology','General'].map(s=>`<option>${s}</option>`).join('');
  calMount(`<form class="cal-add-form" onsubmit="saveCalendarMission(event)"><b>Plan a mission</b><input name="text" required maxlength="120" placeholder="e.g. Electrostatics: 30 MCQ + revision"><input name="date" type="date" required min="${today()}" value="${esc(calendarSelected<today()?today():calendarSelected)}"><div class="form-grid"><select name="subject">${subs}</select><select name="difficulty"><option value="easy">Easy</option><option value="medium" selected>Medium</option><option value="hard">Hard</option></select></div><div class="actions"><button class="btn mini">Add mission</button>${calCancel}</div></form>`);
};
window.saveCalendarMission=e=>{
  e.preventDefault();const f=e.target,text=f.text.value.trim(),date=f.date.value;
  if(!text||!/^\d{4}-\d{2}-\d{2}$/.test(date))return;
  if(date<today())return toast('Past date me mission add nahi hota.');
  const type=(typeof suggestMissionType==='function'&&suggestMissionType(text))||'Practice';
  db.tasks.push({id:crypto.randomUUID(),date,stage:'today',text,subject:f.subject.value,missionType:type,difficulty:f.difficulty.value,done:false});
  calendarSelected=date;calendarCursor=new Date(+date.slice(0,4),+date.slice(5,7)-1,1);
  save();calRender();toast('Mission planned for '+shortDate(date)+' ✦');
};

/* ---- custom day start (default 12:00 AM) ---- */
window.closeDayStartSetting=()=>{const m=document.getElementById('igDayModal');if(m)m.remove()};
window.setDayStartInput=min=>{const i=document.getElementById('igDayTime');if(i){i.value=String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0');igDayPreview()}};
function igDayPreview(){
  const i=document.getElementById('igDayTime'),p=document.getElementById('igDayPreview');if(!i||!p)return;
  const [h,m]=(i.value||'00:00').split(':').map(Number),mins=(h||0)*60+(m||0);
  p.textContent=mins===0?'Din raat 12:00 AM par badlega (default).':`Din ${igFmtClock(mins)} par badlega. Uske pehle ka study pichhle din me judega.`;
}
window.openDayStartSetting=()=>{
  closeDayStartSetting();
  const cur=igDayStartMin(),presets=[[0,'12 AM · default'],[120,'2 AM'],[180,'3 AM'],[240,'4 AM'],[300,'5 AM'],[360,'6 AM']];
  const d=document.createElement('div');d.id='igDayModal';d.className='ig-modal';
  d.onclick=e=>{if(e.target===d)closeDayStartSetting()};
  d.innerHTML=`<div class="ig-modal-card" role="dialog" aria-modal="true" aria-label="Day reset time"><h3>⏰ Din kab badle?</h3><p class="muted" style="font-size:11px;line-height:1.55;margin:6px 0 12px">Agar tum raat 1–2 baje tak padhte ho, to yahan time set karo (jaise 4 AM). Tab tak ka study, timer, missions aur streak usi din me gine jayenge. Default: raat 12 baje.</p><div class="ig-chips">${presets.map(p=>`<button type="button" class="btn ${p[0]===cur?'':'secondary'} mini" onclick="setDayStartInput(${p[0]})">${p[1]}</button>`).join('')}</div><label class="muted" style="font-size:10px;letter-spacing:.08em;display:block;margin:12px 0 4px">CUSTOM TIME</label><input type="time" id="igDayTime" value="${String(Math.floor(cur/60)).padStart(2,'0')}:${String(cur%60).padStart(2,'0')}" oninput="igDayPreview()"><p id="igDayPreview" class="muted" style="font-size:10px;margin:8px 0 12px"></p><div class="actions" style="gap:8px"><button type="button" class="btn" onclick="saveDayStart()">Save</button><button type="button" class="btn secondary" onclick="closeDayStartSetting()">Cancel</button></div></div>`;
  document.body.appendChild(d);igDayPreview();
};
window.saveDayStart=()=>{
  const i=document.getElementById('igDayTime');if(!i)return;
  const [h,m]=(i.value||'00:00').split(':').map(Number),mins=(h||0)*60+(m||0);
  if(!(mins>=0&&mins<=720))return toast('0:00 se 12:00 ke beech ka time chuno.');
  db.settings=db.settings||{};db.settings.dayStartMin=mins;
  try{localStorage.setItem('igris-daystart',String(mins))}catch(_){}
  igSetDayStartCache(mins);
  calendarSelected=today();const n=igNow();calendarCursor=new Date(n.getFullYear(),n.getMonth(),1);
  save();closeDayStartSetting();render();
  toast(mins===0?'Din ab raat 12 baje badlega ✅':'Din ab '+igFmtClock(mins)+' par badlega ✅');
};

/* ===================== CHALLENGES (study + habits) ===================== */
const CH_DAY_XP=15;
const CH_STREAK_XP={7:30,14:60,21:100,30:150,45:200,60:300};
const CH_M={
  focus_hours:{emoji:'⏱',label:'Focus hours',unit:'h',auto:1,def:5,note:'Focus timer + Cam Study + Practice Timer — sab apne aap judta hai'},
  deep_blocks:{emoji:'🧠',label:'Deep focus blocks',unit:'blocks',auto:1,def:3,note:'Ek session ≥ block minutes = 1 block (phone/break ke bina)'},
  questions:{emoji:'🎯',label:'Questions solved',unit:'Qs',auto:1,def:100,note:'Practice Timer + Practice Log + Quiz + sessions se auto'},
  accuracy:{emoji:'✅',label:'Accuracy (Practice Timer)',unit:'%',auto:1,def:75,note:'Practice Timer me ✅/❌ mark karne ke baad (min 10 checked Qs)'},
  missions:{emoji:'⚔️',label:'Missions done',unit:'%',auto:1,def:60,note:'Daily Missions ka % complete'},
  mistakes_tagged:{emoji:'🔍',label:'Mistake analysis done',unit:'',auto:1,def:1,note:'Practice Timer ke saare ❌ Qs ka mistake type select ho'},
  check:{emoji:'☑️',label:'Yes/No habit',unit:'',auto:0,def:1,note:'Khud tick karo'},
  number:{emoji:'🔢',label:'Number (manual)',unit:'',auto:0,def:1,note:'Khud number likho (sleep hrs, screen time, push-ups…)'}
};
const chUid=()=>Math.random().toString(36).slice(2,9);
function chNewRule(metric,o){o=o||{};const m=CH_M[metric];return{id:chUid(),metric,label:o.label||m.label,target:o.target!==undefined?o.target:m.def,op:o.op||'>=',unit:o.unit!==undefined?o.unit:m.unit,blockMin:o.blockMin||50,proof:!!o.proof}}
const CH_TPL=[
  {key:'sprint',emoji:'📚',short:'Study Sprint',name:'Study Sprint',days:15,allowed:1,desc:'Focus + questions + accuracy + mistake analysis + revision — NEET result-makers.',rules:()=>[chNewRule('focus_hours',{target:6}),chNewRule('questions',{target:120}),chNewRule('accuracy',{target:75}),chNewRule('mistakes_tagged'),chNewRule('check',{label:'Pichle din ka revision (30 min)'})]},
  {key:'discipline',emoji:'🔥',short:'30-Day Discipline',name:'30 Days Discipline',days:30,allowed:3,desc:'Roz focus + missions + time pe sona. Streak banane ke liye.',rules:()=>[chNewRule('focus_hours',{target:5}),chNewRule('missions',{target:60}),chNewRule('check',{label:'Raat ko time pe soya'})]},
  {key:'qmachine',emoji:'🎯',short:'Question Machine',name:'Question Machine',days:15,allowed:2,desc:'Practice volume + accuracy. Practice Timer se auto track.',rules:()=>[chNewRule('questions',{target:120}),chNewRule('accuracy',{target:75}),chNewRule('mistakes_tagged'),chNewRule('check',{label:'Galat sawal dobara solve kiye'})]},
  {key:'detox',emoji:'📵',short:'Dopamine Detox',name:'Dopamine Detox',days:21,allowed:2,desc:'Reels/shorts band, phone-free study window, screen time control.',rules:()=>[chNewRule('check',{label:'Zero Reels / Shorts / junk content'}),chNewRule('check',{label:'Subah ke pehle 60 min phone nahi'}),chNewRule('check',{label:'Study ke time phone dusre room me'}),chNewRule('number',{label:'Total screen time',target:90,op:'<=',unit:'min',proof:true})]},
  {key:'rhythm',emoji:'🌙',short:'Sleep Rhythm',name:'Sleep & Wake Rhythm',days:21,allowed:2,desc:'Fix wake/sleep time, 7–7.5 hr neend, subah freshness.',rules:()=>[chNewRule('check',{label:'Fix time pe uthha'}),chNewRule('check',{label:'Fix time pe soya'}),chNewRule('number',{label:'Neend (hours)',target:7,op:'>=',unit:'hr'}),chNewRule('number',{label:'Subah freshness (1–10)',target:7,op:'>=',unit:'/10'})]},
  {key:'fitness',emoji:'💪',short:'Fitness & Stamina',name:'Fitness & Stamina',days:30,allowed:4,desc:'Daily movement + clean fuel — lambe baithne ki stamina ke liye.',rules:()=>[chNewRule('check',{label:'30 min movement / workout'}),chNewRule('check',{label:'Clean fuel (no junk / late-night heavy)'}),chNewRule('number',{label:'Paani (glass)',target:8,op:'>=',unit:'glass'})]},
  {key:'custom',emoji:'✨',short:'Custom',name:'',days:15,allowed:1,desc:'Apne rules khud banao.',rules:()=>[chNewRule('focus_hours',{target:4})]}
];
const CH_TIPS=[
  {cat:'Study',emoji:'🧠',title:'Deep Focus Blocks (50 / 90 min)',body:'Bina phone, notification ya break ke 50 ya 90 minute ka ek block. 90 min tak brain peak focus me rehta hai (ultradian rhythm). Block ke baad 10–15 min ka break. Challenge me "Deep focus blocks" rule lagao.',m:['focus_hours','deep_blocks']},
  {cat:'Practice',emoji:'⚖️',title:'30 / 70 Rule',body:'30% reading/lectures aur 70% question solving sabse best maana jata hai. Sirf padhne se nahi, sawal lagane se yaad rehta hai. Roz ke Qs ka target rakho aur accuracy 75%+ rakho.',m:['questions','accuracy']},
  {cat:'Revision',emoji:'🔁',title:'Spaced Repetition: 1 · 3 · 7 · 21',body:'Aaj jo padha use 1st, 3rd, 7th aur 21st din revise karo. Bina revision ke brain 24 ghante me ~70% bhool jata hai (Forgetting Curve). Subah 30 min ka "pichle din ka revision" rule add karo.',m:[]},
  {cat:'Practice',emoji:'🔍',title:'Mistake Notebook — reason likho',body:'Galat sawal ka reason: Silly mistake, Conceptual ya Other? Practice Timer me ❌ ke baad type select karo — wo Mistake Hunter me bhi chala jata hai. "Mistake analysis done" rule isi se auto tick hota hai.',m:['mistakes_tagged']},
  {cat:'Strategy',emoji:'📅',title:'7 din vs 15 din — kya lein?',body:'7 din: sirf 1–2 weak / high-weightage subject pe jao; 7 din me sab chhoone se kuch solid nahi hota.\n15 din: "2 + 1" formula — 2 Main subjects (roz concepts + 100–120 Qs) aur 1 Revision subject (purane notes + 30–40 PYQs).',m:[]},
  {cat:'Habit',emoji:'📵',title:'Dopamine & Screen Control',body:'• Zero Reels/Shorts (0 minute)\n• 7 ghante ka phone-free study window\n• Subah uthte hi pehle 60 min scroll nahi\n• Sone se 1 ghanta pehle phone nahi\n• 10 min quiet time (bina input ke)\nTrack karo: screen time kitna hua aur junk content kiya ya nahi.',m:[]},
  {cat:'Habit',emoji:'🌙',title:'Fixed Sleep–Wake (Exam-day brain tuning)',body:'Roz ek hi time pe sona aur uthna (7–7.5 ghante). Apne exam slot par bina lete aur bina neend ke active rehna practice karo. Track: sone/uthne ka time + uthne ke 15 min baad freshness (1–10).',m:[]},
  {cat:'Body',emoji:'💪',title:'Stamina & Sitting Endurance',body:'Din me 30 min movement (brisk walk / stretching / halka workout) — brain me oxygen aur blood flow. Clean fuel: zyada sugar, junk aur late-night heavy khana avoid karo, warna din me aalas aur brain fog aata hai.',m:[]},
  {cat:'Strategy',emoji:'🎯',title:'Roz ke 5 numbers',body:'Raat ko sirf ye 5 dekho: ① Deep focus blocks ② Question count ③ Accuracy (>75%) ④ Mistake analysis ⑤ Revision done. Yehi 5 cheezein NEET me result banati hain.',m:[]},
  {cat:'Strategy',emoji:'🧩',title:'Ek saath 2–3 challenge hi',body:'Zyada challenges = focus bikhar jata hai. Pehle 1 study + 1 habit challenge lo. Rules measurable rakho (number ya yes/no). Allowed misses 1–3 rakho — "never miss twice": ek din chhoot jaye to agla din zaroor.',m:[]},
  {cat:'App',emoji:'⚙️',title:'Auto-tracking kaise hoti hai?',body:'Focus timer, Cam Study aur Practice Timer ke minutes/questions challenge me apne aap judte hain. Practice Timer me Final save karne se pehle ✅/❌ mark aur mistake type bhar do — accuracy aur mistake analysis rules tabhi tick honge.',m:[]},
  {cat:'App',emoji:'🏆',title:'XP kaise milta hai?',body:`Har complete din +${CH_DAY_XP} XP (app ke XP me judta hai). Streak bonus: 7 din +30, 14 din +60, 21 din +100, 30 din +150. Challenge clear hone par bonus, aur bina miss ke clear karne par +100. Badges ke +25 XP alag.`,m:[]}
];
const CH_BADGES=[
  {id:'first',emoji:'🚀',name:'Pehla Kadam',desc:'Pehla challenge banao',t:1,v:o=>o.created},
  {id:'win1',emoji:'✅',name:'First Win',desc:'Ek din ka target poora karo',t:1,v:o=>o.done},
  {id:'s7',emoji:'🔥',name:'7-Day Fire',desc:'7 din ki streak',t:7,v:o=>o.best},
  {id:'s21',emoji:'⚡',name:'21-Day Habit',desc:'21 din ki streak',t:21,v:o=>o.best},
  {id:'s30',emoji:'👑',name:'30-Day King',desc:'30 din ki streak',t:30,v:o=>o.best},
  {id:'clear1',emoji:'🏆',name:'Challenge Cleared',desc:'Ek challenge poora clear karo',t:1,v:o=>o.comp},
  {id:'clear3',emoji:'🎖️',name:'Serial Finisher',desc:'3 challenges clear karo',t:3,v:o=>o.comp},
  {id:'perfect',emoji:'💎',name:'Perfect Run',desc:'Ek bhi miss ke bina challenge clear',t:1,v:o=>o.perfect},
  {id:'hrs100',emoji:'⏱',name:'100 Focus Hours',desc:'Challenge dino me 100 ghante focus',t:100,v:o=>Math.round(o.hours)},
  {id:'qs1000',emoji:'🎯',name:'1000 Qs Club',desc:'Challenge dino me 1000 questions',t:1000,v:o=>o.qs},
  {id:'mist7',emoji:'🔍',name:'Mistake Slayer',desc:'7 din mistake analysis complete',t:7,v:o=>o.mist}
];

let chTab='home',chDate=null,chOpen=null,chDraft=null,chFilter='active',chTrackId=null,chMonth=null,chCalSel=null,chLast=0;
const chMemo=new Map();
const chList=()=>{if(!Array.isArray(db.challenges))db.challenges=[];return db.challenges};
function chAdd(d,n){const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return dateKeyFromDate(x)}
function chDates(ch){const a=[];for(let d=ch.start,g=0;d<=ch.end&&g<400;d=chAdd(d,1),g++)a.push(d);return a}

/* ---- evaluate one rule on one date ---- */
function chQtOn(date){let c=0,w=0,wt=0,sets=0;(db.qtSessions||[]).filter(r=>r.date===date).forEach(r=>{sets++;(r.items||[]).forEach(i=>{if(i.st==='c')c++;else if(i.st==='w'){w++;if(i.mt)wt++}})});return{c,w,wt,sets}}
function chRuleEval(ch,ru,date){
  const m=ru.metric,tg=Number(ru.target)||0,lg=(((ch.log||{})[date]||{}).v)||{};
  // Per-rule tracking mode. Older challenges with a global tick mode remain compatible,
  // unless a rule has explicitly been switched to auto.
  const isTick=ru.metric==='check'||ru.mode==='tick'||(ru.mode!=='auto'&&ch.mode==='tick');
  if(isTick){const val=!!lg[ru.id],pass=val;return{rule:ru,val,pass,text:pass?'Done ✓':'Tick karo',short:pass?'✓':'–',pct:pass?1:0,has:true}}
  let val=0,pass=false,text='',short='',pct=0,has=true;
  if(m==='focus_hours'){const mins=Math.round(calHoursOn(date)*60);val=mins/60;pass=mins>=Math.round(tg*60);text=`${(mins/60).toFixed(1)}h / ${tg}h`;short=(mins/60).toFixed(1)+'h';pct=tg?mins/(tg*60):0}
  else if(m==='deep_blocks'){const bm=Number(ru.blockMin)||50;val=(db.sessions||[]).filter(x=>x.date===date&&(+x.minutes||0)>=bm).length;pass=val>=tg;text=`${val} / ${tg} blocks (${bm}+ min)`;short=String(val);pct=tg?val/tg:0}
  else if(m==='questions'){val=calQuestionsOn(date);pass=val>=tg;text=`${val} / ${tg} Qs`;short=String(val);pct=tg?val/tg:0}
  else if(m==='accuracy'){const q=chQtOn(date),att=q.c+q.w;val=att?Math.round(q.c/att*100):0;pass=att>=10&&val>=tg;text=att?`${val}% · ${att} Qs checked (target ${tg}%)`:'Practice Timer set + ✅/❌ marks chahiye (min 10 Qs)';short=att?val+'%':'–';pct=att?Math.min(1,val/(tg||1)):0;has=att>0}
  else if(m==='missions'){const p=dayTasksProgress(date);val=Math.round(p.pct*100);pass=p.total>0&&val>=tg;text=p.total?`${p.done}/${p.total} missions (${val}%) · target ${tg}%`:'Aaj koi mission nahi';short=p.total?val+'%':'–';pct=p.total?Math.min(1,val/(tg||1)):0;has=p.total>0}
  else if(m==='mistakes_tagged'){const q=chQtOn(date);val=q.wt;pass=q.sets>0&&q.w===q.wt;text=q.sets?(q.w?`${q.wt}/${q.w} wrong Qs ka type select`:'Koi wrong nahi — set done ✓'):'Practice Timer set nahi hua';short=q.sets?(pass?'✓':q.wt+'/'+q.w):'–';pct=q.sets?(q.w?q.wt/q.w:1):0;has=q.sets>0}
  else if(m==='check'){val=!!lg[ru.id];pass=val;text=val?'Done ✓':'Tick karo';short=val?'✓':'–';pct=val?1:0}
  else{const raw=lg[ru.id];has=raw!==undefined&&raw!==''&&raw!==null;val=has?Number(raw):0;const le=ru.op==='<=';pass=has&&(le?val<=tg:val>=tg);const u=ru.unit||'';text=has?`${val} ${u} (${le?'≤':'≥'} ${tg})`:`Number likho (${le?'≤':'≥'} ${tg} ${u})`;short=has?String(val):'–';pct=has?(le?(val<=tg?1:(val?tg/val:0)):Math.min(1,val/(tg||1))):0}
  return{rule:ru,val,pass,text,short,pct:Math.max(0,Math.min(1,pct||0)),has};
}
function chDay(ch,date){
  const k=ch.id+'|'+date,hit=chMemo.get(k);if(hit)return hit;
  const rows=(ch.rules||[]).map(r=>chRuleEval(ch,r,date)),passed=rows.filter(r=>r.pass).length,total=rows.length;
  const res={rows,passed,total,done:total>0&&passed===total,pct:total?passed/total:0};
  chMemo.set(k,res);return res;
}
function chDayStatus(ch,d,t){
  if((ch.pauseDays||{})[d])return 'paused';
  if(d>t)return 'future';
  const r=chDay(ch,d);
  if(r.done)return 'done';
  if(d===t)return 'today';
  return r.passed>0?'partial':'missed';
}
function chStats(ch){
  const t=today(),dates=chDates(ch);let done=0,missed=0,run=0,best=0,hours=0,qs=0,active=0;
  dates.forEach(d=>{
    const s=chDayStatus(ch,d,t);if(s==='paused'||s==='future')return;
    active++;hours+=calHoursOn(d);qs+=calQuestionsOn(d);
    if(s==='done'){done++;run++;if(run>best)best=run}
    else if(s==='today'){}
    else{missed++;run=0}
  });
  const dayNo=Math.min(ch.days,Math.max(1,active));
  return{done,missed,streak:run,best,hours,qs,active,dayNo,pct:ch.days?Math.round(done/ch.days*100):0,left:Math.max(0,ch.days-done),over:missed>(ch.allowed||0)};
}
function chActiveOn(d){return chList().filter(c=>c.status==='active'&&c.start<=d&&c.end>=d&&!(c.pauseDays||{})[d])}
function chCoverOn(d){return chList().filter(c=>['active','completed','failed','upcoming'].includes(c.status)&&c.start<=d&&c.end>=d&&!(c.pauseDays||{})[d])}

/* ---- XP + lifecycle ---- */
function chRevoke(ch,date){
  const key='ch:'+ch.id+':'+date,amt=ch.xpDays[date];
  if((db.xpHistory||[]).some(h=>h.taskId===key&&h.amount>0))removeXpForTask(key);else if(amt)addXp(-amt,'Challenge day undone',{name:ch.name});
  delete ch.xpDays[date];
}
function chFinish(ch){
  const s=chStats(ch),passed=s.missed<=(ch.allowed||0);
  ch.status=passed?'completed':'failed';ch.finishedAt=Date.now();
  ch.result={done:s.done,missed:s.missed,best:s.best,hours:Math.round(s.hours*10)/10,qs:s.qs,passed};
  if(passed){
    const b=ch.days*3;ch.xpBonus.complete=b;addXp(b,'🏆 Challenge clear · '+ch.name,{name:ch.name});
    if(s.missed===0){ch.xpBonus.perfect=100;addXp(100,'💎 Perfect run · '+ch.name,{name:ch.name})}
    try{playSfx('sparkle')}catch(_){}
    toast('🏆 Challenge complete: '+ch.name+'!');
  }else toast('Challenge khatam: '+ch.name+' — '+s.done+'/'+ch.days+' din. Dobara try karo 💪');
  return true;
}
function chTotals(){
  const list=chList(),t=today(),dateSet=new Set();let best=0,mist=0,done=0,comp=0,perfect=0;
  list.forEach(ch=>{
    const s=chStats(ch);best=Math.max(best,s.best);done+=s.done;
    if(ch.status==='completed'){comp++;if(s.missed===0)perfect++}
    chDates(ch).forEach(d=>{if(d<=t&&!(ch.pauseDays||{})[d])dateSet.add(d)});
    const mr=(ch.rules||[]).find(r=>r.metric==='mistakes_tagged');
    if(mr)chDates(ch).forEach(d=>{if(d<=t&&!(ch.pauseDays||{})[d]){const row=chDay(ch,d).rows.find(x=>x.rule.id===mr.id);if(row&&row.pass&&chQtOn(d).sets>0)mist++}});
  });
  let hours=0,qs=0;dateSet.forEach(d=>{hours+=calHoursOn(d);qs+=calQuestionsOn(d)});
  return{created:list.length,done,best,comp,perfect,hours,qs,mist};
}
function chBadgeCheck(){
  const tot=chTotals();db.chBadges=db.chBadges||{};let ch=false;
  CH_BADGES.forEach(b=>{if(!db.chBadges[b.id]&&b.v(tot)>=b.t){db.chBadges[b.id]=Date.now();ch=true;toast('🎖 Badge unlocked: '+b.emoji+' '+b.name);addXp(25,'🎖 Badge · '+b.name)}});
  return ch;
}
function chReconcile(force){
  const nowMs=Date.now();if(!force&&nowMs-chLast<3000)return;chLast=nowMs;
  const list=chList();if(!list.length)return;
  chMemo.clear();
  const t=today();let changed=false;
  list.forEach(ch=>{
    ch.xpDays=ch.xpDays||{};ch.xpBonus=ch.xpBonus||{};ch.pauseDays=ch.pauseDays||{};ch.log=ch.log||{};
    if(ch.status==='upcoming'&&ch.start<=t){ch.status='active';changed=true}
    if(ch.status!=='active')return;
    const last=ch.end<t?ch.end:t;let run=0;
    for(let d=ch.start,g=0;d<=last&&g<400;d=chAdd(d,1),g++){
      if(ch.pauseDays[d])continue;
      if(chDay(ch,d).done){
        run++;
        if(!ch.xpDays[d]){ch.xpDays[d]=CH_DAY_XP;addXp(CH_DAY_XP,'Challenge · '+ch.name+' · Day '+(daysBetween(ch.start,d)+1),{taskId:'ch:'+ch.id+':'+d,name:ch.name});changed=true}
        const bx=CH_STREAK_XP[run];if(bx&&!ch.xpBonus['s'+run]){ch.xpBonus['s'+run]=bx;addXp(bx,'🔥 '+run+'-day streak · '+ch.name,{name:ch.name});changed=true}
      }else{
        if(ch.xpDays[d]){chRevoke(ch,d);changed=true}
        if(d<t)run=0;
      }
    }
    if(ch.end<t&&chFinish(ch))changed=true;
  });
  try{if(chBadgeCheck())changed=true}catch(e){console.warn('badge',e)}
  if(changed)save();
}
function chTotalXp(){let x=0;chList().forEach(c=>{Object.values(c.xpDays||{}).forEach(v=>x+=v);Object.values(c.xpBonus||{}).forEach(v=>x+=v)});x+=Object.keys(db.chBadges||{}).length*25;return x}
function chLevel(xp){return{lv:1+Math.floor(xp/200),next:200-(xp%200),pct:Math.round((xp%200)/2)}}

/* ---- calendar integration (Study Calendar) ---- */
function chCalDot(iso){try{return chCoverOn(iso).length?'<i class="dot-challenge"></i>':''}catch(_){return ''}}
function chCalReportLine(date){
  try{
    const t=today(),cov=chCoverOn(date).filter(c=>c.status!=='upcoming'||c.start<=date);if(!cov.length)return '';
    const parts=cov.map(c=>{const s=chDayStatus(c,date,t),r=chDay(c,date);const ic=s==='done'?'✅':s==='future'?'⏳':s==='today'?'⏳':s==='partial'?'🟡':'❌';return `${ic} ${esc(c.name)} (${r.passed}/${r.total})`});
    return `<div class="cal-rep-line">🏆 Challenges: ${parts.join(' · ')}</div>`;
  }catch(_){return ''}
}

/* ---- styles ---- */
(function(){if(document.getElementById('chxStyle'))return;const st=document.createElement('style');st.id='chxStyle';st.textContent=`
.chx-tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin-bottom:6px;scrollbar-width:none}
.chx-tabs::-webkit-scrollbar{display:none}
.chx-tab,.chx-chip{flex:0 0 auto;border:1px solid var(--line);background:transparent;color:inherit;border-radius:999px;padding:7px 13px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;font-family:inherit}
.chx-chip{padding:5px 11px;font-size:11px}
.chx-tab.on,.chx-chip.on{background:var(--ch-a,#8b5cf6);border-color:var(--ch-a,#8b5cf6);color:#fff}
.chx-card{margin-bottom:12px}
.chx-head{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}
.chx-rule{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line)}
.chx-rule:last-of-type{border-bottom:0}
.chx-rl{font-size:13px;font-weight:700}
.chx-ok{color:#22c55e;font-weight:800}.chx-no{opacity:.5}
.chx-num{width:84px;padding:7px 9px;border-radius:10px;border:1px solid var(--line);background:transparent;color:inherit;font-size:13px;font-family:inherit}
.chx-in{width:100%;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:transparent;color:inherit;font-size:13px;font-family:inherit;box-sizing:border-box}
.chx-note{width:100%;margin-top:10px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:transparent;color:inherit;font-size:12px;font-family:inherit;box-sizing:border-box}
.chx-win{margin-top:10px;padding:9px 12px;border-radius:12px;background:rgba(34,197,94,.14);border:1px solid rgba(34,197,94,.4);font-size:12px;font-weight:700}
.chx-warn{margin-top:8px;padding:8px 12px;border-radius:12px;background:rgba(245,158,11,.14);border:1px solid rgba(245,158,11,.4);font-size:11px;line-height:1.6}
.chx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:6px;margin:10px 0}
.chx-d{aspect-ratio:1/1;border-radius:9px;border:1px solid var(--line);background:transparent;color:inherit;font-size:11px;font-weight:700;cursor:pointer;padding:0;font-family:inherit}
.chx-d.done{background:#22c55e;border-color:#22c55e;color:#fff}
.chx-d.missed{background:rgba(239,68,68,.28);border-color:rgba(239,68,68,.6)}
.chx-d.partial{background:rgba(245,158,11,.3);border-color:rgba(245,158,11,.7)}
.chx-d.today{outline:2px solid var(--ch-a,#8b5cf6);outline-offset:1px}
.chx-d.future{opacity:.4}.chx-d.paused{background:rgba(100,116,139,.3)}
.chx-d.sel{box-shadow:0 0 0 2px var(--ch-a,#8b5cf6)}
.chx-table{border-collapse:collapse;font-size:11px;min-width:100%}
.chx-table th,.chx-table td{padding:6px 8px;border-bottom:1px solid var(--line);text-align:center;white-space:nowrap}
.chx-table td.p{background:rgba(34,197,94,.16)}.chx-table td.f{background:rgba(239,68,68,.12)}
.chx-datebar{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 12px}
.chx-pill{display:inline-flex;gap:4px;align-items:center;padding:3px 9px;border-radius:999px;border:1px solid var(--line);font-size:11px}
.chx-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.chx-badge{border:1px solid var(--line);border-radius:14px;padding:12px;text-align:center}
.chx-badge.lock{opacity:.55}
.chx-badge b{display:block;font-size:12px;margin-top:4px}
.chx-bars{display:flex;gap:3px;align-items:flex-end;height:54px;margin-top:8px}
.chx-bars i{flex:1;border-radius:3px 3px 0 0;background:var(--ch-a,#8b5cf6);min-height:2px;opacity:.85}
.chx-edit{border:1px solid var(--line);border-radius:12px;padding:10px;margin-bottom:8px}
.chx-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}
.cal-dots i.dot-challenge{background:#f59e0b;width:5px;height:5px;border-radius:50%;display:inline-block}
.chx-wrap{position:relative;isolation:isolate}
.chx-wrap::before{content:"";position:absolute;inset:-24px -12px auto -12px;height:520px;z-index:-1;pointer-events:none;filter:blur(6px);background:radial-gradient(420px 220px at 12% 0,rgba(139,92,246,.30),transparent 70%),radial-gradient(380px 200px at 90% 8%,rgba(236,72,153,.24),transparent 70%),radial-gradient(460px 240px at 50% 55%,rgba(6,182,212,.14),transparent 70%),radial-gradient(300px 180px at 5% 85%,rgba(245,158,11,.12),transparent 70%)}
.chx-tab.on,.chx-chip.on{background:linear-gradient(135deg,#8b5cf6,#ec4899);border-color:transparent;box-shadow:0 0 16px rgba(236,72,153,.45)}
.chx-tab{backdrop-filter:blur(6px)}
.chx-ico{width:42px;height:42px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:21px;flex:0 0 auto}
.chx-hero{display:flex;gap:14px;align-items:center;padding:16px;border-radius:18px;margin-bottom:12px;background:linear-gradient(120deg,rgba(139,92,246,.35),rgba(236,72,153,.28) 55%,rgba(245,158,11,.22));border:1px solid rgba(236,72,153,.45);box-shadow:0 0 34px rgba(139,92,246,.30);animation:chxGlow 4.5s ease-in-out infinite alternate}
.chx-lv{width:60px;height:60px;border-radius:50%;flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:24px;font-weight:800;line-height:1;background:conic-gradient(from 200deg,#f59e0b,#ec4899,#8b5cf6,#f59e0b);color:#fff;box-shadow:0 0 22px rgba(245,158,11,.5)}
.chx-lv small{font-size:8px;font-weight:700;letter-spacing:1px;margin-top:3px}
@keyframes chxGlow{from{box-shadow:0 0 22px rgba(139,92,246,.25)}to{box-shadow:0 0 42px rgba(236,72,153,.42)}}
.chx-wrap .stats .stat:nth-child(1){background:linear-gradient(135deg,rgba(139,92,246,.24),transparent 70%);border-color:rgba(139,92,246,.5);box-shadow:0 0 24px rgba(139,92,246,.22)}
.chx-wrap .stats .stat:nth-child(2){background:linear-gradient(135deg,rgba(34,197,94,.22),transparent 70%);border-color:rgba(34,197,94,.5);box-shadow:0 0 24px rgba(34,197,94,.20)}
.chx-wrap .stats .stat:nth-child(3){background:linear-gradient(135deg,rgba(245,158,11,.24),transparent 70%);border-color:rgba(245,158,11,.5);box-shadow:0 0 24px rgba(245,158,11,.22)}
.chx-wrap .stats .stat:nth-child(4){background:linear-gradient(135deg,rgba(236,72,153,.24),transparent 70%);border-color:rgba(236,72,153,.5);box-shadow:0 0 24px rgba(236,72,153,.22)}
.chx-d.done{background:linear-gradient(135deg,#22c55e,#16a34a);border-color:#22c55e;color:#fff;box-shadow:0 0 12px rgba(34,197,94,.55)}
.chx-win{background:linear-gradient(135deg,rgba(34,197,94,.22),rgba(6,182,212,.12));box-shadow:0 0 20px rgba(34,197,94,.25)}
.chx-badge{transition:transform .2s}.chx-badge:not(.lock):hover{transform:translateY(-2px)}
.chx-dot{width:26px;height:26px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0}
.chx-dot.on{border-color:#fff;transform:scale(1.18)}
.chx-proof{display:flex;align-items:center;gap:10px;margin-top:8px}
.chx-proof img{width:56px;height:56px;object-fit:cover;border-radius:10px;border:1px solid var(--line);cursor:pointer;background:#222;box-shadow:0 0 14px rgba(139,92,246,.4)}
.chx-card{transition:box-shadow .25s}
`;document.head.appendChild(st)})();

/* ---- colours / glow ---- */
const CH_COLORS=['#8b5cf6','#ec4899','#f59e0b','#22c55e','#06b6d4','#ef4444','#3b82f6','#a855f7'];
const CH_TPL_COLOR={sprint:'#8b5cf6',discipline:'#f59e0b',qmachine:'#06b6d4',detox:'#ec4899',rhythm:'#3b82f6',fitness:'#22c55e',custom:'#a855f7'};
function chColor(ch){if(ch.color)return ch.color;if(ch.tpl&&CH_TPL_COLOR[ch.tpl])return CH_TPL_COLOR[ch.tpl];let h=0;for(const c of String(ch.id))h=(h*31+c.charCodeAt(0))>>>0;return CH_COLORS[h%CH_COLORS.length]}
const chGlow=c=>`--chc:${c};background:linear-gradient(135deg,${c}2e 0%,${c}0d 45%,transparent 100%),var(--card,#14141b);border:1px solid ${c}73;box-shadow:0 0 0 1px ${c}1f,0 8px 34px ${c}38`;
/* ---- screenshot proof (IndexedDB) ---- */
const chProofURL=new Map();
function chProofOf(ch,d,rid){return((((ch.log||{})[d]||{}).p)||{})[rid]||null}
function chCompressImage(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const k=Math.min(1,1400/Math.max(img.width,img.height)),w=Math.round(img.width*k),h=Math.round(img.height*k),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);c.toBlob(b=>{URL.revokeObjectURL(url);b?res(b):rej(new Error('blob'))},'image/jpeg',.82)};img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('img'))};img.src=url})}
function chHydrateProofs(){document.querySelectorAll('img[data-chproof]').forEach(img=>{const id=img.getAttribute('data-chproof');if(chProofURL.has(id)){img.src=chProofURL.get(id);return}getStoredFile(id).then(r=>{if(r&&r.blob){const u=URL.createObjectURL(r.blob);chProofURL.set(id,u);img.src=u}}).catch(()=>{})})}
/* ---- small helpers ---- */
const chWd=d=>new Date(d+'T12:00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'short'});
const chBar=(p,ok,c)=>{c=c||'#8b5cf6';const bg=ok?'linear-gradient(90deg,#22c55e,#4ade80)':`linear-gradient(90deg,${c},${c}bb)`;return `<div class="bar" style="height:6px;margin-top:6px;overflow:visible"><span style="width:${Math.max(0,Math.min(100,Math.round(p)))}%;background:${bg};box-shadow:0 0 10px ${ok?'#22c55e':c}99"></span></div>`};
const chStatusTag=c=>({active:'<span class="tag green">ACTIVE</span>',upcoming:'<span class="tag">UPCOMING</span>',paused:'<span class="tag gold">⏸ PAUSED</span>',completed:'<span class="tag green">🏆 CLEARED</span>',failed:'<span class="tag">ENDED</span>'})[c.status]||'';
function chEmptyHTML(msg){
  return `<div class="card"><div class="empty" style="padding:6px 0 12px">${msg}</div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${CH_TPL.filter(t=>t.key!=='custom').map(t=>`<button type="button" class="chx-chip" onclick="chNew('${t.key}')">${t.emoji} ${esc(t.short)}</button>`).join('')}<button type="button" class="chx-chip on" onclick="chNew('custom')">➕ Custom challenge</button></div></div>`;
}

/* ---- HOME (today check-in) ---- */
function chRuleRow(ch,d,row){
  const ru=row.rule,m=CH_M[ru.metric]||{emoji:'•'},c=chColor(ch);
  const mark=row.pass?'<span class="chx-ok">✓</span>':'<span class="chx-no">○</span>';
  let ctl='';
  const isTick=ru.metric==='check'||ru.mode==='tick'||(ru.mode!=='auto'&&ch.mode==='tick');
  if(isTick)ctl=`<button type="button" class="btn ${row.pass?'':'ghost'}" style="padding:5px 12px;font-size:12px;${row.pass?'background:#22c55e;border-color:#22c55e;color:#fff;box-shadow:0 0 14px rgba(34,197,94,.5)':''}" onclick="chToggle('${ch.id}','${d}','${ru.id}')">${row.pass?'✓ Done':'Tick'}</button>`;
  else if(ru.metric==='number')ctl=`<input type="number" step="any" inputmode="decimal" class="chx-num" value="${row.has?esc(String(row.val)):''}" placeholder="${esc(ru.unit||'')}" onchange="chSetNum('${ch.id}','${d}','${ru.id}',this.value)">`;
  else ctl='<span class="muted" style="font-size:10px">AUTO</span>';
  const modeSwitch=ru.metric==='check'?'':`<button type="button" class="chx-chip ${isTick?'on':''}" style="margin-top:5px;font-size:10px;padding:3px 6px" title="Sirf is rule ka tracking mode badlo" onclick="chRuleModeToggle('${ch.id}','${ru.id}')">${isTick?'☑️ Tick':'⚙️ Auto'}</button>`;
  let proof='';
  if(ru.proof){
    const p=chProofOf(ch,d,ru.id);
    proof=p?`<div class="chx-proof"><img data-chproof="${p.id}" alt="screenshot" onclick="chProofView('${ch.id}','${d}','${ru.id}')"><span class="muted" style="font-size:10px;flex:1">📷 Screenshot saved · tap = bada dekho</span><button type="button" class="chx-chip" onclick="chProofRemove('${ch.id}','${d}','${ru.id}')">✕ Remove</button></div>`
      :`<button type="button" class="chx-chip" style="margin-top:8px" onclick="chProofPick('${ch.id}','${d}','${ru.id}')">📷 Screenshot add karo</button>`;
  }
  return `<div class="chx-rule"><div style="flex:1;min-width:0"><div class="chx-rl">${mark} ${m.emoji} ${esc(ru.label)}</div><div class="muted" style="font-size:11px;margin-top:2px">${esc(row.text)}</div>${chBar(row.pct*100,row.pass,c)}${proof}</div><div style="display:flex;flex-direction:column;align-items:center">${ctl}${modeSwitch}</div></div>`;
}
function chTodayCard(ch,d){
  const r=chDay(ch,d),s=chStats(ch),dayNo=daysBetween(ch.start,d)+1,note=((ch.log||{})[d]||{}).note||'',c=chColor(ch);
  return `<div class="card chx-card" style="${chGlow(c)}"><div class="chx-head"><div style="display:flex;gap:12px;align-items:center"><div class="chx-ico" style="background:linear-gradient(135deg,${c},${c}88);box-shadow:0 0 18px ${c}88">${esc(ch.emoji||'🏆')}</div><div><h3 style="margin:0;font-size:15px">${esc(ch.name)}</h3><div class="muted" style="font-size:11px;margin-top:3px">Day ${dayNo} / ${ch.days} · 🔥 ${s.streak} streak · ${s.done}/${ch.days} done</div></div></div><span class="tag ${r.done?'green':''}">${r.passed}/${r.total}</span></div>
  ${chBar(s.pct,false,c)}
  <div style="margin-top:6px">${r.rows.map(x=>chRuleRow(ch,d,x)).join('')}</div>
  ${r.done?`<div class="chx-win">🎉 Is din ka target complete · +${CH_DAY_XP} XP</div>`:''}
  ${s.over?`<div class="chx-warn">⚠️ ${s.missed} din miss ho chuke (allowed ${ch.allowed}). Ab challenge "clear" nahi hoga — par XP aur streak chalte rahenge. Dobara try karne ka option My Challenges me hai.</div>`:''}
  <input class="chx-note" placeholder="Is din ka note (optional) — kya acha/bura raha?" value="${esc(note)}" maxlength="200" onchange="chSetNote('${ch.id}','${d}',this.value)"></div>`;
}
function chHeroHTML(xp,lv){return `<div class="chx-hero"><div class="chx-lv">${lv.lv}<small>LEVEL</small></div><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700"><span>Challenge Level ${lv.lv}</span><span>${xp} XP 🌼</span></div>${chBar(lv.pct,false,'#f59e0b')}<div style="font-size:11px;margin-top:6px;opacity:.85">${lv.next} XP aur → Level ${lv.lv+1}</div></div></div>`}
function chHomeHTML(){
  const t=today(),d=chDate||t,all=chList(),list=chActiveOn(d);
  const act=all.filter(c=>c.status==='active').length,comp=all.filter(c=>c.status==='completed').length;
  const xp=chTotalXp(),lv=chLevel(xp);
  const best=Math.max(0,...all.map(c=>chStats(c).best));
  const tip=CH_TIPS[(Math.floor(new Date(t+'T12:00:00').getTime()/86400000))%CH_TIPS.length];
  let h=chHeroHTML(xp,lv)+`<div class="stats">${stat('ACTIVE',act,'challenges chal rahi hain')}${stat('CLEARED',comp,'challenges complete')}${stat('CHALLENGE XP 🌼',xp,'Lv '+lv.lv+' · '+lv.next+' XP to next')}${stat('BEST STREAK','🔥 '+best,'days in a row')}</div>
  <div class="card chx-card"><div class="chx-row" style="margin:0"><button type="button" class="btn" onclick="chNew('sprint')">➕ Create challenge</button><button type="button" class="btn ghost" onclick="navigate('focus')">⏱ Focus / Practice Timer</button><button type="button" class="btn ghost" onclick="chGo('tips')">💡 Tips</button></div></div>
  <div class="chx-datebar"><button type="button" class="chx-chip" onclick="chShift(-1)">◀</button><div style="text-align:center"><b>${d===t?'Aaj · ':''}${esc(chWd(d))}</b></div><button type="button" class="chx-chip" ${d>=t?'disabled style="opacity:.35"':''} onclick="chShift(1)">▶</button></div>`;
  if(!all.length)h+=chEmptyHTML('Abhi koi challenge nahi hai. Ek template chuno ya apna banao 👇');
  else if(!list.length)h+=`<div class="card"><div class="empty">Is din koi active challenge nahi hai.${d!==t?' <button type="button" class="chx-chip" onclick="chShift(0)">Aaj pe jao</button>':''}</div></div>`;
  else h+=list.map(c=>chTodayCard(c,d)).join('');
  h+=`<div class="card chx-card" style="background:linear-gradient(135deg,rgba(245,158,11,.18),rgba(236,72,153,.10) 60%,transparent),var(--card,#14141b);border:1px solid rgba(245,158,11,.4);box-shadow:0 0 28px rgba(245,158,11,.16)"><div class="section-head" style="margin:0 0 8px"><h3 style="margin:0;font-size:13px">${tip.emoji} Tip of the day</h3><small>${esc(tip.cat).toUpperCase()}</small></div><b style="font-size:13px">${esc(tip.title)}</b><p class="muted" style="font-size:12px;line-height:1.7;margin:6px 0 0;white-space:pre-line">${esc(tip.body)}</p></div>`;
  return h;
}

/* ---- LIST + detail ---- */
function chDetailHTML(ch){
  const s=chStats(ch),t=today(),c=chColor(ch);
  const grid=chDates(ch).map((d,i)=>{const st=chDayStatus(ch,d,t);return `<button type="button" class="chx-d ${st}" title="${d}" onclick="chGoDate('${d}')">${i+1}</button>`}).join('');
  const xp=Object.values(ch.xpDays||{}).reduce((a,b)=>a+b,0)+Object.values(ch.xpBonus||{}).reduce((a,b)=>a+b,0);
  const pill=(a,b)=>`<span class="chx-pill"><span class="muted">${a}</span> <b>${b}</b></span>`;
  const rules=(ch.rules||[]).map(r=>{const m=CH_M[r.metric]||{};const tg=r.metric==='check'?'roz':((r.op==='<='?'≤ ':'≥ ')+r.target+' '+(r.unit||m.unit||''));const mode=(r.metric==='check'||r.mode==='tick'||(r.mode!=='auto'&&ch.mode==='tick'))?'tick':'auto';return `<div class="list-item" style="padding:6px 0;gap:6px"><span style="flex:1">${m.emoji||''} ${esc(r.label)}<br><span class="muted" style="font-size:11px">${esc(tg)} · ${mode==='tick'?'☑️ Tick mode':'⚙️ Auto mode'}</span></span>${r.metric!=='check'?`<button type="button" class="chx-chip ${mode==='tick'?'on':''}" title="Is rule ka Auto/Tick mode switch" onclick="chRuleModeToggle('${ch.id}','${r.id}')">${mode==='tick'?'☑️ Tick':'⚙️ Auto'}</button>`:''}<button type="button" class="chx-chip ${r.proof?'on':''}" title="Screenshot option on/off" onclick="chProofToggleRule('${ch.id}','${r.id}')">📷 ${r.proof?'ON':'OFF'}</button></div>`}).join('');
  const btns=[];
  if(ch.status==='active'||ch.status==='upcoming')btns.push(`<button type="button" class="btn ghost" onclick="chPause('${ch.id}')">⏸ Pause</button>`);
  if(ch.status==='paused')btns.push(`<button type="button" class="btn" onclick="chResume('${ch.id}')">▶ Resume</button>`);
  if(ch.status==='completed'||ch.status==='failed')btns.push(`<button type="button" class="btn" onclick="chRestart('${ch.id}')">🔁 Dobara chalao</button>`);
  btns.push(`<button type="button" class="btn ghost" onclick="chRename('${ch.id}')">✏️ Rename</button>`,`<button type="button" class="btn ghost" onclick="chColorNext('${ch.id}')">🎨 Colour</button>`,`<button type="button" class="btn ghost" onclick="chTrackId='${ch.id}';chGo('track')">📋 Tracker</button>`,`<button type="button" class="btn ghost" style="color:#ef4444" onclick="chDelete('${ch.id}')">🗑 Delete</button>`);
  return `<div style="border-top:1px solid ${c}44;margin-top:10px;padding-top:10px">
  <div style="display:flex;gap:6px;flex-wrap:wrap">${pill('Done',s.done+'/'+ch.days)}${pill('Missed',s.missed+' (allowed '+(ch.allowed||0)+')')}${pill('Streak','🔥 '+s.streak)}${pill('Best','🏅 '+s.best)}${pill('Focus',s.hours.toFixed(1)+'h')}${pill('Qs',s.qs)}${pill('XP','🌼 '+xp)}</div>
  <div class="chx-grid">${grid}</div>
  <div class="muted" style="font-size:10px">🟩 done · 🟨 partial · 🟥 missed · ⬜ baaki · tap = us din ka check-in</div>
  <div style="margin-top:10px"><b style="font-size:12px">Rules (roz)</b><div class="muted" style="font-size:10px;margin:2px 0 4px">📷 = us rule me screenshot add karne ka option (on/off)</div>${rules}</div>
  ${ch.result?`<div class="chx-win" style="${ch.result.passed?'':'background:rgba(245,158,11,.14);border-color:rgba(245,158,11,.4)'}">${ch.result.passed?'🏆 Cleared':'Ended'} · ${ch.result.done}/${ch.days} din · best streak ${ch.result.best}${ch.result.passed&&ch.result.missed===0?' · 💎 Perfect':''}</div>`:''}
  ${ch.status==='paused'?`<div class="chx-warn">⏸ Paused since ${esc(ch.pauseFrom||'')} — resume karne par end date utne din aage badh jayegi.</div>`:''}
  <div class="chx-row">${btns.join('')}</div></div>`;
}
function chCardHTML(ch){
  const s=chStats(ch),open=chOpen===ch.id,c=chColor(ch);
  return `<div class="card chx-card" style="${chGlow(c)}"><div class="chx-head" style="cursor:pointer" onclick="chToggleOpen('${ch.id}')"><div style="display:flex;gap:12px;align-items:center"><div class="chx-ico" style="background:linear-gradient(135deg,${c},${c}88);box-shadow:0 0 18px ${c}88">${esc(ch.emoji||'🏆')}</div><div><h3 style="margin:0;font-size:15px">${esc(ch.name)}</h3><div class="muted" style="font-size:11px;margin-top:3px">${esc(ch.start)} → ${esc(ch.end)} · ${ch.days} din · ${(ch.rules||[]).length} rules</div></div></div>${chStatusTag(ch)}</div>
  <div style="display:flex;justify-content:space-between;font-size:11px;margin-top:8px"><span>${s.done}/${ch.days} done · 🔥 ${s.streak}</span><b>${s.pct}%</b></div>${chBar(s.pct,ch.status==='completed',c)}
  ${open?chDetailHTML(ch):`<div style="text-align:right;margin-top:6px"><button type="button" class="chx-chip" onclick="chToggleOpen('${ch.id}')">Open ▾</button></div>`}</div>`;
}
function chDaysHint(n){
  if(n<=7)return '7 din: sirf 1–2 weak / high-weightage subject pe jao. 7 din me sab subjects chhoone se kuch solid nahi hota — isse confidence turant badhta hai.';
  if(n<=20)return '15 din: "2 + 1" formula — 2 Main subjects (roz concepts + 100–120 Qs) aur 1 Revision subject (purane notes + 30–40 PYQs). Sab subjects ek saath mat khicho.';
  return '21+ din: habit challenge. Rules chhote aur measurable rakho (number ya yes/no), 1–2 habits se shuru karo, allowed misses 2–4 rakho.';
}
function chRuleEditHTML(ru,i){
  const m=CH_M[ru.metric];
  const opts=Object.keys(CH_M).map(k=>`<option value="${k}" ${k===ru.metric?'selected':''}>${CH_M[k].emoji} ${esc(CH_M[k].label)}</option>`).join('');
  let extra='';
  if(ru.metric==='number')extra=`<select class="chx-num" style="width:auto" onchange="chRuleSet(${i},'op',this.value)"><option value=">=" ${ru.op==='>='?'selected':''}>≥ kam se kam</option><option value="<=" ${ru.op==='<='?'selected':''}>≤ zyada se zyada</option></select><input class="chx-num" style="width:70px" placeholder="unit" value="${esc(ru.unit||'')}" maxlength="10" oninput="chRuleSet(${i},'unit',this.value)">`;
  if(ru.metric==='deep_blocks')extra=`<input type="number" class="chx-num" style="width:70px" value="${ru.blockMin||50}" min="10" oninput="chRuleSet(${i},'blockMin',this.value)"><span class="muted" style="font-size:11px">min / block</span>`;
  const tgt=ru.metric==='check'?'':`<input type="number" step="any" class="chx-num" value="${ru.target}" oninput="chRuleSet(${i},'target',this.value)"><span class="muted" style="font-size:11px">${esc(ru.metric==='number'?'':(m.unit||''))}</span>`;
  const ruleMode=ru.metric==='check'?'tick':(ru.mode==='tick'?'tick':'auto');
  const modeUI=ru.metric==='check'
    ? `<div class="muted" style="font-size:10px;margin-top:7px">☑️ Yes / No rule — manual tick</div>`
    : `<div class="chx-row" style="margin-top:7px"><span class="muted" style="font-size:11px">Tracking:</span><button type="button" class="chx-chip ${ruleMode==='auto'?'on':''}" onclick="chRuleSet(${i},'mode','auto');render()">⚙️ Auto</button><button type="button" class="chx-chip ${ruleMode==='tick'?'on':''}" onclick="chRuleSet(${i},'mode','tick');render()">☑️ Tick</button><span class="muted" style="font-size:10px">${ruleMode==='tick'?'Is rule ko manually tick karoge':'Is rule ko app auto-track karega'}</span></div>`;
  return `<div class="chx-edit"><div class="chx-row" style="margin-top:0"><input class="chx-in" style="flex:1;min-width:140px" value="${esc(ru.label)}" maxlength="50" oninput="chRuleSet(${i},'label',this.value)"><button type="button" class="chx-chip" onclick="chRuleDel(${i})">✕</button></div><div class="chx-row"><select class="chx-num" style="width:auto;max-width:100%" onchange="chRuleMetric(${i},this.value)">${opts}</select>${tgt}${extra}</div>${modeUI}<label style="display:flex;gap:8px;align-items:center;margin-top:8px;font-size:12px;cursor:pointer"><input type="checkbox" ${ru.proof?'checked':''} onchange="chRuleSet(${i},'proof',this.checked)"> 📷 Screenshot add karne ka option <span class="muted" style="font-size:10px">(zarurat ho tabhi)</span></label><div class="muted" style="font-size:10px;margin-top:4px">${esc(m.note||'')}</div></div>`;
}
function chFormHTML(){
  const d=chDraft;
  const tpls=CH_TPL.map(t=>`<button type="button" class="chx-chip ${d.tpl===t.key?'on':''}" onclick="chPickTpl('${t.key}')">${t.emoji} ${esc(t.short)}</button>`).join('');
  const days=[7,15,21,30,45,60].map(n=>`<button type="button" class="chx-chip ${d.days===n?'on':''}" onclick="chSetDays(${n})">${n}d</button>`).join('');
  const cur=CH_TPL.find(t=>t.key===d.tpl);
  const adds=Object.keys(CH_M).map(k=>`<option value="${k}">${CH_M[k].emoji} ${esc(CH_M[k].label)}</option>`).join('');
  return `<div class="card chx-card" style="${chGlow(d.color||'#8b5cf6')}"><div class="section-head" style="margin:0 0 10px"><h3 style="margin:0;font-size:14px">➕ Naya challenge</h3><small>RULES = ROZ KA TARGET</small></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">${tpls}</div>
  ${cur?`<p class="muted" style="font-size:11px;margin:0 0 10px">${esc(cur.desc)}</p>`:''}
  <div class="chx-row" style="margin-top:0"><div style="width:64px"><label class="muted" style="font-size:10px">EMOJI</label><input class="chx-in" value="${esc(d.emoji)}" maxlength="4" oninput="chDraft.emoji=this.value"></div><div style="flex:1;min-width:150px"><label class="muted" style="font-size:10px">NAAM</label><input class="chx-in" value="${esc(d.name)}" maxlength="60" placeholder="e.g. 30 Days Discipline" oninput="chDraft.name=this.value"></div></div>
  <div class="chx-row"><span class="muted" style="font-size:11px">Colour:</span>${CH_COLORS.map(x=>`<button type="button" class="chx-dot${d.color===x?' on':''}" style="background:${x};box-shadow:0 0 10px ${x}99" onclick="chDraft.color='${x}';render()"></button>`).join('')}</div>
  <div style="margin-top:10px"><label class="muted" style="font-size:10px">DURATION</label><div class="chx-row" style="margin-top:4px">${days}<input type="number" class="chx-num" style="width:70px" min="3" max="120" value="${d.days}" onchange="chSetDays(this.value)"><span class="muted" style="font-size:11px">din</span></div></div>
  <div class="chx-warn" style="background:rgba(139,92,246,.1);border-color:rgba(139,92,246,.35)">💡 ${esc(chDaysHint(d.days))}</div>
  <div style="margin-top:12px"><b style="font-size:12px">Tracking Mode — har rule ke liye alag choose karo</b><div class="muted" style="font-size:10px;margin-top:4px">Har rule ke neeche Auto ya Tick select karo. Isse sirf wahi section manual hoga; baaki rules auto track honge.</div></div>
  <div class="chx-row"><span class="muted" style="font-size:11px">Start:</span><button type="button" class="chx-chip ${d.start==='today'?'on':''}" onclick="chDraft.start='today';render()">Aaj</button><button type="button" class="chx-chip ${d.start==='tomorrow'?'on':''}" onclick="chDraft.start='tomorrow';render()">Kal</button><span class="muted" style="font-size:11px;margin-left:8px">Allowed miss:</span><input type="number" class="chx-num" style="width:64px" min="0" max="30" value="${d.allowed}" onchange="chDraft.allowed=Math.max(0,parseInt(this.value)||0)"></div>
  <div style="margin-top:14px"><b style="font-size:12px">Rules — din complete tab jab saare rules pass ho</b></div>
  <div style="margin-top:6px">${d.rules.map((r,i)=>chRuleEditHTML(r,i)).join('')||'<div class="empty">Koi rule nahi — niche se add karo.</div>'}</div>
  <div class="chx-row"><select class="chx-num" style="width:auto;max-width:100%" onchange="chRuleAdd(this.value)"><option value="">＋ Rule add karo…</option>${adds}</select></div>
  ${chActiveOnAny()>=3?'<div class="chx-warn">⚠️ Pehle se 3+ challenges active hain. 2–3 se zyada hone par focus bikhar jata hai — soch ke banao.</div>':''}
  <div class="chx-row" style="margin-top:14px"><button type="button" class="btn" onclick="chCreate()">🚀 Challenge shuru karo</button><button type="button" class="btn ghost" onclick="chDraft=null;render()">Cancel</button></div></div>`;
}
const chActiveOnAny=()=>chList().filter(c=>c.status==='active'||c.status==='upcoming').length;
function chListHTML(){
  if(chDraft)return chFormHTML();
  const all=chList();
  const F=[['active','Active'],['upcoming','Upcoming'],['paused','Paused'],['done','Finished'],['all','All']];
  const match=c=>chFilter==='all'||(chFilter==='done'?(c.status==='completed'||c.status==='failed'):c.status===chFilter);
  const list=all.filter(match).slice().reverse();
  return `<div class="card chx-card"><div class="chx-row" style="margin:0"><button type="button" class="btn" onclick="chNew('sprint')">➕ Create challenge</button>${F.map(([k,l])=>`<button type="button" class="chx-chip ${chFilter===k?'on':''}" onclick="chFilter='${k}';render()">${l}</button>`).join('')}</div></div>`
   +(list.length?list.map(chCardHTML).join(''):(all.length?'<div class="card"><div class="empty">Is filter me koi challenge nahi.</div></div>':chEmptyHTML('Abhi koi challenge nahi. Template chuno 👇')));
}

/* ---- TRACKER ---- */
function chTrackHTML(){
  const all=chList();if(!all.length)return chEmptyHTML('Tracker ke liye pehle ek challenge banao.');
  const ch=all.find(c=>c.id===chTrackId)||all.find(c=>c.status==='active')||all[all.length-1];chTrackId=ch.id;
  const t=today(),dates=chDates(ch).filter(d=>d<=t&&!(ch.pauseDays||{})[d]);
  const chips=all.map(c=>`<button type="button" class="chx-chip ${c.id===ch.id?'on':''}" onclick="chTrackId='${c.id}';render()">${esc(c.emoji||'🏆')} ${esc(c.name)}</button>`).join('');
  const head=`<tr><th>Day</th><th>Date</th>${ch.rules.map(r=>`<th title="${esc(r.label)}">${(CH_M[r.metric]||{}).emoji||''}<br><span style="font-weight:500">${esc(r.label.length>11?r.label.slice(0,10)+'…':r.label)}</span></th>`).join('')}<th>✓</th></tr>`;
  const rows=dates.map(d=>{const r=chDay(ch,d);return `<tr onclick="chGoDate('${d}')" style="cursor:pointer"><td>${daysBetween(ch.start,d)+1}</td><td>${esc(d.slice(5))}</td>${r.rows.map(x=>`<td class="${x.pass?'p':(d<t?'f':'')}">${esc(x.short)}${chProofOf(ch,d,x.rule.id)?' 📷':''}</td>`).join('')}<td>${r.done?'✅':(d<t?'❌':'⏳')}</td></tr>`}).join('');
  const n=dates.length||1;let hrs=0,qs=0,att=0,cc=0;dates.forEach(d=>{hrs+=calHoursOn(d);qs+=calQuestionsOn(d);const q=chQtOn(d);att+=q.c+q.w;cc+=q.c});
  const pill=(a,b)=>`<span class="chx-pill"><span class="muted">${a}</span> <b>${b}</b></span>`;
  const bars=dates.slice(-30).map(d=>{const r=chDay(ch,d);return `<i title="${d}" style="height:${Math.max(4,Math.round(r.pct*100))}%;${r.done?'background:#22c55e':''}"></i>`}).join('');
  return `<div class="card chx-card"><div style="display:flex;gap:6px;flex-wrap:wrap">${chips}</div></div>
  <div class="card chx-card" style="${chGlow(chColor(ch))}"><div class="section-head" style="margin:0 0 8px"><h3 style="margin:0;font-size:14px">${esc(ch.emoji||'🏆')} ${esc(ch.name)} — Daily Tracker</h3><small>ROW TAP = EDIT DAY</small></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap">${pill('Avg focus',(hrs/n).toFixed(1)+'h/day')}${pill('Avg Qs',Math.round(qs/n)+'/day')}${pill('Accuracy',att?Math.round(cc/att*100)+'%':'–')}${pill('Days tracked',dates.length)}</div>
  <div class="muted" style="font-size:10px;margin-top:8px">Roz kitne rules pass hue (hara = poora din complete)</div><div class="chx-bars">${bars||''}</div></div>
  <div class="card chx-card" style="overflow-x:auto">${dates.length?`<table class="chx-table"><thead>${head}</thead><tbody>${rows}</tbody></table>`:'<div class="empty">Challenge abhi shuru nahi hua.</div>'}</div>`;
}

/* ---- CALENDAR ---- */
function chCalHTML(){
  const t=today();if(!chMonth)chMonth=t.slice(0,7);if(!chCalSel)chCalSel=t;
  const [y,m]=chMonth.split('-').map(Number),first=new Date(y,m-1,1),off=first.getDay(),dim=new Date(y,m,0).getDate();
  const cells=[];for(let i=0;i<off;i++)cells.push('<div></div>');
  for(let dd=1;dd<=dim;dd++){
    const iso=calISO(y,m-1,dd),cov=chCoverOn(iso),total=cov.length;let done=0,anyP=false;
    cov.forEach(c=>{const s=chDayStatus(c,iso,t);if(s==='done')done++;if(s==='partial')anyP=true});
    let cls='';if(total){if(iso>t)cls='future';else if(done===total)cls='done';else if(done||anyP)cls='partial';else cls=iso===t?'':'missed'}
    cells.push(`<button type="button" class="chx-d ${cls}${iso===t?' today':''}${iso===chCalSel?' sel':''}" onclick="chCalSel='${iso}';render()">${dd}<span style="display:block;font-size:8px;opacity:.85;line-height:1">${total?done+'/'+total:'&nbsp;'}</span></button>`);
  }
  const label=first.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
  const cov=chCoverOn(chCalSel);
  const det=cov.length?cov.map(c=>{const r=chDay(c,chCalSel),s=chDayStatus(c,chCalSel,t);return `<div class="list-item" style="padding:8px 0"><span>${esc(c.emoji||'🏆')} <b>${esc(c.name)}</b><br><span class="muted" style="font-size:11px">${r.rows.map(x=>(x.pass?'✅ ':'▫️ ')+esc(x.rule.label)+': '+esc(x.short)).join(' · ')}</span></span><span class="tag ${s==='done'?'green':''}">${r.passed}/${r.total}</span></div>`}).join(''):'<div class="empty">Is din koi challenge nahi.</div>';
  return `<div class="card chx-card"><div class="chx-datebar" style="margin-bottom:8px"><button type="button" class="chx-chip" onclick="chMonthShift(-1)">◀</button><b>${esc(label)}</b><button type="button" class="chx-chip" onclick="chMonthShift(1)">▶</button></div>
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center;font-size:10px" class="muted">${['S','M','T','W','T','F','S'].map(x=>`<span>${x}</span>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:6px">${cells.join('')}</div>
  <div class="muted" style="font-size:10px;margin-top:8px">🟩 saare challenges done · 🟨 kuch done · 🟥 miss · x/y = done / total challenges</div></div>
  <div class="card chx-card"><div class="section-head" style="margin:0 0 6px"><h3 style="margin:0;font-size:13px">${esc(chWd(chCalSel))}</h3>${chCalSel<=t?`<button type="button" class="chx-chip" onclick="chGoDate('${chCalSel}')">✍️ Check-in</button>`:''}</div>${det}</div>`;
}

/* ---- AWARDS ---- */
function chAwardsHTML(){
  const tot=chTotals(),xp=chTotalXp(),lv=chLevel(xp),rank=getXpRank(db.xp||0),got=db.chBadges||{};
  const badges=CH_BADGES.map(b=>{const v=b.v(tot),ok=!!got[b.id],p=Math.min(100,Math.round(v/b.t*100));return `<div class="chx-badge ${ok?'':'lock'}" style="${ok?chGlow(CH_COLORS[CH_BADGES.indexOf(b)%CH_COLORS.length]):''}"><div style="font-size:28px;${ok?'filter:drop-shadow(0 0 10px rgba(255,255,255,.45))':''}">${ok?b.emoji:'🔒'}</div><b>${esc(b.name)}</b><div class="muted" style="font-size:10px;margin-top:2px">${esc(b.desc)}</div>${chBar(p,ok)}<div class="muted" style="font-size:10px;margin-top:3px">${Math.min(v,b.t)} / ${b.t}</div></div>`}).join('');
  const fin=chList().filter(c=>c.status==='completed'||c.status==='failed').slice().reverse();
  return `<div class="stats">${stat('CHALLENGE LEVEL','Lv '+lv.lv,lv.next+' XP to next')}${stat('CHALLENGE XP 🌼',xp,'app XP me judta hai')}${stat('APP RANK',rank.emoji+' '+rank.title,(db.xp||0)+' XP total')}${stat('BADGES',Object.keys(got).length+'/'+CH_BADGES.length,'+25 XP each')}</div>
  <div class="card chx-card"><div class="section-head" style="margin:0 0 8px"><h3 style="margin:0;font-size:13px">Level progress</h3><small>200 XP / LEVEL</small></div>${chBar(lv.pct,false)}</div>
  <div class="card chx-card"><div class="section-head" style="margin:0 0 10px"><h3 style="margin:0;font-size:13px">🎖 Achievements</h3><small>${Object.keys(got).length} UNLOCKED</small></div><div class="chx-badges">${badges}</div></div>
  <div class="card chx-card"><div class="section-head" style="margin:0 0 8px"><h3 style="margin:0;font-size:13px">🏛 Hall of Fame</h3><small>FINISHED CHALLENGES</small></div>${fin.length?fin.map(c=>`<div class="list-item"><span>${c.status==='completed'?'🏆':'▫️'} ${esc(c.emoji||'')} <b>${esc(c.name)}</b><br><span class="muted" style="font-size:11px">${c.result?c.result.done+'/'+c.days+' din · best 🔥'+c.result.best+' · '+c.result.hours+'h · '+c.result.qs+' Qs':''}</span></span><span class="tag ${c.status==='completed'?'green':''}">${c.status==='completed'?'CLEARED':'ENDED'}</span></div>`).join(''):'<div class="empty">Abhi koi challenge finish nahi hua.</div>'}</div>`;
}

/* ---- TIPS ---- */
function chTipsHTML(){
  const cats=[...new Set(CH_TIPS.map(t=>t.cat))];
  const guide=`<div class="card chx-card"><div class="section-head" style="margin:0 0 6px"><h3 style="margin:0;font-size:13px">🧭 Kaunsa challenge lun?</h3><small>QUICK GUIDE</small></div><p class="muted" style="font-size:12px;line-height:1.8;margin:0">• <b>7 din</b> → 1–2 weak / high-weightage subject (Study Sprint ya Question Machine)<br>• <b>15 din</b> → "2+1": 2 main subjects + 1 revision subject<br>• <b>21 din</b> → habit: Sleep Rhythm / Dopamine Detox<br>• <b>30 din</b> → Discipline / Fitness — chhote rules, streak bachao<br>• Ek saath max <b>2–3</b> challenges: 1 study + 1 habit best hai.</p><div class="chx-row"><button type="button" class="btn" onclick="chNew('sprint')">➕ Challenge banao</button></div></div>`;
  return guide+cats.map(c=>`<div class="card chx-card"><div class="section-head" style="margin:0 0 8px"><h3 style="margin:0;font-size:13px">${esc(c)}</h3></div>${CH_TIPS.filter(t=>t.cat===c).map(t=>`<details class="group" style="margin-bottom:6px"><summary><b>${t.emoji} ${esc(t.title)}</b></summary><div class="group-body" style="padding:6px 4px 10px"><p class="muted" style="font-size:12px;line-height:1.8;margin:0;white-space:pre-line">${esc(t.body)}</p></div></details>`).join('')}</div>`).join('');
}

/* ---- main view ---- */
function chTabsHTML(){
  const T=[['home','🏠 Today'],['list','🏆 Challenges'],['track','📋 Tracker'],['cal','🗓 Calendar'],['awards','🎖 Awards'],['tips','💡 Tips']];
  return `<div class="chx-tabs">${T.map(([k,l])=>`<button type="button" class="chx-tab ${chTab===k?'on':''}" onclick="chGo('${k}')">${l}</button>`).join('')}</div>`;
}
function challengesView(){
  title('Challenges');
  try{chReconcile(true)}catch(e){console.warn('chReconcile',e)}
  chMemo.clear();
  const B={list:chListHTML,track:chTrackHTML,cal:chCalHTML,awards:chAwardsHTML,tips:chTipsHTML};
  return `<div class="chx-wrap">`+chTabsHTML()+(B[chTab]||chHomeHTML)()+`</div>`;
}

/* ---- actions ---- */
window.chGo=k=>{chTab=k;render()};
window.chShift=n=>{const t=today();let d=n===0?t:chAdd(chDate||t,n);if(d>t)return;chDate=d;render()};
window.chGoDate=(d)=>{if(d>today())return;chDate=d;chTab='home';render();try{window.scrollTo(0,0)}catch(_){}};
window.chToggleOpen=id=>{chOpen=chOpen===id?null:id;render()};
window.chMonthShift=n=>{const [y,m]=(chMonth||today().slice(0,7)).split('-').map(Number),d=new Date(y,m-1+n,1);chMonth=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');render()};
function chLogFor(ch,d){ch.log=ch.log||{};ch.log[d]=ch.log[d]||{v:{},note:''};ch.log[d].v=ch.log[d].v||{};return ch.log[d]}
window.chToggle=(id,d,rid)=>{const ch=chList().find(c=>c.id===id);if(!ch||d>today())return;const l=chLogFor(ch,d);l.v[rid]=!l.v[rid];save();chMemo.clear();chReconcile(true);render()};
window.chRuleModeToggle=(id,rid)=>{const ch=chList().find(c=>c.id===id);if(!ch)return;const ru=(ch.rules||[]).find(r=>r.id===rid);if(!ru||ru.metric==='check')return;const cur=(ru.mode==='tick'||(ru.mode!=='auto'&&ch.mode==='tick'))?'tick':'auto';ru.mode=cur==='tick'?'auto':'tick';save();chMemo.clear();chReconcile(true);render();toast(ru.mode==='tick'?'☑️ Is section ka Tick Mode ON':'⚙️ Is section ka Auto Mode ON')};
window.chSetNum=(id,d,rid,val)=>{const ch=chList().find(c=>c.id===id);if(!ch||d>today())return;const l=chLogFor(ch,d);if(val===''||isNaN(Number(val)))delete l.v[rid];else l.v[rid]=Number(val);save();chMemo.clear();chReconcile(true);render()};
window.chSetNote=(id,d,val)=>{const ch=chList().find(c=>c.id===id);if(!ch)return;chLogFor(ch,d).note=String(val||'').slice(0,200);save()};
window.chNew=key=>{chDraft=chTplDraft(key||'custom');chTab='list';render();try{window.scrollTo(0,0)}catch(_){}};
function chTplDraft(key){const t=CH_TPL.find(x=>x.key===key)||CH_TPL[CH_TPL.length-1];return{tpl:t.key,emoji:t.emoji,name:t.name,days:t.days,allowed:t.allowed,start:'today',mode:'auto',color:CH_TPL_COLOR[t.key]||'#8b5cf6',rules:t.rules()}}
window.chPickTpl=key=>{const keep=chDraft&&chDraft.start;chDraft=chTplDraft(key);if(keep)chDraft.start=keep;render()};
window.chSetDays=n=>{n=Math.max(3,Math.min(120,parseInt(n)||15));chDraft.days=n;chDraft.allowed=n<=7?0:n<=15?1:n<=21?2:n<=30?3:4;render()};
window.chRuleSet=(i,f,v)=>{const r=chDraft.rules[i];if(!r)return;if(f==='target'||f==='blockMin')r[f]=parseFloat(v);else r[f]=v};
window.chRuleMetric=(i,metric)=>{const old=chDraft.rules[i],nr=chNewRule(metric);nr.id=old.id;nr.mode=metric==='check'?'tick':'auto';if(old.label&&old.label!==CH_M[old.metric].label)nr.label=old.label;chDraft.rules[i]=nr;render()};
window.chRuleAdd=metric=>{if(!metric)return;chDraft.rules.push(chNewRule(metric));render()};
window.chRuleDel=i=>{chDraft.rules.splice(i,1);render()};
window.chCreate=()=>{
  const d=chDraft;if(!d)return;
  const name=(d.name||'').trim();
  if(!name){toast('Challenge ka naam likho');return}
  if(!d.rules.length){toast('Kam se kam 1 rule chahiye');return}
  for(const r of d.rules){
    if(!(r.label||'').trim()){toast('Har rule ka naam chahiye');return}
    if(r.metric!=='check'&&!(Number(r.target)>=0)){toast('Rule "'+r.label+'" ka target number sahi likho');return}
    if(r.metric!=='check'&&r.metric!=='number'&&!(Number(r.target)>0)){toast('Rule "'+r.label+'" ka target 0 se zyada rakho');return}
  }
  const t=today(),start=d.start==='tomorrow'?chAdd(t,1):t,days=Math.max(3,Math.min(120,parseInt(d.days)||15));
  const ch={id:crypto.randomUUID(),color:d.color||CH_TPL_COLOR[d.tpl]||'#8b5cf6',name,emoji:(d.emoji||'🏆').trim()||'🏆',tpl:d.tpl,days,allowed:Math.max(0,parseInt(d.allowed)||0),start,end:chAdd(start,days-1),status:start>t?'upcoming':'active',createdAt:Date.now(),mode:'auto',rules:d.rules.map(r=>({...r,mode:r.metric==='check'?'tick':(r.mode==='tick'?'tick':'auto'),target:r.metric==='check'?1:Number(r.target)||0,label:r.label.trim()})),log:{},xpDays:{},xpBonus:{},pauseDays:{}};
  chList().push(ch);chDraft=null;chTab='home';chDate=null;chOpen=ch.id;save();chMemo.clear();chReconcile(true);
  toast('🚀 Challenge shuru: '+name);render();
};
window.chPause=id=>{const ch=chList().find(c=>c.id===id);if(!ch)return;const t=today();ch.pauseFrom=(ch.status==='active'&&chDay(ch,t).done)?chAdd(t,1):t;ch.status='paused';save();render()};
window.chResume=id=>{
  const ch=chList().find(c=>c.id===id);if(!ch)return;const t=today();ch.pauseDays=ch.pauseDays||{};let n=0;
  for(let d=ch.pauseFrom||t;d<t;d=chAdd(d,1)){if(d>=ch.start&&d<=ch.end&&!ch.pauseDays[d]){ch.pauseDays[d]=1;n++}}
  ch.end=chAdd(ch.end,n);delete ch.pauseFrom;ch.status=ch.start>t?'upcoming':'active';save();chMemo.clear();toast('▶ Resume — end date '+n+' din aage');render();
};
window.chRename=id=>{const ch=chList().find(c=>c.id===id);if(!ch)return;const v=prompt('Naya naam:',ch.name);if(v&&v.trim()){ch.name=v.trim().slice(0,60);save();render()}};
window.chRestart=id=>{const o=chList().find(c=>c.id===id);if(!o)return;chDraft={tpl:o.tpl||'custom',color:chColor(o),emoji:o.emoji||'🏆',name:o.name,days:o.days,allowed:o.allowed||0,start:'today',mode:o.mode==='tick'?'tick':'auto',rules:(o.rules||[]).map(r=>({...r,id:chUid()}))};chTab='list';render();try{window.scrollTo(0,0)}catch(_){}};
window.chColorNext=id=>{const ch=chList().find(c=>c.id===id);if(!ch)return;const i=CH_COLORS.indexOf(chColor(ch));ch.color=CH_COLORS[(i+1)%CH_COLORS.length];save();render()};
window.chProofToggleRule=(id,rid)=>{const ch=chList().find(c=>c.id===id);const r=ch&&ch.rules.find(x=>x.id===rid);if(!r)return;r.proof=!r.proof;save();render()};
window.chProofPick=(id,d,rid)=>{
  const ch=chList().find(c=>c.id===id);if(!ch||d>today())return;
  const inp=document.createElement('input');inp.type='file';inp.accept='image/*';
  inp.onchange=async()=>{
    const f=inp.files&&inp.files[0];if(!f)return;
    try{
      toast('Screenshot save ho raha hai…');
      const blob=await chCompressImage(f),file=new File([blob],'proof-'+d+'.jpg',{type:'image/jpeg'}),meta=await storeFile(file);
      const l=chLogFor(ch,d);l.p=l.p||{};
      if(l.p[rid]){chProofURL.delete(l.p[rid].id);deleteStoredFile(l.p[rid].id)}
      l.p[rid]={id:meta.id,name:file.name};save();toast('📷 Screenshot add ho gaya ✅');render();
    }catch(e){console.warn('proof',e);toast('Screenshot save nahi ho paya')}
  };
  inp.click();
};
window.chProofClose=()=>{const o=document.getElementById('chProofOv');if(o)o.remove()};
window.chProofRemove=(id,d,rid)=>{
  const ch=chList().find(c=>c.id===id);const p=ch&&chProofOf(ch,d,rid);if(!p)return;
  if(!confirm('Ye screenshot remove karna hai?'))return;
  deleteStoredFile(p.id);chProofURL.delete(p.id);delete ch.log[d].p[rid];save();chProofClose();render();
};
window.chProofView=(id,d,rid)=>{
  const ch=chList().find(c=>c.id===id);const p=ch&&chProofOf(ch,d,rid);if(!p)return;
  chProofClose();
  const o=document.createElement('div');o.id='chProofOv';o.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px';
  o.innerHTML=`<img data-chproof="${p.id}" style="max-width:100%;max-height:78vh;border-radius:12px;box-shadow:0 0 40px rgba(139,92,246,.5)"><div style="display:flex;gap:10px"><button type="button" class="btn" onclick="chProofClose()">Close</button><button type="button" class="btn ghost" style="color:#ef4444" onclick="chProofRemove('${id}','${d}','${rid}')">🗑 Remove</button></div>`;
  document.body.appendChild(o);chHydrateProofs();
};
window.chDelete=id=>{
  const ch=chList().find(c=>c.id===id);if(!ch)return;
  const xp=Object.values(ch.xpDays||{}).reduce((a,b)=>a+b,0)+Object.values(ch.xpBonus||{}).reduce((a,b)=>a+b,0);
  if(!confirm('"'+ch.name+'" delete karna hai?'+(xp?'\n\nIs challenge se mila '+xp+' XP bhi wapas ho jayega.':'')))return;
  Object.values(ch.log||{}).forEach(l=>Object.values(l.p||{}).forEach(p=>{if(p&&p.id){deleteStoredFile(p.id);chProofURL.delete(p.id)}}));
  db.challenges=chList().filter(c=>c.id!==id);if(xp)addXp(-xp,'Challenge removed · '+ch.name);
  if(chOpen===id)chOpen=null;if(chTrackId===id)chTrackId=null;save();render();
};
setInterval(()=>{try{
  if(!chList().length)return;
  chReconcile(true);
  const a=document.activeElement,tg=a&&a.tagName||'';
  if(current==='challenges'&&!chDraft&&!/INPUT|TEXTAREA|SELECT/.test(tg)&&!document.hidden)render();
}catch(_){}},60000);

function render(){
  try{
    try{chReconcile()}catch(_){}
    const views={dashboard,missions,calendar:calendarView,subjects,focus,camstudy:camStudy,practice:practiceView,analysis:analysisView,xp:xpView,challenges:challengesView,ncert:(window.ncertView||(()=>'<div class="card"><p class="muted" style="font-size:12px">NCERT Lab load ho raha hai… agar ye bana rahe to page refresh karo.</p></div>')),guide:(window.guideView||(()=>'<div class="card"><p class="muted" style="font-size:12px">NEET Playbook load ho raha hai… agar ye bana rahe to page refresh karo.</p></div>')),mistakes,revision,practicelog:practiceLogView,testcenter:testCenterView,testanalysis:testAnalysisView,tests:testCenterView,mocklab:testCenterView,vault,aitutor:aiTutorView,analytics,leaderboard:(window.igrisLeaderboardView||(()=>'<div class="card">Leaderboard module is loading…</div>'))};
    const fn=views[current]||dashboard;
    const html=fn();
    const viewEl=document.getElementById('view');
    if(viewEl)viewEl.innerHTML=html;
    if(current==='camstudy'){
      updateCamStudyTimerDOM();
      if(camCameraEnabled){attachCamStudyPreview();updateCamCameraDOM()}
    }
    bindForms();
    try{igSectionAccents()}catch(_){}
    if(current==='challenges'){try{chHydrateProofs()}catch(_){}}
    updateTopFocusUI();
    try{updateStreakBadge()}catch(_){}
    if(current==='dashboard')startLiveCountdown();
    if(current==='practice' && practiceTab==='quiz' && activeQuiz && quizIdx<activeQuiz.length){
      startQuizStopwatch();
      if(!quizAnswered && getQuizPaceSec() && !quizPaceInterval)startQuizPace();
    }
    if(current==='focus'){
      const stBtn=document.getElementById('startTimer');
      const rsBtn=document.getElementById('resetTimer');
      if(stBtn)stBtn.onclick=startTimer;
      if(rsBtn)rsBtn.onclick=resetCurrentTimer;
      updateTimerDOM();
    }
  }catch(err){
    console.error('render failed',current,err);
    const viewEl=document.getElementById('view');
    if(viewEl)viewEl.innerHTML=`<div class="card"><h3>Screen load error</h3><p class="muted" style="font-size:12px;line-height:1.6">${esc(String(err&&err.message||err))}</p><div class="actions" style="margin-top:12px"><button type="button" class="btn" onclick="navigate('dashboard')">Reload Dashboard</button></div></div>`;
  }
}

function bindForms(){
  const bind=(id,fn)=>{const el=document.getElementById(id);if(el)el.onsubmit=async e=>{e.preventDefault();await fn(el)}};
  bind('taskForm',f=>{
    const remVal=(f.reminderAt?.value||'').trim();
    if(remVal&&('Notification' in window)&&Notification.permission==='default')askNotifyPermission(false);
    const fMins=parseInt(f.focusMins?.value,10);
    const mType=f.missionType?.value||suggestMissionType(f.text.value)||'Practice';
    let stage=f.stage?.value||'today';
    if(stage==='open') stage='closed';
    const difficulty=(f.difficulty?.value||'medium').toLowerCase();
    const taskDate=stage==='today'&&remVal&&/^\d{4}-\d{2}-\d{2}/.test(remVal)?remVal.slice(0,10):today();
    db.tasks.push({
      id:crypto.randomUUID(),
      date:taskDate,
      stage,
      text:f.text.value.trim(),
      subject:f.subject.value,
      missionType:mType,
      difficulty: ['easy','medium','hard'].includes(difficulty) ? difficulty : 'medium',
      done:false,
      ...(fMins>0?{focusMins:fMins}:{}),
      ...(remVal?{reminderAt:remVal,reminded:false}:{})
    });
    if(fMins>0 && !timerRunning){
      clearInterval(timerInterval);
      timerInitial=fMins*60;
      timerSeconds=fMins*60;
    }
    save();
    missionTab=stage;
    checkDueReminders();
    render();
    const where={closed:'🔐 Closed',today:'Today',open:'🔐 Closed'}[stage]||stage;
    toast(fMins>0?`Mission (${mType}) & ${fMins}m focus saved → ${where}.`:`Mission (${mType}) added → ${where}.`);
  });
  bind('sessionForm',f=>{
    let mins=parseInt(f.minutes.value,10);
    const qs=parseInt(f.questions?.value,10)||0;
    const dKey=/^\d{4}-\d{2}-\d{2}$/.test(f.date&&f.date.value||'')?f.date.value:today();
    const stT=(f.startTime&&f.startTime.value)||'',enT=(f.endTime&&f.endTime.value)||'';
    let startTs=0,endTs=0;
    if(stT&&enT){
      startTs=igTsFor(dKey,stT);endTs=igTsFor(dKey,enT);if(endTs<=startTs)endTs+=86400000;
      const calc=Math.round((endTs-startTs)/60000);
      if(!mins)mins=calc;
      else endTs=startTs+mins*60000;
    }else if(stT&&mins){startTs=igTsFor(dKey,stT);endTs=startTs+mins*60000}
    else if(enT&&mins){endTs=igTsFor(dKey,enT);startTs=endTs-mins*60000}
    if(!mins||mins<1||mins>1440){toast('Minutes daalo ya start + end time dono do.');return}
    const rec={id:crypto.randomUUID(),date:dKey,subject:f.subject.value,minutes:mins,questions:qs,topic:f.topic.value.trim(),seconds:mins*60};
    if(startTs&&endTs){rec.startTs=startTs;rec.endTs=endTs}
    db.sessions.push(rec);
    save();render();toast('Study session saved'+(rec.startTs?' · '+calTimeStr(rec.startTs)+' → '+calTimeStr(rec.endTs):'')+' ✅');
  });
  bind('mistakeForm',async f=>{
    let fileMeta={};
    const fileInput=f.attachment.files[0];
    if(fileInput){
      const saved=await storeFile(fileInput);
      fileMeta={fileId:saved.id,fileName:saved.name,fileType:saved.type};
    }
    db.mistakes.push({id:crypto.randomUUID(),date:today(),subject:f.subject.value,type:f.type.value,chapter:f.chapter.value.trim(),error:f.error.value.trim(),fix:f.fix.value.trim(),...fileMeta});
    save();render();toast('Mistake recorded.');
  });
  bind('vaultForm',async f=>{
    const fileInput=f.file.files[0];
    const link=(f.link?.value||'').trim();
    if(link&&!/^https?:\/\//i.test(link)){toast('Link http:// ya https:// se shuru hona chahiye.');return}
    if(!fileInput&&!link){toast('File ya link me se kuch to daalo.');return}
    const saved=fileInput?await storeFile(fileInput):null;
    db.vault=db.vault||[];
    db.vault.push({id:crypto.randomUUID(),date:today(),title:f.title.value.trim(),subject:f.subject.value,chapter:(f.chapter&&f.chapter.value)||'',category:f.category.value,...(saved?{fileId:saved.id,fileName:saved.name,fileType:saved.type}:{}),...(link?{link}:{})});
    save();render();toast('Saved to Study Vault.');
  });
  bind('revisionForm',f=>{ showRevisionForm=false;
    const d=today();
    db.revisions.push({id:crypto.randomUUID(),date:d,r3:addDays(d,3),r7:addDays(d,7),r21:addDays(d,21),chapter:f.chapter.value.trim(),subject:f.subject.value,kind:f.kind.value});
    save();render();toast('Revision logged (+3d / +7d / +21d scheduled).');
  });
  bind('upcomingForm',async f=>{
    let meta=null;
    const file=f.file.files[0];
    if(file){
      try{meta=await storeFile(file)}catch(_){toast('File save nahi hui, bina file ke save kar raha hoon.')}
    }
    db.upcomingTests=db.upcomingTests||[];
    const rec={id:crypto.randomUUID(),name:f.name.value.trim(),date:f.date.value,time:f.time.value||'',syllabus:f.syllabus.value.trim(),...(meta?{fileId:meta.id,fileName:meta.name,fileType:meta.type}:{})};
    rec.notified=igrisPassedTestStages(rec);
    db.upcomingTests.push(rec);
    if(('Notification' in window)&&Notification.permission==='default')askNotifyPermission(false);
    save();render();toast('Upcoming test added. Alerts: 1 din / 1 ghanta pehle + test time.');
  });
  bind('testForm',async f=>{
    const p=+f.physics.value||0,c=+f.chemistry.value||0,b=+f.biology.value||0;
    const manualScore=+f.score.value;
    const finalScore=(p||c||b)?(manualScore||p+c+b):manualScore;
    let meta=null;
    const file=f.file&&f.file.files[0];
    if(file){try{meta=await storeFile(file)}catch(_){toast('File save nahi hui, bina file ke save kar raha hoon.')}}
    const tid=crypto.randomUUID();
    db.tests.push({id:tid,date:today(),name:f.name.value.trim(),score:finalScore,accuracy:+f.accuracy.value||0,physics:p,chemistry:c,biology:b,analysis:'',analysisDone:!!(f.analysisDone&&f.analysisDone.checked),...(meta?{fileId:meta.id,fileName:meta.name,fileType:meta.type}:{})});
    analysisFocusTestId=tid;
    save();render();toast('Test saved in Test Center.');
  });
  bind('mockLabForm',async f=>{
    const paper={id:crypto.randomUUID(),name:f.name.value.trim(),date:f.date.value||today()};
    for(const [k,label,cap] of LAB_KEYS){
      const c=Math.floor(Number(f[k+'C'].value)||0);
      const w=Math.floor(Number(f[k+'W'].value)||0);
      if(c<0||w<0||c+w>cap){toast(`${label}: right + wrong cannot pass ${cap}.`);return}
      paper[k]={c,w};
    }
    const file=f.file&&f.file.files[0];
    if(file){
      try{
        const meta=await storeFile(file);
        paper.fileId=meta.id; paper.fileName=meta.name; paper.fileType=meta.type;
      }catch(_){toast('File save nahi hui, bina file ke save kar raha hoon.')}
    }
    db.mockLabs=db.mockLabs||[];
    db.mockLabs.push(paper);
    mockLabFocusId=paper.id;
    analysisFocusTestId=paper.id;
    save();render();toast('Paper saved in Test Center.');
  });
}

window.toggleTask=(id,v)=>{
  const t=db.tasks.find(x=>x.id===id);
  if(t){
    const wasDone = !!t.done;
    t.done=v;t.doneAt=v?today():null;
    // Sync linked backlog if present
    if(t.backlogId && Array.isArray(db.backlogs)){
      const b=db.backlogs.find(x=>x.id===t.backlogId);
      if(b){
        if(v){b.status='Completed';b.completedAt=(typeof blNowISO==='function'?blNowISO():new Date().toISOString());}
        else if(b.status==='Completed'){b.status='In Progress';b.completedAt=null;}
        b.updatedAt=(typeof blNowISO==='function'?blNowISO():new Date().toISOString());
        try{localStorage.setItem('igris_backlog_data_v1',JSON.stringify(db.backlogs))}catch(_){}
      }
    }
    if(!t.stage)t.stage='today';
    if(v && !wasDone){
      playSfx('bell');
      // Mark complete → award XP
      const diff = (t.difficulty || 'medium').toLowerCase();
      const pts = XP_DIFFICULTY[diff] || 15;
      addXp(pts, `${diff} mission`, {taskId: t.id, name: t.text});
    }else if(!v && wasDone){
      // Untick → remove the XP that was given for this task
      removeXpForTask(t.id);
      toast('Mission reopened • XP removed');
    }
  }
  save();render();
};
window.moveTask=(id,stage)=>{
  const t=db.tasks.find(x=>x.id===id);if(!t)return;
  if(stage==='open') stage='closed';
  t.stage=stage;
  if(stage==='today'){t.date=today();t.done=false;t.doneAt=null}
  save();render();
  toast(stage==='closed'?'🔐 Closed queue me add':stage==='today'?'Aaj ke daily mission me add ✅':'Updated');
};
window.setMissionTab=t=>{missionTab=t;render()};
window.setMistakeTab=t=>{mistakeTab=t;render()};
window.toggleMistake=id=>{let m=db.mistakes.find(x=>x.id===id);if(m){m.closed=!m.closed;m.closedAt=m.closed?today():null}save();render();toast(m&&m.closed?'Mistake closed.':'Mistake reopened.')};
window.deleteTask=id=>{db.tasks=db.tasks.filter(t=>t.id!==id);save();render();toast('Mission removed.')};
window.deleteChapter=(s,id)=>{if(!confirm('Delete this chapter and all its ticks and dates?'))return;db.chapters[s]=db.chapters[s].filter(x=>x.id!==id);save();keepScroll(render)};
window.removeItem=(list,id)=>{db[list]=db[list].filter(x=>x.id!==id);save();render();toast('Record removed.')};

const exportBtnEl=document.getElementById('exportBtn');
if(exportBtnEl)exportBtnEl.onclick=()=>igrisExportBackup();
try{chapterMigrate();chapterFixNames()}catch(e){console.warn('chapter migrate',e)}
try{
  if(!db.syllabusLoaded&&Object.values(db.chapters||{}).every(a=>!(a&&a.length)))loadSyllabus(true);
}catch(e){console.warn('syllabus seed',e)}
try{
  if(!db.analysisTopicsSeeded){
    seedAnalysisTopicsCore();
    db.analysisTopicsSeeded=true;
    save();
  }
}catch(e){console.warn('analysis topic seed',e);db.analysisTopicsSeeded=true}
try{applyAppTheme()}catch(_){}
try{render()}catch(e){console.error('boot render',e)}
try{checkDueReminders()}catch(_){}
clearInterval(reminderInterval);
reminderInterval=setInterval(checkDueReminders,15000);
const importBtnEl=document.getElementById('importBtn');
const importFileEl=document.getElementById('importFile');
if(importBtnEl&&importFileEl)importBtnEl.onclick=()=>importFileEl.click();
if(importFileEl)importFileEl.onchange=e=>{const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||!Array.isArray(d.tasks))throw new Error('bad');if(!confirm('Replace current data with this backup?')){e.target.value='';return}db={...seed(),...d};save();render();toast('Backup imported.')}catch(_){toast('Invalid backup file.')}e.target.value=''};r.readAsText(file)};

window.addEventListener('pagehide',()=>{
  try{flushMissionSession();flushPlainTimerSession();saveQuizProgress();save();stopCamStudyCamera(false)}catch(_){}
});
window.addEventListener('beforeunload',()=>{
  try{flushMissionSession();flushPlainTimerSession();saveQuizProgress();save();stopCamStudyCamera(false)}catch(_){}
});
document.addEventListener('visibilitychange',async()=>{
  if(document.hidden){try{flushMissionSession();flushPlainTimerSession();saveQuizProgress();save();if(camCameraEnabled)stopCamStudyCamera(false)}catch(_){}return}
  timerTick();
  checkDueReminders();
  const el=document.getElementById('timerFull');
  if(el&&!el.hidden&&'wakeLock' in navigator){try{wakeLock=await navigator.wakeLock.request('screen')}catch(_){}}
});


/* ===== Emoji fallback for old PCs/browsers that show ▯ boxes =====
   Only activates if the device can't draw color emoji. Uses Twemoji images (needs internet once; cached after). */
(function(){
  function colorEmojiOk(ch){
    try{
      const c=document.createElement('canvas');c.width=c.height=36;
      const x=c.getContext('2d');x.textBaseline='top';x.font='24px sans-serif';x.fillText(ch,2,2);
      const d=x.getImageData(0,0,36,36).data;
      for(let i=0;i<d.length;i+=4){
        if(d[i+3]>40&&(Math.abs(d[i]-d[i+1])>25||Math.abs(d[i+1]-d[i+2])>25))return true;
      }
      return false;
    }catch(e){return true} // can't test -> don't touch anything
  }
  function init(){
    if(colorEmojiOk('\u{1F600}')&&colorEmojiOk('\u{1F974}'))return; // emoji already fine here
    const s=document.createElement('script');
    s.src='https://cdn.jsdelivr.net/npm/@twemoji/api@15.1.0/dist/twemoji.min.js';
    s.crossOrigin='anonymous';
    s.onload=start;
    document.head.appendChild(s);
  }
  const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,SELECT:1,OPTION:1,TITLE:1,NOSCRIPT:1,INPUT:1};
  function escapeHtml(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function fixText(n){
    const p=n.parentNode;
    if(!p||SKIP[p.nodeName]||!window.twemoji||!twemoji.test(n.nodeValue))return;
    const box=document.createElement('span');
    box.innerHTML=twemoji.parse(escapeHtml(n.nodeValue),{folder:'svg',ext:'.svg',className:'emoji'});
    const frag=document.createDocumentFragment();
    while(box.firstChild)frag.appendChild(box.firstChild);
    p.replaceChild(frag,n);
  }
  function fixTree(root){
    if(!root||!root.isConnected)return;
    if(root.nodeType===3){fixText(root);return}
    if(root.nodeType!==1||SKIP[root.nodeName])return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
    const list=[];let n;
    while((n=w.nextNode()))list.push(n);
    list.forEach(fixText);
  }
  function start(){
    fixTree(document.body);
    const pending=new Set();let queued=false;
    const mo=new MutationObserver(muts=>{
      muts.forEach(m=>{
        if(m.type==='characterData')pending.add(m.target);
        else m.addedNodes.forEach(nd=>pending.add(nd));
      });
      if(queued)return;queued=true;
      requestAnimationFrame(()=>{
        queued=false;
        mo.disconnect();
        const items=Array.from(pending);pending.clear();
        items.forEach(fixTree);
        mo.observe(document.body,{childList:true,subtree:true,characterData:true});
      });
    });
    mo.observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* =====================================================================
   IGRIS long-term safety pack (v2026.12.10-1)
   - update system (version.json check + one-tap update)
   - backup reminder, save-failure alert, storage meter, iOS tip
   - share daily report, exam-year labels
   Everything here is wrapped in try/catch so it can never break the app.
   ===================================================================== */
function igrisBarHost(){
  let h=document.getElementById('igrisBars');
  if(h)return h;
  if(!document.getElementById('igrisBarsCss')){
    const st=document.createElement('style');
    st.id='igrisBarsCss';
    st.textContent='#igrisBars{position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:90;display:flex;flex-direction:column;gap:8px;max-width:520px;margin:0 auto;pointer-events:none}'
      +'.igris-bar{pointer-events:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 12px;border-radius:12px;font:12px/1.5 system-ui,-apple-system,sans-serif;background:#1d1a26;color:#f3f1f8;border:1px solid #4a4560;box-shadow:0 10px 30px #0007}'
      +'.igris-bar.warn{border-color:#d7b96e}.igris-bar.danger{border-color:#e0626f;background:#2a1519}.igris-bar.info{border-color:#6aa7ff}'
      +'.igris-bar .t{flex:1 1 200px}'
      +'.igris-bar button{font:600 11px system-ui,-apple-system,sans-serif;padding:6px 10px;border-radius:8px;border:1px solid #ffffff40;background:#ffffff14;color:inherit;cursor:pointer}'
      +'.igris-bar button.pri{background:#e8b94a;color:#1a1305;border-color:#e8b94a}';
    document.head.appendChild(st);
  }
  h=document.createElement('div');
  h.id='igrisBars';
  document.body.appendChild(h);
  return h;
}
function igrisDismissBar(id){
  try{const el=document.querySelector('#igrisBars [data-bar="'+id+'"]');if(el)el.remove()}catch(_){}
}
function igrisShowBar(o){
  const host=igrisBarHost();
  igrisDismissBar(o.id);
  const bar=document.createElement('div');
  bar.className='igris-bar '+(o.tone||'info');
  bar.setAttribute('data-bar',o.id);
  const t=document.createElement('span');
  t.className='t';
  t.textContent=o.text;
  bar.appendChild(t);
  (o.buttons||[]).forEach((b,i)=>{
    const btn=document.createElement('button');
    btn.type='button';
    btn.textContent=b.label;
    if(i===0)btn.className='pri';
    btn.onclick=()=>{try{b.onClick()}catch(e){console.warn(e)}};
    bar.appendChild(btn);
  });
  host.appendChild(bar);
}

/* ---------- backup ---------- */
function igrisExportBackup(){
  try{
    try{save()}catch(_){}
    const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='igris-backup-'+today()+'.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    try{localStorage.setItem('igris-last-backup',String(Date.now()))}catch(_){}
    igrisDismissBar('backup');
    igrisDismissBar('savefail');
    toast('Backup downloaded ✅ Isse Drive / WhatsApp me bhi save kar lo.');
  }catch(e){toast('Backup fail: '+(e&&e.message||e))}
}
window.igrisExportBackup=igrisExportBackup;

let _igrisSaveFailAt=0;
function igrisSaveFailed(){
  const now=Date.now();
  if(now-_igrisSaveFailAt<30000)return;
  _igrisSaveFailAt=now;
  igrisShowBar({id:'savefail',tone:'danger',
    text:'⚠️ Storage full — naya data SAVE NAHI ho raha! Abhi backup download karo, phir Practice me purane MCQs / quizzes delete karo.',
    buttons:[{label:'💾 Backup lo',onClick:igrisExportBackup}]});
}

function igrisBackupReminder(){
  try{
    const now=Date.now();
    let first=+localStorage.getItem('igris-first-seen')||0;
    if(!first){first=now;localStorage.setItem('igris-first-seen',String(now))}
    const hasData=(db.tasks&&db.tasks.length)||(db.sessions&&db.sessions.length)||(db.practiceLogs&&db.practiceLogs.length);
    if(!hasData)return;
    const lastRaw=+localStorage.getItem('igris-last-backup')||0;
    const last=lastRaw||first;
    const snooze=+localStorage.getItem('igris-backup-snooze')||0;
    const days=Math.floor((now-last)/864e5);
    if(days<7||now<snooze)return;
    igrisShowBar({id:'backup',tone:'warn',
      text:'💾 '+(lastRaw?days+' din se backup nahi liya.':'Abhi tak backup nahi liya.')+' Phone/browser reset hua toh sab data ja sakta hai.',
      buttons:[
        {label:'💾 Backup lo',onClick:igrisExportBackup},
        {label:'Baad me',onClick:()=>{try{localStorage.setItem('igris-backup-snooze',String(Date.now()+2*864e5))}catch(_){}igrisDismissBar('backup')}}
      ]});
  }catch(_){}
}

function igrisCheckStorage(){
  try{
    let n=0;
    [KEY,QUIZ_KEY].forEach(k=>{const v=localStorage.getItem(k);if(v)n+=v.length});
    const pct=Math.round(n/2500000*100);
    if(pct<70)return;
    if(localStorage.getItem('igris-storage-warn')===today())return;
    localStorage.setItem('igris-storage-warn',today());
    igrisShowBar({id:'storage',tone:pct>=90?'danger':'warn',
      text:'🗄️ App ka storage ~'+Math.min(pct,100)+'% bhar chuka hai. Backup lo aur Practice me purane MCQs delete kar do, warna naya data save hona band ho sakta hai.',
      buttons:[{label:'💾 Backup lo',onClick:igrisExportBackup},{label:'Theek hai',onClick:()=>igrisDismissBar('storage')}]});
  }catch(_){}
}

async function igrisRequestPersist(){
  try{
    if(!navigator.storage||!navigator.storage.persist)return;
    if(await navigator.storage.persisted())return;
    if(localStorage.getItem('igris-persist-day')===today())return;
    localStorage.setItem('igris-persist-day',today());
    await navigator.storage.persist();
  }catch(_){}
}

function igrisIosTip(){
  try{
    const ua=navigator.userAgent||'';
    const isIos=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    const standalone=navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
    if(!isIos||standalone||localStorage.getItem('igris-ios-tip'))return;
    igrisShowBar({id:'ios',tone:'warn',
      text:'📱 iPhone tip: Share → "Add to Home Screen" karo. Safari me 7 din site na kholne par browser data hata sakta hai; Home Screen app me aisa nahi hota.',
      buttons:[{label:'Samajh gaya',onClick:()=>{try{localStorage.setItem('igris-ios-tip','1')}catch(_){}igrisDismissBar('ios')}}]});
  }catch(_){}
}

/* ---------- exam year labels ---------- */
function igrisSyncExamYear(){
  try{
    document.querySelectorAll('.sidebar-bottom small').forEach(el=>{
      el.textContent=el.textContent.replace(/NEET \d{4}/,'NEET '+examYear());
    });
  }catch(_){}
}

/* ---------- update system ---------- */
let _igrisLatest='';
let _igrisShownFor='';
let _igrisLastUpdChk=0;
async function igrisCheckUpdate(manual){
  _igrisLastUpdChk=Date.now();
  try{
    const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});
    if(!r.ok)throw new Error('http '+r.status);
    const j=await r.json();
    const latest=String((j&&j.version)||'');
    if(latest&&latest!==APP_VERSION){
      let tried='';
      try{tried=localStorage.getItem('igris-upd-tried')||''}catch(_){}
      if(!manual&&tried===latest){console.warn('update loop guard: version.json says',latest,'but app is',APP_VERSION);return 'stuck'}
      _igrisLatest=latest;
      if(_igrisShownFor!==latest||manual){
        _igrisShownFor=latest;
        igrisShowBar({id:'update',tone:'info',
          text:'🆕 Naya update aaya (v'+latest+')'+(j.notes?': '+String(j.notes).slice(0,140):''),
          buttons:[{label:'🔄 Update karo',onClick:igrisApplyUpdate},{label:'Baad me',onClick:()=>igrisDismissBar('update')}]});
      }
      return 'new';
    }
    if(manual)toast('Latest version chal raha hai ✅ (v'+APP_VERSION+')');
    return 'same';
  }catch(e){
    if(manual)toast('Update check nahi ho paya (internet check karo).');
    return 'err';
  }
}
async function igrisApplyUpdate(){
  try{
    if(typeof timerRunning!=='undefined'&&timerRunning&&!confirm('Focus timer chal raha hai. Update ke liye page reload hoga. Phir bhi update karein?'))return;
    toast('Updating… ⏳');
    try{save()}catch(_){}
    try{localStorage.setItem('igris-upd-tried',_igrisLatest||'')}catch(_){}
    if('serviceWorker' in navigator){
      const regs=await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r=>r.unregister().catch(()=>{})));
    }
    if(window.caches){
      const ks=await caches.keys();
      await Promise.all(ks.map(k=>caches.delete(k)));
    }
    try{
      const res=await fetch('index.html?t='+Date.now(),{cache:'reload'});
      const html=await res.text();
      const doc=new DOMParser().parseFromString(html,'text/html');
      const urls=[...doc.querySelectorAll('script[src],link[rel="stylesheet"]')]
        .map(el=>new URL(el.getAttribute('src')||el.getAttribute('href'),location.href))
        .filter(u=>u.origin===location.origin)
        .map(u=>u.href);
      await Promise.allSettled(urls.map(u=>fetch(u,{cache:'reload'})));
    }catch(_){}
    try{localStorage.setItem('igris-boot-v',_igrisLatest||String(Date.now()))}catch(_){}
    location.reload();
  }catch(e){
    toast('Update fail hua. Page ko ek baar manually refresh karo.');
  }
}
window.igrisCheckUpdate=igrisCheckUpdate;
window.igrisApplyUpdate=igrisApplyUpdate;

function igrisInitFooter(){
  try{
    const f=document.querySelector('footer');
    if(!f||document.getElementById('igrisVerLink'))return;
    const sp=document.createElement('span');sp.textContent='•';
    const a=document.createElement('a');
    a.id='igrisVerLink';a.href='#';a.textContent='v'+APP_VERSION;a.title='Update check karo';
    a.style.cssText='color:inherit;text-decoration:underline;cursor:pointer';
    a.onclick=e=>{e.preventDefault();igrisCheckUpdate(true)};
    f.appendChild(document.createTextNode(' '));f.appendChild(sp);f.appendChild(document.createTextNode(' '));f.appendChild(a);
  }catch(_){}
}

/* ---------- share today's report (for YPT / WhatsApp) ---------- */
window.shareDailyReport=async()=>{
  try{
    db.settings=db.settings||{};
    let nm=db.settings.shareName||'';
    if(!nm){
      const a=prompt('Group me kaunsa naam dikhana hai? (sirf ek baar puchhunga)','');
      if(a===null)return;
      nm=String(a).trim().slice(0,30);
      if(nm){db.settings.shareName=nm;save()}
    }
    const tasks=todayTasks(),done=tasks.filter(t=>t.done).length;
    const xr=getXpRank(db.xp||0);
    const cd=getCountdownParts();
    const lines=[
      '⚔️ '+(nm||'Warrior')+' • Aaj ka report',
      '📅 '+dateText(),
      '⏱️ Focus: '+todayFocusLabel(),
      '✅ Missions: '+done+'/'+tasks.length,
      '📝 MCQs: '+totalQuestionsToday(),
      '🔥 Streak: '+streakLabel(),
      (xr&&xr.title?((xr.emoji||'🎖️')+' '+xr.title):'')
    ];
    if(cd.days>0)lines.push('⏳ NEET '+examYear()+': '+cd.days+' din baaki');
    const text=lines.filter(Boolean).join('\n');
    if(navigator.share){
      try{await navigator.share({text});return}
      catch(e){if(e&&e.name==='AbortError')return}
    }
    try{await navigator.clipboard.writeText(text);toast('Report copy ho gayi 📋 Group me paste kar do')}
    catch(_){prompt('Copy karke group me paste karo:',text)}
  }catch(e){toast('Report nahi ban payi.');console.warn(e)}
};

/* ---------- boot ---------- */
(function igrisBoot(){
  try{
    if(/[?&]u=\d+/.test(location.search)&&history.replaceState)history.replaceState(null,'',location.pathname+location.hash);
  }catch(_){}
  try{
    const prev=localStorage.getItem('igris-last-version');
    if(prev&&prev!==APP_VERSION)setTimeout(()=>toast('✅ Updated to v'+APP_VERSION),1200);
    localStorage.setItem('igris-last-version',APP_VERSION);
  }catch(_){}
  igrisInitFooter();
  igrisSyncExamYear();
  setTimeout(()=>{
    if(window.__igrisCorruptLoad){
      igrisShowBar({id:'corrupt',tone:'danger',
        text:'⚠️ Saved data padhne me error aaya. Purani raw copy browser me bacha ke rakhi hai. Backup file ho toh Import karo.',
        buttons:[{label:'⇩ Import backup',onClick:()=>{const b=document.getElementById('importBtn');if(b)b.click()}},{label:'Theek hai',onClick:()=>igrisDismissBar('corrupt')}]});
    }
    igrisCheckStorage();
    igrisCheckUpdate(false);
  },2500);
  setTimeout(igrisBackupReminder,4500);
  setTimeout(igrisIosTip,6500);
  setTimeout(igrisRequestPersist,8000);
  setInterval(()=>igrisCheckUpdate(false),20*60*1000);
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden&&Date.now()-_igrisLastUpdChk>5*60*1000)igrisCheckUpdate(false);
  });
})();

/* =====================================================================
   Upcoming-test reminders + background-tab heartbeat (laptop fix)
   ===================================================================== */
function testStartMs(t){
  if(!t||!t.date)return NaN;
  const [y,m,d]=String(t.date).split('-').map(Number);
  const [hh,mm]=String(t.time||'09:00').split(':').map(Number);
  return new Date(y,(m||1)-1,d||1,hh||0,mm||0,0,0).getTime();
}
function testStages(t){
  const s=testStartMs(t);
  return [{k:'d1',at:s-864e5},{k:'h1',at:s-36e5},{k:'h0',at:s}];
}
function igrisPassedTestStages(t){
  const now=Date.now(),o={};
  testStages(t).forEach(st=>{if(!Number.isNaN(st.at)&&st.at<=now)o[st.k]=now});
  return o;
}
function checkUpcomingTests(){
  const list=db.upcomingTests||[];
  if(!list.length)return false;
  const now=Date.now();
  for(const t of list){
    const start=testStartMs(t);
    if(Number.isNaN(start)||now>start+6*36e5)continue;
    t.notified=t.notified||{};
    const due=testStages(t).filter(st=>now>=st.at&&!t.notified[st.k]);
    if(!due.length)continue;
    due.forEach(st=>{t.notified[st.k]=now});   // fire only the latest stage if the app was closed for a while
    const k=due[due.length-1].k;
    const when=`${dateText(t.date)}${t.time?' • '+t.time:''}`;
    const syl=t.syllabus?` Syllabus: ${String(t.syllabus).replace(/\s+/g,' ').slice(0,90)}`:'';
    const msg={
      d1:{title:'TEST KAL HAI',head:`📝 Kal test hai: ${t.name}`,body:`${when}.${syl}`},
      h1:{title:'TEST 1 GHANTE ME',head:`⏳ 1 ghante me test: ${t.name}`,body:`${when}. Ab last revision aur ready ho jao.`},
      h0:{title:'TEST START',head:`🚨 Test ka time ho gaya: ${t.name}`,body:`${when}. All the best, Warrior! 💪`}
    }[k];
    showReminderAlert({id:'test-'+t.id,subject:'Test',text:t.name},{
      title:msg.title+' • '+String(t.name).toUpperCase().slice(0,40),
      body:msg.body,
      toast:msg.head,
      pushTitle:msg.head,
      pushBody:msg.body,
      tag:'igris-test-'+t.id,
      view:'testcenter',
      openLabel:'Open Test Center',
      after:()=>{if(typeof setTestCenterTab==='function')setTestCenterTab('upcoming')}
    });
    return true;   // one alert per tick; others fire on the next tick
  }
  return false;
}
function igrisNotifGap(){
  try{return (matchMedia('(pointer:fine)').matches&&!matchMedia('(pointer:coarse)').matches)?60000:15000}catch(_){return 15000}
}
/* Chrome throttles setInterval in background tabs (≈1/min). A Worker heartbeat is not throttled,
   so timer-finish and reminders still fire on time when the laptop tab is hidden. */
function igrisStartHeartbeat(){
  try{
    if(window.__igrisHB||!window.Worker||!window.Blob||!window.URL)return;
    const w=new Worker(URL.createObjectURL(new Blob(['setInterval(function(){postMessage(1)},1000)'],{type:'text/javascript'})));
    window.__igrisHB=w;
    let last=0;
    w.onmessage=()=>{
      if(!document.hidden)return;
      try{timerTick()}catch(_){}
      const now=Date.now();
      if(now-last>=15000){last=now;try{checkDueReminders()}catch(_){}}
    };
  }catch(e){console.warn('heartbeat',e)}
}
igrisStartHeartbeat();

/* =====================================================================
   Weak Chapter Radar (beside Revision queue) + Quick Log (1-tap practice)
   NOTE: only function declarations / window props here (boot render runs before this block).
   ===================================================================== */
function igrisNorm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'')}
function igrisSameChapter(a,b){
  a=igrisNorm(a);b=igrisNorm(b);
  if(!a||!b)return false;
  if(a===b)return true;
  return a.length>=5&&b.length>=5&&(a.includes(b)||b.includes(a));
}

/* ===== Subject HQ merged helpers ===== */
window.hqOpenChapter=id=>{hqFocusChapterId=id;hqShowMaterialForm=false;keepScroll(render)};
window.hqCloseChapter=()=>{hqFocusChapterId=null;try{if(window.IGRIS_LECTURES)IGRIS_LECTURES.resetOnClose()}catch(_){}keepScroll(render)};
window.hqAddTodo=(e,chId)=>{
  e.preventDefault();
  const cfg=TRACK[trackTab];
  const c=(db.chapters[cfg.sub]||[]).find(x=>x.id===chId);
  if(!c)return;
  const text=(e.target.text&&e.target.text.value||'').trim();
  if(!text)return;
  c.todos=c.todos||[];
  const priority=String(e.target.priority&&e.target.priority.value||'').trim();
  c.todos.push({id:crypto.randomUUID(),text,priority,done:false,at:Date.now()});
  e.target.reset();
  save();keepScroll(render);toast('To-do added ✅');
};
window.hqAddTodoPriority=(chId)=>{
  const cfg=TRACK[trackTab];const c=(db.chapters[cfg.sub]||[]).find(x=>x.id===chId);if(!c)return;
  const name=prompt('New to-do priority name (e.g. NCERT, Module, Test):');if(!name)return;
  const p=name.trim();if(!p)return;c.todoPriorities=c.todoPriorities||['Lecture','DPP'];
  if(c.todoPriorities.some(x=>String(x).toLowerCase()===p.toLowerCase())){toast('Priority already exists');return}
  c.todoPriorities.push(p);save();keepScroll(render);toast('Priority added ✅');
};
window.hqToggleTodo=(chId,todoId)=>{
  const cfg=TRACK[trackTab];
  const c=(db.chapters[cfg.sub]||[]).find(x=>x.id===chId);
  if(!c||!c.todos)return;
  const t=c.todos.find(x=>x.id===todoId);if(!t)return;
  t.done=!t.done;save();keepScroll(render);
};
window.hqDeleteTodo=(chId,todoId)=>{
  const cfg=TRACK[trackTab];
  const c=(db.chapters[cfg.sub]||[]).find(x=>x.id===chId);
  if(!c||!c.todos)return;
  c.todos=c.todos.filter(x=>x.id!==todoId);save();keepScroll(render);
};
window.hqSaveMaterial=async(chId)=>{
  const cfg=TRACK[trackTab];
  const c=(db.chapters[cfg.sub]||[]).find(x=>x.id===chId);
  if(!c){toast('Chapter nahi mila');return}
  const form=document.getElementById('hqVaultForm');
  if(!form)return;
  const fd=new FormData(form);
  const title=String(fd.get('title')||'').trim();
  if(!title){toast('Title likho');return}
  const category=String(fd.get('category')||'Screenshot / Diagram');
  const link=String(fd.get('link')||'').trim();
  const file=fd.get('file');
  let fileId=null,fileName='',fileType='';
  try{
    if(file&&file.size){
      const saved=await storeFile(file);
      fileId=saved&&saved.id?saved.id:null;
      fileName=(saved&&saved.name)||file.name||'';
      fileType=(saved&&saved.type)||file.type||'';
    }
  }catch(err){console.warn(err);toast('File save fail');return}
  if(!fileId&&!link){toast('File ya link zaroori hai');return}
  db.vault=db.vault||[];
  db.vault.push({
    id:crypto.randomUUID(),
    title,
    subject:cfg.sub==='Chemistry'? 'Chemistry' : (cfg.sub||trackTab),
    chapter:c.name,
    category,
    link:link||'',
    fileId,
    fileName,
    fileType,
    at:Date.now(),
    date:today()
  });
  save();form.reset();keepScroll(render);toast('Material saved to chapter 📁');
};

function weakRadarList(limit){
  limit=limit||5;
  const items=[];
  const get=(sub,name)=>{
    for(const o of items){
      if((!sub||!o.sub||o.sub==='General'||o.sub===sub)&&igrisSameChapter(o.name,name))return o;
    }
    const o={sub:sub||'General',name:String(name),score:0,why:[]};
    items.push(o);return o;
  };
  // a) chapters marked weak in Subject HQ
  for(const sub of Object.keys(db.chapters||{})){
    for(const c of (db.chapters[sub]||[])){
      const wt=(c.weakTopics||'').trim();
      if(c.strength==='Weak'||wt){
        const o=get(sub,c.name);
        o.score+=4;
        o.why.push(wt?'Weak: '+wt.slice(0,28):'Marked weak');
      }
    }
  }
  // b) open mistakes
  try{
    for(const m of mistakeInsights()){
      const ch=String(m.chapter||'');
      if(!ch||ch==='General'||ch==='Quiz Practice')continue;
      const weakN=Object.entries(m.types||{}).filter(([k])=>WEAKISH_TYPES.includes(k)).reduce((a,[,n])=>a+n,0);
      const o=get(m.sub,ch);
      o.score+=Math.min(m.total,6)+Math.min(weakN,3);
      o.why.push(m.total+' open mistake'+(m.total>1?'s':''));
    }
  }catch(_){}
  // c) overdue / due-today spaced revisions
  try{
    for(const r of dueRevisionsList()){
      if(!r.chapter)continue;
      const o=get(r.subject,r.chapter);
      const red=r.pending&&r.pending.state==='red';
      o.score+=red?3:2;
      o.why.push(red?'Revision overdue':'Revision due today');
    }
  }catch(_){}
  // d) practice gap (only for chapters that already look weak)
  const tk=today();
  for(const o of items){
    if(o.score<=0)continue;
    let last='';
    for(const p of (db.practiceLogs||[])){
      if(igrisSameChapter(p.chapter,o.name)&&(!o.sub||o.sub==='General'||p.subject===o.sub)&&(p.date||'')>last)last=p.date;
    }
    if(!last){o.score+=2;o.why.push('Practice nahi hui')}
    else{
      const gap=Math.round((new Date(tk+'T12:00:00')-new Date(last+'T12:00:00'))/864e5);
      if(gap>=10){o.score+=2;o.why.push('Practice '+gap+'d pehle')}
    }
  }
  return items.filter(o=>o.score>=3).sort((a,b)=>b.score-a.score||String(a.name).localeCompare(String(b.name))).slice(0,limit);
}
function weakRadarHTML(){
  const list=weakRadarList(5);
  const enc=x=>encodeURIComponent(String(x||'')).replace(/'/g,'%27');
  const body=list.length
    ?list.map(o=>`<div class="list-item"><div><b>${esc(o.name)}</b><div class="muted">${esc(o.sub)} • ${esc(o.why.slice(0,3).join(' • '))}</div></div><button type="button" class="btn secondary" style="padding:4px 8px;font-size:10px;white-space:nowrap" onclick="addRadarMission('${enc(o.sub)}','${enc(o.name)}')">＋ Mission</button></div>`).join('')
     +`<div class="actions" style="margin-top:10px"><button type="button" class="btn" style="padding:6px 10px" onclick="addRadarTop3()">＋ Top 3 as today's missions</button></div>`
    :'<div class="empty">Abhi koi weak chapter nahi 🎉 Subject HQ me chapter ko Weak mark karo ya Mistake Hunter me galtiyan log karo, radar khud suggest karega.</div>';
  return `<div class="card" style="margin-bottom:0;height:100%">
    <div class="section-head" style="margin-top:0"><h3>🎯 Weak chapter radar</h3><small>FIX TODAY</small></div>
    ${body}
  </div>`;
}
function revRadarRowHTML(){
  try{
    if(!document.getElementById('igrisRrCss')){
      const st=document.createElement('style');st.id='igrisRrCss';
      st.textContent='.rr-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;align-items:stretch}.rr-row>div{min-width:0}@media(max-width:760px){.rr-row{grid-template-columns:1fr}}';
      document.head.appendChild(st);
    }
  }catch(_){}
  const rq=revisionQueueHTML(true);
  const rd=weakRadarHTML();
  return rq?`<div class="rr-row"><div>${rq}</div><div>${rd}</div></div>`:`<div style="margin-bottom:14px">${rd}</div>`;
}
function igrisAddWeakMission(sub,name){
  const exists=db.tasks.some(t=>!t.done&&isDaily(t)&&t.date===today()&&String(t.text||'').includes(name));
  if(exists)return false;
  db.tasks.push({id:crypto.randomUUID(),date:today(),text:`${name}: 20 MCQ + short revision`,subject:sub||'General',stage:'today',missionType:'Practice',done:false,focusMins:45,source:'radar'});
  return true;
}
window.addRadarMission=(sub,name)=>{
  sub=decodeURIComponent(sub||'');name=decodeURIComponent(name||'');
  if(!name)return;
  const added=igrisAddWeakMission(sub,name);
  save();render();
  toast(added?`Mission added for today: ${name} ✅`:'Ye mission aaj ke liye pehle se hai.');
};
window.addRadarTop3=()=>{
  let n=0;
  for(const o of weakRadarList(3))if(igrisAddWeakMission(o.sub,o.name))n++;
  save();render();
  toast(n?`${n} mission(s) added for today ✅`:'Top 3 pehle se aaj ke missions me hain.');
};

/* ---------- Quick log ---------- */
function recentPracticeCombos(max){
  const seen=new Set(),out=[],logs=db.practiceLogs||[];
  for(let i=logs.length-1;i>=0&&out.length<(max||5);i--){
    const p=logs[i];
    if(!p||!p.subject||!p.source||!p.chapter)continue;
    const k=[p.subject,p.source,p.chapter].map(x=>String(x).toLowerCase()).join('|');
    if(seen.has(k))continue;
    seen.add(k);out.push({subject:p.subject,source:p.source,chapter:p.chapter});
  }
  return out;
}
function quickLogHTML(){
  const combos=recentPracticeCombos(5);
  if(!combos.length){
    return `<div class="card" style="margin-bottom:14px"><div class="section-head" style="margin-top:0"><h3>⚡ Quick log</h3><small>1 TAP</small></div><div class="muted" style="font-size:12px;line-height:1.6">Practice Log me ek baar entry daalo, phir yahan se "same as last" questions 1 tap me add honge. <button type="button" class="btn secondary" style="padding:4px 8px;font-size:10px;margin-left:6px" onclick="navigate('practicelog')">Open Practice Log</button></div></div>`;
  }
  const idx=Math.min(Math.max(0,window.__qlIdx||0),combos.length-1);
  const opts=combos.map((c,i)=>`<option value="${i}"${i===idx?' selected':''}>${esc(c.subject)} • ${esc(c.source)} • ${esc(c.chapter)}</option>`).join('');
  return `<div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>⚡ Quick log</h3><small>SAME AS LAST • 1 TAP</small></div>
    <div class="actions" style="gap:8px;flex-wrap:wrap;align-items:center">
      <select id="qlCombo" onchange="setQuickLogCombo(this.value)" style="flex:1 1 220px;min-width:0">${opts}</select>
      ${[10,20,30,40].map(n=>`<button type="button" class="btn" style="padding:6px 12px" onclick="quickLogAdd(${n})">+${n}</button>`).join('')}
      <button type="button" class="btn secondary" style="padding:6px 12px" onclick="quickLogAdd(0)">Custom</button>
    </div>
  </div>`;
}
window.setQuickLogCombo=i=>{window.__qlIdx=parseInt(i,10)||0};
window.quickLogAdd=n=>{
  const combos=recentPracticeCombos(5);
  const c=combos[Math.min(Math.max(0,window.__qlIdx||0),combos.length-1)];
  if(!c){toast('Pehle Practice Log me ek entry daalo.');return}
  if(!n){
    const v=prompt(`Kitne questions? (${c.chapter})`,'15');
    if(v===null)return;
    n=parseInt(v,10);
  }
  if(!n||n<1||n>500){toast('Questions 1 se 500 ke beech likho.');return}
  db.practiceLogs=db.practiceLogs||[];
  db.practiceLogs.push({id:crypto.randomUUID(),date:today(),subject:c.subject,source:c.source,chapter:c.chapter,questions:n,note:'quick log'});
  save();render();
  toast(`+${n} Qs logged • ${c.chapter} (${c.source})`);
};

/* =====================================================================
   BACKLOG RECOVERY HQ — Complete Feature (v2026.12.19)
   Master record of pending lectures, revision, DPPs, PYQs, etc.
   ===================================================================== */
const BACKLOG_KEY = 'igris_backlog_data_v1';
const BACKLOG_TASK_TYPES = ['Lecture','Revision','DPP','KPP','PYQ','NCERT Reading','Module Practice','Mock Test Analysis','Error Revision','Other'];
const BACKLOG_PRIORITIES = ['High','Medium','Low'];
const BACKLOG_STATUSES = ['Pending','In Progress','Completed'];
const BACKLOG_SUBJECTS = ['Physics','Chemistry','Biology'];

let backlogFilter = 'All';
let backlogSubjectFilter = 'All';
let backlogSearch = '';
let backlogSort = 'priority';
let backlogShowForm = false;
let backlogEditId = null;
let backlogMissionSelect = new Set();
let backlogTab = 'dashboard'; // dashboard | list | mission | analytics

function ensureBacklogs(){
  if(!Array.isArray(db.backlogs)) db.backlogs = [];
  return db.backlogs;
}

function loadBacklogFromDedicated(){
  try{
    const raw = localStorage.getItem(BACKLOG_KEY);
    if(!raw) return;
    const parsed = JSON.parse(raw);
    if(Array.isArray(parsed) && parsed.length && (!db.backlogs || !db.backlogs.length)){
      db.backlogs = parsed;
    }
  }catch(e){ console.warn('backlog load', e); }
}

function persistBacklogs(){
  ensureBacklogs();
  try{ localStorage.setItem(BACKLOG_KEY, JSON.stringify(db.backlogs)); }catch(_){}
  save();
}

function blNewId(){ return (crypto.randomUUID ? crypto.randomUUID() : ('bl'+Date.now()+Math.random().toString(36).slice(2,8))); }

function blNowISO(){ return new Date().toISOString(); }

function isOverdue(b){
  if(!b.dueDate || b.status === 'Completed') return false;
  return b.dueDate < today();
}

function blStats(){
  const list = ensureBacklogs();
  const total = list.length;
  const pending = list.filter(b => b.status === 'Pending').length;
  const inProg = list.filter(b => b.status === 'In Progress').length;
  const completed = list.filter(b => b.status === 'Completed').length;
  const pct = total ? Math.round(completed * 100 / total) : 0;
  const overdue = list.filter(isOverdue).length;
  const hoursPending = list.filter(b => b.status !== 'Completed').reduce((a,b)=>a+(Number(b.estimatedMinutes)||0),0)/60;
  return { total, pending, inProg, completed, pct, overdue, hoursPending };
}

function blFiltered(){
  let list = ensureBacklogs().slice();
  if(backlogSubjectFilter !== 'All') list = list.filter(b => b.subject === backlogSubjectFilter);
  if(backlogFilter === 'Pending') list = list.filter(b => b.status === 'Pending');
  else if(backlogFilter === 'In Progress') list = list.filter(b => b.status === 'In Progress');
  else if(backlogFilter === 'Completed') list = list.filter(b => b.status === 'Completed');
  else if(backlogFilter === 'High Priority') list = list.filter(b => b.priority === 'High' && b.status !== 'Completed');
  else if(backlogFilter === 'Overdue') list = list.filter(isOverdue);
  if(backlogSearch.trim()){
    const q = backlogSearch.trim().toLowerCase();
    list = list.filter(b => (b.chapter||'').toLowerCase().includes(q) || (b.taskName||'').toLowerCase().includes(q) || (b.notes||'').toLowerCase().includes(q) || (b.taskType||'').toLowerCase().includes(q));
  }
  // sort
  if(backlogSort === 'priority'){
    const order = {High:0, Medium:1, Low:2};
    list.sort((a,b)=>(order[a.priority]??3)-(order[b.priority]??3) || (a.createdAt||'').localeCompare(b.createdAt||''));
  } else if(backlogSort === 'oldest') list.sort((a,b)=>(a.createdAt||'').localeCompare(b.createdAt||''));
  else if(backlogSort === 'due') list.sort((a,b)=>{
    if(!a.dueDate && !b.dueDate) return 0;
    if(!a.dueDate) return 1;
    if(!b.dueDate) return -1;
    return a.dueDate.localeCompare(b.dueDate);
  });
  else if(backlogSort === 'shortest') list.sort((a,b)=>(Number(a.estimatedMinutes)||9999)-(Number(b.estimatedMinutes)||9999));
  else if(backlogSort === 'recent') list.sort((a,b)=>(b.createdAt||'').localeCompare(a.createdAt||''));
  return list;
}

function blCategoryOf(b){
  const t = (b.taskType||'').toLowerCase();
  if(t.includes('lecture')) return 'Lecture';
  if(t.includes('revision') || t.includes('ncert')) return 'Revision';
  if(['dpp','kpp','pyq','module'].some(x=>t.includes(x))) return 'Practice';
  if(t.includes('mock') || t.includes('error') || t.includes('test')) return 'Test';
  return 'Other';
}

window.setBacklogFilter = f => { backlogFilter = f; keepScroll(render); };
window.setBacklogSubject = s => { backlogSubjectFilter = s; keepScroll(render); };
window.setBacklogSearch = q => { backlogSearch = q; keepScroll(render); };
window.setBacklogSort = s => { backlogSort = s; keepScroll(render); };
window.setBacklogTab = t => { backlogTab = t; keepScroll(render); };
window.toggleBacklogForm = (id) => {
  backlogEditId = id || null;
  backlogShowForm = true;
  keepScroll(render);
};
window.closeBacklogForm = () => { backlogShowForm = false; backlogEditId = null; keepScroll(render); };

window.saveBacklogTask = (e) => {
  e.preventDefault();
  const f = e.target;
  const subject = f.subject.value;
  const chapter = (f.chapter.value||'').trim();
  const taskName = (f.taskName.value||'').trim();
  const taskType = f.taskType.value;
  if(!subject || !chapter || !taskName || !taskType){ toast('Subject, Chapter, Task Name aur Type required hain.'); return; }
  const priority = f.priority.value || 'Medium';
  const estimatedMinutes = parseInt(f.estimatedMinutes.value,10) || 0;
  const dueDate = (f.dueDate.value||'').trim() || null;
  const reason = (f.reason.value||'').trim();
  const notes = (f.notes.value||'').trim();
  ensureBacklogs();
  if(backlogEditId){
    const b = db.backlogs.find(x => x.id === backlogEditId);
    if(b){
      Object.assign(b, { subject, chapter, taskName, taskType, priority, estimatedMinutes, dueDate, reason, notes, updatedAt: blNowISO() });
      toast('Backlog updated ✅');
    }
  } else {
    db.backlogs.push({
      id: blNewId(),
      subject, chapter, taskName, taskType, priority,
      estimatedMinutes, dueDate, reason, notes,
      status: 'Pending',
      createdAt: blNowISO(),
      updatedAt: blNowISO(),
      completedAt: null,
      dailyMissionAssignments: []
    });
    toast('Backlog added ✅');
  }
  persistBacklogs();
  backlogShowForm = false;
  backlogEditId = null;
  render();
};

window.blStart = id => {
  const b = ensureBacklogs().find(x => x.id === id);
  if(!b || b.status === 'Completed') return;
  b.status = 'In Progress';
  b.updatedAt = blNowISO();
  persistBacklogs();
  keepScroll(render);
  toast('Started: ' + b.taskName);
};

window.blComplete = id => {
  const b = ensureBacklogs().find(x => x.id === id);
  if(!b) return;
  b.status = 'Completed';
  b.completedAt = blNowISO();
  b.updatedAt = blNowISO();
  // also mark linked daily mission if any for today
  const assign = (b.dailyMissionAssignments||[]).find(a => a.date === today());
  if(assign){
    const t = (db.tasks||[]).find(x => x.id === assign.taskId);
    if(t && !t.done){ t.done = true; }
  }
  persistBacklogs();
  keepScroll(render);
  toast('Completed 🎉 ' + b.taskName);
};

window.blDelete = id => {
  if(!confirm('Delete this backlog permanently?')) return;
  db.backlogs = ensureBacklogs().filter(x => x.id !== id);
  persistBacklogs();
  keepScroll(render);
  toast('Deleted');
};

window.blReschedule = id => {
  const b = ensureBacklogs().find(x => x.id === id);
  if(!b) return;
  const d = prompt('New due date (YYYY-MM-DD) or leave empty to clear:', b.dueDate || '');
  if(d === null) return;
  b.dueDate = d.trim() || null;
  b.updatedAt = blNowISO();
  persistBacklogs();
  keepScroll(render);
  toast('Rescheduled');
};
window.blStartFocus = id => {
  const b = ensureBacklogs().find(x => x.id === id);
  if(!b || b.status === 'Completed') return;
  // Ensure a linked daily mission exists so timer can report progress
  b.dailyMissionAssignments = b.dailyMissionAssignments || [];
  let assign = b.dailyMissionAssignments.find(a => a.date === today());
  let task = null;
  if(assign){
    task = (db.tasks||[]).find(x => x.id === assign.taskId);
  }
  if(!task){
    const taskId = blNewId();
    const text = `[Backlog] ${b.taskType}: ${b.chapter} — ${b.taskName}`;
    db.tasks = db.tasks || [];
    task = {
      id: taskId,
      date: today(),
      text,
      subject: b.subject,
      stage: 'today',
      missionType: b.taskType === 'Lecture' ? 'Lecture' : (b.taskType === 'Revision' || b.taskType === 'NCERT Reading' ? 'Revision' : 'Practice'),
      done: false,
      focusMins: b.estimatedMinutes || 45,
      source: 'backlog',
      backlogId: b.id
    };
    db.tasks.push(task);
    b.dailyMissionAssignments.push({ date: today(), taskId });
  }
  if(b.status === 'Pending') b.status = 'In Progress';
  b.updatedAt = blNowISO();
  persistBacklogs();
  // Launch focus timer with backlog duration
  if(typeof startMissionFocus === 'function'){
    startMissionFocus(task.id, false);
  } else {
    const mins = parseInt(task.focusMins,10) || 45;
    timerSeconds = mins * 60;
    timerInitial = mins * 60;
    timerMissionId = task.id;
    timerLabel = task.text;
    updateTimerDOM();
    navigate('focus');
    toast(`Focus timer · ${mins}m · ${b.taskName}`);
  }
};

window.blAddToCalendar = id => {
  const b = ensureBacklogs().find(x => x.id === id);
  if(!b) return;
  const due = b.dueDate || today();
  db.calendarEvents = Array.isArray(db.calendarEvents) ? db.calendarEvents : [];
  // avoid duplicate for same backlog + date
  const exists = db.calendarEvents.some(e => e && e.backlogId === b.id && e.date === due);
  if(exists){
    toast('Already on calendar for ' + due);
    try{ calendarSelected = due; navigate('calendar'); }catch(_){ }
    return;
  }
  db.calendarEvents.push({
    id: crypto.randomUUID ? crypto.randomUUID() : blNewId(),
    title: `[Backlog] ${b.taskType}: ${b.taskName}`,
    date: due,
    note: `${b.subject} · ${b.chapter}${b.estimatedMinutes ? ' · ' + b.estimatedMinutes + ' min' : ''}${b.reason ? ' · ' + b.reason : ''}`,
    backlogId: b.id,
    source: 'backlog'
  });
  if(b.status === 'Pending') b.status = 'In Progress';
  b.updatedAt = blNowISO();
  persistBacklogs();
  try{ calendarSelected = due; }catch(_){ }
  toast('Added to calendar · ' + due);
  try{ navigate('calendar'); }catch(_){ render(); }
};


window.blAddToMission = id => {
  const b = ensureBacklogs().find(x => x.id === id);
  if(!b || b.status === 'Completed') return;
  // prevent duplicate assignment for today
  b.dailyMissionAssignments = b.dailyMissionAssignments || [];
  if(b.dailyMissionAssignments.some(a => a.date === today())){
    toast('Already assigned to today\'s recovery mission');
    return;
  }
  const taskId = blNewId();
  const text = `[Backlog] ${b.taskType}: ${b.chapter} — ${b.taskName}`;
  db.tasks = db.tasks || [];
  db.tasks.push({
    id: taskId,
    date: today(),
    text,
    subject: b.subject,
    stage: 'today',
    missionType: b.taskType === 'Lecture' ? 'Lecture' : (b.taskType === 'Revision' || b.taskType === 'NCERT Reading' ? 'Revision' : 'Practice'),
    done: false,
    focusMins: b.estimatedMinutes || 45,
    source: 'backlog',
    backlogId: b.id
  });
  b.dailyMissionAssignments.push({ date: today(), taskId });
  if(b.status === 'Pending') b.status = 'In Progress';
  b.updatedAt = blNowISO();
  persistBacklogs();
  keepScroll(render);
  toast('Added to today\'s Daily Mission ✅');
};

window.blToggleMissionSelect = id => {
  if(backlogMissionSelect.has(id)) backlogMissionSelect.delete(id);
  else backlogMissionSelect.add(id);
  keepScroll(render);
};

window.blAssignSelectedToMission = () => {
  let n = 0;
  for(const id of [...backlogMissionSelect]){
    const b = ensureBacklogs().find(x => x.id === id);
    if(!b || b.status === 'Completed') continue;
    b.dailyMissionAssignments = b.dailyMissionAssignments || [];
    if(b.dailyMissionAssignments.some(a => a.date === today())) continue;
    const taskId = blNewId();
    db.tasks.push({
      id: taskId,
      date: today(),
      text: `[Backlog] ${b.taskType}: ${b.chapter} — ${b.taskName}`,
      subject: b.subject,
      stage: 'today',
      missionType: 'Practice',
      done: false,
      focusMins: b.estimatedMinutes || 45,
      source: 'backlog',
      backlogId: b.id
    });
    b.dailyMissionAssignments.push({ date: today(), taskId });
    if(b.status === 'Pending') b.status = 'In Progress';
    b.updatedAt = blNowISO();
    n++;
  }
  backlogMissionSelect.clear();
  persistBacklogs();
  render();
  toast(n ? `${n} task(s) assigned to today's recovery mission` : 'Nothing new to assign');
};

function backlogCardHTML(b){
  const overdue = isOverdue(b);
  const prioClass = b.priority === 'High' ? 'red' : b.priority === 'Medium' ? 'gold' : 'blue';
  const statusClass = b.status === 'Completed' ? 'green' : b.status === 'In Progress' ? 'gold' : '';
  const mins = b.estimatedMinutes ? `${b.estimatedMinutes} min` : '—';
  const due = b.dueDate ? (overdue ? `<span class="tag red">Overdue ${esc(b.dueDate)}</span>` : `<span class="tag">${esc(b.dueDate)}</span>`) : '';
  return `<div class="card" style="margin-bottom:10px;${overdue?'border-color:#7f1d2a':''}">
    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:flex-start">
      <div style="min-width:0;flex:1">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
          <span class="tag">${esc(b.subject)}</span>
          <span class="tag ${prioClass}">${esc(b.priority)}</span>
          <span class="tag ${statusClass}">${esc(b.status)}</span>
          <span class="tag purple">${esc(b.taskType)}</span>
          ${due}
        </div>
        <b style="font-size:13px">${esc(b.taskName)}</b>
        <div class="muted" style="font-size:11px;margin-top:4px">${esc(b.chapter)} · ${mins} · Created ${esc((b.createdAt||'').slice(0,10))}</div>
        ${b.reason ? `<div class="muted" style="font-size:11px;margin-top:4px">Reason: ${esc(b.reason)}</div>` : ''}
      </div>
    </div>
    <div class="actions" style="margin-top:10px">
      ${b.status !== 'Completed' ? `<button type="button" class="btn" style="padding:6px 10px" onclick="blStart('${b.id}')">▶ Start</button>` : ''}
      ${b.status !== 'Completed' ? `<button type="button" class="btn secondary" style="padding:6px 10px" onclick="blStartFocus('${b.id}')" title="Open Focus Room with this backlog duration">◷ Focus</button>` : ''}
      ${b.status !== 'Completed' ? `<button type="button" class="btn" style="padding:6px 10px;background:#059669" onclick="blComplete('${b.id}')">✓ Complete</button>` : ''}
      <button type="button" class="btn secondary" style="padding:6px 10px" onclick="toggleBacklogForm('${b.id}')">Edit</button>
      ${b.status !== 'Completed' ? `<button type="button" class="btn secondary" style="padding:6px 10px" onclick="blAddToMission('${b.id}')">＋ Mission</button>` : ''}
      <button type="button" class="btn secondary" style="padding:6px 10px" onclick="blAddToCalendar('${b.id}')" title="Pin this backlog on Study Calendar">📅 Calendar</button>
      <button type="button" class="btn secondary" style="padding:6px 10px" onclick="blReschedule('${b.id}')">Reschedule</button>
      <button type="button" class="btn danger" style="padding:6px 10px" onclick="blDelete('${b.id}')">Delete</button>
    </div>
  </div>`;
}

function backlogFormHTML(){
  const edit = backlogEditId ? ensureBacklogs().find(x => x.id === backlogEditId) : null;
  const v = (k, d='') => edit ? (edit[k] ?? d) : d;
  return `<div class="card" style="margin-bottom:14px;border-color:rgba(227,59,75,.4)">
    <div class="section-head" style="margin-top:0"><h3>${edit ? 'Edit Backlog' : 'Add Backlog'}</h3>
      <button type="button" class="btn secondary" style="padding:4px 10px" onclick="closeBacklogForm()">Close</button>
    </div>
    <form id="backlogForm" onsubmit="saveBacklogTask(event)">
      <div class="form-grid">
        <div class="field"><label>Subject *</label>
          <select name="subject" required>${BACKLOG_SUBJECTS.map(s=>`<option value="${s}" ${v('subject')===s?'selected':''}>${s}</option>`).join('')}</select>
        </div>
        <div class="field"><label>Task Type *</label>
          <select name="taskType" required>${BACKLOG_TASK_TYPES.map(t=>`<option value="${t}" ${v('taskType')===t?'selected':''}>${t}</option>`).join('')}</select>
        </div>
        <div class="field"><label>Chapter Name *</label><input name="chapter" required value="${esc(v('chapter'))}" placeholder="e.g. Newton's Laws"></div>
        <div class="field"><label>Task Name *</label><input name="taskName" required value="${esc(v('taskName'))}" placeholder="e.g. Complete KPP Sheet 3"></div>
        <div class="field"><label>Priority</label>
          <select name="priority">${BACKLOG_PRIORITIES.map(p=>`<option value="${p}" ${(v('priority')||'Medium')===p?'selected':''}>${p}</option>`).join('')}</select>
        </div>
        <div class="field"><label>Estimated Duration (min)</label><input name="estimatedMinutes" type="number" min="0" max="600" value="${v('estimatedMinutes')||''}" placeholder="90"></div>
        <div class="field"><label>Due Date (optional)</label><input name="dueDate" type="date" value="${v('dueDate')||''}"></div>
        <div class="field"><label>Reason for Backlog</label><input name="reason" value="${esc(v('reason'))}" placeholder="Weak numericals..."></div>
      </div>
      <div class="field"><label>Notes</label><textarea name="notes" rows="2">${esc(v('notes'))}</textarea></div>
      <div class="actions"><button type="submit" class="btn">${edit ? 'Update' : 'Add Backlog'}</button>
        <button type="button" class="btn secondary" onclick="closeBacklogForm()">Cancel</button></div>
    </form>
  </div>`;
}

function backlogMissionHTML(){
  const list = ensureBacklogs().filter(b => b.status !== 'Completed');
  const assigned = list.filter(b => (b.dailyMissionAssignments||[]).some(a => a.date === today()));
  const totalMins = assigned.reduce((a,b)=>a+(Number(b.estimatedMinutes)||0),0);
  const done = assigned.filter(b => b.status === 'Completed').length; // already filtered non-completed, but status may update
  // recompute from tasks
  let doneN = 0;
  assigned.forEach(b => {
    const a = (b.dailyMissionAssignments||[]).find(x => x.date === today());
    if(a){ const t = (db.tasks||[]).find(x => x.id === a.taskId); if(t && t.done) doneN++; }
  });
  const pct = assigned.length ? Math.round(doneN * 100 / assigned.length) : 0;
  return `<div class="card" style="margin-bottom:14px">
    <div class="section-head" style="margin-top:0"><h3>📅 Daily Recovery Mission</h3><small>TODAY</small></div>
    ${assigned.length ? `
      <div class="progress-row">${progress('Mission progress', doneN, assigned.length)}</div>
      <div class="muted" style="font-size:12px;margin-bottom:10px">Est. total: ${totalMins} min · ${doneN}/${assigned.length} done (${pct}%)</div>
      ${assigned.map(b => backlogCardHTML(b)).join('')}
    ` : `<div class="empty">No recovery mission assigned for today. Select pending backlogs below and assign.</div>`}
    <div class="section-head"><h3>Select pending to assign</h3></div>
    <div class="actions" style="margin-bottom:10px">
      <button type="button" class="btn" onclick="blAssignSelectedToMission()">Assign selected to today</button>
    </div>
    ${list.filter(b => !(b.dailyMissionAssignments||[]).some(a=>a.date===today())).map(b => `
      <label class="list-item" style="cursor:pointer">
        <div style="display:flex;align-items:center;gap:10px">
          <input type="checkbox" ${backlogMissionSelect.has(b.id)?'checked':''} onchange="blToggleMissionSelect('${b.id}')">
          <div><b>${esc(b.taskName)}</b><div class="muted">${esc(b.subject)} · ${esc(b.chapter)} · ${esc(b.taskType)}</div></div>
        </div>
        <span class="tag ${b.priority==='High'?'red':''}">${esc(b.priority)}</span>
      </label>
    `).join('') || '<div class="empty">All pending already assigned or none left.</div>'}
  </div>`;
}

function backlogAnalyticsHTML(){
  const list = ensureBacklogs();
  const bySub = {};
  BACKLOG_SUBJECTS.forEach(s => { bySub[s] = { pending:0, completed:0 }; });
  list.forEach(b => {
    if(!bySub[b.subject]) bySub[b.subject] = { pending:0, completed:0 };
    if(b.status === 'Completed') bySub[b.subject].completed++;
    else bySub[b.subject].pending++;
  });
  const weekStart = addDays(today(), -6);
  const createdWeek = list.filter(b => (b.createdAt||'').slice(0,10) >= weekStart).length;
  const completedWeek = list.filter(b => b.completedAt && b.completedAt.slice(0,10) >= weekStart).length;
  const typeCount = {};
  list.filter(b => b.status !== 'Completed').forEach(b => { typeCount[b.taskType] = (typeCount[b.taskType]||0)+1; });
  const topType = Object.entries(typeCount).sort((a,b)=>b[1]-a[1])[0];
  const s = blStats();
  return `<div class="card">
    <div class="section-head" style="margin-top:0"><h3>📊 Backlog Analytics</h3></div>
    <div class="stats" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">
      ${stat('Pending hrs', s.hoursPending.toFixed(1), 'est. remaining')}
      ${stat('Overdue', s.overdue, 'need attention')}
      ${stat('This week +', createdWeek, 'created')}
      ${stat('This week ✓', completedWeek, 'completed')}
    </div>
    <div class="section-head"><h3>Subject-wise</h3></div>
    ${BACKLOG_SUBJECTS.map(sub => {
      const x = bySub[sub] || {pending:0,completed:0};
      const tot = x.pending + x.completed;
      return `<div class="progress-row">${progress(sub + ` (${x.completed}/${tot})`, x.completed, tot || 1)}</div>`;
    }).join('')}
    <div class="section-head"><h3>Weekly Recovery Report</h3></div>
    <div class="list-item"><div>Tasks completed this week</div><b>${completedWeek}</b></div>
    <div class="list-item"><div>Tasks added this week</div><b>${createdWeek}</b></div>
    <div class="list-item"><div>Most frequent pending type</div><b>${topType ? topType[0]+' ('+topType[1]+')' : '—'}</b></div>
    <div class="list-item"><div>Overall recovery rate</div><b>${s.pct}%</b></div>
  </div>`;
}

function backlogView(){
  title('Backlog Recovery HQ');
  loadBacklogFromDedicated();
  ensureBacklogs();
  const s = blStats();
  const list = blFiltered();
  let body = `
  <div class="hero" style="margin-bottom:14px">
    <div class="eyebrow">SYSTEMATIC RECOVERY</div>
    <h1>📦 Backlog Recovery HQ</h1>
    <p>Track pending lectures, revisions, DPPs, PYQs and clear them without guilt — one mission at a time.</p>
  </div>
  <div class="stats">
    ${stat('Total', s.total, 'all backlogs')}
    ${stat('Pending', s.pending, 'waiting')}
    ${stat('In Progress', s.inProg, 'active')}
    ${stat('Completed', s.completed, s.pct + '% recovered')}
  </div>
  <div class="progress-row" style="margin:14px 0">${progress('Overall Recovery', s.completed, s.total || 1)}</div>
  <div class="tabs three" style="margin-bottom:14px">
    <button type="button" class="tab ${backlogTab==='dashboard'||backlogTab==='list'?'active':''}" onclick="setBacklogTab('list')">📋 List</button>
    <button type="button" class="tab ${backlogTab==='mission'?'active':''}" onclick="setBacklogTab('mission')">📅 Daily Mission</button>
    <button type="button" class="tab ${backlogTab==='analytics'?'active':''}" onclick="setBacklogTab('analytics')">📊 Analytics</button>
  </div>`;

  if(backlogTab === 'mission'){
    body += backlogMissionHTML();
  } else if(backlogTab === 'analytics'){
    body += backlogAnalyticsHTML();
  } else {
    body += `<div class="actions" style="margin-bottom:12px;flex-wrap:wrap">
      <button type="button" class="btn" onclick="toggleBacklogForm()">＋ Add Backlog</button>
      <select onchange="setBacklogFilter(this.value)" style="width:auto;min-width:120px">
        ${['All','Pending','In Progress','Completed','High Priority','Overdue'].map(f=>`<option value="${f}" ${backlogFilter===f?'selected':''}>${f}</option>`).join('')}
      </select>
      <select onchange="setBacklogSubject(this.value)" style="width:auto;min-width:110px">
        <option value="All" ${backlogSubjectFilter==='All'?'selected':''}>All Subjects</option>
        ${BACKLOG_SUBJECTS.map(s=>`<option value="${s}" ${backlogSubjectFilter===s?'selected':''}>${s}</option>`).join('')}
      </select>
      <select onchange="setBacklogSort(this.value)" style="width:auto;min-width:140px">
        <option value="priority" ${backlogSort==='priority'?'selected':''}>Highest Priority</option>
        <option value="oldest" ${backlogSort==='oldest'?'selected':''}>Oldest First</option>
        <option value="due" ${backlogSort==='due'?'selected':''}>Nearest Due</option>
        <option value="shortest" ${backlogSort==='shortest'?'selected':''}>Shortest Duration</option>
        <option value="recent" ${backlogSort==='recent'?'selected':''}>Recently Added</option>
      </select>
      <input type="search" placeholder="Search chapter / task..." value="${esc(backlogSearch)}" oninput="setBacklogSearch(this.value)" style="max-width:200px">
    </div>
    ${backlogShowForm ? backlogFormHTML() : ''}
    ${list.length ? list.map(backlogCardHTML).join('') : (s.total === 0
      ? `<div class="empty" style="text-align:center;padding:40px 20px"><div style="font-size:32px;margin-bottom:10px">📦</div><b>No Backlogs Yet</b><div class="muted" style="margin-top:8px">Your recovery journey starts with one mission.</div><div class="actions" style="justify-content:center;margin-top:16px"><button type="button" class="btn" onclick="toggleBacklogForm()">＋ Add first backlog</button></div></div>`
      : `<div class="empty" style="text-align:center;padding:30px"><b>All Backlogs Completed</b><div class="muted" style="margin-top:6px">Outstanding! Your recovery queue is clear.</div></div>`)}
    `;
  }
  return body;
}

// Hook into views map — patch at runtime
(function patchBacklogView(){
  const origRender = render;
  // We already added to seed; ensure load merges
  const origLoad = typeof load === 'function' ? load : null;
})();

// Ensure views includes backlog when render runs — monkey-patch the views object construction is hard,
// so we override by re-assigning after definition. Safest: patch inside a redefinition if needed.
// Instead, add a global and intercept navigate/render lightly.
const _origRender = render;
render = function(){
  // inject into the views object by temporarily wrapping
  try{
    const _orig = Function.prototype; // noop
  }catch(_){}
  // Force current view resolution
  if(current === 'backlog'){
    try{
      try{chReconcile()}catch(_){}
      const html = backlogView();
      const viewEl = document.getElementById('view');
      if(viewEl) viewEl.innerHTML = html;
      bindForms();
      try{igSectionAccents()}catch(_){}
      updateTopFocusUI();
      try{updateStreakBadge()}catch(_){}
      return;
    }catch(err){
      console.error('backlog render', err);
    }
  }
  return _origRender.apply(this, arguments);
};

// On load, ensure backlogs array exists
(function(){
  try{
    if(typeof db !== 'undefined' && db){
      if(!Array.isArray(db.backlogs)) db.backlogs = [];
      loadBacklogFromDedicated();
    }
  }catch(_){}
})();

/* ===== v2026.12.30 : revision ticks, total Qs, test calendar ===== */
var tcCur=null, rvOpen=new Set();
function igPop(html){igPopClose();const d=document.createElement('div');d.id='igPop';d.className='ig-modal';d.onclick=e=>{if(e.target===d)igPopClose()};d.innerHTML=`<div class="ig-modal-card" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(d)}
window.igPopClose=()=>{const m=document.getElementById('igPop');if(m)m.remove()};
function igAsk(msg,yes){igPop(`<h3>♦ Are you sure?</h3><p style="font-size:13px">${esc(msg)}</p><div class="actions" style="justify-content:flex-end"><button type="button" class="btn ghost" onclick="igPopClose()">Cancel</button><button type="button" class="btn" id="igYes">Haan, delete</button></div>`);document.getElementById('igYes').onclick=()=>{igPopClose();yes()}}
function revTicksHTML(r){const d=revisionScheduleDates(r),ms=r.milestones||{},p=revisionPending(r);
  return REV_STEPS.map(([k,l,g],i)=>{const done=ms[k],next=p&&p.key===k,date=d['d'+g];
    const st=done?'Done '+shortDate(done):next&&p.state==='red'?'Missed · due '+shortDate(date):next&&p.state==='today'?'Aaj due':'Upcoming '+shortDate(date);
    return `<label class="rv-tick ${done?'ok':next&&p.state==='red'?'late':''}"><input type="checkbox" ${done?'checked disabled':next?'':'disabled'} onchange="this.checked=false;markRevisionDone('${r.id}')"><b>${['1st','2nd','3rd'][i]} revision</b><span>${st}</span></label>`}).join('')}
window.rvToggle=el=>{el.open?rvOpen.add(el.dataset.k):rvOpen.delete(el.dataset.k)};
function revItemHTML(r){const rec=r.id&&db.revisions.find(x=>x.id===r.id);
  if(!rec)return `<div class="rv-item rv-flat"><label class="rv-tick ok"><input type="checkbox" checked disabled><b>${esc(r.chapter)}</b><span>${esc(r.kind)} · ${shortDate(r.date)}</span></label><button type="button" class="icon-btn" aria-label="Delete" data-sub="${esc(r.subject)}" data-ch="${esc(r.chapter)}" data-d="${esc(r.date)}" data-k="${esc(r.kind)}" onclick="deleteChapterRev(this)">🗑</button></div>`;
  const p=revisionPending(rec),n=REV_STEPS.filter(s=>(rec.milestones||{})[s[0]]).length;
  return `<details class="group rv-item" data-k="${rec.id}" ${rvOpen.has(rec.id)?'open':''} ontoggle="rvToggle(this)"><summary><span><b>${esc(r.chapter)}</b><small class="muted">${esc(r.subject)} · ${esc(r.kind||'')} · ${shortDate(r.date)}</small></span><span class="tag ${p&&p.state==='red'?'red':n===3?'green':''}">${n}/3</span></summary><div class="group-body">${revTicksHTML(rec)}<button type="button" class="btn ghost mini" onclick="deleteRevision('${rec.id}')">🗑 Delete</button></div></details>`}
function hqRevHTML(sub,name){const list=allRevs().filter(r=>r.subject===sub&&igrisSameChapter(r.chapter,name));
  return `<div class="card" style="margin-top:12px"><h3 style="margin-top:0">↻ Revision log</h3><div class="actions" style="gap:8px;margin-bottom:8px"><select id="hqRevKind" style="flex:1">${['Full chapter','Short notes','NCERT','Active recall','Questions / PYQs'].map(x=>`<option>${x}</option>`).join('')}</select><button type="button" class="btn" data-sub="${esc(sub)}" data-ch="${esc(name)}" onclick="hqLogRev(this)">＋ Log revision</button></div>${list.length?list.map(revItemHTML).join(''):'<div class="muted" style="font-size:11px">Is chapter ka abhi koi revision log nahi.</div>'}</div>`}
window.hqLogRev=b=>{const d=today(),id=crypto.randomUUID();db.revisions.push({id,date:d,r3:addDays(d,3),r7:addDays(d,7),r21:addDays(d,21),chapter:b.dataset.ch,subject:b.dataset.sub,kind:document.getElementById('hqRevKind').value});rvOpen.add(id);save();render();toast('Revision logged (+3d / +7d / +21d).')};
function qtLinkBtn(m){const r=m.qtKey&&(db.qtSessions||[]).find(x=>m.qtKey.startsWith(x.id+':'));return r?`<button type="button" class="btn ghost" style="padding:4px 9px;font-size:10px" onclick="igOpenSet('${r.id}')">⏱ Timer set</button>`:''}
window.igOpenSet=id=>{const r=(db.qtSessions||[]).find(x=>x.id===id);if(!r)return;qt.rf='w';igPop(`<div style="display:flex;justify-content:space-between;gap:8px"><h3>⏱ ${esc(r.name||'Practice set')}</h3><button type="button" class="icon-btn" onclick="igPopClose();render()">×</button></div><div id="qtEntry_${r.id}">${qtReviewBody(r)}</div>`)};
function qsByDate(){const m={},add=(d,n)=>{if(d&&+n>0)m[d]=(m[d]||0)+ +n};(db.sessions||[]).forEach(x=>add(x.date,x.questions));(db.quizAttempts||[]).forEach(x=>add(x.date,x.total));(db.practiceLogs||[]).forEach(x=>add(x.date,x.questions));return m}
function qsCardHTML(){const m=qsByDate(),sum=a=>a.reduce((x,k)=>x+(m[k]||0),0);
  return `<div class="card qs-card" style="margin-bottom:14px"><h3 style="margin-top:0">♦ Total questions practiced</h3><div class="qs-big">${sum(Object.keys(m)).toLocaleString('en-IN')}</div><div class="muted" style="font-size:11px">Aaj ${m[today()]||0} · Last 7 days ${sum(dayKeys(7))}</div></div>`}
function testCalHTML(){const c=tcCur||(tcCur=new Date(today()+'T12:00:00')),y=c.getFullYear(),mo=c.getMonth(),qs=qsByDate(),up=db.upcomingTests||[],tests=db.tests||[];
  const last=tests.slice().sort((a,b)=>String(a.date).localeCompare(String(b.date))).pop(),next=up.filter(t=>t.date>=today()).sort((a,b)=>a.date.localeCompare(b.date))[0];
  let cells='<i></i>'.repeat(new Date(y,mo,1).getDay());
  for(let d=1,n=new Date(y,mo+1,0).getDate();d<=n;d++){const iso=calISO(y,mo,d),u=up.find(t=>t.date===iso),s=tests.filter(t=>t.date===iso).pop();
    cells+=`<button type="button" class="tc-day${u?' has':''}${iso===today()?' now':''}" onclick="tcDay('${iso}')"><b>${d}</b>${u?`<em>📝 ${esc(u.name)}</em>`:''}${s?`<em class="sc">🏆 ${esc(s.score)}</em>`:''}${qs[iso]?`<small>${qs[iso]} Q</small>`:''}</button>`}
  return `<div id="tcCard"><div class="section-head"><h2>Test Calendar</h2><small>Tests, score aur questions</small></div><div class="card tc-card"><div class="tc-bar"><button type="button" class="icon-btn" aria-label="Previous month" onclick="tcShift(-1)">‹</button><b>${calMonthLabel(c)}</b><button type="button" class="icon-btn" aria-label="Next month" onclick="tcShift(1)">›</button><button type="button" class="btn mini" onclick="tcDay('${today()}')">＋ Add test</button></div>
  <div class="muted" style="font-size:11px;margin-bottom:8px">Last score: <b>${last?esc(last.score)+' ('+esc(last.name)+')':'—'}</b> · Next test: <b>${next?esc(next.name)+', '+shortDate(next.date):'—'}</b></div>
  <div class="tc-grid">${['S','M','T','W','T','F','S'].map(x=>`<span>${x}</span>`).join('')}${cells}</div></div></div>`}
function tcRedraw(){const e=document.getElementById('tcCard');if(e)e.outerHTML=testCalHTML()}
window.tcShift=n=>{tcCur=new Date(tcCur.getFullYear(),tcCur.getMonth()+n,1,12);tcRedraw()};
window.tcDay=iso=>{const up=(db.upcomingTests||[]).filter(t=>t.date===iso),done=(db.tests||[]).filter(t=>t.date===iso);
  igPop(`<div style="display:flex;justify-content:space-between"><h3>${esc(dateText(iso))}</h3><button type="button" class="icon-btn" onclick="igPopClose()">×</button></div><p class="muted" style="font-size:12px">${qsByDate()[iso]||0} questions practiced</p>
  ${done.map(t=>`<div class="list-item"><b>${esc(t.name)}</b><span class="tag green">${esc(t.score)}</span></div>`).join('')}
  ${up.map(t=>`<div class="list-item"><div><b>📝 ${esc(t.name)}</b><div class="muted">${esc(t.time||'')} ${esc(t.syllabus||'')}</div></div><span>${t.fileId?`<button type="button" class="btn ghost mini" onclick="igPopClose();previewFile('${t.fileId}')">📎 View</button>`:''}<button type="button" class="icon-btn" aria-label="Delete test" onclick="igPopClose();deleteUpcomingTest('${t.id}')">🗑</button></span></div>`).join('')}
  <form class="tc-form" onsubmit="tcAdd(event)"><b>Upcoming test add karo</b><input name="name" required placeholder="Test ka naam"><input name="date" type="date" required min="${today()}" value="${iso<today()?today():iso}"><input name="time" type="time"><input name="syllabus" placeholder="Syllabus"><label>Screenshot / PDF <input name="file" type="file" accept="image/*,application/pdf"></label><button class="btn">Save test</button></form>`)};
window.tcAdd=async e=>{e.preventDefault();const f=e.target,q=n=>f.querySelector(`[name=${n}]`),file=q('file').files[0],btn=f.querySelector('button');btn.disabled=true;let meta=null;
  if(file){try{meta=await storeFile(file)}catch(_){toast('File save nahi hui, bina file ke save kar raha hoon.')}}
  db.upcomingTests=db.upcomingTests||[];
  const rec={id:crypto.randomUUID(),name:q('name').value.trim(),date:q('date').value,time:q('time').value||'',syllabus:q('syllabus').value.trim(),...(meta?{fileId:meta.id,fileName:meta.name,fileType:meta.type}:{})};
  rec.notified=igrisPassedTestStages(rec);db.upcomingTests.push(rec);save();igPopClose();render();toast('Upcoming test added ✅')};
function calMissionMini(iso){if(iso<today())return '';
  return `<details class="group"><summary><b>＋ Mission</b></summary><form class="tc-form" onsubmit="saveCalendarMission(event);calCloseDayModal()"><input name="text" required maxlength="120" placeholder="Mission likho"><input type="hidden" name="date" value="${iso}"><select name="subject">${['Physics','Chemistry','Biology','General'].map(x=>`<option>${x}</option>`).join('')}</select><select name="difficulty"><option value="easy">Easy</option><option value="medium" selected>Medium</option><option value="hard">Hard</option></select><button class="btn">Add mission</button></form></details>`}
