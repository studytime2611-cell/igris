/* NEET Playbook — content A: parts, hard truths, leak-test, Engine + Subject chapters.
   Text format: **bold** is supported. Keep strings on one line. */
window.NG_DATA = window.NG_DATA || {};
Object.assign(window.NG_DATA, {

parts: [
  { id: 'engine',   emoji: '⚙️', c: '139,92,246', name: 'The Engine',   sub: 'Padhai ka system — jahan marks banta ya leak hota hai' },
  { id: 'subjects', emoji: '🧬', c: '34,211,238', name: 'Subject Repair', sub: 'Physics, Chemistry, Biology aur Exam Hall — alag problem, alag ilaaj' },
  { id: 'mind',     emoji: '🧠', c: '244,63,94',  name: 'The Mind',     sub: 'Pata sab hai, hota kuch nahi — iska asli reason' },
  { id: 'body',     emoji: '🔋', c: '34,197,94',  name: 'Body & Burnout', sub: 'Hardware kharab ho to software kitna bhi achha ho, chalega nahi' },
  { id: 'people',   emoji: '🤝', c: '245,158,11', name: 'People',       sub: 'Ghar, dost aur akelapan — jo koi nahi batata' }
],

truths: [
  { e: '📖', t: '“Syllabus khatam” ek feeling hai. NEET ek skill test hai. Dono ka aapas me koi lena-dena nahi.' },
  { e: '⏱️', t: 'Jise tum “10 ghante” bolte ho, usme focused kitne the? Honest number aksar aadha hota hai.' },
  { e: '❌', t: 'Ek galat answer = 5 marks ka swing (4 gaye + 1 kata). Jo galti aaj nahi sudhaaroge, exam hall me wahi bill bharegi.' },
  { e: '🎬', t: 'Motivation video padhai nahi hai. Wo entertainment hai jo guilt kam karta hai.' },
  { e: '🗂️', t: 'Planner, notes, Notion, app — agar inse ek bhi question solve nahi hua, to wo productive procrastination hai.' },
  { e: '🏆', t: 'Topper ki strategy copy karna aasaan hai. Uski consistency copy karna nahi.' },
  { e: '💪', t: '“Main bahut mehnat karta hoon” — exam mehnat nahi, output ginta hai.' },
  { e: '📉', t: 'Low mock ka matlab “tum bekaar ho” nahi hai. Par mock ko bina analysis chhod dena matlab wahi score dobara order karna hai.' },
  { e: '🔁', t: 'Ek aur drop tabhi “fresh start” hai jab process badla ho. Warna wo same result ka re-run hai.' },
  { e: '🎯', t: 'Tumhe sab pata hai. Problem knowledge nahi hai — execution hai.' },
  { e: '🛟', t: 'Plan B sochna haar manna nahi hai. Plan B ka na hona risk management ki failure hai.' },
  { e: '🪞', t: 'Tumhari preparation koi tumhare liye nahi karega — na teacher, na app, na AI, na ye guide.' }
],

/* Leak test: each question maps to one chapter id. Answer 0..3 */
quiz: [
  { ch: 'loop',      q: 'Class, DPP, homework sab hota hai — par mujhe pata nahi hota kaunsa chapter sach me strong hai aur kaunsa sirf “padha hua” hai.' },
  { ch: 'coverage',  q: '“Chapter ho gaya” bolta hoon, par uske 5 random questions bina notes ke sahi nahi kar paata.' },
  { ch: 'hours',     q: 'Din ke end me main ghante ginta hoon — reviewed questions ya samjhi hui mistakes nahi.' },
  { ch: 'passive',   q: 'Lecture ya solution dekh ke “samajh aa gaya” lagta hai, par khud karte hi atak jata hoon.' },
  { ch: 'mocks',     q: 'Mock ke baad score dekhta hoon; proper analysis (wrong / unattempted / unsure) ya to nahi karta ya adhura karta hoon.' },
  { ch: 'repeat',    q: 'Wahi type ki galtiyan test dar test repeat hoti hain, aur main unhe “silly mistake” bolke chhod deta hoon.' },
  { ch: 'physics',   q: 'Physics ke numericals ko avoid karta hoon ya din ke end tak taalta rehta hoon.' },
  { ch: 'chem',      q: 'Organic / Inorganic ko baar-baar padhta hoon, par blank page pe likhke check nahi karta.' },
  { ch: 'bio',       q: 'NCERT padha hai, par statement ya exception wale options me aksar confuse ho jata hoon.' },
  { ch: 'examhall',  q: 'Exam jaisi condition me practise nahi karta — time limit, guess rule ya section order mera fix nahi hai.' },
  { ch: 'restart',   q: 'Ek kharab din ke baad “kal se pakka” bolta hoon ya naya, bada timetable banane lagta hoon.' },
  { ch: 'knowdo',    q: 'Mujhe pata hota hai kya karna chahiye — phir bhi start nahi kar pata.' },
  { ch: 'phone',     q: 'Question pe atakte hi ya bore hote hi phone / reels / chat khul jata hai.' },
  { ch: 'procrast',  q: 'Notes, planner, app / tool, naye resources ya “research” me time lagta hai jabki questions pending hain.' },
  { ch: 'compare',   q: 'Doosron ke study hours / scores / rank dekh ke mera mood ya padhai disturb hoti hai.' },
  { ch: 'identity',  q: 'Ek low test ke baad lagta hai “main hi bekaar hoon” ya “sab khatam”.' },
  { ch: 'dropyear',  q: '“Is baar pakka” bolta hoon, par pichhle attempt ka honest postmortem ya Plan B pe kaam nahi kiya.' },
  { ch: 'body',      q: 'Roz 6 ghante ya kam sota hoon aur “chal jata hai” bolta hoon; khana aur movement irregular hai.' },
  { ch: 'family',    q: 'Ghar me prep / mock ka poora sach nahi bolta, ya “log kya sochenge” ka bojh heavy lagta hai.' },
  { ch: 'social',    q: 'Ya to sabse poori tarah cut ho gaya hoon, ya chatting / relationship drama me bahut time jata hai; akela feel hota hai.' }
],

chapters: [

/* ============================ PART 1 — THE ENGINE ============================ */
{
  id: 'loop', part: 'engine', emoji: '🔄',
  title: 'Asli Problem: Toota Hua Feedback Loop',
  hook: 'Input bahut hai, marks flat hain — kyun?',
  truth: 'Zyada tar aspirants “kam padhne” ki wajah se nahi, **bina feedback ke padhne** ki wajah se atke hote hain. Tum 10 ghante input daal sakte ho aur phir bhi marks flat reh sakte hain — kyunki marks input se nahi, **retrieval se** aate hain.',
  signs: [
    'Class, DPP, homework sab ho jata hai, phir bhi test me “ye to padha tha” wali feeling aati hai.',
    'Mock ka score dekhke mood banta ya bigadta hai — par agle din ki padhai wahi purani rehti hai.',
    'Revision “weekend pe” postpone hoti hai, aur weekend kabhi aata hi nahi.',
    'Tumhe khud nahi pata ki kaunsa chapter sach me strong hai aur kaunsa sirf “dekha hua” hai.'
  ],
  why: [
    'NEET prep ek loop hai: **Learn → Practise → Retrieve → Test → Adjust.** Jahan bhi ek step skip hua, wahan se effort leak hota hai. Sabse zyada skip hote hain Retrieve aur Adjust — kyunki wahi uncomfortable hain: wahan pata chalta hai ki tum kitna nahi jaante.',
    'Learn aur Practise me “productive” feel aata hai. Retrieve aur Adjust me “bura” feel aata hai. Dimaag comfortable steps chun leta hai — isliye bahut busy aspirants bhi flat rehte hain.'
  ],
  fix: [
    { t: 'Learn', d: 'Concept ke baad book band karo. Blank page pe 3 minute jo yaad hai likho. Phir 2–3 questions se check karo.' },
    { t: 'Practise', d: 'Solve + review. Sirf tick mark lagana “done” nahi hai. Har galat/unsure question ka reason likho.' },
    { t: 'Retrieve', d: 'Purane topics ko spaced gap pe wapas lao (roughly 1 din, 3 din, 7 din, 21 din). Naya padhne se pehle purana nikaalo.' },
    { t: 'Test', d: 'Mock = diagnosis. Error type, reason, correction, retest. Bina iske mock sirf number hai.' },
    { t: 'Adjust', d: 'Har test ke baad sirf 1–2 bottleneck badlo. Poora timetable har baar reset karna adjustment nahi, panic hai.' }
  ],
  donts: [
    'Loop ke sirf comfortable steps (lecture, DPP) badhana aur Retrieve/Adjust ko “baad me” rakhna.',
    'Har low score pe system poora badal dena.'
  ],
  track: 'Is hafte kitne questions sirf attempt nahi, balki **reviewed + samajhkar** close hue?',
  rule: 'Input ko output me badalne wala loop hi preparation hai.',
  mission: { sub: 'General', type: 'Revision', text: 'Loop audit: aaj ke topic ka blank-page recall (3 min) + 5 questions review' }
},

{
  id: 'coverage', part: 'engine', emoji: '📚',
  title: 'Syllabus “Cover” Hua ≠ Exam Ke Liye Ready',
  hook: 'Cover karna aur yaad rakhna — do bilkul alag skills hain.',
  truth: '“Syllabus khatam” ka matlab sirf itna hai ki tumne material **dekha** hai. NEET me wahi marks banate hain jo tum bina dekhe nikaal sako, sahi question chun sako, aur time pressure me galti na karo. Kai drop-year aspirants isi gap me gir jaate hain: 11th–12th dono “complete”, phir bhi test me accuracy 40–50%.',
  signs: [
    '“Maine ye chapter kiya hai” bolte ho — par 5 random questions de do to ruk jaate ho.',
    'Naya chapter khatam karke khushi hoti hai; purana chapter yaad bhi nahi.',
    'Revision ka matlab tumhare liye “dobara padhna” hai.',
    'Test me baar-baar: “ye to aata tha, par yaad nahi aaya.”'
  ],
  why: [
    'Padhne se **recognition** banta hai (“haan ye dekha hua hai”). Exam **recall + application** maangta hai. Recognition ka feel dhokha deta hai — option dekhke sahi lagta hai, par blank page pe kuch nahi nikalta.',
    'Isiliye “padhai complete” aur “marks complete” ke beech bada gap hota hai. Ye gap teesri-chauthi baar padhne se nahi, **practice aur retrieval** se bharta hai.'
  ],
  fix: [
    { t: 'Readiness check', d: 'Chapter chuno. 10 questions bina notes ke. Apna benchmark rakho (jaise 80%+). Usse neeche to chapter “covered” nahi, “pending” hai.' },
    { t: '3 status system', d: 'Har chapter ko status do: **Seen / Practised / Exam-ready.** Sirf teesra count hota hai.' },
    { t: 'Naya = purana + naya', d: 'Naya chapter tabhi shuru karo jab purane chapters ke weekly retrieval slots fix hon.' },
    { t: 'Mixed practice', d: 'Hafte me ek mixed set — kyunki exam chapter-wise nahi aata, sab ghul-mil ke aata hai.' },
    { t: '“Pehle syllabus, phir revision” band', d: 'Revision syllabus ke saath chalti hai, uske baad nahi. “Baad me” ka matlab aksar “kabhi nahi”.' }
  ],
  donts: [
    'Chapter ko “done” tick karna sirf isliye ki lecture/book khatam hui.',
    'Revision ke naam par highlight kiye hue notes dobara padhna.'
  ],
  track: 'Kitne chapters **Exam-ready** hain (tested, felt nahi)?',
  rule: 'Seen ≠ Practised ≠ Exam-ready.',
  mission: { sub: 'General', type: 'Practice', text: 'Readiness check: 1 chapter ke 10 questions bina notes ke + score note' }
},

{
  id: 'hours', part: 'engine', emoji: '⏳',
  title: 'Study Hours Aur “Tasks Done”: Dono Jhooth Bol Sakte Hain',
  hook: 'Busy hona aur improve hona alag cheez hai.',
  truth: 'Timer ke 10 ghante aur “sab DPP done” tumhe achha feel karate hain — par exam ye nahi poochhta. Zyada tar logon ke “10 ghante” me **asal focused time 4–6 ghante** hota hai; baaki phone, soch, break aur “setup” hota hai. Aur jo 4–6 ghante hain, unme bhi mistake review aksar **zero** hota hai.',
  signs: [
    'Din ke end me ghante ginte ho — questions ya mistakes nahi.',
    'Homework/DPP tick karne ke baad PYQ ya mistake review ke liye energy hi nahi bachti.',
    'Study-with-me / cam / leaderboard hours tumhara mood decide karte hain.',
    '“Aaj 9 ghante hua” sunke khush ho jaate ho — par kal kya seekha, yaad nahi.'
  ],
  why: [
    'Hours **input** hain, outcome nahi. Aur jab har task ko equal importance milti hai, to sabse high-value kaam (mistake review, retrieval, PYQ) sabse pehle kata jata hai — kyunki wo hard hai aur “done” jaisa nahi lagta.',
    'Coaching ka load real hota hai. Par sab kuch karne ki koshish = kuch bhi achhe se na karna. Priority ke bina “zyada mehnat” sirf thakaan hai.'
  ],
  fix: [
    { t: '3-level priority', d: '**A (must):** aaj ke concept ki samajh, core practice, scheduled revision, mistake correction. **B (selected):** weak-topic questions, PYQ sets. **C (extra):** extra sheets, extra lectures, notes ki decoration. A poora hue bina C chhuna mana.' },
    { t: 'Hours ki jagah 4 metrics', d: 'Focused blocks, reviewed questions, revision done, repeated errors. Hafte ke end me yahi dekho.' },
    { t: 'Har task se pehle ek sawal', d: '“Kya ye mujhe concept samajhne ya apply karne me help karega?” Nahi — to B ya C.' },
    { t: 'DPP/homework quality', d: 'Jo karna hi hai, review ke saath karo. Agar sab possible nahi, to representative + weak questions chuno — duplicates me time mat jalao.' },
    { t: 'Din ke end me 3 lines', d: 'Aaj kya complete hua? Kaunsi mistake samajh aayi? Kal ka pehla task kya hai?' }
  ],
  donts: [
    'Study hours ko self-worth ka score banana.',
    'Backlog ko “sab kuch zaroori hai” maan ke ek saath saath utha lena.'
  ],
  track: 'Weekly: **focused blocks** vs **questions reviewed** — dono ka ratio dekho, sirf ghante nahi.',
  rule: 'Task complete karna learning ka proof nahi. Bina dekhe sahi recall proof hai.',
  mission: { sub: 'General', type: 'Practice', text: 'Aaj ke tasks ko A/B/C me baanto; sirf A pehle poora karo' }
},

{
  id: 'passive', part: 'engine', emoji: '🪄',
  title: '“Samajh Aa Gaya” Ka Dhokha',
  hook: 'Lecture, highlight, re-read — sabse comfortable, sabse kam effective.',
  truth: 'Video dekhke “samajh aa gaya” feel hona ka matlab hai ki **teacher ne achha samjhaya**. Tumne seekha ya nahi, wo alag baat hai. Jab tak tum bina madad ke khud solve ya recall nahi kar paate, tab tak wo knowledge tumhari nahi — teacher ki hai.',
  signs: [
    'Lecture ke baad question dekhte ho to: “pata nahi kahan se start karun.”',
    'Notes banate ho, highlight karte ho — par khud ko kabhi test nahi karte.',
    'Solution dekhte hi “arre ye to easy tha” — aur agle din phir nahi aata.',
    'Zyada lectures dekhna tumhe “progress” jaisa lagta hai.'
  ],
  why: [
    '**Illusion of competence:** jo cheez saaf dikh rahi hoti hai, dimaag use “jaanta hoon” maan leta hai. Khud se nikaalna (retrieval) mushkil lagta hai — aur wahi memory ko mazboot karta hai. Learning research me active recall aur spaced practice, re-reading se kaafi behtar sabit hote rahe hain.',
    'Mushkil feel hona bug nahi hai. Wo signal hai ki dimaag me kuch ban raha hai.'
  ],
  fix: [
    { t: 'Active recall', d: 'Chapter kholne se pehle 3–5 minute blank page pe jo yaad hai likho. Phir NCERT/notes se check. Jo miss hua, wahi aaj ka revision.' },
    { t: 'Solution dekhne ka rule', d: 'Pehle kam se kam 3–5 minute sincere attempt → sirf hint ya pehla step → solution band, khud dobara solve → agle din phir.' },
    { t: 'Spaced revision', d: 'Same topic ko 1 din, 3 din, 7 din, 21 din ke gap pe dobara retrieve karo. Revision log/calendar me daalo, yaad ke bharose mat chhodo.' },
    { t: 'Lecture ka sahi use', d: 'Sirf jo samajh nahi aaya wahi dobara dekho. Baaki time questions ko do.' },
    { t: 'Notes chhote rakho', d: 'Formula, exception, diagram, reaction — revision-level notes. Poori kitaab dobara likhna notes nahi, copying hai.' },
    { t: 'Teach-back', d: '2 minute me bina dekhe kisi dost ko (ya khud ko) concept samjhao. Jahan atka, wahi gap hai.' }
  ],
  donts: [
    'Colour-coded notes banane me ghanta lagana, par ek bhi question na karna.',
    '“Ek aur video dekh leta hoon, phir questions” — wo “phir” kam hi aata hai.'
  ],
  track: 'Is hafte kitne topics **blank-page recall** se check hue?',
  rule: 'Padha nahi — nikaala. Jo bina dekhe nikal sake, wahi tumhara hai.',
  mission: { sub: 'General', type: 'Revision', text: 'Blank-page recall: 1 chapter, 5 min likho, phir NCERT se check' }
},

{
  id: 'mocks', part: 'engine', emoji: '📝',
  title: 'Mock Test: Number Nahi, Diagnosis',
  hook: 'Timer khatam hone par test shuru hota hai, khatam nahi.',
  truth: 'Agar tum mock dete ho, score dekhte ho, mood banate/bigadte ho aur agla mock dene lagte ho — to tum test nahi, **“mood lottery”** khel rahe ho. Analysis ke bina mock = sirf ek number. Aur jo mock tum bina revise kiye dete ho, wo tumhari asli strength nahi — “kitna revise kiya tha” naapta hai.',
  signs: [
    'Score dekhke ya khush, ya low — phir wahi routine.',
    'Analysis “baad me karunga” — jo kabhi nahi aata.',
    'Ek low mock ke baad poori strategy badalne ka mann karta hai.',
    'Unattempted aur “guess se sahi” questions ko tum dekhte hi nahi.'
  ],
  why: [
    'Score = (jitna aata hai) + (question selection) + (time/temperament) + (thodi luck). Sirf number dekhke pata nahi chalta ki **kaunsa hissa toota**. Isliye analysis hi asli test hai.',
    'Ek mock se conclusion nikalna kamzor hai — paper ki difficulty, chapters ka mix, din ki energy sab alag hoti hai. **3–5 tests ka trend** dekho, ek score ka nahi.'
  ],
  fix: [
    { t: '4-part review', d: '**1) Wrong:** har question ko ek reason — concept gap / formula bhula / calculation / galat padha / blind guess. **2) Unattempted:** nahi aata tha / time nahi mila / selection galat. **3) Correct but unsure:** ye warning zone hai, ise bhi review karo. **4) Retest:** 48–72 ghante me dobara solve karo, phir kuch din baad mixed set me.' },
    { t: 'Score ko todo', d: 'Physics / Chemistry / Biology alag; attempts, accuracy aur negative marks alag. Ek total number kuch nahi batata.' },
    { t: 'Next 3 sessions ka rule', d: 'Low mock ke baad sirf **top 2 repeated error types** repair karo. Naya giant timetable nahi.' },
    { t: 'Real baseline', d: 'Mahine me ek test bina special revision ke do — wo tumhari asli position hai. Baaki tests revised.' },
    { t: 'Exam jaisa behaviour', d: 'Fixed time, phone door, pehle se tay strategy. Mock ko practice nahi, rehearsal maano.' }
  ],
  donts: [
    'Test ke turant baad dusra test dena (analysis ka time nahi bacha).',
    'Ek kharab paper ke baad resources/teacher/plan badal dena.'
  ],
  track: 'Is mock ke analysis se meri study me **kaunsa ek exact action** badla?',
  rule: 'Score note karo — par agla action error log decide karega.',
  mission: { sub: 'General', type: 'Practice', text: 'Last mock ka 4-part review: wrong / unattempted / unsure + top 2 error types' }
},

{
  id: 'repeat', part: 'engine', emoji: '🔁',
  title: 'Wahi Galti Baar-Baar Kyun?',
  hook: 'Solution padh liya — phir bhi agli baar wahi gadbad.',
  truth: 'Solution padhna “galti theek karna” nahi hai. Galti tab theek hoti hai jab tum **bina solution dekhe, kuch din baad, mixed questions me** wahi cheez sahi karte ho. Warna tum sirf “ab samajh aaya” feel kar rahe ho — jo exam me kaam nahi aata.',
  signs: [
    'Mistake notebook banta hai — par kholte nahi.',
    'Same concept alag shape me aata hai to phir galat.',
    '“Silly mistake” bolke chhod dete ho.',
    'Galti ke reason me bas “careless” likhte ho.'
  ],
  why: [
    '“Silly mistake” ek lazy label hai. Uske peeche aksar ek hi pattern hota hai: question poora nahi padha, unit/sign bhula, formula ki condition ignore ki, ya jaldi me elimination galat kiya. Jab tak pattern ko **naam** nahi milta, wo fix nahi hota.'
  ],
  fix: [
    { t: 'Mistake entry', d: 'Question/topic · Error type · Kyun hui (ek line) · Correction (process level) · Retest date.' },
    { t: 'Slow-motion replay', d: 'Apna process likho: pehle kya dekha, kaunsi assumption li, kis step pe logic badla. Reason clear hone tak same type ke chhote set (5–8 Qs) practise karo.' },
    { t: 'Retest rule', d: '48–72 ghante, phir ~1 hafta, phir mixed set. Retest me sahi aaye tabhi entry “closed”.' },
    { t: '“Careless” ban', d: '5 fixed categories use karo: concept / formula / calculation / reading / time-guess. Isse zyada vague kuch nahi.' },
    { t: 'Weekly count', d: 'Jo error type hafte me 2+ baar aaya, wahi agle hafte ka target.' }
  ],
  donts: [
    'Mistake notebook ko sundar banana — usko use karna hai, dikhana nahi.',
    'Ek hi baar me 40 galtiyan fix karne baithna. Top 5 se shuru.'
  ],
  track: 'Repeated error types ki weekly ginti **kam** ho rahi hai?',
  rule: 'Galti tab band hoti hai jab uska naam, reason aur retest ho.',
  mission: { sub: 'General', type: 'Revision', text: 'Mistake Hunter: 5 galat questions ko reason + retest date ke saath log karo' }
},

/* ============================ PART 2 — SUBJECT REPAIR ============================ */
{
  id: 'physics', part: 'subjects', emoji: '⚡',
  title: 'Physics: Formula Yaad Karna Nahi, Question Solve Karna Seekho',
  hook: 'Sabse zyada marks leak karne wala subject — aur sabse zyada avoid kiya jaane wala.',
  truth: 'Physics avoid karne ka asli reason “time nahi” nahi — **discomfort** hai. Numerical me pehle effort dikhta hai, result baad me. Isliye “pehle easy kaam” hota hai aur Physics “baad me” chala jata hai, jo kabhi nahi aata. Aur Physics NEET me lagbhag 25% marks hai — ise chhodke high score ka sapna bahut mushkil hai.',
  signs: [
    'Formula sheet padhte ho, par question me kaunsa lagana hai samajh nahi aata.',
    'Calculation slow hai — time ke dar se guess ya skip.',
    'Numerical dekhte hi “baad me karunga.”',
    'Solution dekhne ke baad “itna easy tha” — aur next time phir atak.'
  ],
  why: [
    'Formula yaad hona aur question me use karna **alag skills** hain. Question me 3 cheezein chahiye: **setup** (diagram/FBD, given, target), **principle choose karna**, aur **clean calculation**. Zyada log seedha formula pe kood jaate hain — galti wahin se shuru hoti hai.',
    'Aur jab tak Physics ko din ke freshest time me nahi rakhoge, wo hamesha thake dimaag ke hisse me aayegi — jahan wo sabse zyada dard deti hai.'
  ],
  fix: [
    { t: 'Fixed template', d: 'Diagram/FBD → Given → Find → Principle → Equation → Calculate → Unit & sanity check. Har question pe, bina skip kiye.' },
    { t: 'One-page recall sheet', d: 'Har chapter: formula + **condition** (kab lagta hai) + symbol meaning + common use-case. Padhne ke liye nahi — blank se likhne ke liye.' },
    { t: 'Calculation alag tag karo', d: 'Calculation errors ko concept errors se alag ginti karo. Slow hai to roz 10–15 min chhoti arithmetic/approximation practice (powers of 10, squares, fractions) — long random marathon nahi.' },
    { t: 'Physics pehle', d: 'Din ka pehla block Physics ka: 8–10 questions ka chhota set, phone se pehle. Motivation ka wait mat karo.' },
    { t: 'Galat question ka ritual', d: 'Solution dekho → band karo → fresh page pe dobara solve → 3 din baad retest.' },
    { t: 'Level ladder', d: 'Easy/NCERT-type → medium → PYQ → mixed. Tough questions tabhi jab medium pe stable ho.' }
  ],
  donts: [
    'Formula sheet padhna aur use “Physics padhi” maan lena.',
    'Physics ko “sab easy khatam hone ke baad” pe rakhna.'
  ],
  track: 'Physics me **concept error vs calculation error** ka ratio (weekly).',
  rule: 'Physics padhne se nahi — solve karne se aati hai.',
  mission: { sub: 'Physics', type: 'Practice', text: 'Physics: 8 numericals template ke saath (diagram → given → find → principle) + review' }
},

{
  id: 'chem', part: 'subjects', emoji: '🧪',
  title: 'Chemistry: Teen Subject, Teen Method',
  hook: 'Physical, Organic, Inorganic — alag kaam, alag tareeka.',
  truth: 'Chemistry ko “ratna hai” ya “easy marks hain” — dono soch galat hain. Organic aur Inorganic me log baar-baar **padhte** hain par **retrieve** nahi karte — isliye test me “aata tha” wala dard aata hai. Aur Physical Chemistry basically Physics ki tarah numerical skill hai; use waise hi treat karna padta hai.',
  signs: [
    'Organic reagents ratte ho, par reaction me kahan lagta hai confuse ho jaate ho.',
    'Inorganic ke exceptions, tables, colours — padhe hain, par test me mix-up.',
    'Physical Chem ke formula yaad hain, par units/conditions bhool jaate ho.',
    'Chemistry ke liye “last me time bachega to” strategy.'
  ],
  why: [
    'Memory tab strong banti hai jab cheez **connected** ho (kyun + kaise) aur tab **retrieve** ki jaye. Alag-alag list ratne se interference hota hai — similar reagents/elements aapas me mix ho jaate hain.',
    'Chemistry ka marks pool bada hai aur bahut saare questions NCERT ki lines se seedha aate hain — isliye ye subject sabse zyada “ignore karke bhi pass” jaisa lagta hai, par high score yahin se nikalta hai.'
  ],
  fix: [
    { t: 'Physical Chemistry', d: 'Formula + units + assumptions + typical question pattern. Solved example chhupa ke dobara attempt karo. Physics wala template yahan bhi lagao.' },
    { t: 'Organic', d: 'Reagent ko isolated list ki tarah mat ratto. **Reaction family → substrate → reagent ka role → major product → exception** — ek flow pe. Roz 5 reactions blank se likho.' },
    { t: 'Inorganic', d: 'NCERT line-by-line + tables + exceptions ke self-test cards. Short cycles: 20 min padho, 10 min blank se likho ya MCQ.' },
    { t: 'Mix-up ka ilaaj', d: 'Similar cheezein (ek group ke elements, milte-julte reagents) ko side-by-side comparison table me rakho — differences highlight karo.' },
    { t: 'Rozana chhota slot', d: 'Ek din 2 ghante se behtar hai roz 30 minute — spacing se yaad lamba tikta hai.' }
  ],
  donts: [
    'Organic reactions ko bina mechanism/logic ke ratna.',
    'Inorganic ko “bas ek aur baar padh lunga.”'
  ],
  track: 'Organic / Inorganic me **blank-recall accuracy** (weekly).',
  rule: 'Chemistry ko jodke padho, baar-baar nikaal ke yaad karo.',
  mission: { sub: 'Chemistry', type: 'Revision', text: 'Chemistry: 5 reactions/exceptions blank se likho, phir NCERT se check karo' }
},

{
  id: 'bio', part: 'subjects', emoji: '🧬',
  title: 'Biology: Marks Ka Khazana — Agar NCERT Sach Me Aata Ho',
  hook: 'Sabse zyada marks, aur sabse zyada “fenke hue” marks.',
  truth: 'Biology NEET me lagbhag **aadhe marks** deta hai — aur yahin sabse zyada “silly” marks jaate hain: ek shabd, ek statement, ek exception. Bio “easy” nahi hai; bio **precise** hai. Jo NCERT ko ek baar padhke “ho gaya” bolta hai, uska Bio score kabhi stable nahi hota.',
  signs: [
    'NCERT padha hai, par statement-based options me confuse.',
    'Diagram, table, figure legend skip kar dete ho.',
    'Exact word ki jagah “gist” yaad hai.',
    'Do options me atak ke galat wala chun lete ho — phir “yahi to tha mere dimaag me.”'
  ],
  why: [
    'NEET Bio statement-type aur exception-type questions se bhara hai. Isme “gist” se kaam nahi chalta — **exact fact, qualifiers (always / only / most) aur milte-julte terms** matter karte hain.',
    'Aur high score ka base **accuracy** hai, speed nahi. 90 questions me 10 ka bhi galat hona 50 marks ka jhatka hai.'
  ],
  fix: [
    { t: 'NCERT line-by-line', d: 'Ek paragraph padho → book band → apne words me recall → exact line se verify. Highlight karna recall nahi hai.' },
    { t: 'Wrong statement ka ilaaj', d: 'Poora chapter dobara padhne ki jagah **exact NCERT line** se verify karo, aur line + page ke saath log karo.' },
    { t: 'Error types', d: 'NCERT line miss / fact confusion / diagram-statement / overthinking / careless reading. Type ke hisaab se fix alag hota hai.' },
    { t: 'Diagrams, tables, boxes', d: 'Flowcharts, summary tables, labeled diagrams — exam ke favourite. Ek baar blank se draw aur label karo.' },
    { t: 'Weekly mixed set', d: 'Alag chapters ka mix — check karo ki chapter memory exam-style options me transfer hoti hai ya nahi.' },
    { t: 'Overthinking rule', d: 'Pehla instinct + NCERT-based elimination. “Kuch bhi ho sakta hai” wali kahaniyan mat banao.' }
  ],
  donts: [
    'Sirf coaching notes se Bio karna aur NCERT ko “already padh liya” maan lena.',
    'Galat statement dekhke bas “ab yaad rahega” bolna.'
  ],
  track: 'Bio me **error type distribution** (weekly).',
  rule: 'Bio me high score precise recall aur careful reading se aata hai.',
  mission: { sub: 'Biology', type: 'Revision', text: 'Biology: NCERT ke 2 page — book band karke recall + exact line se verify' }
},

{
  id: 'examhall', part: 'subjects', emoji: '🎯',
  title: 'Exam Hall Game: Negative Marking, Time Aur Nerve',
  hook: 'Knowledge ek cheez hai; usse marks me badalna doosri.',
  truth: 'Bahut se log exam me apni asli strength ka sirf kuch hissa marks me badal paate hain — kyunki unhone **exam ki tarah** kabhi practise hi nahi kiya. Exam ek performance hai, aur performance sirf knowledge se nahi, rehearsal se aati hai.',
  signs: [
    'Test ke shuru ke 15–20 minute me ghabrahat.',
    'Ek question pe 3–4 minute atak jaana.',
    'Guess ka koi rule nahi — kabhi sab guess, kabhi sab skip.',
    'Time khatam hua to easy questions chhoot gaye.'
  ],
  why: [
    'NEET me sahi answer +4, galat −1 hai (pattern aur marking ke liye **latest NTA bulletin** zaroor check karo). Matlab ek question sahi hone par +4, galat hone par −1 — sahi ke muqable 5 marks ka swing. Isliye blind guess aur darr ke maare skip — dono mehenge pad sakte hain.',
    'Maths: agar sahi hone ka chance 20% se upar ho, to guess ka expected value positive hai. Do option kat jaayein (50%) to clearly positive. Pure blind guess me edge chhota hai — asli kaam **elimination** hai.'
  ],
  fix: [
    { t: 'Section order fix', d: 'Apna order tay karo (jaise strongest subject pehle) aur har mock me wahi follow karo. Exam ke din experiment nahi.' },
    { t: 'Time rule', d: 'Ek question ke liye ek upper limit. Limit cross → mark karo, aage badho, last me wapas aao. Ek question poora paper nahi hota.' },
    { t: 'Guess policy pehle se', d: 'Kitne option kat jaane par guess karoge, ye likhke rakho. Mocks me **guess accuracy** track karo aur policy usse adjust karo.' },
    { t: 'Exam ke same time pe mock', d: 'Same slot, same breaks, same khana/neend routine. Body ko bhi rehearsal chahiye.' },
    { t: 'Nerve reset', d: '3 dheemi saans + “next question” rule. Pehle 10 minute me ghabrahat normal hai — wo tumhe rokti nahi, tumhe uspe react karna rokta hai.' },
    { t: 'Last minutes', d: 'Marking/OMR check ka fixed time — silly marking errors bahut mehngi padti hain.' }
  ],
  donts: [
    'Exam ke din naya strategy ya naya order try karna.',
    '“Aaj ka paper kharab gaya” sochke baaki paper ko bhi chhod dena.'
  ],
  track: 'Mocks me: attempts, accuracy, negative marks, **guess accuracy**.',
  rule: 'Exam ek skill hai — exam ki tarah practise karo.',
  mission: { sub: 'General', type: 'Practice', text: 'Next mock se pehle: time limit per question + guess rule + section order likh ke rakho' }
}

]
});
