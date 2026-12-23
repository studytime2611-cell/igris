/* IGRIS - NCERT Lab : Biology Class 11 · Chapter 10 - Cell Cycle and Cell Division
 * Data only. Engine: ncert.js. Figures: ncert-img-10.js (embedded base64, cropped from NCERT PDF for personal study).
 * Sources: NCERT Ch10 (Reprint 2026-27), RankUp "Cell Cycle and Cell Division NEET PYQ 2005-2026" (54 Qs), PW Dropper NEET Ch10 (practice sets).
 * [PW] = point taken from PW notes (not in NCERT text). [Extra] = my addition beyond NCERT/PW.
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-11-10',
    subject: 'Biology',
    cls: 'XI',
    no: 10,
    unit: 'Cell: Structure and Function',
    title: 'Cell Cycle and Cell Division',
    emoji: '🧬',
    c: '34,197,94',
    lead: 'Ek cell → do cells → millions: cell division. Do hisse: (1) Cell cycle + Mitosis (G1-S-G2-M, prophase → telophase, cytokinesis). (2) Meiosis (prophase I ke 5 substages = sabse zyada poochha jaata hai). 2C → 4C, n / 2n, "kaun sa stage kya karta hai" — pakka scoring chapter. Extra tab 🔗 Links & Wow me dusre chapters se connection + "ye to pata hi nahi tha" facts.',
    weight: 'RankUp ke 54 PYQs (2005–2026) me akele 2023 me 10 Qs (main + Manipur), 2024 me 6, 2021 me 5 aaye. PW ka predicted: 2–3 MCQs/saal (official NTA data nahi). Prophase-I substages + S-phase DNA/chromosome numbers sabse zyada tested.',

    steps: [
      {
        id: 's1', c: '34,197,94', emoji: '🌱', t: 'Step 1 · Big picture — ek cell se poora organism',
        body: [          "Har organism ki body cells se bani hoti hai. Sexually reproducing organisms mein life ki shuruaat ek **zygote** se hoti hai; zygote ek single cell hota hai. Ab sawal: isi ek cell se body mein millions of cells kaise banti hain?",
          "Ek cell **cell division** ke through do daughter cells banati hai. Ye daughter cells grow karti hain aur zaroorat ke hisaab se dobara divide hoti hain. Repeated growth + division se cell number badhta hai aur multicellular body develop hoti hai.",
          "Ye process **cell theory** ke idea ko support karta hai: naye cells pre-existing cells se bante hain. Isliye cell division sirf ek event nahi, living organisms ke growth aur continuity ka basic mechanism hai.",
          "Adult hone ke baad bhi division har jagah band nahi hota. Kuch tissues mein purani/damaged cells replace hoti hain; plants ke meristems life bhar naye cells banate rehte hain. Reproductive cells banane ke liye bhi meiosis hota hai.",
          "[PW] Growth aur reproduction ko akela universal defining feature nahi maan sakte: non-living objects surface par material jama karke grow kar sakte hain, aur kuch living organisms reproduce nahi karte (mule, sterile worker bee)."
        ],
        key: ['Zygote = single cell', 'Cell → 2 daughter cells', 'Cells arise from cells'],
        trick: 'Mitosis me 1 → 2 cells; meiosis me 1 → 4 haploid cells. Dono ka kaam alag: mitosis = growth/repair, meiosis = gametes.',
        alert: 'Growth aur reproduction ko "defining feature" mat samjho (NCERT Ch1 + PW intro): sand dune accretion se badhta hai, mule/sterile bee reproduce nahi karte.'
      },
      {
        id: 's2', c: '56,189,248', emoji: '🔄', t: 'Step 2 · Cell cycle kya hai + coordination',
        body: [          "**Cell cycle** = ek cell ke banne/formation se lekar uske next division aur do daughter cells banne tak hone wali ordered events ki series. Is dauraan cell apna **DNA/genome duplicate** karti hai, doosre cell components banati hai, aur phir genetic material ko daughter cells mein distribute karti hai.",
          "Ismein teen processes ko sahi timing ke saath coordinate hona zaroori hai: **cell growth**, **DNA replication**, aur **cell division**. Agar DNA copy hone se pehle division ho jaaye, ya copied chromosomes unequal distribute hon, toh daughter cells ko intact genome nahi milega.",
          "Cell ka cytoplasm aur size badhna cycle ke dauraan continuous process ho sakta hai, lekin **DNA synthesis sirf S phase** mein hoti hai. Isliye growth aur DNA replication ko same event mat samajhna.",
          "DNA duplicate hone ke baad chromosomes ko daughter nuclei tak pahunchane ke liye mitosis/meiosis ke organised stages hote hain. Ye random splitting nahi; in events par genetic control hota hai.",
          "[PW] DNA replication high accuracy se hoti hai. DNA polymerase proofreading aur repair systems kai errors ko detect/correct karte hain; phir bhi rare changes mutation ke roop mein reh sakte hain."
        ],
        key: ['Genome duplicate', 'DNA synthesis only in S', 'Growth continuous', 'Genetic control'],
        trick: 'Cell cycle = "Copy → Grow → Split". Copy (DNA) sirf S me; Grow hamesha; Split M me.',
        alert: 'NEET 2023, 2016-II, AIPMT 2014: DNA replication = **S phase**. Cytoplasmic growth S tak limited nahi — **continuous** hai.'
      },
      {
        id: 's3', c: '245,158,11', emoji: '⏱️', t: 'Step 3 · Duration + 2 basic phases (Interphase vs M phase)',
        fig: 'f1',
        body: [          "NCERT ka typical example **human cells in culture** hai: ek cell cycle lagbhag **24 hours** mein complete hota hai. Ye fixed universal timing nahi—organism, cell type aur conditions ke hisaab se duration change hoti hai. Yeast mein cycle lagbhag **90 minutes** ka ho sakta hai.",
          "Cell cycle ko do broad parts mein divide karte hain: **Interphase** aur **M phase**. Interphase, do successive M phases ke beech ka preparation period hai; M phase mein actual nuclear division aur aam taur par cytoplasmic division hota hai.",
          "24-hour human cell-cycle example mein M phase roughly **1 hour** rehta hai, jabki interphase **95% se zyada** time leti hai. Iska matlab cell ka zyada waqt preparation aur normal functioning mein jaata hai, visible division mein nahi.",
          "M phase ka nuclear part **karyokinesis** kehlata hai—duplicated chromosomes daughter nuclei mein separate hote hain. Iske baad **cytokinesis** cytoplasm ko divide karti hai, jisse do daughter cells banti hain.",
          "Interphase ko kabhi 'resting phase' kaha gaya, lekin ye inactive rest nahi. Ismein cell grow karti hai aur DNA replicate karti hai. Interphase ke teen parts hain: **G₁ → S → G₂**."
        ],
        key: ['24 h cycle', 'Yeast 90 min', 'M phase ≈ 1 h', 'Interphase > 95%'],
        trick: '24 : 1 — 24 ghante me sirf 1 ghanta division. Isliye interphase 95%+.',
        alert: 'Interphase naam se "resting" hai par sabse active preparation phase hai. NEET 2023: M phase = **equational division**.'
      },
      {
        id: 's4', c: '56,189,248', emoji: '🌿', t: 'Step 4 · G₁ phase (Gap 1)',
        body: [          "**G₁ (Gap 1)** mitosis ke baad start hota hai aur DNA replication shuru hone se pehle tak chalta hai. Yaani G₁, M phase aur S phase ke beech ka interval hai.",
          "Is phase mein cell metabolically active hoti hai: normal cellular reactions chalti hain, cytoplasm grow karta hai aur cell apne functions perform karti rehti hai. Important point: **G₁ mein DNA replicate nahi hota**; DNA amount generally 2C hi rehta hai.",
          "Cell aage S phase mein jaane ke liye material prepare karti hai. RNA, proteins, enzymes aur nucleotides jaise components ki availability important hoti hai; organelles ka duplication bhi largely interphase/G₁ preparation ka part hota hai. [PW] Histone proteins ki synthesis ko S phase ke saath bhi link kiya jaata hai.",
          "[PW] G₁ mein cell decide kar sakti hai ki conditions aur signals ke basis par division cycle continue karna hai ya nahi. Jo cells further divide nahi karti, woh G₁ se exit karke G₀ mein ja sakti hain.",
          "Embryonic cells mein G₁ comparatively short ho sakta hai, isliye rapid divisions possible hote hain. Is comparison ko universal rule nahi samajhna—cycle length cell type par depend karti hai."
        ],
        key: ['Mitosis → DNA replication ka gap', 'Metabolically active', 'No DNA replication', 'Organelle duplication'],
        trick: 'G₁ = "Grow" (G for Grow). S = "Synthesise DNA". G₂ = "Gear up for mitosis".',
        alert: 'NEET 2020: G₁ ka sahi statement = **metabolically active, grows, DNA replicate nahi karti** (DNA synthesis = S, nuclear division = M). NEET 2021/2023: G₁ = **interval between mitosis and initiation of DNA replication**.'
      },
      {
        id: 's5', c: '244,63,94', emoji: '🧪', t: 'Step 5 · S phase (Synthesis) — DNA doubles, chromosome nahi',
        body: [          "**S = Synthesis phase**. Isi phase mein DNA replication hoti hai. Agar G₁ mein DNA amount 2C tha, toh S phase ke end tak DNA amount **4C** ho jaata hai—genetic material ki copy ban chuki hoti hai.",
          "Phir bhi chromosome number double nahi hota. Chromosome number centromere ke basis par count hota hai. Replication ke baad har chromosome mein **do sister chromatids** hoti hain jo ek centromere region se judi rehti hain. Isliye diploid cell 2n hi rehti hai, bas DNA content 2C se 4C hota hai.",
          "Animal cells mein S phase ke dauraan nucleus ke andar DNA replication hoti hai; isi period mein cytoplasm ke **centriole** bhi duplicate hote hain. Ye later spindle organisation mein help karte hain.",
          "[PW] Histone proteins newly made DNA ko nucleosomes mein package karne ke liye chahiye. DNA polymerase replication mein kaam karta hai. Animal cells mein centrioles/asters aam taur par spindle apparatus se associated hote hain; higher plant cells mein centrioles absent hote hain aur spindle anastral hota hai.",
          "**Example:** fruit fly cell mein G₁ par 8 chromosomes hain. S phase ke baad bhi chromosomes **8** hi count honge, lekin chromatids **16** ho jaayengi. 'Chromosomes' aur 'chromatids' ko interchangeable mat samajhna."
        ],
        key: ['2C → 4C', 'Chromosome no. same (2n)', 'Centriole duplicates', 'Histone synthesis (PW)'],
        trick: 'Chromosome ginti = **centromere ginti**. DNA copies badhne se chromatids badhte hain, centromere nahi. "S = Same chromosomes, double DNA."',
        alert: 'NEET 2021 trap: "S ke baad chromosomes?" = **8 (same)**, 16 nahi (16 = chromatids). AIPMT 2014: S me **DNA doubles**. NEET 2021: centriole **S phase** me duplicate. AIPMT 2005: histone synthesis = **S phase**.'
      },
      {
        id: 's6', c: '139,92,246', emoji: '🔧', t: 'Step 6 · G₂ phase (Gap 2)',
        body: [          "**G₂ (Gap 2)** DNA replication ke baad aur M phase se pehle ka interval hai. S phase mein DNA copy ho chuka hota hai; ab cell mitosis ke liye final preparation karti hai.",
          "G₂ mein proteins synthesise hote hain, cytoplasmic growth continue rehti hai aur cell division ke liye zaroori machinery ready hoti hai. [PW] Tubulin, jo microtubules/spindle fibres ka major protein hai, mitotic spindle banane ke liye important hai.",
          "DNA content ab bhi **4C** rehta hai. G₂ mein dobara S-phase jaisi DNA replication nahi hoti. Jab tak nuclear division complete nahi hoti, replicated DNA cell mein present rehta hai.",
          "Isliye phase-wise yaad rakho: G₁ = growth, DNA replication nahi; S = DNA copy; G₂ = proteins + mitosis preparation."
        ],
        key: ['Proteins for mitosis', 'Tubulin (PW)', 'DNA = 4C', 'Growth continues'],
        trick: 'G₂ me DNA ready (4C), ab spindle ka saaman (tubulin) bana lo → phir M.',
        alert: 'NEET 2024 Re / 2023: G₂ = **proteins synthesised**. AIPMT 2014: DNA **4C** → **G₂ aur M** (G₁ + S nahi). AIPMT 2015: G₂ = **RNA + protein synthesis**.'
      },
      {
        id: 's7', c: '34,197,94', emoji: '😴', t: 'Step 7 · G₀ — quiescent stage',
        body: [          "Kuch differentiated cells regular cell cycle se bahar nikal jaati hain. Jab cell G₁ se exit karke **G₀ (quiescent stage)** mein enter karti hai, toh woh normal proliferating cycle continue nahi karti.",
          "G₀ ko 'inactive/dead' mat samajhna. NCERT ke according, G₀ cells **metabolically active** rehti hain aur apne specialised functions karti hain; bas normally divide/proliferate nahi karti. Organism ki requirement par kuch cells ko signal milne se cycle mein wapas laya ja sakta hai.",
          "Adult animals mein kuch cells, jaise heart muscle cells, normally division show nahi karti; kuch cells sirf need par divide karti hain—injury ya cell loss ke baad replacement ke liye. [PW] Mature neurons ko bhi commonly G₀ example ke roop mein yaad karte hain.",
          "Plants mein apical meristems aur lateral meristems (jaise vascular cambium) continuously dividing regions hain. Animals mein plant-type meristematic tissue nahi hota, lekin epidermis, gut lining aur blood-forming tissues mein cell replacement hota rehta hai. [Extra] Is renewal mein stem/progenitor cells ka role hota hai.",
          "G₀ ka core idea: **cell alive + metabolically active, lekin proliferation se bahar**."
        ],
        key: ['G₀ = exit from G₁', 'Metabolically active', 'Heart cells, neurons', 'No proliferation'],
        trick: 'G₀ = "Gone from cycle" but alive. Cells "pause" nahi karti — wo cycle se **exit** karti hain (NEET 2019 wording).',
        alert: 'NEET 2023 statement trap: "G₀ me cell metabolically **inactive**" = **galat**. NEET 2019: G₀ cells **exit** the cell cycle. NEET 2017: adult human **nerve cells = G₀**.'
      },
      {
        id: 's8', c: '236,72,153', emoji: '🔢', t: 'Step 8 · Kaun mitosis se divide karta hai? + onion root tip counting',
        body: [          "Mitosis sirf diploid cells tak restricted nahi hai. Animals mein mitosis commonly diploid somatic cells mein hoti hai, lekin **male honey bee (drone)** haploid hota hai aur uske cells bhi mitosis se divide karte hain.",
          "Plants mein mitosis haploid aur diploid dono generations mein hoti hai. Bryophytes ka dominant gametophyte haploid hota hai; pteridophytes ka prothallus bhi haploid gametophyte hai. Ye haploid cells mitosis se grow karte aur gametes banate hain.",
          "NCERT onion root-tip example mein chromosome number **2n = 16** diya gaya hai. G₁ mein 16 chromosomes. S phase ke baad bhi 16 chromosomes hi, kyunki har chromosome ab do sister chromatids rakhta hai. Mitosis complete hone par har daughter cell ko phir 16 chromosomes milte hain.",
          "Agar daughter cell ka DNA content M phase ke baad 2C hai, toh parent cell mein G₁ = 2C, S ke end par = 4C aur G₂ = 4C. Yaani S phase DNA quantity badhata hai, chromosome-set number nahi.",
          "[Extra] 16 chromosomes ka matlab G₁ mein 16 chromatids; S/G₂ ke baad 16 chromosomes × 2 chromatids = 32 chromatids. Counting ke sawal mein stage aur 'chromosome vs chromatid' wording pehle identify karo."
        ],
        key: ['Animals: diploid somatic', 'Male honey bee: haploid mitosis', 'Plants: haploid + diploid', 'Onion 2n = 16'],
        trick: 'Haploid + mitosis = "Bee ka drone ya plant ka gametophyte".',
        alert: 'NEET-type counting: chromosomes = centromeres. Onion: 16 → 16 → 16, par DNA 2C → 4C → 4C.'
      },
      {
        id: 's9', c: '244,63,94', emoji: '🧶', t: 'Step 9 · M phase + Prophase',
        fig: 'f2',
        body: [          "**M phase** cell cycle ka actual division period hai. Mitosis mein parent cell ke duplicated chromosomes do daughter nuclei mein is tarah distribute hote hain ki daughter cells ka chromosome number parent ke barabar rahe. Isi liye mitosis ko **equational division** kehte hain.",
          "Karyokinesis ko samajhne ke liye chaar stages use karte hain: **Prophase → Metaphase → Anaphase → Telophase**. Ye ek continuous progression hai; stages ko textbook mein alag dikhaya jaata hai, lekin cell ke andar transitions gradual hote hain.",
          "Prophase se pehle S phase mein DNA duplicate ho chuka hota hai. Prophase mein diffuse chromatin condense hokar compact, visible chromosomes banata hai. Har chromosome ab **do sister chromatids** ka bana hota hai jo centromere region par joined hote hain.",
          "Interphase mein duplicate hua centrosome ab opposite poles ki taraf move karta hai. Animal cell mein har centrosome se microtubule arrays/asters radiate karte hain; spindle fibres ke saath milkar **mitotic apparatus** organise hota hai.",
          "Prophase ke end tak chromosomal condensation prominent hoti hai. NCERT ke description ke mutabik Golgi complexes, ER, nucleolus aur nuclear envelope microscope mein visible nahi rehte; nuclear envelope ka complete breakdown metaphase transition ko mark karta hai."
        ],
        key: ['Chromatin condensation', '2 chromatids + centromere', 'Centrosomes → poles', 'No Golgi/ER/nucleolus/NE'],
        trick: 'Prophase = "Pack karo": DNA ko pack (condense), saaman (Golgi, ER, nucleolus, envelope) hata do, spindle lagao.',
        alert: 'AIPMT 2011: prophase ke end me Golgi + ER **still visible** = galat. NEET 2022: **homologous chromosomes ki pairing mitosis me kabhi nahi**. NEET 2016: **synapsis** mitosis ka feature nahi. [PW] Chromosomes ke 2 chromatids = **primary constriction (centromere)** par juden.'
      },
      {
        id: 's10', c: '245,158,11', emoji: '🎯', t: 'Step 10 · Metaphase',
        body: [          "Metaphase tab clearly start hoti hai jab **nuclear envelope completely disintegrate** ho chuka hota hai. Ab chromosomes cytoplasm mein present hote hain aur spindle apparatus unhe organise karta hai.",
          "Is stage par chromosome condensation maximum/complete hoti hai. Chromosomes distinct dikhte hain, isliye unki morphology aur structure study karne ke liye **metaphase best stage** maana jaata hai.",
          "Har metaphase chromosome mein do sister chromatids hoti hain, jo centromere par attached rehti hain. Centromere par disc-like **kinetochores** hote hain; spindle microtubules chromosomes ko in kinetochores par attach karte hain.",
          "Chromosomes cell ke centre/equator par align hote hain. Ek sister chromatid ka kinetochore ek pole se aur doosri sister chromatid ka kinetochore opposite pole se attached hota hai. Alignment ki imaginary plane ko **metaphase plate** kehte hain.",
          "[PW] Chromosomes ka equator tak aana congression/metakinesis naam se bhi refer kiya ja sakta hai. Mitosis mein individual chromosomes align hote hain; meiosis I mein homologous chromosome pairs (bivalents) align hote hain."
        ],
        key: ['Nuclear envelope gone', 'Kinetochore = attachment site', 'Metaphase plate', 'Best stage for morphology'],
        trick: 'Metaphase = "Middle": chromosomes Middle (equator) me, Maximum condensed, Morphology study.',
        alert: 'NEET 2022 (incorrect statement): spindle fibres **kinetochore** se jude hote hain, **centromere** se nahi. NEET 2016: spindle fibres → **kinetochore**. AIPMT 2011: chromosomes equator par = **metaphase**.'
      },
      {
        id: 's11', c: '139,92,246', emoji: '✂️', t: 'Step 11 · Anaphase',
        fig: 'f3',
        body: [          "Anaphase ke start par har chromosome ka **centromere split** hota hai. Isse sister chromatids ek-doosre se separate ho jaati hain. Separate hone ke baad har chromatid ko daughter chromosome kaha jaata hai.",
          "Spindle fibres ke through daughter chromosomes opposite poles ki taraf move karte hain. Typical diagrams mein centromere leading side par aur chromosome arms trailing side par dikhte hain. [PW] Chromosome movement spindle microtubules aur motor proteins ki activity se associated hota hai; ATP energy use hoti hai.",
          "Anaphase ka defining pair yaad rakho: **centromere division + sister chromatid separation**. Mitosis mein dono daughter sets opposite poles ki taraf jaate hain.",
          "Ek cell ke andar centromeres split hote hi chromosome count temporarily double nazar aata hai, kyunki ab dono separated chromatids alag chromosomes count hote hain. Cytokinesis ke baad har daughter cell ko original chromosome number milta hai."
        ],
        key: ['Centromere splits', 'Chromatids → opposite poles', 'Centromere leads', 'ATP needed (PW)'],
        trick: 'Anaphase = "Apart": sister chromatids Apart. Meiosis I me homologues apart, mitosis me sisters apart.',
        alert: 'NEET 2023 Manipur: centromere split = **anaphase (mitosis)** aur **anaphase II (meiosis)** — anaphase I me nahi. NEET 2021/2023: meiosis me centromere sirf **anaphase II** me divide.'
      },
      {
        id: 's12', c: '34,197,94', emoji: '🏁', t: 'Step 12 · Telophase + Cytokinesis',
        body: [          "**Telophase** karyokinesis ka final stage hai. Anaphase mein opposite poles par pahunche daughter chromosomes ab decondense hokar chromatin ki less compact state mein lautne lagte hain.",
          "Har pole par chromosomes ka ek complete set collect hota hai. Unke around nuclear envelope dobara form hota hai; nucleolus, Golgi complex aur ER bhi reappear/reorganise hote hain. Is tarah ek parent nucleus se **do daughter nuclei** bante hain.",
          "Nuclear division ke baad cytoplasm ka partition **cytokinesis** kehlata hai. Animal cell mein plasma membrane ka cleavage furrow outside se centre ki taraf deepen hota hai (centripetal); plant cell mein centre par cell plate form hoti hai aur sides ki taraf grow karti hai (centrifugal).",
          "Plant cell wall rigid hoti hai, isliye animal cell jaisa furrow nahi ban sakta. Golgi-derived vesicles centre mein fuse hokar cell plate banate hain; ye future separating wall/middle lamella ka base banti hai. [PW] Phragmoplast cell-plate formation ko guide karta hai.",
          "Agar karyokinesis ho jaaye lekin cytokinesis na ho, toh ek hi cytoplasm mein multiple nuclei reh sakte hain—isse **syncytium/coenocyte** type condition kehte hain. Example: coconut endosperm ka free-nuclear stage (NCERT-linked example)."
        ],
        key: ['Reverse of prophase', 'Animal: furrow', 'Plant: cell plate', 'Syncytium: coconut endosperm'],
        trick: 'Animal = "pinch" bahar se andar; Plant = "build" andar se bahar (cell plate).',
        alert: 'NEET 2023: nucleolus + Golgi + ER **telophase me reform** (statement B, D sahi). NCERT Ex. 8: furrow vs cell plate. Syncytium = karyokinesis **bina** cytokinesis.'
      },
      {
        id: 's13', c: '56,189,248', emoji: '💡', t: 'Step 13 · Significance of mitosis',
        body: [          "Mitosis ka sabse direct result chromosome number ko maintain karna hai. Ek diploid parent cell (2n) division ke baad do diploid daughter cells (2n each) banati hai; chromosome-set number same rehta hai.",
          "Multicellular organisms mein mitosis growth ke liye cell number badhata hai. Embryonic development mein repeated mitotic divisions se zygote multicellular embryo banta hai; plants mein meristematic divisions se roots/shoots grow karte hain.",
          "Mitosis damaged, old ya dead cells ko replace karne mein help karti hai—jaise skin/epidermis aur gut lining ke cells. Wound healing aur tissue repair mein bhi new cells chahiye hote hain.",
          "Asexual reproduction mein mitosis se genetically similar offspring/cell populations ban sakti hain. Isliye mitosis generally genetic continuity maintain karti hai; meiosis ke comparison mein variation generate karna iska main role nahi."
        ],
        key: ['Growth', 'Repair', 'Replacement', 'N/C ratio restore', 'Identical diploid cells'],
        trick: 'GRR = Growth, Repair, Replacement. Mitosis ka kaam = same copy banana.',
        alert: 'NEET-style: "Mitosis me daughter cells **genetically identical + diploid**" (PW Q58: dono statements sahi). Mitosis ka significance = growth (**meiosis nahi**).'
      },
      {
        id: 's14', c: '236,72,153', emoji: '🧩', t: 'Step 14 · Meiosis — intro aur key features',
        body: [          "**Meiosis** ek specialised cell division hai jo chromosome number ko half kar deti hai. Diploid cell (2n) se haploid daughter cells (n) banti hain. Animals mein ye gamete formation se aur plants mein spore formation se associated hoti hai.",
          "Meiosis mein DNA replication **sirf ek baar** hoti hai, lekin nuclear division **do baar**: Meiosis I aur Meiosis II. Isliye ek diploid parent cell se generally **four haploid cells** banti hain.",
          "Meiosis I ko **reductional division** kehte hain, kyunki homologous chromosomes separate hote hain aur chromosome-set number 2n se n ho jaata hai. Meiosis II **equational division** hai—sister chromatids separate hoti hain; chromosome-set number n hi rehta hai.",
          "Prophase I mein homologous chromosomes pairing (synapsis) karte hain aur crossing over ho sakta hai. Independent assortment aur crossing over se genetic variation banti hai—isi wajah se meiosis sexual reproduction aur evolution ke liye important hai.",
          "Meiosis II se pehle S phase nahi hoti. Meiosis I ke baad chromosomes already replicated chromatids ke form mein hote hain, isliye second division se pehle unka DNA dobara copy nahi hota."
        ],
        key: ['2 divisions, 1 replication', 'Homologous pairing', 'Recombination', '4 haploid cells'],
        trick: 'Meiosis = "2 divide, 1 copy": DNA ek baar copy, cell do baar divide → 4 cells, half chromosomes.',
        alert: 'NEET 2022: **meiosis II me S phase nahi** hota. NEET 2026 Re-exam: **Meiosis I mitosis jaisa nahi** — meiosis II mitosis jaisa hai.'
      },
      {
        id: 's15', c: '34,197,94', emoji: '🧵', t: 'Step 15 · Prophase I (1) — Leptotene aur Zygotene',
        body: [          "Prophase I meiosis ka longest aur most complex stage hai. Isse five substages mein describe karte hain: **Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis**. Inhe sequence mein yaad karna aur har stage ka unique event identify karna zaroori hai.",
          "**Leptotene:** chromosomes condense hona start karte hain aur thin thread-like structures ki tarah visible hone lagte hain. Har chromosome already replicated hota hai, lekin sister chromatids abhi clearly separate resolve nahi hoti.",
          "**Zygotene:** homologous chromosomes—ek maternal aur ek paternal—ek-doosre ke paas aakar precise pairing karte hain. Is pairing ko **synapsis** kehte hain; synaptonemal complex formation mein help karta hai. Paired homologues ko bivalent kaha jaata hai.",
          "Jab do homologous chromosomes pair hote hain, total four chromatids present hoti hain; is arrangement ko tetrad bhi kaha jaata hai. Synapsis ka key stage **zygotene** hai—ise pachytene ke crossing over event se confuse mat karna.",
          "Prophase I ke next substages mein bivalent ke andar recombination, chiasmata visibility aur terminalisation hoti hai; unka sequence next step mein dekho."
        ],
        key: ['Leptotene: chromosomes visible', 'Zygotene: synapsis', 'Synaptonemal complex forms', 'Bivalent / tetrad'],
        trick: 'Zygotene = "Zip": zipper ki tarah homologues pair. Leptotene = "Lepto = thin" threads.',
        alert: 'NEET 2024: leptotene = chromosomes **gradually visible** (statement true). NEET 2020/2016/AIPMT 2015, 2009: **synapsis = zygotene**. NEET 2013: **bivalent** = synapsed homologous pair.'
      },
      {
        id: 's16', c: '244,63,94', emoji: '🔀', t: 'Step 16 · Prophase I (2) — Pachytene, Diplotene, Diakinesis',
        body: [          "**Pachytene:** homologous chromosomes fully synapsed rehte hain; har bivalent mein four chromatids/tetrad hota hai. Non-sister chromatids ke beech DNA segments ka exchange **crossing over** kehlata hai. Recombination nodules aur enzymes is process se associated hote hain.",
          "Crossing over ke baad non-parental allele combinations ban sakte hain—isi ko genetic recombination kehte hain. NCERT ke according recombination process pachytene ke end tak complete ho jaati hai; visible chiasmata baad mein diplotene mein dikhte hain.",
          "**Diplotene:** synaptonemal complex dissolve hota hai aur homologous chromosomes ek-doosre se separate hona start karte hain. Lekin crossover points par woh attached rehte hain; ye X-shaped contact points **chiasmata** kehlate hain.",
          "**Diakinesis:** chromosomes aur zyada condense hote hain, chiasmata chromosome ends ki taraf move karte dikhte hain—isse **terminalisation** kehte hain. Nucleolus aur nuclear envelope disappear hote hain; spindle apparatus prepare hota hai.",
          "Fast distinction: zygotene = synapsis; pachytene = crossing over; diplotene = chiasmata visible + homologues separate hona start; diakinesis = terminalisation + final condensation."
        ],
        key: ['Pachytene: crossing over', 'Recombinase', 'Diplotene: SC dissolves + chiasmata', 'Diakinesis: terminalisation'],
        trick: 'Pachy = thick (crossing over), Diplo = double (X chiasmata), Dia-kinesis = "across/move": chiasmata slide to the ends.',
        alert: 'NEET 2024 Re: recombination complete = **end of pachytene** (diplotene trap). NEET 2023 Manipur/2020: SC dissolves in **diplotene**. NEET 2018: homologues separation **begins in diplotene**. NEET 2021: terminalisation = **diakinesis**. 2014/2012/2015: recombinase = **pachytene / prophase I**.'
      },
      {
        id: 's17', c: '56,189,248', emoji: '⚖️', t: 'Step 17 · Metaphase I → Anaphase I → Telophase I → Interkinesis',
        fig: 'f4',
        body: [          "Meiosis I ka central event homologous chromosome pairs ko separate karna hai. Isse chromosome-set number half ho jaata hai, lekin har chromosome abhi bhi two sister chromatids rakhta hai.",
          "**Metaphase I:** bivalents cell ke equator par align hote hain. Har homologous pair ka orientation independently/random hota hai; ye independent assortment ka cytological basis hai.",
          "**Anaphase I:** homologous chromosomes opposite poles ki taraf move karte hain. Is stage par centromere split nahi hota, isliye sister chromatids joined rehti hain. Ye mitotic anaphase se main difference hai.",
          "**Telophase I + cytokinesis:** chromosomes poles par pahunch kar do cells form kar sakte hain. Har daughter cell haploid (n) hoti hai, lekin chromosome duplicated hai—har chromosome mein two chromatids, isliye DNA content per cell 2C hota hai.",
          "Dono divisions ke beech **interkinesis** naam ka short interval aa sakta hai. Ismein DNA replication nahi hoti; cell seedha meiosis II ki preparation karti hai."
        ],
        key: ['Metaphase I: bivalents', 'Anaphase I: homologues apart', 'Dyad of cells', 'Interkinesis: no DNA replication'],
        trick: 'Anaphase I = "Pairs Apart" (homologues). Centromere intact → chromosome me 2 chromatids still.',
        alert: 'AIPMT 2012 Mains, NEET 2017: homologues alag + sister chromatids centromere par = **anaphase I**. NEET 2023 Manipur: centromere split anaphase I me **nahi**. [PW] chromosome number "half" anaphase I/telophase I me hota hai.'
      },
      {
        id: 's18', c: '245,158,11', emoji: '🔁', t: 'Step 18 · Meiosis II (mitosis jaisa)',
        fig: 'f5',
        body: [          "Meiosis II, meiosis I ke baad banti do haploid cells mein hoti hai. Iska overall pattern mitosis jaisa hai, kyunki ab homologous pairs nahi—**sister chromatids** separate hoti hain.",
          "**Prophase II:** chromosomes dobara condense hote hain aur spindle apparatus organise hota hai. Kuch cells mein nuclear envelope present ho sakta hai; agar present ho, toh breakdown hota hai.",
          "**Metaphase II:** chromosomes individually equator par align hote hain. Sister chromatids ke kinetochores opposite poles se spindle fibres attach karte hain.",
          "**Anaphase II:** centromeres split hote hain aur sister chromatids opposite poles ki taraf move karti hain. Ab har separated chromatid daughter chromosome kehlati hai.",
          "**Telophase II + cytokinesis:** nuclei reform hote hain aur cells divide hoti hain. Overall result: ek original diploid cell se **four haploid daughter cells**; each cell has n chromosomes and 1C DNA. Meiosis II se pehle S phase nahi hoti."
        ],
        key: ['Like mitosis', 'Centromere splits in AII', '4 haploid cells', 'No S phase before MII'],
        trick: 'Meiosis I = homologues alag (reduction). Meiosis II = sisters alag (equational, mitosis jaisa).',
        alert: 'NEET 2021/2023: centromere division = **anaphase II**. PW Learning Plus: **2 cells jinme sister chromatids equator par** = metaphase II.'
      },
      {
        id: 's19', c: '139,92,246', emoji: '🌈', t: 'Step 19 · Significance of meiosis + gametes ka size',
        body: [          "Meiosis chromosome number ko generation-to-generation stable rakhne mein help karti hai. Meiosis diploid chromosome number ko half karke haploid cells banati hai; fertilisation mein do haploid gametes fuse hokar diploid zygote restore kar dete hain.",
          "Meiosis genetic variation bhi generate karti hai. Prophase I ka crossing over non-sister chromatids ke segments exchange karta hai; metaphase I mein bivalents ka independent/random orientation maternal aur paternal chromosomes ke combinations badalta hai.",
          "Isi variation ki wajah se siblings genetically identical nahi hote (identical twins ko chhodkar) aur populations mein differences milte hain. Variation natural selection aur evolution ke liye raw material provide karti hai.",
          "NCERT example: spermatogenesis mein ek primary spermatocyte se four equal-sized spermatids bante hain. Oogenesis mein cytoplasm unequal distribute hota hai—ek large ovum aur small polar bodies. Plants mein microspore tetrad four spores ka example hai.",
          "Meiosis ka result sirf '4 cells' yaad karna nahi: **chromosome number half + genetic variation + sexual life cycle mein chromosome number conservation**—ye teen outcomes samjho."
        ],
        key: ['Chromosome number conserved', 'Variation', 'Evolution', 'Equal vs unequal gametes'],
        trick: 'Meiosis = "Minus half"; Fertilisation = "Fix it back". Dono saath na ho to number kabhi stable na rahe.',
        alert: 'NEET-style: "Genetic variation ke liye kaun?" = **meiosis (crossing over)**. Mitosis = identical copies, no variation.'
      },
      {
        id: 's20', c: '244,63,94', emoji: '📐', t: 'Step 20 · N aur C tracker (chromosomes vs DNA) — calculation Qs',
        body: [          "Counting questions ke liye do measures alag rakho: **n/2n = chromosome sets/number**, jabki **C = DNA quantity**. Is chapter mein diploid somatic cell ko G₁ par 2n, 2C maan kar tracking kar sakte ho.",
          "**S phase:** DNA double hota hai, isliye 2n, 2C → 2n, 4C. Chromosome number same, lekin har chromosome mein two chromatids. G₂, prophase aur metaphase mein bhi 2n, 4C rehta hai.",
          "**Mitosis anaphase:** centromeres split hone par ek cell ke andar daughter chromosomes count temporarily double ho sakte hain; cytokinesis ke baad each daughter cell 2n, 2C hoti hai.",
          "**Meiosis:** starting 2n, 2C → S ke baad 2n, 4C. Meiosis I ke baad each cell n, 2C (homologues separate, sister chromatids joined). Meiosis II ke baad each of four cells n, 1C (sister chromatids separate).",
          "Example: G₂ cell mein DNA 200 units hai. Meiosis I ke baad har cell mein 100 units; meiosis II ke baad har final cell mein 50 units. Total DNA ko cells ke beech distribute karna hai—har division mein per-cell amount change hota hai.",
          "Cell number doubling: ek cell se n successive mitotic divisions ke baad ideal condition mein 2ⁿ cells banti hain. 256 = 2⁸, isliye 8 divisions; 128 = 2⁷, isliye 7 divisions."
        ],
        key: ['2C → 4C → 2C → 1C', '2n → n', 'Bivalents = n', 'Cells = 2ⁿ'],
        trick: 'C copies ginta hai (DNA), n/2n centromere ginta hai. S me C double, anaphase I/II ke baad n half.',
        alert: 'AIPMT 2014: DNA **4C** → **G₂ + M**. NEET 2021: S ke baad chromosomes **same**. AIPMT 2015: somatic (after S) vs gamete = **2× chromosomes, 4× DNA**.'
      },
      {
        id: 's21', c: '236,72,153', emoji: '🛡️', t: 'Step 21 · [Extra] Regulation — checkpoints, cyclin-CDK, cancer',
        body: [          "[Extra — NCERT ke main text se aage] Cell cycle checkpoints quality-control points ki tarah kaam karte hain. Ye ensure karte hain ki cell next phase mein tabhi jaaye jab pichhle phase ke important tasks complete hon.",
          "**G₁/S checkpoint:** cell size, nutrients/growth signals aur DNA damage jaise conditions check hoti hain. **G₂/M checkpoint:** DNA replication complete hui ya nahi aur DNA damage toh nahi—ye check hota hai. **Spindle assembly checkpoint:** anaphase tab tak delay hoti hai jab tak chromosomes ke kinetochores spindle fibres se proper attach na hon.",
          "**Cyclins aur CDKs:** cyclin proteins ka level cell cycle mein badalta hai. Cyclin, cyclin-dependent kinase (CDK) ko activate karke target proteins phosphorylate karwati hai; isse cell next stage mein progress kar sakti hai. MPF commonly cyclin B–CDK1 complex ko refer karta hai.",
          "**p53** DNA damage par cell cycle arrest karne aur severe damage mein apoptosis trigger karne mein help karta hai. p53 pathway ya doosre checkpoint controls fail hon toh abnormal cells uncontrolled divide kar sakti hain—cancer development ka ek mechanism.",
          "**Colchicine** microtubule polymerisation ko disturb karta hai; spindle formation/function block hone se cells metaphase ke aas-paas arrest ho sakti hain. Ye chromosome study/karyotyping ke context mein use hota hai. Ye section extra hai—pehle NCERT ke core stages aur N/C tracking strong karo."
        ],
        key: ['G₁/S, G₂/M, spindle checkpoints', 'Cyclin–CDK', 'p53', 'Cancer = unregulated division'],
        trick: 'Checkpoint = "Traffic signal": pehle check karo, phir aage badho.',
        alert: 'Ye part NCERT ka nahi. Pehle upar ke 20 steps pakke karo; PW me sirf kabhi-kabhi (cancer, mitogen, colchicine) aata hai.'
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/fig10-1.jpg', t: 'Fig 10.1 · Cell cycle (diagrammatic view)', cap: 'G₁, S, G₂ (interphase) + M phase (prophase, metaphase, anaphase, telophase, cytokinesis); G₀ = exit from G₁.', c: '245,158,11' },
      { id: 'f2', src: 'ncert/fig10-2ab.jpg', t: 'Fig 10.2 a, b · Early/Late prophase, transition to metaphase, metaphase', cap: 'Prophase me chromatin condense; late prophase me nuclear envelope tutta; metaphase me chromosomes equator par, spindle fibres + asters.', c: '244,63,94' },
      { id: 'f3', src: 'ncert/fig10-2ce.jpg', t: 'Fig 10.2 c to e · Anaphase, telophase, interphase', cap: 'Anaphase: chromatids poles ki taraf. Telophase: 2 nuclei + cytokinesis. Interphase: 2 daughter cells.', c: '139,92,246' },
      { id: 'f4', src: 'ncert/fig10-3.jpg', t: 'Fig 10.3 · Stages of Meiosis I', cap: 'Prophase I (synapsis/crossing over) → Metaphase I (bivalents) → Anaphase I (homologues separate) → Telophase I (dyad of cells).', c: '56,189,248' },
      { id: 'f5', src: 'ncert/fig10-4.jpg', t: 'Fig 10.4 · Stages of Meiosis II', cap: 'Prophase II → Metaphase II → Anaphase II → Telophase II = 4 haploid cells (tetrad).', c: '245,158,11' }
    ],

    flows: [
      { id: 'w1', t: 'Cell cycle ek nazar me', c: '245,158,11', nodes: [
        ['G₁ phase', 'Growth + metabolism; DNA 2C; organelles duplicate; DNA replicate nahi'],
        ['S phase', 'DNA replication 2C → 4C; chromosomes 2n same; centriole duplicates (animals)'],
        ['G₂ phase', 'Proteins/tubulin for mitosis; growth continues; DNA 4C'],
        ['M phase (Karyokinesis → Cytokinesis)', 'Prophase → Metaphase → Anaphase → Telophase → 2 daughter cells (2C each)'],
        ['Daughter cells → G₁ again', 'Ya G₁ se exit → G₀ (quiescent)']
      ] },
      { id: 'w2', t: 'Mitosis — stage by stage', c: '244,63,94', nodes: [
        ['Prophase', 'Chromatin condenses; centrosomes → poles; asters + spindle; Golgi/ER/nucleolus/NE gayab (end)'],
        ['Metaphase', 'Nuclear envelope poori tarah gayab; kinetochore–spindle attachment; metaphase plate'],
        ['Anaphase', 'Centromere splits; chromatids → opposite poles (centromere leading)'],
        ['Telophase', 'Chromosomes decondense; nuclear envelope, nucleolus, Golgi, ER reform; 2 nuclei'],
        ['Cytokinesis', 'Animal: furrow; Plant: cell plate → 2 daughter cells']
      ] },
      { id: 'w3', t: 'Prophase I ke 5 substages', c: '34,197,94', nodes: [
        ['Leptotene', 'Chromosomes visible hone lagte; thin threads; bouquet stage'],
        ['Zygotene', 'Synapsis; synaptonemal complex; bivalent'],
        ['Pachytene', 'Tetrads; recombination nodules; crossing over (recombinase); recombination complete'],
        ['Diplotene', 'Synaptonemal complex dissolves; chiasmata (X) dikhte; homologues separate hone lagte'],
        ['Diakinesis', 'Terminalisation of chiasmata; fully condensed; spindle assemble; nucleolus + NE gayab → Metaphase I']
      ] },
      { id: 'w4', t: 'Meiosis I → Meiosis II (poora flow)', c: '56,189,248', nodes: [
        ['Interphase: S phase (sirf ek baar)', '2n, 2C → 2n, 4C'],
        ['Meiosis I: Prophase I → Metaphase I (bivalents) → Anaphase I (homologues apart) → Telophase I', 'Reductional division; dyad (n, 2C each)'],
        ['Interkinesis', 'Short; DNA replication nahi'],
        ['Meiosis II: Prophase II → Metaphase II → Anaphase II (centromere splits) → Telophase II', 'Equational, mitosis jaisa'],
        ['4 haploid cells (tetrad)', 'n, 1C each']
      ] },
      { id: 'w5', t: 'Cytokinesis — animal cell', c: '236,72,153', nodes: [
        ['Telophase ke baad', 'Nuclei ban chuke'],
        ['Plasma membrane me furrow appear', ''],
        ['Furrow gradually deepen (centripetal: bahar → andar)', ''],
        ['Centre me join', 'Cytoplasm 2 parts me → 2 daughter cells']
      ] },
      { id: 'w6', t: 'Cytokinesis — plant cell (cell plate)', c: '34,197,94', nodes: [
        ['Cell wall inextensible', 'Furrow possible nahi'],
        ['Cell plate banta hai (centre me)', 'Simple precursor = future middle lamella [PW: phragmoplast, Golgi/ER vesicles]'],
        ['Wall centre se bahar (centrifugal) badhti hai', 'Existing lateral walls se milti hai'],
        ['2 daughter cells', 'Mitochondria + plastids dono me distribute']
      ] },
      { id: 'w7', t: 'Spindle apparatus ki story', c: '139,92,246', nodes: [
        ['S phase', 'Centrosome/centriole duplicate (animals)'],
        ['G₂', 'Tubulin synthesis [PW]'],
        ['Prophase', 'Centrosomes → opposite poles; asters + spindle fibres = mitotic apparatus'],
        ['Metaphase', 'Spindle fibres kinetochores se attach; chromosomes equator par'],
        ['Anaphase', 'Kinetochore microtubules chromatids ko poles tak kheenchte hain'],
        ['Telophase', 'Spindle disappear']
      ] },
      { id: 'w8', t: 'Chromosome (n) aur DNA (C) tracker — mitosis', c: '245,158,11', nodes: [
        ['G₁: 2n, 2C', ''],
        ['S ke baad: 2n, 4C', 'Chromosomes same; chromatids 2×'],
        ['G₂ / Prophase / Metaphase: 2n, 4C', ''],
        ['Anaphase: chromatids → chromosomes', 'Total centromeres double (4n cell level); 4C'],
        ['Cytokinesis ke baad: har cell 2n, 2C', '']
      ] },
      { id: 'w9', t: 'Chromosome (n) aur DNA (C) tracker — meiosis', c: '244,63,94', nodes: [
        ['G₁: 2n, 2C', ''],
        ['S ke baad: 2n, 4C', ''],
        ['Prophase I → Metaphase I → Anaphase I: 2n, 4C', 'Homologues alag hote hain'],
        ['Telophase I ke baad: n, 2C (dyad)', 'Reduction yahin'],
        ['Meiosis II (prophase II → anaphase II): n, 2C', 'Sisters alag'],
        ['Telophase II ke baad: n, 1C (4 cells)', 'Gametes / spores']
      ] },
      { id: 'w10', t: 'Sexual life cycle (meiosis ⇄ fertilisation)', c: '56,189,248', nodes: [
        ['Diploid organism (2n)', 'Mitosis se growth'],
        ['Meiosis (gamete mother cells)', 'Haploid gametes (n)'],
        ['Fertilisation', 'Gametes fuse → zygote (2n)'],
        ['Zygote → mitosis → organism', 'Cycle repeat']
      ] }
    ]
  };

  window.__NC10 = CH;
})();

(function () {
  'use strict';
  var CH = window.__NC10;

  CH.tables = [
    { id: 't1', t: 'Cell cycle phases — ek nazar me', c: '245,158,11',
      head: ['Phase', 'Kya hota hai', 'DNA (diploid)', 'Chromosomes'],
      rows: [
        ['G₁', 'Growth, metabolically active, organelle duplication; DNA replicate nahi', '2C', '2n'],
        ['S', 'DNA replication; centriole duplicate (animals); histone synthesis [PW]', '2C → 4C', '2n (same)'],
        ['G₂', 'Proteins/tubulin synthesis for mitosis; growth continues', '4C', '2n'],
        ['M', 'Karyokinesis + cytokinesis (actual division)', '4C → 2C (per cell)', '2n each daughter'],
        ['G₀', 'Quiescent: exit from G₁; metabolically active, no division', '2C', '2n']
      ],
      note: 'Interphase = G₁ + S + G₂ (>95% of cycle). M phase ≈ 1 h of 24 h.' },
    { id: 't2', t: 'Cell cycle duration — kisme kitna time', c: '56,189,248',
      head: ['Cell', 'Duration of cell cycle'],
      rows: [
        ['Human cells in culture', '≈ 24 hours (M phase ≈ 1 hour)'],
        ['Yeast', '≈ 90 minutes'],
        ['E. coli [PW]', '≈ 20 minutes (ideal conditions)'],
        ['Interphase share', '> 95% of the cycle'],
        ['M phase share', '< 5% of the cycle']
      ] },
    { id: 't3', t: 'Mitosis ke stages (karyokinesis) — chart', c: '244,63,94',
      head: ['Stage', 'Key events', 'Nuclear envelope / organelles', 'Chromosome state'],
      rows: [
        ['Prophase', 'Chromatin condensation; centrosomes → poles; asters + spindle', 'Golgi, ER, nucleolus, NE gayab (by end)', 'Condensing; 2 chromatids each'],
        ['Metaphase', 'Spindle fibres → kinetochores; align at metaphase plate', 'NE completely gone', 'Maximum condensed; best for morphology/counting'],
        ['Anaphase', 'Centromere splits; chromatids → opposite poles', '—', 'Daughter chromosomes; centromere leads'],
        ['Telophase', 'Chromosomes decondense; 2 nuclei form', 'NE, nucleolus, Golgi, ER reform', 'Identity lost as discrete elements'],
        ['Cytokinesis', 'Cytoplasm divides (furrow / cell plate)', 'Mitochondria, plastids distribute', '2 daughter cells, 2n each']
      ] },
    { id: 't4', t: 'NCERT Ex. 6 — "Is stage ka naam batao"', c: '139,92,246',
      head: ['Event', 'Stage'],
      rows: [
        ['Chromosomes spindle equator par move karte hain', 'Metaphase (mitosis) [Metaphase I / II bhi]'],
        ['Centromere splits, chromatids separate', 'Anaphase (mitosis) / Anaphase II (meiosis)'],
        ['Homologous chromosomes ki pairing', 'Zygotene (prophase I)'],
        ['Homologous chromosomes me crossing over', 'Pachytene (prophase I)']
      ] },
    { id: 't5', t: 'Prophase I ke 5 substages — cheat-sheet', c: '34,197,94',
      head: ['Substage', 'Chromosome behaviour', 'Keyword', 'Duration'],
      rows: [
        ['Leptotene', 'Chromosomes gradually visible; compaction continues', 'Thin threads; bouquet [PW]', 'Short'],
        ['Zygotene', 'Pairing of homologues = synapsis; synaptonemal complex', 'Bivalent / tetrad', 'Short'],
        ['Pachytene', '4 chromatids distinct (tetrad); recombination nodules; crossing over', 'Recombinase; recombination complete', 'Long'],
        ['Diplotene', 'SC dissolves; homologues separate except at chiasmata', 'Chiasmata (X-shaped)', 'Months–years in some oocytes'],
        ['Diakinesis', 'Terminalisation of chiasmata; fully condensed; spindle; NE + nucleolus gayab', 'Transition to metaphase I', 'Short']
      ],
      note: 'Order: Lazy Zebras Paint Dull Dots = Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis.' },
    { id: 't6', t: 'Meiosis I vs Meiosis II', c: '56,189,248',
      head: ['Point', 'Meiosis I', 'Meiosis II'],
      rows: [
        ['Type', 'Reductional (2n → n)', 'Equational (mitosis jaisa)'],
        ['Prophase', 'Long, complex, 5 substages', 'Simple, no substages'],
        ['Homologous pairing + crossing over', 'Yes', 'No'],
        ['Metaphase plate', 'Bivalents (double plate)', 'Single chromosomes with 2 chromatids'],
        ['Anaphase', 'Homologues separate; centromere intact', 'Centromere splits; sister chromatids separate'],
        ['Product', '2 haploid cells (dyad), each chromosome 2 chromatids', '4 haploid cells (tetrad), each chromosome 1 chromatid'],
        ['DNA replication before', 'Yes (S phase)', 'No']
      ] },
    { id: 't7', t: 'Mitosis vs Meiosis — NCERT Ex. 11', c: '236,72,153',
      head: ['Feature', 'Mitosis', 'Meiosis'],
      rows: [
        ['Occurs in', 'Somatic cells (usually diploid)', 'Gamete / spore mother cells (diploid)'],
        ['Divisions', '1 (one nuclear division)', '2 (meiosis I and II)'],
        ['DNA replication', 'Once per division', 'Once for two divisions'],
        ['Pairing of homologues / crossing over', 'No', 'Yes (prophase I)'],
        ['Daughter cells', '2', '4'],
        ['Chromosome number', 'Same as parent (2n → 2n)', 'Halved (2n → n)'],
        ['Genetic make-up', 'Identical to parent', 'Different (recombination)'],
        ['Role', 'Growth, repair, replacement', 'Gametes/spores; variation'],
        ['Called', 'Equational division', 'Reductional (I) + equational (II)']
      ] },
    { id: 't8', t: 'Anaphase of mitosis vs Anaphase I vs Anaphase II — Ex. 10', c: '245,158,11',
      head: ['Point', 'Mitosis anaphase', 'Anaphase I', 'Anaphase II'],
      rows: [
        ['What separates', 'Sister chromatids', 'Homologous chromosomes', 'Sister chromatids'],
        ['Centromere', 'Splits', 'Does NOT split', 'Splits'],
        ['Each chromosome moving', '1 chromatid', '2 chromatids', '1 chromatid'],
        ['Ploidy of daughter cells', '2n', 'n (reduction)', 'n'],
        ['Cell type', 'Diploid cell', 'Diploid cell (2n)', 'Haploid cell (n)']
      ],
      note: 'Anaphase mitosis ≈ Anaphase II (sisters). Anaphase I = homologues.' },
    { id: 't9', t: 'Cytokinesis: animal vs plant — Ex. 8', c: '34,197,94',
      head: ['Point', 'Animal cell', 'Plant cell'],
      rows: [
        ['Mechanism', 'Furrow in plasma membrane', 'Cell plate formation'],
        ['Direction', 'Periphery → centre (centripetal)', 'Centre → periphery (centrifugal)'],
        ['Why', 'No rigid wall', 'Rigid, inextensible cell wall'],
        ['Precursor', '—', 'Cell plate = middle lamella [PW: phragmoplast]'],
        ['Centrioles / asters', 'Present (astral)', 'Absent (anastral)']
      ] },
    { id: 't10', t: 'N aur C tracker — Ex. 16 (diploid cell)', c: '244,63,94',
      head: ['Stage', 'Chromosomes per cell', 'DNA content', 'Chromatids'],
      rows: [
        ['G₁', '2n', '2C', 'Each chromosome 1 chromatid'],
        ['S → G₂', '2n', '2C → 4C', 'Each chromosome 2 chromatids'],
        ['Mitotic prophase / metaphase', '2n', '4C', '2 per chromosome'],
        ['Mitotic anaphase', '2n → 4n (temporary count)', '4C', 'Chromatids = chromosomes'],
        ['After mitosis (each cell)', '2n', '2C', '1 per chromosome'],
        ['Meiosis: prophase I – anaphase I', '2n', '4C', '2 per chromosome'],
        ['After meiosis I (dyad cell)', 'n', '2C', '2 per chromosome'],
        ['Meiosis II: prophase/metaphase', 'n', '2C', '2 per chromosome'],
        ['After meiosis II (each of 4)', 'n', '1C', '1 per chromosome']
      ],
      note: 'NEET me "chromosomes" ka matlab centromeres hota hai; S phase me ye badhte nahi. Anaphase ka 4n sirf temporary hai.' },
    { id: 't11', t: 'Kaun si cells divide karti hain?', c: '56,189,248',
      head: ['Cell type', 'Division', 'Note'],
      rows: [
        ['Heart (cardiac) cells, neurons', 'Do not divide', 'G₀ stage'],
        ['Skin epidermis (upper layer), gut lining, blood cells', 'Divide continuously (replacement)', 'Mitosis; NCERT significance'],
        ['Cells after injury / death of neighbours', 'Divide occasionally', 'G₀ → cycle on signal'],
        ['Plant meristems (apical + lateral cambium)', 'Divide lifelong', 'Continuous growth'],
        ['Zygote', 'Divides repeatedly', 'Start of organism'],
        ['Mature RBC [Extra]', 'Cannot divide', 'No nucleus']
      ] },
    { id: 't12', t: 'Haploid cells me mitosis — kahan?', c: '139,92,246',
      head: ['Organism', 'Haploid cells jo mitosis karte', 'Note'],
      rows: [
        ['Male honey bee (drone)', 'Poora body haploid', 'NCERT example'],
        ['Bryophytes (Marchantia, moss)', 'Gametophyte (dominant)', 'Spore → gametophyte by mitosis'],
        ['Pteridophytes (fern)', 'Prothallus (gametophyte)', 'Gametes mitosis se'],
        ['Chlamydomonas [Extra]', 'Vegetative haploid cells', 'Meiosis in zygote (zygotic meiosis, PW Q83)'],
        ['Higher plants: some haploid cells do not divide', 'e.g., mature gametes', 'NCERT Ex. 13(ii) — teacher se discuss']
      ] },
    { id: 't13', t: 'Meiosis kahan hota hai? (3 life-cycle patterns) [Extra]', c: '245,158,11',
      head: ['Pattern', 'Meiosis kab', 'Examples'],
      rows: [
        ['Zygotic meiosis', 'Zygote me (turant)', 'Chlamydomonas, Spirogyra, many fungi'],
        ['Gametic meiosis', 'Gamete formation me', 'Animals (incl. humans), brown algae like Fucus'],
        ['Sporic meiosis', 'Spore formation me (spore mother cell)', 'Bryophytes, pteridophytes, gymnosperms, angiosperms']
      ],
      note: 'PW Q83: zygotic meiosis = Chlamydomonas. NEET 2013: meiosis = meiocyte.' },
    { id: 't14', t: 'Spindle, kinetochore, centrosome — structures ka glossary', c: '244,63,94',
      head: ['Term', 'Meaning'],
      rows: [
        ['Centromere', 'Primary constriction; sister chromatids ko joda rakhta hai'],
        ['Kinetochore', 'Centromere ki surface par disc-shaped protein structure; spindle fibre attachment site'],
        ['Chromatid', 'Replicated chromosome ka ek copy; sister chromatids = same chromosome ke'],
        ['Centrosome / Centriole', 'S phase me duplicate; poles par asters banata'],
        ['Aster', 'Centrosome se nikalte microtubules (star-shaped)'],
        ['Mitotic apparatus', '2 asters + spindle fibres'],
        ['Metaphase plate', 'Equator ka plane jahan chromosomes align'],
        ['Synapsis', 'Zygotene me homologues ka pairing'],
        ['Bivalent / Tetrad', 'Synapsed homologous pair; 4 chromatids'],
        ['Chiasma', 'X-shaped crossover site (diplotene)'],
        ['Dyad', '2 cells after meiosis I'],
        ['Tetrad of cells', '4 haploid cells after meiosis II']
      ] },
    { id: 't15', t: 'Worked examples — chromosome / DNA counting', c: '34,197,94',
      head: ['Question', 'Answer', 'Why'],
      rows: [
        ['Onion root tip 2n = 16: G₁ / after S / after M', '16 / 16 / 16', 'Chromosomes S me nahi badhte'],
        ['Same cell DNA: G₁ / after S / G₂ (M ke baad 2C)', '2C / 4C / 4C', 'S me double'],
        ['Fruit fly 2n = 8: after S', '8 chromosomes (16 chromatids)', 'NEET 2021'],
        ['Cell with 14 chromosomes at interphase: G₁ / after S / after M', '14 / 14 / 14', 'PW LP Q2'],
        ['Human bone marrow cell in prophase, 46 chromosomes: chromatids?', '92', 'Each chromosome 2 chromatids'],
        ['8 bivalents at metaphase I: 2n = ?', '16; after meiosis I = 8; after meiosis II = 8', 'bivalents = n'],
        ['DNA = 200 units in G₂ → 1 of 4 cells after meiosis II', '50 units', '200 ÷ 4'],
        ['Crayfish 2n = 200 (prophase, 2 chromatids each): telophase II cell', '100 chromosomes, 1 chromatid each', 'n = 100; chromatids separated'],
        ['Cells after n mitotic divisions from 1 cell', '2ⁿ (256 = 8 divisions; 128 = 7)', 'Doubling each time'],
        ['2n = 100: chromosome groups (bivalents) at metaphase I', '50', 'n bivalents']
      ] },
    { id: 't16', t: 'Gametes ka size: equal vs unequal — Ex. 9', c: '236,72,153',
      head: ['Process', 'Products of meiosis', 'Size'],
      rows: [
        ['Spermatogenesis (animals)', '4 spermatids → 4 sperms', 'Equal'],
        ['Pollen / microspore tetrad (plants)', '4 microspores', 'Equal'],
        ['Oogenesis (animals)', '1 large ovum + 3 polar bodies', 'Unequal'],
        ['Megaspore tetrad (plants) [Extra]', '4 megaspores, 3 degenerate, 1 functional', 'Unequal fate']
      ] },
    { id: 't17', t: 'Cell cycle checkpoints [Extra]', c: '139,92,246',
      head: ['Checkpoint', 'Kya check karta hai', 'Fail hone par'],
      rows: [
        ['G₁/S (restriction point)', 'Cell size, nutrients, growth signals, DNA damage', 'Cell G₁ me ruki rehti / G₀'],
        ['G₂/M', 'DNA replication complete? damage-free?', 'Mitosis delay'],
        ['Spindle assembly (metaphase → anaphase)', 'Saare kinetochores spindle se attach?', 'Anaphase delay (aneuploidy risk)']
      ],
      note: 'Cyclin–CDK = engine; p53 = guardian; MPF = cyclin B–CDK1. Ye NCERT ke bahar ka hai.' }
  ];

  CH.traps = [
    { t: 'Interphase = resting', trap: 'Interphase me cell kuch nahi karti (resting)', right: 'Interphase **growth + DNA replication** ka period hai; **>95%** of cell cycle. "Resting" sirf division ke hisaab se.', c: '245,158,11' },
    { t: 'S phase me chromosome double', trap: 'S ke baad chromosome number double (16)', right: 'S me **DNA double (2C→4C)**, chromosome number **same** (2n). 16 = chromatids (NEET 2021).', c: '244,63,94' },
    { t: 'DNA kab 4C', trap: '4C sirf G₂ me', right: '**G₂ aur M** dono me 4C (AIPMT 2014). S me 2C→4C ban rahi hoti hai.', c: '56,189,248' },
    { t: 'Centriole kab duplicate', trap: 'G₂ ya prophase me centriole duplicate', right: 'Centriole **S phase** me duplicate (NEET 2021). Prophase me wo poles ki taraf **move** karta hai.', c: '139,92,246' },
    { t: 'Histone synthesis', trap: 'Histone prophase ya G₂ me', right: 'Histone **S phase** me DNA ke saath (AIPMT 2005).', c: '34,197,94' },
    { t: 'G₀ ka matlab', trap: 'G₀ = metabolically inactive / death', right: 'G₀ me cell **metabolically active**, bas **proliferate nahi** karti (NEET 2023). **Exit** from cell cycle (NEET 2019).', c: '236,72,153' },
    { t: 'G₁ vs G₂ ka confusion', trap: 'G₁ me proteins for mitosis', right: '**G₁ = interval between mitosis and DNA replication**; **G₂ = proteins for mitosis**. Replication sirf S me.', c: '245,158,11' },
    { t: 'Cell cycle ka sequence', trap: 'G₁ → G₂ → S → M', right: '**G₁ → S → G₂ → M**. (NEET 2019, 2024, 2026 Re.)', c: '244,63,94' },
    { t: 'Karyokinesis vs cytokinesis', trap: 'Karyokinesis = cell division', right: '**Karyokinesis = nucleus division**; **cytokinesis = cytoplasm division**. NCERT Ex. 2.', c: '56,189,248' },
    { t: 'Spindle fibre kahan attach', trap: 'Spindle fibres centromere se attach', right: 'Spindle fibres **kinetochore** se attach (kinetochore centromere par hota hai). NEET 2022 incorrect statement.', c: '139,92,246' },
    { t: 'Pairing in mitosis', trap: 'Homologous chromosomes mitosis me pair karte hain', right: '**Pairing/synapsis sirf meiosis I (zygotene)** me. Mitosis me kabhi nahi (NEET 2022, 2016).', c: '34,197,94' },
    { t: 'Metaphase: kya kya?', trap: 'Metaphase me chromatids separate', right: 'Metaphase = **alignment** at equator; **separation anaphase me**. AIPMT 2011.', c: '236,72,153' },
    { t: 'Prophase end me kya nahi dikhta', trap: 'Golgi aur ER prophase ke end me bhi dikhte hain', right: 'Prophase ke end me **Golgi, ER, nucleolus, nuclear envelope nahi dikhte**; telophase me reform.', c: '245,158,11' },
    { t: 'Nuclear envelope kab tutta', trap: 'NE prophase start me tutta', right: 'Condensation prophase me shuru; **NE ka complete disintegration metaphase ke start** par (NCERT).', c: '244,63,94' },
    { t: 'Chromosome counting kab', trap: 'Prophase / anaphase me best', right: '**Metaphase** — condensation complete, morphology best (onion root tip counting).', c: '56,189,248' },
    { t: 'Anaphase me kya split', trap: 'Anaphase I me centromere split', right: 'Centromere split: **mitosis anaphase + anaphase II**. **Anaphase I me nahi** (NEET 2023, 2021).', c: '139,92,246' },
    { t: 'Telophase ke events', trap: 'Telophase me chromosomes condense', right: 'Telophase me chromosomes **decondense**; NE, nucleolus, Golgi, ER **reform**.', c: '34,197,94' },
    { t: 'Plant vs animal cytokinesis', trap: 'Plant me bhi furrow', right: 'Animal = furrow (centripetal); plant = **cell plate (centrifugal)**. Cell plate = middle lamella.', c: '236,72,153' },
    { t: 'Syncytium', trap: 'Syncytium = cytokinesis bina karyokinesis', right: 'Syncytium = **karyokinesis bina cytokinesis** → multinucleate (coconut liquid endosperm).', c: '245,158,11' },
    { t: 'Mitosis in haploid cells', trap: 'Mitosis sirf diploid me', right: 'Animals me mostly diploid; **male honey bee** + plants (haploid gametophyte) me haploid mitosis.', c: '244,63,94' },
    { t: 'Meiosis ke DNA replication', trap: 'Meiosis II se pehle bhi S phase', right: 'DNA replication **sirf ek baar** (meiosis I se pehle). Interkinesis me **nahi** (NEET 2022).', c: '56,189,248' },
    { t: 'Meiosis I vs II ki tulna', trap: 'Meiosis I mitosis jaisa', right: '**Meiosis II mitosis jaisa** (equational); meiosis I reductional (NEET 2026 Re).', c: '139,92,246' },
    { t: 'Leptotene vs zygotene', trap: 'Synapsis leptotene me', right: 'Leptotene = chromosomes visible; **synapsis = zygotene** (NEET 2020, 2016, 2015).', c: '34,197,94' },
    { t: 'Crossing over kab', trap: 'Crossing over zygotene / diplotene me', right: 'Crossing over **pachytene** (recombination nodules, recombinase). Recombination **pachytene ke end** tak complete (NEET 2024 Re).', c: '236,72,153' },
    { t: 'Chiasmata kab dikhte', trap: 'Chiasmata pachytene me', right: 'Chiasmata **diplotene** me visible; **terminalisation diakinesis** me.', c: '245,158,11' },
    { t: 'Synaptonemal complex', trap: 'SC pachytene me dissolve', right: 'SC forms in **zygotene**, present through **pachytene**, dissolves in **diplotene** (NEET 2023 Manipur, 2020).', c: '244,63,94' },
    { t: 'Bivalent vs tetrad', trap: 'Bivalent = 4 chromosomes', right: 'Bivalent = **2 homologous chromosomes** (4 chromatids). "Tetrad" naam 4 chromatids ki wajah se.', c: '56,189,248' },
    { t: 'Kaun sa sister, kaun non-sister', trap: 'Crossing over sister chromatids ke beech', right: 'Crossing over **non-sister chromatids of homologous chromosomes** (NEET 2023 stmt E galat).', c: '139,92,246' },
    { t: 'Anaphase I vs II', trap: 'Anaphase I me sister chromatids separate', right: '**Anaphase I: homologues separate**, sisters centromere par juden. **Anaphase II: sisters separate.**', c: '34,197,94' },
    { t: 'Chromosome number kab half', trap: 'Meiosis ke end me hi half', right: 'Half hota hai meiosis I ke baad (homologues alag hone se); meiosis II me **n → n**.', c: '236,72,153' },
    { t: 'Meiosis me kitni cells', trap: '2 cells at the end of meiosis', right: 'Meiosis ke end me **4 haploid cells** (tetrad). Meiosis I ke baad 2 (dyad).', c: '245,158,11' },
    { t: 'Genetic identity', trap: 'Meiosis ki cells identical', right: 'Mitosis = identical. **Meiosis = genetically different** (recombination) — NCERT: variability.', c: '244,63,94' },
    { t: 'Prophase I ka longest stage', trap: 'Diplotene hamesha longest', right: 'Normal cells me **pachytene longest**; **diplotene** sirf kuch vertebrate oocytes me months/years [PW].', c: '56,189,248' },
    { t: 'Diakinesis', trap: 'Diakinesis = crossing over', right: 'Diakinesis = **terminalisation**, NE + nucleolus gayab, spindle assemble; metaphase me transition.', c: '139,92,246' },
    { t: 'Interkinesis', trap: 'Interkinesis me DNA replicate', right: 'Interkinesis me **DNA replication nahi**; short-lived stage.', c: '34,197,94' },
    { t: 'Centromere ka kaam', trap: 'Centromere crossing over / cytoplasmic cleavage ke liye', right: 'Centromere (kinetochore) = **chromosome movement towards poles** (AIPMT 2005).', c: '236,72,153' },
    { t: 'Mitosis ka significance', trap: 'Mitosis variation badhata', right: 'Mitosis = growth, repair, replacement; variation = **meiosis**.', c: '245,158,11' },
    { t: 'Fertilisation + meiosis', trap: 'Mitosis + meiosis restore chromosome number', right: '**Meiosis halves, fertilisation restores** (PW LP Q36).', c: '244,63,94' }
  ];
})();

(function () {
  'use strict';
  var CH = window.__NC10;
  function P(id, y, q, o, a, why, tag) { return { id: id, y: y, q: q, o: o, a: a, why: why, tag: tag }; }
  var S1 = ['Statement I is incorrect, but Statement II is true', 'Both Statement I and Statement II are true', 'Both Statement I and Statement II are false', 'Statement I is correct, but Statement II is false'];
  var S2 = ['Both Statement I and Statement II are incorrect', 'Statement I is correct but Statement II is incorrect', 'Statement I is incorrect but Statement II is correct', 'Both Statement I and Statement II are correct'];

  CH.pyq = {
    source: 'Source: RankUp "Cell Cycle and Cell Division — NEET Biology PYQ (2005–2026)" (54 Qs, year-tagged, answers checked by RankUp) + PW Dropper NEET "Past 10 Years" (8 extra Qs jo RankUp me nahi the). Questions paper ke jaise English me; explanations Hinglish me. 2026 ke Qs tumhare RankUp PDF ke hisaab se hain — meri taraf se alag verify nahi.',
    markedTitle: '📌 NCERT ki wo lines jahan se NEET PYQs bane (year-tagged)',
    markedNote: 'Ye lines RankUp + PW ke year-tagged PYQs se nikali hain (tumhari annotated PDF se nahi). Inhe sabse pehle pakka karo — NEET inhi lines ko ghuma-fira ke puchta hai.',
    marked: [
      { y: 'NEET 2023, 2016-II, AIPMT 2014', line: 'DNA synthesis / replication sirf **S phase** me hota hai; DNA amount **2C → 4C**.', where: 'Cell cycle · p.121' },
      { y: 'NEET 2021', line: 'S phase me chromosome number **same** (2n); **centriole S phase** me duplicate hota hai.', where: 'Cell cycle · p.121' },
      { y: 'NEET 2020, 2021, 2023, 2024 Re', line: '**G₁** = mitosis aur DNA replication ke beech ka interval; metabolically active, grow karti hai, DNA replicate nahi; **G₂** me proteins mitosis ke liye.', where: 'Phases · p.121' },
      { y: 'NEET 2023, 2023 Manipur, 2024 Re, 2019, 2017', line: '**G₀ (quiescent)**: cells G₁ se exit karte hain; metabolically active par divide nahi; e.g., heart/nerve cells.', where: 'G₀ · p.122' },
      { y: 'AIPMT 2011, NEET 2022', line: 'Prophase end me **Golgi, ER, nucleolus, nuclear envelope nahi dikhte**; **spindle fibres kinetochore** se attach.', where: 'Prophase/Metaphase · p.123' },
      { y: 'NEET 2022, 2016', line: 'Pairing/synapsis mitosis me nahi hoti; kinetochore = disc-shaped spindle attachment site.', where: 'Metaphase · p.123' },
      { y: 'NEET 2023, 2023 Manipur', line: 'Anaphase me **centromere split**, chromatids separate; telophase me **nucleolus, Golgi, ER reform**.', where: 'Anaphase/Telophase · p.123-124' },
      { y: 'NEET 2024, 2024 Re', line: '**Leptotene**: chromosomes gradually visible; **diplotene** start = synaptonemal complex dissolution; **recombination pachytene ke end** tak complete.', where: 'Prophase I · p.126' },
      { y: 'NEET 2023, 2022, 2014, 2012', line: '**Recombination nodules** = crossing over sites (**pachytene**); enzyme **recombinase**.', where: 'Pachytene · p.126' },
      { y: 'NEET 2021, 2024 Re', line: '**Terminalisation of chiasmata = diakinesis**; chiasmata diplotene me visible.', where: 'Diplotene/Diakinesis · p.126' },
      { y: 'AIPMT 2012 Mains, NEET 2017, 2018', line: '**Anaphase I:** homologous chromosomes separate, sister chromatids centromere par juden; separation **diplotene** se start.', where: 'Anaphase I · p.127' },
      { y: 'NEET 2021, 2023', line: '**Anaphase II**: centromere simultaneous split → sister chromatids opposite poles.', where: 'Anaphase II · p.127' },
      { y: 'NEET 2022, 2026 Re', line: 'Meiosis me **DNA replication sirf ek baar**; **meiosis II mitosis jaisa**; 4 haploid cells.', where: 'Meiosis · p.125' }
    ],
    list: [
      P('p1', 'NEET 2026 Re-exam', 'Given below are two statements. Statement I: Chromosomes are fully condensed at the end of prophase I. Statement II: Meiosis I resembles mitosis. Choose the most appropriate answer.', S1, 3, 'Diakinesis (prophase I ka end) me chromosomes **fully condensed** + spindle assemble → Statement I sahi. **Meiosis II mitosis jaisa** hai, meiosis I nahi → Statement II galat.', 'Meiosis I vs II'),
      P('p2', 'NEET 2026 Re-exam', 'The correct sequence of adult cell cycle phases is ____.', ['S-M-G2-G1', 'G1-G2-S-M', 'G1-M-G2-S', 'G1-S-G2-M'], 3, '**G₁ → S → G₂ → M**. DNA copy (S) ke baad hi division ki preparation (G₂).', 'Phases & sequence'),
      P('p3', 'NEET 2026 (3 May, cancelled)', 'Match List I (phase) with List II (activity). A. G₁ B. S C. G₂ D. M — I. Actual cell division II. Metabolically active, grows, no DNA replication III. DNA synthesis; DNA amount doubles IV. Proteins synthesised, growth continues.', ['A-IV, B-I, C-II, D-III', 'A-I, B-II, C-III, D-IV', 'A-III, B-IV, C-I, D-II', 'A-II, B-III, C-IV, D-I'], 3, 'G₁–II, S–III, G₂–IV, M–I.', 'G1/S/G2 events'),
      P('p4', 'NEET 2025', 'What is the main function of the spindle fibers during mitosis?', ['To repair damaged DNA', 'To regulate cell growth', 'To separate the chromosomes', 'To synthesize new DNA'], 2, 'Spindle fibres kinetochore se attach hokar anaphase me chromatids ko **opposite poles** tak kheenchte hain.', 'Spindle & kinetochore'),
      P('p5', 'NEET 2024 Re-exam', 'Recombination between homologous chromosomes is completed by the end of', ['Diakinesis', 'Zygotene', 'Diplotene', 'Pachytene'], 3, 'Crossing over **pachytene** me; recombination pachytene ke end tak complete. Diplotene me sirf chiasmata dikhte hain.', 'Crossing over'),
      P('p6', 'NEET 2024 Re-exam', 'Match Event with Stage of Prophase-I: (A) Chiasmata formation (B) Crossing over (C) Synaptonemal complex formation (D) Terminalisation of chiasmata — (I) Pachytene (II) Diakinesis (III) Diplotene (IV) Zygotene.', ['A-III, B-I, C-IV, D-II', 'A-II, B-I, C-III, D-IV', 'A-III, B-I, C-II, D-IV', 'A-II, B-III, C-IV, D-I'], 0, 'Chiasmata = diplotene; crossing over = pachytene; SC = zygotene; terminalisation = diakinesis.', 'Prophase I'),
      P('p7', 'NEET 2024 Re-exam', 'Match List-I with List-II. (A) Cells metabolically active and proliferate (B) DNA replication (C) Proteins are synthesised (D) Quiescent stage with metabolically active cells — (I) G₂ (II) G₁ (III) G₀ (IV) S.', ['A-IV, B-II, C-III, D-I', 'A-I, B-III, C-IV, D-II', 'A-I, B-I, C-III, D-IV', 'A-II, B-IV, C-I, D-III'], 3, 'G₁ = active + proliferating; S = replication; G₂ = proteins; G₀ = quiescent.', 'G1/S/G2 events'),
      P('p8', 'NEET 2024', 'Statement I: Chromosomes become gradually visible under light microscope during leptotene. Statement II: The beginning of diplotene is recognized by dissolution of synaptonemal complex.', ['Both Statement I and Statement II are true', 'Both Statement I and Statement II are false', 'Statement I is true but Statement II is false', 'Statement I is false but Statement II is true'], 0, 'Dono NCERT lines hain → dono true.', 'Prophase I'),
      P('p9', 'NEET 2024', 'Stages of cell division: A. Gap 2 B. Cytokinesis C. Synthesis D. Karyokinesis E. Gap 1. Choose the correct sequence.', ['C-E-D-A-B', 'E-B-D-A-C', 'B-D-E-A-C', 'E-C-A-D-B'], 3, 'G₁ → S → G₂ → karyokinesis → cytokinesis.', 'Phases & sequence'),
      P('p10', 'NEET 2024', 'Match Sub Phases of Prophase I with Specific Characters: A. Diakinesis B. Pachytene C. Zygotene D. Leptotene — I. Synaptonemal complex formation II. Completion of terminalisation of chiasmata III. Chromosomes look like thin threads IV. Appearance of recombination nodules.', ['A-IV, B-II, C-III, D-I', 'A-I, B-II, C-IV, D-III', 'A-II, B-IV, C-I, D-III', 'A-IV, B-III, C-II, D-I'], 2, 'Diakinesis–II, pachytene–IV, zygotene–I, leptotene–III.', 'Prophase I'),
      P('p11', 'NEET 2023 Manipur', 'The dissolution of synaptonemal complex occurs during:', ['Pachytene', 'Diplotene', 'Diakinesis', 'Leptotene'], 1, 'SC zygotene me banta, pachytene me rehta, **diplotene** me dissolve.', 'Prophase I'),
      P('p12', 'NEET 2023 Manipur', 'During which stages of mitosis and meiosis, respectively, does the centromere of each chromosome split?', ['Metaphase, Metaphase II', 'Prophase, Telophase I', 'Telophase, Anaphase I', 'Anaphase, Anaphase II'], 3, 'Mitosis me **anaphase**, meiosis me **anaphase II**. Anaphase I me centromere intact.', 'Meiosis I vs II'),
      P('p13', 'NEET 2023 Manipur', 'Which one of the following is the quiescent stage of cell cycle?', ['M', 'G₂', 'G₁', 'G₀'], 3, 'G₁ se exit karke **G₀**.', 'G0'),
      P('p14', 'NEET 2023 Manipur', 'Select the correct sequence of substages of Prophase-I: (A) Zygotene (B) Pachytene (C) Diakinesis (D) Leptotene (E) Diplotene', ['(D), (B), (A), (E), (C)', '(A), (B), (D), (E), (C)', '(D), (A), (B), (E), (C)', '(A), (D), (B), (C), (E)'], 2, 'Leptotene → Zygotene → Pachytene → Diplotene → Diakinesis.', 'Prophase I'),
      P('p15', 'NEET 2023', 'The process of appearance of recombination nodules occurs at which sub stage of prophase I in meiosis?', ['Pachytene', 'Diplotene', 'Diakinesis', 'Zygotene'], 0, 'Recombination nodules = crossing over sites = **pachytene**.', 'Crossing over'),
      P('p16', 'NEET 2023', 'Which of the following stages of meiosis involves division of centromere?', ['Metaphase II', 'Anaphase II', 'Telophase', 'Metaphase I'], 1, 'Meiosis me centromere **anaphase II** me divide hota hai.', 'Meiosis I vs II'),
      P('p17', 'NEET 2023', 'Among eukaryotes, replication of DNA takes place in:', ['S phase', 'G₁ phase', 'G₂ phase', 'M phase'], 0, 'DNA replication = **S phase** (2C → 4C).', 'G1/S/G2 events'),
      P('p18', 'NEET 2023', 'Match List I with List II: (A) M Phase (B) G₂ Phase (C) Quiescent stage (D) G₁ Phase — (I) Proteins are synthesized (II) Inactive phase (III) Interval between mitosis and initiation of DNA replication (IV) Equational division.', ['A-IV, B-II, C-I, D-III', 'A-IV, B-I, C-II, D-III', 'A-II, B-IV, C-I, D-III', 'A-III, B-II, C-IV, D-I'], 1, 'M = equational; G₂ = proteins; G₀ = inactive; G₁ = interval before replication.', 'G1/S/G2 events'),
      P('p19', 'NEET 2023', 'Select the correct statements. A. Tetrad formation is seen during Leptotene. B. During Anaphase, the centromeres split and chromatids separate. C. Terminalization takes place during Pachytene. D. Nucleolus, Golgi complex and ER are reformed during Telophase. E. Crossing over takes place between sister chromatids of homologous chromosome.', ['B and D only', 'A, C and E only', 'B and E only', 'A and C only'], 0, 'Tetrads zygotene–pachytene, terminalisation diakinesis, crossing over **non-sister** chromatids — A, C, E galat.', 'Mitosis stages'),
      P('p20', 'NEET 2023', 'Statement I: During G₀ phase of cell cycle, the cell is metabolically inactive. Statement II: The centrosome undergoes duplication during S phase of interphase.', S2, 2, 'G₀ me cell **metabolically active** → I galat. Centrosome **S phase** me duplicate → II sahi.', 'G0'),
      P('p21', 'NEET 2022', 'Which one of the following never occurs during mitotic cell division?', ['Spindle fibres attach to kinetochores of chromosomes', 'Movement of centrioles towards opposite poles', 'Pairing of homologous chromosomes', 'Coiling and condensation of the chromatids'], 2, 'Pairing (synapsis) sirf meiosis I me.', 'Mitosis stages'),
      P('p22', 'NEET 2022', 'The appearance of recombination nodules on homologous chromosomes during meiosis characterizes:', ['Synaptonemal complex', 'Bivalent', 'Sites at which crossing over occurs', 'Terminalization'], 2, 'Recombination nodules = **crossing over ke sites**.', 'Crossing over'),
      P('p23', 'NEET 2022', 'Regarding Meiosis, which of the statements is incorrect?', ['There are two stages in Meiosis, Meiosis-I and II', 'DNA replication occurs in S phase of Meiosis-II', 'Pairing of homologous chromosomes and recombination occurs in Meiosis-I', 'Four haploid cells are formed at the end of Meiosis-II'], 1, 'S phase meiosis II se pehle **nahi** hota; replication sirf ek baar.', 'Meiosis I vs II'),
      P('p24', 'NEET 2022', 'Select the incorrect statement with reference to mitosis:', ['All the chromosomes lie at the equator at metaphase', 'Spindle fibres attach to centromere of chromosomes', 'Chromosomes decondense at telophase', 'Splitting of centromere occurs at anaphase'], 1, 'Spindle fibres **kinetochore** se attach hote hain (centromere par ka disc), centromere se nahi.', 'Spindle & kinetochore'),
      P('p25', 'NEET 2021', 'Which of the following stages of meiosis involves division of centromere?', ['Metaphase I', 'Metaphase II', 'Anaphase II', 'Telophase II'], 2, '**Anaphase II** me centromere split.', 'Meiosis I vs II'),
      P('p26', 'NEET 2021', 'Match List-I with List-II: (a) S phase (b) G₂ phase (c) Quiescent stage (d) G₁ phase — (i) Proteins are synthesized (ii) Inactive phase (iii) Interval between mitosis and initiation of DNA replication (iv) DNA replication.', ['(a)-(iii), (b)-(ii), (c)-(i), (d)-(iv)', '(a)-(iv), (b)-(ii), (c)-(iii), (d)-(i)', '(a)-(iv), (b)-(i), (c)-(ii), (d)-(iii)', '(a)-(ii), (b)-(iv), (c)-(iii), (d)-(i)'], 2, 'S–DNA replication; G₂–proteins; G₀–inactive; G₁–interval.', 'G1/S/G2 events'),
      P('p27', 'NEET 2021', 'The fruit fly has 8 chromosomes (2n) in each cell. During interphase of mitosis if the number of chromosomes at G₁ phase is 8, what would be the number of chromosomes after S phase?', ['8', '16', '4', '32'], 0, 'S me chromosome number **same**; 16 = chromatids.', 'DNA & chromosome count'),
      P('p28', 'NEET 2021', 'Which stage of meiotic prophase shows terminalisation of chiasmata as its distinctive feature?', ['Leptotene', 'Zygotene', 'Diakinesis', 'Pachytene'], 2, 'Terminalisation = **diakinesis**.', 'Prophase I'),
      P('p29', 'NEET 2021', 'The centriole undergoes duplication during:', ['S-phase', 'Prophase', 'Metaphase', 'G₂ phase'], 0, 'Animal cell: DNA replication ke saath **S phase** me centriole duplicate.', 'G1/S/G2 events'),
      P('p30', 'NEET 2020', 'Identify the correct statement with regard to G₁ phase (Gap 1) of interphase.', ['DNA synthesis or replication takes place.', 'Reorganisation of all cell components takes place.', 'Cell is metabolically active, grows but does not replicate its DNA.', 'Nuclear Division takes place.'], 2, 'G₁ = metabolically active, grows, DNA replicate nahi.', 'G1/S/G2 events'),
      P('p31', 'NEET 2020', 'Match with respect to meiosis: (a) Zygotene (b) Pachytene (c) Diplotene (d) Diakinesis — (i) Terminalization (ii) Chiasmata (iii) Crossing over (iv) Synapsis.', ['(a)-iii, (b)-iv, (c)-i, (d)-ii', '(a)-iv, (b)-iii, (c)-ii, (d)-i', '(a)-i, (b)-ii, (c)-iv, (d)-iii', '(a)-ii, (b)-iv, (c)-iii, (d)-i'], 1, 'Zygotene–synapsis; pachytene–crossing over; diplotene–chiasmata; diakinesis–terminalisation.', 'Prophase I'),
      P('p32', 'NEET 2020', 'Dissolution of the synaptonemal complex occurs during:', ['Pachytene', 'Zygotene', 'Diplotene', 'Leptotene'], 2, '**Diplotene**.', 'Prophase I'),
      P('p33', 'NEET 2019', 'The correct sequence of phases of cell cycle is:', ['M → G₁ → G₂ → S', 'G₁ → G₂ → S → M', 'S → G₁ → G₂ → M', 'G₁ → S → G₂ → M'], 3, '**G₁ → S → G₂ → M**.', 'Phases & sequence'),
      P('p34', 'NEET 2019', 'Cells in G₀ phase:', ['exit the cell cycle', 'enter the cell cycle', 'suspend the cell cycle', 'terminate the cell cycle'], 0, 'NCERT: G₁ se **exit** karke quiescent stage.', 'G0'),
      P('p35', 'NEET 2018', 'The stage during which separation of the paired homologous chromosomes begins is', ['Diakinesis', 'Diplotene', 'Pachytene', 'Zygotene'], 1, 'Diplotene: SC dissolves, homologues separate (chiasmata par juden).', 'Prophase I'),
      P('p36', 'NEET 2017 (Gujarati)', 'At what phase of meiosis homologous chromosomes are separated?', ['Prophase I', 'Prophase II', 'Anaphase I', 'Anaphase II'], 2, '**Anaphase I**.', 'Meiosis I vs II'),
      P('p37', 'NEET 2017 (Gujarati)', 'Which of the following statements is correct with respect to cell cycle?', ['A cell in G₁ phase has double the amount of DNA than a cell in G₂ phase', 'Each chromosome has two chromatids in G₁ phase', 'Nerve cells in adult human are in G₀ state', 'DNA content of cell remains constant during entire cell cycle'], 2, 'Adult nerve cells G₀ me. G₂ me DNA G₁ se double.', 'G0'),
      P('p38', 'NEET 2016 Phase 2', 'During cell growth, DNA synthesis takes place in', ['S phase', 'G₁ phase', 'G₂ phase', 'M phase'], 0, '**S phase**.', 'G1/S/G2 events'),
      P('p39', 'NEET 2016 Phase 2', 'Match stages of meiosis (a. Pachytene b. Metaphase I c. Diakinesis d. Zygotene) with features (i) Pairing of homologous chromosomes (ii) Terminalization of chiasmata (iii) Crossing-over (iv) Chromosomes align at equatorial plate.', ['a-(iii), b-(iv), c-(ii), d-(i)', 'a-(i), b-(iv), c-(ii), d-(iii)', 'a-(ii), b-(iv), c-(iii), d-(i)', 'a-(iv), b-(iii), c-(ii), d-(i)'], 0, 'Pachytene–crossing over; metaphase I–align; diakinesis–terminalisation; zygotene–pairing.', 'Prophase I'),
      P('p40', 'NEET 2016 Phase 1', 'Spindle fibres attach on to:', ['Telomere of the chromosome', 'Kinetochore of the chromosome', 'Centromere of the chromosome', 'Kinetosome of the chromosome'], 1, '**Kinetochore**.', 'Spindle & kinetochore'),
      P('p41', 'NEET 2016 Phase 1', 'Which of the following is not a characteristic feature during mitosis in somatic cells?', ['Spindle fibres', 'Disappearance of nucleolus', 'Chromosome movement', 'Synapsis'], 3, '**Synapsis** sirf meiosis I (zygotene).', 'Mitosis stages'),
      P('p42', 'AIPMT 2015', 'Column I: (a) Synapsis aligns homologous chromosomes (b) Synthesis of RNA and protein (c) Action of enzyme recombinase (d) Centromeres do not separate but chromatids move towards opposite poles. Column II: (i) Anaphase-II (ii) Zygotene (iii) G₂-phase (iv) Anaphase-I (v) Pachytene.', ['a-(ii), b-(iii), c-(iv), d-(v)', 'a-(ii), b-(i), c-(iii), d-(iv)', 'a-(ii), b-(iii), c-(v), d-(iv)', 'a-(i), b-(ii), c-(v), d-(iv)'], 2, 'Synapsis–zygotene; RNA/protein–G₂; recombinase–pachytene; centromere intact–anaphase I.', 'Prophase I'),
      P('p43', 'AIPMT 2015', 'A somatic cell that has just completed the S phase of its cell cycle, as compared to gamete of the same species, has:', ['four times the number of chromosomes and twice the amount of DNA', 'twice the number of chromosomes and twice the amount of DNA', 'same number of chromosomes but twice the amount of DNA', 'twice the number of chromosomes and four times the amount of DNA'], 3, 'Gamete = n, C. Somatic after S = 2n, 4C.', 'DNA & chromosome count'),
      P('p44', 'AIPMT 2014', 'In S phase of the cell cycle:', ['amount of DNA remains same in each cell', 'chromosome number is increased', 'amount of DNA is reduced to half in each cell', 'amount of DNA doubles in each cell'], 3, 'DNA doubles; chromosome number same.', 'DNA & chromosome count'),
      P('p45', 'AIPMT 2014', 'The enzyme recombinase is required at which stage of meiosis:', ['Zygotene', 'Diplotene', 'Diakinesis', 'Pachytene'], 3, 'Crossing over **pachytene** me, enzyme recombinase.', 'Crossing over'),
      P('p46', 'AIPMT 2014', 'During which phase(s) of cell cycle, amount of DNA in a cell remains at 4C level if the initial amount is denoted as 2C?', ['G₁ and S', 'Only G₂', 'G₂ and M', 'G₀ and G₁'], 2, '4C: **G₂ aur M** (cytokinesis tak).', 'DNA & chromosome count'),
      P('p47', 'NEET 2013', 'The complex formed by a pair of synapsed homologous chromosomes is called', ['Equatorial plate', 'Kinetochore', 'Bivalent', 'Axoneme'], 2, 'Synapsed homologues = **bivalent**.', 'Prophase I'),
      P('p48', 'NEET 2013', 'Meiosis takes place in', ['Meiocyte', 'Conidia', 'Gemmule', 'Megaspore'], 0, 'Meiosis **meiocyte** (diploid) me; megaspore meiosis ka product.', 'Meiosis I vs II'),
      P('p49', 'AIPMT 2012 Mains', 'Identify the meiotic stage in which the homologous chromosomes separate while the sister chromatids remain associated at their centromeres:', ['Metaphase I', 'Metaphase II', 'Anaphase I', 'Anaphase II'], 2, '**Anaphase I**.', 'Meiosis I vs II'),
      P('p50', 'AIPMT 2012 Prelims', 'During gamete formation, the enzyme recombinase participates during', ['Prophase-II', 'Metaphase-I', 'Anaphase-II', 'Prophase-I'], 3, 'Recombinase = crossing over = **prophase I (pachytene)**.', 'Crossing over'),
      P('p51', 'AIPMT 2011 Prelims', 'Select the correct option with respect to mitosis', ['Chromosomes move to the spindle equator and get aligned along equatorial plate in metaphase', 'Chromatids separate but remain in the centre of the cell in anaphase', 'Chromatids start moving towards opposite poles in telophase', 'Golgi complex and endoplasmic reticulum are still visible at the end of prophase'], 0, 'Metaphase = alignment; chromatids poles ki taraf **anaphase** me; Golgi/ER prophase end me nahi dikhte.', 'Mitosis stages'),
      P('p52', 'AIPMT 2009 Prelims', 'Synapsis occurs between:', ['mRNA and ribosomes', 'spindle fibres and centromere', 'two homologous chromosomes', 'a male and a female gamete'], 2, 'Synapsis = homologous chromosomes ka pairing (zygotene).', 'Prophase I'),
      P('p53', 'AIPMT 2005 Prelims', 'At what stage of the cell cycle are histone proteins synthesized in a eukaryotic cell?', ['During entire prophase', 'During telophase', 'During S-phase', 'During G₂ stage of prophase'], 2, 'Histones **S phase** me, DNA ke saath.', 'G1/S/G2 events'),
      P('p54', 'AIPMT 2005 Prelims', 'Centromere is required for:', ['transcription', 'crossing over', 'cytoplasmic cleavage', 'movement of chromosomes towards poles'], 3, 'Centromere/kinetochore = spindle attachment → chromosome movement.', 'Spindle & kinetochore'),
      P('p55', 'NEET 2020 Covid Re-NEET', 'Attachment of spindle fibers to kinetochores of chromosomes becomes evident in:', ['Telophase', 'Prophase', 'Metaphase', 'Anaphase'], 2, 'Metaphase: kinetochore–spindle attachment + alignment.', 'Spindle & kinetochore'),
      P('p56', 'NEET 2020 Covid Re-NEET', 'Match events with phases: 1. G₁ (i) Cell grows and organelle duplication 2. S (ii) DNA replication and chromosome duplication 3. G₂ (iii) Cytoplasmic growth 4. Metaphase (iv) Alignment of chromosomes. Choose the code for (1)(2)(3)(4).', ['(iii) (iv) (i) (ii)', '(iv) (i) (ii) (iii)', '(i) (ii) (iii) (iv)', '(ii) (iii) (iv) (i)'], 2, 'G₁–(i), S–(ii), G₂–(iii), metaphase–(iv).', 'G1/S/G2 events'),
      P('p57', 'NEET 2020 Covid Re-NEET', 'During Meiosis-I, in which stage does synapsis take place?', ['Zygotene', 'Diplotene', 'Leptotene', 'Pachytene'], 0, 'Synapsis = **zygotene**.', 'Prophase I'),
      P('p58', 'NEET 2020', 'Some dividing cells exit the cell cycle and enter vegetative inactive stage called quiescent stage (G₀). This process occurs at the end of:', ['G₁ phase', 'S phase', 'G₂ phase', 'M phase'], 0, 'G₀ decision **G₁ ke end** me.', 'G0'),
      P('p59', 'NEET 2017', 'Which option gives the correct sequence of events during mitosis?', ['Condensation → Nuclear membrane disassembly → Crossing over → Segregation → Telophase', 'Condensation → Nuclear membrane disassembly → Arrangement at equator → Centromere division → Segregation → Telophase', 'Condensation → Crossing over → Nuclear membrane disassembly → Segregation → Telophase', 'Condensation → Arrangement at equator → Centromere division → Segregation → Telophase'], 1, 'Mitosis me crossing over nahi; nuclear membrane disassembly equator arrangement se pehle.', 'Mitosis stages'),
      P('p60', 'NEET 2017', 'DNA replication in bacteria occurs:', ['During S-phase', 'Within nucleolus', 'Prior to fission', 'Just before transcription'], 2, 'Bacteria me well-defined S-phase nahi; replication **fission se pehle**. [Extra: ch Molecular Basis link]', 'G1/S/G2 events'),
      P('p61', 'NEET 2016 Phase 1', 'In meiosis, crossing over is initiated at:', ['Pachytene', 'Leptotene', 'Zygotene', 'Diplotene'], 0, 'NCERT/NEET key: crossing over **pachytene** (recombination nodules). [Extra: molecular level par breaks pehle start hote hain, par NEET key pachytene.]', 'Crossing over'),
      P('p62', 'AIPMT 2015 Re', 'Arrange the events of meiosis in correct sequence: A. Crossing over B. Synapsis C. Terminalisation of chiasmata D. Disappearance of nucleolus', ['(B), (A), (C), (D)', '(A), (B), (C), (D)', '(B), (C), (D), (A)', '(B), (A), (D), (C)'], 0, 'Synapsis (zygotene) → crossing over (pachytene) → terminalisation → nucleolus gayab (diakinesis end).', 'Prophase I')
    ]
  };

  /* analysis: counts computed from the list (grouped tags) */
  (function () {
    var L = CH.pyq.list;
    function n(tags) { return L.filter(function (q) { return tags.indexOf(q.tag) >= 0; }).length; }
    CH.pyq.analysis = [
      { tag: 'Prophase I substages (leptotene → diakinesis)', n: n(['Prophase I']), c: '244,63,94', note: 'Matching + sequence: synapsis (zygotene), SC dissolution (diplotene), terminalisation (diakinesis), bivalent, recombination.' },
      { tag: 'Crossing over / recombinase / nodules', n: n(['Crossing over']), c: '236,72,153', note: 'Pachytene, recombination nodules, recombinase — 2012 se har kuch saal repeat.' },
      { tag: 'Interphase events (G₁, S, G₂, replication)', n: n(['G1/S/G2 events']), c: '56,189,248', note: 'G₁ interval, S = DNA replication, G₂ = proteins, centriole/histone timing, matching.' },
      { tag: 'DNA (C) aur chromosome (n) counting', n: n(['DNA & chromosome count']), c: '245,158,11', note: 'S ke baad 8 → 8; 4C in G₂+M; somatic vs gamete.' },
      { tag: 'G₀ / quiescent', n: n(['G0']), c: '34,197,94', note: 'Exit from cycle, nerve cells, metabolically active.' },
      { tag: 'Phases ka sequence', n: n(['Phases & sequence']), c: '139,92,246', note: 'G₁-S-G₂-M — 2019, 2024, 2026 me aaya.' },
      { tag: 'Meiosis I vs II / anaphases / centromere split', n: n(['Meiosis I vs II']), c: '56,189,248', note: 'Anaphase I (homologues) vs II (sisters), meiocyte, S phase not in MII.' },
      { tag: 'Mitosis stages', n: n(['Mitosis stages']), c: '244,63,94', note: 'Synapsis/pairing never in mitosis; metaphase alignment; telophase reform.' },
      { tag: 'Spindle / kinetochore / centromere', n: n(['Spindle & kinetochore']), c: '236,72,153', note: 'Spindle → kinetochore (not centromere); centromere = movement.' }
    ];
  })();

  CH.pyq.patterns = [
    'Total **62 Qs** is set me (RankUp 54 + PW 8). **Prophase I (substages + crossing over) = ~20** — NEET ka favourite.',
    '**2023 me akele 10 Qs** (main + Manipur), 2024 me 6, 2021 me 5, 2026 me 3 — chapter low-weight nahi, **high-yield** hai.',
    'Q-style: **direct NCERT line**, **match-the-column** (prophase I events, G-phases), **statement I/II**, **sequence** (cell cycle / prophase I).',
    'Numbers wale: **chromosomes after S (8→8)**, **4C in G₂+M**, **somatic after S vs gamete** — formula/tracker (Step 20) se solve.',
    'Repeat concepts: recombinase = pachytene (2012, 2014, 2024), centromere split = anaphase II (2021, 2023), recombination nodules (2022, 2023), G₀ (2017, 2019, 2023, 2024).',
    'Mere pattern guess (NEET 2027): assertion-reason (S phase DNA vs chromosome), diagram labelling of meiosis stages (Fig 10.3/10.4), sequence of prophase I, meiosis I vs II statement — yahi par focus.'
  ];
  CH.pyq.note = 'PW ka estimate 2–3 Qs/saal (official NTA data nahi), par pichle 3 saal me isse zyada aaye. NCERT + PYQ dono dobara karo.';
})();

