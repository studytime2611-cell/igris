/* NEET Playbook — content B: Mind / Body / People chapters, SOS Room, Life Toolkit, Systems. */
window.NG_DATA = window.NG_DATA || {};
(function () {
  var D = window.NG_DATA;
  D.chapters = D.chapters || [];

  D.chapters.push(

/* ============================ PART 3 — THE MIND ============================ */
{
  id: 'restart', part: 'mind', emoji: '🔂',
  title: 'The Perfect Restart Trap',
  hook: 'Har naya Monday ek “fresh start” — aur har Wednesday wahi purani kahani.',
  truth: 'Agar tumne is saal 3 baar “ab se pakka” bola hai, to problem motivation nahi hai — **plan ka design** hai. Perfect timetable un logon ke liye hota hai jo kabhi thakte nahi. Tum aise nahi ho. Koi bhi nahi hota.',
  signs: [
    'Ek miss din ke baad: “aaj to kharab ho gaya, kal se proper.”',
    'Bada naya timetable (14 ghante, zero break) banate ho — 2 din me tut jaata hai.',
    'Monday / 1 tarikh / “mind fresh hone ke baad” ka wait.',
    'Missed tasks kal pe copy-paste karte ho — backlog pahaad ban jaata hai.'
  ],
  why: [
    'Ek missed day ka asli cost chhota hai. Par tum use “meri poori preparation ka proof” bana dete ho. Phir guilt energy khaata hai, plan aur bada hota hai, start aur heavy lagta hai — aur loop band hota hai.',
    'Restart ka urge dikhata hai ki tum seriously lena chahte ho. Par wo energy **naya plan banane** me jaati hai, padhne me nahi. Naya plan banana bhi ek comfortable escape hai.'
  ],
  fix: [
    { t: 'Restart nahi — Resume', d: 'Jahan chhoda wahin se, chhote step me. Naya chapter nahi, wahi chhota task jo kal chhoot gaya.' },
    { t: 'Next-day reset rule', d: 'Kal ka loss aaj ke plan me add mat karo. Aaj ka plan aaj ke available time ke hisaab se.' },
    { t: '3-level day', d: '**Floor** (minimum), **Normal**, **Best**. Floor day me bhi: 1 core block + 1 revision/error block + kal ka pehla task. Isse chain zinda rehti hai.' },
    { t: '10-minute entry', d: 'Jab resistance ho: 5 Physics questions ya 2 page ka recall. 10 min baad decide karo — continue ya break.' },
    { t: 'No punishment timetable', d: 'Missed ghante recover karne ke liye neend sacrifice ya next day double load mat banao.' },
    { t: 'Baseline rule', d: 'Pichhle 7 din me jitna sach me hua usse **thoda** zyada target karo. 4 ghante se seedha 12 ghante nahi.' }
  ],
  donts: [
    'Raat ko “kal se 5 baje uthunga, 14 ghante padhunga” jaisa plan banana.',
    'Ek bura ghanta = bura din = bura hafta wali chain banana.'
  ],
  track: 'Missed day ke baad **agle planned block** par wapas aaye? (Yes / No)',
  rule: 'Ek missed day, missed day hai — nayi identity nahi.',
  mission: { sub: 'General', type: 'Practice', text: 'Floor-day plan likho: 1 core block + 1 error block + kal ka pehla task' }
},

{
  id: 'knowdo', part: 'mind', emoji: '🧩',
  title: 'Sab Pata Hai — Phir Bhi Nahi Hota',
  hook: 'Gyaan ki kami nahi hai. Amal ki gap hai.',
  truth: 'Tum ye guide padhke bologe: “haan, sab pata hai.” Sach — pata hai. Aur kal bhi wahi hoga. Kyunki **samajhna** ek cheez hai aur **karna** ek system. Zyada knowledge se kuch nahi badlega jab tak ek chhota action fixed trigger, fixed jagah aur fixed time pe attach na ho.',
  signs: [
    'Strategy videos dekhte ho, notes banate ho — implement nahi karte.',
    '“Pata hai kya karna hai” — phir bhi raat tak start nahi.',
    'Bahut saari tips collect ki, ek bhi 7 din test nahi ki.',
    'Guilt → motivation video → thoda josh → wapas wahin.'
  ],
  why: [
    'Willpower limited hai aur har decision use kharch karta hai. Jab har baar “kya, kab, kahan, kitna” decide karna padta hai, to **start sabse mehenga kaam** ban jaata hai.',
    'Jinhone system banaya (trigger → action), wo chalte rehte hain. Jo mood pe nirbhar hain, wo ruk jaate hain. Isme tumhare character ka koi dosh nahi — design ka hai.'
  ],
  fix: [
    { t: 'If–Then plan', d: '“Agar **[trigger]** hua, to main **[ek chhota action]** karunga.” Jaise: “Alarm bajne ke baad 10 min Physics pehle, phone dusre room me.”' },
    { t: 'Raat ke 3 must-do', d: 'Har task me: topic + output (number) + time + **fallback** (agar time kam pada to kya?). Jaise: “Laws of Motion — 20 numericals, 60 min. Fallback: 10 + mistake review.”' },
    { t: 'Ek change, 7 din', d: 'Saare changes ek saath mat lagao. Ek chuno (jaise phone door), 7 din test karo.' },
    { t: 'Friction wali setting', d: 'Phone study ke time reach se bahar, study spot fix, bed sirf neend ke liye.' },
    { t: 'Start ritual', d: 'Paani, desk, book khuli, timer — roz wahi sequence. Dimaag ko signal: ab padhai.' },
    { t: 'Weekly review', d: 'Kya follow hua? Kis trigger ne roka? Agle hafte kaunsa ek change test karna hai?' }
  ],
  donts: [
    '“Physics padhna” ya “Bio revise karna” jaise vague tasks likhna.',
    'Ek saath 8 nayi habits lagana.'
  ],
  track: 'Is hafte kitne **if–then triggers** actually follow hue?',
  rule: 'Knowledge ko ek fixed trigger se jodo — warna wo sirf knowledge rahegi.',
  mission: { sub: 'General', type: 'Practice', text: 'Kal ke 3 must-do likho: topic + output + time + fallback' }
},

{
  id: 'phone', part: 'mind', emoji: '📱',
  title: 'Phone, Reels Aur Dimaag Ka Shortcut',
  hook: 'Uljhan hui — phone khul gaya. Har baar.',
  truth: 'Tum Physics ke question pe atke, aur 10 second me phone haath me. Ye bekaari nahi — ye **escape** hai. Reels ka reward turant milta hai, numerical ka late. Jab tak ye asymmetry nahi todte, willpower har din haarti rahegi. Aur “bas 5 minute” kabhi 5 minute nahi hota — ye tum bhi jaante ho.',
  signs: [
    'Question atka → phone.',
    '“Bas ek message dekh lun” → 40 minute.',
    'Lecture/notes ke beech chat ya comments.',
    'Raat me bed pe scrolling → subah late → din kharab.'
  ],
  why: [
    'Short content se turant dopamine-reward milta hai; deep study me effort pehle aata hai aur reward baad me. Tough question pe jo discomfort aata hai, phone use **relief** bana deta hai — aur har baar relief milne se habit pakki hoti hai.',
    'Ye character flaw nahi, conditioning hai. Par isko badalna tumhari zimmedari hai — koi aur tumhari attention wapas nahi layega.'
  ],
  fix: [
    { t: 'Friction pehle', d: 'Phone dusre room ya bag me. Notifications off. Distracting apps delete ya aise blocker me jise tum bypass na kar sako. Study device pe entertainment accounts logout.' },
    { t: 'Stuck Protocol', d: 'Question dobara padho → “given kya hai, poochha kya hai” likho → concept ka naam likho → 3–5 min sincere attempt → sirf hint ya pehla step → solution band, khud solve → mistake label karo.' },
    { t: 'RUKO → NAAM DO → CHHOTA TASK', d: 'Phone uthane se pehle 10 second ruko. Feeling ka naam do: “bored / confused / thaka.” Phir 5 minute ka chhota task.' },
    { t: 'Break ka plan', d: 'Break se pehle **return time aur next task** likho. Break options pehle se tay: paani, stretch, walk — phone nahi.' },
    { t: 'Fixed phone windows', d: 'Din me 2–3 fixed slots me check karo. Ghar walon ko batao ki urgent ho to call karein.' },
    { t: 'Attention rebuild', d: '25 minute single-task se shuru, phir 35–40 tak. Roz ek screen-free block: book + pen only.' },
    { t: 'Raat ka rule', d: 'Phone bed se door, alarm alag. Bed sirf neend ke liye.' }
  ],
  donts: [
    'Motivational content se din shuru karna — pehle ek question.',
    '“Break” ko bina return time ke shuru karna.'
  ],
  track: 'Daily **phone-free focused blocks** (count).',
  rule: 'Willpower se pehle friction badhao.',
  mission: { sub: 'General', type: 'Practice', text: 'Aaj 2 phone-free 40-minute blocks: phone dusre room me' }
},

{
  id: 'procrast', part: 'mind', emoji: '🛠️',
  title: 'Productive Procrastination: Padhai Jaisa Dikhne Wala Time-Waste',
  hook: 'Notes sundar, planner perfect, app mast — aur marks wahi.',
  truth: 'Ye chapter sabse zyada chubhega. Planner decorate karna, notes ko colour-code karna, naye YouTube channels / PDFs / test series join karna, Notion ya tracker ya **app banana**, psychology ya “study motivation” ke rabbit holes — ye sab padhai jaise dikhte hain. Par agar inme ek bhi question solve nahi hua, to wo **procrastination** hai. Productive-looking procrastination sabse khatarnak isliye hai ki isme guilt nahi hota.',
  signs: [
    'Naya resource dekhte hi lagta hai: “ye missing tha.”',
    'Timetable ya Notion set karne me 1 ghanta, padhne me 20 minute.',
    'Naya app / tool / feature banana ya customize karna jabki chapter pending hai.',
    'Interesting topic (psychology, strategy, productivity) pe ghanton “research.”',
    'Test series, teacher ya module baar-baar badalna.'
  ],
  why: [
    'Ye tasks “control” aur “progress” ka feel dete hain **bina uncomfortable retrieval ke**. Dimaag ko ek naya feature ya idea Physics ke numerical se zyada fascinating lagta hai — aur wo turant reward bhi deta hai.',
    'Tools tab tak helpful hain jab wo tumhe question tak **wapas** laayein. Jab wo question se door rakhein, to wo tool nahi — bahana hain.'
  ],
  fix: [
    { t: 'One-Source Rule', d: 'Har subject ke liye: 1 main module/book, 1 PYQ/question bank, 1 test source. Kam se kam 6–8 hafte change mat karo, jab tak koi clear reason na ho.' },
    { t: 'Naya material lene se pehle', d: 'Poochho: purane source ka kitna hissa genuinely solve + review kiya? Jawab “kam” hai to naya resource tumhari problem nahi, tumhara bahana hai.' },
    { t: 'Capture → Schedule → Return', d: 'Interesting thought ek line me “parking list” me likho. Uski research ke liye hafte me 1–2 bounded slot. Phir turant current task ka agla micro-step likho.' },
    { t: 'Organizing ka time-box', d: 'Pehle din ka core task, phir organizing — aur organizing ke liye 15 minute ki limit.' },
    { t: 'Idea backlog, daily priority nahi', d: 'App, tool, notes ya setup ka improvement sirf fixed weekly slot me, jab A-level study blocks complete hon.' },
    { t: 'Meta-check', d: '“Agar ye kaam na karun to kya NEET me ek bhi mark ka farak padega?” Nahi — to wo C-list hai.' }
  ],
  donts: [
    'Productivity ke baare me padhna aur use “study” me ginna.',
    'Har chhoti feature/idea ko usi din implement karna.'
  ],
  track: 'Hafte me **building / organizing ke ghante** vs **solved questions**.',
  rule: 'Achha tool wahi hai jo tumhe task par wapas laaye.',
  note: '🛠 Ye app, koi bhi tracker ya Notion — sab ke liye ek hi test: aaj iske baad ek question zyada solve hua ya nahi? Agar nahi, to tool use karna band karo aur question kholo.',
  mission: { sub: 'General', type: 'Practice', text: 'Parking list banao + One-Source Rule: har subject ka 1 main source likho' }
},

{
  id: 'compare', part: 'mind', emoji: '🏁',
  title: 'Comparison, Leaderboard Aur “Study With Me” Ka Zehar',
  hook: 'Doosre ke ghante tumhare mood ko control karne lagein — tool ulta kaam kar raha hai.',
  truth: 'Study-hour leaderboards, Telegram/Discord groups, topper vlogs aur “12 ghante padhai” wale reels — shuru me motivation dete hain, phir **comparison ka zehar** ban jaate hain. Wahan sirf highlight reel dikhti hai: koi apni bekaar mock post nahi karta. Aur kisi ka timer tumhare marks nahi badhata.',
  signs: [
    'Doosron ki study hours dekhke mood banta ya bigadta hai.',
    'Streak / diamond / rank bachane ke liye padhna — seekhne ke liye nahi.',
    'Camera on hai par attention kahin aur.',
    'Group chhodne aur rejoin karne ka loop; “log kya sochenge.”'
  ],
  why: [
    'Accountability tabhi useful hai jab wo behaviour ko support kare. Jab hours, streaks ya group ki nazar tumhare mood decide karne lagein, to tool ka role ulta ho jaata hai: tum padhai ke liye nahi, **scoreboard ke liye** padhne lagte ho.',
    'Aur scoreboard sirf ek cheez dekhta hai — time. Time akela marks ki guarantee nahi hai. Kisi ka 14 ghanta aur tumhara 6 ghanta sirf tab compare ho sakta hai jab dono ka focus, review aur starting point same ho — jo kabhi nahi hota.'
  ],
  fix: [
    { t: 'Proof ki definition badlo', d: 'Study proof = **completed task + reviewed questions + revision.** Timer hours nahi.' },
    { t: 'Private accountability', d: 'Ek trusted partner ya chhota group. Daily 3 lines share karo: kya complete hua, kaunsi galti samajh aayi, kal ka pehla task.' },
    { t: 'Scoreboard mute', d: '2–4 hafte ka break lo aur sirf apne process metrics dekho. Break lena haar nahi — experiment hai.' },
    { t: 'Sirf pichhle hafte wale tum se compare', d: 'Pichhle hafte ke tum se behtar hue? Bas yahi comparison valid hai.' },
    { t: 'Topper strategy lene se pehle', d: 'Poochho: uska starting point, resources, time aur health tumhare jaisa tha? Ek saath 5 toppers ka system copy mat karo.' },
    { t: 'Cam / online study', d: 'Tab use karo jab wo tumhe start karwaye. Camera on hona discipline ka proof nahi — attention aur task completion proof hai.' },
    { t: 'Group chhodna', d: 'Kisi ke miss karne se tumpe wapas aane ki obligation nahi banti. Unki care ko appreciate karo, par apna system unki expectations pe mat chalao.' }
  ],
  donts: [
    'Mood kharab hone par leaderboard refresh karna.',
    'Diamond ya streak ke liye bekaar blocks khelna.'
  ],
  track: 'Is hafte kitni baar doosron ke hours / scores / ranks check kiye?',
  rule: 'Doosron ka scoreboard tumhari padhai nahi hai.',
  mission: { sub: 'General', type: 'Practice', text: 'Aaj ke end me 3 lines likho: kya complete hua / kaunsi galti samajh aayi / kal ka pehla task' }
},

{
  id: 'identity', part: 'mind', emoji: '🪞',
  title: 'Result Ka Darr, Self-Worth Aur “Main Fail Ho Gaya”',
  hook: 'Jab har test ek faisla lagne lagta hai.',
  truth: 'Agar tumhari self-worth NEET ke rank se bandhi hai, to har mock ek court-case hai aur har kharab din ek saza. Is halat me padhai ka **quality girta hai** — kyunki dimaag fear mode me hai, learning mode me nahi. Sach ye bhi hai: NEET important hai, par tumhari **poori pehchaan** nahi.',
  signs: [
    'Ek low mock = “main hi bekaar hoon.”',
    'Padhne baithte hi “agar nahi hua to?” ki awaaz.',
    'Regret: “itna time waste ho gaya.”',
    'Har din family ke liye “prove” karna hai.'
  ],
  why: [
    'Thoda pressure performance badhata hai. Zyada pressure attention aur memory-retrieval ko kharab karta hai — isiliye dar ke maare log kai baar wahi cheezein bhool jaate hain jo shaant mood me aati hain.',
    'Aur jab purpose pressure ban jaata hai (“family ke liye karna hai”, “nahi hua to sab khatam”), to har mushkil chapter personal failure jaisa lagta hai.'
  ],
  fix: [
    { t: 'Do reasons likho', d: '**Outcome reason:** “Doctor banna, family ko proud karna.” **Process reason:** “Aaj 30 questions honestly attempt + review.” Subah process wale reason se start karo.' },
    { t: 'Score ≠ worth', d: 'Mock score tumhari current **exam-readiness** ka signal hai. Tumhari value ka measure nahi.' },
    { t: 'Regret ka ek hi sawal', d: '“Agle 25 minute ka best useful action kya hai?” Past edit nahi hota. Current block hota hai.' },
    { t: 'Worst case likh ke dekho', d: 'Agar is saal NEET nahi hua to realistic options kya hain? Jab dar ka naam aur plan hota hai, wo chhota ho jaata hai.' },
    { t: 'Exam ke bahar ke anchors', d: 'Walk, game, dost, hobby, workout — ye time waste nahi, **sustainability** hain.' },
    { t: 'Self-talk ka rule', d: 'Dost ke saath jaise baat karte ho, waise khud se. “Main fail” ki jagah: “ye paper mera nahi tha; ye error list hai.”' }
  ],
  donts: [
    'Result ke baare me raat ko 1 baje tak sochna.',
    '“Itna time barbaad kiya” bolke aur time barbaad karna.'
  ],
  track: 'Low mock ke baad kitni der me **analysis mode** me aaye?',
  rule: 'NEET tumhara goal hai, tumhari identity nahi.',
  mission: { sub: 'General', type: 'Practice', text: 'Process reason likho + aaj ka agla 25-minute best action choose karo' }
},

{
  id: 'dropyear', part: 'mind', emoji: '🧭',
  title: 'Drop Year Ki Sacchai Aur Plan B',
  hook: '“Ek aur saal” plan nahi hai — process change plan hai.',
  truth: 'Kadwa sach: agar tum wahi process dobara chalate ho jisse pichhla result aaya, to ek aur saal sirf ek aur **re-run** hai. NEET me 20 lakh se zyada candidates baithte hain aur MBBS seats lagbhag 1.1–1.2 lakh ke aas-paas hain (approx; har saal badalti hai — official data dekho). Isliye “mehnat karunga to ho jayega” ek hope hai, plan nahi. Plan hai: **process + data + backup.**',
  signs: [
    '“Is baar to pakka” — par routine wahi.',
    'Pichhle attempt ka honest postmortem kabhi nahi kiya.',
    'Backup ke baare me sochna bhi “negative” lagta hai.',
    '“Itne saal diye hain, ab chhod nahi sakta.”',
    'Seniors/dosto ke selection se bar-bar comparison.'
  ],
  why: [
    'Drop year me sabse bada dushman time ki kami nahi hai — **“same cheez, zyada mehnat”** ka trap hai. Isme har naya saal pichhle saal ki copy ban jaata hai.',
    '**Sunk cost fallacy** (“itna time laga diya”) decision ko past se bandh deti hai, future se nahi. Poochne wala sawal hai: “Abhi se aage kya sabse smart hai?” — “pichhle saalon ka hisaab” nahi.'
  ],
  fix: [
    { t: 'Postmortem likho', d: 'Pichhle attempt me marks kahan gaye: subject-wise, error-type-wise, exam-hall-wise. Top 3 causes likho aur **har cause ke liye ek changed action.**' },
    { t: 'Data > feeling', d: 'Mocks ki trend (3–5 tests), accuracy, repeated errors. “Is baar achha lag raha hai” data nahi hai.' },
    { t: 'Checkpoints', d: 'Har 6–8 hafte me process review: kya badla, kya nahi. Do checkpoints tak koi improvement nahi — to mehnat nahi, approach badlo.' },
    { t: 'Plan B ko shame mat banao', d: 'Alternative options samjho: NEET score se milne wale doosre courses (jaise BDS, BAMS/BHMS, BVSc aur kai state-level options), allied health/nursing routes, abroad MBBS ke rules aur risks (NMC ke norms). Eligibility, cutoffs aur counselling timeline **official MCC / state counselling sites** se verify karo. Ye haar manna nahi — risk management hai.' },
    { t: 'Decision date', d: '“Is saal ke baad kya?” ke liye ek fixed din tay karo (jaise exam se kuch mahine pehle) — jab ghar walon ya mentor ke saath calmly baat ho sake. Padhai ke beech panic me nahi.' },
    { t: 'Aur attempts?', d: 'Faisla emotion se nahi: trend + resources + health + family situation se. Jis din ye chaaron honest ho jaayein, us din decision aasaan ho jaata hai.' }
  ],
  donts: [
    'Plan B ke baare me padhne ko “negative thinking” samajhna.',
    'Pichhle saal ki wahi book/routine, bas “zyada ghante.”'
  ],
  track: 'Har checkpoint pe: **ek concrete cheez** jo pichhle checkpoint se alag hui.',
  rule: 'Process badlo, sirf mehnat nahi.',
  mission: { sub: 'General', type: 'Practice', text: 'Pichhle attempt ka postmortem: top 3 causes + har ek ke liye 1 changed action' }
},

/* ============================ PART 4 — BODY & BURNOUT ============================ */
{
  id: 'body', part: 'body', emoji: '🔋',
  title: 'Neend, Khana, Hilna: Tumhara Hardware',
  hook: 'Dimaag bhi body ka hissa hai — aur tum use kam neend me chalaana chahte ho?',
  truth: 'Raat 12 baje sona, subah 6:30 uthna, aur phir “mera focus kyun nahi lagta” — ye mismatch hai. Neend memory consolidate karti hai; kam neend me tum zyada ghante baith sakte ho par **kam yaad rakhoge.** Aur sabse khatarnak: lambe samay tak kam neend ke baad log khud ko “adjust ho gaya” maan lete hain — jabki performance girti rehti hai.',
  signs: [
    'Raat 1–2 baje tak “catch-up” padhai ya scrolling.',
    'Subah uthne ke baad ek ghanta bekaar.',
    'Meals skip, chai-coffee pe chalna.',
    'Din bhar baithe rehna — sirf padhai, zero movement.'
  ],
  why: [
    'Neend sirf rest nahi — learning ka hissa hai. Din me jo padha, wo raat me process hota hai. Aur energy ka daily pattern (subah high-focus, dopahar dip) ignore karke timetable banane se tum apni hi biology se ladte ho.',
    'Preparation ek marathon hai. Jo apni energy ko “extra time” ki tarah bechta hai, wo kuch mahino me hi bankrupt ho jaata hai.'
  ],
  fix: [
    { t: 'Neend ka target', d: '7–8 ghante (jitna realistically fit ho) aur fixed sleep–wake window — weekend pe bhi lagbhag same. Bedtime ko dheere-dheere 15–20 min pehle laao.' },
    { t: 'Subah ka best time', d: 'Sabse high-focus block sabse hard subject ko (aksar Physics). Phone pehle nahi.' },
    { t: 'Khana', d: 'Ghar ke normal balanced meals, regular time pe. Extreme dieting, supplements ka pressure, ya “khana time-waste hai” wali soch nahi.' },
    { t: 'Movement', d: 'Roz 20–30 minute walk / workout / stretch. Ye padhai se compete nahi karta — uski energy banata hai. Low-energy din me chhota version.' },
    { t: 'Caffeine & screens', d: 'Dopahar ke baad chai/coffee kam. Raat ko screen-light dim, aur sone se pehle 30 min phone-free.' },
    { t: 'Breaks', d: 'Har 45–60 minute me 5–10 minute break. Aankhon ke liye 20-20-20 (20 min baad 20 sec door dekho), posture aur paani ka dhyan.' },
    { t: 'Low-energy din', d: 'Intensity kam karo, par neend aur khana ko punish mat karo.' }
  ],
  donts: [
    'Neend ko “leftover time” maanna.',
    'Guilt ke chakkar me raat ko late tak “recover” karna.'
  ],
  track: 'Hafte me kitne din **7+ ghante** neend mili?',
  rule: 'Kal bhi padhne layak energy bachni chahiye.',
  mission: { sub: 'General', type: 'Practice', text: 'Aaj bedtime 30 min pehle + phone bed se door' }
},

{
  id: 'burnout', part: 'body', emoji: '🫂',
  title: 'Jab Sab Bhaari Lage: Burnout, Udaasi Aur Madad',
  hook: 'Thakaan aur “kuch theek nahi hai” — dono ko serious lo.',
  truth: 'Prep ka pressure real hai. Kabhi-kabhi “focus nahi lag raha” ka matlab laziness nahi — **thakaan ya kuch aur** hota hai. Jo cheez hafton se tumhe neeche kheench rahi hai, use “aur zor lagao” se solve nahi kiya ja sakta. Madad maangna kamzori nahi — smart move hai. Aur ye guide kisi professional ka replacement nahi hai.',
  signs: [
    'Chidchidapan, kisi bhi cheez me interest nahi.',
    'Neend ya bhookh me kaafi badlav.',
    'Baar-baar blocks skip, ghabrahat ya rona.',
    '“Kuch fayda nahi” jaise vichar roz.',
    'Dost aur ghar se kat jaana.'
  ],
  why: [
    'Lambe samay ka pressure, kam neend, isolation aur comparison milke burnout ya low mood ko badha sakte hain. Ye willpower ka issue nahi hota. Jitni jaldi madad milti hai, cheezein utni behtar sambhalti hain.',
    'Ye guide patterns describe karta hai, kisi ko diagnose nahi karta. Agar kuch bhaari lag raha hai, wo sach hai — aur uspe kisi insaan se baat karna ek valid kadam hai.'
  ],
  fix: [
    { t: 'Chhota rollback', d: 'Kuch din load kam karo. Neend, khana, movement wapas laao. Phir dheere rebuild. Ye time-waste nahi, repair hai.' },
    { t: 'Kisi bharose ke insaan se baat', d: 'Parent, dost, teacher, mentor. Ek line kaafi hai: “Mujhe pichhle kuch hafton se bahut heavy lag raha hai, aapse baat karni hai.”' },
    { t: 'Professional help', d: 'Agar kai hafton se udaasi, neend/bhookh me badlav ya daily kaam manage karna mushkil ho raha hai — counsellor ya doctor se milo.' },
    { t: 'Helpline (India)', d: 'Tele-MANAS: **14416** (free, 24x7, kai bhashaon me). Agar khud ko nuksaan pahunchane ke vichar aayein, turant kisi apne ko batao aur **112** ya nazdiki hospital se sampark karo.' },
    { t: 'Madad ko planning me daalo', d: 'Weekly schedule me ek slot “baat karne” ka rakho — chahe family ho ya dost. Bhaari cheez baanti jaye to halki hoti hai.' }
  ],
  donts: [
    'Hafton ka thakaan “aur mehnat” se dabana.',
    'Sab akele jhelna, isliye ki “doosron ko bojh na lage.”'
  ],
  track: 'Is hafte mood aur energy 1–10 me kitna raha — aur **kisse baat hui?**',
  rule: 'Madad maangna bhi preparation ka hissa hai.',
  mission: null
},

/* ============================ PART 5 — PEOPLE ============================ */
{
  id: 'family', part: 'people', emoji: '🏠',
  title: 'Parents, Expectations Aur Sacrifice Ka Guilt',
  hook: 'Unki hope tumhari taakat bhi hai — aur bojh bhi.',
  truth: 'Parents ne paisa, time aur hope lagayi hai — ye sach hai. Par “unke liye karna hai” agar tumhe daba raha hai, to padhai ka quality girta hai. Aur ek aur kadwi baat: kai baar tum unse sach (prep kaisi chal rahi hai, kaunsi mock kharab gayi) **chhupate** ho — jisse unki expectations tumse door aur unrealistic ho jaati hain.',
  signs: [
    'Result ya mock ke baad ghar ki baatcheet se darr.',
    'Half-truth: “sab theek chal raha hai.”',
    'Har baat me judgement mehsoos hona.',
    'Sacrifice ka guilt — aur guilt se kam padhai.'
  ],
  why: [
    'Zyada tar dono taraf pyaar hota hai, par **communication ka gap.** Parents ko process nahi dikhta, sirf result. Tumhe unka dar dikhta hai, unki madad nahi.',
    'Jab tum sach chhupate ho, to unke paas sirf andaza bachta hai — aur andaze se dar aur zyada badhta hai.'
  ],
  fix: [
    { t: 'Weekly progress update', d: '10 minute: ye kiya, ye galti samajh aayi, agla hafta ye. **Process** batao, result nahi.' },
    { t: 'Data se expectations sambhalo', d: 'Mocks ka trend dikhao (3–5 tests), kya improve hua, kya kaam baaki hai. Andaza nahi, tasveer.' },
    { t: 'Zaroorat saaf bolo', d: '“Mock ke baad mujhe ek ghanta quiet chahiye.” / “Abhi sirf encouragement chahiye, solutions nahi.”' },
    { t: 'Plan B ki baat alag time pe', d: 'Calm mood me, planned conversation me — rozmarra ki baatcheet me nahi.' },
    { t: 'Care appreciate karo, system apna rakho', d: 'Unki chinta ko sammaan do — par apne study decisions unki anxiety se mat chalao.' },
    { t: 'Gratitude ko action banao', d: 'Guilt nahi — roz ek honest, focused block. Wahi sacrifice ka sabse achha jawab hai.' }
  ],
  donts: [
    'Mock ka result chhupana ya “pata nahi” bolna.',
    'Ghar me har baat ko apne upar attack samajhna.'
  ],
  track: 'Hafte me ek **honest update** diya? (Yes / No)',
  rule: 'Sach bolo, process dikhao, pressure ko baant lo.',
  mission: { sub: 'General', type: 'Practice', text: 'Parents ke liye 3-line honest weekly update likho' }
},

{
  id: 'social', part: 'people', emoji: '🫶',
  title: 'Dosti, Akelapan Aur “Log Kya Sochenge”',
  hook: 'Drop year ka sabse khamosh dard: akelapan.',
  truth: 'Doston ne college join kar liya, tum ab bhi preparation me ho. Social media pe sab aage badhte dikhte hain. Ek taraf total isolation (“sab cut kar do”) bhi preparation ko kamzor karta hai; doosri taraf unlimited chatting ya relationship drama bhi. **Balance seekhna padta hai** — ye bhi ek skill hai.',
  signs: [
    'Rishtedaar ke “beta kya kar raha hai?” se bachna.',
    'Dost ke selection / college ki photos dekhke ajeeb feel hona.',
    'Poori duniya band — sirf padhai — phir burnout.',
    'Ya phir din bhar chat / relationship me dimaag.'
  ],
  why: [
    'Insaan social hota hai. Lambe isolation me mood aur motivation girte hain. Par har connection ek jaisa nahi hota — kuch log tumhe **recharge** karte hain, kuch **drain.**',
    '“Log kya sochenge” ka dar tab sabse bada hota hai jab tum use sunte ho par jaanch nahi karte: wo log kitna sochte hain? Aksar bahut kam. Sab apni life me busy hote hain.'
  ],
  fix: [
    { t: 'Social rhythm', d: 'Hafte me 1–2 chhote social slots fix karo: call, chai, walk, family dinner.' },
    { t: 'Ready one-liner', d: '“Prep chal rahi hai, result ke baad baat karte hain.” Ek line, no explanation, no debate.' },
    { t: 'Energy audit', d: 'Kaun se log ya groups tumhe focus me laate hain, kaun drain karte hain? Drainers ka time limit.' },
    { t: 'Relationships / attraction', d: 'Ho to ignore mat karo — par clear boundary: padhai ke blocks me nahi. Agar emotional rollercoaster prep tod raha hai, to wo open conversation ka topic hai.' },
    { t: 'Sach batane wale log', d: 'Ek-do aise insaan rakho jo tumhe sach batayein — sirf “sab theek ho jayega” wale nahi.' }
  ],
  donts: [
    'Seniors ke selection ki photos ko apne result ka scoreboard banana.',
    'Poora social cut-off karke “kabhi to wapas aaunga” sochna.'
  ],
  track: 'Hafte me kitni **meaningful conversations** hui?',
  rule: 'Connection ko schedule karo — warna ya to wo gayab hoga ya poora din kha jaayega.',
  mission: { sub: 'General', type: 'Practice', text: 'Is hafte ke 2 social slots fix karo (call / walk) — kiske saath?' }
}

  );

/* ============================ SOS ROOM ============================ */
D.sos = {
  card: {
    title: 'Emergency SOS Card',
    steps: [
      { k: 'RUKO',      d: 'Phone uthane ya plan todne se pehle 10 second ruko.' },
      { k: 'NAAM DO',   d: '“Main bored hoon / confused hoon / thaka hoon / dar raha hoon.” Feeling ka naam lo.' },
      { k: 'STATE BADLO', d: 'Paani piyo, stretch karo, face wash karo — screen se thodi der door.' },
      { k: 'CHHOTA TASK', d: 'Wapas aake ek easy question ya ek page se 5 minute start karo.' }
    ],
    sentence: '“Mujhe poori preparation abhi fix nahi karni. Mujhe bas next correct action lena hai.”'
  },
  rooms: [
    { e: '📉', t: 'Low mock aaya', c: '244,63,94', steps: [
      'Same day: score note karo, lekin emotional conclusion mat nikalo. Paper ko sections me baanto.',
      'Agle review block me: wrong, guessed, unattempted aur unsure-correct sab analyse karo.',
      'Agli 3 study sessions: sirf top 2 repeated error types repair karo. Naya giant timetable nahi.',
      'Corrected questions ko bina solution dekhe retest karo; phir mixed set me confirm karo.',
      'Compare 3–4 tests, ek isolated score nahi.'
    ]},
    { e: '📅', t: 'Din miss ho gaya', c: '245,158,11', steps: [
      'Backlog copy-paste mat karo. Aaj ka actual available time dekho.',
      'Ek core subject block + ek revision/error block + kal ka pehla task chuno.',
      'Punishment ke liye late night mat jaago. Neend aur khana normal rakho.',
      'Aaj raat 3 lines likho: kya hua, kyun hua, kal ka pehla step.'
    ]},
    { e: '🧊', t: 'Shuru hi nahi ho raha', c: '34,211,238', steps: [
      'Phone/app side rakho. Book ya question set kholo.',
      'Task ko physical action me badlo: “chapter padhna” nahi — “Q1 ka diagram banana.”',
      '10-minute timer lagao. 10 min baad decide: continue ya short break.',
      'Start hone ke baad hi motivation aata hai — pehle nahi.'
    ]},
    { e: '🌊', t: 'Sab kuch behind lag raha hai', c: '139,92,246', steps: [
      'Ek page pe topics 3 groups me likho: **A** exam-relevant & weak, **B** known but needs revision, **C** low urgency / extra.',
      'Pehle A aur B ka realistic weekly plan banao. C ko hafte ke end tak “parked” rehne do.',
      'Har pending item ko urgent samajhne se planning paralysis badhta hai — urgent kam hota hai, important zyada.',
      'Ek hafte ke baad review: A me kitna kam hua?'
    ]},
    { e: '🔁', t: 'Wahi galti repeat ho rahi hai', c: '56,189,248', steps: [
      'Solution phir se padhne ki jagah apna process slow motion me likho: pehle kya dekha, kaunsi assumption li, kis step pe logic badla.',
      'Reason clear hone tak same type ke 5–8 questions ka chhota set practise karo.',
      'Retest 48–72 ghante me, bina solution ke.',
      'Wahi error 3 baar aaye to usko ek alag “priority leak” maano.'
    ]},
    { e: '🏁', t: 'Comparison ne tod diya', c: '236,72,153', steps: [
      'Aaj scoreboard / group / leaderboard band karo (kam se kam 24 ghante).',
      'Sirf apne 3 numbers dekho: focused blocks, questions reviewed, revision done.',
      'Ek question solve karo jo kisi ko dikhana nahi hai.',
      'Kal poochho: kisi ki hours ne mere marks me kya badla? Jawab aksar: kuch nahi.'
    ]},
    { e: '🚨', t: 'Exam ke kareeb ghabrahat', c: '239,68,68', steps: [
      'Naya material band. Ab sirf revision, error log, PYQ aur mixed practice.',
      'Neend aur routine exam ke time ke hisaab se set karo — 1–2 hafte pehle se.',
      'Exam-day ka bag, documents, route aur timing ek raat pehle ready.',
      'Ghabrahat aaye to 3 dheemi saans + “next question.” Ye normal hai, tumhe rokta nahi.',
      'Last 2 din koi naya topic nahi — jo aata hai wahi polish karo.'
    ]}
  ],
  audit: [
    'Planned output: ____________   Actual output: ____________',
    'Aaj focus pehli baar kahan toota? ____________',
    'Us waqt kya feel hua? (bored / confused / thaka / dar / kuch aur) ____________',
    'Aaj ki ek mistake jo ab samajh aayi: ____________',
    'Kal ka ek micro-fix: ____________'
  ]
};

/* ============================ LIFE TOOLKIT ============================ */
D.toolkit = [
  { e: '💸', t: 'Paise Ka Hisaab', c: '34,197,94', sub: 'Chhoti cheezein, bade farq',
    pts: [
      'Mahine ka kharcha ek jagah likho (UPI ya notebook). Jo track nahi hota, wo leak hota hai.',
      'Subscriptions, in-app purchases aur “sirf aaj ka offer” ka audit karo — kitne actually use hote hain?',
      'Test-series/course/gadget kharidne se pehle 48 ghante ka rule: 2 din baad bhi chahiye to lo.',
      'Jo scheme “guaranteed returns” ya “easy earning” bolti hai — bhaago. Aur koi bhi paper-leak ya “sure selection” wala offer: scam.'
    ]},
  { e: '🗣️', t: 'Baat Karne Ka Hunar', c: '56,189,248', sub: 'Madad maangna aur na bolna',
    pts: [
      'Madad maangne ka formula: situation (1 line) + kya chahiye + kab tak. “Mujhe Physics me atakna ho raha hai; kya aap 20 minute de sakte hain kal shaam ko?”',
      'Na bolna seekho: “Abhi study time hai, main 7 baje ke baad baat karta hoon.” Ek line, bina sorry-sorry.',
      'Conflict me: pehle sunna, phir bolna. “Tum” ki jagah “mujhe” se shuru karo.',
      'Mentor/teacher se doubt puchhne se mat daro — unka kaam hi wahi hai.'
    ]},
  { e: '📖', t: 'Padhne Layak (NEET ke bahar)', c: '168,85,247', sub: 'Dimaag ka gym',
    pts: [
      '**Deep Work** (Cal Newport): bina distraction ka focus ek skill hai, aur wo practise se banti hai.',
      '**Eat That Frog** (Brian Tracy): din ka sabse mushkil kaam pehle. NEET ke liye = Physics ka pehla block.',
      '**Make Your Bed** (William McRaven): chhoti jeet se din shuru karo; ek chhota kaam poora karna bhi momentum banata hai.',
      '**Thinking, Fast and Slow** (Daniel Kahneman): dimaag ke shortcuts aur biases — khaaskar “planning fallacy”: hum hamesha sochte hain kaam kam time lega.',
      'Rozana 15–20 min exam ke bahar ka padhna dimaag ko bhi variety deta hai — par time-box rakho.'
    ]},
  { e: '🧭', t: 'Faisle Kaise Lein', c: '245,158,11', sub: 'Jab dimaag dhundhla ho',
    pts: [
      'Bade faisle **raat ko ya ghusse/ghabrahat me nahi.** Ek raat ruko, phir socho.',
      'Reversible vs irreversible: kya faisla wapas liya ja sakta hai? Haan → jaldi lo. Nahi → dheere, kisi se baat karke.',
      'Planning fallacy ka antidote: jo time lagta lag raha hai uspe 30–50% buffer jodo.',
      'Pros/cons ke saath ek sawal: “5 saal baad ka main kaunsa faisla pasand karega?”'
    ]},
  { e: '🔐', t: 'Digital Safety', c: '239,68,68', sub: 'NEET-year ke scams aur jaal',
    pts: [
      'OTP, password, card ya UPI PIN **kisi ko nahi.** Na dost, na “support executive”, na “coaching admin.”',
      '“NEET paper leak” / “sure shot questions” / “seat guaranteed” wale Telegram/WhatsApp offers — scam hote hain.',
      'Alag-alag apps ke liye alag, mazboot passwords; 2-step verification on.',
      'Apni private photos/videos ya personal info online share karne se pehle sochna: ek baar jaayi to wapas nahi aati.'
    ]},
  { e: '💧', t: 'Body Ke Basics', c: '34,211,238', sub: 'Padhai ke ghante bachane wale chhote habits',
    pts: [
      'Paani rakho desk pe. Halka dehydration bhi focus giraata hai.',
      '20-20-20: har 20 minute me 20 second, 20 feet door dekho. Aankhein thakti nahi.',
      'Posture: screen aankh ke level pe, kamar sahaare se, har ghante khade ho jao.',
      'Roz thodi dhoop aur 20–30 min movement. Mood aur neend dono behtar hote hain.'
    ]},
  { e: '🌬️', t: 'Calm-Down Kit', c: '45,212,191', sub: 'Jab dimaag ghoomne lage',
    pts: [
      'Box breathing: 4 sec saans andar, 4 rok, 4 bahar, 4 rok — 4–5 round.',
      'Feeling ka naam likho: “main ghabra raha hoon kyunki…” Naam milne par feeling kam hoti hai.',
      '5-minute brain-dump: jo bhi dimaag me hai, kaagaz pe — filter nahi. Phir ek next action chuno.',
      'Short walk ya thoda paani pee lo. Dimaag ko state change chahiye, lecture nahi.'
    ]},
  { e: '🌅', t: 'NEET Ke Baad Bhi Life Hai', c: '236,72,153', sub: 'Tumhari poori pehchaan',
    pts: [
      'Do line likho: “Meri life me NEET ke bahar kya-kya important hai?” (freedom, rishte, health, naye experiences, hobbies…)',
      'Ek skill/hobby jo exam se alag ho — thoda sa roz. Ye identity ko wide rakhta hai.',
      'Apne “kyun” ko ek paragraph me likho. Mushkil din me wahi padhne ke liye hai, motivation video nahi.',
      'Result jo bhi aaye, tum wahi insaan rahoge jo mehnat karne ka tareeka seekha. Wo koi cheen nahi sakta.'
    ]}
];

/* ============================ SYSTEMS ============================ */
D.systems = [
  { id: 'daily', e: '📋', t: 'Daily Mission Template', c: '139,92,246',
    intro: 'Din ko chhota aur measurable rakho. 4 targets, bas.',
    list: [
      '**Learning target:** ek specific concept ya chapter segment.',
      '**Practice target:** ek question set — clear count ya endpoint ke saath.',
      '**Revision target:** ek purana topic, error log ya NCERT recall.',
      '**Feedback target:** aaj ya kal ki mistakes ka review.'
    ],
    rule: 'Likhna plan nahi — task ko clear banana plan hai.' },
  { id: 'dayshape', e: '🌤️', t: 'Flexible Day Structure', c: '245,158,11',
    intro: 'Timetable energy ko protect kare, poori kharch na kare. Apne chronotype ke hisaab se adjust karo.',
    table: { head: ['Block', 'Focus', 'Rule'], rows: [
      ['Morning', 'Highest-focus subject / Physics problem solving', 'Phone/app se pehle pehla study block.'],
      ['Midday', 'Class / Chemistry practice / assigned work', 'Class ke baad 5–10 min recall check.'],
      ['Afternoon', 'Biology NCERT + question practice', 'Active recall, sirf highlighting nahi.'],
      ['Evening', 'Mixed practice + error correction + light movement', 'Weakest error type ko priority.'],
      ['Night', 'Short revision + kal ka pehla task + wind-down', 'Naya complicated planning nahi. Neend protect karo.']
    ]},
    rule: 'Sustainable prep ka matlab har din perfect output nahi — agle din bhi padhne layak energy bachna.' },
  { id: 'weekly', e: '📊', t: 'Weekly Review (Evidence, Mood Nahi)', c: '34,211,238',
    intro: 'Har Sunday 20–30 minute. Mood se nahi, data se.',
    table: { head: ['Metric', 'Sawal'], rows: [
      ['Focused blocks', 'Kitne planned blocks sach me focused the?'],
      ['Questions reviewed', 'Kitne questions correct hokar samjhe gaye — sirf attempt nahi?'],
      ['Revision retrieval', 'Kaunse purane topics bina notes ke yaad aaye?'],
      ['Repeated errors', 'Kaunsa error type 2+ baar aaya?'],
      ['Mock learning', 'Latest test se meri study ka kaunsa exact action badla?'],
      ['Energy', 'Neend/rest itni thi ki agla din workable ho?']
    ]},
    list: [
      'Attempted zyada, par repeated errors bhi zyada → speed kam karo, review quality badhao.',
      'Revision baar-baar skip → hours badhane se pehle optional tasks kam karo.',
      'Physics avoid ho raha → usko din me pehle rakho, motivation ka wait nahi.',
      'Scores volatile → multi-test trend aur error categories dekho; ek result pe poora plan mat badlo.'
    ],
    rule: 'Sunday Rule: week review karo, agle hafte ki 2–3 biggest priorities chuno, aur planning band. Perfect Monday design karne me Sunday mat bitao.' },
  { id: 'reboot7', e: '⚡', t: '7-Day Quick Reboot', c: '244,63,94',
    intro: 'Jab sab bikhra lage. Experiment samjho, challenge nahi.',
    table: { head: ['Day', 'Kya karna hai'], rows: [
      ['Day 1', 'Observe: abhi sab kuch change nahi karna. Bas dekho focus kahan tootta hai.'],
      ['Day 2', 'Ek major distraction ko study block ke liye door karo.'],
      ['Day 3', 'Har vague task ko exact output me badlo (topic + number + time).'],
      ['Day 4', 'Stuck Protocol se ek tough question attempt karo.'],
      ['Day 5', 'Break se pehle return task likho — har break pe.'],
      ['Day 6', 'Apna minimum floor target complete karo.'],
      ['Day 7', 'Review karo aur agle hafte ke liye sirf ek improvement chuno.']
    ]},
    rule: 'Koi din chhoot jaaye to agle din continue karo — restart ko punishment mat banao.' },
  { id: 'reset30', e: '🗓️', t: '30-Day Reset Map', c: '34,197,94',
    intro: 'Ek mahine ka experiment — chhote steps, honest data.',
    table: { head: ['Week', 'Theme', 'Kaam'], rows: [
      ['Week 1', 'Observe', 'Focus leaks aur phone triggers note karo. Ek distraction door karo.'],
      ['Week 2', 'Clarity', 'Nightly list me topic, output aur time likho. Fallback bhi.'],
      ['Week 3', 'Practice', 'Ek fixed source pe kaam karo; mistakes classify karo; retest.'],
      ['Week 4', 'Review', 'Tests, accuracy aur routine dekhke agla realistic target set karo.']
    ]},
    rule: 'Consistency ka matlab kabhi na fisalna nahi — wapas aane ka tareeqa seekhna hai.' }
];

/* ============================ CLOSING ============================ */
D.closing = {
  title: 'Ab Kya Karna Hai? (Padh liya, ab kaam)',
  steps: [
    'Leak Test do (5 minute) — apni top 3 problems jaano.',
    'Sirf **ek** chapter chuno. Uske solution steps me se **ek** action 7 din test karo.',
    '7 din baad wapas aao: kya badla? Agar kuch nahi, to ek step aur chhota karo — chhodo nahi.'
  ],
  letter: 'Tumne jo bhi score dekha hai — high, low, beech wala — wo tumhari kahani ka ek chapter hai. Agle chapter ka author tum ho. Jab test kharab jaaye, to “main phir fail ho gaya” mat kehna. Pehle dekhna: kaunsa chapter? kaunsa error? revision kahan missing thi? Phir uska ek correction chuno. Jab consistency tooti, to 4th restart mat banana — resume karna. Jab curiosity aaye, use note karna aur sahi time pe wapas aana. Aur jab koi bahari scoreboard tumhe hilaye, to wapas apne 3 numbers dekhna. Tumhe perfect comeback story nahi chahiye. Tumhe ek repeatable next step chahiye — khaaskar un ordinary dino par.',
  final: 'Ek chapter. Ek set. Ek honest review. Phir repeat.'
};

})();
