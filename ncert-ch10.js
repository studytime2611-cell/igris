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
        body: [
          'Saare organisms — sabse bade bhi — **ek single cell** se shuru hote hain (sexually reproducing me **zygote**).',
          '**Growth aur reproduction** cells ki characteristic hai. Har cell **do daughter cells** me divide hoti hai; ye daughter cells khud grow + divide karke **nayi cell population** banati hain — isi se ek cell **millions of cells** ka structure ban jaati hai.',
          'Cell theory: **cells pre-existing cells se hi bante hain** — is process ka naam **cell division**.',
          'Division adult ban jaane par band nahi hota — **poori life** chalta rehta hai (repair, replacement, gametes).',
          '[PW] Growth aur reproduction **well-defined defining features nahi** hain: non-living cheezein bhi **accretion** se grow karti hain (sand dunes, mountains) aur kuch living organisms reproduce nahi karte (**mules, sterile worker bees, infertile couples**).'
        ],
        key: ['Zygote = single cell', 'Cell → 2 daughter cells', 'Cells arise from cells'],
        trick: 'Mitosis me 1 → 2 cells; meiosis me 1 → 4 haploid cells. Dono ka kaam alag: mitosis = growth/repair, meiosis = gametes.',
        alert: 'Growth aur reproduction ko "defining feature" mat samjho (NCERT Ch1 + PW intro): sand dune accretion se badhta hai, mule/sterile bee reproduce nahi karte.'
      },
      {
        id: 's2', c: '56,189,248', emoji: '🔄', t: 'Step 2 · Cell cycle kya hai + coordination',
        body: [
          '**Cell cycle** = wo **sequence of events** jisme cell (i) apna **genome duplicate** karti hai, (ii) baaki **cell constituents synthesise** karti hai, aur (iii) phir **do daughter cells** me divide ho jaati hai.',
          'Teen kaam **coordinated way** me hone chahiye: **cell division, DNA replication, cell growth** — taaki progeny cells ko **intact genome** mile.',
          '**DNA synthesis sirf ek specific stage (S phase)** me hota hai, jabki **cell growth (cytoplasmic increase) continuous** process hai.',
          'Replicated chromosomes **complex series of events** se daughter nuclei me distribute hote hain — ye events khud **genetic control** me hain.',
          '[PW] Replication **high fidelity** se hota hai — **proofreading / error-correcting proteins** galtiyan theek karte hain.'
        ],
        key: ['Genome duplicate', 'DNA synthesis only in S', 'Growth continuous', 'Genetic control'],
        trick: 'Cell cycle = "Copy → Grow → Split". Copy (DNA) sirf S me; Grow hamesha; Split M me.',
        alert: 'NEET 2023, 2016-II, AIPMT 2014: DNA replication = **S phase**. Cytoplasmic growth S tak limited nahi — **continuous** hai.'
      },
      {
        id: 's3', c: '245,158,11', emoji: '⏱️', t: 'Step 3 · Duration + 2 basic phases (Interphase vs M phase)',
        fig: 'f1',
        body: [
          'Typical **eukaryotic cell cycle** = **human cells in culture**: lagbhag **24 hours** me ek division. Duration **organism aur cell type** ke saath badalta hai.',
          '**Yeast ≈ 90 minutes**. [PW] **E. coli ≈ 20 min** (ideal conditions). [PW] Do cell cycles ke beech ka time = **generation time**.',
          'Cell cycle ke **2 basic phases**: **Interphase** aur **M phase (Mitosis phase)**.',
          '**M phase** = actual cell division (mitosis). **Interphase** = do **successive M phases ke beech** ki phase.',
          '24 hr me **division proper sirf ~1 hour** (<5%); **interphase >95%**.',
          '**M phase** nuclear division (**karyokinesis** = daughter chromosomes ka separation) se shuru hota hai aur usually **cytokinesis** (cytoplasm ka division) par khatam.',
          'Interphase ko **"resting phase"** kehte hain, par asal me cell **growth + DNA replication** karke division ki **tayari** kar rahi hoti hai. Interphase = **G1 → S → G2**.'
        ],
        key: ['24 h cycle', 'Yeast 90 min', 'M phase ≈ 1 h', 'Interphase > 95%'],
        trick: '24 : 1 — 24 ghante me sirf 1 ghanta division. Isliye interphase 95%+.',
        alert: 'Interphase naam se "resting" hai par sabse active preparation phase hai. NEET 2023: M phase = **equational division**.'
      },
      {
        id: 's4', c: '56,189,248', emoji: '🌿', t: 'Step 4 · G₁ phase (Gap 1)',
        body: [
          '**G₁** = **mitosis ke baad se DNA replication shuru hone tak** ka interval.',
          'Cell **metabolically active** hai aur **continuously grow** karti hai, par **DNA replicate nahi** karti.',
          'NCERT summary: cell grow karti + normal metabolism; **most organelle duplication** bhi isi phase me.',
          '[PW] **RNA, proteins, ATP, amino acids, nucleotides** ban te hain — aage S phase ke liye (e.g., histone banane ke amino acids).',
          '[PW] G₁ = **decision-making phase**: S phase me bahut energy lagti hai, isliye jab cell division ka decision ban jaata hai to wo **unfavourable conditions** me bhi division continue rakhti hai.',
          '[PW] **Embryonic cells** me G₁ **chhota** hota hai → cell cycle fast.',
          'Jo cells divide nahi karengi wo **G₁ se exit** karke **G₀** me chali jaati hain.'
        ],
        key: ['Mitosis → DNA replication ka gap', 'Metabolically active', 'No DNA replication', 'Organelle duplication'],
        trick: 'G₁ = "Grow" (G for Grow). S = "Synthesise DNA". G₂ = "Gear up for mitosis".',
        alert: 'NEET 2020: G₁ ka sahi statement = **metabolically active, grows, DNA replicate nahi karti** (DNA synthesis = S, nuclear division = M). NEET 2021/2023: G₁ = **interval between mitosis and initiation of DNA replication**.'
      },
      {
        id: 's5', c: '244,63,94', emoji: '🧪', t: 'Step 5 · S phase (Synthesis) — DNA doubles, chromosome nahi',
        body: [
          '**S phase** = **DNA synthesis / replication** ka period. **DNA amount doubles: 2C → 4C**.',
          '**Chromosome number nahi badhta** — G₁ me **2n** tha to S ke baad bhi **2n**; bas har chromosome ke **2 sister chromatids** ban jaate hain.',
          'Animal cells me DNA replication **nucleus** me shuru hota hai aur usi time **centriole cytoplasm me duplicate** hota hai.',
          '[PW] **Histone proteins** isi phase me bante hain (naya DNA turant nucleosome me pack ho sake). **DNA polymerase** active.',
          '[PW] Centriole ki wajah se animal cell division **astral / amphiastral** hai; plant cells me centriole nahi → **anastral**.',
          '**Fruit fly (NEET 2021):** G₁ me 8 chromosomes → S ke baad bhi **8** (chromatids = 16).'
        ],
        key: ['2C → 4C', 'Chromosome no. same (2n)', 'Centriole duplicates', 'Histone synthesis (PW)'],
        trick: 'Chromosome ginti = **centromere ginti**. DNA copies badhne se chromatids badhte hain, centromere nahi. "S = Same chromosomes, double DNA."',
        alert: 'NEET 2021 trap: "S ke baad chromosomes?" = **8 (same)**, 16 nahi (16 = chromatids). AIPMT 2014: S me **DNA doubles**. NEET 2021: centriole **S phase** me duplicate. AIPMT 2005: histone synthesis = **S phase**.'
      },
      {
        id: 's6', c: '139,92,246', emoji: '🔧', t: 'Step 6 · G₂ phase (Gap 2)',
        body: [
          '**G₂** = S phase ke baad aur M phase se pehle.',
          '**Proteins synthesise** hote hain **mitosis ki preparation** me, aur **cytoplasmic growth continue** rehti hai.',
          '[PW] **Tubulin** (spindle fibres ka protein) isi phase me banta hai; **mitochondria / chloroplast** jaise kuch organelles bhi duplicate.',
          'DNA ab **4C** hai — G₂ aur M dono me DNA **4C** rehta hai, jab tak cell divide nahi hoti.',
          '[PW] Jo cell **S phase me enter ho chuki**, wo divide hone ke liye **bound** maani jaati hai (decision G₁ me).'
        ],
        key: ['Proteins for mitosis', 'Tubulin (PW)', 'DNA = 4C', 'Growth continues'],
        trick: 'G₂ me DNA ready (4C), ab spindle ka saaman (tubulin) bana lo → phir M.',
        alert: 'NEET 2024 Re / 2023: G₂ = **proteins synthesised**. AIPMT 2014: DNA **4C** → **G₂ aur M** (G₁ + S nahi). AIPMT 2015: G₂ = **RNA + protein synthesis**.'
      },
      {
        id: 's7', c: '34,197,94', emoji: '😴', t: 'Step 7 · G₀ — quiescent stage',
        body: [
          'Adult animals ke kuch cells **divide hi nahi karte** (e.g., **heart cells**; [PW] **neurons**) aur kai cells **kabhi-kabhi** divide karte hain — jab injury ya cell death se loss replace karna ho.',
          'Jo cells aur divide nahi karte wo **G₁ se exit** karke ek inactive stage **quiescent stage (G₀)** me chale jaate hain.',
          'G₀ me cells **metabolically active** rehte hain par **proliferate nahi** karte — jab tak organism ki zaroorat ke hisaab se **signal** na mile.',
          '[PW] G₀ ka **decision G₁ ke end** me hota hai. [PW] Lining of stomach jaise cells (acid se damage) hafte me kai baar replace hote hain.',
          '**NCERT box:** plants me **apical meristem + lateral cambium** (meristematic tissues) jeevan bhar divide karte hain; baaki cells nahi. Animals me **true meristem nahi**, par kuch tissues (epidermis, gut lining, blood) constantly replace hote hain [Extra: stem cells].'
        ],
        key: ['G₀ = exit from G₁', 'Metabolically active', 'Heart cells, neurons', 'No proliferation'],
        trick: 'G₀ = "Gone from cycle" but alive. Cells "pause" nahi karti — wo cycle se **exit** karti hain (NEET 2019 wording).',
        alert: 'NEET 2023 statement trap: "G₀ me cell metabolically **inactive**" = **galat**. NEET 2019: G₀ cells **exit** the cell cycle. NEET 2017: adult human **nerve cells = G₀**.'
      },
      {
        id: 's8', c: '236,72,153', emoji: '🔢', t: 'Step 8 · Kaun mitosis se divide karta hai? + onion root tip counting',
        body: [
          'Animals me mitosis **diploid somatic cells** me. Exception: **male honey bees (drones)** — haploid cells mitosis se divide hote hain.',
          'Plants me mitotic division **haploid + diploid dono** cells me hota hai.',
          'Haploid cell me mitosis ka plant example (NCERT Ch3 ka idea): **bryophytes ka dominant gametophyte**, **pteridophytes ka prothallus**; spores germinate hokar haploid gametophyte banate hain jo mitosis se gametes banata hai [Extra].',
          '**NCERT box (onion root tip, 2n = 16):** G₁ me **16** chromosomes → S ke baad **16** → M ke baad (har daughter cell me) **16**.',
          'DNA agar M ke baad **2C** hai to: **G₁ = 2C, S ke baad = 4C, G₂ = 4C**.',
          '[Extra] Chromatids: G₁ me 16 (har chromosome 1 chromatid); S/G₂ me 16 chromosomes × 2 = **32 chromatids**.'
        ],
        key: ['Animals: diploid somatic', 'Male honey bee: haploid mitosis', 'Plants: haploid + diploid', 'Onion 2n = 16'],
        trick: 'Haploid + mitosis = "Bee ka drone ya plant ka gametophyte".',
        alert: 'NEET-type counting: chromosomes = centromeres. Onion: 16 → 16 → 16, par DNA 2C → 4C → 4C.'
      },
      {
        id: 's9', c: '244,63,94', emoji: '🧶', t: 'Step 9 · M phase + Prophase',
        fig: 'f2',
        body: [
          '**M phase** = sabse **dramatic period** — lagbhag har cell component ka major reorganisation.',
          'Parent aur progeny cells me **chromosome number same** → mitosis = **equational division**.',
          'Convenience ke liye karyokinesis ke **4 stages**: **Prophase → Metaphase → Anaphase → Telophase**. Ye ek **progressive process** hai — stages ke beech clear-cut lines nahi.',
          '**Prophase** S aur G₂ ke baad aata hai. S/G₂ me naye DNA molecules **intertwined** hote hain; prophase me **chromatin condensation** se ye **untangle** hote hain.',
          'Prophase ke events: (a) chromosomes **compact mitotic chromosomes** ban jaate hain — **2 chromatids, centromere** par juden; (b) **centrosome** (S me duplicate hua) **opposite poles** ki taraf jaata hai; har centrosome se **asters** (microtubules); **2 asters + spindle fibres = mitotic apparatus**.',
          'Prophase ke **end** par cell me **Golgi complex, ER, nucleolus aur nuclear envelope nahi dikhte**.'
        ],
        key: ['Chromatin condensation', '2 chromatids + centromere', 'Centrosomes → poles', 'No Golgi/ER/nucleolus/NE'],
        trick: 'Prophase = "Pack karo": DNA ko pack (condense), saaman (Golgi, ER, nucleolus, envelope) hata do, spindle lagao.',
        alert: 'AIPMT 2011: prophase ke end me Golgi + ER **still visible** = galat. NEET 2022: **homologous chromosomes ki pairing mitosis me kabhi nahi**. NEET 2016: **synapsis** mitosis ka feature nahi. [PW] Chromosomes ke 2 chromatids = **primary constriction (centromere)** par juden.'
      },
      {
        id: 's10', c: '245,158,11', emoji: '🎯', t: 'Step 10 · Metaphase',
        body: [
          '**Nuclear envelope ka complete disintegration** = metaphase ka start → chromosomes cytoplasm me phaile hote hain.',
          '**Condensation complete** — chromosomes microscope me saaf dikhte hain: **morphology padhne ka best stage** (isliye chromosome counting bhi yahin).',
          'Metaphase chromosome = **2 sister chromatids**, **centromere** se bandhe. Centromere ki surface par **kinetochores** (small disc-shaped structures) = **spindle fibres ke attachment sites**.',
          'Saare chromosomes **equator** par aa jaate hain — **ek chromatid** ka kinetochore **ek pole** ke spindle fibre se, **sister chromatid** ka kinetochore **opposite pole** ke fibre se juda.',
          'Equator par alignment ka plane = **metaphase plate**.',
          '[PW] Equator par aane ko **congression / metakinesis** kehte hain; mitosis me plate **single**, meiosis I me **double** (bivalents).'
        ],
        key: ['Nuclear envelope gone', 'Kinetochore = attachment site', 'Metaphase plate', 'Best stage for morphology'],
        trick: 'Metaphase = "Middle": chromosomes Middle (equator) me, Maximum condensed, Morphology study.',
        alert: 'NEET 2022 (incorrect statement): spindle fibres **kinetochore** se jude hote hain, **centromere** se nahi. NEET 2016: spindle fibres → **kinetochore**. AIPMT 2011: chromosomes equator par = **metaphase**.'
      },
      {
        id: 's11', c: '139,92,246', emoji: '✂️', t: 'Step 11 · Anaphase',
        fig: 'f3',
        body: [
          'Metaphase plate par har chromosome **ek saath split** hota hai; **do daughter chromatids** (ab **daughter chromosomes**) **opposite poles** ki taraf chalne lagte hain.',
          'Chalte time **centromere leading edge** par (pole ki taraf) rehta hai aur **arms peeche trailing**. [PW] Anaphasic movement ko **ATP** chahiye.',
          'Key events: **centromeres split + chromatids separate**; **chromatids move to opposite poles**.',
          'Movement ka karan: **kinetochore + spindle fibres** [PW].',
          '[PW] Split ke baad cell me chromosomes (centromeres) ki ginti **temporarily double** ho jaati hai — cytokinesis ke baad har daughter cell wapas original count (2n).'
        ],
        key: ['Centromere splits', 'Chromatids → opposite poles', 'Centromere leads', 'ATP needed (PW)'],
        trick: 'Anaphase = "Apart": sister chromatids Apart. Meiosis I me homologues apart, mitosis me sisters apart.',
        alert: 'NEET 2023 Manipur: centromere split = **anaphase (mitosis)** aur **anaphase II (meiosis)** — anaphase I me nahi. NEET 2021/2023: meiosis me centromere sirf **anaphase II** me divide.'
      },
      {
        id: 's12', c: '34,197,94', emoji: '🏁', t: 'Step 12 · Telophase + Cytokinesis',
        body: [
          '**Telophase** (karyokinesis ka last stage): poles par pahunche chromosomes **decondense** hokar individuality kho dete hain; chromatin material har pole par collect hota hai.',
          'Events: chromosomes poles par cluster; **nuclear envelope** har cluster ke around bante → **2 daughter nuclei**; **nucleolus, Golgi complex, ER reform**. [PW] **Spindle disappear** hota hai; telophase ≈ **reverse of prophase**.',
          '**Cytokinesis** = cytoplasm ka division, jisse cell division complete hota hai.',
          '**Animal cell:** plasma membrane me **furrow** — gradually deepen (**centripetal**, bahar se andar) hokar centre me mil jaata hai.',
          '**Plant cell:** relatively inextensible **cell wall** hai → wall formation **centre se bahar (centrifugal)** badhti hai; pehle simple precursor **cell plate** banta hai = **middle lamella** (do adjacent cells ke walls ke beech). [PW] Phragmoplast; precursor me chhote Golgi/ER parts.',
          'Cytoplasmic division ke time **mitochondria, plastids** dono daughter cells me distribute hote hain.',
          'Kuch organisms me karyokinesis ke baad cytokinesis nahi hota → **multinucleate condition = syncytium** (e.g., **liquid endosperm of coconut**). [PW] Jab cell walls hi nahi hoti to **coenocytic**.'
        ],
        key: ['Reverse of prophase', 'Animal: furrow', 'Plant: cell plate', 'Syncytium: coconut endosperm'],
        trick: 'Animal = "pinch" bahar se andar; Plant = "build" andar se bahar (cell plate).',
        alert: 'NEET 2023: nucleolus + Golgi + ER **telophase me reform** (statement B, D sahi). NCERT Ex. 8: furrow vs cell plate. Syncytium = karyokinesis **bina** cytokinesis.'
      },
      {
        id: 's13', c: '56,189,248', emoji: '💡', t: 'Step 13 · Significance of mitosis',
        body: [
          'Mitosis **usually diploid cells** me; par **kuch lower plants aur social insects** me haploid cells bhi mitosis karte hain.',
          'Result: **diploid daughter cells, identical genetic complement**.',
          '**Growth:** multicellular organism ki growth mitosis se (zygote → adult).',
          '**Nucleo-cytoplasmic ratio:** cell grow karne se ratio bigadta hai; division se ratio **restore** hota hai. [PW] Low N/C ratio division stimulate karta hai.',
          '**Cell repair / replacement:** upper epidermis ke cells, **gut lining**, **blood cells** constantly replace hote hain.',
          '**Plants:** apical + lateral cambium ke mitosis se **life-long growth**. [PW] Leaves, fruits me bhi mitosis.',
          '[PW] Unicellular organisms ka multiplication, wound healing, regeneration (lizard tail). **Uncontrolled mitosis → tumour / cancer**.',
          '[PW] **Amitosis** (direct division): chromosomes + spindle differentiate nahi hote, **nuclear envelope tuta nahi**; nucleus elongate hokar beech me constrict hota hai. Eg: prokaryotes, kuch protozoans, foetal membranes, cartilage.'
        ],
        key: ['Growth', 'Repair', 'Replacement', 'N/C ratio restore', 'Identical diploid cells'],
        trick: 'GRR = Growth, Repair, Replacement. Mitosis ka kaam = same copy banana.',
        alert: 'NEET-style: "Mitosis me daughter cells **genetically identical + diploid**" (PW Q58: dono statements sahi). Mitosis ka significance = growth (**meiosis nahi**).'
      },
      {
        id: 's14', c: '236,72,153', emoji: '🧩', t: 'Step 14 · Meiosis — intro aur key features',
        body: [
          'Sexual reproduction = **2 haploid gametes ka fusion**; gametes **specialised diploid cells** se bante hain.',
          '**Meiosis** = specialised division jo **chromosome number half** karke **haploid daughter cells** banata hai. **Fertilisation** diploid phase **restore** karta hai.',
          'Hota kahan: **gametogenesis** (plants + animals). NEET 2013: meiosis **meiocyte** me.',
          '**Key features:** (1) **do sequential divisions** (meiosis I + II) par **DNA replication sirf ek baar**; (2) Meiosis I **S phase ke baad** (sister chromatids ban chuke) shuru; (3) **homologous chromosomes ka pairing** + non-sister chromatids ke beech **recombination**; (4) end me **4 haploid cells**.',
          'Phases: **Meiosis I** (Prophase I, Metaphase I, Anaphase I, Telophase I) → **Interkinesis** → **Meiosis II** (Prophase II … Telophase II).',
          '[PW] Meiosis I = **reductional division**; Meiosis II = **equational division** (mitosis jaisa).'
        ],
        key: ['2 divisions, 1 replication', 'Homologous pairing', 'Recombination', '4 haploid cells'],
        trick: 'Meiosis = "2 divide, 1 copy": DNA ek baar copy, cell do baar divide → 4 cells, half chromosomes.',
        alert: 'NEET 2022: **meiosis II me S phase nahi** hota. NEET 2026 Re-exam: **Meiosis I mitosis jaisa nahi** — meiosis II mitosis jaisa hai.'
      },
      {
        id: 's15', c: '34,197,94', emoji: '🧵', t: 'Step 15 · Prophase I (1) — Leptotene aur Zygotene',
        body: [
          'Prophase I mitosis ke prophase se **zyada lamba aur complex**. Chromosomal behaviour ke basis par **5 substages**: **Leptotene → Zygotene → Pachytene → Diplotene → Diakinesis**.',
          '**Leptotene:** chromosomes **gradually light microscope me visible** hone lagte hain; compaction poore stage me continue. [PW] Chromosomes **thin thread-like**; **bouquet stage** (telomeres centrosome ki taraf converge).',
          '**Zygotene:** chromosomes **pair** karte hain — ye association = **synapsis**. Paired chromosomes = **homologous chromosomes**.',
          'Zygotene me electron micrograph: synapsis ke saath **synaptonemal complex** banta hai.',
          'Synapsed homologues ka complex = **bivalent** (ya **tetrad**) — pachytene me aur saaf dikhta hai.',
          '[PW] Homologous = size, shape aur gene arrangement same; **ek paternal, ek maternal**.',
          'Pehle do stages **short-lived** hain (pachytene se compare).'
        ],
        key: ['Leptotene: chromosomes visible', 'Zygotene: synapsis', 'Synaptonemal complex forms', 'Bivalent / tetrad'],
        trick: 'Zygotene = "Zip": zipper ki tarah homologues pair. Leptotene = "Lepto = thin" threads.',
        alert: 'NEET 2024: leptotene = chromosomes **gradually visible** (statement true). NEET 2020/2016/AIPMT 2015, 2009: **synapsis = zygotene**. NEET 2013: **bivalent** = synapsed homologous pair.'
      },
      {
        id: 's16', c: '244,63,94', emoji: '🔀', t: 'Step 16 · Prophase I (2) — Pachytene, Diplotene, Diakinesis',
        body: [
          '**Pachytene** (lamba stage): bivalent ke **4 chromatids distinct** → clearly **tetrads**.',
          'Pachytene me **recombination nodules** dikhte hain = **crossing over ki jagah** (**non-sister chromatids of homologous chromosomes** ke beech).',
          '**Crossing over** = 2 homologous chromosomes ke beech genetic material ka exchange; **enzyme-mediated** — enzyme **recombinase**. Result: **recombination**.',
          '**Recombination pachytene ke end tak complete** hota hai; chromosomes crossover sites par linked rehte hain.',
          '**Diplotene:** start = **synaptonemal complex ka dissolution**; recombined homologues bivalent me ek-dusre se **alag hone lagte** hain, sirf crossover sites par juden = **chiasmata (X-shaped)**. Kuch vertebrate **oocytes** me diplotene **months/years** chal sakta hai [PW: dictyotene].',
          '**Diakinesis** (prophase I ka last): **terminalisation of chiasmata**; chromosomes **fully condensed**; **meiotic spindle assemble**; end tak **nucleolus gayab + nuclear envelope tuta** → metaphase me transition.'
        ],
        key: ['Pachytene: crossing over', 'Recombinase', 'Diplotene: SC dissolves + chiasmata', 'Diakinesis: terminalisation'],
        trick: 'Pachy = thick (crossing over), Diplo = double (X chiasmata), Dia-kinesis = "across/move": chiasmata slide to the ends.',
        alert: 'NEET 2024 Re: recombination complete = **end of pachytene** (diplotene trap). NEET 2023 Manipur/2020: SC dissolves in **diplotene**. NEET 2018: homologues separation **begins in diplotene**. NEET 2021: terminalisation = **diakinesis**. 2014/2012/2015: recombinase = **pachytene / prophase I**.'
      },
      {
        id: 's17', c: '56,189,248', emoji: '⚖️', t: 'Step 17 · Metaphase I → Anaphase I → Telophase I → Interkinesis',
        fig: 'f4',
        body: [
          '**Metaphase I:** **bivalents** equatorial plate par align hote hain. Spindle ke opposite poles se microtubules **homologous chromosomes ke kinetochores** se attach. [PW] **Double metaphase plate**.',
          '**Anaphase I:** **homologous chromosomes separate** hote hain, par **sister chromatids centromere par juden rehte hain** (centromere split nahi). [PW] Ise **disjunction** kehte hain; har pole ko **half** chromosome number milta hai.',
          '**Telophase I:** nuclear membrane + nucleolus reappear, **cytokinesis** → **dyad of cells**. Chromosomes thodi dispersion karte hain par **interphase nucleus jitne extended nahi**.',
          '**Interkinesis:** do meiotic divisions ke beech ka stage — **short-lived**; **DNA replication nahi**. [PW] Centriole duplication ya RNA/protein synthesis ho sakta hai.',
          'Interkinesis ke baad **prophase II** = prophase I se **bahut simple**.'
        ],
        key: ['Metaphase I: bivalents', 'Anaphase I: homologues apart', 'Dyad of cells', 'Interkinesis: no DNA replication'],
        trick: 'Anaphase I = "Pairs Apart" (homologues). Centromere intact → chromosome me 2 chromatids still.',
        alert: 'AIPMT 2012 Mains, NEET 2017: homologues alag + sister chromatids centromere par = **anaphase I**. NEET 2023 Manipur: centromere split anaphase I me **nahi**. [PW] chromosome number "half" anaphase I/telophase I me hota hai.'
      },
      {
        id: 's18', c: '245,158,11', emoji: '🔁', t: 'Step 18 · Meiosis II (mitosis jaisa)',
        fig: 'f5',
        body: [
          'Meiosis II **cytokinesis ke turant baad** shuru (usually chromosomes poori tarah elongate hone se pehle). Meiosis I ke **contrast** me ye **normal mitosis jaisa** hai.',
          '**Prophase II:** nuclear membrane **end tak gayab**; chromosomes **dobara compact**. [PW] Prophase II me substages nahi.',
          '**Metaphase II:** chromosomes **equator** par; opposite poles ke microtubules **sister chromatids ke kinetochores** se attach.',
          '**Anaphase II:** **centromere ka simultaneous splitting** → sister chromatids opposite poles par (kinetochore microtubules ke shorten hone se).',
          '**Telophase II:** 2 groups of chromosomes phir **nuclear envelope** me enclose; **cytokinesis** → **tetrad of cells = 4 haploid daughter cells**.',
          'Meiosis II ke liye **koi S phase nahi**.'
        ],
        key: ['Like mitosis', 'Centromere splits in AII', '4 haploid cells', 'No S phase before MII'],
        trick: 'Meiosis I = homologues alag (reduction). Meiosis II = sisters alag (equational, mitosis jaisa).',
        alert: 'NEET 2021/2023: centromere division = **anaphase II**. PW Learning Plus: **2 cells jinme sister chromatids equator par** = metaphase II.'
      },
      {
        id: 's19', c: '139,92,246', emoji: '🌈', t: 'Step 19 · Significance of meiosis + gametes ka size',
        body: [
          'Meiosis se **species ka chromosome number generation-dar-generation conserve** hota hai — paradox: process khud number **half** karta hai, par fertilisation ke baad number restore.',
          'Meiosis **genetic variability** badhata hai (crossing over/recombination se) — **variations evolution ke liye bahut important**.',
          '**NCERT Ex. 9:** 4 daughter cells **equal size** — spermatogenesis (4 sperms), pollen (microspore tetrad) ; **unequal size** — oogenesis (1 bada ovum + 3 chhote polar bodies).',
          '[Extra] Meiosis plants me **spore mother cell** me (microspore/megaspore mother cell); animals me **gamete mother cell (spermatocyte/oocyte)** me.',
          'Life cycle: **meiosis haploid phase** + **fertilisation diploid phase** = alternate.'
        ],
        key: ['Chromosome number conserved', 'Variation', 'Evolution', 'Equal vs unequal gametes'],
        trick: 'Meiosis = "Minus half"; Fertilisation = "Fix it back". Dono saath na ho to number kabhi stable na rahe.',
        alert: 'NEET-style: "Genetic variation ke liye kaun?" = **meiosis (crossing over)**. Mitosis = identical copies, no variation.'
      },
      {
        id: 's20', c: '244,63,94', emoji: '📐', t: 'Step 20 · N aur C tracker (chromosomes vs DNA) — calculation Qs',
        body: [
          'Convention: diploid cell G₁ = **2n chromosomes, 2C DNA**. (**n = chromosome set; C = DNA amount**).',
          '**Mitosis:** G₁ (2n, 2C) → S (2n, 2C→**4C**) → G₂ (2n, 4C) → prophase/metaphase (2n, 4C) → anaphase (centromeres double; cell 4C) → telophase/cytokinesis: **har daughter cell 2n, 2C**.',
          '**Meiosis:** G₁ (2n, 2C) → S (2n, **4C**) → Prophase I / Metaphase I / Anaphase I (2n, 4C) → **telophase I ke baad: n, 2C** (dyad) → Meiosis II → **telophase II ke baad: n, 1C** (4 cells).',
          '**AIPMT 2015:** gamete = **n, C**. Somatic cell S ke baad = **2n, 4C** → **2× chromosomes, 4× DNA**.',
          '**Chromatids:** S ke baad se anaphase tak chromatids = **2 × chromosomes**; anaphase ke baad har chromatid ek chromosome.',
          '**Cell ginti:** n divisions → **2ⁿ cells**. 256 cells = **8 divisions**; 128 cells = **7** [PW]. Beaker puzzle: har minute doubling, 100 mL = 60 min ⇒ 50 mL = **59 min** [PW].',
          '**Meiosis calculations [PW]:** G₂ me DNA = 200 units → telophase II ke baad har cell = **50 units**. Metaphase I me bivalents = **n** (2n = 100 → **50 bivalents**). 8 bivalents ⇒ 2n = 16 ⇒ meiosis I ke baad 8, meiosis II ke baad 8 chromosomes.'
        ],
        key: ['2C → 4C → 2C → 1C', '2n → n', 'Bivalents = n', 'Cells = 2ⁿ'],
        trick: 'C copies ginta hai (DNA), n/2n centromere ginta hai. S me C double, anaphase I/II ke baad n half.',
        alert: 'AIPMT 2014: DNA **4C** → **G₂ + M**. NEET 2021: S ke baad chromosomes **same**. AIPMT 2015: somatic (after S) vs gamete = **2× chromosomes, 4× DNA**.'
      },
      {
        id: 's21', c: '236,72,153', emoji: '🛡️', t: 'Step 21 · [Extra] Regulation — checkpoints, cyclin-CDK, cancer',
        body: [
          '[Extra — NCERT me nahi; PW "Regulation of cell cycle" ko critical concept bolta hai] Cell cycle **checkpoints** se control hota hai: **G₁/S** (restriction point: environment + DNA theek? → S me commit), **G₂/M** (DNA replication complete + damage-free?), **spindle assembly checkpoint** (saare kinetochores spindle se attach hone par hi anaphase).',
          '**Cyclins + CDKs** (cyclin-dependent kinases): cyclin ka level cycle me badhta-ghatta hai; **cyclin–CDK complex** target proteins ko **phosphorylate** karke agla phase trigger karta hai. **MPF** (M-phase promoting factor) = **cyclin B–CDK1**.',
          '**p53** = "guardian of the genome": DNA damage par cycle rokta hai ya **apoptosis**; mutation → **cancer**.',
          '**Cancer** = checkpoints fail, **uncontrolled division**. **Mitogens** (growth factors; plants me cytokinin, auxin) division stimulate karte hain.',
          '**Colchicine** spindle microtubules ko block karta hai → chromosome movement arrest (**metaphase arrest**) — karyotyping me use (PW LP Q21).'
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

  CH.links = {
    intro: 'Cell cycle akela chapter nahi — ye almost har chapter se juda hai. Yahan: (1) dusre chapters se connection, (2) "ye to pata hi nahi tha!" facts, (3) sochne wale sawal. Connections se NEET me "unexpected" Qs bhi easy lagte hain.',
    map: {
      t: '🗺️ Quick map: concept → kahan kahan milta hai',
      c: '56,189,248',
      head: ['Is chapter ka concept', 'Dusre chapter me kahan'],
      rows: [
        ['Nucleus, chromosome, centrosome, microtubules, Golgi, middle lamella', 'Class XI Ch 8 · Cell: The Unit of Life'],
        ['Histones, nucleotides, enzymes, ATP', 'Class XI Ch 9 · Biomolecules'],
        ['Haploid mitosis, alternation of generations', 'Class XI Ch 3 · Plant Kingdom'],
        ['Meristems (apical, cambium) → secondary growth', 'Class XI Ch 6 · Anatomy of Flowering Plants'],
        ['Growth phases, cytokinin, differentiation/dedifferentiation', 'Class XI Ch 13 · Plant Growth and Development'],
        ['RBC/platelets formation, G₀ in heart, lymphocytes', 'Class XI Ch 15 · Body Fluids and Circulation'],
        ['Neurons in G₀', 'Class XI Ch 18 · Neural Control'],
        ['Meiosis in anther/ovule, syncytial endosperm', 'Class XII · Sexual Reproduction in Flowering Plants'],
        ['Spermatogenesis/oogenesis, polar bodies', 'Class XII · Human Reproduction'],
        ['Segregation, independent assortment, linkage, nondisjunction', 'Class XII · Principles of Inheritance and Variation'],
        ['DNA replication, nucleosome/histone, bacteria replication', 'Class XII · Molecular Basis of Inheritance'],
        ['Cancer, chemotherapy, lymphocyte proliferation', 'Class XII · Human Health and Disease'],
        ['Variation → natural selection', 'Class XII · Evolution']
      ]
    },
    connections: [
      { ch: 'Class XI · Ch 8 — Cell: The Unit of Life', emoji: '🔬', c: '56,189,248', points: [
        'Cell theory ka last point = "cells arise from pre-existing cells" — Ch10 usi ka mechanism hai.',
        'Spindle = **microtubules** (cytoskeleton); **centrosome/centriole** = microtubule organising centre.',
        'Chromosome structure (centromere, kinetochore, chromatin) + nucleolus/nuclear envelope jo prophase me gayab, telophase me reform.',
        'Cytokinesis me **Golgi vesicles** + **middle lamella** (plant cell wall layers) = cell plate.',
        'Mitochondria/plastids ka distribution cytokinesis me (semi-autonomous organelles).'
      ], neet: 'Organelle + division mix Qs: "kaun si structure prophase me gayab?" / "spindle kisse bana?"' },
      { ch: 'Class XI · Ch 9 — Biomolecules', emoji: '⚗️', c: '34,197,94', points: [
        'Replication ke liye **nucleotides**; histones (basic proteins) S phase me; **tubulin** G₂ me.',
        'Anaphase me chromosome movement **ATP** leta hai [PW].',
        '**Recombinase** enzyme — crossing over; enzymes = biomolecules jo cycle ko drive karte hain (extra: cyclin–CDK kinases).'
      ], neet: 'Enzyme-based Q: recombinase → pachytene (2012, 2014).' },
      { ch: 'Class XI · Ch 3 — Plant Kingdom', emoji: '🌿', c: '34,197,94', points: [
        'NCERT khud kehta hai: haploid cells me mitosis ke plant examples Ch3 se yaad karo.',
        '**Bryophytes**: dominant haploid gametophyte (mitosis se grow); **pteridophytes**: prothallus; spores meiosis se.',
        '**Zygotic meiosis** (Chlamydomonas), **sporic meiosis** (higher plants), **gametic** (animals/Fucus) — life cycles me meiosis ka location alag.',
        'Haplontic / diplontic / haplo-diplontic life cycles = meiosis + fertilisation ka timing.'
      ], neet: 'PW Q83: zygotic meiosis = Chlamydomonas.' },
      { ch: 'Class XI · Ch 6 aur Ch 13 — Anatomy + Plant Growth', emoji: '🌱', c: '245,158,11', points: [
        '**Meristems** (apical, lateral — vascular cambium, cork cambium) = mitosis ki jagah; secondary growth = lateral meristem ka division.',
        'Growth ke phases: meristematic (mitosis) → elongation → maturation.',
        '**Geometric growth** = repeated mitosis (2ⁿ) — exponential phase.',
        '**Cytokinins** (naam cytokinesis se) division promote karte hain; auxin + cytokinin tissue culture me; **dedifferentiation → meristem → mitosis** (interfascicular cambium).',
        'ABA division/growth inhibit karta hai.'
      ], neet: 'PW Q43: mitogens = cytokinin, auxin, insulin; colchicine mitogen nahi.' },
      { ch: 'Class XI · Ch 15 — Body Fluids and Circulation (tumhara agla/pichla file!)', emoji: '🫀', c: '244,63,94', points: [
        '**RBC** red bone marrow me stem cells ke mitosis se bante hain; mature mammalian RBC me nucleus nahi → **divide nahi kar sakti**; 120 days baad replace.',
        '**Platelets** = megakaryocytes ke fragments; megakaryocyte **polyploid** (DNA replicate par cell divide nahi) — NCERT Ex. 15 ("replication bina division?") ka real example.',
        '**Heart (cardiac) cells** G₀ me — isliye heart attack ke baad damage mostly permanent.',
        'Lymphocytes (B, T) infection par mitosis se **clonal expansion**; blood cancer = WBC ka uncontrolled division.',
        'Lymph/tissue renewal: gut lining, epidermis, blood cells = mitosis ka significance (NCERT).'
      ], neet: 'Dono chapters: "RBC anucleate", "heart cells G₀", "platelets from megakaryocytes".' },
      { ch: 'Class XI · Ch 18 — Neural Control', emoji: '🧠', c: '139,92,246', points: [
        '**Neurons G₀ me** — adult neurons divide nahi karte; isliye nerve damage ka repair limited.',
        'Cell cycle exit = differentiation ka part.'
      ], neet: 'NEET 2017: adult nerve cells G₀ state.' },
      { ch: 'Class XII · Sexual Reproduction in Flowering Plants', emoji: '🌸', c: '236,72,153', points: [
        '**Microspore/megaspore mother cell** = meiocyte (NEET 2013); meiosis → **microspore tetrad** (equal) → pollen; **megaspore** tetrad (3 degenerate).',
        'Microspore **mitosis** → vegetative + generative cell; generative cell mitosis → 2 male gametes.',
        'Megaspore ke **3 free-nuclear mitoses** → 8-nucleate embryo sac (syncytium-jaisa) → cellularisation.',
        '**PEN (3n)** ke free-nuclear divisions → **coconut water** (liquid endosperm = syncytium, NCERT Ch10).'
      ], neet: 'Syncytium = karyokinesis bina cytokinesis → coconut.' },
      { ch: 'Class XII · Human Reproduction', emoji: '👶', c: '244,63,94', points: [
        '**Spermatogonia mitosis** se multiply → primary spermatocyte (meiosis I) → 2 secondary → meiosis II → **4 equal spermatids**.',
        '**Oogonia** foetal life me mitosis; **primary oocyte prophase I (diplotene/dictyotene)** me ruka hota hai puberty tak.',
        '**Secondary oocyte metaphase II** me ruka rehta hai — meiosis II **sperm entry ke baad** complete.',
        '1 ovum + 3 polar bodies = **unequal** division (NCERT Ex. 9).'
      ], neet: 'Diplotene "months or years" (NCERT) = oocyte arrest.' },
      { ch: 'Class XII · Principles of Inheritance and Variation', emoji: '🧬', c: '56,189,248', points: [
        'Mendel ka **segregation** = anaphase I me homologues ka alag hona (PW Q84).',
        '**Independent assortment** = metaphase I me bivalents ka random orientation.',
        '**Crossing over** → recombination, linkage break; gene mapping.',
        '**Nondisjunction** (anaphase I/II galti) → Down (21), Klinefelter (XXY), Turner (XO).'
      ], neet: 'Meiosis stage ↔ genetics law matching Qs.' },
      { ch: 'Class XII · Molecular Basis of Inheritance', emoji: '🧪', c: '34,197,94', points: [
        '**Semi-conservative DNA replication** = S phase ka molecular detail; **DNA polymerase** active S me (PW Q15).',
        '**Histones + nucleosome** → chromatin → condensation prophase me.',
        '**Bacteria**: replication fission se pehle; E. coli ~20 min (PW).',
        'Meselson–Stahl: cell generations ke across 15N → 14N DNA.'
      ], neet: 'NEET 2017: bacterial DNA replication prior to fission.' },
      { ch: 'Class XII · Human Health and Disease', emoji: '🎗️', c: '245,158,11', points: [
        '**Cancer** = uncontrolled cell division (PW Q9); loss of contact inhibition; metastasis.',
        '**Chemotherapy/radiotherapy** dividing cells ko target karti hai → side effects jahan cells jaldi divide hoti hain: hair follicles, gut lining, bone marrow.',
        'Carcinogens (physical/chemical/viral) DNA damage → checkpoints fail [Extra].'
      ], neet: 'Cancer ke Qs me "oncogene / checkpoints" concept.' },
      { ch: 'Class XII · Evolution', emoji: '🦎', c: '139,92,246', points: [
        'NCERT Ch10: "variations are very important for evolution" — variation ka source = **meiosis (crossing over + assortment)** + mutation.',
        'Mitosis variation nahi deta (clone); asexual species me variation kam.'
      ], neet: 'Variation ka cell-level source = meiosis.' },
      { ch: 'Class XI · Ch 1 aur Ch 2 — Living World + Biological Classification', emoji: '🌍', c: '34,197,94', points: [
        'Ch1: growth/reproduction defining nahi (accretion, mules, sterile bees) — Ch10 intro isi se juda.',
        'Prokaryotes: **binary fission / amitosis**, no mitosis; yeast cycle 90 min; E. coli 20 min.',
        'Fungi: **coenocytic hyphae** (aseptate) = karyokinesis bina cytokinesis ki natural example [Extra].',
        'Fungi/Protista: dikaryon, karyogamy, zygotic meiosis (Chlamydomonas, many fungi).'
      ], neet: 'Prokaryote vs eukaryote division Qs.' }
    ],
    wow: [
      { emoji: '🧓', c: '244,63,94', t: 'Heart cells ki "second chance" bahut kam', body: 'Adult heart cells (G₀) ka renewal bahut kam hota hai — isliye heart attack ke baad damaged muscle ki jagah mostly scar ban jaata hai. Kuch organs (gut lining) har kuch din me poori tarah replace ho jaate hain.' },
      { emoji: '🩸', c: '236,72,153', t: 'Platelets ki mother cell "divide kiye bina" bahut DNA rakhti hai', body: 'Megakaryocyte me DNA baar-baar replicate hota hai par cell divide nahi hoti (endomitosis) — isliye ek giant polyploid cell se hazaron platelets (cell fragments) nikalte hain. NCERT Ex. 15 ka answer yahi hai!' },
      { emoji: '🥚', c: '245,158,11', t: 'Egg cell prophase I me saalon rukti hai', body: 'Girl baby ke ovary me primary oocytes foetal life me hi prophase I (diplotene) tak pahunch kar ruk jaate hain — puberty tak, aur kuch oocytes 40–50 saal tak. Meiosis II to sperm entry ke baad hi complete hota hai. NCERT: "diplotene months or years".' },
      { emoji: '🎲', c: '56,189,248', t: '23 pairs = 80 lakh+ combinations', body: 'Sirf metaphase I me bivalents ke random orientation se ek insaan 2²³ ≈ 83 lakh alag gametes bana sakta hai — crossing over alag se. Do parents ke gametes milao: 2⁴⁶ ≈ 70 trillion combinations!' },
      { emoji: '🥥', c: '34,197,94', t: 'Coconut water = ek giant syncytium', body: 'Tender coconut ka paani **liquid (free-nuclear) endosperm** hai — ek cell me hazaron nuclei, cytokinesis nahi hua. Jab cell walls ban jaati hain to white malai (cellular endosperm) banti hai.' },
      { emoji: '🐝', c: '245,158,11', t: 'Drone bee ka "baap" nahi hota', body: 'Male honey bee **unfertilised egg** se banta hai — haploid. Uske cells mitosis se divide hote hain (NCERT). Drone ka **maternal grandfather** (queen ka mate) hota hai par **father nahi**! Sperms bhi modified division se bante hain (meiosis jaisa halving nahi, kyunki already haploid) [Extra].' },
      { emoji: '🔁', c: '56,189,248', t: 'Beaker puzzle = exponential growth', body: 'Har minute double hone wale cell se 100 mL beaker 60 min me bhare to 50 mL 59 min me! Last minute me hi aadha jump. Cancer/bacteria ki growth ka ye hi intuition (PW Multiconcept Q1).' },
      { emoji: '🍉', c: '34,197,94', t: 'Seedless watermelon meiosis fail hone se', body: '[Extra] Triploid (3n) plant me 3 homologous chromosomes pair ho nahi paate → meiosis galat → viable gametes/seeds nahi. Colchicine se tetraploid banate hain, phir diploid se cross → triploid seedless fruit.' },
      { emoji: '💊', c: '244,63,94', t: 'Chemotherapy se baal kyun jhadte hain?', body: 'Chemo drugs fast-dividing cells ko maarte hain (cancer cells). Hair follicle, gut lining aur bone marrow cells bhi tez divide hote hain — isliye hair loss, nausea, low blood count. Taxol, vinca alkaloids spindle microtubules par kaam karte hain (colchicine jaise) [Extra].' },
      { emoji: '🦠', c: '139,92,246', t: 'E. coli 20 min me divide, par replication usse bhi lamba', body: '[Extra] E. coli chromosome replicate hone me ~40 min lagta hai, phir bhi 20 min me divide hota hai — kyunki naya round purane round khatam hone se pehle hi start ho jaata hai (multifork replication). Eukaryotes me replication/ division ek hi baar tight control me.' },
      { emoji: '🧫', c: '236,72,153', t: 'HeLa — 1951 se lab me divide ho rahe cells', body: '[Extra] Human cells in culture ka NCERT example! HeLa cell line 1951 se alag-alag labs me roz divide ho rahi hai (cancer cells me checkpoints/telomerase deregulated). Normal somatic cells limited divisions (Hayflick limit ~50) ke baad ruk jaate hain.' },
      { emoji: '🌱', c: '34,197,94', t: 'Cytokinin ka naam cytokinesis se', body: 'Pehla cytokinin (kinetin) cell division promote karne wale factor ki talaash me mila — naam hi **cyto-kin(esis)** se. Plant tissue culture me auxin + cytokinin ke ratio se callus division/organ formation control hota hai [Ch13 link].' }
    ],
    think: [
      { q: 'Agar meiosis II se pehle bhi S phase hota to kya hota?', a: 'DNA phir double ho jaata → gametes me bahut zyada DNA (chromatids) aur har generation me DNA load badhta; chromosome number half ka maqsad (conservation) fail hota. Isliye meiosis II me S phase nahi.' },
      { q: 'Mature RBC aur neuron divide kyun nahi karte?', a: 'RBC me nucleus nahi (DNA hi nahi). Neurons differentiated hain aur G₀ me chale gaye — cell cycle se exit. (G₀ me cell metabolically active rehti hai.)' },
      { q: 'Colchicine S phase me daalein to kya hoga?', a: 'S phase complete ho jaayega (DNA replicate), cell G₂ aur prophase/metaphase tak pahunchegi par spindle na banne se anaphase nahi → **metaphase arrest**; cells 2n, 4C ke saath accumulate. Isi se karyotyping karte hain.' },
      { q: 'Cell me 200 DNA units G₂ me hain. Meiosis II ke baad har cell me?', a: '200 → (meiosis I) 100 → (meiosis II) **50** per cell. (4 cells × 50 = 200 total.)' },
      { q: 'Anaphase I me centromere split ho jaye (galti se) to?', a: 'Sister chromatids bhi alag ho jaayenge → meiosis I ka reduction concept toot jaata hai, chromosomes ka imbalance/aneuploidy. Isliye NEET: anaphase I me centromere split nahi.' },
      { q: 'Heart cells G₀ me hain to wo "metabolically dead" hain?', a: 'Nahi — G₀ me cells metabolically **active** hoti hain (NEET 2023 trap). Sirf proliferate nahi karti.' }
    ]
  };

  window.NCERT_CHAPTERS.push(CH);
  try { delete window.__NC10; } catch (_) { window.__NC10 = null; }
})();