(function () {
  'use strict';
  var CH = window.__NC10;

  CH.rapid = {
    numbers: [
      ['Human cell cycle', '≈ 24 hours'], ['Yeast cycle', '≈ 90 min'], ['E. coli cycle [PW]', '≈ 20 min'], ['M phase', '≈ 1 hour (<5%)'],
      ['Interphase', '> 95%'], ['DNA G₁', '2C'], ['DNA after S / G₂ / M', '4C'], ['DNA after cytokinesis', '2C each'],
      ['Onion root tip 2n', '16'], ['Fruit fly 2n', '8'], ['Prophase I substages', '5'], ['Meiosis divisions', '2 (1 DNA replication)'],
      ['Cells after meiosis', '4 haploid'], ['Cells after meiosis I', '2 (dyad)'], ['Cells after n mitoses', '2ⁿ'], ['256 cells', '8 divisions'],
      ['Bivalents at metaphase I', 'n (2n=100 → 50)'], ['Human bone marrow cell prophase', '46 chr = 92 chromatids']
    ],
    formulas: [
      'Cell cycle = Interphase (G₁ + S + G₂) + M phase',
      'DNA: 2C → 4C in S; 4C stays till cytokinesis; 2C in each daughter cell',
      'Chromosomes (centromeres) same in S; chromatids = 2 × chromosomes after S',
      'Cells after n divisions = 2ⁿ',
      'Meiosis: 2n, 2C → 2n, 4C → n, 2C → n, 1C',
      'Bivalents at metaphase I = n = 2n ÷ 2',
      'Gamete (n, C) vs somatic after S (2n, 4C) → 2× chromosomes, 4× DNA'
    ],
    mnemonics: [
      'G₁ Grow → S Synthesise DNA → G₂ Gear up → M Mitosis.',
      'PMAT: Prophase, Metaphase, Anaphase, Telophase.',
      'Prophase I: Lazy Zebras Paint Dull Dots = Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis.',
      'Zygotene = Zip (pairing); Pachytene = Pachy thick (crossing over); Diplotene = Double X (chiasmata); Diakinesis = terminalisation.',
      'Anaphase I = homologues Apart; Anaphase II = sisters Split.',
      'Animal cytokinesis = pinch (furrow); Plant = build (cell plate).',
      'S = Same chromosomes, Single→double DNA.',
      'GRR of mitosis = Growth, Repair, Replacement.'
    ],
    oneliners: [
      'Cells arise from pre-existing cells; all organisms start from a single cell.',
      'Cell cycle: genome duplicate + constituents synthesise + divide into 2.',
      'DNA synthesis only in S phase; cytoplasmic growth continuous.',
      'Human cell ~24 h; yeast ~90 min; M phase ~1 h; interphase >95%.',
      'Interphase = G₁, S, G₂ ("resting" is a misnomer).',
      'G₁: metabolically active, grows, no DNA replication; organelles duplicate.',
      'S: DNA 2C→4C; chromosome number same; centriole duplicates (animals).',
      'G₂: proteins for mitosis; growth continues.',
      'G₀: exit from G₁; metabolically active; heart cells, neurons.',
      'Animals: mitosis in diploid somatic cells (exception: male honey bees); plants: haploid + diploid.',
      'M phase: karyokinesis (4 stages) + cytokinesis; mitosis = equational division.',
      'Prophase: condensation; centrosomes to poles; asters + spindle = mitotic apparatus; Golgi, ER, nucleolus, NE gone by end.',
      'Metaphase: NE gone; kinetochores attach spindle fibres; metaphase plate; best stage for morphology.',
      'Anaphase: centromere splits; chromatids to poles; centromere leads.',
      'Telophase: chromosomes decondense; NE, nucleolus, Golgi, ER reform; two nuclei.',
      'Animal cytokinesis: furrow (centripetal); plant: cell plate = middle lamella (centrifugal).',
      'Karyokinesis without cytokinesis = syncytium (coconut liquid endosperm).',
      'Mitosis: growth, repair, replacement, N/C ratio restoration; plants: apical + lateral cambium.',
      'Meiosis: 2 divisions, 1 DNA replication, pairing + recombination, 4 haploid cells.',
      'Prophase I: leptotene, zygotene, pachytene, diplotene, diakinesis.',
      'Zygotene: synapsis + synaptonemal complex; bivalent/tetrad.',
      'Pachytene: recombination nodules; crossing over by recombinase; recombination complete by end.',
      'Diplotene: SC dissolves; chiasmata visible; can last months/years in some oocytes.',
      'Diakinesis: terminalisation of chiasmata; NE + nucleolus disappear; spindle assembled.',
      'Metaphase I: bivalents at plate. Anaphase I: homologues separate, sister chromatids stay.',
      'Telophase I: dyad of cells; interkinesis: no DNA replication.',
      'Meiosis II is like mitosis; anaphase II splits centromeres; tetrad of 4 haploid cells.',
      'Meiosis conserves chromosome number across generations and increases variation → evolution.',
      'Spindle fibres attach to kinetochores, not directly to centromere.'
    ]
  };

  function Q(id, q, o, a, why, tag) { return { id: id, q: q, o: o, a: a, why: why, tag: tag }; }
  CH.quiz = [
    Q('q1', 'Cell cycle ka sahi description?', ['Cell ka genome duplicate hona, constituents banna aur do daughter cells me divide hona', 'Sirf nuclear division', 'Sirf DNA replication', 'Sirf cytoplasm ka growth'], 0, 'Cell cycle = genome duplication + synthesis of constituents + division into 2.', 'Cell cycle'),
    Q('q2', 'DNA synthesis cell cycle me kab hota hai?', ['Poore cycle me', 'Sirf S phase me', 'G₂ me', 'M phase me'], 1, 'Sirf S phase.', 'Cell cycle'),
    Q('q3', 'Human cells in culture ka cell cycle approx?', ['90 min', '24 hours', '20 min', '12 days'], 1, '≈ 24 h; yeast 90 min.', 'Cell cycle'),
    Q('q4', '24 ghante ke cycle me M phase approx kitna?', ['~1 hour', '~12 hours', '~6 hours', '~23 hours'], 0, 'Division proper ~1 hour; interphase >95%.', 'Cell cycle'),
    Q('q5', 'Interphase cycle ka kitna hissa?', ['Less than 5%', 'More than 95%', 'About 50%', 'About 75%'], 1, 'Interphase > 95%.', 'Cell cycle'),
    Q('q6', 'Interphase ke 3 sub-phases ka order?', ['S → G₁ → G₂', 'G₁ → G₂ → S', 'G₁ → S → G₂', 'G₂ → S → G₁'], 2, 'G₁ → S → G₂.', 'Cell cycle'),
    Q('q7', 'G₁ phase me kya nahi hota?', ['Cell growth', 'Metabolic activity', 'DNA replication', 'Organelle duplication'], 2, 'DNA replication S me.', 'Interphase'),
    Q('q8', 'S phase me DNA content 2C se kitna ho jaata hai?', ['3C', '4C', '1C', '8C'], 1, '2C → 4C.', 'Interphase'),
    Q('q9', 'S phase ke baad cell ke chromosomes (2n = 14) kitne?', ['28', '7', '14', '56'], 2, 'Chromosome number same; chromatids 28.', 'Interphase'),
    Q('q10', 'Animal cell me centriole duplication kab?', ['G₁', 'S phase', 'Metaphase', 'Telophase'], 1, 'S phase me (cytoplasm me).', 'Interphase'),
    Q('q11', 'G₂ phase ki pehchaan?', ['DNA replication', 'Proteins synthesis for mitosis; growth continues', 'Nuclear division', 'Quiescent stage'], 1, 'G₂ = proteins for mitosis.', 'Interphase'),
    Q('q12', 'DNA 4C kin phases me rehta hai?', ['G₁ aur S', 'G₂ aur M', 'G₀ aur G₁', 'Sirf S'], 1, 'G₂ + M (cytokinesis tak).', 'Interphase'),
    Q('q13', 'G₀ stage ke cells?', ['Metabolically inactive', 'Dead', 'Metabolically active but non-dividing', 'Rapidly dividing'], 2, 'Quiescent: active but proliferate nahi.', 'G₀'),
    Q('q14', 'Adult human me G₀ me rehne wali cells?', ['Heart cells', 'Gut lining', 'Skin upper layer', 'Blood cells'], 0, 'Heart cells/neurons G₀ me.', 'G₀'),
    Q('q15', 'G₀ cells cycle se kaise nikalte hain?', ['G₂ se', 'G₁ se exit', 'S se', 'M se'], 1, 'G₁ se exit.', 'G₀'),
    Q('q16', 'Plants me jeevan bhar divide karne wale tissues?', ['Permanent tissues', 'Apical meristem + lateral cambium', 'Xylem', 'Epidermis'], 1, 'Meristematic tissues.', 'Mitosis'),
    Q('q17', 'Animals me mitosis ka exception (haploid)?', ['Female honey bee', 'Male honey bee', 'Frog', 'Human sperm'], 1, 'Male honey bee (drone) haploid.', 'Mitosis'),
    Q('q18', 'Karyokinesis kya hai?', ['Cytoplasm division', 'Nuclear division', 'DNA replication', 'Cell growth'], 1, 'Karyokinesis = nuclear division; cytokinesis = cytoplasm.', 'Mitosis'),
    Q('q19', 'Mitosis ko equational division kyun?', ['Chromosome number half hota hai', 'Parent aur daughter cells me chromosome number same', 'Chromosome double hota hai', 'Cells 4 banti hain'], 1, 'Chromosome number conserved.', 'Mitosis'),
    Q('q20', 'Prophase ke end me kya nahi dikhta?', ['Chromosomes', 'Spindle', 'Golgi, ER, nucleolus, nuclear envelope', 'Centrosome'], 2, 'Golgi, ER, nucleolus, NE gayab.', 'Mitosis'),
    Q('q21', 'Mitotic apparatus kisse bana?', ['2 asters + spindle fibres', 'Kinetochore + centromere', 'Nucleolus + NE', 'Chromatin only'], 0, '2 asters + spindle fibres.', 'Mitosis'),
    Q('q22', 'Chromosome morphology padhne ka best stage?', ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], 1, 'Metaphase.', 'Mitosis'),
    Q('q23', 'Kinetochore kahan hota hai?', ['Centromere ki surface par', 'Chromosome ends par', 'Nucleolus me', 'Centriole me'], 0, 'Centromere surface — spindle attachment.', 'Mitosis'),
    Q('q24', 'Metaphase plate kya hai?', ['Cell ka cytoplasm', 'Equator par chromosomes ke alignment ka plane', 'Cell plate', 'Spindle pole'], 1, 'Alignment plane.', 'Mitosis'),
    Q('q25', 'Anaphase me kya hota hai?', ['Chromosomes condense', 'Centromere splits; chromatids poles ki taraf', 'NE reform', 'Cytokinesis'], 1, 'Centromere split + poleward movement.', 'Mitosis'),
    Q('q26', 'Anaphase me chromosome ka kaunsa hissa leading edge par?', ['Arms', 'Centromere', 'Telomere', 'Kinetochore ke peeche arms'], 1, 'Centromere leads, arms trail.', 'Mitosis'),
    Q('q27', 'Telophase me kya reform hota hai?', ['Nucleolus, Golgi, ER, NE', 'Spindle', 'Chiasmata', 'Synaptonemal complex'], 0, 'Reverse of prophase.', 'Mitosis'),
    Q('q28', 'Animal cytokinesis kaise?', ['Cell plate se', 'Plasma membrane me furrow se', 'Spindle se', 'Nuclear division se'], 1, 'Furrow, centripetal.', 'Cytokinesis'),
    Q('q29', 'Plant cell plate kiska precursor hai?', ['Cell membrane', 'Middle lamella', 'Primary wall only', 'Cytoskeleton'], 1, 'Cell plate = middle lamella.', 'Cytokinesis'),
    Q('q30', 'Syncytium kab banta hai?', ['Cytokinesis bina karyokinesis', 'Karyokinesis bina cytokinesis', 'Meiosis se', 'Amitosis se'], 1, 'Multinucleate — liquid endosperm of coconut.', 'Cytokinesis'),
    Q('q31', 'Mitosis ka significance nahi?', ['Growth', 'Repair', 'Genetic variation', 'Replacement of cells'], 2, 'Variation meiosis se.', 'Mitosis'),
    Q('q32', 'Nucleo-cytoplasmic ratio disturb hone par?', ['Cell divide hoke restore karti hai', 'Cell mar jaati hai', 'G₀ me jaati hai', 'DNA ghat jaata hai'], 0, 'Division N/C ratio restore karta hai.', 'Mitosis'),
    Q('q33', 'Meiosis me DNA replication kitni baar?', ['Do baar', 'Ek baar', 'Teen baar', 'Nahi hota'], 1, 'Ek baar (meiosis I se pehle).', 'Meiosis'),
    Q('q34', 'Meiosis ke end me kitni cells?', ['2 haploid', '4 haploid', '4 diploid', '2 diploid'], 1, '4 haploid.', 'Meiosis'),
    Q('q35', 'Prophase I ka sahi order?', ['Zygotene, Leptotene, Pachytene, Diplotene, Diakinesis', 'Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis', 'Leptotene, Pachytene, Zygotene, Diakinesis, Diplotene', 'Pachytene, Leptotene, Zygotene, Diplotene, Diakinesis'], 1, 'L–Z–P–D–D.', 'Prophase I'),
    Q('q36', 'Synapsis kab hota hai?', ['Leptotene', 'Zygotene', 'Pachytene', 'Diplotene'], 1, 'Zygotene.', 'Prophase I'),
    Q('q37', 'Synaptonemal complex kab dissolve?', ['Zygotene', 'Pachytene', 'Diplotene', 'Diakinesis'], 2, 'Diplotene.', 'Prophase I'),
    Q('q38', 'Recombination nodules kahan?', ['Leptotene', 'Pachytene', 'Diakinesis', 'Telophase I'], 1, 'Crossing over sites.', 'Prophase I'),
    Q('q39', 'Crossing over kiske beech hota hai?', ['Sister chromatids', 'Non-sister chromatids of homologous chromosomes', 'Non-homologous chromosomes', 'Same chromatid ke andar'], 1, 'Non-sister chromatids of homologues.', 'Prophase I'),
    Q('q40', 'Crossing over ka enzyme?', ['Ligase', 'Recombinase', 'Helicase', 'Polymerase'], 1, 'Recombinase.', 'Prophase I'),
    Q('q41', 'Chiasmata ki shape?', ['Y', 'X', 'U', 'C'], 1, 'X-shaped.', 'Prophase I'),
    Q('q42', 'Terminalisation of chiasmata?', ['Zygotene', 'Pachytene', 'Diplotene', 'Diakinesis'], 3, 'Diakinesis.', 'Prophase I'),
    Q('q43', 'Bivalent me kitne chromatids?', ['2', '4', '8', '1'], 1, '2 homologues × 2 chromatids = 4 (tetrad).', 'Prophase I'),
    Q('q44', 'Anaphase I me kya separate hota hai?', ['Sister chromatids', 'Homologous chromosomes', 'Non-homologous chromosomes', 'Centromere'], 1, 'Homologues separate.', 'Meiosis'),
    Q('q45', 'Anaphase II me kya?', ['Homologues separate', 'Centromere splits; sister chromatids separate', 'Synapsis', 'Crossing over'], 1, 'Mitosis jaisa.', 'Meiosis'),
    Q('q46', 'Dyad of cells kab?', ['Telophase I ke baad', 'Telophase II ke baad', 'Anaphase II me', 'Metaphase I me'], 0, 'Meiosis I ke baad 2 cells.', 'Meiosis'),
    Q('q47', 'Interkinesis me?', ['DNA replication', 'No DNA replication', 'Crossing over', 'Synapsis'], 1, 'DNA replication nahi.', 'Meiosis'),
    Q('q48', 'Meiosis II ke liye S phase?', ['Hota hai', 'Nahi hota', 'Sirf plants me', 'Sirf animals me'], 1, 'Nahi hota.', 'Meiosis'),
    Q('q49', 'Metaphase I me kya align hote hain?', ['Individual chromosomes with 1 chromatid', 'Bivalents', 'Sister chromatids only', 'Nothing aligns'], 1, 'Bivalents (double plate).', 'Meiosis'),
    Q('q50', 'Diplotene oocytes me kab tak?', ['Hours', 'Months/years in some vertebrates', 'Days', 'Never'], 1, 'Months or years.', 'Prophase I'),
    Q('q51', 'Meiosis ka significance?', ['Chromosome number conserve + variation', 'Growth', 'Cell repair', 'Cell number double'], 0, 'Conserves number; variability.', 'Meiosis'),
    Q('q52', 'Oogenesis me 4 daughter cells ka size?', ['Equal', 'Unequal (1 ovum + 3 polar bodies)', '2 big 2 small', 'All polar bodies'], 1, 'Unequal.', 'Meiosis'),
    Q('q53', 'Spermatogenesis me 4 cells?', ['Unequal', 'Equal in size', 'Only 1', '2 equal 2 unequal'], 1, '4 equal sperms.', 'Meiosis'),
    Q('q54', '2n = 100 plant: metaphase I me bivalents?', ['100', '50', '25', '200'], 1, 'n = 50.', 'Calculation'),
    Q('q55', 'G₂ me DNA = 200 units. Meiosis II ke baad ek cell me?', ['200', '100', '50', '25'], 2, '200 ÷ 4.', 'Calculation'),
    Q('q56', '256 cells banne ke liye mitotic divisions?', ['8', '16', '32', '128'], 0, '2⁸.', 'Calculation'),
    Q('q57', 'Bone marrow cell prophase me 46 chromosomes: chromatids?', ['46', '92', '23', '184'], 1, '46 × 2.', 'Calculation'),
    Q('q58', 'Somatic cell after S vs gamete?', ['2× chromosomes, 4× DNA', '4× chromosomes, 2× DNA', 'Same chromosomes, 2× DNA', '2× chromosomes, 2× DNA'], 0, 'Gamete n, C; somatic 2n, 4C.', 'Calculation'),
    Q('q59', 'Colchicine kya karta hai?', ['Spindle microtubules block (metaphase arrest)', 'DNA replicate karta hai', 'NE banata hai', 'Cytokinesis tez karta hai'], 0, 'Spindle inhibitor.', 'Extra'),
    Q('q60', 'Cell cycle ke checkpoints control karte hain? [Extra]', ['G₁/S, G₂/M aur spindle checkpoint', 'Sirf S phase', 'Sirf cytokinesis', 'Sirf G₀'], 0, 'Checkpoints + cyclin–CDK.', 'Extra'),
    Q('q61', 'Assertion (A): S phase me chromosome number double nahi hota. Reason (R): S phase me DNA replicate hone se sister chromatids ban te hain jo ek centromere se juden rehte hain.', ['A aur R dono sahi, R sahi explanation hai', 'A aur R dono sahi, R sahi explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 0, 'Chromosome = centromere count; sister chromatids ek centromere share karte hain.', 'Interphase'),
    Q('q62', 'Assertion (A): Anaphase I me centromere split nahi hota. Reason (R): Anaphase I me homologous chromosomes separate hote hain, sister chromatids nahi.', ['A aur R dono sahi, R sahi explanation hai', 'A aur R dono sahi, R sahi explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 0, 'Homologues alag hote hain; centromere intact.', 'Meiosis'),
    Q('q63', 'Assertion (A): Mitosis me pairing of homologous chromosomes nahi hoti. Reason (R): Synapsis zygotene me hota hai jo mitosis ka stage hai.', ['A aur R dono sahi, R sahi explanation hai', 'A aur R dono sahi, R sahi explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 2, 'Zygotene meiosis I ka stage hai, mitosis ka nahi.', 'Mitosis')
  ];
})();

(function () {
  'use strict';
  var CH = window.__NC10;

  CH.ncertQs = [
    { q: '1. Mammalian cell ka average cell cycle span?', a: 'NCERT ka typical example **human cells in culture ≈ 24 hours** (M phase ≈ 1 h, interphase >95%). Span organism aur cell type ke saath badalta hai (yeast ≈ 90 min).' },
    { q: '2. Cytokinesis aur karyokinesis me difference?', a: '**Karyokinesis** = nuclear division (daughter chromosomes ka separation; M phase ka start). **Cytokinesis** = cytoplasm ka division jisse cell do daughter cells me bantti hai (M phase ka end). Karyokinesis bina cytokinesis → **syncytium**.' },
    { q: '3. Interphase ke events describe karo.', a: '**G₁**: cell metabolically active, grow karti hai, DNA replicate nahi; organelles duplicate. **S**: DNA replication (2C → 4C), chromosome number same, centriole duplicate (animals). **G₂**: proteins (tubulin [PW]) mitosis ki preparation me; growth continue. Interphase >95% of cycle; "resting" nahi — preparation phase.' },
    { q: '4. G₀ (quiescent phase) kya hai?', a: 'Jo cells aur divide nahi karti wo **G₁ se exit** karke inactive stage **G₀** me jaati hain. Cells **metabolically active** rehti hain par proliferate nahi karti jab tak organism ki zaroorat par signal na mile. e.g., heart cells, [PW] neurons.' },
    { q: '5. Mitosis ko equational division kyun kehte hain?', a: 'Kyunki **parent aur daughter cells me chromosome number same** rehta hai (2n → 2n); DNA replicate hokar equally distribute hota hai.' },
    { q: '6. Stage ka naam batao', a: '(i) Chromosomes spindle equator par move: **Metaphase**. (ii) Centromere split, chromatids separate: **Anaphase** (meiosis me anaphase II). (iii) Homologues ki pairing: **Zygotene** (prophase I). (iv) Crossing over: **Pachytene** (prophase I).' },
    { q: '7. Describe: (a) synapsis (b) bivalent (c) chiasmata (+ diagram)', a: '(a) **Synapsis** = zygotene me homologous chromosomes ka pairing (synaptonemal complex ke saath). (b) **Bivalent (tetrad)** = synapsed homologous pair; 4 chromatids, pachytene me saaf. (c) **Chiasmata** = diplotene me X-shaped crossover sites jahan homologues juden; diakinesis me terminalise. Diagram: Diagrams tab Fig 10.3 (prophase I) dekho — do homologues, crossover point par X.' },
    { q: '8. Plant aur animal me cytokinesis ka difference?', a: 'Animal: plasma membrane me **furrow** — bahar se andar (centripetal) deepen hokar centre me join. Plant: rigid cell wall ki wajah se **cell plate** centre me banta hai aur bahar (centrifugal) badhta hai; cell plate = **middle lamella**. [PW] Phragmoplast; plants me centriole/aster nahi.' },
    { q: '9. Meiosis ke 4 daughter cells equal aur unequal size ke examples?', a: '**Equal**: spermatogenesis (4 equal sperms), plants me microspore tetrad (pollen). **Unequal**: oogenesis — 1 large ovum + 3 small polar bodies.' },
    { q: '10. Anaphase of mitosis aur anaphase I of meiosis me difference?', a: '**Mitosis anaphase**: centromere split, **sister chromatids** separate; har pole par 2n (1 chromatid per chromosome). **Anaphase I**: **homologous chromosomes** separate, **centromere intact**, sister chromatids juden; har pole ko half number (n, 2 chromatids each). Table: Tables tab.' },
    { q: '11. Mitosis aur meiosis ke main differences?', a: 'Tables tab me complete table. Short: mitosis = 1 division, no pairing/crossing over, 2 identical diploid cells, growth/repair; meiosis = 2 divisions, pairing + crossing over, 4 haploid genetically different cells, gametes/spores.' },
    { q: '12. Meiosis ka significance?', a: 'Species ka **chromosome number generation-dar-generation constant** rakhta hai (meiosis half, fertilisation restore). **Genetic variability** badhata hai (crossing over) → **evolution** ke liye variation.' },
    { q: '13. Teacher se discuss: (i) haploid insects/lower plants me division, (ii) higher plants ki haploid cells jo divide nahi karti', a: '(i) **Male honey bee (drone)** haploid hai aur uske cells mitosis se divide karte hain; lower plants (bryophyte/fern gametophyte) me haploid spores/gametophyte mitosis se grow karte hain. (ii) [Extra] Higher plants me mature **gametes** (egg, male gametes) fertilisation tak divide nahi karte; embryo sac ke kuch cells (synergids, antipodals) bhi nahi. Teacher ke saath examples confirm karo.' },
    { q: '14. Kya S phase ke bina mitosis ho sakta hai?', a: '**Nahi** (normally). Bina DNA replication ke chromatids nahi bante; mitosis me daughter cells ko aadha DNA milega aur har division me chromosome number ghatega. [Extra] Meiosis II ek tarah se "S ke bina division" hi hai — par wo meiosis I me bani sister chromatids use karta hai.' },
    { q: '15. Kya cell division ke bina DNA replication ho sakta hai?', a: '**Haan.** [Extra] **Endoreduplication / polyploidy**: DNA replicate hota rehta hai par cell divide nahi hoti — e.g., Drosophila ke salivary gland polytene chromosomes, megakaryocytes (platelets ki mother cells) me DNA multiple copies. Karyokinesis ke bina bhi replication ho sakta hai.' },
    { q: '16. Cell cycle ke har stage me N (chromosomes) aur C (DNA) kaise badalte hain?', a: 'Tables tab ka "N aur C tracker". Mitosis: G₁ 2n,2C → S 2n,4C → G₂/M 2n,4C → daughter 2n,2C. Meiosis: 2n,2C → 2n,4C → after MI n,2C → after MII n,1C.' }
  ];

  CH.link = {
  "intro": "Cell Cycle & Cell Division ko isolated chapter ki tarah mat padho. Yahi process growth, plant meristems, blood-cell renewal, gamete formation aur inheritance ke chromosome-level events ko connect karta hai. Har link mein pehle concept ka bridge samjho, phir us chapter ke relevant point ko recall karo.",
  "map": [
    [
      "Cell theory, nucleus, chromosome, centromere, kinetochore, spindle",
      "Class XI · Ch 8 — Cell: The Unit of Life",
      "Cell organelles aur chromosome structure ko yahan cell division ke stages mein use karte ho."
    ],
    [
      "Nucleotides, histones, tubulin, ATP, enzymes",
      "Class XI · Ch 9 — Biomolecules",
      "DNA copy, chromatin packing, spindle construction aur chromosome movement ke molecular components."
    ],
    [
      "Haploid gametophyte mein mitosis; alternation of generations",
      "Class XI · Ch 3 — Plant Kingdom",
      "Plants ke haploid stages bhi mitosis se grow karte hain; spores meiosis se bante hain."
    ],
    [
      "Meristems, secondary growth, cytokinin",
      "Class XI · Ch 6 / Ch 13 — Anatomy and Plant Growth",
      "Meristematic tissues mitosis se cell number badhate hain; cytokinin cell division promote karta hai."
    ],
    [
      "RBC replacement, megakaryocytes, G₀ heart cells, lymphocytes",
      "Class XI · Ch 15 — Body Fluids and Circulation",
      "Blood cells ki renewal aur megakaryocyte polyploidy cell-cycle concepts ko real physiology se jodti hai."
    ],
    [
      "Meiosis, spermatogenesis, oogenesis, polar bodies",
      "Class XII · Human Reproduction",
      "Meiosis chromosome number half karti hai; male mein 4 equal products aur female mein unequal products."
    ],
    [
      "Microspore/megaspore mother cell, pollen, embryo sac",
      "Class XII · Sexual Reproduction in Flowering Plants",
      "Plant life cycle mein meiosis spores banati hai; haploid gametophyte mitosis se develop hota hai."
    ],
    [
      "Segregation, independent assortment, linkage, nondisjunction",
      "Class XII · Principles of Inheritance and Variation",
      "Meiosis I ke chromosome behaviour se Mendel ke laws aur chromosomal inheritance ka basis samajh aata hai."
    ],
    [
      "DNA replication, nucleosome, bacterial fission",
      "Class XII · Molecular Basis of Inheritance",
      "S phase mein DNA replication ka molecular mechanism; bacteria mein cell cycle eukaryotic G₁/S/G₂/M jaisa nahi."
    ],
    [
      "Uncontrolled division, checkpoints, cancer",
      "Class XII · Human Health and Disease",
      "Cell-cycle regulation fail hone par abnormal proliferation ho sakti hai; fast-dividing normal tissues bhi treatment se affect ho sakte hain."
    ],
    [
      "Genetic variation and natural selection",
      "Class XII · Evolution",
      "Crossing over aur independent assortment meiotic variation banate hain; variation natural selection ka raw material hai."
    ]
  ],
  "cards": [
    {
      "emoji": "🔬",
      "c": "56,189,248",
      "t": "Cell structure → division machinery",
      "links": [
        "Cell: The Unit of Life mein **chromatin, chromosome, centromere aur kinetochore** ki structure padhi thi. Yahan wohi structures mitosis mein functional role play karte hain.",
        "**Spindle fibres microtubules** se bante hain; microtubules ka organising centre animal cells mein centrosome hota hai. Isliye cytoskeleton aur cell division directly linked hain.",
        "Prophase ke end tak nuclear envelope, nucleolus, Golgi aur ER visible nahi rehte; telophase mein nuclear organisation aur organelles dobara establish hote hain.",
        "Plant cytokinesis mein Golgi vesicles cell plate banane mein contribute karte hain; cell plate future separating wall/middle lamella ka base hai."
      ],
      "miss": "Centromere aur kinetochore same structure nahi: centromere chromosome ka region hai; kinetochore us region par spindle attachment complex hai.",
      "think": {
        "q": "Metaphase mein spindle fibre chromosome se exactly kahan attach hota hai?",
        "a": "Kinetochore par. Kinetochore centromere region par assemble hota hai; spindle microtubules yahin attach hokar chromosome ko align aur move karte hain."
      }
    },
    {
      "emoji": "⚗️",
      "c": "34,197,94",
      "t": "Biomolecules → DNA copy and spindle",
      "links": [
        "S phase mein DNA polymerase nucleotides ko jod kar DNA replicate karta hai. Iska result DNA amount 2C se 4C hona hai.",
        "New DNA ko **histone proteins** ke around pack karke nucleosomes/chromatin banaya jaata hai; mitosis mein chromatin condense hota hai.",
        "**Tubulin** microtubules aur spindle fibres ka protein component hai. [PW] G₂ mein mitosis preparation ke dauraan tubulin availability important hai.",
        "Chromosome movement, motor proteins aur ATP-dependent processes se associated hai; recombinase crossing over mein enzyme role play karta hai."
      ],
      "miss": "Histone ka role DNA packaging hai; tubulin ka role microtubule/spindle structure banana. Dono proteins hain, kaam alag.",
      "think": {
        "q": "S phase mein DNA 2C se 4C ho jaata hai—kya histone/chromatin ki zaroorat tabhi padti hai?",
        "a": "Haan, newly replicated DNA ko chromatin mein package karna hota hai. Histones DNA ko nucleosome structure mein organise karte hain."
      }
    },
    {
      "emoji": "🌿",
      "c": "34,197,94",
      "t": "Plant Kingdom → haploid mitosis",
      "links": [
        "Bryophytes ka dominant plant body **haploid gametophyte** hota hai. Spore germinate karke gametophyte banata hai aur gametophyte mitosis se gametes produce karta hai.",
        "Pteridophytes mein heart-shaped **prothallus** haploid gametophyte hai; ye bhi mitosis se grow karta hai aur gametes banata hai.",
        "Higher plants mein spore mother cells meiosis karke microspores/megaspore banati hain; spores haploid gametophyte mein mitosis se develop hote hain."
      ],
      "miss": "Mitosis ko sirf diploid cells ke saath associate mat karo. Plants mein haploid gametophyte bhi mitosis karta hai; male honey bee ek animal exception hai.",
      "think": {
        "q": "Haploid gametophyte mein mitosis ke baad chromosome number kya hota hai?",
        "a": "Haploid hi rehta hai (n → n), kyunki mitosis chromosome-set number conserve karti hai."
      }
    },
    {
      "emoji": "🫀",
      "c": "244,63,94",
      "t": "Body Fluids → cell renewal and G₀",
      "links": [
        "RBCs red bone marrow mein precursor cells ke divisions se banti hain; mature mammalian RBC nucleus lose kar deti hai aur 120 days ke aas-paas remove hoti hai.",
        "Platelets megakaryocytes ke fragments hain. Megakaryocytes mein DNA replication ke baad cell division complete na hone ki wajah se polyploid condition develop ho sakti hai (endomitosis; extra connection).",
        "Heart muscle cells ka renewal limited hai; cell-cycle exit/G₀ ka concept heart cells ke context mein useful hai.",
        "Lymphocytes immune response ke dauraan proliferate kar sakte hain; clonal expansion cell division ka physiological example hai."
      ],
      "miss": "G₀ ka matlab metabolically inactive nahi. Cell active reh sakti hai, lekin proliferate nahi karti.",
      "think": {
        "q": "Platelets fragments hain, toh woh kis large precursor cell se arise karte hain?",
        "a": "Megakaryocyte se. Ye bone marrow ka large cell hota hai jo platelet fragments release karta hai."
      }
    },
    {
      "emoji": "👶",
      "c": "236,72,153",
      "t": "Human Reproduction → equal vs unequal meiotic products",
      "links": [
        "Spermatogenesis mein primary spermatocyte meiosis I aur II karke four haploid spermatids banata hai; cytoplasm broadly equal distribute hota hai.",
        "Oogenesis mein meiotic divisions unequal cytoplasmic division karti hain: ek large ovum aur small polar bodies.",
        "Primary oocyte prophase I ke diplotene/dictyotene stage par arrest ho sakta hai; secondary oocyte metaphase II par arrest rehta hai aur fertilisation ke baad meiosis II complete karta hai."
      ],
      "miss": "Meiosis ke four products hamesha four equal-sized functional gametes nahi hote. Oogenesis mein one ovum + polar bodies bante hain.",
      "think": {
        "q": "Oogenesis mein ek hi large ovum kyun banta hai?",
        "a": "Cytoplasm aur stored resources ek large functional egg mein concentrate hote hain; baaki meiotic products small polar bodies bante hain."
      }
    },
    {
      "emoji": "🧬",
      "c": "56,189,248",
      "t": "Inheritance → Mendel ke laws ka chromosome basis",
      "links": [
        "Law of segregation ka cytological basis meiosis I mein homologous chromosomes ka separation hai—alleles different homologues par hote hain.",
        "Independent assortment ka basis metaphase I mein bivalents ka independent/random orientation hai.",
        "Crossing over prophase I ke pachytene mein non-sister chromatids ke beech hota hai; recombination naye allele combinations banata hai.",
        "Nondisjunction mein chromosomes/chromatids properly separate nahi hote; aneuploid gametes ban sakte hain."
      ],
      "miss": "Anaphase I mein homologous chromosomes separate hote hain, centromeres split nahi hote. Sister chromatids anaphase II mein separate hoti hain.",
      "think": {
        "q": "Mendelian segregation aur independent assortment mein kaunsi meiosis events correspond karti hain?",
        "a": "Segregation—homologues ka anaphase I mein separation; independent assortment—metaphase I par bivalents ki random orientation."
      }
    },
    {
      "emoji": "🧪",
      "c": "34,197,94",
      "t": "Molecular Basis → S phase",
      "links": [
        "S phase ka main event DNA replication hai. Molecular Basis chapter mein semi-conservative replication, DNA polymerase aur leading/lagging strand details milti hain.",
        "Histones DNA ko nucleosome mein package karte hain; DNA + histone complex chromatin banata hai.",
        "Bacteria binary fission se divide karte hain; unmein eukaryotic cell cycle ka classic G₁-S-G₂-M sequence nahi hota."
      ],
      "miss": "Bacterial DNA replication ko eukaryotic S phase kehna technically sahi nahi; S phase eukaryotic cell-cycle terminology hai.",
      "think": {
        "q": "Eukaryotic cell mein DNA replication cell cycle ke kis defined period mein hoti hai?",
        "a": "S phase. Molecular mechanism Molecular Basis of Inheritance mein detail se aata hai."
      }
    },
    {
      "emoji": "🎗️",
      "c": "245,158,11",
      "t": "Human Health → cancer and cell-cycle control",
      "links": [
        "Normal cells division ko growth signals aur checkpoints ke through regulate karti hain. Control fail hone par cells uncontrolled proliferate kar sakti hain.",
        "Chemotherapy/radiotherapy rapidly dividing cells ko target kar sakti hain; hair follicles, gut lining aur bone marrow jaise normal fast-renewing tissues bhi side effects show kar sakte hain. [Extra]"
      ],
      "miss": "Cancer ko sirf 'fast growth' tak reduce mat karo—cell-cycle regulation/checkpoint failure aur abnormal proliferation important concepts hain.",
      "think": {
        "q": "Cancer treatment se hair follicles aur gut lining bhi kyun affect ho sakte hain?",
        "a": "In tissues ki normal cells bhi rapidly divide/renew hoti hain, isliye cell-division-targeting treatment unhe bhi affect kar sakti hai."
      }
    }
  ],
  "missed": [
    {
      "t": "Mitosis vs meiosis",
      "body": "Mitosis: one division, sister chromatids separate, chromosome number conserved. Meiosis: two divisions; meiosis I homologues separate (2n → n), meiosis II sister chromatids separate."
    },
    {
      "t": "S phase vs chromosome number",
      "body": "S phase DNA amount ko double karti hai, chromosome number ko nahi. Chromosome count centromeres se hoti hai."
    },
    {
      "t": "Interphase resting phase nahi",
      "body": "Interphase >95% cycle le sakti hai aur G₁, S, G₂ mein cell metabolically active hoti hai."
    },
    {
      "t": "Meiosis I ke baad",
      "body": "Har cell haploid hoti hai, lekin har chromosome mein abhi two sister chromatids hoti hain—n, 2C."
    }
  ]
};

  window.NCERT_CHAPTERS.push(CH);
  try { delete window.__NC10; } catch (_) { window.__NC10 = null; }
})();
