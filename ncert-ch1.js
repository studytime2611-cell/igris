/* IGRIS - NCERT Lab : Biology Class 12 · Chapter 1 - Sexual Reproduction in Flowering Plants
 * Data only. Engine: ncert.js. Figures: ncert/fig1-N.jpg (+ ncert-img-1.js embedded base64, cropped from NCERT PDF for personal study).
 * NEET year-marks in pyq.marked follow Rohan's PW blueprint (NEET 2020-2026 + Re-NEET 2026) + PW Brush-Up booklet.
 * Bold (**text**) = important / NCERT gold line.
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-12-1',
    subject: 'Biology',
    cls: 'XII',
    no: 1,
    unit: 'Reproduction',
    title: 'Sexual Reproduction in Flowering Plants',
    emoji: '🌸',
    c: '236,72,153',
    lead: 'Phool se phal tak ka poora safar: anther → pollen (male gametophyte), ovule → embryo sac (female gametophyte), pollination, double fertilisation, endosperm-embryo-seed-fruit aur exceptions (apomixis, polyembryony). Numbers + ploidy + NCERT one-liners = scoring chapter.',
    weight: 'PW blueprint ke hisab se NEET 2020-2026 + Re-NEET 2026 me kul 25 Qs (11 Easy, 9 Medium, 5 Hard). Pollination sabse zyada (10 Qs). 2025 me 5, 2026 me 3 + Re-NEET me 4 aaye.',

    steps: [
      {
        id: 's1', c: '236,72,153', emoji: '🌸', t: 'Step 1 · Flower — sexual reproduction ki site (Big picture)',
        fig: 'f1',
        body: [          "**All flowering plants show sexual reproduction.** Phool ke rang, khushboo, nectar aur alag-alag shapes — ye sab **pollination aur fertilisation me help** ke liye hain, sirf hamari sajawat ke liye nahi. Sexual reproduction ke **end products = fruits aur seeds**.",
          "Biologist ke liye flower **morphological aur embryological marvel** hai aur **sexual reproduction ki site** hai. Flower ke 4 whorls: **calyx (sepals), corolla (petals), androecium (♂), gynoecium (♀)**. Do sabse important reproductive units: **androecium (stamens ka whorl) aur gynoecium (pistil/carpels)**.",
          "Flower dikhne se **bahut pehle** decision ho chuka hota hai ki plant flower banayega: hormonal + structural changes → **floral primordium** ka differentiation → **inflorescence** (floral buds + flowers) → flower me androecium aur gynoecium differentiate hote hain.",
          "Chapter ka flow: **Pre-fertilisation** (stamen, pollen, pistil, ovule, pollination) → **Double fertilisation** → **Post-fertilisation** (endosperm, embryo, seed, fruit) → **Apomixis & polyembryony** (exceptions).",
          "[Extra · PW booklet] Flower ko **modified shoot** kehte hain kyunki ye floral meristem se banta hai aur sepals, petals, stamens, carpels = transformed leaf-like structures."
        ],
        key: ['Flower = site of sexual reproduction', 'Androecium = ♂ (whorl of stamens)', 'Gynoecium = ♀ (pistils)', 'End products = fruit + seed'],
        trick: 'Flow yaad rakho: Pre-fert → Pollination → Double fert → Post-fert → Exceptions (apomixis).',
        alert: 'Androecium = male, Gynoecium = female. Dono ko ulta mat likhna (gyne = girl).'
      },
      {
        id: 's2', c: '56,189,248', emoji: '🌾', t: 'Step 2 · Stamen aur Anther (Androecium — the male part)',
        fig: 'f2',
        body: [          "**Androecium = whorl of stamens** (male reproductive organ). Har **stamen = filament + anther**. **Filament** long, slender stalk hai; uska **proximal end thalamus ya petal** se attached hota hai. **Anther** terminal, generally **bilobed** structure hai.",
          "Stamens ki **number aur length alag-alag species me variable** hoti hai. 10 alag species ke stamens slide par rakho to size/shape/anther attachment ka bada variation dikhega.",
          "Typical angiosperm anther **bilobed** hai aur **har lobe me do theca** hote hain, yaani anther **dithecous** hai. Theca ke beech me aksar ek **longitudinal groove** hoti hai.",
          "Anther ka **transverse section (T.S.)** me anther **four-sided (tetragonal)** dikhta hai. Isme **4 microsporangia** corners par hote hain — **2 per lobe**. Bilobed nature T.S. me bahut clear dikhta hai.",
          "Microsporangia aage chalkar **pollen sacs** ban jate hain. Ye anther ki poori length me **longitudinally** extend hote hain aur **pollen grains se packed** rehte hain. NCERT summary: **anther = bilobed, dithecous, tetrasporangiate**."
        ],
        key: ['Stamen = filament + anther', 'Anther: bilobed, dithecous', '4 microsporangia (2 per lobe)', 'Microsporangia → pollen sacs'],
        trick: 'Anther count: 2 lobes × 2 = 4 microsporangia = 4 pollen sacs (tetrasporangiate).',
        alert: 'Re-NEET 2026: "bilobed anther ke har lobe me kitne theca?" → **2** (NCERT line: each lobe has two theca).'
      },
      {
        id: 's3', c: '34,197,94', emoji: '🧱', t: 'Step 3 · Microsporangium — 4 wall layers aur tapetum',
        fig: 'f3',
        body: [          "T.S. me **microsporangium near circular** dikhta hai. Ye generally **4 wall layers** se surrounded hota hai (bahar se andar): **epidermis → endothecium → middle layers → tapetum**.",
          "**Bahar ki 3 layers** (epidermis, endothecium, middle layers) ka kaam **protection** aur **anther ke dehiscence (phatne) me help** karke pollen release karna hai.",
          "**Sabse andar ki layer = tapetum.** Ye **developing pollen grains ko nourish** karti hai. Tapetal cells me **dense cytoplasm** hota hai aur ye **generally ek se zyada nucleus** rakhti hain (bi/multinucleate).",
          "Jab anther young hota hai, **sporogenous tissue** (compactly arranged homogenous cells) har microsporangium ke **centre** me hota hai. Yehi cells aage meiosis karke pollen banate hain.",
          "[Extra] NCERT puchta hai tapetal cells bi-nucleate kaise bante hain — **nuclear division ke baad cytokinesis na hone se** (endomitosis type). Ex. 17: tapetum pollen-wall ke liye nutrients/precursors (sporopollenin etc.) supply karta hai."
        ],
        key: ['4 layers: Epidermis, Endothecium, Middle layers, Tapetum', 'Outer 3 = protection + dehiscence', 'Tapetum = innermost, nourishes pollen', 'Tapetum: dense cytoplasm, >1 nucleus'],
        trick: 'Bahar → andar: "E-E-M-T" = Epidermis, Endothecium, Middle, Tapetum.',
        alert: 'NEET 2025 A/R: tapetum dense cytoplasm + multinucleate (A true) aur multinuclearity nourishment efficiency badhati hai (R true, R explains A → option 2). Trap: **dehiscence me help tapetum nahi, outer 3 layers** karti hain.'
      },
      {
        id: 's4', c: '245,158,11', emoji: '🔬', t: 'Step 4 · Microsporogenesis — PMC se pollen tak',
        fig: 'f3',
        body: [          "Jaise anther develop hota hai, **sporogenous tissue ke cells meiotic divisions** karke **microspore tetrads** banate hain. **Har sporogenous cell ek potential Pollen Mother Cell (PMC) / microspore mother cell** hai.",
          "**PMC se meiosis dwara microspores banne ka process = microsporogenesis.** PMC **diploid (2n)** hoti hai; meiosis I → dyad, meiosis II → **tetrad of 4 haploid (n) microspores**.",
          "Microspores jaise bante hain, **4 cells ke cluster (microspore tetrad)** me arranged rehte hain. Anther **mature aur dehydrate** hone par microspores ek dusre se **dissociate** hokar **pollen grains** me develop hote hain.",
          "**Har microsporangium ke andar hazaron microspores/pollen grains** bante hain, jo **anther dehiscence** par release hote hain."
        ],
        key: ['PMC (2n) → meiosis → tetrad (n)', 'Microsporogenesis = PMC → microspores', 'Tetrad → separate → pollen grains', 'Thousands of pollen per microsporangium'],
        trick: 'Sequence: Sporogenous tissue → PMC → Tetrad → Pollen grains (S-P-T-P).',
        alert: 'NEET 2026 sequence Q: B (sporogenous tissue) → D (PMC) → A (tetrads) → C (pollen grains) = option 2. Ploidy: PMC 2n, microspores n.'
      },
      {
        id: 's5', c: '139,92,246', emoji: '🌼', t: 'Step 5 · Pollen grain — male gametophyte',
        fig: 'f5',
        body: [          "**Pollen grains = male gametophytes.** Generally **spherical, 25–50 µm** diameter. Hibiscus ke anther ko chhuo to yellow powdery pollen ungli par lagta hai.",
          "Pollen grain ki **prominent two-layered wall** hoti hai: bahar ki hard layer **exine = sporopollenin** (most resistant organic material known; high temperature, strong acids aur alkali jhel leta hai; **koi enzyme sporopollenin ko degrade nahi karta**). Andar ki thin continuous layer **intine = cellulose + pectin**.",
          "Exine me **germ pores** hote hain jahan **sporopollenin absent** hota hai. Pollen tube isi germ pore se nikalti hai. **Sporopollenin ki wajah se pollen grains fossils ke roop me well-preserved** rehte hain. Cytoplasm **plasma membrane** se surrounded hota hai.",
          "**Mature pollen grain me 2 cells:** **vegetative cell** (bada, abundant food reserve, large irregular nucleus) aur **generative cell** (chhota, spindle shaped, dense cytoplasm, vegetative cell ke cytoplasm me float karta hai).",
          "**60% se zyada angiosperms me pollen 2-celled stage par shed** hota hai. Baaki me **generative cell mitosis se divide** hokar **2 male gametes** banata hai → pollen **3-celled stage** par shed."
        ],
        key: ['Exine = sporopollenin', 'Intine = cellulose + pectin', 'Germ pores = no sporopollenin', '>60%: 2-celled; rest: 3-celled'],
        trick: 'Exine = EXtra tough (sporopollenin). Intine = INside, thin (cellulose + pectin).',
        alert: 'NEET Re-2024: pollen fossils me preserve kyun? → **exine**. 3-celled = vegetative + 2 male gametes.'
      },
      {
        id: 's6', c: '244,63,94', emoji: '🤧', t: 'Step 6 · Pollen allergy, products, viability aur pollen banks',
        fig: 'f6',
        body: [          "Kai species ke pollen **severe allergies aur bronchial afflictions** karte hain, jo **chronic respiratory disorders (asthma, bronchitis)** tak le ja sakte hain. **Parthenium (carrot grass)** — **imported wheat ke saath contaminant** ban kar India aaya, ab ubiquitous hai aur **pollen allergy** karta hai.",
          "Pollen grains **nutrients se rich** hote hain. Western countries me **pollen tablets aur syrups** food supplement ke roop me milte hain; claim hai ki **athletes aur race horses ki performance** badhti hai.",
          "Pollen **viability highly variable** hai aur **temperature + humidity** par depend karti hai. **Rice, wheat** me pollen **30 minutes** me viability kho deta hai; **Rosaceae, Leguminosae, Solanaceae** ke kuch members me **months tak viable**.",
          "Pollen ko **liquid nitrogen (−196°C)** me **years tak store** kar sakte hain. Aise **pollen banks** (seed banks jaise) **crop breeding programmes** me use hote hain."
        ],
        key: ['Parthenium came with imported wheat', 'Rice/wheat pollen: 30 min viability', 'Rosaceae, Leguminosae, Solanaceae: months', 'Pollen bank: liquid N₂ (−196°C)'],
        trick: '30 min = Poaceae (rice, wheat). Months = "RLS" (Rosaceae, Leguminosae, Solanaceae).',
        alert: 'NEET 2021 + 2023 Manipur: "months tak viable" → **Rosaceae + Leguminosae** (aur Solanaceae). Poaceae wale option galat.'
      },
      {
        id: 's7', c: '56,189,248', emoji: '🌺', t: 'Step 7 · Gynoecium aur Pistil (the female part)',
        fig: 'f7',
        body: [          "**Gynoecium = flower ka female reproductive part.** Ye **single pistil (monocarpellary)** ya **multiple pistils (multicarpellary)** ka ho sakta hai.",
          "Multicarpellary me pistils **fused (syncarpous, e.g. Papaver)** ya **free (apocarpous, e.g. Michelia)** ho sakte hain.",
          "**Har pistil ke 3 parts: stigma, style, ovary.** **Stigma = pollen ke liye landing platform.** **Style = stigma ke neeche elongated slender part.** **Ovary = pistil ka basal bulged part**; iske andar **ovarian cavity (locule)** hoti hai, jisme **placenta** located hota hai.",
          "Placenta se **megasporangia (= ovules)** nikalte hain. **Ovules ki number** ek bhi ho sakti hai (**wheat, paddy, mango**) ya bahut zyada (**papaya, watermelon, orchids**)."
        ],
        key: ['Pistil = stigma + style + ovary', 'Syncarpous = fused; Apocarpous = free', 'Ovules arise from placenta', '1 ovule: wheat, paddy, mango'],
        trick: 'Syn = same/together (fused). A-pocarpous = apart (free).',
        alert: 'Ovule = megasporangium. Wind-pollinated flowers me **ek hi ovule per ovary** (NEET 2020: "many ovules" = incorrect).'
      },
      {
        id: 's8', c: '34,197,94', emoji: '🥚', t: 'Step 8 · Ovule (megasporangium) ki structure',
        fig: 'f7',
        body: [          "**Ovule** ek chhota structure hai jo **placenta se funicle (stalk)** ke dwara attached hota hai. **Ovule ka body funicle se jis region me fused hota hai use hilum kehte hain** — yani **hilum = ovule + funicle ka junction**.",
          "Har ovule me **1 ya 2 protective envelopes = integuments** hote hain. Integuments **nucellus ko encircle** karte hain, sirf **tip par ek chhota opening = micropyle** chhod ke. Micropyle ke **opposite basal part = chalaza**.",
          "Integuments ke andar **nucellus** (mass of cells) hota hai. **Nucellus cells me abundant reserve food** hota hai. Nucellus me hi **embryo sac (female gametophyte)** located hota hai. Ovule me generally **ek embryo sac, ek megaspore se** banta hai.",
          "Figure 1.7d me dikhaya gaya ovule **anatropous** type ka hai."
        ],
        key: ['Funicle = stalk', 'Hilum = ovule–funicle junction', 'Integuments (1–2), micropyle at tip', 'Chalaza = basal, opposite micropyle', 'Nucellus = reserve food'],
        trick: 'Rasta: Placenta → Funicle → Hilum → Ovule body. Micropyle (entry gate) ↔ Chalaza (back door).',
        alert: 'NEET 2020: "body of ovule fused with funicle at?" → **Hilum** (not chalaza). NEET Re-2024: reserve food store → **nucellus**.'
      },
      {
        id: 's9', c: '245,158,11', emoji: '🧬', t: 'Step 9 · Megasporogenesis aur Embryo sac (female gametophyte)',
        fig: 'f8',
        body: [          "**Megaspore Mother Cell (MMC) se megaspores banne ka process = megasporogenesis.** Ovule generally nucellus ke **micropylar region me ek single MMC** differentiate karta hai — **large cell, dense cytoplasm, prominent nucleus**. MMC **2n** hota hai.",
          "MMC **meiosis** karta hai → **4 haploid megaspores** (megaspore tetrad). Zyadatar flowering plants me **ek megaspore functional** hota hai aur **baaki 3 degenerate**. Sirf functional megaspore **female gametophyte (embryo sac)** me develop hota hai. Is method ko **monosporic development** kehte hain.",
          "Embryo sac formation: functional megaspore ka nucleus **mitosis** se 2 nuclei banata hai (opposite poles par) = **2-nucleate**; **2 aur sequential mitoses** → **4-nucleate** → **8-nucleate**. Ye divisions **strictly free-nuclear** hain (turant cell wall nahi banti). 8-nucleate stage ke baad **cell walls** lagti hain.",
          "**8 me se 6 nuclei cells me organise** hote hain; **2 polar nuclei** bade **central cell** me **egg apparatus ke neeche** rehte hain. **Micropylar end par 3 cells = egg apparatus (2 synergids + 1 egg).** Synergids ke micropylar tip par **filiform apparatus** hota hai jo **pollen tube ko guide** karta hai. **Chalazal end par 3 antipodals.**",
          "Isliye **typical angiosperm embryo sac maturity par 8-nucleate lekin 7-celled** hota hai. Ploidy: **nucellus 2n, MMC 2n, functional megaspore n, female gametophyte n.**"
        ],
        key: ['MMC (2n) → meiosis → 4 megaspores', 'Monosporic: 1 functional, 3 degenerate', '1 meiosis + 3 mitosis → 8 nuclei', '8-nucleate, 7-celled', 'Egg apparatus = 2 synergids + egg', 'Filiform apparatus guides pollen tube'],
        trick: 'Count: 3 (egg apparatus) + 3 (antipodals) + 1 (central cell) = 7 cells; nuclei = 6 + 2 polar = 8.',
        alert: 'NEET 2025: MMC → mature FG = **1 meiosis + 3 mitosis** (option 4). A/R 2025: "egg apparatus has 2 polar nuclei" = **false** (polar nuclei central cell me). NEET 2021: 8-nucleate, 7-celled.'
      },
      {
        id: 's10', c: '236,72,153', emoji: '🔁', t: 'Step 10 · Pollination — kinds (autogamy, geitonogamy, xenogamy)',
        fig: 'f9',
        body: [          "Male aur female gametes **non-motile** hain, isliye unhe milane ke liye **pollination** chahiye. **Pollination = anther se pollen grains ka stigma tak transfer.** Flowering plants ne iske liye **external agents** use karne ki amazing adaptations evolve ki hain.",
          "Source ke basis par **3 kinds**: **Autogamy** — same flower ke andar (anther → stigma). Khule flower me **complete autogamy rare** hai; synchrony in pollen release + stigma receptivity aur anther-stigma paas hona chahiye.",
          "**Chasmogamous flowers** normal (exposed anthers + stigma). **Cleistogamous flowers** kabhi **open nahi hote**; anthers aur stigma paas paas hote hain; **anthers bud me hi dehisce** hote hain → **invariably autogamous**; **pollinators ke bina bhi assured seed-set**. Examples: **Viola (pansy), Oxalis, Commelina** (dono type ke flowers banate hain).",
          "**Geitonogamy** — **same plant ke dusre flower** ke stigma par pollen. Functionally **cross-pollination** (agent chahiye) lekin genetically **autogamy jaisa** (pollen same plant se).",
          "**Xenogamy** — **different plant** ke stigma par pollen. **Ye hi akela type hai jo genetically different pollen grains stigma tak laata hai.**"
        ],
        key: ['Autogamy = same flower', 'Geitonogamy = diff flower, same plant', 'Xenogamy = diff plant → genetic variety', 'Cleistogamous = closed, always autogamous'],
        trick: 'Auto = self flower. Geito = "neighbour" flower (same plant). Xeno = stranger plant.',
        alert: 'NEET 2022: cleistogamous invariably autogamous (I ✔) + disadvantageous (no cross-pollination chance, II ✔) → both correct. Geitonogamy needs agent but is genetically self.'
      },
      {
        id: 's11', c: '56,189,248', emoji: '🌬️', t: 'Step 11 · Pollination agents (1): Wind aur Water',
        fig: 'f10',
        body: [          "Plants **2 abiotic agents (wind, water)** aur **1 biotic agent (animals)** use karte hain. **Majority plants biotic agents** use karte hain; abiotic bahut kam. Wind/water me pollen ka stigma par girna **chance factor** hai — isliye flowers **enormous amount of pollen** banate hain (ovules ke comparison me).",
          "**Wind pollination** (abiotic me zyada common): pollen **light aur non-sticky**; **well-exposed stamens**; **large, often feathery stigma**; **single ovule per ovary**; **numerous flowers inflorescence me packed**. Example: **corn cob — tassels = stigma + style**. **Grasses me common.**",
          "**Water pollination quite rare** — lagbhag **30 genera**, mostly **monocots**. Examples: **Vallisneria, Hydrilla** (fresh water), **Zostera** (marine seagrass). **Sabhi aquatic plants water-pollinated nahi**: **water hyacinth, water lily** ke flowers paani ke upar aate hain → **insects ya wind** se pollinate.",
          "**Vallisneria:** female flower **long stalk** se surface par aata hai; male flowers/pollen surface par release hote hain aur **water currents se passively** female flowers tak pahunchte hain. **Seagrasses:** female flowers **submerged**, pollen **inside water** release; pollen **long, ribbon-like**, passively carried. **Most water-pollinated species me pollen mucilaginous covering se wetting se protected.**",
          "**Wind aur water pollinated flowers colourful nahi hote aur nectar nahi banate** (animals ko attract karne ki zaroorat nahi). Algae, bryophytes, pteridophytes me water male gametes ke transport ka regular mode hai."
        ],
        key: ['Wind: light non-sticky pollen, feathery stigma, 1 ovule', 'Water: rare, ~30 genera, mostly monocots', 'Vallisneria, Hydrilla, Zostera = water pollinated', 'Water hyacinth/lily = insects or wind', 'Mucilage protects pollen'],
        trick: 'Wind = "WELL": Well-exposed stamens, Exposed feathery stigma, Light pollen, Lone ovule.',
        alert: 'NEET 2024: Vallisneria flowers **colourful + nectar = galat**; water lily **not** water pollinated ✔; mucilage ✔; ribbon pollen ✔; passive ✔ → B, C, D, E. NEET 2025 A/R (wind & water not colourful; huge pollen): both true but R **not** explanation → option 3. NEET 2020: water hyacinth/lily → insects or wind.'
      },
      {
        id: 's12', c: '34,197,94', emoji: '🐝', t: 'Step 12 · Pollination agents (2): Animals (biotic)',
        fig: 'f11',
        body: [          "**Majority flowering plants animals** se pollinate hote hain. **Bees, butterflies, flies, beetles, wasps, ants, moths, birds (sunbirds, humming birds) aur bats** common pollinators hain. **Insects me bees dominant biotic agents** hain. Kuch **primates (lemurs), arboreal rodents, reptiles (gecko, garden lizard)** bhi pollinators report hue hain.",
          "Animal-pollinated flowers aksar **kisi particular animal species ke liye adapted** hote hain. **Insect-pollinated flowers: large, colourful, fragrant, nectar-rich.** Chhote flowers ho to **inflorescence me cluster** hokar conspicuous bante hain. Animals ko **colour aur/ya fragrance** attract karta hai.",
          "**Flies aur beetles** wale flowers **foul odour** secrete karte hain. **Rewards: nectar aur pollen grains.** Kuch species me reward = **egg-laying ke liye safe place**: **Amorphophallus** (tallest flower, ~6 feet) aur **Yucca + moth** (**obligate mutualism**: moth ovary ke locule me eggs deta hai, flower moth se pollinate hota hai; larvae seeds develop hote hi nikalte hain).",
          "Animal visitor ke body par **sticky pollen** coat ho jata hai; jab wo stigma ko touch karta hai to pollination hota hai. **Pollen/nectar robbers** = wo visitors jo reward kha lete hain par pollination nahi karte."
        ],
        key: ['Bees = dominant insect pollinators', 'Insect flowers: large, colourful, fragrant, nectar', 'Fly/beetle flowers: foul odour', 'Yucca–moth = obligate mutualism', 'Amorphophallus = safe egg-laying site'],
        trick: 'Rewards = 3 N-P-E: Nectar, Pollen, Egg-laying place.',
        alert: 'NEET 2022: "moths and butterflies most dominant" = **INCORRECT** (bees dominant). NEET 2023: large colourful fragrant nectar flowers = **insect pollinated**. NEET 2023 Manipur: reward exchange = **mutualism**.'
      },
      {
        id: 's13', c: '244,63,94', emoji: '🚫', t: 'Step 13 · Outbreeding devices (self-pollination se bachna)',
        body: [          "Zyadatar flowering plants **hermaphrodite (bisexual) flowers** banate hain, isliye pollen apne hi stigma par girne ka chance rehta hai. **Continued self-pollination se inbreeding depression** hota hai. Isliye plants ne self-pollination ko **discourage** aur cross-pollination ko **encourage** karne ke devices evolve kiye.",
          "**Device 1:** **pollen release aur stigma receptivity synchronised nahi** — ya pollen pehle release (stigma baad me receptive) ya stigma pehle receptive. **Device 2:** **anther aur stigma alag positions** par — pollen same flower ke stigma tak nahi pahunchta. Ye dono **autogamy rokte hain**.",
          "**Device 3: self-incompatibility** — ek **genetic mechanism** jo **self-pollen** (same flower ya same plant ke flowers) ko ovules fertilise karne se rokta hai, **pollen germination ya pollen tube growth ko pistil me inhibit** karke.",
          "**Device 4: unisexual flowers.** **Monoecious** (male + female flowers same plant par; **castor, maize**) → **autogamy roka, geitonogamy nahi**. **Dioecious** (alag male aur female plants; **papaya**) → **autogamy aur geitonogamy dono roke**."
        ],
        key: ['Continued selfing → inbreeding depression', 'Asynchrony; different positions of anther/stigma', 'Self-incompatibility = genetic', 'Monoecious: castor, maize; Dioecious: papaya'],
        trick: '4 devices = Time (asynchrony), Place (position), Gene (self-incompat), Sex (unisexual).',
        alert: 'NEET 2019 Re: both autogamy + geitonogamy prevented → **Papaya** (dioecious). Dioecious plant prevents autogamy + geitonogamy (**not** xenogamy). Monoecious stops only autogamy.'
      },
      {
        id: 's14', c: '139,92,246', emoji: '⚗️', t: 'Step 14 · Pollen–pistil interaction (pollen tube ka safar)',
        fig: 'f12',
        body: [          "Pollination guarantee nahi deti ki **sahi (compatible) pollen** hi aayega — **dusri species ya self-incompatible same plant ka pollen** bhi stigma par aa sakta hai. **Pistil me pollen ko pehchanne ki ability** hoti hai: **compatible** to accept + post-pollination events promote; **incompatible** to **pollen germination (stigma par) ya pollen tube growth (style me) rok kar reject**.",
          "Ye recognition **pollen aur pistil ke beech continuous chemical dialogue** hai (pollen ke chemical components ↔ pistil ke components).",
          "Compatible pollination ke baad pollen **stigma par germinate** karke **germ pore** se **pollen tube** banata hai. Pollen ki contents tube me aa jati hain. Tube **stigma aur style ke tissues me grow** karke **ovary** tak pahunchti hai.",
          "**2-celled pollen** wale plants me **generative cell tube me divide** hokar 2 male gametes banata hai. **3-celled pollen** me tube **shuru se 2 male gametes** carry karti hai. Tube **micropyle** se ovule me jati hai, phir **filiform apparatus** ke through **ek synergid** me enter karti hai.",
          "**Pollen deposition se pollen tube ke ovule me enter hone tak ke saare events = pollen-pistil interaction** (dynamic process). Breeders is knowledge se incompatible pollinations me bhi desired hybrids bana sakte hain. [Practical: 10% sugar solution me pea/chickpea/Crotalaria/balsam/Vinca ka pollen 15–30 min me tube nikalta hai.]"
        ],
        key: ['Pistil recognises compatible vs incompatible', 'Chemical dialogue', 'Tube: stigma → style → ovary → micropyle → synergid', 'Filiform apparatus guides tube'],
        trick: 'Path: Stigma → Style → Ovary → Micropyle → Synergid (SSOMS).',
        alert: 'Re-NEET 2026: pollen tube guide karne wala = **Synergids** (filiform apparatus). Antipodals/central cell/polar nuclei nahi.'
      },
      {
        id: 's15', c: '245,158,11', emoji: '✂️', t: 'Step 15 · Artificial hybridisation — emasculation + bagging',
        body: [          "**Artificial hybridisation** crop improvement ke **major approaches** me se ek hai. Isme **sirf desired pollen** use hone chahiye aur **stigma ko contamination (unwanted pollen) se protect** karna hota hai. Ye **emasculation aur bagging** se hota hai.",
          "**Female parent bisexual flowers** bear kare to **anthers ko flower bud se pehle hi remove (anther dehisce hone se pehle) forceps se** karna padta hai = **emasculation**. Emasculated flowers ko **suitable size ke bag (generally butter paper)** se cover karte hain = **bagging** (contamination se bachane ke liye).",
          "Jab **bagged flower ka stigma receptive** ho jata hai, **male parent ke mature pollen** stigma par dust karte hain, flower ko **dobara bag** karte hain aur fruits develop hone dete hain.",
          "**Female parent unisexual flowers** produce kare to **emasculation ki zaroorat nahi**; sirf **female flower buds ko open hone se pehle bag** karte hain; stigma receptive hone par desired pollen se pollinate karke **rebag**."
        ],
        key: ['Emasculation = remove anthers (bud stage)', 'Bagging = butter-paper cover', 'Unisexual female: no emasculation, only bagging', 'Rebag after pollination'],
        trick: 'Bisexual: Emasculate → Bag → Pollinate → Rebag. Unisexual: Bag → Pollinate → Rebag.',
        alert: 'NEET Re-2022: unisexual flowers ko emasculate nahi karte **par bag karte hain**; emasculated flowers **anther removal ke turant baad aur pollination ke baad bag** hote hain → (b), (c), (d).'
      },
      {
        id: 's16', c: '236,72,153', emoji: '💥', t: 'Step 16 · Double fertilisation (unique to angiosperms)',
        fig: 'f13',
        body: [          "Pollen tube **synergid me enter** karke **2 male gametes synergid ke cytoplasm me release** karti hai. **Ek male gamete egg cell ki taraf** jaakar uske nucleus se fuse hota hai = **syngamy** → **diploid zygote (2n)**.",
          "**Dusra male gamete central cell ke 2 polar nuclei** se fuse hota hai → **triploid Primary Endosperm Nucleus (PEN, 3n)**. Ye **3 haploid nuclei ka fusion** hai, isliye **triple fusion** kehlata hai.",
          "Embryo sac me **do fusions (syngamy + triple fusion)** hone se isse **double fertilisation** kehte hain — **flowering plants ki unique event**.",
          "Triple fusion ke baad **central cell = Primary Endosperm Cell (PEC)** ban jata hai aur **endosperm** me develop hota hai; **zygote embryo** me develop hota hai.",
          "Fate: **synergids + antipodals degenerate** ho jate hain (Fig 1.13a). Ploidy yaad rakho: **synergid n, zygote 2n, PEN 3n**."
        ],
        key: ['Syngamy: male gamete + egg → zygote (2n)', 'Triple fusion: male gamete + 2 polar nuclei → PEN (3n)', 'Double fertilisation unique to angiosperms', 'PEC → endosperm; zygote → embryo'],
        trick: '2 fusions: 1 + 1 = zygote (2n); 1 + 2 = PEN (3n) → 3 haploid nuclei = triploid.',
        alert: 'NEET 2023: haploid, diploid, triploid sequence = **synergid, zygote, PEN**. NEET 2026: triploid cell = **primary endosperm cell**. NEET 2019: male gametes ka fate = ek egg se, doosra central cell nuclei se.'
      },
      {
        id: 's17', c: '34,197,94', emoji: '🥥', t: 'Step 17 · Post-fertilisation (1): Endosperm',
        body: [          "Double fertilisation ke baad **endosperm aur embryo development, ovule(s) ka seed(s) me aur ovary ka fruit me maturation** = **post-fertilisation events**.",
          "**Endosperm development embryo development se pehle** hota hai (kyun? — embryo ko **assured nutrition** milne ke liye; zyadatar zygotes tabhi divide karte hain jab thoda endosperm ban chuka ho).",
          "**Primary endosperm cell (PEC) bar-bar divide** hokar **triploid endosperm tissue** banata hai; cells **reserve food materials** se bhare rehte hain aur developing embryo ke nutrition me use hote hain.",
          "**Most common type = free-nuclear endosperm:** PEN **successive nuclear divisions** se **free nuclei** banata hai; baad me **cell wall formation** hoke endosperm **cellular** ho jata hai. **Coconut water = free-nuclear endosperm** (thousands of nuclei) aur **white kernel = cellular endosperm.**",
          "Endosperm ya to **embryo dwara poora consume** ho jata hai (**pea, groundnut, beans**) ya **mature seed me persist** karta hai (**castor, coconut**) aur germination ke time use hota hai."
        ],
        key: ['Endosperm precedes embryo', 'PEC → triploid endosperm', 'Free-nuclear is most common', 'Coconut water = free nuclear; kernel = cellular'],
        trick: 'Free nuclear first (no walls) → then cellular (walls). Coconut: water → kernel.',
        alert: 'Re-NEET 2026 / NEET 2026: endosperm triploid. 2n = 36 → n = 18 → endosperm 3n = **54**. Nucellus 24 → n = 12 → endosperm **36**. Coconut ka edible part = endosperm.'
      },
      {
        id: 's18', c: '56,189,248', emoji: '🌱', t: 'Step 18 · Post-fertilisation (2): Embryo (dicot vs monocot)',
        fig: 'f14',
        body: [          "**Embryo micropylar end par develop** hota hai jahan zygote situated hota hai. **Embryo development = embryogeny.** Monocot aur dicot dono me **early stages similar**: zygote → **proembryo → globular → heart-shaped → mature embryo** (Fig 1.13b).",
          "**Dicot embryo:** **embryonal axis + 2 cotyledons.** Cotyledons ke **upar ka axis = epicotyl** (jo **plumule/stem tip** par end hota hai). Cotyledons ke **neeche cylindrical part = hypocotyl** jo **radicle (root tip)** par end hota hai; root tip **root cap** se covered.",
          "**Monocot embryo:** **sirf ek cotyledon.** Grass family me ise **scutellum** kehte hain (embryonal axis ke ek side, lateral). Axis ke lower end par **radicle + root cap ek undifferentiated sheath coleorhiza** me enclosed. Scutellum attachment ke upar ka axis = **epicotyl**, jisme **shoot apex + few leaf primordia hollow foliar structure coleoptile** me enclosed.",
          "[PW booklet] **Epiblast = rudimentary cotyledon** (grass embryo me). NCERT Ex. 13: **hypocotyl vs epicotyl; coleoptile vs coleorhiza** — dono table me diye hain."
        ],
        key: ['Embryogeny: proembryo → globular → heart → mature', 'Dicot: 2 cotyledons; epicotyl/hypocotyl', 'Monocot: scutellum', 'Coleorhiza covers radicle; coleoptile covers shoot'],
        trick: 'Coleo-RHIZA = RHIZA (root) cover. Coleo-PTILE = shoot (leaf) cover. Epi = upar, Hypo = neeche.',
        alert: 'NEET 2025 match: **Scutellum = monocot cotyledon; Non-albuminous = groundnut; Epiblast = rudimentary cotyledon; Perisperm = persistent nucellus** (A-II, B-III, C-IV, D-I).'
      },
      {
        id: 's19', c: '139,92,246', emoji: '🌰', t: 'Step 19 · Post-fertilisation (3): Seed — structure aur types',
        fig: 'f15',
        body: [          "**Seed = angiosperms me sexual reproduction ka final product**; ise **fertilised ovule** bhi kehte hain. Seeds **fruits ke andar** banate hain. Typical seed = **seed coat(s) + cotyledon(s) + embryo axis.** Cotyledons simple, **thick aur swollen (food reserves)**, jaise legumes me.",
          "**Albuminous seeds** (endosperm ka part retain: **wheat, maize, barley, castor**) vs **non-albuminous / ex-albuminous** (endosperm embryo development me poora consume: **pea, groundnut**).",
          "Kuch seeds (**black pepper, beet**) me **nucellus ke remnants persist** karte hain = **perisperm** (residual persistent nucellus).",
          "**Integuments harden** hokar **tough seed coat** banate hain. **Micropyle seed coat me chhote pore ke roop me** reh jata hai → germination me **oxygen aur water entry** me help. Seed mature hone par **water content 10–15%** reh jata hai, **embryo ki metabolic activity slow** → **dormancy** (ya favourable conditions: adequate moisture, oxygen, suitable temperature par germination).",
          "**Seeds ke advantages:** pollination + fertilisation **water se independent** → seed formation dependable; dispersal strategies; **sufficient food reserves** seedling ke liye; **hard seed coat** protection; **new genetic combinations → variations**; **agriculture ka basis** (dehydration + dormancy se storage).",
          "**Longevity:** **Lupinus arcticus** (Arctic Tundra) ~**10,000 years** dormancy ke baad germinate; **Phoenix dactylifera (date palm)** ~**2000 years** purana seed (King Herod's palace, Dead Sea ke paas)."
        ],
        key: ['Seed = seed coat + cotyledon(s) + embryo axis', 'Albuminous: wheat, maize, barley, castor', 'Non-albuminous: pea, groundnut', 'Perisperm: black pepper, beet', 'Moisture 10–15% → dormancy'],
        trick: 'Perisperm = "Peri-sperm" jaise "Pepper & beet" → P & B = Persistent nucellus.',
        alert: 'NEET 2022 Re / 2019: **perisperm = persistent nucellus**. Re-NEET 2026: non-albuminous = **pea**. Ex.13(c): integument (ovule ka) → testa (seed ka outer coat); (d) perisperm (nucellus remnant) vs pericarp (ovary wall → fruit wall).'
      },
      {
        id: 's20', c: '245,158,11', emoji: '🍎', t: 'Step 20 · Post-fertilisation (4): Fruit — true, false, parthenocarpic',
        fig: 'f15',
        body: [          "Jaise **ovules seeds me** mature hote hain, **ovary fruit me** develop hoti hai — **dono simultaneously**. **Ovary wall → fruit wall = pericarp.** Fruits **fleshy** (guava, orange, mango) ya **dry** (groundnut, mustard) ho sakte hain; kai fruits me seed dispersal mechanisms evolve hue hain.",
          "Zyadatar plants me fruit banne tak **baaki floral parts degenerate hoke gir jate hain**. Par **apple, strawberry, cashew** me **thalamus bhi fruit formation me contribute** karta hai → **false fruits**. **Jo fruits sirf ovary se bante hain = true fruits.**",
          "Zyadatar species me fruit **fertilisation ka result** hai, par kuch me **bina fertilisation ke fruit** banta hai = **parthenocarpic fruit**; example **banana**. **Parthenocarpy growth hormones se induce** ki ja sakti hai aur aise fruits **seedless** hote hain.",
          "NCERT Ex.14: **apple false fruit kyun?** — edible part **thalamus** hai; **ovary** real fruit-part hai. Ex.16: parthenocarpy ke liye **seedless fruit pasand ho jaise grapes, orange, banana, watermelon, tomato (market value)**."
        ],
        key: ['Ovary → fruit; ovules → seeds', 'Pericarp = ovary wall', 'False fruit: apple, strawberry, cashew (thalamus)', 'Parthenocarpy: banana (no fertilisation)'],
        trick: 'False = thalamus ka haath (apple, strawberry, cashew = "ASC").',
        alert: 'NEET 2020: thalamus contributes → **false fruits** (not aggregate / parthenocarpic). Parthenocarpy ≠ apomixis (fruit vs seed without fertilisation).'
      },
      {
        id: 's21', c: '236,72,153', emoji: '♻️', t: 'Step 21 · Apomixis, Polyembryony aur hybrid seeds',
        fig: 'f15',
        body: [          "**Apomixis = fertilisation ke bina seed formation.** Kuch **Asteraceae aur grasses** me evolve hua. **Apomixis = asexual reproduction jo sexual reproduction ko mimic karta hai.**",
          "Apomictic seeds banne ke ways: (1) **diploid egg cell bina reduction division ke banta hai aur bina fertilisation embryo me develop** hota hai; (2) **Citrus aur Mango** jaisi varieties me **nucellar cells (embryo sac ke around)** divide hote hain, **embryo sac me protrude** hoke **embryos** ban jate hain.",
          "**Polyembryony = ek seed me ek se zyada embryos.** Citrus/orange ke seeds ko squeeze karke kai embryos dekhe ja sakte hain. **Apomictic embryos genetically clones** hote hain (maa plant jaise).",
          "**Hybrid seeds ka problem:** hybrids se productivity tremendously badhi hai, par **hybrid seeds har saal naye banane padte hain** (seed boyein to progeny me **segregation** → hybrid characters lost), isliye seeds **mehnge**. Agar hybrids ko **apomict** bana den to **no segregation** → **farmer har saal same hybrid seed reuse** kar sakta hai.",
          "Isiliye world me apomixis ki genetics samajhne aur **apomictic genes hybrid varieties me transfer** karne par **active research** chal rahi hai."
        ],
        key: ['Apomixis = seed without fertilisation', 'Asteraceae + grasses', 'Polyembryony: Citrus, Mango (nucellar embryos)', 'Apomictic hybrids: no segregation → reusable seeds'],
        trick: 'Apomixis = A-sexual in disguise. Poly-embryony = Poly (many) embryos in 1 seed.',
        alert: 'NEET Re-2022: apomictic hybrids → **farmers same seeds saal-dar-saal use kar sakte hain** (option 4). Polyembryony nucellar cells se aata hai (Citrus, Mango). PW 2025: apomixis offers uniformity of hybrid traits.'
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/fig1-1.jpg', t: 'Fig 1.1 · A diagrammatic representation of L.S. of a flower', cap: 'Labels: stigma, style, anther, filament, petal, sepal, ovary. Androecium (stamens) + gynoecium (pistil).', c: '236,72,153' },
      { id: 'f2', src: 'ncert/fig1-2.jpg', t: 'Fig 1.2 · (a) A typical stamen; (b) 3-D cut section of an anther', cap: 'Anther, filament (stalk), pollen sacs, pollen grains, line of dehiscence.', c: '56,189,248' },
      { id: 'f3', src: 'ncert/fig1-3.jpg', t: 'Fig 1.3 · T.S. of anther, microsporangium wall layers, dehisced anther', cap: 'Connective, epidermis, endothecium, middle layers, tapetum, sporogenous tissue, microspore mother cells, pollen grains.', c: '34,197,94' },
      { id: 'f4', src: 'ncert/fig1-4.jpg', t: 'Fig 1.4 · SEM of a few pollen grains', cap: 'Variety of pollen architecture — size, shape, exine designs.', c: '139,92,246' },
      { id: 'f5', src: 'ncert/fig1-5.jpg', t: 'Fig 1.5 · (a) Pollen tetrad; (b) stages of a microspore maturing into a pollen grain', cap: 'Vacuoles, nucleus, asymmetric spindle, vegetative cell, generative cell.', c: '139,92,246' },
      { id: 'f6', src: 'ncert/fig1-6.jpg', t: 'Fig 1.6 · Pollen products', cap: 'Pollen tablets/syrups used as food supplements (claimed to boost athletes and race horses).', c: '245,158,11' },
      { id: 'f7', src: 'ncert/fig1-7.jpg', t: 'Fig 1.7 · (a) Pistil of Hibiscus; (b) syncarpous Papaver; (c) apocarpous Michelia; (d) anatropous ovule', cap: 'Stigma, style, ovary, thalamus; carpels; hilum, funicle, micropyle, integuments, nucellus, embryo sac, chalazal pole.', c: '244,63,94' },
      { id: 'f8', src: 'ncert/fig1-8.jpg', t: 'Fig 1.8 · Megaspore tetrad, 2-4-8 nucleate stages, mature embryo sac', cap: 'MMC, dyad, tetrad; synergids, egg, central cell with 2 polar nuclei, antipodals; filiform apparatus.', c: '245,158,11' },
      { id: 'f9', src: 'ncert/fig1-9.jpg', t: 'Fig 1.9 · Self-pollinated, cross-pollinated and cleistogamous flowers', cap: 'Chasmogamous vs cleistogamous flowers on the same plant.', c: '236,72,153' },
      { id: 'f10', src: 'ncert/fig1-10.jpg', t: 'Fig 1.10 · A wind-pollinated plant', cap: 'Compact inflorescence with well-exposed stamens and feathery stigma.', c: '56,189,248' },
      { id: 'f11', src: 'ncert/fig1-11.jpg', t: 'Fig 1.11 · (a) Pollination by water in Vallisneria; (b) insect pollination', cap: 'Female flower at water surface, male flowers carried by water currents.', c: '34,197,94' },
      { id: 'f12', src: 'ncert/fig1-12.jpg', t: 'Fig 1.12 · Pollen germination, pollen tube path, egg apparatus', cap: '(a) pollen germinating on stigma; (b) tubes in style; (c) L.S. pistil; (d) tube entering synergid; (e) discharge of male gametes.', c: '139,92,246' },
      { id: 'f13', src: 'ncert/fig1-13.jpg', t: 'Fig 1.13 · Fertilised embryo sac and dicot embryo stages', cap: 'Zygote (2n), PEC/PEN (3n), degenerating synergids + antipodals; zygote → globular → heart-shaped → mature.', c: '236,72,153' },
      { id: 'f14', src: 'ncert/fig1-14.jpg', t: 'Fig 1.14 · (a) Dicot embryo; (b) L.S. of grass embryo', cap: 'Plumule, cotyledons, hypocotyl, radicle, root cap; scutellum, coleoptile, shoot apex, epiblast, coleorhiza.', c: '34,197,94' },
      { id: 'f15', src: 'ncert/fig1-15.jpg', t: 'Fig 1.15 · (a) Structure of some seeds; (b) False fruits (apple, strawberry)', cap: 'Seed coat, endosperm, cotyledon, scutellum, coleoptile, coleorhiza, pericarp; thalamus in apple/strawberry.', c: '245,158,11' }
    ],

    flows: [
      { id: 'w1', t: 'Poora chapter ek flow me', c: '236,72,153', nodes: [
        ['Flower (androecium + gynoecium)', 'Floral primordium → inflorescence → flower'],
        ['Microsporogenesis → pollen grain (male gametophyte)', 'Anther me'],
        ['Megasporogenesis → embryo sac (female gametophyte)', 'Ovule me'],
        ['Pollination → pollen-pistil interaction → pollen tube', 'Agents: wind, water, animals'],
        ['Double fertilisation', 'Syngamy + triple fusion'],
        ['Endosperm → embryo → seed; ovary → fruit', 'Post-fertilisation'],
        ['Exceptions: apomixis, polyembryony, parthenocarpy', 'Seed/fruit without fertilisation']
      ] },
      { id: 'w2', t: 'Microsporogenesis (anther me pollen banna)', c: '56,189,248', nodes: [
        ['Sporogenous tissue (centre of microsporangium)', 'Compact homogenous cells, 2n'],
        ['Pollen Mother Cell (PMC) / microspore mother cell', '2n — meiosis I → dyad → meiosis II'],
        ['Microspore tetrad (4 cells, n)', 'Cluster of 4'],
        ['Anther matures + dehydrates', 'Microspores dissociate'],
        ['Pollen grains', 'Hazaron per microsporangium; release at dehiscence']
      ] },
      { id: 'w3', t: 'Megasporogenesis + embryo sac formation (Polygonum type)', c: '245,158,11', nodes: [
        ['Single MMC (2n) in micropylar nucellus', 'Large cell, dense cytoplasm, prominent nucleus'],
        ['Meiosis → 4 megaspores (n)', '3 degenerate, 1 functional (monosporic)'],
        ['1st mitosis → 2-nucleate embryo sac', 'Nuclei move to opposite poles'],
        ['2nd mitosis → 4-nucleate', 'Free-nuclear (no wall)'],
        ['3rd mitosis → 8-nucleate', '4 at each pole'],
        ['Cell walls laid down → 7-celled', 'Egg apparatus (3) + antipodals (3) + central cell (2 polar nuclei)']
      ] },
      { id: 'w4', t: 'Pollen tube ka safar (pollen-pistil interaction)', c: '139,92,246', nodes: [
        ['Pollen lands on stigma', 'Recognition: compatible vs incompatible'],
        ['Compatible → pollen germinates via germ pore', 'Incompatible → rejection (no germination / tube growth)'],
        ['Tube grows through stigma + style', '2-celled pollen: generative cell divides here'],
        ['Reaches ovary → enters ovule via micropyle', ''],
        ['Enters one synergid via filiform apparatus', 'Releases 2 male gametes']
      ] },
      { id: 'w5', t: 'Double fertilisation', c: '236,72,153', nodes: [
        ['2 male gametes released in synergid', ''],
        ['Male gamete 1 + egg (syngamy)', 'Zygote (2n) → embryo'],
        ['Male gamete 2 + 2 polar nuclei (triple fusion)', 'PEN (3n) → PEC → endosperm'],
        ['Synergids + antipodals degenerate', 'Seed development begins']
      ] },
      { id: 'w6', t: 'Artificial hybridisation', c: '34,197,94', nodes: [
        ['Choose female parent', 'Bisexual flower or unisexual female'],
        ['Bisexual: emasculation (remove anthers in bud)', 'Unisexual female: skip'],
        ['Bagging (butter paper)', 'Prevents contamination'],
        ['Stigma receptive: dust pollen from male parent', ''],
        ['Rebag, fruits develop', 'Hybrid seeds']
      ] },
      { id: 'w7', t: 'Apomixis / polyembryony route (Citrus, Mango)', c: '245,158,11', nodes: [
        ['Nucellar cells around embryo sac start dividing', 'No fertilisation needed'],
        ['Protrude into embryo sac', ''],
        ['Develop into embryos', 'Many embryos in 1 ovule = polyembryony'],
        ['Seed with clonal embryos', 'No segregation → hybrid seed reusable']
      ] }
    ]
  };

  window.__NC1 = CH;
})();

(function () {
  'use strict';
  var CH = window.__NC1;

  CH.tables = [
    { id: 't1', t: 'Kinds of pollination — ek nazar me', c: '236,72,153',
      head: ['Type', 'Pollen kahan se?', 'Agent chahiye?', 'Genetic nature'],
      rows: [
        ['Autogamy', 'Same flower (anther → stigma)', 'Nahi (synchrony + anther/stigma paas hone chahiye; open flower me rare)', 'Self (no variety)'],
        ['Cleistogamy', 'Closed flower me hi (bud me anther dehisce)', 'Nahi — assured seed-set', 'Always autogamous (Viola, Oxalis, Commelina)'],
        ['Geitonogamy', 'Same plant ka dusra flower', 'Haan (functionally cross)', 'Genetically autogamy jaisa'],
        ['Xenogamy', 'Different plant (same species)', 'Haan', 'Genetically different pollen — only type']
      ],
      note: 'NEET: "genetically similar to autogamy but needs pollinator" = Geitonogamy; "brings genetically different pollen" = Xenogamy.' },
    { id: 't2', t: 'Pollinating agents — wind vs water vs insects', c: '56,189,248',
      head: ['Feature', 'Wind (anemophily)', 'Water (hydrophily)', 'Insects (entomophily)'],
      rows: [
        ['Pollen', 'Light, non-sticky', 'Mucilage-protected; ribbon-like in seagrasses', 'Generally sticky'],
        ['Flower', 'Small, numerous, packed in inflorescence; not colourful, no nectar', 'Not colourful, no nectar', 'Large, colourful, fragrant, nectar-rich (small → clustered)'],
        ['Sex organs', 'Well-exposed stamens; large feathery stigma; single ovule', 'Female flowers at surface (Vallisneria) or submerged (seagrass)', 'Anther + stigma touched by visitor'],
        ['Examples', 'Grasses, corn (tassels = stigma + style)', 'Vallisneria, Hydrilla, Zostera (rare; ~30 genera, monocots)', 'Bees (dominant), flies/beetles (foul odour), Yucca–moth, Amorphophallus'],
        ['Frequency', 'Most common abiotic', 'Quite rare', 'Majority of plants use biotic agents']
      ] },
    { id: 't3', t: 'Mature embryo sac — cells ka hisaab (7 cells, 8 nuclei)', c: '245,158,11',
      head: ['Part', 'Position', 'Cells', 'Nuclei', 'Role'],
      rows: [
        ['Egg cell', 'Micropylar end (egg apparatus)', '1', '1', 'Syngamy → zygote'],
        ['Synergids', 'Micropylar end (egg apparatus)', '2', '2', 'Filiform apparatus guides pollen tube'],
        ['Antipodals', 'Chalazal end', '3', '3', 'Degenerate after fertilisation'],
        ['Central cell', 'Centre (large)', '1', '2 polar nuclei', 'Triple fusion → PEN → endosperm'],
        ['TOTAL', '—', '7 cells', '8 nuclei', '"8-nucleate, 7-celled"']
      ] },
    { id: 't4', t: 'Ploidy cheat table (NEET ka favourite)', c: '139,92,246',
      head: ['Structure', 'Ploidy', 'Structure', 'Ploidy'],
      rows: [
        ['Sporogenous tissue / PMC', '2n', 'Nucellus / MMC', '2n'],
        ['Microspore / pollen grain', 'n', 'Functional megaspore / embryo sac', 'n'],
        ['Generative cell / male gamete', 'n', 'Egg, synergid, antipodal', 'n'],
        ['Vegetative cell', 'n', 'Each polar nucleus', 'n'],
        ['Zygote / embryo', '2n', 'PEN / PEC / endosperm', '3n'],
        ['Integument, seed coat, pericarp', '2n', 'Perisperm (nucellus remnant)', '2n']
      ],
      note: 'Formula: 2n = 36 → n = 18 → endosperm 3n = 54. Nucellus 24 → n = 12 → endosperm 36.' },
    { id: 't5', t: 'Microsporangium wall layers (bahar → andar)', c: '34,197,94',
      head: ['Layer', 'Order', 'Function'],
      rows: [
        ['Epidermis', '1 (outermost)', 'Protection; helps dehiscence'],
        ['Endothecium', '2', 'Protection; helps dehiscence'],
        ['Middle layers', '3', 'Protection; helps dehiscence'],
        ['Tapetum', '4 (innermost)', 'Nourishes pollen; dense cytoplasm, >1 nucleus']
      ],
      note: 'Sporogenous tissue = centre of microsporangium (2n) → PMC.' },
    { id: 't6', t: 'Outbreeding devices', c: '244,63,94',
      head: ['Device', 'Kya hota hai', 'Prevents'],
      rows: [
        ['Asynchrony', 'Pollen release aur stigma receptivity alag time par', 'Autogamy'],
        ['Different positions', 'Anther aur stigma alag jagah', 'Autogamy'],
        ['Self-incompatibility', 'Genetic block: self-pollen germination / tube growth inhibit', 'Self-fertilisation (autogamy + geitonogamy)'],
        ['Monoecy (castor, maize)', 'Male + female flowers same plant', 'Autogamy only'],
        ['Dioecy (papaya)', 'Alag male aur female plants', 'Autogamy + geitonogamy']
      ] },
    { id: 't7', t: 'Dicot vs Monocot embryo', c: '56,189,248',
      head: ['Feature', 'Dicot', 'Monocot (grass)'],
      rows: [
        ['Cotyledons', '2', '1 = scutellum (lateral)'],
        ['Root end', 'Radicle with root cap', 'Radicle + root cap enclosed in coleorhiza'],
        ['Shoot end', 'Epicotyl → plumule', 'Shoot apex + leaf primordia in coleoptile'],
        ['Extra', 'Hypocotyl below cotyledons', 'Epiblast = rudimentary cotyledon (PW)']
      ] },
    { id: 't8', t: 'Albuminous vs non-albuminous seeds + perisperm', c: '245,158,11',
      head: ['Type', 'Endosperm', 'Examples'],
      rows: [
        ['Albuminous', 'Retained (part)', 'Wheat, maize, barley, castor, coconut'],
        ['Non-albuminous (ex-albuminous)', 'Fully consumed by embryo', 'Pea, groundnut, beans'],
        ['Perisperm', 'Persistent nucellus remnant', 'Black pepper, beet']
      ] },
    { id: 't9', t: 'Fertilisation ke baad kya kya banta hai', c: '236,72,153',
      head: ['Before', 'After'],
      rows: [
        ['Zygote', 'Embryo'],
        ['Primary endosperm cell (PEC / 3n)', 'Endosperm'],
        ['Ovule', 'Seed'],
        ['Integuments', 'Seed coat (testa + tegmen) [Extra: testa = outer]'],
        ['Micropyle', 'Small pore in seed coat (O₂ + water entry)'],
        ['Ovary', 'Fruit'],
        ['Ovary wall', 'Pericarp (fruit wall)'],
        ['Nucellus', 'Usually consumed; persists as perisperm in beet/black pepper'],
        ['Synergids + antipodals', 'Degenerate'],
        ['Thalamus', 'False fruit part in apple, strawberry, cashew']
      ] },
    { id: 't10', t: 'NCERT Ex. 13 — differences', c: '34,197,94',
      head: ['Pair', 'First', 'Second'],
      rows: [
        ['Hypocotyl vs epicotyl', 'Hypocotyl: axis BELOW cotyledons, ends in radicle', 'Epicotyl: axis ABOVE cotyledons, ends in plumule'],
        ['Coleoptile vs coleorhiza', 'Coleoptile: sheath over shoot apex + leaf primordia (monocot)', 'Coleorhiza: sheath over radicle + root cap (monocot)'],
        ['Integument vs testa', 'Integument: envelope of ovule', 'Testa: outer layer of seed coat (ovule integument se)'],
        ['Perisperm vs pericarp', 'Perisperm: persistent nucellus (seed)', 'Pericarp: ovary wall → fruit wall']
      ] },
    { id: 't11', t: 'True fruit, false fruit, parthenocarpic fruit', c: '139,92,246',
      head: ['Type', 'Forms from', 'Example'],
      rows: [
        ['True fruit', 'Only ovary', 'Mango, guava, groundnut, mustard'],
        ['False fruit', 'Ovary + thalamus', 'Apple, strawberry, cashew'],
        ['Parthenocarpic fruit', 'Ovary without fertilisation; seedless; can be induced by growth hormones', 'Banana']
      ] },
    { id: 't12', t: 'Pollen viability + storage', c: '244,63,94',
      head: ['Case', 'Viability'],
      rows: [
        ['Rice, wheat (Poaceae)', '~30 minutes'],
        ['Some Rosaceae, Leguminosae, Solanaceae', 'Months'],
        ['Liquid nitrogen (−196°C)', 'Years — pollen banks for crop breeding']
      ] }
  ];

  function P(id, y, q, o, a, why, tag) { return { id: id, y: y, q: q, o: o, a: a, why: why, tag: tag }; }
  var AR = ['A galat, R sahi', 'A aur R dono sahi, R sahi explanation hai', 'A aur R dono sahi, lekin R sahi explanation nahi hai', 'A sahi, R galat'];

  CH.pyq = {
    source: 'Source: Rohan ka PW Chapterwise Blueprint (NEET 2020–2026 + Re-NEET 2026, 25 Qs) + PW Brush-Up booklet + PYQ list from parthgoyal.in (NEET 2019–2026). Answer keys third-party site se liye hain — NTA official key se ek baar verify kar lena. Options Hinglish me paraphrase kiye hain, matlab same.',
    marked: [
      { y: 'Re-NEET 2026', line: 'Anther bilobed; har lobe me do theca (dithecous); 4 microsporangia.', where: 'Anther · p.5' },
      { y: 'NEET 2025', line: 'Tapetum: dense cytoplasm, generally more than one nucleus; developing pollen ko nourish karta hai.', where: 'Microsporangium · p.5' },
      { y: 'NEET 2026', line: 'Sporogenous tissue → PMC → microspore tetrad → pollen grains (microsporogenesis).', where: 'Microsporogenesis · p.5–6' },
      { y: 'NEET Re-2024', line: 'Exine = sporopollenin; pollen grains fossils me well-preserved.', where: 'Pollen grain · p.7' },
      { y: 'NEET 2021, 2023 (Manipur)', line: 'Rosaceae, Leguminosae, Solanaceae pollen months tak viable; rice/wheat 30 min.', where: 'Viability · p.8' },
      { y: 'NEET 2020', line: 'Body of ovule funicle se hilum par fused.', where: 'Ovule · p.9' },
      { y: 'NEET Re-2024', line: 'Nucellus cells me abundant reserve food.', where: 'Ovule · p.9' },
      { y: 'NEET 2025, 2023 (Manipur), 2022 Ph-2, 2021', line: 'MMC → meiosis → 4 megaspores; functional megaspore + 3 free-nuclear mitoses; embryo sac 8-nucleate, 7-celled.', where: 'Embryo sac · p.10–11' },
      { y: 'Re-NEET 2026', line: 'Synergids ke filiform apparatus pollen tube ko guide karte hain.', where: 'Embryo sac · p.11, 17' },
      { y: 'NEET 2020 Re-Exam, 2024', line: 'Wind pollination: light non-sticky pollen, exposed stamens, feathery stigma, single ovule; corn tassels = stigma + style.', where: 'Wind · p.13' },
      { y: 'NEET 2019 Re, 2020, 2024, 2025', line: 'Water pollination: Vallisneria, Hydrilla, Zostera; mucilage; water hyacinth/lily = insects or wind; wind + water flowers colourless, no nectar.', where: 'Water · p.13' },
      { y: 'NEET 2022, 2023, 2023 (Manipur)', line: 'Bees dominant pollinators; insect flowers large, colourful, fragrant, nectar-rich; floral rewards = mutualism.', where: 'Animals · p.14' },
      { y: 'NEET 2021, 2022, 2023 (Manipur), 2026', line: 'Autogamy / cleistogamy / geitonogamy / xenogamy definitions.', where: 'Pollination kinds · p.11–12' },
      { y: 'NEET 2019 Re', line: 'Dioecy (papaya) prevents both autogamy and geitonogamy.', where: 'Outbreeding · p.15' },
      { y: 'NEET Re-2022', line: 'Emasculation + bagging; unisexual female flowers me emasculation nahi.', where: 'Hybridisation · p.17' },
      { y: 'NEET 2019, 2023, 2026', line: 'Double fertilisation: syngamy → zygote; triple fusion → PEN (3n); synergid n, zygote 2n, PEN 3n.', where: 'Double fert. · p.18' },
      { y: 'Re-NEET 2026', line: 'Endosperm triploid (PEN) — chromosome number 3n.', where: 'Endosperm · p.18–19' },
      { y: 'NEET 2025', line: 'Scutellum = monocot cotyledon; epiblast; non-albuminous seeds (groundnut); perisperm = persistent nucellus.', where: 'Embryo + seed · p.19–20' },
      { y: 'Re-NEET 2026', line: 'Non-albuminous seeds: pea, groundnut (endosperm completely consumed).', where: 'Seed · p.20' },
      { y: 'NEET 2019, 2022 Ph-2', line: 'Residual persistent nucellus = perisperm (black pepper, beet).', where: 'Seed · p.20' },
      { y: 'NEET 2020', line: 'Thalamus contributes to fruit → false fruits (apple, strawberry, cashew).', where: 'Fruit · p.20' },
      { y: 'NEET Re-2022', line: 'Apomictic hybrids: no segregation → farmers can reuse hybrid seeds.', where: 'Apomixis · p.23' }
    ],
    list: [
      P('p1', 'Re-NEET 2026', 'Typical bilobed angiosperm anther ke har lobe me kitne theca hote hain?', ['2', '6', '8', '12'], 0, 'Bilobed anther dithecous hai: **har lobe me 2 theca** (NCERT p.5).', 'Anther'),
      P('p2', 'Re-NEET 2026', 'Angiosperm ke female gametophyte me pollen tube ko guide karne wala part?', ['Antipodals', 'Synergids', 'Central cell', 'Polar nucleus'], 1, '**Synergids** ka **filiform apparatus** tube ko guide karta hai.', 'Fertilisation'),
      P('p3', 'Re-NEET 2026', 'Kaun sa plant non-albuminous seeds banata hai?', ['Wheat', 'Maize', 'Barley', 'Pea'], 3, '**Pea**: endosperm embryo se poora consume. Cereals albuminous.', 'Seed'),
      P('p4', 'Re-NEET 2026', 'Typical angiosperm ka diploid chromosome number 36 ho to uske endosperm me?', ['18', '36', '54', '72'], 2, 'Endosperm **3n**: n = 18 → 3 × 18 = **54**.', 'Endosperm'),
      P('p5', 'NEET 2026', 'Microsporogenesis ka sahi developmental sequence: A. Microspore tetrads B. Sporogenous tissue C. Pollen grains D. Pollen mother cells', ['D, A, C, B', 'B, D, A, C', 'B, D, C, A', 'A, D, C, B'], 1, '**Sporogenous tissue → PMC → tetrads → pollen grains** = B, D, A, C.', 'Microsporogenesis'),
      P('p6', 'NEET 2026', 'Inme se triploid cell kaun si hai?', ['Synergid', 'Central cell', 'Zygote', 'Primary endosperm cell'], 3, '**PEC** = male gamete + 2 polar nuclei (3n). Synergid n, zygote 2n.', 'Double fertilisation'),
      P('p7', 'NEET 2026', 'Pollination ka kaun sa type genetically alag pollen grains stigma tak laata hai?', ['Autogamy', 'Xenogamy', 'Geitonogamy', 'Cleistogamy'], 1, '**Xenogamy** — different plant se pollen.', 'Pollination'),
      P('p8', 'NEET 2025', 'MMC se mature female gametophyte banne tak kitne meiotic aur mitotic divisions?', ['No meiosis, 2 mitosis', '2 meiosis, 3 mitosis', '1 meiosis, 2 mitosis', '1 meiosis, 3 mitosis'], 3, 'MMC → **1 meiosis** → functional megaspore → **3 mitoses** → 8 nuclei.', 'Embryo sac'),
      P('p9', 'NEET 2025', 'Assertion: Tapetum cells me dense cytoplasm, generally >1 nucleus. Reason: Multiple nuclei developing microspore mother cells ko nourish karne ki efficiency badhate hain.', AR, 1, 'Dono true aur R explains A (NTA key option 2). Tapetum = nourishing layer.', 'Anther'),
      P('p10', 'NEET 2025', 'Match: A Scutellum, B Non-albuminous seed, C Epiblast, D Perisperm ↔ I Persistent nucellus, II Cotyledon of monocot seed, III Groundnut, IV Rudimentary cotyledon.', ['A-II, B-IV, C-III, D-I', 'A-II, B-III, C-IV, D-I', 'A-IV, B-III, C-II, D-I', 'A-IV, B-III, C-I, D-II'], 1, 'Scutellum–monocot cotyledon (II), non-albuminous–groundnut (III), epiblast–rudimentary cotyledon (IV), perisperm–persistent nucellus (I).', 'Seed'),
      P('p11', 'NEET 2025', 'Assertion: Typical unfertilised angiosperm embryo sac 8-nucleate aur 7-celled. Reason: Egg apparatus me 2 polar nuclei hote hain.', AR, 3, 'A sahi. R galat: egg apparatus = **egg + 2 synergids**; polar nuclei **central cell** me.', 'Embryo sac'),
      P('p12', 'NEET 2025', 'Assertion: Wind aur water pollinated flowers colourful nahi, nectar nahi. Reason: In flowers me enormous amount of pollen hota hai.', AR, 2, 'Dono true; lekin pollen zyada hona colour/nectar na hone ko explain **nahi** karta (animals attract karne ki zaroorat nahi).', 'Pollination'),
      P('p13', 'NEET 2024', 'Correct statements: A. Vallisneria flowers colourful + nectar B. Water lily water se pollinate nahi hota C. Zyadatar water-pollinated species me pollen wetting se protected D. Kuch hydrophytes ke pollen long ribbon-like E. Kuch hydrophytes me pollen paani me passively carry hota hai.', ['A, C, D, E only', 'B, C, D, E only', 'C, D, E only', 'A, B, C, D only'], 1, 'A galat (water-pollinated flowers colourless, no nectar). B, C, D, E sahi.', 'Pollination'),
      P('p14', 'NEET 2024', 'Figure (compact inflorescence, well-exposed stamens) ka correct description?', ['Cleistogamous flowers showing autogamy', 'Compact inflorescence showing complete autogamy', 'Wind pollinated plant inflorescence with well exposed stamens', 'Water pollinated flowers with mucilaginous stamens'], 2, 'NCERT Fig 1.10: **wind-pollinated** inflorescence, exposed stamens.', 'Pollination'),
      P('p15', 'NEET Re-2024', 'Ovule ka kaun sa part reserve food store karta hai?', ['Nucellus', 'Integument', 'Placenta', 'Funicle'], 0, '**Nucellus** me abundant reserve food.', 'Ovule'),
      P('p16', 'NEET Re-2024', 'Pollen grains fossils me preserve hote hain kyunki unme hota hai:', ['Epidermal layer', 'Tapetum', 'Exine layer', 'Intine layer'], 2, '**Exine = sporopollenin** (most resistant).', 'Pollen'),
      P('p17', 'NEET 2023', 'Fertilised embryo sac ke haploid, diploid, triploid structures sequentially:', ['Synergids, PEN, zygote', 'Antipodals, synergids, PEN', 'Synergids, zygote, PEN', 'Synergids, antipodals, polar nuclei'], 2, 'Synergid (n) → zygote (2n) → PEN (3n).', 'Double fertilisation'),
      P('p18', 'NEET 2023', 'Large, colourful, fragrant, nectar wale flowers kinme?', ['Insect pollinated plants', 'Bird pollinated plants', 'Bat pollinated plants', 'Wind pollinated plants'], 0, 'Insect pollinated.', 'Pollination'),
      P('p19', 'NEET 2023', 'Corn cob ke tassels ka function?', ['Insects attract karna', 'Pollen grains trap karna', 'Pollen disperse karna', 'Seeds protect karna'], 1, 'Tassels = **stigma + style**, wind se pollen trap.', 'Pollination'),
      P('p20', 'NEET 2023 (Manipur)', 'Plants animals ko pollen/nectar reward dete hain, animals pollination karte hain — ye example hai:', ['Commensalism', 'Mutualism', 'Amensalism', 'Competition'], 1, 'Dono ko benefit = **mutualism**.', 'Pollination'),
      P('p21', 'NEET 2023 (Manipur)', 'Kin families ke pollen months tak viable rehte hain?', ['Rosaceae, Liliaceae, Poaceae', 'Leguminosae, Solanaceae, Rosaceae', 'Solanaceae, Poaceae, Liliaceae', 'Brassicaceae, Liliaceae, Poaceae'], 1, '**Rosaceae, Leguminosae, Solanaceae**; Poaceae 30 min.', 'Pollen'),
      P('p22', 'NEET 2023 (Manipur)', 'Anther se same plant ke dusre flower ke stigma par pollen transfer?', ['Autogamy', 'Cleistogamy', 'Geitonogamy', 'Xenogamy'], 2, '**Geitonogamy**.', 'Pollination'),
      P('p23', 'NEET 2023 (Manipur)', 'Female gametophyte formation ka sahi sequence: (A) 3 successive free-nuclear divisions (B) 3 megaspores degenerate (C) MMC meiosis (D) 3 nuclei har pole par (E) wall formation → 7-celled', ['B, C, A, D, E', 'C, B, A, D, E', 'A, B, C, D, E', 'C, E, A, D, B'], 1, 'MMC meiosis → 3 degenerate → 3 free nuclear divisions → 4+4 nuclei → walls = **C, B, A, D, E**.', 'Embryo sac'),
      P('p24', 'NEET 2022', 'Pollination ke baare me INCORRECT statement?', ['Foul odour flies/beetles ko attract', 'Moths aur butterflies most dominant pollinating agents among insects', 'Water pollination quite rare', 'Abiotic me wind pollination zyada common'], 1, '**Bees** dominant hain, moths/butterflies nahi.', 'Pollination'),
      P('p25', 'NEET 2022', 'Statement I: Cleistogamous flowers invariably autogamous. Statement II: Cleistogamy disadvantageous (cross-pollination ka chance nahi).', ['I sahi, II galat', 'I galat, II sahi', 'Dono sahi', 'Dono galat'], 2, 'Dono NCERT ke hisab se sahi.', 'Pollination'),
      P('p26', 'NEET 2022 Ph-2', 'Beet ke seeds me perisperm banane wala persistent part?', ['Integument', 'Calyx', 'Endosperm', 'Nucellus'], 3, '**Persistent nucellus = perisperm.**', 'Seed'),
      P('p27', 'NEET 2022 Ph-2', 'Artificial hybridisation: (a) unisexual female flower buds ko bag nahi karte (b) unisexual female flowers ko emasculate nahi karte (c) emasculated flowers pollination ke baad bag (d) emasculated flowers anther removal ke baad bag (e) bisexual protogyny flowers kabhi select nahi', ['(a), (d), (e) only', '(a), (b), (c) only', '(b), (c), (d) only', '(b), (c), (e) only'], 2, 'Unisexual: emasculation nahi par bagging zaroori. NTA key = (b), (c), (d).', 'Pollination'),
      P('p28', 'NEET 2022 Ph-2', 'Embryo sac me egg apparatus generally:', ['1 egg, 2 synergids, 2 antipodals, 2 polar nuclei', '1 egg, 2 synergids, 3 antipodals, 2 polar nuclei', '1 egg, 2 synergids, 2 antipodals, 3 polar nuclei', '1 egg, 3 synergids, 2 antipodals, 2 polar nuclei'], 1, 'Egg apparatus = egg + 2 synergids; sahi embryo sac = 3 antipodals + 2 polar nuclei (NTA key 2).', 'Embryo sac'),
      P('p29', 'NEET 2022 Ph-2', 'Apomictic gene varieties aa jaye to kya expect karenge?', ['Sirf desired characters me segregation', 'Polyembryony, har seed se kai plantlets', 'Hybrid seeds me longer dormancy', 'Farmers hybrids ke seeds saal-dar-saal reuse kar sakte hain'], 3, 'Apomixis me **segregation nahi** → hybrid seeds reuse.', 'Apomixis'),
      P('p30', 'NEET 2021', 'Typical angiosperm embryo sac maturity par:', ['8-nucleate, 7-celled', '7-nucleate, 8-celled', '7-nucleate, 7-celled', '8-nucleate, 8-celled'], 0, '8 nuclei, 7 cells.', 'Embryo sac'),
      P('p31', 'NEET 2021', 'Ek plant ke anther se different plant ke stigma par pollen, jo genetically alag pollen laata hai:', ['Xenogamy', 'Geitonogamy', 'Chasmogamy', 'Cleistogamy'], 0, 'Xenogamy.', 'Pollination'),
      P('p32', 'NEET 2021', 'Kin families ke kuch members me pollen months tak viable rehta hai?', ['Poaceae; Rosaceae', 'Poaceae; Leguminosae', 'Poaceae; Solanaceae', 'Rosaceae; Leguminosae'], 3, 'Rosaceae + Leguminosae (NTA key 4).', 'Pollen'),
      P('p33', 'NEET 2020 Re-Exam', 'Plant parts jinme do generations ek ke andar ek hain: (a) anther ke andar pollen (b) germinated pollen with 2 male gametes (c) fruit ke andar seed (d) ovule ke andar embryo sac', ['(a) only', '(a), (b), (c)', '(c), (d)', '(a), (d)'], 3, 'Sporophyte (anther/ovule) ke andar gametophyte (pollen/embryo sac).', 'Gametophyte'),
      P('p34', 'NEET 2020 Re-Exam', 'Water hyacinth aur water lily me pollination kisse?', ['Insects ya wind', 'Sirf water currents', 'Wind aur water', 'Insects aur water'], 0, 'Flowers paani ke upar → insects/wind.', 'Pollination'),
      P('p35', 'NEET 2020', 'Ovule ka body funicle se kahan fused hota hai?', ['Hilum', 'Micropyle', 'Nucellus', 'Chalaza'], 0, '**Hilum.**', 'Ovule'),
      P('p36', 'NEET 2020', 'Kuch plants me thalamus fruit formation me contribute karta hai. Aise fruits?', ['Aggregate fruits', 'True fruits', 'Parthenocarpic fruit', 'False fruits'], 3, 'Thalamus → **false fruits** (apple, strawberry, cashew).', 'Fruit'),
      P('p37', 'NEET 2020 Re-Exam', 'Male aur female gametophytes ka independent free-living existence kinme NAHI hota?', ['Bryophytes', 'Pteridophytes', 'Algae', 'Angiosperms'], 3, 'Angiosperms (aur gymnosperms) me gametophytes reduced, sporophyte par dependent.', 'Gametophyte'),
      P('p38', 'NEET 2020 Re-Exam', 'Wind-pollinated plants ke liye INCORRECT?', ['Pollen light, non-sticky', 'Well-exposed stamens + stigma', 'Har ovary me bahut ovules', 'Flowers chhote, bright colour nahi'], 2, 'Wind-pollinated flowers me **single ovule** per ovary.', 'Pollination'),
      P('p39', 'NEET 2019', 'Kuch plants me female gamete bina fertilisation embryo bana leta hai. Ye phenomenon?', ['Autogamy', 'Parthenocarpy', 'Syngamy', 'Parthenogenesis'], 3, 'Unfertilised egg → embryo = **parthenogenesis** (apomixis ka ek way).', 'Apomixis'),
      P('p40', 'NEET 2019', 'Post-fertilisation development ke baare me INCORRECT?', ['Ovary → fruit', 'Zygote → embryo', 'Central cell → endosperm', 'Ovules → embryo sac'], 3, 'Ovules → **seeds**, embryo sac nahi.', 'Post-fertilisation'),
      P('p41', 'NEET 2019', 'Seed me persistent nucellus ko kehte hain:', ['Chalaza', 'Perisperm', 'Hilum', 'Tegmen'], 1, '**Perisperm.**', 'Seed'),
      P('p42', 'NEET 2019', 'Synergid me discharge hue male gametes ka fate?', ['Ek egg se fuse, baaki degenerate', 'Sab egg se fuse', 'Ek egg se, baaki synergid nucleus se', 'Ek egg se, doosra central cell nuclei se'], 3, 'Double fertilisation: syngamy + triple fusion.', 'Double fertilisation'),
      P('p43', 'NEET 2019 Re-Exam', 'Angiosperms me sabse common embryo sac type?', ['Bisporic, do sequential mitosis', 'Tetrasporic, ek mitotic stage', 'Monosporic, teen sequential mitosis', 'Monosporic, do sequential mitosis'], 2, '**Monosporic + 3 mitoses** → 8 nuclei.', 'Embryo sac'),
      P('p44', 'NEET 2019 Re-Exam', 'Vallisneria me pollination kaise?', ['Male flowers water currents se surface par female flowers tak', 'Submerged condition me water se', 'Flowers upar aate hain, insects se', 'Flowers upar aate hain, wind se'], 0, 'Vallisneria: male flowers/pollen surface par float → female flowers.', 'Pollination'),
      P('p45', 'NEET 2019 Re-Exam', 'Inme se kisme autogamy aur geitonogamy dono roke jate hain?', ['Maize', 'Wheat', 'Papaya', 'Castor'], 2, 'Papaya **dioecious**.', 'Pollination')
    ],
    analysis: [
      { tag: 'Pollination (types, agents, outbreeding)', n: 10, c: '236,72,153', note: 'PW blueprint: 2020:1, 21:1, 22:2, 23:2, 24:2, 25:1, 26:1. Most tested topic.' },
      { tag: 'Anther + male gametophyte (microsporogenesis, T.S.)', n: 4, c: '56,189,248', note: '2020, 2025 (tapetum), 2026 (sequence), Re-NEET 2026 (theca).' },
      { tag: 'Ovule + female gametophyte', n: 3, c: '245,158,11', note: '2020 hilum, 2025 ×2 (embryo sac).' },
      { tag: 'Endosperm (post-fertilisation)', n: 2, c: '34,197,94', note: '2026 PEC triploid, Re-NEET 2026 (36 → 54).' },
      { tag: 'Seed', n: 2, c: '139,92,246', note: '2025 match (scutellum etc.), Re-NEET 2026 (pea).' },
      { tag: 'Double fertilisation', n: 2, c: '244,63,94', note: '2021, 2023.' },
      { tag: 'Fruit', n: 1, c: '245,158,11', note: '2022.' },
      { tag: 'Fertilisation (synergid guides tube)', n: 1, c: '236,72,153', note: 'Re-NEET 2026.' }
    ],
    patterns: [
      'PW blueprint ke hisab se **25 Qs: 11 Easy, 9 Medium, 5 Hard.** Easy = direct NCERT line, to NCERT line-by-line padhna must hai.',
      '**Pollination sabse zyada (10 Qs)**: wind vs water vs insect features, cleistogamy, geitonogamy/xenogamy, dioecy, outbreeding devices, emasculation + bagging.',
      '**2025 me 5 Qs** (A/R heavy): MMC → gametophyte divisions, tapetum A/R, embryo sac A/R, wind-water A/R, match the list (scutellum, epiblast, perisperm).',
      '**2026 + Re-NEET 2026 me 7 Qs**: sequence (microsporogenesis), triploid cell, xenogamy, theca per lobe, synergids guide pollen tube, non-albuminous seed, 36 → 54 endosperm.',
      'Hard Qs: pollination (2), seed (1), anther/male gametophyte (1+) — **NCERT ke one-liners ke aage** (reasoning, A/R, match).',
      'Mera pattern guess (NEET 2027): A/R statements, "kitne meiosis/mitosis", ploidy calculation (n, 2n, 3n), match the columns (embryo parts, seed types), figure-based (Fig 1.8/1.13/1.14 labelling).'
    ],
    note: 'Questions ki year-wise count PW blueprint se hai (official NTA count nahi). 2026 ke 3 + Re-NEET 2026 ke 4 questions blueprint ke topic-rows se match karte hain. Answer keys third-party se hain — NTA key se verify karna.'
  };

  CH.rapid = {
    numbers: [
      ['Pollen size', '25–50 µm'], ['Pollen shed 2-celled', '> 60% angiosperms'], ['Rice/wheat pollen viability', '~30 min'], ['Pollen bank', '−196°C (liquid N₂)'],
      ['Anther', '2 lobes, 4 microsporangia'], ['Wall layers', '4 (E, En, M, T)'], ['Meiosis per MMC', '1 → 4 megaspores'], ['Mitoses in embryo sac', '3 (free nuclear)'],
      ['Embryo sac', '8 nuclei, 7 cells'], ['Antipodals', '3'], ['Synergids', '2'], ['Polar nuclei', '2'],
      ['Water-pollinated genera', '~30 (mostly monocots)'], ['PEN / endosperm', '3n'], ['Zygote', '2n'], ['Seed moisture', '10–15%'],
      ['Lupinus arcticus', '~10,000 yrs'], ['Date palm seed', '~2000 yrs'], ['Corn tassels', '= stigma + style']
    ],
    formulas: [
      'Endosperm chromosomes = 3 × n  (2n = 36 → 54; nucellus 24 → n = 12 → 36)',
      'MMC → embryo sac: 1 meiosis + 3 mitosis → 8 nuclei, 7 cells',
      'PMC (2n) → meiosis → 4 microspores (n) → pollen (n)',
      'Syngamy: n + n = 2n (zygote). Triple fusion: n + n + n = 3n (PEN)',
      '1 PMC → 4 pollen grains; 1 MMC → 1 functional megaspore (→ 1 embryo sac)',
      'Total pollen from 100 PMCs = 400 pollen grains; embryo sacs from 100 MMCs = 100'
    ],
    mnemonics: [
      'Wall layers (bahar → andar): E-E-M-T = Epidermis, Endothecium, Middle layers, Tapetum.',
      'Microsporogenesis: S-P-T-P = Sporogenous → PMC → Tetrad → Pollen.',
      'Embryo sac: 3 + 3 + 1 = 7 cells; 6 + 2 = 8 nuclei.',
      'Pollination kinds: Auto = same flower; Geito = neighbour flower (same plant); Xeno = stranger plant.',
      'Pollen viability months: RLS = Rosaceae, Leguminosae, Solanaceae.',
      'False fruit: ASC = Apple, Strawberry, Cashew.',
      'Rewards: N-P-E = Nectar, Pollen, Egg-laying site.',
      'Outbreeding: Time, Place, Gene, Sex = asynchrony, position, self-incompatibility, unisexual.',
      'Coleorhiza = root cover; Coleoptile = shoot cover; Epicotyl up, Hypocotyl down.'
    ],
    oneliners: [
      'Flower = site of sexual reproduction; androecium ♂, gynoecium ♀.',
      'Anther = bilobed, dithecous, tetrasporangiate; 4 microsporangia (2 per lobe).',
      'Microsporangium wall: epidermis, endothecium, middle layers, tapetum.',
      'Outer 3 layers protect + help dehiscence; tapetum nourishes pollen.',
      'Tapetal cells dense cytoplasm, generally more than one nucleus.',
      'Sporogenous tissue cell = potential PMC; PMC meiosis = microsporogenesis.',
      'Pollen grain = male gametophyte; exine sporopollenin, intine cellulose + pectin.',
      'Germ pores = sporopollenin absent; pollen tube emerges there.',
      'Mature pollen: vegetative cell + generative cell (2-celled) or + 2 male gametes (3-celled).',
      'Parthenium came with imported wheat; pollen causes allergy, asthma.',
      'Pollen viability: rice/wheat 30 min; Rosaceae/Leguminosae/Solanaceae months.',
      'Pistil = stigma + style + ovary; syncarpous fused, apocarpous free.',
      'Ovule = megasporangium; hilum = ovule + funicle junction; micropyle opposite chalaza.',
      'Nucellus holds reserve food; embryo sac inside nucellus.',
      'MMC (2n) → 4 megaspores; monosporic: 1 functional, 3 degenerate.',
      'Embryo sac: 3 free-nuclear mitoses; 8 nuclei, 7 cells.',
      'Egg apparatus = 2 synergids + egg; filiform apparatus on synergids guides pollen tube.',
      'Antipodals at chalazal end; polar nuclei in central cell.',
      'Cleistogamous flowers: always autogamous; assured seed set.',
      'Geitonogamy = functionally cross, genetically self.',
      'Xenogamy = only type bringing genetically different pollen.',
      'Wind pollination: light non-sticky pollen, feathery stigma, single ovule; common in grasses.',
      'Water pollination rare (~30 genera); Vallisneria, Hydrilla, Zostera.',
      'Water hyacinth + water lily = insects or wind.',
      'Insect flowers: large, colourful, fragrant, nectar. Fly/beetle flowers: foul odour.',
      'Yucca–moth obligate mutualism; Amorphophallus = safe egg-laying site.',
      'Outbreeding devices: asynchrony, different positions, self-incompatibility, unisexual flowers.',
      'Monoecious (castor, maize): stops autogamy only. Dioecious (papaya): stops autogamy + geitonogamy.',
      'Pollen-pistil interaction = from pollen landing to tube entering ovule (chemical dialogue).',
      'Emasculation = remove anthers from bud; bagging = butter-paper cover; unisexual female: only bagging.',
      'Syngamy → zygote 2n; triple fusion → PEN 3n; double fertilisation unique to angiosperms.',
      'Endosperm develops before embryo; free-nuclear is most common type.',
      'Coconut water = free-nuclear endosperm; white kernel = cellular endosperm.',
      'Dicot embryo: 2 cotyledons, epicotyl, hypocotyl, radicle. Monocot: scutellum, coleoptile, coleorhiza.',
      'Seed = seed coat + cotyledon(s) + embryo axis; albuminous (wheat, maize, castor) vs non-albuminous (pea, groundnut).',
      'Perisperm = persistent nucellus (black pepper, beet).',
      'Micropyle remains as pore in seed coat for O₂ + water entry.',
      'Ovary → fruit (pericarp); ovule → seed; thalamus → false fruit (apple, strawberry, cashew).',
      'Parthenocarpy: fruit without fertilisation (banana), can be induced by hormones.',
      'Apomixis: seed without fertilisation (Asteraceae, grasses); polyembryony: Citrus, Mango (nucellar embryos).',
      'Apomictic hybrids: no segregation → farmers can reuse hybrid seed.'
    ]
  };

  function Q(id, q, o, a, why, tag) { return { id: id, q: q, o: o, a: a, why: why, tag: tag }; }
  CH.quiz = [
    Q('q1', 'Androecium kya hai?', ['Whorl of carpels', 'Whorl of stamens', 'Whorl of petals', 'Whorl of sepals'], 1, 'Androecium = stamens ka whorl (male).', 'Flower'),
    Q('q2', 'Typical angiosperm anther hai:', ['Monolobed, monothecous', 'Bilobed, dithecous, tetrasporangiate', 'Bilobed, 8 microsporangia', 'Trilobed'], 1, 'NCERT summary: bilobed, dithecous, tetrasporangiate.', 'Anther'),
    Q('q3', 'Microsporangium ki sabse andar ki wall layer?', ['Epidermis', 'Endothecium', 'Middle layers', 'Tapetum'], 3, 'Tapetum innermost, pollen ko nourish karti hai.', 'Anther'),
    Q('q4', 'Anther dehiscence me kaun help karta hai?', ['Tapetum', 'Outer three wall layers', 'Sporogenous tissue', 'Connective'], 1, 'Outer 3 layers protection + dehiscence.', 'Anther'),
    Q('q5', 'PMC ka ploidy aur products of meiosis?', ['n; 4 diploid cells', '2n; 4 haploid microspores', '2n; 2 haploid cells', 'n; 4 haploid cells'], 1, 'PMC 2n → meiosis → tetrad of n microspores.', 'Microsporogenesis'),
    Q('q6', 'Ek PMC se kitne pollen grains banenge?', ['1', '2', '4', '8'], 2, 'Meiosis → 4 microspores → 4 pollen.', 'Microsporogenesis'),
    Q('q7', 'Pollen ki exine kisse bani hai?', ['Cellulose', 'Pectin', 'Sporopollenin', 'Chitin'], 2, 'Sporopollenin — most resistant organic material.', 'Pollen'),
    Q('q8', 'Intine ka composition?', ['Sporopollenin', 'Cellulose + pectin', 'Lignin', 'Suberin'], 1, 'Intine = cellulose + pectin.', 'Pollen'),
    Q('q9', 'Germ pore kya hai?', ['Jahan intine nahi', 'Jahan sporopollenin absent', 'Jahan tapetum', 'Jahan cutin'], 1, 'Exine ke germ pores me sporopollenin absent.', 'Pollen'),
    Q('q10', '3-celled pollen grain me cells?', ['Vegetative + generative', 'Vegetative + 2 male gametes', 'Generative + 2 male gametes', '3 vegetative cells'], 1, 'Generative cell pollen shed se pehle divide hoke 2 male gametes deta hai.', 'Pollen'),
    Q('q11', 'Zyadatar angiosperms me pollen kis stage par shed hota hai?', ['1-celled', '2-celled (>60%)', '3-celled (>60%)', '4-celled'], 1, 'Over 60% me 2-celled stage.', 'Pollen'),
    Q('q12', 'Parthenium India me kaise aaya?', ['Imported wheat ke saath', 'Imported rice ke saath', 'Seed trade se', 'Birds se'], 0, 'Carrot grass imported wheat ke contaminant ke roop me.', 'Pollen'),
    Q('q13', 'Pollen banks me pollen kis temperature par store hota hai?', ['0°C', '−20°C', '−80°C', '−196°C'], 3, 'Liquid nitrogen −196°C.', 'Pollen'),
    Q('q14', 'Syncarpous gynoecium?', ['Free carpels', 'Fused carpels', 'Single carpel', 'No carpel'], 1, 'Syn = fused (Papaver); apocarpous = free (Michelia).', 'Pistil'),
    Q('q15', 'Ovule aur funicle ka junction?', ['Micropyle', 'Chalaza', 'Hilum', 'Nucellus'], 2, 'Hilum.', 'Ovule'),
    Q('q16', 'Ovule me reserve food kahan hota hai?', ['Nucellus', 'Integument', 'Chalaza', 'Funicle'], 0, 'Nucellus.', 'Ovule'),
    Q('q17', 'Megasporogenesis me MMC se kya banta hai?', ['4 diploid cells', '4 haploid megaspores', '2 haploid cells', '8 nuclei seedha'], 1, 'Meiosis → 4 haploid megaspores.', 'Embryo sac'),
    Q('q18', 'Monosporic development kya hai?', ['2 megaspores se embryo sac', '4 megaspores se embryo sac', '1 functional megaspore se embryo sac', 'Bina megaspore'], 2, 'Ek hi megaspore se embryo sac.', 'Embryo sac'),
    Q('q19', 'Embryo sac me nuclear divisions kaise hote hain?', ['Cell wall ke saath', 'Free-nuclear', 'Meiotic', 'Amitotic'], 1, 'Strictly free-nuclear mitotic divisions.', 'Embryo sac'),
    Q('q20', 'Mature embryo sac?', ['7-nucleate, 8-celled', '8-nucleate, 7-celled', '8-nucleate, 8-celled', '7-nucleate, 7-celled'], 1, '8-nucleate, 7-celled.', 'Embryo sac'),
    Q('q21', 'Egg apparatus me hote hain:', ['Egg + 2 polar nuclei', 'Egg + 2 synergids', 'Egg + 3 antipodals', '2 synergids + 2 polar nuclei'], 1, 'Egg + 2 synergids (micropylar end).', 'Embryo sac'),
    Q('q22', 'Filiform apparatus kahan hota hai aur kya karta hai?', ['Antipodals; food store', 'Synergids; pollen tube guide', 'Egg; syngamy', 'Central cell; triple fusion'], 1, 'Synergids ke micropylar tip par.', 'Embryo sac'),
    Q('q23', 'Cleistogamous flowers hain:', ['Hamesha cross-pollinated', 'Hamesha autogamous', 'Hamesha geitonogamous', 'Wind-pollinated'], 1, 'Closed flowers, invariably autogamous.', 'Pollination'),
    Q('q24', 'Same plant ke dusre flower ke stigma par pollen?', ['Autogamy', 'Geitonogamy', 'Xenogamy', 'Apogamy'], 1, 'Geitonogamy.', 'Pollination'),
    Q('q25', 'Genetically alag pollen kaun laata hai?', ['Autogamy', 'Cleistogamy', 'Geitonogamy', 'Xenogamy'], 3, 'Only xenogamy.', 'Pollination'),
    Q('q26', 'Wind-pollinated flowers ki feature NAHI hai:', ['Light pollen', 'Feathery stigma', 'Sticky pollen', 'Single ovule'], 2, 'Sticky pollen = animal pollinated.', 'Pollination'),
    Q('q27', 'Water pollination kinme?', ['Vallisneria, Hydrilla, Zostera', 'Water lily, water hyacinth', 'Rose, hibiscus', 'Maize, wheat'], 0, 'Water lily/hyacinth insects ya wind se.', 'Pollination'),
    Q('q28', 'Animals me dominant pollinators?', ['Moths', 'Butterflies', 'Bees', 'Birds'], 2, 'Insects me bees dominant.', 'Pollination'),
    Q('q29', 'Yucca aur moth ka relation?', ['Parasitism', 'Obligate mutualism', 'Commensalism', 'Competition'], 1, 'Dono ek dusre ke bina life cycle complete nahi kar sakte.', 'Pollination'),
    Q('q30', 'Dioecy kya rokta hai?', ['Sirf autogamy', 'Sirf geitonogamy', 'Autogamy + geitonogamy', 'Xenogamy'], 2, 'Papaya jaise dioecious plants me dono roke.', 'Outbreeding'),
    Q('q31', 'Self-incompatibility hai:', ['Environmental barrier', 'Genetic mechanism', 'Morphological barrier', 'Hormonal barrier'], 1, 'Genetic mechanism jo self-pollen germination/tube growth inhibit karta hai.', 'Outbreeding'),
    Q('q32', 'Emasculation kab karte hain?', ['Anther dehisce hone ke baad', 'Anther dehisce hone se pehle (bud stage)', 'Fertilisation ke baad', 'Fruit banne ke baad'], 1, 'Bud stage me anther remove.', 'Hybridisation'),
    Q('q33', 'Unisexual female flower me kya zaroori nahi?', ['Bagging', 'Emasculation', 'Pollination', 'Rebagging'], 1, 'Emasculation nahi chahiye, bagging chahiye.', 'Hybridisation'),
    Q('q34', 'Triple fusion me kaun kaun?', ['Male gamete + egg', 'Male gamete + 2 polar nuclei', '2 male gametes + egg', 'Egg + 2 polar nuclei'], 1, 'Male gamete + 2 polar nuclei → PEN 3n.', 'Double fertilisation'),
    Q('q35', 'Double fertilisation kinme hota hai?', ['Gymnosperms', 'Angiosperms', 'Pteridophytes', 'Bryophytes'], 1, 'Unique to flowering plants.', 'Double fertilisation'),
    Q('q36', 'Endosperm ka ploidy?', ['n', '2n', '3n', '4n'], 2, 'PEN 3n.', 'Endosperm'),
    Q('q37', 'Free-nuclear endosperm kya hai?', ['Cell wall ke saath nuclear division', 'Nuclear division bina wall', 'Meiosis', 'Cellular tissue'], 1, 'PEN divides without wall formation first.', 'Endosperm'),
    Q('q38', 'Coconut water kya hai?', ['Cellular endosperm', 'Free-nuclear endosperm', 'Perisperm', 'Embryo'], 1, 'Water = free-nuclear; kernel = cellular.', 'Endosperm'),
    Q('q39', 'Monocot cotyledon ko kehte hain:', ['Plumule', 'Scutellum', 'Coleoptile', 'Radicle'], 1, 'Grass embryo: scutellum.', 'Embryo'),
    Q('q40', 'Radicle aur root cap ko enclose karne wali sheath?', ['Coleoptile', 'Coleorhiza', 'Scutellum', 'Epiblast'], 1, 'Coleorhiza.', 'Embryo'),
    Q('q41', 'Non-albuminous seed?', ['Wheat', 'Maize', 'Castor', 'Pea'], 3, 'Pea, groundnut.', 'Seed'),
    Q('q42', 'Perisperm kya hai?', ['Persistent endosperm', 'Persistent nucellus', 'Persistent integument', 'Persistent cotyledon'], 1, 'Black pepper, beet.', 'Seed'),
    Q('q43', 'Apple false fruit kyun?', ['Seedless', 'Thalamus bhi fruit me', 'Fertilisation nahi', 'Dry fruit'], 1, 'Thalamus contributes.', 'Fruit'),
    Q('q44', 'Parthenocarpic fruit ka example?', ['Apple', 'Banana', 'Mango', 'Strawberry'], 1, 'Banana.', 'Fruit'),
    Q('q45', 'Polyembryony kinme common?', ['Citrus, Mango', 'Wheat, rice', 'Pea, bean', 'Maize, barley'], 0, 'Nucellar embryos.', 'Apomixis'),
    Q('q46', 'Assertion (A): Dioecious plant autogamy aur geitonogamy dono roakta hai. Reason (R): Dioecious plant me male aur female flowers alag plants par hote hain.', ['A, R sahi; R sahi explanation', 'A, R sahi; R explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 0, 'Alag plants → same plant se pollen possible nahi.', 'Outbreeding'),
    Q('q47', 'Assertion (A): Wind-pollinated flowers me single ovule per ovary. Reason (R): Pollen chance factor se aata hai, isliye zyada ovules chahiye.', ['A, R sahi; R explanation', 'A, R sahi; R explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 2, 'A sahi (NCERT). R galat; pollen zyada banta hai, ovules kam.', 'Pollination'),
    Q('q48', 'Match: (a) Scutellum (b) Coleoptile (c) Perisperm (d) Epiblast', ['Cotyledon monocot | shoot sheath | persistent nucellus | rudimentary cotyledon', 'Shoot sheath | cotyledon | rudimentary cotyledon | persistent nucellus', 'Persistent nucellus | cotyledon | shoot sheath | rudimentary cotyledon', 'Cotyledon | root sheath | persistent nucellus | rudimentary cotyledon'], 0, 'Scutellum–cotyledon; coleoptile–shoot sheath; perisperm–nucellus; epiblast–rudimentary cotyledon.', 'Match'),
    Q('q49', 'Kaun sa pair GALAT hai?', ['Tapetum – nourishes pollen', 'Synergids – guide pollen tube', 'Antipodals – triple fusion', 'Exine – sporopollenin'], 2, 'Triple fusion central cell ke polar nuclei se hota hai.', 'Match')
  ];

  CH.ncertQs = [
    { q: '1. Angiosperm flower ke kaun se parts me male aur female gametophyte develop hote hain?', a: '**Male gametophyte (pollen grain)** — anther ke **microsporangia (pollen sacs)** me. **Female gametophyte (embryo sac)** — ovary ke andar **ovule ke nucellus** me.' },
    { q: '2. Microsporogenesis aur megasporogenesis me difference; division type; structures formed.', a: '**Microsporogenesis**: anther me PMC se **microspores**; **meiosis**; end me **microspore tetrad** (4 haploid cells, jo pollen grains bante hain). **Megasporogenesis**: ovule me MMC se **megaspores**; **meiosis**; end me **megaspore tetrad** (4, jisme 1 functional, 3 degenerate).' },
    { q: '3. Correct developmental sequence: pollen grain, sporogenous tissue, microspore tetrad, pollen mother cell, male gametes.', a: '**Sporogenous tissue → Pollen mother cell → Microspore tetrad → Pollen grain → Male gametes.**' },
    { q: '4. Typical angiosperm ovule ke parts (neat labelled diagram).', a: 'Fig 1.7d (Diagrams tab). **Funicle** (stalk), **hilum** (junction), **integuments** (1–2), **micropyle** (tip opening), **nucellus** (reserve food), **embryo sac**, **chalaza** (basal, opposite micropyle).' },
    { q: '5. Female gametophyte ka monosporic development?', a: 'MMC meiosis → 4 megaspores; **sirf 1 functional megaspore** embryo sac me develop hota hai, baaki 3 degenerate. Is **single megaspore se embryo sac formation = monosporic development**.' },
    { q: '6. 7-celled, 8-nucleate female gametophyte (diagram se).', a: 'Fig 1.8c. Functional megaspore → 3 mitoses → 8 nuclei (4 + 4). **Micropylar end**: egg apparatus (egg + 2 synergids). **Chalazal end**: 3 antipodals. **Centre**: central cell with **2 polar nuclei**. 6 nuclei cells me (3 + 3), 2 polar nuclei ek bade cell me → **7 cells, 8 nuclei**.' },
    { q: '7. Chasmogamous flowers kya hain? Cleistogamous flowers me cross-pollination ho sakta hai?', a: '**Chasmogamous** = normal flowers, exposed anthers + stigma. **Cleistogamous me cross-pollination nahi ho sakta** kyunki flower open hi nahi hota; anthers + stigma paas paas, **bud me hi dehiscence**, to cross-pollen stigma par land nahi kar sakta → invariably autogamous.' },
    { q: '8. Self-pollination rokne ki do strategies.', a: '(i) **Pollen release aur stigma receptivity ka asynchrony** / **anther-stigma alag positions**. (ii) **Self-incompatibility** ya **unisexual flowers** (dioecy). Koi bhi do.' },
    { q: '9. Self-incompatibility? Self-pollination se seed kyu nahi banta?', a: '**Genetic mechanism** jo **self-pollen** ko ovules fertilise karne se rokta hai. Pistil self-pollen ko recognise karke **pollen germination ya pollen tube growth inhibit** kar deti hai → fertilisation nahi → seed nahi.' },
    { q: '10. Bagging technique? Plant breeding me use?', a: 'Emasculated (ya unisexual female) flowers ko **butter paper bag** se cover karna = bagging. **Unwanted pollen se contamination rokta hai**, sirf desired pollen se hybridisation ho paata hai.' },
    { q: '11. Triple fusion? Kahan, kaise? Nuclei?', a: '**Embryo sac ke central cell me**: ek male gamete **2 polar nuclei** se fuse hoti hai → **PEN (3n)**. Nuclei: **1 male gamete nucleus + 2 polar nuclei** (3 haploid nuclei). Central cell → PEC → endosperm.' },
    { q: '12. Fertilised ovule me zygote kuch time dormant kyu rehta hai?', a: 'Zyadatar zygotes **endosperm kuch hisse tak ban jane par hi divide** hote hain — ye adaptation **developing embryo ko assured nutrition** dene ke liye hai.' },
    { q: '13. Differences: (a) hypocotyl/epicotyl (b) coleoptile/coleorhiza (c) integument/testa (d) perisperm/pericarp', a: 'Tables tab: **NCERT Ex. 13 — differences**.' },
    { q: '14. Apple false fruit kyu? Kaun sa flower part fruit banata hai?', a: 'Apple me **thalamus** bhi fruit me contribute karta hai (edible part mainly thalamus) → **false fruit**. True fruit sirf **ovary** se banta hai (apple me ovary core part).' },
    { q: '15. Emasculation? Kab aur kyu?', a: 'Bisexual flower bud se **anthers forceps se remove** karna (anther dehisce hone se pehle). Plant breeder **artificial hybridisation** me use karta hai taaki **self-pollination/unwanted pollen** na ho.' },
    { q: '16. Parthenocarpy induce karni ho to kin fruits ko select karoge aur kyu?', a: 'Aise fruits jinke **seeds eaten/desired nahi** hain ya jo **seedless hone par zyada valuable** hain — jaise **banana (already), grapes, orange, watermelon, tomato**. Seedless fruits eat karne me easy aur market value zyada. [Extra reasoning]' },
    { q: '17. Pollen-grain wall formation me tapetum ka role?', a: 'Tapetum **microspore/pollen grains ko nutrition** deta hai aur **exine (sporopollenin) banane ke precursors/nutrients** supply karta hai (PW: nutrients + enzymes microspore wall formation ke liye critical).' },
    { q: '18. Apomixis? Importance?', a: '**Fertilisation ke bina seed formation.** Importance: **hybrid characters preserved** (no segregation) → farmers hybrid seeds **har saal reuse** kar sakte hain, seed cost kam, uniformity.' }
  ];

  CH.link = {
    "intro": "Sexual Reproduction in Flowering Plants Biology ke bahut chapters se connected hai: flower structure (Class 11), meiosis/mitosis (Cell Cycle), gametes + inheritance (Genetics), human reproduction (comparison), hybrid seeds/tissue culture (Biotech) aur pollination mutualism (Ecology). PW booklet ke hisaab se linked chapters: Genetics, Ecology, Biotechnology.",
    "map": [
      ["Flower parts, placentation, fruits", "Class XI · Ch 2 — Morphology of Flowering Plants", "Calyx, corolla, androecium, gynoecium, types of placentation aur fruit classification yahan se."],
      ["Meiosis, mitosis, ploidy", "Class XI · Ch 10 — Cell Cycle and Cell Division", "PMC/MMC meiosis, free-nuclear mitoses embryo sac me aur ploidy (n, 2n, 3n) calculation."],
      ["Gametes, segregation, hybrids", "Class XII · Ch 4 — Principles of Inheritance and Variation", "Hybrid segregation ka concept apomixis ke advantage ko samjhata hai."],
      ["Gametogenesis, fertilisation, embryo", "Class XII · Ch 2 — Human Reproduction", "Plants vs humans: double fertilisation (plants only) vs single fertilisation."],
      ["Hybridisation, tissue culture, apomixis", "Class XII · Ch 9 — Strategies for Enhancement in Food Production", "Artificial hybridisation, emasculation + bagging aur hybrid seed industry."],
      ["Pollinator–plant mutualism", "Class XII · Ch 13 — Organisms and Populations", "Yucca–moth, nectar/pollen rewards = mutualism."],
      ["Gymnosperm vs angiosperm life cycle", "Class XI · Ch 3 — Plant Kingdom", "Alternation of generations; reduced gametophytes in seed plants."],
      ["Pollen bank, seed banks", "Class XII · Ch 15 — Biodiversity and Conservation", "Ex situ conservation: seed/pollen banks (cryopreservation)."]
    ],
    "cards": [
      {
        "emoji": "🧬", "c": "139,92,246", "t": "Genetics → gametes aur segregation",
        "links": [
          "PMC/MMC **meiosis** se haploid microspores/megaspores banti hain — gametophytes haploid.",
          "Hybrid seed ko sow karne se **segregation** hota hai; apomixis me **meiosis aur gamete fusion nahi**, isliye progeny parent jaisi.",
          "Double fertilisation me **n + n = 2n zygote** aur **n + n + n = 3n endosperm**."
        ],
        "miss": "Endosperm triploid hota hai (2n nahi). Isliye ploidy table ek baar zaroor ratt lo.",
        "think": { "q": "Apomictic hybrids ko seed banane ke liye har saal naya cross kyu nahi karna padta?", "a": "Apomixis me gamete fusion/segregation nahi hota, to hybrid characters har generation me same rehte hain (clones)." }
      },
      {
        "emoji": "🧪", "c": "56,189,248", "t": "Biotech → artificial hybridisation aur apomixis",
        "links": [
          "**Emasculation + bagging** breeders ka basic tool hai.",
          "Pollen-pistil interaction samajhne se **incompatible pollinations me bhi hybrids** possible.",
          "**Pollen banks** (−196°C) crop breeding me kaam aate hain."
        ],
        "miss": "Unisexual female flower me emasculation nahi, par bagging zaroor.",
        "think": { "q": "Bisexual flower me bagging emasculation ke baad hi kyu?", "a": "Taaki self-pollen ya foreign pollen stigma par na pahunche; sirf selected male parent ka pollen use ho." }
      },
      {
        "emoji": "🌍", "c": "34,197,94", "t": "Ecology → pollination mutualism",
        "links": [
          "Plants **nectar/pollen/egg-laying place** reward dete hain; animals pollination karte hain = **mutualism**.",
          "**Yucca–moth** obligate mutualism ka classic example.",
          "Wind/water pollination me pollen waste zyada → **enormous pollen production**."
        ],
        "miss": "Pollen/nectar robbers pollinator nahi hain jab tak anther + stigma ko touch na karein.",
        "think": { "q": "Wind-pollinated flowers colourful aur nectar-rich kyu nahi hote?", "a": "Unhe animals ko attract karne ki zaroorat nahi — energy bachti hai." }
      },
      {
        "emoji": "👶", "c": "236,72,153", "t": "Human Reproduction se comparison",
        "links": [
          "Plants me **double fertilisation** (unique); humans me single fertilisation.",
          "Plants: gametophyte generation chhoti; humans me gametogenesis direct.",
          "Plants me **endosperm** nutrition; humans me placenta/yolk."
        ],
        "miss": "Double fertilisation sirf angiosperms me — gymnosperms me nahi.",
        "think": { "q": "Endosperm embryo se pehle kyu banta hai?", "a": "Embryo ko assured nutrition milne ke liye." }
      }
    ],
    "missed": [
      { "t": "Tapetum vs endothecium", "body": "Tapetum pollen ko nourish karta hai (innermost). Dehiscence me outer 3 layers (incl. endothecium) help karti hain." },
      { "t": "Geitonogamy vs xenogamy", "body": "Geitonogamy genetically self (same plant), xenogamy genetically different." },
      { "t": "Egg apparatus vs central cell", "body": "Egg apparatus = egg + 2 synergids; polar nuclei central cell me." },
      { "t": "Albuminous vs non-albuminous", "body": "Albuminous me endosperm retain (wheat, castor); non-albuminous me consume (pea, groundnut)." },
      { "t": "Perisperm vs pericarp", "body": "Perisperm = persistent nucellus (seed). Pericarp = ovary wall (fruit)." },
      { "t": "Parthenocarpy vs apomixis", "body": "Parthenocarpy = fruit without fertilisation (seedless). Apomixis = seed without fertilisation." }
    ],
    vizTip: [
      "**🌸 3D Flower:** Drag se ghumao, Cut-open slider se petals/sepals kholo — ovary ke andar ovules dikhenge. Part buttons se Stamen / Pistil / Ovary highlight. Fig 1.1 ka interactive version.",
      "**🧬 Embryo sac stepper:** Next ▶ dabate jao — MMC → meiosis → 1 functional megaspore → 3 free-nuclear mitoses → 8 nuclei → 7 cells. NEET 2025 ka 1 meiosis + 3 mitosis yahin se clear hota hai.",
      "**🚀 Pollen tube + double fertilisation:** Play/slider — stigma → style → ovary → micropyle → synergid → syngamy (zygote 2n) + triple fusion (PEN 3n).",
      "🎬 **3D & Animation** tab me cards hain; **Lab kholo** dabake standalone page (`srfp-lab.html`) open karo. Internet chahiye (Three.js CDN) 3D flower ke liye."
    ]
  };

  /* 3D / animation lab (standalone page: srfp-lab.html) — engine ncert.js me optional render; page alag bhi khul sakta hai */
  CH.anims = [
    { id: 'a1', t: '3D Flower — rotate + cut open', url: 'srfp-lab.html#flower', c: '236,72,153',
      how: 'Drag karke flower ko ghumao. "Cut open" slider ko right le jao (petals + sepals khulte hain). Part buttons (Stamen / Pistil / Ovary) tap karo — wo part highlight hoga.',
      learn: 'Fig 1.1 ka 3D version: androecium (filament + anther) aur gynoecium (stigma, style, ovary) ki position, aur ovary ke andar ovules.' },
    { id: 'a2', t: 'Embryo sac formation (1 → 2 → 4 → 8 nuclei)', url: 'srfp-lab.html#sac', c: '245,158,11',
      how: 'Next ▶ dabate jao: MMC → meiosis → 1 functional megaspore → 3 mitoses. Final step me cells + labels dikhte hain.',
      learn: '1 meiosis + 3 mitosis, free-nuclear divisions, 8 nuclei vs 7 cells, egg apparatus / antipodals / polar nuclei ki position (NEET 2025 Q).' },
    { id: 'a3', t: 'Pollen tube + double fertilisation', url: 'srfp-lab.html#tube', c: '139,92,246',
      how: 'Play ▶ dabao: pollen stigma par girta hai → tube style se ovule tak → synergid me 2 male gametes → syngamy + triple fusion.',
      learn: 'Pollen-pistil safar order (stigma → style → ovary → micropyle → synergid), zygote 2n vs PEN 3n.' }
  ];

  window.NCERT_CHAPTERS.push(CH);
  try { delete window.__NC1; } catch (_) { window.__NC1 = null; }
})();
