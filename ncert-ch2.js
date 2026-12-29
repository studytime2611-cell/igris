/* NCERT Lab · Class XI Biology · Chapter 2 · Biological Classification
   Saath me chahiye: ncert-img-2.js (same folder). */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];
  /* images apne aap load */
  if (typeof document !== 'undefined' && !window.NCERT_B2_IMG) {
    var me = document.currentScript, sc = document.createElement('script');
    sc.src = me && me.src ? me.src.replace(/ncert-ch2\.js/, 'ncert-img-2.js') : 'ncert-img-2.js';
    (document.head || document.documentElement).appendChild(sc);
  }
  var CH = {
    id: 'bio-11-2', subject: 'Biology', cls: 'XI', no: 2,
    unit: 'Diversity in the Living World',
    title: 'Biological Classification', emoji: '🦠', c: '34,197,94',
    lead: 'Do kingdom se paanch kingdom tak. Flow: **history → Monera → Protista → Fungi → Plantae/Animalia → virus, viroid, prion, lichen**.',
    weight: 'PW blueprint (2020–2026): 13 sawal — Easy 6, Medium 6, Hard 1. Focus: **Five kingdom, Fungi, Monera, prion, lichen**.',
    _end: 1
  };
  function S(id, c, emoji, t, body, key, trick, alert, cyu, extra) {
    var o = { id: id, c: c, emoji: emoji, t: t, body: body, key: key, trick: trick, alert: alert, cyu: cyu.map(function (x) { return { q: x[0], a: x[1] }; }) };
    for (var k in (extra || {})) o[k] = extra[k];
    return o;
  }
  var G = '34,197,94', B = '56,189,248', A = '245,158,11', P = '168,85,247', R = '244,63,94', E = '16,185,129', K = '236,72,153';
  CH.steps = [
    S('s1', G, '🗺️', 'Step 1 · Classification ki kahani — Aristotle se Linnaeus tak', [
      'Sabhyata ki shuruaat se hi insaan jeevon ko classify karta aa raha hai — pehle **scientific criteria se nahi**, balki **apne use** ke liye: food, shelter, clothing.',
      '**Aristotle** — sabse pehla **scientific basis** try kiya. **Simple morphological characters** use kiye.',
      'Plants ko 3 me baanta: **Trees · Shrubs · Herbs**.',
      'Animals ko 2 me: **red blood wale** aur **bina red blood wale**.',
      '**Linnaeus** ke time **Two Kingdom system** aaya: **Plantae** aur **Animalia**.',
      'Isme farak **nahi** kiya gaya: (1) **prokaryote vs eukaryote**, (2) **unicellular vs multicellular**, (3) **photosynthetic (green algae) vs non-photosynthetic (fungi)**.',
      'System aasaan tha, par **bahut saare organisms dono me se kisi me fit nahi** hote the → **inadequate**.',
      'Isliye gross morphology ke saath naye characters jode gaye: **cell structure, wall ka nature, mode of nutrition, habitat, reproduction, evolutionary relationships**.'
    ], ['Aristotle → morphology', 'Trees, shrubs, herbs', 'Red blood / no red blood', 'Linnaeus → 2 kingdoms'],
    'Aristotle = **“3 plant, 2 animal”** (TSH + blood). Linnaeus = **2 kingdom**.',
    'Trees/shrubs/herbs **Aristotle** ka hai, Linnaeus ka nahi.',
    [['Two kingdom system ki 3 kamiyan?', 'Prokaryote–eukaryote, unicellular–multicellular, photosynthetic–non-photosynthetic me farak nahi.'], ['Aristotle ne animals kis basis par baante?', '**Red blood** hona ya na hona.']], { link: 'l1' }),

    S('s2', B, '👑', 'Step 2 · Whittaker ke Five Kingdoms (1969) + Table 2.1', [
      '**R.H. Whittaker (1969)** → **Monera, Protista, Fungi, Plantae, Animalia**.',
      '5 criteria: **cell structure · body organisation · mode of nutrition · reproduction · phylogenetic relationships**.',
      '**Cell type:** sirf **Monera prokaryotic**; baaki 4 eukaryotic.',
      '**Cell wall:** Monera = **non-cellulosic (polysaccharide + amino acid)**; Protista = kuch me; Fungi = **chitin**; Plantae = **cellulose**; Animalia = **absent**.',
      '**Nuclear membrane:** sirf Monera me absent.',
      '**Body organisation:** Monera = cellular; Protista = cellular; Fungi = **multicellular / loose tissue**; Plantae = tissue/organ; Animalia = tissue/organ/**organ system**.',
      '**Nutrition:** Monera = autotrophic (chemo + photo) aur heterotrophic (sapro/parasitic); Protista = photo + hetero; Fungi = **heterotrophic (sapro/parasitic)**; Plantae = photosynthetic; Animalia = holozoic / saprophytic etc.',
      '**Three domain system:** Monera ko **2 domains** me toda, baaki eukaryotic kingdoms **teesre domain** me → is tarah **six kingdom classification**.',
      '[Extra] Carl Woese ke domains: **Archaea, Bacteria, Eukarya** (16S rRNA ke basis par).'
    ], ['Whittaker 1969', '5 criteria', 'Monera = only prokaryote', '3 domain → 6 kingdom'],
    'Criteria yaad karo: **“C-B-M-R-P”** — Cell, Body, Mode of nutrition, Reproduction, Phylogeny.',
    '**Habitat aur flagella** Whittaker ke main criteria me **nahi** hain (NEET 2026).',
    [['Kis kingdom me organ system level hai?', '**Animalia**.'], ['Monera ki cell wall kis se bani?', '**Polysaccharide + amino acid** (non-cellulosic).']], { fig: 'f1', viz: true }),

    S('s3', E, '🔀', 'Step 3 · Criteria badla → grouping badli', [
      'Pehle **bacteria, blue green algae, fungi, mosses, ferns, gymnosperms, angiosperms** sab **“Plants”** me the — common baat: **cell wall**.',
      'Problem 1: **prokaryotic** bacteria aur cyanobacteria **eukaryotes** ke saath rakh diye.',
      'Problem 2: **unicellular** (Chlamydomonas) aur **multicellular** (Spirogyra) dono algae me saath.',
      'Problem 3: **heterotrophic fungi (chitin wall)** aur **autotrophic green plants (cellulose wall)** me farak nahi.',
      'Solution: Fungi → **alag Kingdom Fungi**; saare prokaryotes → **Monera**; unicellular eukaryotes → **Protista**.',
      'Protista ne **Chlamydomonas, Chlorella** (pehle algae/plants; wall hai) ko **Paramoecium, Amoeba** (pehle animals; wall nahi) ke saath rakh diya.',
      'Lesson: criteria badalne se classification badalti hai, aur **future me bhi badlegi**.',
      'Goal: **phylogenetic** classification — sirf morphology/physiology/reproduction nahi, **evolutionary relationship** bhi.'
    ], ['Cell wall = old “Plants”', 'Fungi alag: chitin', 'Protista = unicellular eukaryote', 'Phylogenetic'],
    '**“CC-PA”** Protista me saath aaye: **C**hlamydomonas, **C**hlorella, **P**aramoecium, **A**moeba.',
    'Spirogyra **Protista me nahi** — woh multicellular alga hai (Plantae).',
    [['Fungi ko plants se alag kyun kiya?', 'Heterotrophic nutrition + **chitin** wall (plants: autotrophic + cellulose).'], ['Phylogenetic classification ka matlab?', 'Evolutionary relationships par based.']], { fig: 'f9' }),

    S('s4', A, '🦠', 'Step 4 · Kingdom Monera — bacteria: shapes, habitat, nutrition', [
      '**Bacteria hi Monera ke sole members** hain.',
      '**Most abundant micro-organisms** — ek mutthi mitti me **hundreds** of bacteria.',
      'Extreme habitats bhi: **hot springs, deserts, snow, deep oceans**. Bahut se **parasite** ke roop me doosre organisms par/andar.',
      '**4 shapes:** **Coccus** (spherical) · **Bacillus** (rod) · **Vibrium** (comma) · **Spirillum** (spiral).',
      'Plurals: cocci, bacilli, vibrio, spirilla.',
      '**Structure bahut simple, behaviour bahut complex**.',
      'Saare organisms me bacteria ki **metabolic diversity sabse zyada**.',
      'Autotrophs: **photosynthetic** ya **chemosynthetic** (inorganic substrates se food).',
      '**Vast majority heterotrophs** — doosre organisms ya dead organic matter par depend.'
    ], ['4 shapes', 'Most extensive metabolic diversity', 'Majority heterotrophic', 'Sole members of Monera'],
    '**“CBVS”** = Cocci (gol), Bacilli (rod), Vibrio (comma), Spirilla (spiral).',
    'Vibrium = **comma**, Spirillum = **spiral**. Match-the-list me yahi ulta karte hain.',
    [['Nutritional diversity sabse zyada kis me?', '**Monera (bacteria)**.'], ['Comma shaped bacterium?', '**Vibrio**.']], { fig: 'f2', viz: true }),

    S('s5', R, '🌋', 'Step 5 · Archaebacteria — extreme ke khiladi', [
      'Sabse **harsh habitats** me rehte hain:',
      '🧂 **Halophiles** → extreme salty areas.',
      '♨️ **Thermoacidophiles** → hot springs.',
      '💨 **Methanogens** → marshy areas.',
      'Farak: inka **cell wall structure alag** hai — isi wajah se extreme conditions me survive karte hain.',
      '**Methanogens** ruminants (**cows, buffaloes**) ke **gut** me hote hain aur unke **dung se methane (biogas)** banate hain.',
      '[Extra] Cell membrane lipids bhi alag (branched, ether-linked) — AIPMT 2014 me “cell membrane structure” answer tha.'
    ], ['Halophile = salt', 'Thermoacidophile = hot spring', 'Methanogen = marsh + gut', 'Different cell wall'],
    '**Halo**=namak, **Thermo**=garmi, **Methano**=gas.',
    'Biogas **methanogens** (archaebacteria) banate hain, eubacteria nahi.',
    [['Archaebacteria extreme me kaise bachte hain?', '**Alag cell wall structure**.'], ['Archaebacteria ke 2 economic use?', 'Dung se **biogas**; ruminant gut me methanogenesis / sewage treatment [Extra].']], {}),

    S('s6', E, '🧫', 'Step 6 · Eubacteria — cyanobacteria, chemosynthetic, heterotrophic', [
      '**Eubacteria = “true bacteria”**: **rigid cell wall**; motile ho to **flagellum**.',
      '**Cyanobacteria (blue-green algae)**: **chlorophyll a** (green plants jaisa), **photosynthetic autotrophs**.',
      'Form: **unicellular, colonial ya filamentous**; freshwater, marine ya terrestrial. Colony ke around **gelatinous sheath**.',
      'Polluted water me **blooms** banate hain.',
      'Kuch **heterocysts** (specialised cells) me **atmospheric N₂ fix** karte hain — **Nostoc, Anabaena**.',
      '**Chemosynthetic autotrophs**: **nitrates, nitrites, ammonia** oxidise karke energy se **ATP** banate hain → **N, P, Fe, S recycling** me badi role.',
      '**Heterotrophic bacteria** — sabse abundant; majority **decomposers**.',
      'Fayde: **curd** banana, **antibiotics**, legume roots me **N₂ fixation**.',
      'Nuksaan (pathogens): **cholera, typhoid, tetanus, citrus canker**.'
    ], ['Cyanobacteria: Chl a', 'Heterocyst = N₂ fix', 'Chemoautotroph → ATP', '4 diseases'],
    'Diseases: **“CTTC”** — Cholera, Typhoid, Tetanus, Citrus canker.',
    'BGA **algae nahi, prokaryote** (Monera). N₂ fixation **heterocyst** me, “sheath cell” me nahi.',
    [['Heterotrophic bacteria ke 2 economic use?', 'Curd, antibiotics, legume N₂ fixation, decomposition.'], ['Citrus canker kisse hota hai?', '**Bacteria** se.']], { fig: 'f3', viz: true }),

    S('s7', A, '✂️', 'Step 7 · Bacterial reproduction + Mycoplasma', [
      'Bacteria mainly **fission** se reproduce karte hain.',
      '**Unfavourable conditions** me **spores** banate hain.',
      '**Primitive sexual reproduction**: ek bacterium se doosre me **DNA transfer**.',
      '[Extra] DNA transfer ke 3 tareeke: **transformation, transduction, conjugation**.',
      '**Mycoplasma**: **cell wall bilkul nahi**.',
      '**Smallest living cells** known; **oxygen ke bina** survive.',
      'Bahut se mycoplasma **animals aur plants me pathogen**.',
      '[Extra] Wall nahi → shape badalti (**pleomorphic**), **penicillin ka asar nahi**, 1 µm se chhote filter se nikal jaate hain (NEET 2022).'
    ], ['Fission', 'Spores = unfavourable', 'Mycoplasma: no wall', 'Smallest cell'],
    'Mycoplasma = **“No wall, No O₂, No size”**.',
    'Mycoplasma **Monera** me hai, virus nahi. Penicillin wall par kaam karta hai, isliye bekaar.',
    [['Smallest living cell?', '**Mycoplasma**.'], ['Penicillin Mycoplasma par kyun fail?', 'Cell wall hai hi nahi.']], { fig: 'f4' }),

    S('s8', B, '💎', 'Step 8 · Kingdom Protista + Chrysophytes (diatoms, desmids)', [
      '**Saare single-celled eukaryotes** = Protista. Boundaries **well defined nahi** — ek biologist ka “photosynthetic protist” doosre ka “plant”.',
      '5 groups: **Chrysophytes, Dinoflagellates, Euglenoids, Slime moulds, Protozoans**.',
      'Mainly **aquatic**. Plants, animals, fungi ke saath **link**.',
      'Well-defined **nucleus + membrane-bound organelles**; kuch me **flagella/cilia**.',
      'Reproduction: asexual + sexual (**cell fusion → zygote**).',
      '**Chrysophytes** = **diatoms + golden algae (desmids)**; fresh + marine; microscopic, **plankton** (passively float); mostly photosynthetic.',
      'Diatom wall = **2 thin overlapping shells**, **soap box** jaisa fit.',
      'Wall me **silica** → **indestructible**.',
      'Arbon saalon ka jamaav = **diatomaceous earth** → gritty → **polishing, oil aur syrup filtration**.',
      'Diatoms **oceans ke chief producers**.'
    ], ['5 groups', 'Soap box shells', 'Silica = indestructible', 'Chief producers'],
    '**“CDESP”** — Chrysophytes, Dinoflagellates, Euglenoids, Slime moulds, Protozoans.',
    'Diatom wall **easily destructible** likha ho to **galat** (NEET 2016).',
    [['Diatomaceous earth ke use?', 'Polishing, filtration of oils and syrups.'], ['Ocean ke chief producers?', '**Diatoms**.']], { fig: 'f5', viz: true }),

    S('s9', R, '🌊', 'Step 9 · Dinoflagellates aur Euglenoids', [
      '**Dinoflagellates**: mostly **marine, photosynthetic**.',
      'Pigment ke hisaab se **yellow, green, brown, blue, red**.',
      'Cell wall par **stiff cellulose plates**.',
      '**2 flagella**: ek **longitudinal**, ek **transverse** (plates ke beech furrow me).',
      '**Red tide**: **Gonyaulax** tezi se multiply → samundar laal → **toxins** se fish jaise marine animals mar sakte hain.',
      '**Euglenoids**: mostly **fresh water, stagnant**.',
      'Cell wall nahi — **pellicle** (protein rich) → body **flexible**.',
      '**2 flagella: ek chhota, ek lamba**.',
      'Sunlight me **photosynthetic**; andhere me chhote organisms kha kar **heterotroph**.',
      'Pigments **higher plants jaise identical**. Example: **Euglena**.'
    ], ['Gonyaulax → red tide', 'Cellulose plates', 'Pellicle = protein', 'Euglena = mixotroph'],
    '**Dino = Do flagella, Do direction**. **Eugle = pellicle + pigment plant jaisa**.',
    'Pellicle **protein** ka hai, cellulose ka nahi.',
    [['Red tide kisse?', '**Red dinoflagellates (Gonyaulax)** ki rapid multiplication.'], ['Euglena ko plant-animal link kyun?', 'Light me autotroph, dark me heterotroph.']], { fig: 'f6', viz: true }),

    S('s10', P, '🍮', 'Step 10 · Slime moulds', [
      '**Saprophytic protists**.',
      'Body decaying **twigs aur leaves** par chalti hai, organic material **engulf** karti hai.',
      '**Suitable conditions** → aggregation = **plasmodium** — kai **feet** tak phail sakta hai.',
      '**Unfavourable conditions** → plasmodium **fruiting bodies** banata hai jinke tips par **spores**.',
      'Spores par **true wall**, bahut **resistant**, **kai saal** zinda.',
      'Dispersal **air currents** se.',
      'Ulti baat yaad rakho: **vegetative body par wall nahi, spores par true wall**.'
    ], ['Saprophytic', 'Plasmodium = good time', 'Fruiting body = bad time', 'Spores: true wall, air'],
    '**“Khush = Phailo (plasmodium), Dukhi = Spore banao”**.',
    'Slime mould ka **plasmodium** ≠ malaria wala **Plasmodium**. Aur slime mould **Protista** me, fungi me nahi.',
    [['Slime mould spores ki khaasiyat?', 'True walls, extremely resistant, air se dispersal.'], ['Plasmodium kab banta hai?', 'Suitable conditions me.']], { viz: true }),

    S('s11', K, '🔬', 'Step 11 · Protozoans — 4 groups', [
      'Sab **heterotrophs** — **predators ya parasites**. Animals ke **primitive relatives** maane jaate hain.',
      '**1. Amoeboid**: fresh water, sea water, moist soil. **Pseudopodia** se chalna + prey pakadna (**Amoeba**). Marine forms par **silica shells**. **Entamoeba** parasite.',
      '**2. Flagellated**: free-living ya parasitic; **flagella**. **Trypanosoma** → **sleeping sickness**.',
      '**3. Ciliated**: aquatic, **thousands of cilia**, actively moving. **Gullet** (cavity) bahar khulti hai; cilia food-wala paani gullet me dhakelte hain. **Paramoecium**.',
      '**4. Sporozoans**: life cycle me **infectious spore-like stage**. **Plasmodium** → **malaria**.',
      '[Extra] Paramoecium me 2 nuclei (macro + micro) — NEET 2018 ka “two types of nuclei”.'
    ], ['Amoeboid: pseudopodia', 'Trypanosoma: flagella', 'Paramoecium: cilia + gullet', 'Plasmodium: spore stage'],
    '**“AFCS”** → Amoeba · Trypano (flagella) · Paramoecium (cilia) · Plasmodium (spore).',
    'Sporozoans ka pehchan **pseudopodia nahi** (NEET 2018 wrong statement).',
    [['Sleeping sickness?', '**Trypanosoma**.'], ['Gullet kis me?', '**Paramoecium**.']], { fig: 'f6', viz: true }),

    S('s12', E, '🍄', 'Step 12 · Kingdom Fungi — structure aur nutrition', [
      '**Heterotrophic** organisms; morphology aur habitat me bahut diversity.',
      'Examples: bread/rotten fruit ki fungi, **mushroom, toadstool**; mustard leaf par **white spots** (parasitic fungus).',
      '**Yeast** → bread, beer. **Puccinia** → wheat rust. **Penicillium** → antibiotic.',
      '**Cosmopolitan**; **warm + humid** jagah pasand (isliye khana fridge me).',
      '**Yeast unicellular**; baaki **filamentous**.',
      'Thread = **hypha**; hyphae ka network = **mycelium**.',
      '**Coenocytic hyphae**: continuous tube, **multinucleate**. Doosre me **septa** (cross walls).',
      'Cell wall: **chitin + polysaccharides**.',
      '**Saprophytes** (dead substrate se soluble organic matter absorb), **parasites** (living par), **symbionts** — algae ke saath **lichen**, roots ke saath **mycorrhiza**.'
    ], ['Chitin wall', 'Hypha → mycelium', 'Coenocytic vs septate', 'Lichen + mycorrhiza'],
    '**Lichen = Alga**, **Mycorrhiza = Root** (rhiza = root).',
    'Saare fungi filamentous **nahi** — yeast unicellular (NEET 2019).',
    [['Coenocytic hypha?', 'Bina septa ki multinucleate continuous tube.'], ['Mycorrhiza kya?', 'Fungus + higher plant ki roots ka symbiosis.']], { fig: 'f7' }),

    S('s13', P, '🔁', 'Step 13 · Fungal reproduction + dikaryophase', [
      '**Vegetative**: **fragmentation, fission, budding**.',
      '**Asexual spores**: **conidia, sporangiospores, zoospores**.',
      '**Sexual spores**: **oospores, ascospores, basidiospores**.',
      'Spores **fruiting bodies** me bante hain.',
      '**Step 1 Plasmogamy**: 2 motile/non-motile gametes ke **protoplasm** ka fusion.',
      '**Step 2 Karyogamy**: 2 **nuclei** ka fusion.',
      '**Step 3 Meiosis** (zygote me) → **haploid spores**.',
      'Compatible mating types ke **2 haploid hyphae** judte hain.',
      'Kuch fungi me turant **2n**; **ascomycetes aur basidiomycetes** me beech me **dikaryon (n + n)** = **dikaryophase**.',
      'Baad me nuclei fuse (2n) → fruiting body me **reduction division** → haploid spores.',
      '**Classes ka basis**: **mycelium ki morphology, spore formation ka mode, fruiting bodies**.'
    ], ['P → K → M', 'Dikaryon = n+n', 'Asco + Basidio only', '3 basis of classes'],
    '**“PKM”** — Plasmo (paani milna), Karyo (kernel milna), Meiosis.',
    '**Mode of nutrition** fungi classification ka basis **nahi** (NEET 2024).',
    [['Dikaryophase kin me?', '**Ascomycetes, Basidiomycetes**.'], ['Karyogamy?', 'Do nuclei ka fusion.']], { viz: true, link: 'l3' }),

    S('s14', B, '💧', 'Step 14 · Class Phycomycetes', [
      'Habitat: **aquatic**, decaying wood, **moist/damp** jagah, ya plants par **obligate parasites**.',
      'Mycelium **aseptate, coenocytic**.',
      'Asexual: **zoospores (motile)** ya **aplanospores (non-motile)** — **sporangium ke andar (endogenous)**.',
      'Sexual: 2 gametes → **zygospore**.',
      'Gametes **isogamous** (same), **anisogamous** ya **oogamous** (alag).',
      'Examples: **Mucor**, **Rhizopus** (bread mould), **Albugo** (mustard par parasite).'
    ], ['Aseptate coenocytic', 'Zoospore / aplanospore', 'Zygospore', 'Mucor, Rhizopus, Albugo'],
    '**“MRA”** — Mucor, Rhizopus, Albugo.',
    'Albugo **Phycomycetes** hai (white rust of mustard), Puccinia Basidiomycetes.',
    [['Bread mould?', '**Rhizopus**.'], ['Motile asexual spore?', '**Zoospore**.']], { fig: 'f7' }),

    S('s15', A, '🎒', 'Step 15 · Class Ascomycetes (sac fungi)', [
      'Mostly **multicellular** (Penicillium), rarely **unicellular** (**yeast — Saccharomyces**).',
      '**Saprophytic, decomposers, parasitic, coprophilous** (gobar par).',
      'Mycelium **branched + septate**.',
      'Asexual: **conidia — exogenously**, **conidiophores** par.',
      'Sexual: **ascospores — endogenously**, sac jaise **asci** me.',
      'Asci → fruiting body **ascocarp**.',
      'Examples: **Aspergillus, Claviceps, Neurospora** (biochemical + genetic work), **morels, truffles** (edible delicacies).',
      '[Extra] **Claviceps** → ergot alkaloids / LSD ka source.'
    ], ['Sac fungi', 'Conidia = exo', 'Ascospore = endo', 'Neurospora = genetics'],
    '**“Asco me Asci andar, Conidia bahar”**.',
    '**Yeast, Penicillium** dono Ascomycetes. Penicillium ko Deutero mat likhna.',
    [['Ascocarp kya?', 'Asci wali fruiting body.'], ['Genetics me use hone wala fungus?', '**Neurospora**.']], { fig: 'f10', viz: true }),

    S('s16', R, '☂️', 'Step 16 · Class Basidiomycetes (club fungi)', [
      '**Mushrooms, bracket fungi, puffballs**.',
      'Soil, logs, tree stumps par; plants me parasites — **rusts, smuts**.',
      'Mycelium **branched + septate**.',
      '**Asexual spores generally nahi**; **fragmentation** common.',
      '**Sex organs absent**.',
      '**Plasmogamy**: alag strains ke **2 vegetative/somatic cells** ka fusion → **dikaryotic** structure → **basidium**.',
      '**Karyogamy + meiosis basidium me** → **4 basidiospores**, **exogenously**.',
      'Basidia → **basidiocarps**.',
      'Examples: **Agaricus** (mushroom), **Ustilago** (smut), **Puccinia** (rust).'
    ], ['No sex organs', '4 basidiospores, exo', 'Basidiocarp', 'Agaricus, Ustilago, Puccinia'],
    '**“Ag-Us-Pu”** = Mushroom, Smut, Rust.',
    'Ustilago = **smut**, Puccinia = **rust** (NEET 2024 match).',
    [['Basidiospore kahan?', 'Basidium ke **bahar**.'], ['Somatogamy kis class me?', 'Basidiomycetes (somatic cells fusion).']], { fig: 'f10', viz: true }),

    S('s17', P, '❓', 'Step 17 · Deuteromycetes (imperfect fungi)', [
      'Sirf **asexual / vegetative phase** pata hai → **imperfect fungi**.',
      'Sexual stage milne par sahi class me shift — aksar **Ascomycetes / Basidiomycetes**.',
      'Ek hi fungus ke do stages ko kabhi **do alag naam** mil gaye the.',
      'Reproduce **sirf conidia** se.',
      'Mycelium **septate, branched**.',
      'Kuch saprophytes/parasites; badi sankhya **litter decomposers** → **mineral cycling**.',
      'Examples: **Alternaria, Colletotrichum, Trichoderma**.'
    ], ['Sexual stage unknown', 'Only conidia', 'Mineral cycling', 'Alt-Col-Tri'],
    '**“ACT”** — Alternaria, Colletotrichum, Trichoderma (sex ka “act” missing).',
    'Deutero me sexual spore **hota hi nahi (pata nahi)** — oo/asco/basidiospore mat jodo.',
    [['Imperfect fungi kyun?', 'Sexual (perfect) stage unknown.'], ['Mineral cycling me helpful class?', '**Deuteromycetes**.']], {}),

    S('s18', G, '🌳', 'Step 18 · Kingdom Plantae aur Animalia', [
      '**Plantae**: eukaryotic, **chlorophyll** wale.',
      'Kuch **partially heterotrophic**: insectivorous (**Bladderwort, Venus fly trap**), parasite (**Cuscuta**).',
      'Prominent **chloroplasts**, wall mainly **cellulose**.',
      'Includes **algae, bryophytes, pteridophytes, gymnosperms, angiosperms**.',
      '**Alternation of generation**: **diploid sporophyte ⇄ haploid gametophyte**.',
      '**Animalia**: heterotrophic, eukaryotic, **multicellular**, **cell wall nahi**.',
      'Food **internal cavity** me digest; reserve **glycogen ya fat**.',
      '**Holozoic** nutrition; **definite growth pattern**, definite shape-size.',
      'Higher forms me sensory + neuromotor system; zyadatar **locomotion**.',
      'Sexual reproduction: **copulation → embryological development**.'
    ], ['Cuscuta = parasite', 'Sporophyte 2n / gametophyte n', 'Glycogen / fat', 'Holozoic'],
    '**Venus + Bladderwort = keede khane wale**, **Cuscuta = choos-ne wala**.',
    'Insectivorous plants **photosynthesis karte hain** — sirf partially heterotrophic.',
    [['Partially heterotrophic plants?', 'Bladderwort, Venus fly trap, Cuscuta.'], ['Animals ka reserve food?', 'Glycogen ya fat.']], {}),

    S('s19', R, '🧬', 'Step 19 · Viruses — khoj aur “living or non-living?”', [
      'Whittaker ke 5 kingdoms me **lichens, viruses, viroids, prions ka zikr nahi**.',
      'Viruses “truly living” nahi kyunki **cell structure nahi**.',
      '**Non-cellular**; living cell ke bahar **inert crystalline** structure.',
      'Cell infect karke **host machinery** se khud ko replicate karte hain, host mar jata hai.',
      '**Virus = venom / poisonous fluid**.',
      '**Ivanowsky (1892)**: tobacco **mosaic disease** ka causal organism; **bacteria se chhota** (bacteria-proof filter se nikal gaya).',
      '**Beijerinck (1898)**: infected plant ka extract healthy plant ko infect karta hai → naam **“virus”**, fluid = **Contagium vivum fluidum**.',
      '**Stanley (1935)**: viruses **crystallise** ho sakte hain; crystals **largely protein**.',
      '**Obligate parasites**.'
    ], ['Ivanowsky 1892', 'Beijerinck 1898: CVF', 'Stanley 1935: crystals', 'Obligate parasite'],
    '**“I-B-S” = Ivanowsky (dekha) → Beijerinck (naam) → Stanley (crystal)**.',
    '**Contagium vivum fluidum Beijerinck** ka term hai, Ivanowsky ka nahi.',
    [['Virus crystals me mainly kya?', '**Protein**.'], ['CVF kisne kaha?', '**Beijerinck**.']], { link: 'l4' }),

    S('s20', B, '🚀', 'Step 20 · Virus ki structure aur diseases', [
      'Virus = **nucleoprotein**: protein + genetic material **RNA ya DNA**. **Dono kabhi nahi**.',
      'Genetic material **infectious** hai.',
      '**Plant viruses**: generally **ssRNA**.',
      '**Animal viruses**: **ssRNA ya dsRNA, ya dsDNA**.',
      '**Bacteriophages**: usually **dsDNA**.',
      '**Capsid** = protein coat, **capsomeres** subunits se bana; nucleic acid ko protect.',
      'Capsomeres **helical ya polyhedral** arrangement.',
      'Human diseases: **mumps, small pox, herpes, influenza, AIDS**.',
      'Plant symptoms: **mosaic formation, leaf rolling & curling, yellowing, vein clearing, dwarfing, stunted growth**.'
    ], ['RNA or DNA, never both', 'Capsid ← capsomeres', 'Phage = dsDNA', 'Plant = ssRNA'],
    '**Plant = single RNA, Phage = double DNA**.',
    '**Infective part = genetic material**, protein coat nahi (NEET 2019).',
    [['TMV ka genetic material?', '**ssRNA**.'], ['4 viral diseases?', 'Mumps, small pox, herpes, influenza.']], { fig: 'f8', viz: true }),

    S('s21', A, '🥔', 'Step 21 · Viroids aur Prions', [
      '**Viroid**: **T.O. Diener, 1971**.',
      'Virus se **chhota**; **potato spindle tuber disease**.',
      '**Free RNA**, **protein coat nahi**, RNA ka **molecular weight kam**.',
      '**Prion**: **abnormally folded protein**.',
      'Size **virus jaisa**; infectious **neurological** diseases.',
      '**BSE** (mad cow disease) cattle me; **CJD (Creutzfeldt–Jakob)** humans me.',
      '**Comparison**: Virus = nucleic acid + protein · Viroid = sirf RNA · Prion = sirf protein.'
    ], ['Diener 1971', 'Viroid: free RNA', 'Prion: folded protein', 'BSE ↔ CJD'],
    '**Viroid = “void of coat”**, **Prion = Protein only**.',
    'Viroid RNA **low** molecular weight (NEET 2016 me “high” likh kar fasaya).',
    [['Viroid vs virus?', 'Viroid: chhota, sirf free RNA, no capsid.'], ['Mad cow disease?', '**Prion**.']], { fig: 'f11' }),

    S('s22', E, '🪨', 'Step 22 · Lichens', [
      '**Lichen** = **algae + fungi** ka **symbiotic** (mutually useful) association.',
      'Algal part = **phycobiont** (autotrophic); fungal part = **mycobiont** (heterotrophic).',
      'Alga **food** banata hai.',
      'Fungus **shelter** + **mineral nutrients aur water** absorb karta hai.',
      'Association itna close ki dekhne me **ek hi organism** lagta hai.',
      '**Very good pollution indicators** — **polluted areas me nahi ugte**.',
      '[Extra] Khaaskar SO₂ se sensitive; bare rocks par pioneer species (Ecology link).'
    ], ['Phycobiont = alga', 'Mycobiont = fungus', 'Pollution indicator'],
    '**Phyco = Phood (food), Myco = Makaan**.',
    'Lichen **alga + fungus**; mycorrhiza **fungus + root** (NEET Re-2026).',
    [['Phycobiont kya deta hai?', 'Food.'], ['Delhi jaise shehar me lichen kam kyun?', 'Air pollution.']], { fig: 'f12', link: 'l5' }),

    S('s23', K, '🏁', 'Step 23 · Final revision — poora chapter 1 minute me', [
      '**History**: Aristotle → Linnaeus (2) → Whittaker (5, 1969) → 3 domain / 6 kingdom.',
      '**Monera**: archaebacteria (halo, thermoacido, methano) + eubacteria (cyano, chemo, hetero) + mycoplasma.',
      '**Protista**: diatom-desmid · dino · euglena · slime mould · 4 protozoa.',
      '**Fungi**: Phyco (coenocytic) · Asco (sac) · Basidio (club) · Deutero (imperfect).',
      '**Plantae / Animalia**: autotroph-cellulose / holozoic-no wall.',
      '**Acellular**: virus · viroid · prion. **Symbiosis**: lichen.',
      'Ab **NCERT Lines → PYQ → Quiz** isi order me karo.'
    ], ['5 kingdoms', '4 fungal classes', '4 protozoa', '3 acellular'],
    'Har organism ke liye 3 sawal poochho: **kingdom? wall? nutrition?**',
    'NCERT exercise ke 12 sawal bhi ek baar likh kar dekho.',
    [['Acellular agents?', 'Virus, viroid, prion.'], ['Chapter ka sabse zyada poochha area (blueprint)?', 'Five kingdom classification aur Fungi.']], {})
  ];

  /* ---------- own diagrams ---------- */
  function svgWrap(vb, inner) { return '<svg viewBox="0 0 ' + vb + '" width="100%" style="display:block;margin:0 auto;background:#0b1020;border-radius:12px" font-family="system-ui,sans-serif" font-size="11" fill="#e2e8f0" text-anchor="middle">' + inner + '</svg>'; }
  function bx(x, y, w, t, c, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (s ? 34 : 24) + '" rx="7" fill="' + c + '" fill-opacity=".22" stroke="' + c + '"/><text x="' + (x + w / 2) + '" y="' + (y + 15) + '" font-weight="700">' + t + '</text>' + (s ? '<text x="' + (x + w / 2) + '" y="' + (y + 28) + '" font-size="9" fill="#cbd5e1">' + s + '</text>' : ''); }
  function ln(d, c) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#64748b') + '" stroke-width="1.6"/>'; }
  var diat = svgWrap('340 170', '<text x="170" y="18" font-weight="700">Diatom = soap box (2 overlapping shells)</text><ellipse cx="90" cy="88" rx="62" ry="38" fill="#eab308" fill-opacity=".25" stroke="#fde047" stroke-width="3"/><ellipse cx="90" cy="88" rx="52" ry="30" fill="none" stroke="#fde047" stroke-dasharray="3 4"/><text x="90" y="145">Top view</text><path d="M195 58 H305 V92 H195 Z" fill="#38bdf8" fill-opacity=".18" stroke="#38bdf8" stroke-width="3"/><path d="M203 84 H297 V122 H203 Z" fill="#22c55e" fill-opacity=".18" stroke="#4ade80" stroke-width="3"/><text x="250" y="52">upper shell (lid)</text><text x="250" y="138">lower shell (box)</text><text x="170" y="162" font-size="10" fill="#94a3b8">Silica wall → indestructible → diatomaceous earth</text>');
  var tree = svgWrap('340 250', bx(100, 8, 140, 'Organisms (cellular)', '#94a3b8') + ln('M170 32 V44 H70 V54 M170 44 H240 V54') + bx(14, 54, 112, 'Prokaryote', '#f59e0b') + bx(184, 54, 112, 'Eukaryote', '#38bdf8') + ln('M70 78 V92') + bx(14, 92, 112, 'MONERA', '#f59e0b', 'wall: non-cellulosic') + ln('M240 78 V92 H170 V100 M240 92 H290 V100') + bx(132, 100, 80, 'Unicellular', '#a855f7') + bx(246, 100, 88, 'Multicellular', '#22c55e') + ln('M172 124 V140') + bx(130, 140, 86, 'PROTISTA', '#a855f7', 'aquatic') + ln('M290 124 V180 H60 V190 M170 180 V190 M280 180 V190') + bx(8, 190, 104, 'FUNGI', '#ec4899', 'chitin · absorb') + bx(118, 190, 104, 'PLANTAE', '#22c55e', 'cellulose · photo') + bx(228, 190, 104, 'ANIMALIA', '#f43f5e', 'no wall · ingest') + '<text x="170" y="244" font-size="9" fill="#94a3b8">Yeast unicellular hokar bhi Fungi me (exception)</text>');
  var spo = '';
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (i) { spo += '<circle cx="85" cy="' + (52 + i * 14) + '" r="6" fill="#fbbf24"/>'; });
  [-42, -15, 15, 42].forEach(function (d) { spo += ln('M255 82 L' + (255 + d) + ' 52', '#fb7185') + '<circle cx="' + (255 + d) + '" cy="46" r="9" fill="#fb7185"/>'; });
  var asco = svgWrap('340 210', '<text x="85" y="20" font-weight="700">ASCUS (Ascomycetes)</text><text x="255" y="20" font-weight="700">BASIDIUM (Basidiomycetes)</text><path d="M72 175 V50 Q72 34 85 34 Q98 34 98 50 V175 Z" fill="#f59e0b" fill-opacity=".15" stroke="#f59e0b" stroke-width="2"/><path d="M243 175 L232 100 Q232 80 255 80 Q278 80 278 100 L267 175 Z" fill="#f43f5e" fill-opacity=".15" stroke="#f43f5e" stroke-width="2"/>' + spo + '<text x="85" y="192">ascospores ANDAR</text><text x="85" y="204" font-size="10" fill="#94a3b8">endogenous (aksar 8)</text><text x="255" y="192">basidiospores BAHAR</text><text x="255" y="204" font-size="10" fill="#94a3b8">exogenous (4)</text>');
  var coat = function (cx) { var s = ''; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; s += '<circle cx="' + (cx + 30 * Math.cos(a)).toFixed(1) + '" cy="' + (90 + 30 * Math.sin(a)).toFixed(1) + '" r="14" fill="#22c55e" fill-opacity=".55"/>'; } return s; };
  var vvp = svgWrap('340 175', coat(60) + '<path d="M48 90 q6 -12 12 0 t12 0" fill="none" stroke="#f43f5e" stroke-width="3"/><circle cx="170" cy="90" r="30" fill="none" stroke="#f43f5e" stroke-width="4"/><path d="M262 75 q18 -30 30 0 t-8 26 q-30 16 -22 -10 t38 -2 q10 26 -20 26" fill="none" stroke="#c084fc" stroke-width="6" stroke-linecap="round"/><text x="60" y="22" font-weight="700">VIRUS</text><text x="170" y="22" font-weight="700">VIROID</text><text x="280" y="22" font-weight="700">PRION</text><text x="60" y="150">RNA/DNA + capsid</text><text x="170" y="150">sirf free RNA</text><text x="280" y="150">sirf misfolded</text><text x="280" y="163">protein</text>');
  var alg = '';
  [[40, 62], [72, 56], [108, 66], [140, 55], [176, 64], [212, 57], [246, 66], [282, 58], [58, 76], [124, 78], [196, 77], [264, 79]].forEach(function (p) { alg += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#22c55e"/>'; });
  var lich = svgWrap('340 186', '<text x="170" y="20" font-weight="700">Lichen thallus ki T.S. [Extra]</text><rect x="20" y="32" width="300" height="118" rx="14" fill="#a8a29e" fill-opacity=".18" stroke="#a8a29e"/><path d="M22 100 C70 70 110 135 160 95 S250 130 318 92 M22 120 C80 140 120 85 180 118 S270 90 318 122 M30 46 C90 36 180 52 310 42" fill="none" stroke="#e7e5e4" stroke-width="2"/>' + alg + ln('M80 150 L74 165 M170 150 V166 M260 150 L268 165', '#e7e5e4') + '<text x="170" y="164" font-size="10" fill="#94a3b8">🟢 alga (phycobiont): food</text><text x="170" y="177" font-size="10" fill="#94a3b8">safed dhaage = fungus (mycobiont): paani, shelter</text>');

  function scan(k, w, h) { var d = window.NCERT_B2_IMG; if (!d || !d[k]) return '<div style="padding:18px;text-align:center">Image load nahi hui — ncert-img-2.js ko ncert-ch2.js ke saath same folder me rakho.</div>'; var s = d.size[k]; return '<svg viewBox="0 0 ' + s[0] + ' ' + s[1] + '" width="100%" style="display:block;background:#fff;border-radius:10px"><image href="' + d[k] + '" width="' + s[0] + '" height="' + s[1] + '"/></svg>'; }
  function crop(id, k, t, cap, c) { var o = { id: id, t: t, cap: cap, c: c }; Object.defineProperty(o, 'svg', { enumerable: true, get: function () { return scan(k); } }); return o; }
  CH.figs = [
    crop('f1', 't21', 'NCERT Table 2.1 · Five Kingdoms (original crop)', 'Cell wall, nuclear membrane, body organisation, nutrition — poori table ratne layak.', '56,189,248'),
    crop('f2', 'f21', 'Fig 2.1 · Bacteria ke 4 shapes', 'Cocci, Bacilli (spore ke saath), Spirilla (flagella), Vibrio (comma).', '245,158,11'),
    crop('f3', 'f22', 'Fig 2.2 · Nostoc — filamentous blue-green alga', 'Heterocyst = N₂ fixation; mucilaginous sheath.', '16,185,129'),
    crop('f4', 'f23', 'Fig 2.3 · Dividing bacterium', 'Cell wall, cell membrane, DNA — fission.', '245,158,11'),
    { id: 'f5', svg: diat, t: 'Diatom ka soap-box structure (own diagram)', cap: 'Do overlapping silica shells.', c: '56,189,248' },
    crop('f6', 'f24', 'Fig 2.4 · Dinoflagellate, Euglena, Slime mould, Paramoecium', '(a) 2 flagella + plates (b) 2 unequal flagella (c) plasmodium (d) cilia + gullet.', '244,63,94'),
    crop('f7', 'f25', 'Fig 2.5 · (a) Mucor (b) Aspergillus (c) Agaricus', 'Phycomycetes · Ascomycetes · Basidiomycetes.', '168,85,247'),
    crop('f8', 'f26', 'Fig 2.6 · (a) TMV (b) Bacteriophage', 'TMV: RNA + capsid. Phage: head, collar, sheath, tail fibres.', '56,189,248'),
    { id: 'f9', svg: tree, t: 'Five kingdom decision tree (own diagram)', cap: 'Prokaryote? → Unicellular? → wall + nutrition.', c: '34,197,94' },
    { id: 'f10', svg: asco, t: 'Ascus vs Basidium (own diagram)', cap: 'Endogenous vs exogenous spores.', c: '245,158,11' },
    { id: 'f11', svg: vvp, t: 'Virus vs Viroid vs Prion (own diagram)', cap: 'Kisme kya hai aur kya nahi.', c: '244,63,94' },
    { id: 'f12', svg: lich, t: 'Lichen andar se (own diagram)', cap: 'NCERT se bahar ki structure detail, concept NCERT wala.', c: '16,185,129' }
  ];

  function nodes(a) { return a.map(function (s) { var p = s.split(' | '); return [p[0], p[1] || '']; }); }
  CH.flows = [
    ['Classification ka itihaas', G, ['Aristotle | morphology: trees/shrubs/herbs; red blood ya nahi', 'Linnaeus | Plantae + Animalia', 'Whittaker 1969 | 5 kingdoms', '3 Domain | 6 kingdom classification']],
    ['Monera ka classification', A, ['Bacteria | sole members', 'Archaebacteria | halophiles · thermoacidophiles · methanogens', 'Eubacteria | cyanobacteria · chemoautotrophs · heterotrophs', 'Mycoplasma | no cell wall, smallest']],
    ['Fungal sexual cycle', P, ['2 haploid hyphae | compatible mating types', 'Plasmogamy | protoplasm fusion', 'Dikaryon n+n | asco + basidio', 'Karyogamy | 2n', 'Meiosis | haploid spores']],
    ['Slime mould life', E, ['Body on decaying leaves | engulfs organic matter', 'Suitable conditions | plasmodium (kai feet)', 'Unfavourable | fruiting bodies', 'Spores (true wall) | air dispersal, saalon zinda']],
    ['Virus ki khoj', R, ['Ivanowsky 1892 | TMD causal, bacteria se chhota', 'Beijerinck 1898 | “virus”, Contagium vivum fluidum', 'Stanley 1935 | crystallised, mostly protein', 'Diener 1971 | viroid']]
  ].map(function (f, i) { return { id: 'w' + (i + 1), t: f[0], c: f[1], nodes: nodes(f[2]) }; });

  function tb(t, c, head, rows, note) { return { t: t, c: c, head: head.split('|'), rows: rows.map(function (r) { return r.split('|'); }), note: note }; }
  CH.tables = [
    tb('Table 2.1 — Five Kingdoms', B, 'Character|Monera|Protista|Fungi|Plantae|Animalia', ['Cell type|**Prokaryotic**|Eukaryotic|Eukaryotic|Eukaryotic|Eukaryotic', 'Cell wall|Non-cellulosic (polysaccharide + amino acid)|Kuch me|**Chitin**|**Cellulose**|**Absent**', 'Nuclear membrane|**Absent**|Present|Present|Present|Present', 'Body|Cellular|Cellular|Multicellular / loose tissue|Tissue / organ|Tissue / organ / organ system', 'Nutrition|Auto (chemo, photo) + hetero|Photo + hetero|Hetero (sapro, parasitic)|Photo|Holozoic / sapro etc.'], 'Complexity order (NEET 2025): Monera → Protista → Fungi → Plantae → Animalia.'),
    tb('Archaebacteria vs Eubacteria', A, 'Feature|Archaebacteria|Eubacteria', ['Habitat|Harsh: salt, hot spring, marsh|Har jagah', 'Cell wall|**Different** structure|Rigid wall', 'Examples|Methanogens, halophiles, thermoacidophiles|Nostoc, Anabaena, pathogens', 'Use|Biogas|Curd, antibiotics, N₂ fixation'], ''),
    tb('Protista ke 5 groups', P, 'Group|Wall/covering|Movement|Nutrition|Example', ['Chrysophytes|Silica shells (diatom)|Passive float|Mostly photo|Diatoms, desmids', 'Dinoflagellates|Cellulose plates|2 flagella (L + T)|Photo|Gonyaulax', 'Euglenoids|Protein pellicle|2 flagella (short + long)|Mixotroph|Euglena', 'Slime moulds|Body no wall; spores true wall|Creeping|Saprophytic|Plasmodium stage', 'Protozoans|—|Pseudopodia / flagella / cilia|Heterotroph|Amoeba, Trypanosoma'], ''),
    tb('Protozoans ke 4 groups', K, 'Group|Locomotion|Khaas baat|Example', ['Amoeboid|Pseudopodia|Marine: silica shells|Amoeba, Entamoeba', 'Flagellated|Flagella|Sleeping sickness|Trypanosoma', 'Ciliated|Cilia|Gullet|Paramoecium', 'Sporozoans|—|Infectious spore-like stage|Plasmodium'], ''),
    tb('Fungi ke 4 classes (NCERT Ex. Q9)', E, 'Feature|Phyco|Asco|Basidio|Deutero', ['Mycelium|Aseptate, coenocytic|Branched septate|Branched septate|Branched septate', 'Asexual|Zoospore / aplanospore (endo)|Conidia (exo)|Generally nahi; fragmentation|**Sirf conidia**', 'Sexual|Zygospore|Ascospores (endo, ascus)|Basidiospores (exo, basidium)|Pata nahi', 'Dikaryon|—|Haan|Haan|—', 'Nutrition|Decaying matter / obligate parasite|Sapro, parasite, coprophilous|Soil, wood / parasite|Sapro, parasite, decomposer', 'Examples|Mucor, Rhizopus, Albugo|Penicillium, yeast, Aspergillus, Claviceps, Neurospora|Agaricus, Ustilago, Puccinia|Alternaria, Colletotrichum, Trichoderma'], ''),
    tb('Virus · Viroid · Prion · Lichen', R, 'Agent|Bana kis se|Khoj / date|Disease / use', ['Virus|RNA ya DNA + protein|Ivanowsky 1892|AIDS, flu, TMD', 'Viroid|Free RNA (low mol. wt)|Diener 1971|Potato spindle tuber', 'Prion|Misfolded protein|—|BSE, CJD', 'Lichen|Alga + fungus|—|Pollution indicator'], '')
  ].map(function (t, i) { t.id = 't' + (i + 1); return t; });

  CH.traps = [
    ['Vibrio vs Spirillum', 'Comma shape = Spirillum.', 'Comma = **Vibrio**, spiral = **Spirillum**.'],
    ['BGA algae?', 'Blue-green algae Protista/Plantae me.', 'Cyanobacteria = **prokaryote, Monera**.'],
    ['Mycoplasma', 'Mycoplasma me cell wall hai / virus hai.', '**Wall nahi**, phir bhi cellular prokaryote.'],
    ['Heterocyst', 'N₂ fixation “sheath cells” me.', '**Heterocysts** me.'],
    ['Diatom wall', 'Aasani se destroy ho jaati hai.', 'Silica → **indestructible**.'],
    ['Pellicle', 'Pellicle cellulose ka hai.', '**Protein** rich. Cellulose plates **dinoflagellates** me.'],
    ['Plasmodium', 'Slime mould plasmodium = malaria parasite.', 'Alag: ek stage, doosra genus (sporozoan).'],
    ['Slime mould wall', 'Vegetative body par wall.', 'Body par nahi; **spores par true wall**.'],
    ['Fungal wall', 'Fungi = cellulose.', '**Chitin + polysaccharides**.'],
    ['Spore exo/endo', 'Conidia endogenous, ascospores exogenous.', '**Conidia exo, ascospores endo**, basidiospores exo.'],
    ['Smut vs rust', 'Puccinia = smut.', '**Puccinia = rust, Ustilago = smut**.'],
    ['CVF', 'Ivanowsky ne CVF naam diya.', '**Beijerinck (1898)**. (Kuch flashcards me ye galat likha hota hai.)'],
    ['Infective part', 'Virus ka protein coat infectious.', '**Genetic material** infectious.'],
    ['Viroid RNA', 'High molecular weight.', '**Low** molecular weight.'],
    ['Lichen vs Mycorrhiza', 'Dono alga + fungus.', 'Lichen = alga; mycorrhiza = **roots**.'],
    ['Viruses in 5 kingdom', 'Virus Monera me.', 'Virus/viroid/prion/lichen **5 kingdom me nahi**.']
  ].map(function (r, i) { return { t: r[0], trap: r[1], right: r[2], c: [G, B, A, P, R][i % 5] }; });

  CH.rapid = {
    numbers: [['Whittaker', '1969'], ['Criteria', '5'], ['Bacterial shapes', '4'], ['Archaebacteria types', '3'], ['Protista groups', '5'], ['Protozoa groups', '4'], ['Euglena flagella', '2 (short + long)'], ['Fungal classes', '4'], ['Sexual cycle steps', '3'], ['Basidiospores', '4'], ['Ivanowsky', '1892'], ['Beijerinck', '1898'], ['Stanley', '1935'], ['Diener', '1971']],
    formulas: ['Plasmogamy → (n+n) → Karyogamy (2n) → Meiosis (n)', 'Virus = nucleic acid + capsid', 'Viroid = RNA only · Prion = protein only', 'Lichen = phycobiont + mycobiont', 'Mycorrhiza = fungus + root'],
    mnemonics: ['**Kingdoms**: “**M**ere **P**apa **F**ull **P**adhai **A**ate” — Monera, Protista, Fungi, Plantae, Animalia.', '**Fungi classes**: “**P**hool **A**ise **B**as **D**ikhte” — Phyco, Asco, Basidio, Deutero.', '**Phyco**: MRA (Mucor, Rhizopus, Albugo).', '**Asco**: “PAN-CY” — Penicillium, Aspergillus, Neurospora, Claviceps, Yeast.', '**Basidio**: Ag-Us-Pu.', '**Deutero**: ACT.', '**Viral history**: I → B → S.'],
    oneliners: ['Aristotle: plants = trees, shrubs, herbs.', 'Monera: only prokaryotic kingdom.', 'Bacteria: most extensive metabolic diversity.', 'Methanogens: biogas from ruminant dung.', 'Cyanobacteria: chlorophyll a.', 'Mycoplasma: smallest living cell, no wall.', 'Diatoms: chief producers of oceans.', 'Gonyaulax: red tide.', 'Euglena: pigments same as higher plants.', 'Trypanosoma: sleeping sickness.', 'Puccinia: wheat rust.', 'Neurospora: genetics work.', 'Morels & truffles: edible ascomycetes.', 'Deuteromycetes: mineral cycling.', 'Cuscuta: parasite.', 'TMV: ssRNA.', 'Lichens: pollution indicators.']
  };

  CH.ncertQs = [
    ['1. Classification systems time ke saath kaise badle?', 'Aristotle (morphology) → Linnaeus (2 kingdom) → Whittaker (5 kingdom: cell structure, body, nutrition, reproduction, phylogeny) → 3 domain / 6 kingdom. Wajah: naye characters aur evolutionary relationships ki samajh.'],
    ['2. Economic uses: (a) heterotrophic bacteria (b) archaebacteria', '(a) Curd banana, antibiotics, legume roots me N₂ fixation, decomposition. (b) Methanogens se biogas (methane) from dung; ruminant gut me digestion me madad [Extra].'],
    ['3. Diatoms ki cell wall ka nature?', 'Do thin overlapping shells (soap box), **silica** embedded, indestructible.'],
    ['4. “Algal bloom” aur “red tide” kya?', '**Algal bloom**: polluted/nutrient-rich water me algae/cyanobacteria ki bahut tez growth. **Red tide**: red dinoflagellates (Gonyaulax) ka rapid multiplication; toxins se marine animals mar sakte hain.'],
    ['5. Viroids viruses se kaise alag?', 'Viroid chhota, sirf free RNA (low mol. wt), protein coat nahi. Virus = RNA/DNA + capsid.'],
    ['6. Protozoa ke 4 groups.', 'Amoeboid (pseudopodia; Amoeba), Flagellated (flagella; Trypanosoma), Ciliated (cilia + gullet; Paramoecium), Sporozoans (infectious spore stage; Plasmodium).'],
    ['7. Partially heterotrophic plants?', 'Insectivorous: Bladderwort, Venus fly trap. Parasite: Cuscuta.'],
    ['8. Phycobiont aur mycobiont?', 'Lichen ka algal partner (food banata) aur fungal partner (shelter, water, minerals).'],
    ['9. Fungi classes ka comparison: nutrition + reproduction.', 'Tables tab → “Fungi ke 4 classes”.'],
    ['10. Euglenoids ke features.', 'Stagnant fresh water; pellicle (protein), flexible; 2 flagella (short + long); light me photosynthetic, dark me heterotroph; pigments higher plants jaise; Euglena.'],
    ['11. Virus structure, genetic material, 4 diseases.', 'Nucleoprotein: capsid (capsomeres, helical/polyhedral) + RNA ya DNA. Plant: ssRNA; animal: ss/dsRNA ya dsDNA; phage: dsDNA. Mumps, small pox, herpes, influenza.'],
    ['12. Viruses living ya non-living?', '**Living jaisa**: genetic material, host me replication, mutation [Extra]. **Non-living jaisa**: cell structure nahi, bahar inert crystal, apna metabolism nahi. NCERT: “truly living” nahi maane jaate.']
  ].map(function (x) { return { q: x[0], a: x[1] }; });

  function card(id, emoji, t, w, c, links, miss, q, a) { return { id: id, emoji: emoji, t: t, with: w, c: c, links: links, miss: miss, think: { q: q, a: a } }; }
  CH.link = {
    intro: 'Is chapter ke concepts doosre chapters me kahan lautte hain, aur kahan marks katte hain.',
    map: [
      ['The Living World (Ch 1)', 'Taxonomy, nomenclature', 'Kingdom sabse upar wali categories me.'],
      ['Plant Kingdom (Ch 3)', 'Algae se angiosperms', 'Plantae ka detail; alternation of generation.'],
      ['Animal Kingdom (Ch 4)', 'Phyla', 'Animalia ka detail.'],
      ['Cell: Unit of Life (Ch 8)', 'Prokaryote, mycoplasma, cell wall', 'Monera ki cell biology.'],
      ['Microbes in Human Welfare', 'Curd, antibiotics, biogas, mycorrhiza', 'Yahi organisms ke use.'],
      ['Human Health & Disease', 'Plasmodium, typhoid, AIDS, ringworm', 'Pathogens.'],
      ['Molecular Basis of Inheritance', 'TMV, bacteriophage, Neurospora', 'Genetic material ke experiments.'],
      ['Ecology', 'Decomposers, N-cycle, lichens', 'Nutrient cycling aur pollution.']
    ],
    cards: [
      card('l1', '🗺️', 'Classification ↔ Living World + Plant/Animal Kingdom', 'The Living World', G, ['Whittaker ka **phylogenetic** idea aage Plant aur Animal Kingdom me chalta hai.', 'Plant Kingdom me algae, lekin **blue-green algae nahi** — woh Monera me.'], 'Chlorella (Protista vs algae) ko do chapters me alag jagah dekh kar confuse hona.', 'Chlamydomonas NCERT Ch 2 aur Ch 3 me alag kyun dikhta?', 'Ch 2 unicellular eukaryote maan kar Protista me rakhta hai; Ch 3 algae ke andar padhata hai. Protista ki boundaries well defined nahi.'),
      card('l2', '🧫', 'Monera ↔ Cell + Microbes in Human Welfare', 'Cell: The Unit of Life', A, ['Mycoplasma = **smallest cell** (Ch 8 me 0.3 µm).', 'Methanogens → **biogas plant**; Lactobacillus → curd; Rhizobium → legume N₂ fixation.'], 'Methanogen ko eubacteria likhna.', 'Cattle dung se biogas me kaun?', '**Methanogens** (Methanobacterium).'),
      card('l3', '🍄', 'Fungi ↔ Biotechnology + Microbes', 'Microbes in Human Welfare', P, ['Penicillium → **penicillin**; Saccharomyces → bread, beer; Trichoderma → **biocontrol / cyclosporin A** (T. polysporum).', 'Mycorrhiza (Glomus) → **phosphorus absorption**.'], 'Trichoderma ki class (Deutero) bhool jaana.', 'Antibiotic penicillin bacteria par kyun asar karta hai par Mycoplasma par nahi?', 'Woh **cell wall synthesis** rokta hai; Mycoplasma me wall nahi.'),
      card('l4', '🧬', 'Viruses ↔ Molecular Basis of Inheritance + Health', 'Molecular Basis of Inheritance', R, ['**TMV** me RNA genetic material (Fraenkel-Conrat).', '**Bacteriophage** se Hershey–Chase ne DNA ko genetic material sabit kiya.', 'HIV = **retrovirus**, RNA genome.'], '“Virus me DNA hi hota hai” sochna.', 'Hershey–Chase me phage kyun use hua?', 'Sirf **DNA + protein** — dono ko alag radio-label kar sakte the (³²P, ³⁵S).'),
      card('l5', '🌍', 'Lichens + decomposers ↔ Ecology', 'Ecosystem', E, ['Lichens = **pioneer species** (xerarch succession).', 'Fungi + bacteria = **decomposers**, nutrient cycling.'], 'Lichen ko plant samajhna.', 'Bare rock par sabse pehle kaun?', '**Lichens** — acid se rock todkar soil banate hain.')
    ],
    missed: [
      { t: 'Archaea ≠ purane “simple” bacteria', body: 'Specialised cell wall unki survival ki chaabi hai.' },
      { t: 'Sporozoans me flagella/cilia', body: 'Pehchan **spore-like infectious stage** hai.' },
      { t: 'Protista = link kingdom', body: 'Plants, animals, fungi teeno se link.' },
      { t: 'Sex organs absent ≠ sex absent', body: 'Basidiomycetes me somatogamy se sexual reproduction hoti hai.' }
    ]
  };

  CH.quiz = (function () {
    /* [sawal, sahi, galat1, galat2, galat3, why, tag] — options neeche shuffle hote hain */
    var Q = `
Aristotle ne plants ko kis basis par trees, shrubs, herbs me baanta?~Simple morphological characters~Cell structure~Mode of nutrition~Phylogeny~NCERT intro.~History
Aristotle ne animals ko kaise baanta?~Red blood wale / na wale~Vertebrate / invertebrate~Land / water~Herbivore / carnivore~NCERT intro.~History
Two kingdom system ne kisme farak kiya?~Plants aur animals~Prokaryote aur eukaryote~Unicellular aur multicellular~Green algae aur fungi~Baaki teeno me farak nahi tha.~History
Five kingdom classification kisne di?~R.H. Whittaker~Linnaeus~Haeckel~Carl Woese~1969.~Five Kingdom
Inme se Whittaker ka main criterion NAHI hai~Habitat~Cell structure~Body organisation~Phylogenetic relationship~5 criteria me habitat nahi.~Five Kingdom
Non-cellulosic (polysaccharide + amino acid) wall kis me?~Monera~Fungi~Plantae~Protista~Table 2.1.~Five Kingdom
Loose tissue level organisation kis kingdom me?~Fungi~Monera~Protista~Animalia~Table 2.1.~Five Kingdom
Three domain system me Monera kitne domains me?~2~1~3~4~Aur baaki eukaryotes teesre me.~Five Kingdom
Chlorella aur Amoeba ko saath kisne rakha?~Kingdom Protista~Kingdom Monera~Kingdom Animalia~Kingdom Plantae~Unicellular eukaryotes.~Five Kingdom
Pehle wale “Plants” group ko jodne wali cheez~Cell wall~Chlorophyll~Unicellularity~Autotrophy~NCERT.~Five Kingdom
Kingdom Monera ke sole members~Bacteria~Protozoa~Fungi~Viruses~NCERT 2.1.~Monera
Comma shaped bacteria~Vibrio~Cocci~Bacilli~Spirilla~Fig 2.1.~Monera
Rod shaped bacteria~Bacilli~Cocci~Vibrio~Spirilla~Fig 2.1.~Monera
Sabse extensive metabolic diversity~Bacteria~Fungi~Protista~Plants~NCERT.~Monera
Zyadatar bacteria hote hain~Heterotrophs~Photoautotrophs~Chemoautotrophs~Mixotrophs~Vast majority.~Monera
Salty areas ke archaebacteria~Halophiles~Methanogens~Thermoacidophiles~Cyanobacteria~NCERT 2.1.1.~Archaea
Marshy areas ke archaebacteria~Methanogens~Halophiles~Thermoacidophiles~Mycoplasma~NCERT.~Archaea
Hot springs ke archaebacteria~Thermoacidophiles~Halophiles~Methanogens~Diatoms~NCERT.~Archaea
Archaebacteria ka extreme survival kis wajah se?~Alag cell wall structure~Nucleus~Flagella~Heterocyst~NCERT.~Archaea
Cow dung se biogas banate hain~Methanogens~Halophiles~Cyanobacteria~Lactobacillus~Ruminant gut.~Archaea
Cyanobacteria me kaunsa chlorophyll?~Chlorophyll a~Sirf bacteriochlorophyll~Chlorophyll c sirf~Koi nahi~Green plants jaisa.~Eubacteria
Nostoc N2 kahan fix karta hai?~Heterocyst~Akinete~Capsid~Gullet~NCERT.~Eubacteria
Cyanobacteria colonies kisse ghiri hoti hain?~Gelatinous sheath~Silica shell~Pellicle~Chitin~Fig 2.2.~Eubacteria
Nitrite, ammonia oxidise karke ATP banate hain~Chemosynthetic autotrophs~Photoautotrophs~Saprophytes~Parasites~NCERT.~Eubacteria
Inme se bacterial disease~Citrus canker~Herpes~Mumps~Potato spindle tuber~Baaki virus/viroid.~Eubacteria
Curd, antibiotics me madadgaar~Heterotrophic bacteria~Archaebacteria~Dinoflagellates~Slime moulds~NCERT.~Eubacteria
Bacteria unfavourable condition me banate hain~Spores~Zygote~Conidia~Buds~NCERT.~Monera
Cell wall bilkul nahi~Mycoplasma~Nostoc~Diatom~Yeast~NCERT.~Monera
Oxygen ke bina jeene wali smallest cell~Mycoplasma~Amoeba~Coccus~Euglena~NCERT.~Monera
Sabhi single-celled eukaryotes~Protista~Monera~Fungi~Plantae~NCERT 2.2.~Protista
Desmids kis group me?~Chrysophytes~Dinoflagellates~Euglenoids~Protozoans~Golden algae.~Protista
Soap box jaisa cell wall~Diatoms~Gonyaulax~Euglena~Paramoecium~NCERT 2.2.1.~Protista
Diatom wall me kya embedded?~Silica~Chitin~Lignin~Protein~Indestructible.~Protista
Diatomaceous earth ka use~Polishing aur filtration~Biogas~Antibiotic~Curd~NCERT.~Protista
Oceans ke chief producers~Diatoms~Dinoflagellates~Euglenoids~Slime moulds~NCERT.~Protista
Stiff cellulose plates wali wall~Dinoflagellates~Diatoms~Euglenoids~Fungi~NCERT 2.2.2.~Protista
Dinoflagellate ke 2 flagella~Ek longitudinal, ek transverse~Dono anterior~Dono posterior~Dono transverse~Furrow me.~Protista
Red tide ka karan~Gonyaulax~Trypanosoma~Nostoc~Rhizopus~NCERT.~Protista
Euglena me cell wall ki jagah~Pellicle~Capsid~Cellulose plate~Silica shell~Protein rich.~Protista
Euglena dark me~Heterotroph ban jata hai~Mar jata hai~Spore banata hai~Chemoautotroph~NCERT.~Protista
Plasmodium (aggregation) kis me banta hai?~Slime mould~Diatom~Euglena~Ciliate~NCERT 2.2.4.~Protista
Slime mould spores ka dispersal~Air currents~Water~Insects~Animals~NCERT.~Protista
Pseudopodia se prey pakadta hai~Amoeba~Trypanosoma~Paramoecium~Plasmodium~NCERT.~Protozoa
Sleeping sickness~Trypanosoma~Plasmodium~Entamoeba~Gonyaulax~Flagellated.~Protozoa
Gullet wala protozoan~Paramoecium~Amoeba~Plasmodium~Entamoeba~Ciliated.~Protozoa
Infectious spore-like stage~Sporozoans~Ciliates~Flagellates~Amoeboids~NCERT.~Protozoa
Marine amoeboid forms par~Silica shells~Chitin~Cellulose plates~Pellicle~NCERT.~Protozoa
Fungal cell wall~Chitin aur polysaccharides~Sirf cellulose~Peptidoglycan~Silica~NCERT 2.3.~Fungi
Unicellular fungus~Yeast~Mucor~Agaricus~Penicillium~NCERT.~Fungi
Multinucleate continuous hyphae~Coenocytic~Septate~Dikaryotic~Heterocyst~NCERT.~Fungi
Hyphae ka network~Mycelium~Mycorrhiza~Plasmodium~Ascocarp~NCERT.~Fungi
Fungus + plant roots~Mycorrhiza~Lichen~Mycelium~Mycoplasma~NCERT.~Fungi
Wheat rust~Puccinia~Ustilago~Albugo~Alternaria~NCERT.~Fungi
Mustard leaf ka white spot parasite~Albugo~Agaricus~Neurospora~Trichoderma~NCERT 2.3.1.~Fungi
Do gametes ke protoplasm ka fusion~Plasmogamy~Karyogamy~Meiosis~Mitosis~NCERT.~Reproduction
Do nuclei ka fusion~Karyogamy~Plasmogamy~Budding~Fragmentation~NCERT.~Reproduction
Dikaryophase kis pair me?~Ascomycetes aur Basidiomycetes~Phyco aur Deutero~Phyco aur Asco~Deutero aur Basidio~NCERT.~Reproduction
Fungal classes ka basis NAHI~Mode of nutrition~Mycelium morphology~Spore formation~Fruiting body~NEET 2024.~Reproduction
Aseptate coenocytic mycelium~Phycomycetes~Ascomycetes~Basidiomycetes~Deuteromycetes~NCERT.~Classes
Zygospore banta hai~Phycomycetes~Ascomycetes~Basidiomycetes~Deuteromycetes~NCERT.~Classes
Non-motile asexual spore (sporangium)~Aplanospore~Zoospore~Conidium~Basidiospore~NCERT.~Classes
Conidia kahan bante hain?~Conidiophore par exogenously~Ascus ke andar~Sporangium ke andar~Basidium ke andar~NCERT.~Classes
Ascospores bante hain~Asci ke andar~Asci ke bahar~Basidium par~Zygosporangium me~Endogenous.~Classes
Genetic work me use~Neurospora~Claviceps~Ustilago~Albugo~NCERT.~Classes
Edible ascomycete~Morels~Puccinia~Albugo~Alternaria~Morels, truffles.~Classes
Sex organs absent~Basidiomycetes~Phycomycetes~Diatoms~Animalia~NCERT.~Classes
Ek basidium se basidiospores~4~2~8~16~NCERT.~Classes
Smut fungus~Ustilago~Puccinia~Agaricus~Mucor~NCERT.~Classes
Bracket fungi aur puffballs~Basidiomycetes~Ascomycetes~Phycomycetes~Deuteromycetes~NCERT.~Classes
Sirf conidia se reproduction~Deuteromycetes~Ascomycetes~Phycomycetes~Basidiomycetes~NCERT.~Classes
Deuteromycete example~Colletotrichum~Claviceps~Rhizopus~Agaricus~NCERT.~Classes
Mineral cycling me madad~Deuteromycetes~Protozoa~Viruses~Mycoplasma~Litter decomposers.~Classes
Insectivorous plant~Bladderwort~Cuscuta~Nostoc~Albugo~NCERT 2.4.~Plant/Animal
Parasitic plant~Cuscuta~Venus fly trap~Bladderwort~Chlorella~NCERT.~Plant/Animal
Haploid phase of plant life cycle~Gametophyte~Sporophyte~Zygote~Embryo~n.~Plant/Animal
Animals ka food reserve~Glycogen ya fat~Starch~Chitin~Cellulose~NCERT 2.5.~Plant/Animal
Holozoic matlab~Food ingest karna~Absorb karna~Photosynthesis~Chemosynthesis~NCERT.~Plant/Animal
Virus ka matlab~Venom / poisonous fluid~Living fluid~Small cell~Protein~NCERT.~Virus
Tobacco mosaic disease par 1892 ka kaam~Ivanowsky~Beijerinck~Stanley~Diener~NCERT.~Virus
Contagium vivum fluidum~Beijerinck~Ivanowsky~Stanley~Whittaker~1898.~Virus
Viruses crystallise kiye~Stanley~Diener~Pasteur~Beijerinck~1935.~Virus
Virus crystals mainly~Protein~DNA~Lipid~Carbohydrate~NCERT.~Virus
Ek virus me kabhi saath nahi~RNA aur DNA~Protein aur RNA~Protein aur DNA~Capsid aur RNA~NCERT.~Virus
Capsid ki subunits~Capsomeres~Nucleosomes~Ribosomes~Pili~NCERT.~Virus
Bacteriophage usually~dsDNA~ssRNA~dsRNA~ssDNA~NCERT.~Virus
Plant viruses generally~ssRNA~dsDNA~dsRNA~ssDNA~NCERT.~Virus
Viral disease~Mumps~Tetanus~Cholera~Typhoid~NCERT.~Virus
Plant me viral symptom~Vein clearing~Citrus canker~Red tide~Smut~NCERT.~Virus
Viroid discover kiya~T.O. Diener~Stanley~Ivanowsky~Prusiner~1971.~Viroid/Prion
Potato spindle tuber disease~Viroid~Virus~Prion~Bacterium~NCERT.~Viroid/Prion
Abnormally folded protein~Prion~Viroid~Capsid~Mycoplasma~NCERT.~Viroid/Prion
CJD kisse?~Prion~Virus~Viroid~Protozoan~Humans.~Viroid/Prion
Lichen ka algal partner~Phycobiont~Mycobiont~Symbiont root~Capsomere~NCERT.~Lichen
Mycobiont deta hai~Shelter, water, minerals~Food~Oxygen sirf~Nitrogen fixation~NCERT.~Lichen
Polluted areas me nahi ugte~Lichens~Cyanobacteria~Yeast~Euglena~Pollution indicators.~Lichen
Assertion: Viruses five kingdom me nahi. Reason: Unki cell structure nahi.~Dono sahi, R sahi explanation~Dono sahi, R explanation nahi~A sahi, R galat~A galat, R sahi~NCERT 2.6.~A-R
Assertion: Diatom walls indestructible. Reason: Silica embedded hai.~Dono sahi, R sahi explanation~Dono sahi, R explanation nahi~A sahi, R galat~A galat, R sahi~NCERT.~A-R
Assertion: Methanogens eubacteria hain. Reason: Ruminant gut me methane banate hain.~A galat, R sahi~Dono sahi, R sahi explanation~A sahi, R galat~Dono galat~Woh archaebacteria hain.~A-R
Assertion: Euglena heterotroph ban sakta hai. Reason: Uske paas cellulose wall hai.~A sahi, R galat~A galat, R sahi~Dono sahi, R sahi explanation~Dono galat~Pellicle hai.~A-R
Kaunsa set sirf prokaryotes?~Nostoc, Mycoplasma, Methanogen~Nostoc, Yeast, Amoeba~Mycoplasma, Diatom, Lactobacillus~Euglena, Anabaena, Mucor~Statement based.~Mixed
Kaunsa match GALAT hai?~Puccinia – smut~Ustilago – smut~Rhizopus – bread mould~Agaricus – mushroom~Puccinia rust hai.~Mixed
Chitin wall + heterotroph + septate + endogenous sexual spores~Ascomycetes~Basidiomycetes~Phycomycetes~Deuteromycetes~Ascus.~Mixed
No wall, flexible body, 2 unequal flagella~Euglena~Gonyaulax~Trypanosoma~Mycoplasma~Pellicle.~Mixed
`.trim().split('\n');
    return Q.map(function (line, i) {
      var r = line.split('~'), o = r.slice(1, 5), a = (i * 7 + 3) % 4;
      var right = o.shift(); o.splice(a, 0, right);
      return { id: 'q' + (i + 1), q: r[0], o: o, a: a, why: r[5], tag: r[6] };
    });
  })();

  CH.pyq = (function () {
    var T = { F: 'Five kingdom & history', M: 'Monera', P: 'Protista', U: 'Fungi', V: 'Virus · viroid · prion', L: 'Lichen & associations' };
    var COL = { F: G, M: A, P: P, U: K, V: R, L: E };
    /* [year, sawal, options (~), answer index, why, tag] */
    var R0 = [
      ['Re-NEET 2026', 'Match: A. Fusion of protoplasms between gametes · B. Fusion of two nuclei · C. Generation of haploid spores — I. Meiosis · II. Plasmogamy · III. Karyogamy', 'A-I, B-III, C-II~A-II, B-III, C-I~A-II, B-I, C-III~A-III, B-II, C-I', 1, 'Plasmogamy → Karyogamy → Meiosis.', 'U'],
      ['Re-NEET 2026', 'Mad cow disease is caused by:', 'Mycoplasma sp.~Prions~Viroids~Aspergillus sp.', 1, 'BSE = prion (misfolded protein).', 'V'],
      ['Re-NEET 2026', 'Match: A. Spherical · B. Rod · C. Comma · D. Spirillum — I. Vibrio · II. Cocci · III. Spirilla · IV. Bacilli', 'A-II, B-IV, C-I, D-III~A-I, B-III, C-II, D-IV~A-III, B-II, C-I, D-IV~A-II, B-I, C-IV, D-III', 0, 'Fig 2.1.', 'M'],
      ['Re-NEET 2026', 'Symbiotic associations between fungi and algae are called:', 'Chrysophytes~Lichens~Sponges~Mycorrhiza', 1, 'Mycorrhiza roots ke saath hota hai.', 'L'],
      ['Re-NEET 2026', 'Which of the following is not a prokaryote?', 'Fungi~Bacteria~Blue green algae~Mycoplasma', 0, 'Fungi eukaryotes hain.', 'F'],
      ['NEET 2026 (3 May, cancelled)', 'Main criteria for Whittaker’s Five Kingdom Classification included: A. Cell structure B. Body organisation C. Presence of flagellum D. Reproduction E. Phylogenetic relationships', 'A, B, C, D and E~B, C and D only~A, B, D and E only~A, B and E only', 2, 'Flagellum criterion nahi.', 'F'],
      ['NEET 2025', 'Which of following organisms cannot fix nitrogen? A. Azotobacter B. Oscillatoria C. Anabaena D. Volvox E. Nostoc', 'B only~E only~A only~D only', 3, 'Volvox eukaryotic alga hai; N₂ fixation sirf prokaryotes karte hain.', 'M'],
      ['NEET 2025', 'Arrange in increasing order of complexity of body organisation: A. Multicellular heterotrophs with chitin wall. B. Heterotrophs with tissue/organ/organ system level. C. Prokaryotes with wall of polysaccharides and amino acids. D. Eukaryotic autotrophs with tissue/organ level. E. Eukaryotes with cellular body organisation.', 'A, C, E, D, B~C, E, A, B, D~A, C, E, B, D~C, E, A, D, B', 3, 'Monera → Protista → Fungi → Plantae → Animalia.', 'F'],
      ['NEET 2024 (Re-exam)', 'Match organisms with nutrition: (A) Euglenoid (B) Dinoflagellate (C) Slime mould (D) Plasmodium — (I) Parasitic (II) Saprophytic (III) Photosynthetic (IV) Switching between photosynthetic and heterotrophic', 'A-III, B-IV, C-II, D-I~A-IV, B-II, C-I, D-III~A-IV, B-III, C-II, D-I~A-IV, B-II, C-III, D-I', 2, 'Euglena = switching; slime mould = sapro.', 'P'],
      ['NEET 2024', 'Match: A. Rhizopus B. Ustilago C. Puccinia D. Agaricus — I. Mushroom II. Smut fungus III. Bread mould IV. Rust fungus', 'A-III, B-II, C-IV, D-I~A-I, B-III, C-II, D-IV~A-III, B-II, C-I, D-IV~A-IV, B-III, C-II, D-I', 0, 'Ustilago smut, Puccinia rust.', 'U'],
      ['NEET 2024', 'Which one of the following is not a criterion for classification of fungi?', 'Morphology of mycelium~Mode of nutrition~Mode of spore formation~Fruiting body', 1, 'NCERT 3 basis.', 'U'],
      ['NEET 2022', 'Statement I: Mycoplasma can pass through less than 1 micron filter. Statement II: Mycoplasma are bacteria with cell wall.', 'Both correct~Both incorrect~I correct, II incorrect~I incorrect, II correct', 2, 'Wall nahi.', 'M'],
      ['NEET 2022', 'Which of the following is a correct statement?', 'Cyanobacteria are autotrophic organisms classified under Monera~Bacteria are exclusively heterotrophic~Slime moulds are saprophytic organisms under Monera~Mycoplasma have DNA, ribosome and cell wall', 0, 'Slime mould Protista; Mycoplasma wall-less.', 'M'],
      ['NEET 2022', 'Asexual reproductive structure associated with Penicillium:', 'Zoospores~Conidia~Gemmules~Buds', 1, 'Exogenous conidia.', 'U'],
      ['NEET 2021', 'Which statement is correct?', 'Fusion of two cells is called karyogamy~Fusion of protoplasms between two motile or non-motile gametes is plasmogamy~Organisms depending on living plants are saprophytes~Some organisms fix N₂ in sheath cells', 1, 'Direct NCERT line.', 'U'],
      ['NEET 2020', 'Which is correct about viroids?', 'RNA with protein coat~Free RNA without protein coat~DNA with protein coat~Free DNA without protein coat', 1, 'Free RNA.', 'V'],
      ['NEET 2019', 'Which statement is incorrect?', 'Viroids lack a protein coat~Viruses are obligate parasites~Infective constituent in viruses is the protein coat~Prions consist of abnormally folded proteins', 2, 'Infective = genetic material.', 'V'],
      ['NEET 2019', 'Which statement is incorrect?', 'Morels and truffles are edible~Claviceps is a source of alkaloids and LSD~Conidia are exogenous, ascospores endogenous~Yeasts have filamentous bodies with long hyphae', 3, 'Yeast unicellular.', 'U'],
      ['NEET 2019', 'Match: (a) Saprophyte (b) Parasite (c) Lichens (d) Mycorrhiza — (i) fungi + plant roots (ii) decomposes dead matter (iii) lives on living plants/animals (iv) algae + fungi', 'a-i, b-ii, c-iii, d-iv~a-iii, b-ii, c-i, d-iv~a-ii, b-i, c-iii, d-iv~a-ii, b-iii, c-iv, d-i', 3, 'Definitions.', 'L'],
      ['NEET 2018', 'Which among the following is not a prokaryote?', 'Nostoc~Mycobacterium~Saccharomyces~Oscillatoria', 2, 'Yeast = fungus.', 'F'],
      ['NEET 2018', 'Select the wrong statement:', 'Pseudopodia are locomotory and feeding structures in Sporozoans~Mushrooms belong to Basidiomycetes~Cell wall is present in Fungi and Plantae~Mitochondria are powerhouse in all kingdoms except Monera', 0, 'Pseudopodia = amoeboids.', 'P'],
      ['NEET 2018', 'After karyogamy followed by meiosis, spores are produced exogenously in:', 'Agaricus~Alternaria~Neurospora~Saccharomyces', 0, 'Basidiospores.', 'U'],
      ['NEET 2018', 'Ciliates differ from all other protozoans in:', 'using pseudopodia~having contractile vacuole~using flagella~having two types of nuclei', 3, 'Macro + micronucleus.', 'P'],
      ['NEET 2018', 'Chief producers in the oceans are:', 'Cyanobacteria~Diatoms~Dinoflagellates~Euglenoids', 1, 'NCERT.', 'P'],
      ['NEET 2017', 'Viroids differ from viruses in having:', 'DNA with protein coat~DNA without protein coat~RNA with protein coat~RNA without protein coat', 3, 'No capsid.', 'V'],
      ['NEET 2017', 'Which are found in extreme saline conditions?', 'Archaebacteria~Eubacteria~Cyanobacteria~Mycobacteria', 0, 'Halophiles.', 'M'],
      ['NEET 2017 (Gujarati)', 'Which is not true of organisms in Monera?', 'Originated at least 3.5 billion years ago~Prokaryotic organisation~Autotrophic or heterotrophic~Reproduce by mitosis', 3, 'Fission, mitosis nahi.', 'M'],
      ['NEET 2017 (Gujarati)', 'Select the sac fungus:', 'Agaricus~Neurospora~Mucor~Albugo', 1, 'Ascomycete.', 'U'],
      ['NEET 2017 (Gujarati)', 'An example of flagellate protozoan is:', 'Paramoecium~Trypanosoma~Entamoeba~Plasmodium', 1, 'Flagella.', 'P'],
      ['NEET 2017 (Gujarati)', 'The protein coat around a virus is called:', 'Core~Capsid~Trichome~Capsule', 1, 'Capsid.', 'V'],
      ['NEET 2016 (II)', 'Which is wrong for fungi?', 'They are eukaryotic~All fungi possess a purely cellulosic wall~They are heterotrophic~Unicellular and multicellular', 1, 'Chitin.', 'U'],
      ['NEET 2016 (II)', 'Methanogens belong to:', 'Eubacteria~Archaebacteria~Dinoflagellates~Slime moulds', 1, 'NCERT 2.1.1.', 'M'],
      ['NEET 2016 (II)', 'Select the wrong statement.', 'Walls of diatoms are easily destructible~Diatomaceous earth is formed by cell walls of diatoms~Diatoms are chief producers in oceans~Diatoms are microscopic and float passively', 0, 'Indestructible.', 'P'],
      ['NEET 2016 (I)', 'Which statement is wrong for viroids?', 'They lack a protein coat~They are smaller than viruses~They cause infections~Their RNA is of high molecular weight', 3, 'Low mol. wt.', 'V'],
      ['NEET 2016 (I)', 'One of the major components of cell wall of most fungi is:', 'Chitin~Peptidoglycan~Cellulose~Hemicellulose', 0, 'Chitin.', 'U'],
      ['NEET 2016 (I)', 'Chrysophytes, Euglenoids, Dinoflagellates and Slime moulds are included in:', 'Monera~Protista~Fungi~Animalia', 1, 'Protista.', 'P'],
      ['AIPMT 2015', 'Which one of the following matches is correct?', 'Agaricus – Parasitic fungus – Basidiomycetes~Phytophthora – Aseptate mycelium – Basidiomycetes~Alternaria – Sexual reproduction absent – Deuteromycetes~Mucor – Conjugation – Ascomycetes', 2, 'Imperfect fungi.', 'U'],
      ['AIPMT 2014', 'Archaebacteria differ from eubacteria in:', 'Mode of nutrition~Cell shape~Mode of reproduction~Cell membrane structure', 3, 'Membrane lipids alag.', 'M'],
      ['AIPMT 2012', 'Maximum nutritional diversity is found in:', 'Plantae~Fungi~Animalia~Monera', 3, 'NCERT.', 'M'],
      ['AIPMT 2010', 'Correct statements: (a) Methanogens are archaebacteria producing methane in marshy areas (b) Nostoc is a filamentous BGA fixing N₂ (c) Chemosynthetic bacteria synthesize cellulose from glucose (d) Mycoplasma lack cell wall and survive without O₂', 'b, c~a, b, c~b, c, d~a, b, d', 3, '(c) galat.', 'M'],
      ['AIPMT 2009', 'T.O. Diener discovered a:', 'Free infectious DNA~Infectious protein~Bacteriophage~Free infectious RNA', 3, 'Viroid.', 'V'],
      ['AIPMT 2005', 'In a lichen, the fungus:', 'fixes nitrogen for alga~provides protection, anchorage and absorption~provides food~releases oxygen', 1, 'Mycobiont.', 'L']
    ];
    var list = R0.map(function (r, i) { return { id: 'p' + (i + 1), y: r[0], q: r[1], o: r[2].split('~'), a: r[3], why: r[4], tag: T[r[5]], c: COL[r[5]] }; });
    var NOTES = { F: 'Criteria, table 2.1, complexity order.', M: 'Shapes, cyanobacteria, mycoplasma, methanogens.', P: 'Diatoms, nutrition match, protozoa.', U: 'Sexual cycle, class examples, spores.', V: 'Viroid and prion facts.', L: 'Lichen vs mycorrhiza.' };
    var analysis = Object.keys(T).map(function (k) { return { tag: T[k], n: list.filter(function (x) { return x.tag === T[k]; }).length, c: COL[k], note: NOTES[k] }; }).sort(function (a, b) { return b.n - a.n; });
    return {
      listLabel: 'PYQ set (' + list.length + ' Qs, 2005–2026)',
      source: 'Year-tagged list: RankUp chapter PYQ page (updated Nov 2026); explanations NCERT ke hisaab se. Official NTA paper se ek baar match kar lena. 3 May 2026 paper cancel hua tha, uska sawal alag tag me hai.',
      marked: [], list: list, analysis: analysis,
      patterns: ['**2026 (re-exam)**: 5 seedhe NCERT sawal — plasmogamy, prion, shapes, lichen, prokaryote.', '**2025**: 2 sawal, dono **application** type (N₂ fixation, complexity order).', '**Match-the-list** sabse common: shapes, fungi examples, nutrition.', '**Wrong statement** me ek shabd badalta hai (destructible, high mol. wt, cellulosic).'],
      note: 'PW blueprint (2020–2026) 13 sawal dikhata hai; alag sources ki counting thodi alag hai.'
    };
  })();

  CH.lines = {
 "intro": "NCERT ki exact lines. 🟢 green aur 🟡 yellow = tumhari NCERT PDF ke highlights, ⚪ = important par highlight nahi. Year tag wahan hai jahan PYQ isi line se juda hai.",
 "groups": [
  {
   "t": "Classification ka itihaas (p.10)",
   "c": "34,197,94",
   "items": [
    {
     "k": "L1",
     "nc": "Since the dawn of civilisation, there have been many attempts to classify living organisms.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L2",
     "nc": "It was done instinctively not using criteria that were scientific but borne out of a need to use organisms for our own use – for food, shelter and clothing.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L3",
     "nc": "Aristotle was the earliest to attempt a more scientific basis for classification.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L4",
     "nc": "He used simple morphological characters to classify plants into trees, shrubs and herbs.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L5",
     "nc": "He also divided animals into two groups, those which had red blood and those that did not.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L6",
     "nc": "In Linnaeus' time a Two Kingdom system of classification with Plantae and Animalia kingdoms was developed that included all plants and animals respectively.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L7",
     "nc": "This system did not distinguish between the eukaryotes and prokaryotes, unicellular and multicellular organisms and photosynthetic (green algae) and non-photosynthetic (fungi) organisms.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L8",
     "nc": "Classification of organisms into plants and animals was easily done and was easy to understand, but, a large number of organisms did not fall into either category.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L9",
     "nc": "Besides, gross morphology a need was also felt for including other characteristics like cell structure, nature of wall, mode of nutrition, habitat, methods of reproduction, evolutionary relationships, etc.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L10",
     "nc": "Classification systems for the living organisms have hence, undergone several changes over the time.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L11",
     "nc": "Though plant and animal kingdoms have been a constant under all different systems, the understanding of what groups/organisms be included under these kingdoms have been changing; the number and nature of other kingdoms have also been understood differently by different scientists over the time.",
     "tag": "y",
     "yr": [],
     "why": ""
    }
   ]
  },
  {
   "t": "Five kingdom (p.11–12)",
   "c": "56,189,248",
   "items": [
    {
     "k": "L12",
     "nc": "R.H. Whittaker (1969) proposed a Five Kingdom Classification.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L13",
     "nc": "The main criteria for classification used by him include cell structure, body organisation, mode of nutrition, reproduction and phylogenetic relationships.",
     "tag": "g",
     "yr": [
      "NEET 2026"
     ],
     "why": "Criteria: cell, body, nutrition, reproduction, phylogeny."
    },
    {
     "k": "L14",
     "nc": "The three-domain system has also been proposed that divides the Kingdom Monera into two domains, leaving the remaining eukaryotic kingdoms in the third domain and thereby a six kingdom classification.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L15",
     "nc": "Earlier classification systems included bacteria, blue green algae, fungi, mosses, ferns, gymnosperms and the angiosperms under ‘Plants’.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L16",
     "nc": "The character that unified this whole kingdom was that all the organisms included had a cell wall in their cells.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L17",
     "nc": "It brought together the prokaryotic bacteria and the blue green algae (cyanobacteria) with other groups which were eukaryotic.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L18",
     "nc": "It also grouped together the unicellular organisms and the multicellular ones, say, for example, Chlamydomonas and Spirogyra were placed together under algae.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L19",
     "nc": "...while the green plants had a cellulosic cell wall.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L20",
     "nc": "When such characteristics were considered, the fungi were placed in a separate kingdom – Kingdom Fungi.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L21",
     "nc": "All prokaryotic organisms were grouped together under Kingdom Monera and the unicellular eukaryotic organisms were placed in Kingdom Protista.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L22",
     "nc": "Kingdom Protista has brought together Chlamydomonas, Chlorella (earlier placed in Algae within Plants and both having cell walls) with Paramoecium and Amoeba (which were earlier placed in the animal kingdom which lack cell wall).",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L23",
     "nc": "This happened because the criteria for classification changed.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L24",
     "nc": "This kind of changes will take place in future too depending on the improvement in our understanding of characteristics and evolutionary relationships.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L25",
     "nc": "Over time, an attempt has been made to evolve a classification system which reflects not only the morphological, physiological and reproductive similarities, but is also phylogenetic, i.e., is based on evolutionary relationships.",
     "tag": "y",
     "yr": [],
     "why": ""
    }
   ]
  },
  {
   "t": "Kingdom Monera (p.12–14)",
   "c": "245,158,11",
   "items": [
    {
     "k": "L26",
     "nc": "They are the most abundant micro-organisms.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L27",
     "nc": "Hundreds of bacteria are present in a handful of soil.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L28",
     "nc": "They also live in extreme habitats such as hot springs, deserts, snow and deep oceans where very few other life forms can survive.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L29",
     "nc": "Many of them live in or on other organisms as parasites.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L30",
     "nc": "Bacteria are grouped under four categories based on their shape: the spherical Coccus (pl.: cocci), the rod-shaped Bacillus (pl.: bacilli), the comma-shaped Vibrium (pl.: vibrio) and the spiral Spirillum (pl.: spirilla) (Figure 2.1).",
     "tag": "y",
     "yr": [
      "Re-NEET 2026"
     ],
     "why": "4 shapes match."
    },
    {
     "k": "L31",
     "nc": "Though the bacterial structure is very simple, they are very complex in behaviour.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L32",
     "nc": "Compared to many other organisms, bacteria as a group show the most extensive metabolic diversity.",
     "tag": "y",
     "yr": [
      "AIPMT 2012"
     ],
     "why": "Diversity max."
    },
    {
     "k": "L33",
     "nc": "Some of the bacteria are autotrophic, i.e., they synthesise their own food from inorganic substrates.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L34",
     "nc": "The vast majority of bacteria are heterotrophs, i.e., they depend on other organisms or on dead organic matter for food.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L35",
     "nc": "These bacteria are special since they live in some of the most harsh habitats such as extreme salty areas (halophiles), hot springs (thermoacidophiles) and marshy areas (methanogens).",
     "tag": "g",
     "yr": [
      "NEET 2017"
     ],
     "why": "Halophiles = salty."
    },
    {
     "k": "L36",
     "nc": "Archaebacteria differ from other bacteria in having a different cell wall structure and this feature is responsible for their survival in extreme conditions.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L37",
     "nc": "Methanogens are present in the gut of several ruminant animals such as cows and buffaloes and they are responsible for the production of methane (biogas) from the dung of these animals.",
     "tag": "g",
     "yr": [
      "NEET 2016, AIPMT 2011"
     ],
     "why": "Methanogens archaebacteria."
    },
    {
     "k": "L38",
     "nc": "They are characterised by the presence of a rigid cell wall, and if motile, a flagellum.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L39",
     "nc": "The cyanobacteria (also referred to as blue-green algae) have chlorophyll a similar to green plants and are photosynthetic autotrophs (Figure 2.2).",
     "tag": "g",
     "yr": [
      "NEET 2022"
     ],
     "why": "BGA = autotrophic Monera."
    },
    {
     "k": "L40",
     "nc": "The cyanobacteria are unicellular, colonial or filamentous, freshwater/marine or terrestrial algae.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L41",
     "nc": "The colonies are generally surrounded by gelatinous sheath.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L42",
     "nc": "They often form blooms in polluted water bodies.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L43",
     "nc": "Some of these organisms can fix atmospheric nitrogen in specialised cells called heterocysts, e.g., Nostoc and Anabaena.",
     "tag": "g",
     "yr": [
      "NEET 2025, AIPMT 2010"
     ],
     "why": "N₂ fixation."
    },
    {
     "k": "L44",
     "nc": "Chemosynthetic autotrophic bacteria oxidise various inorganic substances such as nitrates, nitrites and ammonia and use the released energy for their ATP production.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L45",
     "nc": "They play a great role in recycling nutrients like nitrogen, phosphorous, iron and sulphur.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L46",
     "nc": "The majority are important decomposers.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L47",
     "nc": "Many of them have a significant impact on human affairs.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L48",
     "nc": "Some are pathogens causing damage to human beings, crops, farm animals and pets.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L49",
     "nc": "Cholera, typhoid, tetanus, citrus canker are well known diseases caused by different bacteria.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L50",
     "nc": "Bacteria reproduce mainly by fission (Figure 2.3).",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L51",
     "nc": "Sometimes, under unfavourable conditions, they produce spores.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L52",
     "nc": "They also reproduce by a sort of sexual reproduction by adopting a primitive type of DNA transfer from one bacterium to the other.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L53",
     "nc": "The Mycoplasma are organisms that completely lack a cell wall.",
     "tag": "g",
     "yr": [
      "NEET 2022, AIPMT 2010"
     ],
     "why": "Wall nahi."
    },
    {
     "k": "L54",
     "nc": "They are the smallest living cells known and can survive without oxygen.",
     "tag": "g",
     "yr": [
      "AIPMT 2010"
     ],
     "why": "Smallest, anaerobic survival."
    },
    {
     "k": "L55",
     "nc": "Many mycoplasma are pathogenic in animals and plants.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L56",
     "nc": "Bacteria occur almost everywhere.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L57",
     "nc": "They may be photosynthetic autotrophic or chemosynthetic autotrophic.",
     "tag": "x",
     "yr": [],
     "why": ""
    }
   ]
  },
  {
   "t": "Kingdom Protista (p.14–16)",
   "c": "168,85,247",
   "items": [
    {
     "k": "L58",
     "nc": "All single-celled eukaryotes are placed under Protista, but the boundaries of this kingdom are not well defined.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L59",
     "nc": "Members of Protista are primarily aquatic.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L60",
     "nc": "This kingdom forms a link with the others dealing with plants, animals and fungi.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L61",
     "nc": "Some have flagella or cilia.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L62",
     "nc": "Protists reproduce asexually and sexually by a process involving cell fusion and zygote formation.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L63",
     "nc": "This group includes diatoms and golden algae (desmids).",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L64",
     "nc": "They are found in fresh water as well as in marine environments.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L65",
     "nc": "They are microscopic and float passively in water currents (plankton).",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L66",
     "nc": "In diatoms the cell walls form two thin overlapping shells, which fit together as in a soap box.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L67",
     "nc": "The walls are embedded with silica and thus the walls are indestructible.",
     "tag": "g",
     "yr": [
      "NEET 2016"
     ],
     "why": "Indestructible."
    },
    {
     "k": "L68",
     "nc": "Thus, diatoms have left behind large amount of cell wall deposits in their habitat; this accumulation over billions of years is referred to as ‘diatomaceous earth’.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L69",
     "nc": "Being gritty this soil is used in polishing, filtration of oils and syrups.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L70",
     "nc": "Diatoms are the chief ‘producers’ in the oceans.",
     "tag": "g",
     "yr": [
      "NEET 2018, 2016"
     ],
     "why": "Chief producers."
    },
    {
     "k": "L71",
     "nc": "These organisms are mostly marine and photosynthetic.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L72",
     "nc": "They appear yellow, green, brown, blue or red depending on the main pigments present in their cells.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L73",
     "nc": "The cell wall has stiff cellulose plates on the outer surface.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L74",
     "nc": "Most of them have two flagella; one lies longitudinally and the other transversely in a furrow between the wall plates.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L75",
     "nc": "Very often, red dinoflagellates (Example: Gonyaulax) undergo such rapid multiplication that they make the sea appear red (red tides).",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L76",
     "nc": "Toxins released by such large numbers may even kill other marine animals such as fishes.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L77",
     "nc": "Majority of them are fresh water organisms found in stagnant water.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L78",
     "nc": "Instead of a cell wall, they have a protein rich layer called pellicle which makes their body flexible.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L79",
     "nc": "They have two flagella, a short and a long one.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L80",
     "nc": "Though they are photosynthetic in the presence of sunlight, when deprived of sunlight they behave like heterotrophs by predating on other smaller organisms.",
     "tag": "y",
     "yr": [
      "NEET 2024 (Re)"
     ],
     "why": "Euglena mode switch."
    },
    {
     "k": "L81",
     "nc": "Interestingly, the pigments of euglenoids are identical to those present in higher plants.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L82",
     "nc": "Example: Euglena (Figure 2.4b).",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L83",
     "nc": "The body moves along decaying twigs and leaves engulfing organic material.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L84",
     "nc": "Under suitable conditions, they form an aggregation called plasmodium which may grow and spread over several feet.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L85",
     "nc": "During unfavourable conditions, the plasmodium differentiates and forms fruiting bodies bearing spores at their tips.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L86",
     "nc": "The spores possess true walls.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L87",
     "nc": "They are extremely resistant and survive for many years, even under adverse conditions.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L88",
     "nc": "The spores are dispersed by air currents.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L89",
     "nc": "All protozoans are heterotrophs and live as predators or parasites.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L90",
     "nc": "They are believed to be primitive relatives of animals.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L91",
     "nc": "Amoeboid protozoans: These organisms live in fresh water, sea water or moist soil.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L92",
     "nc": "They move and capture their prey by putting out pseudopodia (false feet) as in Amoeba.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L93",
     "nc": "Marine forms have silica shells on their surface.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L94",
     "nc": "Some of them such as Entamoeba are parasites.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L95",
     "nc": "Flagellated protozoans: The members of this group are either free-living or parasitic.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L96",
     "nc": "Example: Trypanosoma.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L97",
     "nc": "Ciliated protozoans: These are aquatic, actively moving organisms because of the presence of thousands of cilia.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L98",
     "nc": "They have a cavity (gullet) that opens to the outside of the cell surface.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L99",
     "nc": "The coordinated movement of rows of cilia causes the water laden with food to be steered into the gullet.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L100",
     "nc": "Sporozoans: This includes diverse organisms that have an infectious spore-like stage in their life cycle.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L101",
     "nc": "The most notorious is Plasmodium (malarial parasite) which causes malaria, a disease which has a staggering effect on human population.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L102",
     "nc": "Being eukaryotes, the protistan cell body contains a well defined nucleus and other membrane-bound organelles.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L103",
     "nc": "Most of them are photosynthetic.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L104",
     "nc": "Slime moulds are saprophytic protists.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L105",
     "nc": "The parasitic forms cause diaseases such as sleeping sickness.",
     "tag": "x",
     "yr": [],
     "why": ""
    }
   ]
  },
  {
   "t": "Kingdom Fungi (p.16–18)",
   "c": "236,72,153",
   "items": [
    {
     "k": "L106",
     "nc": "They show a great diversity in morphology and habitat.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L107",
     "nc": "You must have seen fungi on a moist bread and rotten fruits.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L108",
     "nc": "The common mushroom you eat and toadstools are also fungi.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L109",
     "nc": "White spots seen on mustard leaves are due to a parasitic fungus.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L110",
     "nc": "Some unicellular fungi, e.g., yeast are used to make bread and beer.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L111",
     "nc": "Some are the source of antibiotics, e.g., Penicillium.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L112",
     "nc": "They prefer to grow in warm and humid places.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L113",
     "nc": "With the exception of yeasts which are unicellular, fungi are filamentous.",
     "tag": "g",
     "yr": [
      "NEET 2019"
     ],
     "why": "Yeast unicellular."
    },
    {
     "k": "L114",
     "nc": "Their bodies consist of long, slender thread-like structures called hyphae.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L115",
     "nc": "The network of hyphae is known as mycelium.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L116",
     "nc": "The cell walls of fungi are composed of chitin and polysaccharides.",
     "tag": "g",
     "yr": [
      "NEET 2016"
     ],
     "why": "Chitin."
    },
    {
     "k": "L117",
     "nc": "Most fungi are heterotrophic and absorb soluble organic matter from dead substrates and hence are called saprophytes.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L118",
     "nc": "They can also live as symbionts – in association with algae as lichens and with roots of higher plants as mycorrhiza.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L119",
     "nc": "Reproduction in fungi can take place by vegetative means – fragmentation, fission and budding.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L120",
     "nc": "Asexual reproduction is by spores called conidia or sporangiospores or zoospores, and sexual reproduction is by oospores, ascospores and basidiospores.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L121",
     "nc": "Fusion of protoplasms between two motile or non-motile gametes called plasmogamy.",
     "tag": "g",
     "yr": [
      "Re-NEET 2026, NEET 2021"
     ],
     "why": "Plasmogamy."
    },
    {
     "k": "L122",
     "nc": "Fusion of two nuclei called karyogamy.",
     "tag": "g",
     "yr": [
      "Re-NEET 2026"
     ],
     "why": "Karyogamy."
    },
    {
     "k": "L123",
     "nc": "When a fungus reproduces sexually, two haploid hyphae of compatible mating types come together and fuse.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L124",
     "nc": "However, in other fungi (ascomycetes and basidiomycetes), an intervening dikaryotic stage (n + n, i.e., two nuclei per cell) occurs; such a condition is called a dikaryon and the phase is called dikaryophase of fungus.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L125",
     "nc": "The fungi form fruiting bodies in which reduction division occurs, leading to formation of haploid spores.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L126",
     "nc": "The morphology of the mycelium, mode of spore formation and fruiting bodies form the basis for the division of the kingdom into various classes.",
     "tag": "g",
     "yr": [
      "NEET 2024"
     ],
     "why": "Nutrition basis nahi."
    },
    {
     "k": "L127",
     "nc": "Members of phycomycetes are found in aquatic habitats and on decaying wood in moist and damp places or as obligate parasites on plants.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L128",
     "nc": "The mycelium is aseptate and coenocytic.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L129",
     "nc": "Asexual reproduction takes place by zoospores (motile) or by aplanospores (non-motile).",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L130",
     "nc": "These spores are endogenously produced in sporangium.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L131",
     "nc": "A zygospore is formed by fusion of two gametes.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L132",
     "nc": "These gametes are similar in morphology (isogamous) or dissimilar (anisogamous or oogamous).",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L133",
     "nc": "Some common examples are Mucor (Figure 2.5a), Rhizopus (the bread mould mentioned earlier) and Albugo (the parasitic fungi on mustard).",
     "tag": "g",
     "yr": [
      "NEET 2024"
     ],
     "why": "Rhizopus = bread mould."
    },
    {
     "k": "L134",
     "nc": "Commonly known as sac-fungi, the ascomycetes are mostly multicellular, e.g., Penicillium, or rarely unicellular, e.g., yeast (Saccharomyces).",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L135",
     "nc": "They are saprophytic, decomposers, parasitic or coprophilous (growing on dung).",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L136",
     "nc": "The asexual spores are conidia produced exogenously on the special mycelium called conidiophores.",
     "tag": "g",
     "yr": [
      "NEET 2022, 2019"
     ],
     "why": "Conidia exogenous."
    },
    {
     "k": "L137",
     "nc": "Sexual spores are called ascospores which are produced endogenously in sac like asci (singular ascus).",
     "tag": "g",
     "yr": [
      "NEET 2019"
     ],
     "why": "Ascospores endogenous."
    },
    {
     "k": "L138",
     "nc": "These asci are arranged in different types of fruiting bodies called ascocarps.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L139",
     "nc": "Some examples are Aspergillus (Figure 2.5b), Claviceps and Neurospora.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L140",
     "nc": "Neurospora is used extensively in biochemical and genetic work.",
     "tag": "g",
     "yr": [
      "NEET 2017, 2018"
     ],
     "why": "Neurospora sac fungus."
    },
    {
     "k": "L141",
     "nc": "Many members like morels and truffles are edible and are considered delicacies.",
     "tag": "g",
     "yr": [
      "NEET 2019"
     ],
     "why": "Edible."
    },
    {
     "k": "L142",
     "nc": "Commonly known forms of basidiomycetes are mushrooms, bracket fungi or puffballs.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L143",
     "nc": "They grow in soil, on logs and tree stumps and in living plant bodies as parasites, e.g., rusts and smuts.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L144",
     "nc": "The mycelium is branched and septate.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L145",
     "nc": "The asexual spores are generally not found, but vegetative reproduction by fragmentation is common.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L146",
     "nc": "The sex organs are absent, but plasmogamy is brought about by fusion of two vegetative or somatic cells of different strains or genotypes.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L147",
     "nc": "Some common members are Agaricus (mushroom) (Figure 2.5c), Ustilago (smut) and Puccinia (rust fungus).",
     "tag": "g",
     "yr": [
      "NEET 2024"
     ],
     "why": "Smut vs rust."
    },
    {
     "k": "L148",
     "nc": "Commonly known as imperfect fungi because only the asexual or vegetative phases of these fungi are known.",
     "tag": "g",
     "yr": [
      "AIPMT 2015"
     ],
     "why": "Imperfect."
    },
    {
     "k": "L149",
     "nc": "Once perfect (sexual) stages of members of dueteromycetes were discovered they were often moved to ascomycetes and basidiomycetes.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L150",
     "nc": "The deuteromycetes reproduce only by asexual spores known as conidia.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L151",
     "nc": "The mycelium is septate and branched.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L152",
     "nc": "Some members are saprophytes or parasites while a large number of them are decomposers of litter and help in mineral cycling.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L153",
     "nc": "Some examples are Alternaria, Colletotrichum and Trichoderma.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L154",
     "nc": "Some are the source of antibiotics; wheat rust-causing Puccinia is an important example of a disease-causing fungus.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L155",
     "nc": "Those that depend on living plants and animals are called parasites.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L156",
     "nc": "(iii) Meiosis in zygote resulting in haploid spores.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L157",
     "nc": "Karyogamy and meiosis take place in the basidium producing four basidiospores.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L158",
     "nc": "The basidiospores are exogenously produced on the basidium.",
     "tag": "x",
     "yr": [],
     "why": ""
    }
   ]
  },
  {
   "t": "Plantae & Animalia (p.19)",
   "c": "16,185,129",
   "items": [
    {
     "k": "L159",
     "nc": "Kingdom Plantae includes all eukaryotic chlorophyll-containing organisms commonly called plants.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L160",
     "nc": "A few members are partially heterotrophic such as the insectivorous plants or parasites.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L161",
     "nc": "Bladderwort and Venus fly trap are examples of insectivorous plants and Cuscuta is a parasite.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L162",
     "nc": "Life cycle of plants has two distinct phases – the diploid sporophytic and the haploid gametophytic – that alternate with each other.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L163",
     "nc": "This phenomenon is called alternation of generation.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L164",
     "nc": "This kingdom is characterised by heterotrophic eukaryotic organisms that are multicellular and their cells lack cell walls.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L165",
     "nc": "They digest their food in an internal cavity and store food reserves as glycogen or fat.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L166",
     "nc": "They follow a definite growth pattern and grow into adults that have a definite shape and size.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L167",
     "nc": "Plantae includes algae, bryophytes, pteridophytes, gymnosperms and angiosperms.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L168",
     "nc": "Their mode of nutrition is holozoic – by ingestion of food.",
     "tag": "x",
     "yr": [],
     "why": ""
    }
   ]
  },
  {
   "t": "Viruses, viroids, prions, lichens (p.19–21)",
   "c": "244,63,94",
   "items": [
    {
     "k": "L169",
     "nc": "In the five kingdom classification of Whittaker there is no mention of lichens and some acellular organisms like viruses, viroids and prions.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L170",
     "nc": "All of us who have suffered the ill effects of common cold or ‘flu’ know what effects viruses can have on us, even if we do not associate it with our condition.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L171",
     "nc": "Viruses did not find a place in classification since they are not considered truly ‘living’, if we understand living as those organisms that have a cell structure.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L172",
     "nc": "The viruses are non-cellular organisms that are characterised by having an inert crystalline structure outside the living cell.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L173",
     "nc": "Once they infect a cell they take over the machinery of the host cell to replicate themselves, killing the host.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L174",
     "nc": "Virus means venom or poisonous fluid.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L175",
     "nc": "Dmitri Ivanowsky (1892) recognised certain microbes as causal organism of the mosaic disease of tobacco (Figure 2.6a).",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L176",
     "nc": "These were found to be smaller than bacteria because they passed through bacteria-proof filters.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L177",
     "nc": "M.W. Beijerinek (1898) demonstrated that the extract of the infected plants of tobacco could cause infection in healthy plants and named the new pathogen “virus” and called the fluid as Contagium vivum fluidum (infectious living fluid).",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L178",
     "nc": "W.M. Stanley (1935) showed that viruses could be crystallised and crystals consist largely of proteins.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L179",
     "nc": "They are inert outside their specific host cell.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L180",
     "nc": "Viruses are obligate parasites.",
     "tag": "y",
     "yr": [
      "NEET 2019"
     ],
     "why": "Obligate."
    },
    {
     "k": "L181",
     "nc": "In addition to proteins, viruses also contain genetic material, that could be either RNA or DNA. No virus contains both RNA and DNA. A virus is a nucleoprotein and the genetic material is infectious.",
     "tag": "y",
     "yr": [
      "NEET 2019"
     ],
     "why": "Genetic material infectious."
    },
    {
     "k": "L182",
     "nc": "In general, viruses that infect plants have single stranded RNA and viruses that infect animals have either single or double stranded RNA or double stranded DNA. Bacterial viruses or bacteriophages (viruses that infect the bacteria) are usually double stranded DNA viruses (Figure 2.6b).",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L183",
     "nc": "The protein coat called capsid made of small subunits called capsomeres, protects the nucleic acid.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L184",
     "nc": "These capsomeres are arranged in helical or polyhedral geometric forms.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L185",
     "nc": "Viruses cause diseases like mumps, small pox, herpes and influenza.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L186",
     "nc": "In plants, the symptoms can be mosaic formation, leaf rolling and curling, yellowing and vein clearing, dwarfing and stunted growth.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L187",
     "nc": "In 1971, T.O. Diener discovered a new infectious agent that was smaller than viruses and caused potato spindle tuber disease.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L188",
     "nc": "It was found to be a free RNA; it lacked the protein coat that is found in viruses, hence the name viroid.",
     "tag": "g",
     "yr": [
      "NEET 2020, 2017"
     ],
     "why": "Free RNA."
    },
    {
     "k": "L189",
     "nc": "The RNA of the viroid was of low molecular weight.",
     "tag": "g",
     "yr": [
      "NEET 2016"
     ],
     "why": "Low mol. wt."
    },
    {
     "k": "L190",
     "nc": "In modern medicine certain infectious neurological diseases were found to be transmitted by an agent consisting of abnormally folded protein.",
     "tag": "g",
     "yr": [
      "NEET 2019, Re-2026"
     ],
     "why": "Prion."
    },
    {
     "k": "L191",
     "nc": "The agent was similar in size to viruses.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L192",
     "nc": "The most notable diseases caused by prions are bovine spongiform encephalopathy (BSE) commonly called mad cow disease in cattle and its analogous variant Cr–Jacob disease (CJD) in humans.",
     "tag": "y",
     "yr": [
      "Re-NEET 2026"
     ],
     "why": "Mad cow = prion."
    },
    {
     "k": "L193",
     "nc": "Lichens are symbiotic associations i.e. mutually useful associations, between algae and fungi.",
     "tag": "y",
     "yr": [
      "Re-NEET 2026, NEET 2019"
     ],
     "why": "Lichen."
    },
    {
     "k": "L194",
     "nc": "Algae prepare food for fungi and fungi provide shelter and absorb mineral nutrients and water for its partner.",
     "tag": "y",
     "yr": [],
     "why": ""
    },
    {
     "k": "L195",
     "nc": "Lichens are very good pollution indicators – they do not grow in polluted areas.",
     "tag": "g",
     "yr": [],
     "why": ""
    },
    {
     "k": "L196",
     "nc": "AIDS in humans is also caused by a virus.",
     "tag": "x",
     "yr": [],
     "why": ""
    },
    {
     "k": "L197",
     "nc": "The algal component is known as phycobiont and fungal component as mycobiont, which are autotrophic and heterotrophic, respectively.",
     "tag": "x",
     "yr": [],
     "why": ""
    }
   ]
  }
 ]
};


  /* ===== 3D & animation ===== */
  var VZ = {};
  VZ.h = function (tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; };
  VZ.btn = function (label, fn, c) { var b = VZ.h('button', '', label); b.type = 'button'; b.className = 'nc-btn'; if (c) b.style.setProperty('--c', c); b.onclick = fn; return b; };
  VZ.row = function () { return VZ.h('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0'); };
  VZ.canvas = function (host, w, hh) {
    var cv = VZ.h('canvas', 'width:100%;max-width:' + w + 'px;display:block;margin:0 auto;border-radius:12px;background:#0b1020;border:1px solid rgba(var(--c),.45);touch-action:none');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = w * dpr; cv.height = hh * dpr; cv.style.aspectRatio = w + ' / ' + hh;
    var ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    host.appendChild(cv);
    return { cv: cv, ctx: ctx, w: w, h: hh };
  };
  VZ.note = function (host, html) { var n = VZ.h('div', 'font-size:12px;line-height:1.7;margin-top:8px;color:var(--muted)', html); host.appendChild(n); return n; };
  VZ.loop = function (host, fn) {
    var stop = false;
    (function tick(t) { if (stop || !host.isConnected) return; try { fn(t); } catch (e) { console.error(e); return; } requestAnimationFrame(tick); })(0);
    return function () { stop = true; };
  };
  VZ.sel = function (opts, val, fn) {
    var s = VZ.h('select', 'background:#0f172a;color:#e2e8f0;border:1px solid rgba(var(--c),.5);border-radius:8px;padding:5px 8px;font-size:13px');
    opts.forEach(function (o) { var op = document.createElement('option'); op.value = Array.isArray(o) ? o[0] : o; op.textContent = Array.isArray(o) ? o[1] : o; s.appendChild(op); });
    s.value = val; s.onchange = function () { fn(s.value); }; return s;
  };
  VZ.lab = function (txt) { return VZ.h('span', 'font-size:12px;color:var(--muted)', txt); };
  VZ.slider = function (min, max, step, val, fn) {
    var r = VZ.h('input'); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = val; r.style.cssText = 'flex:1;min-width:120px;accent-color:rgb(var(--c))';
    r.oninput = function () { fn(parseFloat(r.value)); }; return r;
  };
  VZ.gcd = function (a, b) { return b ? VZ.gcd(b, a % b) : a; };
  VZ.rnd = function (n) { return Math.floor(Math.random() * n); };

  /* ---- tiny 3-D engine: yaw/pitch drag-rotate, perspective, painter's algorithm ---- */
  var V3 = {};
  V3.make = function (host, w, h, opt) {
    opt = opt || {};
    var c = VZ.canvas(host, w, h), ctx = c.ctx;
    var s = { cv: c.cv, ctx: ctx, w: w, h: h, yaw: opt.yaw == null ? 0.55 : opt.yaw, pitch: opt.pitch == null ? 0.28 : opt.pitch, k: opt.k || 120, d: opt.d || 6, f: opt.f || 6, auto: opt.auto !== false, items: [], drag: false };
    var lx = 0, ly = 0;
    c.cv.addEventListener('pointerdown', function (e) { s.drag = true; lx = e.clientX; ly = e.clientY; try { c.cv.setPointerCapture(e.pointerId); } catch (_) {} });
    c.cv.addEventListener('pointermove', function (e) {
      if (!s.drag) return;
      s.yaw += (e.clientX - lx) * 0.01; s.pitch = Math.max(-1.2, Math.min(1.2, s.pitch + (e.clientY - ly) * 0.01)); lx = e.clientX; ly = e.clientY;
    });
    var up = function () { s.drag = false; };
    c.cv.addEventListener('pointerup', up); c.cv.addEventListener('pointercancel', up);
    s.P = function (x, y, z) {
      var cy = Math.cos(s.yaw), sy = Math.sin(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch);
      var x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      var y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      var f = s.f / (s.f + z2 + s.d);
      return { x: s.w / 2 + x1 * f * s.k, y: s.h / 2 - y1 * f * s.k, z: z2, f: f };
    };
    s.begin = function () {
      if (s.auto && !s.drag) s.yaw += 0.004;
      ctx.clearRect(0, 0, s.w, s.h); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, s.w, s.h); s.items.length = 0;
    };
    s.line = function (a, b, col, wd, dash) {
      var p = s.P(a[0], a[1], a[2]), q = s.P(b[0], b[1], b[2]);
      s.items.push({ z: (p.z + q.z) / 2, d: function () { ctx.strokeStyle = col; ctx.lineWidth = (wd || 2) * (p.f + q.f) * 0.9; ctx.lineCap = 'round'; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.setLineDash([]); } });
    };
    s.ball = function (a, r, col, alpha) {
      var p = s.P(a[0], a[1], a[2]);
      s.items.push({ z: p.z, d: function () {
        var rr = r * p.f * s.k; ctx.globalAlpha = alpha == null ? 1 : alpha;
        var g = ctx.createRadialGradient(p.x - rr * 0.3, p.y - rr * 0.3, rr * 0.1, p.x, p.y, rr);
        g.addColorStop(0, '#ffffffaa'); g.addColorStop(0.25, col); g.addColorStop(1, col);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, rr), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      } });
    };
    s.ring = function (a, r, col, wd) {
      var p = s.P(a[0], a[1], a[2]);
      s.items.push({ z: p.z + 0.01, d: function () { ctx.strokeStyle = col; ctx.lineWidth = wd || 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, r * p.f * s.k, 0, 7); ctx.stroke(); } });
    };
    s.poly = function (pts, fill, stroke, alpha) {
      var ps = pts.map(function (a) { return s.P(a[0], a[1], a[2]); }), z = 0;
      ps.forEach(function (p) { z += p.z; }); z /= ps.length;
      s.items.push({ z: z, d: function () {
        ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(ps[0].x, ps[0].y);
        for (var i = 1; i < ps.length; i++) ctx.lineTo(ps[i].x, ps[i].y);
        ctx.closePath(); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } ctx.globalAlpha = 1;
      } });
    };
    s.box = function (cx, cy, cz, sx, sy, sz, col, edge) {
      var x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2, z0 = cz - sz / 2, z1 = cz + sz / 2;
      var shade = function (k) { return V3.shade(col, k); };
      s.poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], shade(1.15), edge);
      s.poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], shade(0.85), edge);
      s.poly([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], shade(0.7), edge);
      s.poly([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], shade(0.75), edge);
      s.poly([[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], shade(0.95), edge);
      s.poly([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], shade(0.55), edge);
    };
    s.text = function (a, txt, col, size, bold) {
      var p = s.P(a[0], a[1], a[2]);
      s.items.push({ z: p.z - 0.2, d: function () { ctx.fillStyle = col || '#e2e8f0'; ctx.font = (bold ? '700 ' : '600 ') + Math.round((size || 12) * (0.75 + p.f * 0.4)) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(txt, p.x, p.y); } });
    };
    s.flush = function () { s.items.sort(function (a, b) { return b.z - a.z; }); s.items.forEach(function (i) { i.d(); }); };
    s.hud = function (txt, x, y, col) { ctx.fillStyle = col || '#94a3b8'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(txt, x, y); };
    return s;
  };
  V3.shade = function (hex, k) {
    var h = hex.replace('#', ''), n = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16);
    var r = Math.min(255, Math.round(((n >> 16) & 255) * k)), g = Math.min(255, Math.round(((n >> 8) & 255) * k)), b = Math.min(255, Math.round((n & 255) * k));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  };
  V3.lerp = function (a, b, t) { return a + (b - a) * t; };
  V3.ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };

  function info(host) { var d = VZ.h('div', 'margin-top:8px;padding:10px 12px;border-radius:10px;background:rgba(var(--c),.10);border:1px solid rgba(var(--c),.35);font-size:13px;line-height:1.7'); host.appendChild(d); return d; }
  function fmt(s) { return String(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }

  function say(box, s) { box.innerHTML = fmt(s); }

  /* ---------- NCERT pages viewer ---------- */
  function pagesView(host) {
    var d = window.NCERT_B2_IMG;
    if (!d) { host.appendChild(VZ.h('div', 'padding:14px', 'ncert-img-2.js load nahi hui. Use ncert-ch2.js ke saath same folder me rakho.')); return; }
    var zoom = 100, row = VZ.row(), sel = VZ.h('select', 'background:#0f172a;color:#e2e8f0;border:1px solid rgba(var(--c),.5);border-radius:8px;padding:6px 8px');
    var sc = VZ.h('div', 'overflow:auto;max-height:70vh;background:#111827;border-radius:10px;padding:6px;-webkit-overflow-scrolling:touch');
    var imgs = d.pages.map(function (src, i) {
      var o = VZ.h('option'); o.value = i; o.textContent = 'NCERT p.' + (i + 10); sel.appendChild(o);
      var im = VZ.h('img', 'display:block;width:100%;margin:0 auto 10px;border-radius:6px;background:#fff'); im.src = src; im.alt = 'NCERT page ' + (i + 10); im.loading = 'lazy'; sc.appendChild(im); return im;
    });
    function setZoom(z) { zoom = Math.max(100, Math.min(300, z)); imgs.forEach(function (im) { im.style.width = zoom + '%'; }); }
    sel.onchange = function () { var im = imgs[+sel.value]; sc.scrollTop += im.getBoundingClientRect().top - sc.getBoundingClientRect().top; };
    row.appendChild(sel);
    row.appendChild(VZ.btn('➖', function () { setZoom(zoom - 40); }));
    row.appendChild(VZ.btn('➕ Zoom', function () { setZoom(zoom + 40); }));
    host.appendChild(row); host.appendChild(sc);
  }
  function openPages() {
    if (document.getElementById('b2-pages')) return;
    var o = VZ.h('div', 'position:fixed;inset:0;z-index:99999;background:#0b1020;color:#e2e8f0;padding:calc(10px + env(safe-area-inset-top,0px)) 10px 10px;overflow:auto;--c:56,189,248');
    o.id = 'b2-pages';
    var close = VZ.btn('✖ Band karo', function () { o.remove(); });
    o.appendChild(close); o.appendChild(VZ.h('b', 'margin-left:10px', '📖 NCERT Ch 2 · pages')); pagesView(o); document.body.appendChild(o);
  }
  /* "NCERT Pages" tab: engine ke NCERT Lines tab ke bagal me button jodta hai (sirf is chapter par) */
  function ourView(el) {
    var titles = (window.NCERT_CHAPTERS || []).map(function (c) { return c.title; });
    for (var n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      var tx = n.textContent;
      if (titles.some(function (t) { return t && tx.indexOf(t) >= 0; })) return tx.indexOf(CH.title) >= 0;
    }
    return false;
  }
  function addTab() {
    Array.prototype.forEach.call(document.querySelectorAll('button,[role="tab"]'), function (b) {
      var tx = b.textContent.trim();
      if (tx.length > 30 || !/(NCERT\s*)?Lines/i.test(tx)) return;
      var nx = b.nextElementSibling, mine = ourView(b);
      if (nx && nx.getAttribute('data-b2pages')) { if (!mine) nx.remove(); return; }
      if (!mine) return;
      var t = document.createElement(b.tagName); t.type = 'button'; t.className = b.className.replace(/\b(on|active|sel|selected)\b/g, '');
      t.setAttribute('style', b.getAttribute('style') || ''); t.setAttribute('data-b2pages', '1'); t.textContent = '📖 NCERT Pages';
      t.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openPages(); });
      b.parentNode.insertBefore(t, b.nextSibling);
    });
  }
  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    var pend = false;
    new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; addTab(); }, 120); }).observe(document.documentElement, { childList: true, subtree: true });
  }

  /* ---------- 3-D bacteria shapes ---------- */
  function mountShapes(host) {
    var row = VZ.row(); host.appendChild(row);
    var v = V3.make(host, 380, 280, { k: 95 }), kind = 'cocci', box = info(host);
    var INF = { cocci: '**Coccus** (pl. cocci) — spherical.', bacilli: '**Bacillus** (pl. bacilli) — rod shaped. Kuch me spore.', vibrio: '**Vibrium** (pl. vibrio) — comma shaped.', spirilla: '**Spirillum** (pl. spirilla) — spiral, flagella ke saath.' };
    [['cocci', 'Cocci'], ['bacilli', 'Bacilli'], ['vibrio', 'Vibrio'], ['spirilla', 'Spirilla']].forEach(function (o) { row.appendChild(VZ.btn(o[1], function () { kind = o[0]; say(box, INF[kind] + ' _Drag karke ghumao._'.replace(/_/g, '')); })); });
    say(box, INF.cocci + ' Drag karke ghumao.');
    function chain(fn, r, col, n) { for (var i = 0; i <= n; i++) { var p = fn(i / n); v.ball(p, typeof r === 'function' ? r(i / n) : r, col); } }
    VZ.loop(host, function (t) {
      v.begin(); var w = (t || 0) / 250;
      if (kind === 'cocci') [[-1, 0.5, 0], [-0.55, 0.6, 0.2], [0.6, 0.2, -0.4], [0.2, -0.5, 0.5], [-0.6, -0.6, -0.3], [1, -0.4, 0.2], [0.3, 0.8, 0.4]].forEach(function (p) { v.ball(p, 0.26, '#eab308'); });
      if (kind === 'bacilli') [[-0.7, 0.5, 0, 0.3], [0.5, -0.1, 0.4, -0.4], [-0.2, -0.8, -0.4, 0.1]].forEach(function (b) { chain(function (u) { return [b[0] + (u - 0.5) * 1.1, b[1] + (u - 0.5) * b[3], b[2]]; }, 0.2, '#22c55e', 12); });
      if (kind === 'vibrio') { chain(function (u) { var a = -1.3 + u * 2.6; return [Math.sin(a) * 0.9, Math.cos(a) * 0.9 - 0.5, 0]; }, function (u) { return 0.1 + 0.17 * Math.sin(u * 3); }, '#f97316', 22); for (var i = 0; i < 14; i++) v.ball([0.9 + i * 0.07, -0.26 - i * 0.03 + Math.sin(i * 0.8 - w) * 0.09, 0], 0.025, '#fde68a'); }
      if (kind === 'spirilla') { chain(function (u) { var a = u * 4 * Math.PI; return [(u - 0.5) * 2.6, Math.sin(a) * 0.35, Math.cos(a) * 0.35]; }, 0.13, '#c084fc', 60); [-1, 1].forEach(function (s) { for (var k = -1; k <= 1; k++) for (var i = 1; i < 12; i++) v.ball([s * (1.3 + i * 0.06), k * i * 0.045 + Math.sin(i - w) * 0.05, 0.35 + Math.cos(i - w) * 0.05], 0.018, '#e9d5ff'); }); }
      v.flush();
    });
  }

  /* ---------- 3-D phage / TMV ---------- */
  function mountVirus(host) {
    var row = VZ.row(); host.appendChild(row);
    var v = V3.make(host, 380, 330, { k: 100 }), kind = 'phage', box = info(host), cut = false;
    function upd() { say(box, kind === 'phage' ? '**Bacteriophage**: head (**dsDNA**) · collar · sheath · tail fibres. Bacteria ko infect karta hai.' : '**TMV**: rod shaped, **ssRNA** helix + **capsomeres** = capsid.' + (cut ? ' Coat hata kar RNA dekho.' : '')); }
    row.appendChild(VZ.btn('Bacteriophage', function () { kind = 'phage'; upd(); }));
    row.appendChild(VZ.btn('TMV', function () { kind = 'tmv'; upd(); }));
    row.appendChild(VZ.btn('✂️ Capsid aadha hatao', function () { cut = !cut; kind = 'tmv'; upd(); })); upd();
    VZ.loop(host, function () {
      v.begin(); var i;
      if (kind === 'phage') {
        var f = 1.618, P = [[0, 1, f], [0, -1, f], [0, 1, -f], [0, -1, -f], [1, f, 0], [-1, f, 0], [1, -f, 0], [-1, -f, 0], [f, 0, 1], [-f, 0, 1], [f, 0, -1], [-f, 0, -1]].map(function (p) { return [p[0] * 0.33, p[1] * 0.33 + 0.85, p[2] * 0.33]; });
        var d2 = function (a, b) { return Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2); };
        for (var a = 0; a < 12; a++) for (var b = a + 1; b < 12; b++) for (var c = b + 1; c < 12; c++) if (d2(P[a], P[b]) < 0.5 && d2(P[b], P[c]) < 0.5 && d2(P[a], P[c]) < 0.5) v.poly([P[a], P[b], P[c]], V3.shade('#22c55e', 0.6 + ((a + b + c) % 5) * 0.13), '#052e16', 0.75);
        for (i = 0; i < 40; i++) v.ball([Math.sin(i * 0.9) * 0.22, 0.6 + i * 0.012, Math.cos(i * 0.9) * 0.22], 0.035, '#f43f5e');
        v.ball([0, 0.22, 0], 0.13, '#a855f7');
        for (i = 0; i < 12; i++) v.ball([0, 0.1 - i * 0.085, 0], 0.13, i % 2 ? '#84cc16' : '#65a30d');
        v.box(0, -0.95, 0, 0.55, 0.1, 0.55, '#a78bfa');
        for (i = 0; i < 6; i++) { var an = i * Math.PI / 3, x = Math.cos(an), z = Math.sin(an); v.line([x * 0.25, -0.95, z * 0.25], [x * 0.85, -0.7, z * 0.85], '#c4b5fd', 2); v.line([x * 0.85, -0.7, z * 0.85], [x * 1.1, -1.45, z * 1.1], '#c4b5fd', 2); }
        v.text([0.9, 0.9, 0], 'Head (DNA)'); v.text([0.75, 0.2, 0], 'Collar'); v.text([0.7, -0.35, 0], 'Sheath'); v.text([1.2, -1.55, 0], 'Tail fibre');
      } else {
        for (i = 0; i < 150; i++) { var q = i * Math.PI / 6, y = -1.3 + i * 0.0165; if (!cut || y < 0.1) v.ball([Math.cos(q) * 0.55, y, Math.sin(q) * 0.55], 0.14, i % 2 ? '#a3e635' : '#84cc16'); }
        for (i = 0; i < 240; i++) { var u = i * Math.PI / 10; v.ball([Math.cos(u) * 0.33, -1.3 + i * 0.0108, Math.sin(u) * 0.33], 0.055, '#f43f5e'); }
        v.text([1, 1, 0], 'RNA'); v.text([1.05, -0.7, 0], 'Capsid');
      }
      v.flush();
    });
  }

  /* ---------- fungal sexual cycle ---------- */
  function mountCycle(host) {
    var row = VZ.row(); host.appendChild(row);
    var cv = VZ.canvas(host, 380, 230), x = cv.ctx, step = 0, cls = 1, box = info(host);
    var names = ['Phycomycetes', 'Ascomycetes', 'Basidiomycetes'];
    var TX = ['**1. Do compatible haploid (n) hyphae / gametes** paas aate hain.', '**2. Plasmogamy**: protoplasm judta hai, nuclei alag.', '**3. Dikaryon (n + n)** — dikaryophase.', '**4. Karyogamy**: nuclei fuse → 2n.', '**5. Meiosis** → haploid spores.'];
    function seq() { return cls === 0 ? [0, 1, 3, 4] : [0, 1, 2, 3, 4]; }
    function nuc(a, b, r, col, l) { x.fillStyle = col; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); x.fillStyle = '#000'; x.font = '700 11px sans-serif'; x.textAlign = 'center'; x.fillText(l, a, b + 4); }
    function upd() {
      var k = seq()[step];
      x.fillStyle = '#0b1020'; x.fillRect(0, 0, 380, 230); x.strokeStyle = '#86efac'; x.lineWidth = 3;
      var cell = function (a, b, rx, ry) { x.beginPath(); x.ellipse(a, b, rx, ry, 0, 0, 7); x.stroke(); };
      if (k === 0) { cell(105, 110, 65, 36); cell(275, 110, 65, 36); nuc(105, 110, 15, '#38bdf8', 'n'); nuc(275, 110, 15, '#f472b6', 'n'); }
      if (k === 1 || k === 2) { cell(190, 110, 110, 48); var g = k === 1 ? 55 : 24; nuc(190 - g, 110, 15, '#38bdf8', 'n'); nuc(190 + g, 110, 15, '#f472b6', 'n'); }
      if (k === 3) { cell(190, 110, 80, 52); nuc(190, 110, 27, '#c084fc', '2n'); }
      if (k === 4) {
        if (cls === 1) { x.beginPath(); x.roundRect ? x.roundRect(150, 20, 80, 190, 40) : x.rect(150, 20, 80, 190); x.stroke(); for (var i = 0; i < 8; i++) nuc(190, 40 + i * 21, 9, '#fbbf24', 'n'); }
        else if (cls === 2) { cell(190, 150, 55, 60); [-75, -26, 26, 75].forEach(function (d) { x.beginPath(); x.moveTo(190 + d * 0.5, 105); x.lineTo(190 + d, 55); x.stroke(); nuc(190 + d, 45, 13, '#fb7185', 'n'); }); }
        else { cell(190, 110, 90, 70); [[-35, -25], [35, -25], [-35, 25], [35, 25]].forEach(function (p) { nuc(190 + p[0], 110 + p[1], 13, '#fbbf24', 'n'); }); }
      }
      x.fillStyle = '#94a3b8'; x.font = '600 12px sans-serif'; x.textAlign = 'left'; x.fillText(names[cls], 10, 18);
      var extra = k === 4 ? [' Phyco me sexual structure = **zygospore**.', ' Ascospores **asci ke andar** (endogenous).', ' **4 basidiospores basidium ke bahar** (exogenous).'][cls] : '';
      if (cls === 0 && k === 3) extra = ' Phyco me dikaryophase ka zikr nahi — zygote/zygospore banta hai.';
      say(box, TX[k] + extra);
    }
    names.forEach(function (n, i) { row.appendChild(VZ.btn(n, function () { cls = i; step = 0; upd(); })); });
    var r2 = VZ.row(); host.appendChild(r2);
    r2.appendChild(VZ.btn('⬅ Peeche', function () { step = Math.max(0, step - 1); upd(); }));
    r2.appendChild(VZ.btn('Aage ➡', function () { step = Math.min(seq().length - 1, step + 1); upd(); })); upd();
  }

  /* ---------- protist lab ---------- */
  function mountProtist(host) {
    var row = VZ.row(); host.appendChild(row);
    var cv = VZ.canvas(host, 380, 240), x = cv.ctx, m = 'euglena', on = true, box = info(host);
    var TX = {
      euglena: ['☀️ Light: **photosynthesis** (autotroph). Pellicle, 2 unequal flagella.', '🌙 Dark: chhote organisms kha kar **heterotroph**.'],
      amoeba: ['**Pseudopodia** (false feet) se chalna aur prey gherna.', '**Pseudopodia** (false feet) se chalna aur prey gherna.'],
      para: ['**Cilia** ki rows food-wala paani **gullet** me dhakelti hain.', '**Cilia** ki rows food-wala paani **gullet** me dhakelti hain.'],
      slime: ['Suitable conditions: **plasmodium** phailta hai.', 'Unfavourable: **fruiting bodies** + spores (air se dispersal).']
    };
    function upd() { say(box, TX[m][on ? 0 : 1]); }
    [['euglena', 'Euglena'], ['amoeba', 'Amoeba'], ['para', 'Paramoecium'], ['slime', 'Slime mould']].forEach(function (o) { row.appendChild(VZ.btn(o[1], function () { m = o[0]; on = true; upd(); })); });
    row.appendChild(VZ.btn('🔁 Condition badlo', function () { on = !on; upd(); })); upd();
    function el(a, b, rx, ry, f) { x.fillStyle = f; x.beginPath(); x.ellipse(a, b, Math.max(1, rx), Math.max(1, ry), 0, 0, 7); x.fill(); }
    VZ.loop(host, function (t) {
      var w = (t || 0) / 300, i;
      x.fillStyle = (m === 'euglena' && on) ? '#1e3a5f' : '#0b1020'; x.fillRect(0, 0, 380, 240); x.lineWidth = 2;
      if (m === 'euglena') {
        if (on) el(330, 40, 20, 20, '#fde047'); el(190, 120, 100, 34, '#65a30d'); el(205, 120, 16, 16, '#a855f7'); el(110, 110, 6, 6, '#ef4444');
        for (i = 0; i < 7; i++) el(140 + i * 22, 108 + (i % 2) * 24, 9, 6, on ? '#14532d' : '#4d7c0f');
        x.strokeStyle = '#e2e8f0'; x.beginPath(); x.moveTo(92, 120); for (i = 0; i < 70; i++) x.lineTo(92 - i, 120 + Math.sin(i / 8 - w * 2) * i / 4); x.stroke(); x.beginPath(); x.moveTo(92, 115); x.lineTo(65, 95); x.stroke();
        if (!on) el(20 + (w * 14) % 75, 120, 7, 7, '#f59e0b');
      }
      if (m === 'amoeba') {
        var eat = (w / 8) % 1; x.fillStyle = '#38bdf8'; x.globalAlpha = 0.6; x.beginPath();
        for (i = 0; i <= 60; i++) { var a = i / 60 * 6.283, arm = Math.pow(Math.max(0, Math.cos(a - 0.5)), 8) + Math.pow(Math.max(0, Math.cos(a + 0.5)), 8), r = 58 + 8 * Math.sin(3 * a + w) + arm * 60 * eat; x.lineTo(170 + Math.cos(a) * r, 120 + Math.sin(a) * r); }
        x.fill(); x.globalAlpha = 1; el(160, 115, 18, 18, '#7c3aed'); el(285, 120, 10, 10, '#f59e0b');
      }
      if (m === 'para') {
        el(190, 120, 115, 48, '#f9a8d4'); x.strokeStyle = '#fbcfe8';
        for (i = 0; i < 70; i++) { var q = i / 70 * 6.283, px = 190 + Math.cos(q) * 115, py = 120 + Math.sin(q) * 48, s = Math.sin(w * 3 + i) * 5; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(q) * 11 + s, py + Math.sin(q) * 11); x.stroke(); }
        el(215, 110, 24, 15, '#9d174d'); el(180, 148, 30, 12, '#831843');
        for (i = 0; i < 4; i++) { var u = ((w / 6) + i / 4) % 1; el(90 + u * 90, 215 - u * 65, 4, 4, '#fde047'); }
      }
      if (m === 'slime') {
        if (on) { for (i = 0; i < 14; i++) { var b = i * 0.449, L = 60 + 50 * ((i % 3) / 2) + 12 * Math.sin(w + i); x.strokeStyle = '#facc15'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(190, 120); x.quadraticCurveTo(190 + Math.cos(b + 0.3) * L * 0.6, 120 + Math.sin(b + 0.3) * L * 0.5, 190 + Math.cos(b) * L * 1.4, 120 + Math.sin(b) * L * 0.8); x.stroke(); } el(190, 120, 46, 30, '#eab308'); }
        else { x.strokeStyle = '#a16207'; for (i = 0; i < 5; i++) { var sx = 80 + i * 55; x.lineWidth = 4; x.beginPath(); x.moveTo(sx, 210); x.lineTo(sx, 110 + (i % 2) * 30); x.stroke(); el(sx, 100 + (i % 2) * 30, 15, 15, '#d97706'); } for (i = 0; i < 24; i++) el((i * 47 + w * 22) % 380, 30 + (i * 29) % 70, 2.5, 2.5, '#fde68a'); }
      }
    });
  }

  /* ---------- mystery organism game ---------- */
  function mountGame(host) {
    var D = ['Nostoc|Prokaryote|Chlorophyll a|Heterocysts me N₂ fix', 'Mycoplasma|Wall bilkul nahi|Smallest cell|O₂ ke bina jee sakta', 'Methanogen|Marshy area / ruminant gut|Alag cell wall|Biogas', 'Diatom|Soap box wall|Silica|Chief producer', 'Gonyaulax|2 flagella|Cellulose plates|Red tide', 'Euglena|Pellicle|2 unequal flagella|Light me photo, dark me hetero', 'Trypanosoma|Parasite|Flagella|Sleeping sickness', 'Paramoecium|Cilia|Gullet|Aquatic protozoan', 'Plasmodium|Sporozoan|Infectious spore stage|Malaria', 'Rhizopus|Coenocytic mycelium|Zygospore|Bread mould', 'Albugo|Phycomycete|Parasite|Mustard par white spots', 'Neurospora|Ascus|Sac fungus|Genetics work', 'Yeast|Unicellular|Ascomycete|Bread aur beer', 'Puccinia|No sex organs|Basidium|Wheat rust', 'Ustilago|Basidiomycete|Plant parasite|Smut', 'Trichoderma|Sirf conidia|Septate|Imperfect fungus', 'Cuscuta|Plantae|Partially heterotrophic|Parasite (dodder)', 'Viroid|No protein coat|Free RNA|Potato spindle tuber', 'Prion|No nucleic acid|Misfolded|Mad cow disease', 'Lichen|2 organisms ek jaise|Phycobiont + mycobiont|Pollution indicator'].map(function (s) { return s.split('|'); });
    var info1 = info(host), row = VZ.row(), res = VZ.h('div', 'margin-top:6px;font-weight:700'), score = 0, total = 0, cur, shown;
    host.appendChild(row); host.appendChild(res);
    var r2 = VZ.row(); host.appendChild(r2);
    function show() { say(info1, '🕵️ Main kaun hoon?<br>' + cur.slice(1, 1 + shown).map(function (c, i) { return 'Clue ' + (i + 1) + ': **' + c + '**'; }).join('<br>')); }
    function next() {
      cur = D[Math.floor(Math.random() * D.length)]; shown = 1; res.textContent = 'Score ' + score + '/' + total; show(); row.innerHTML = '';
      var opts = [cur[0]]; while (opts.length < 4) { var o = D[Math.floor(Math.random() * D.length)][0]; if (opts.indexOf(o) < 0) opts.push(o); }
      opts.sort(function () { return Math.random() - 0.5; });
      var done = false;
      opts.forEach(function (o) { row.appendChild(VZ.btn(o, function () { if (done) return; done = true; total++; if (o === cur[0]) score++; res.textContent = (o === cur[0] ? '✅ Sahi! ' : '❌ Jawab: ' + cur[0] + '. ') + 'Score ' + score + '/' + total; })); });
    }
    r2.appendChild(VZ.btn('💡 Aur clue', function () { shown = Math.min(3, shown + 1); show(); }));
    r2.appendChild(VZ.btn('🔄 Next', next)); next();
  }

  CH.viz = [
    ['pages', '📖 NCERT Pages — poora chapter', B, 'Highlighted NCERT ke saare 13 pages; zoom aur page jump.', pagesView],
    ['shapes', '3-D bacteria shapes', A, 'Cocci, bacilli, vibrio, spirilla — drag karke ghumao.', mountShapes],
    ['virus', '3-D bacteriophage aur TMV', R, 'Labelled parts; TMV ke andar RNA dekho.', mountVirus],
    ['cycle', 'Fungal sexual cycle — step by step', P, 'Plasmogamy → dikaryon → karyogamy → meiosis, 3 classes.', mountCycle],
    ['protist', 'Protist lab (animation)', E, 'Euglena, Amoeba, Paramoecium, slime mould.', mountProtist],
    ['mystery', 'Mystery organism game', K, '3 clues se organism pehchano.', mountGame]
  ].map(function (v) { return { id: v[0], t: v[1], c: v[2], desc: v[3], mount: v[4] }; });

  window.NCERT_CHAPTERS.push(CH);
})();
