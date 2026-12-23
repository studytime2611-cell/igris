/* IGRIS - NCERT Lab : Biology Class 11 · Chapter 13 - Plant Growth and Development
 * Data + widgets. Engine: ncert.js (Learn · Formulas · Tables · Diagrams · 3D & Animation · Traps · PYQ · Rapid · Links · Quiz · NCERT Qs).
 * Figures: ncert-img-13.js (embedded base64) — NCERT figures cropped from "kebo113" (Reprint 2026-27) + PW Yakeen NEET 2.0 Revision-09 slides + tumhari Brush-Up booklet.
 * Text base: NCERT Biology XI, Reprint 2026-27 (13.1 Growth · 13.2 Differentiation… · 13.3 Development · 13.4 PGRs). [Extra] = NCERT text ke bahar ka point (exam me useful).
 * NOTE: Tumhari PDF me chapter number 13 hai (QR code “CH15” purane numbering ka hai; Brush-Up booklet me bhi Chapter 15). Content same hai, number par mat atko.
 * NOTE: NCERT ka last para photoperiodism/vernalisation ka sirf mention karta hai (detail is edition me nahi) — Exercise Q7 & Q9 aur NEET 2019/2021 ki wajah se Step 20 [Extra] me daala hai.
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-11-13',
    subject: 'Biology',
    cls: 'XI',
    no: 13,
    unit: 'Plant Physiology',
    title: 'Plant Growth and Development',
    emoji: '🌱',
    c: '34,197,94',
    imgFile: 'ncert-img-13.js',
    lead: 'Zygote → seed → seedling → plant → senescence ki poori kahani: **growth (size badhna) + differentiation (kaam ke hisaab se badalna) = development**. Phir growth ka maths (arithmetic vs geometric, sigmoid curve, absolute vs relative) aur last me **5 PGRs** — auxin, GA, cytokinin, ethylene, ABA. Ek line me: **“plant kaise badhta hai aur use kaun control karta hai?”** Jawab: **meristem badhata hai, genes + hormones + environment control karte hain.**',
    weight: 'Tumhari PW blueprint ke hisaab se NEET 2020–2026 (Re-NEET ke saath) me is chapter se **24 sawal** aaye — 17 Easy, 4 Medium, 3 Hard. NEET 2025 me 2, NEET 2026 (3 May) me 3 aur Re-NEET 2026 (21 Jun) me 3. **Sabse zyada PGR effects (4 Qs)**; Gibberellins, Plasticity aur Auxins har saal ghoomte rehte hain. NCERT lines thodi pakki ho gayi to ye chapter free marks hai.',

    steps: [
      {
        id: 's1', c: '34,197,94', emoji: '🗺️', t: 'Step 1 · Big picture — zygote se mature plant tak',
        fig: 'f1', viz: true,
        body: [
          'Plant ki zindagi ek zygote (2n) se start hoti hai. Is ek cell me **pura blueprint** hota hai — “organism kaise banana hai” ki complete information.',
          'Sequence yaad rakho: **zygote → embryo → seed → seedling → plantlet → mature plant → senescence → death.** Is pure safar ko NCERT **development** bolta hai.',
          'Seed tabhi germinate karta hai jab **favourable conditions** ho: **water, O₂, suitable temperature, light** (kuch seeds me) aur **internal factors** bhi ready ho. Warna seed **rest/dormancy** me chala jaata hai — growth suspended.',
          'Conditions mil gayi to seed **metabolic activities resume** karta hai: radicle (root) aur plumule (shoot) nikalte hain. Fig 13.1 (bean) me **hypocotyl, epicotyl, cotyledons, epicotyl hook** dekho — hypocotyl cotyledons ko mitti ke upar uthata hai.',
          '**Primary growth** = SAM + RAM se **length** badhti hai. **Secondary growth** = lateral meristem (vascular cambium + cork cambium) se **girth** badhti hai (dicots & gymnosperms).',
          'Sawal: saare cells zygote se bane to **structure/function alag kyun?** Jawab: **alag-alag genes express hote hain** — jaise **RuBisCO** leaf me active (photosynthesis), stem me bhi hai par inactive form me.'
        ],
        key: ['Zygote = 2n blueprint', 'Seed → favourable conditions → germination', '1° growth = length, 2° growth = girth', 'Different genes express → different cells'],
        trick: '**Z-E-S-S-P-M**: **Z**ygote → **E**mbryo → **S**eed → **S**eedling → **P**lantlet → **M**ature plant. Fir senescence → death.',
        alert: 'Epicotyl = cotyledon ke **upar** ka hissa (shoot ban-ta hai), hypocotyl = cotyledon ke **neeche** aur radicle ke upar. Dono ko ulta mat likhna.',
        cyu: [
          { q: 'Seed unfavourable condition me kya karta hai aur kaunse 3–4 factors germination ke liye chahiye?', a: 'Seed **germinate nahi karta**, dormancy/rest me chala jaata hai. Chahiye: **water, O₂, suitable temperature, light** (kuch me) + internal factors.' },
          { q: 'Primary aur secondary growth me kaun sa meristem kya badhata hai?', a: 'Primary: **SAM + RAM → length**. Secondary: **vascular cambium + cork cambium → girth**.' }
        ]
      },
      {
        id: 's2', c: '56,189,248', emoji: '📏', t: 'Step 2 · Growth kya hota hai? (definition + ek jaal)',
        body: [
          '**NCERT:** “Growth is an irreversible permanent increase in size of an organ or its parts or even of an individual cell.”',
          'Matlab: size badha **aur wapas nahi** — temporary swelling growth nahi. Growth me **metabolism** (anabolic + catabolic) chalta hai aur **energy** kharch hoti hai. Simple rule: **Anabolism > Catabolism ⇒ growth ↑.**',
          'Example: **leaf ka expand hona = growth** (permanent, protoplasm badh raha hai).',
          '**NCERT trap:** sookhi lakdi / raisin paani me phool jaaye — **growth nahi**. Ye **imbibition** hai: **reversible** (sukhao to wapas), aur isme **protoplasm / metabolism ka increase nahi**.',
          'Growth living organisms ka **characteristic** hai, par **defining feature nahi** (defining = metabolism, cellular organisation, consciousness). Plants me growth bahut **conspicuous** (saaf dikhta) hai.'
        ],
        key: ['Irreversible + permanent', 'Anabolism > catabolism', 'Imbibition ≠ growth', 'Growth = characteristic, not defining'],
        trick: 'Growth = **I.P.** → **I**rreversible + **P**ermanent. Jo wapas ho sakta ho (phoolna-sookhna) wo growth nahi.',
        alert: 'Statement wale sawalon me “growth is reversible” ya “swelling of wood is growth” jaise options **galat** hote hain.',
        cyu: [{ q: 'Raisin paani me phool gaya — growth hai ya nahi? Kyun?', a: 'Growth **nahi** — ye imbibition (physical, **reversible**) hai, protoplasm ya metabolism nahi badhta.' }]
      },
      {
        id: 's3', c: '168,85,247', emoji: '♾️', t: 'Step 3 · Plant growth indeterminate (open) kyun hai?',
        fig: 'f2',
        body: [
          'Animals ek size par ruk jaate hain; plants **poori life** badhte rehte hain — kyunki unke body me **meristems** hote hain.',
          '**NCERT:** meristem cells **divide** karte hain aur **self-perpetuate** (khud ko banaye rakhte) hain. Ek daughter meristem rehta hai, doosra divide band karke **plant body ka part** ban jaata hai.',
          'Isliye new cells hamesha add hote rehte hain → **open form of growth** = **indeterminate growth**. Agar meristem divide band kar de to growth ruk jaayegi — plants me ye normally nahi hota.',
          'Par **leaf, flower, fruit** ka growth **determinate** hai — dimensions limited, periodically fall. Isliye NCERT likhta hai: plant growth **generally** indeterminate.',
          '**Apical meristems (SAM, RAM)** = primary growth (**length**). Kabhi-kabhi **intercalary meristem** (grasses, node ke paas) bhi elongation me help. **Lateral meristems** (vascular + cork cambium) dicots/gymnosperms me **late** aate hain → secondary growth (**girth**).',
          '[Extra] **Differentiation bhi open** hai — ek hi meristem ke cells alag-alag structure me mature hote hain (Step 10).'
        ],
        key: ['Meristem = divide + self-perpetuate', 'Open growth = indeterminate', 'Leaf/flower/fruit = determinate', 'Lateral meristem → girth'],
        trick: '**M**eristem = **M**aker of cells. Maker chalu = growth chalu. Plant me maker kabhi retire nahi hota (open).',
        alert: 'NEET 2023: “**Plant growth is generally determinate**” ek **galat statement** tha — sahi hai **indeterminate**.',
        neet: 'Statement-type sawal: “plant growth generally determinate ✗ / measurable ✓ / cell elongation = increased vacuolation ✓”.',
        cyu: [{ q: 'Leaf aur fruit ka growth determinate kyun kehte hain?', a: 'Kyunki inki **size limit fixed** hai aur ye **periodically fall** ho jaate hain.' }]
      },
      {
        id: 's4', c: '245,158,11', emoji: '🧮', t: 'Step 4 · Growth ko napein kaise? (measurable)',
        body: [
          'Cell level par growth = **protoplasm badhna**. Par protoplasm seedha napna **bahut mushkil** hai, isliye uske **proportional** koi cheez napte hain.',
          'Parameters: **fresh weight, dry weight, length, area, volume, cell number.**',
          'Examples (numbers pakke!): **maize root apical meristem → 17,500+ new cells per hour** (growth = **cell number** ↑). **Watermelon cell → size 3,50,000 times tak** (growth = **cell size** ↑).',
          '**Pollen tube** = **length** se napte hain. **Dorsiventral leaf** = **surface area** se. **Fruit** = **volume** se.',
          'Class notes ka point: **fresh weight variable** (paani ke saath badalta rehta hai) aur **dry weight roughly constant** — isliye dry weight zyada reliable.',
          'NCERT Q2: ek parameter poori life ke liye kyun kaafi nahi? Kyunki **alag stage/organ me alag parameter** kaam karta hai — jaise cell division ke time cell number, baad me cell size/length, leaf me area, fruit me volume.'
        ],
        key: ['17,500 cells/hr (maize RAM)', '3,50,000× (watermelon cell)', 'Pollen tube → length', 'Leaf → area · Fruit → volume'],
        trick: '**Maize = Make cells** (number), **Watermelon = Wide cells** (size). **Pollen tube = Phaila length.**',
        alert: 'NEET 2026 me bhi ye numbers pooche ja sakte hain: 17,500 aur 3,50,000 — **zeroes count karo!** (3,50,000 = 3.5 lakh).',
        cyu: [{ q: 'Maize root ka growth kis parameter se napenge aur watermelon cell ka kis se?', a: 'Maize root → **cell number** (17,500+/hr). Watermelon cell → **cell size** (upto 3,50,000×).' }]
      },
      {
        id: 's5', c: '16,185,129', emoji: '🌿', t: 'Step 5 · Growth ke 3 phases — meristematic, elongation, maturation',
        fig: 'f3', figs: ['g07', 'g06'],
        body: [
          'Root tip ko dekho. **Neeche (apex) se upar** 3 regions milte hain (class notes me proximal-distal likha hai — NCERT apex se **proximal** = apex se door/upar ki taraf).',
          '**1) Meristematic phase** (root & shoot apex): constantly dividing cells. **Protoplasm rich, large conspicuous nuclei, thin cellulosic primary wall, abundant plasmodesmata.** Root cap (thimble-like) is region ko protect karta hai aur soil me raasta banata hai.',
          '**2) Elongation phase** (meristem ke just **proximal**): **increased vacuolation, cell enlargement, new cell wall deposition.**',
          '**3) Maturation phase** (elongation se aur door): cells **maximum size** par — **wall thickening + protoplasmic modification**. Yahin cells differentiate hote hain; root hairs bhi yahin (water absorption ↑).',
          '**Parallel line technique**: root/coleoptile par equal distance par lines lagao. Baad me dekho kaunsi lines ke beech **gap sabse zyada badha** — wahi **elongation zone**. Fig 13.3 me A–D elongate hue (apex ke just peeche), F–G nahi.',
          'Class notes ke example me **B→E** region of elongation hai; A–B aur E–F **elongate nahi** karte.'
        ],
        key: ['Meristematic → Elongation → Maturation', 'Elongation: vacuolation ↑', 'Maturation: wall thick', 'Parallel line technique'],
        trick: '**M-E-M** = “**M**eri → **E**longate → **M**ature”. Elongation = **V**acuole **V**olume ↑ (VVip!).',
        alert: 'Hard-level NEET sawal: “**kaun sa characteristic elongation phase ka hai?**” — **increased vacuolation** (not “abundant plasmodesmata” → wo meristematic phase ka hai).',
        neet: 'NEET 2026 (3 May) blueprint me **“Growth — Phases of cell elongation”** se ek sawal aaya (Medium). NCERT line pakki rakho: elongation = vacuolation + cell enlargement + new wall; meristematic = plasmodesmata, large nuclei.',
        cyu: [{ q: 'Konse phase me protoplasm rich + large nuclei + thin cellulosic wall hoti hai?', a: '**Meristematic phase.** Elongation me vacuolation ↑ aur enlargement hota hai.' }]
      },
      {
        id: 's6', c: '56,189,248', emoji: '➕', t: 'Step 6 · Arithmetic growth — constant, seedha rasta',
        fig: 'f4', figs: ['f5', 'g08'],
        body: [
          '**Growth rate** = **per unit time** growth. Do tarah ka: arithmetic aur geometric.',
          '**Arithmetic growth**: mitotic division ke baad **sirf ek daughter cell** divide karta hai, **doosra differentiate hokar mature** ho jaata hai (permanent cell).',
          'Result: cells **1 → 2 → 3 → 4 → 5…** (har step me **+1**). Example: **root jo constant rate par elongate ho raha ho.**',
          'Graph: **length vs time = straight line (linear curve)**. Graph **origin se start nahi** hota — kam se kam **ek cell** division ke liye chahiye (class notes).',
          '**NCERT formula:** **Lₜ = L₀ + rt**  (Lₜ = t time par length, L₀ = initial length, r = elongation per unit time, t = time). Graph = **straight line** (origin se start nahi — kam se kam 1 cell chahiye).',
          '**Re-NEET 2026 ka sawal:** L_{0} = 20 cm, r = 30 cm/day, t = 7 din → L_{t} = 20 + 30 × 7 = 20 + 210 = **230 cm**. (170 cm ka trap — L_{0} bhool jaana!)'
        ],
        ex: [
          { t: 'Class-notes example', q: 'Initial length 5 cm, rate 1 cm/day. 5 din baad length?', steps: ['L_{t} = L_{0} + rt', '= 5 + (1 × 5)', '= 5 + 5'], ans: '10 cm' },
          { t: 'Re-NEET 2026 (PYQ)', q: 'Stem length at time 0 = 20 cm, arithmetic growth rate = 30 cm/day. 7th din ke end par length?', steps: ['L_{t} = L_{0} + rt', '= 20 + (30 × 7)', '= 20 + 210'], ans: '230 cm  (option 3)' }
        ],
        key: ['Only 1 daughter divides', 'Linear graph', 'L_t = L_0 + rt', '+1 each step'],
        trick: '**A**rithmetic = **A**dd (+1, +1, +1). **G**eometric = **G**un-fire (×2, ×2, ×2).',
        alert: 'Formula me **L_{0} add karna mat bhoolna** — NEET ne 170 cm (sirf 20+150?) jaise distractors diye. Hamesha initial + rate × time.',
        neet: 'Blueprint: **Re-NEET 2026 me Arithmetic growth se 1 numerical** (Medium). Ye NCERT-formula ka seedha use hai — 20 seconds ka sawal.'
      },
      {
        id: 's7', c: '244,63,94', emoji: '✖️', t: 'Step 7 · Geometric growth aur sigmoid (S) curve',
        fig: 'f6', figs: ['g10'], viz: true,
        body: [
          '**Geometric (exponential) growth**: mitosis ke baad **dono daughter cells divide** karte rehte hain → cells **1 → 2 → 4 → 8 → 16 → 32…** (doubling).',
          'Zygote **shuru me geometric** division prefer karta hai (fast & robust); baad me embryo **arithmetic** me switch karta hai (Fig 13.4c).',
          'Curve ke 3 phases: **Lag phase** (shuruat me slow, initial number kam) → **Log / exponential phase** (**sabse tez growth, maximum rate**) → **Stationary phase** (nutrients ↓, inhibitors ↑ ⇒ growth slow/ruk jaati hai).',
          'Plot karne par **S-shaped sigmoid curve** milta hai — natural environment me **sabhi cells, tissues, organs** ka typical curve. NCERT ka sawal: **seasonal activity wale tree** ka curve bhi **sigmoid** (annual) hota hai.',
          '**NCERT formula:** **W₁ = W₀ e^{rt}**  (W₁ final size, W₀ initial, r = **relative growth rate / efficiency index**, t = time, e = base of natural log). Final size **W₀ par depend** karti hai.',
          'Yahan **r** = relative growth rate = **efficiency index** (plant kitni achhi tarah naya material banata hai). Final size **W_{0} par depend** karti hai.',
          'NCERT summary me phases: **lag, log, senescent** (stationary ki jagah **senescent phase** bhi likha hai) — dono naam same cheez ke liye.'
        ],
        key: ['Both daughters divide', 'Lag → Log → Stationary', 'Sigmoid curve typical', 'r = efficiency index'],
        trick: '**L-L-S** = “**L**azy start, **L**og = Lightning, **S**top”. Max growth = **log phase** (NEET 2020 ✔).',
        alert: 'NEET 2020: “process of growth is **maximum during** — **Log phase**” (lag, senescence, dormancy galat). Aur AIPMT 2015: **typical growth curve = sigmoid**.',
        cyu: [
          { q: 'Stationary phase me growth kyun slow hoti hai?', a: '**Limited nutrient supply** (aur inhibitors ↑) — isliye exponential growth sustain nahi ho paati.' },
          { q: 'Arithmetic aur geometric me kaunsa graph straight line aur kaunsa S-curve?', a: 'Arithmetic → **straight line (linear)**; geometric → **sigmoid/S-curve**.' }
        ]
      },
      {
        id: 's8', c: '236,72,153', emoji: '⚖️', t: 'Step 8 · Absolute vs Relative growth rate',
        fig: 'f7', figs: ['g11'],
        body: [
          '**Absolute growth rate** = **total growth per unit time** (final − initial). Jaise 5 cm² badha, ya 3 cm/day.',
          '**Relative growth rate** = growth per unit time **common basis par** — yaani **initial size** ke relative: **absolute growth ÷ initial size** (×100 = %).',
          'Fig 13.7: leaf A (5 → 10 cm²) aur leaf B (50 → 55 cm²). **Dono ka absolute growth = 5 cm²** (same).',
          'Relative: A = 5/5 = 1 = **100%**; B = 5/50 = 0.1 = **10%**. ⇒ **Leaf A ka relative growth rate kahin zyada** — kyunki uska initial size chhota tha.',
          'Class-notes rule: **absolute same ho sakta hai par relative alag**, aur **relative rate initial size/parameter par depend** karta hai.',
          'Aur yaad rakho: exponential formula me **r = relative growth rate** hota hai (absolute nahi).'
        ],
        ex: [{ t: 'Fig 13.7 hisaab', q: 'Leaf A: 5 → 10 cm². Leaf B: 50 → 55 cm². Dono ka relative growth?', steps: ['Absolute: A = 10 − 5 = 5, B = 55 − 50 = 5', 'Relative A = 5 ÷ 5 = 1 → 100%', 'Relative B = 5 ÷ 50 = 0.1 → 10%'], ans: 'A ka relative growth rate 10× zyada.' }],
        key: ['Absolute = final − initial', 'Relative = absolute ÷ initial', 'Same absolute, different relative', 'Small initial → high relative'],
        trick: '**A**bsolute = **A**kele (sirf difference). **R**elative = **R**atio (initial ke saath).',
        alert: 'Trap: “jis leaf ka absolute zyada hai uska relative bhi zyada” ❌ — **hamesha nahi**.'
      },
      {
        id: 's9', c: '56,189,248', emoji: '💧', t: 'Step 9 · Growth ke liye conditions',
        body: [
          '**Water** — cell **enlargement** ke liye; **turgidity** extension growth me help karti hai; enzymatic reactions ka medium (plant body ka ~70%). Plant growth ≈ **water status** se jura hua.',
          '**Oxygen** — **respiration** se **metabolic energy (ATP)** milti hai jo growth me lagti hai.',
          '**Nutrients (macro + micro)** — **protoplasm synthesis** ke liye aur **energy source** ke roop me.',
          '**Temperature** — har plant ka ek **optimum range** hota hai (enzyme activity). Isse bahar jaana **detrimental** hai.',
          '**Light & gravity** — growth ke kuch **phases/stages** ko affect karte hain (phototropism, geotropism, photosynthesis ↑).',
          'Factors ka classification: **Intrinsic** = intracellular (**genetic/genomic**) + intercellular (**PGRs**). **Extrinsic** = light, temperature, water, O₂, nutrition (class notes me gravity bhi).'
        ],
        key: ['Water = turgidity + medium', 'O₂ = ATP', 'Nutrients = protoplasm', 'Optimum temperature', 'Light, gravity'],
        trick: '**W-O-N-T-L** = “**W**ater, **O**₂, **N**utrients, **T**emperature, **L**ight”.',
        cyu: [{ q: 'Plant growth ko water status se kyun jodte hain?', a: 'Cell **enlargement** ke liye paani chahiye, **turgidity** extension growth karti hai, aur paani **enzyme reactions ka medium** hai.' }]
      },
      {
        id: 's10', c: '168,85,247', emoji: '🔄', t: 'Step 10 · Differentiation → Dedifferentiation → Redifferentiation',
        figs: ['g15'],
        body: [
          '**Differentiation**: RAM, SAM aur cambium ke naye cells **mature hokar specific function** ke liye badalte hain. **Cell wall + protoplasm** me structural changes aate hain, aur **dividing capacity khatam**.',
          'Example: **tracheary element** (tracheid/vessel) — **protoplasm lost**, **strong, elastic, lignocellulosic secondary wall** → lambi doori tak paani extreme tension me bhi ja sake. Fibre bhi lignified. **Parenchyma/collenchyma** me protoplasm zyada.',
          '**Dedifferentiation**: **living differentiated** cells (jo divide karna chhod chuke the) **dobara division capacity** pa lete hain. Example: **interfascicular cambium** aur **cork cambium** — **fully differentiated parenchyma** se.',
          '**Redifferentiation**: dedifferentiated cells divide karke naye cells banate hain jo phir **loose capacity + mature** hokar specific function karte hain (secondary xylem, secondary phloem, cork…).',
          'NCERT puchhta hai: **tumour** kya? — cells jo **control ke bina divide** karte hain (dedifferentiation jaisa). **Tissue culture me controlled division wale parenchyma cells = callus.**',
          '**Open differentiation**: same meristem ke cells **location** ke hisaab se alag mature hote hain — apex se door = **root cap**, periphery me pushed = **epidermis**, epidermis ke neeche = **hypodermis**.'
        ],
        key: ['Differentiation = mature + specialise', 'Dedifferentiation = regain division', 'Redifferentiation = specialise again', 'Interfascicular & cork cambium = dedifferentiation', 'Callus = tissue culture'],
        trick: '**De** = **Delete** specialisation (cell dobara meristem), **Re** = **Again** specialise. Flow: **Meristem → Permanent → (De) Meristem → (Re) Permanent.**',
        alert: 'NEET 2024: interfascicular cambium parenchyma se = **dedifferentiation** (redifferentiation nahi). NEET 2023: leaf mesophyll → **callus** = dedifferentiation. NEET 2025: “dedifferentiation **pre-requisite** for redifferentiation” = **correct**.',
        neet: 'Easy-marks! Blueprint: 2020–2024 me “Differentiation, Dedifferentiation & Redifferentiation” se 2 Qs. Parenchyma → cambium dikhe = dedifferentiation, chahe jo bhi option ho.',
        cyu: [
          { q: 'Dicot stem me medullary ray se interfascicular cambium banna kya hai?', a: '**Dedifferentiation.** Phir ye cambium divide karke secondary xylem/phloem banata hai (**redifferentiation**).' },
          { q: 'Woody dicot ke redifferentiation se bane 2 tissues?', a: '**Secondary xylem, secondary phloem** (aur cork/phellem).' }
        ]
      },
      {
        id: 's11', c: '245,158,11', emoji: '🧬', t: 'Step 11 · Development aur plasticity (heterophylly)',
        fig: 'f8', fig2: 'f9', viz: false,
        body: [
          '**Development** = **seed germination se senescence tak** ke saare changes = **Growth + Differentiation**.',
          'Cell ki development (Fig 13.8): **Meristematic cell** → **plasmatic growth/cell division** → **expansion (elongation)** → **differentiation + maturation** → **mature cell** → **senescence → death.**',
          '**Plasticity**: plants **phase of life** ya **environment** ke response me **alag-alag pathways** le kar **alag structures** banate hain.',
          '**Heterophylly (phase of life)**: **cotton, coriander, larkspur** — juvenile aur mature leaves ka shape alag.',
          '**Heterophylly (environment)**: **buttercup** — **air** me bani leaves vs **water** me bani leaves alag shape (water wali **narrow/dissected**).',
          'Control: **Intrinsic** (genes — intracellular; **PGRs — intercellular**) aur **Extrinsic** (light, temperature, water, O₂, nutrition).'
        ],
        key: ['Development = growth + differentiation', 'Plasticity', 'Heterophylly: cotton, coriander, larkspur (life phase)', 'Buttercup (environment)'],
        trick: 'Heterophylly = **Hetero** (alag) + **phyll** (leaf). **“Cotton-Coriander-Larkspur = Juvenile/Adult; Buttercup = Water/Air.”**',
        alert: 'NEET 2022 Ph-1: **“maize plasticity nahi dikhata”** (cotton, coriander, buttercup dikhate hain). NEET 2026 (3 May): **heterophylly due to environment = Plasticity** (not dedifferentiation/elasticity).',
        neet: 'Plasticity har 2–3 saal aata hai (2021, 2022 ×2, 2026). Definition yaad: **different pathways in response to environment/phase of life → different structures.**',
        cyu: [{ q: 'Buttercup me heterophylly ka karan kya hai aur cotton me?', a: 'Buttercup → **environment** (air vs water). Cotton → **phase of life** (juvenile vs mature).' }]
      },
      {
        id: 's12', c: '34,197,94', emoji: '🧪', t: 'Step 12 · PGRs — introduction, classification, chemical nature',
        figs: ['g20', 'g21'],
        body: [
          '**PGRs** (plant growth regulators / substances / **phytohormones**) = **small, simple molecules** jo apni site of synthesis se **site of action** tak travel karte hain. Chemical composition **diverse**.',
          'Chemical nature: **Auxin = indole compound** (IAA), **Cytokinin = adenine (purine) derivative** (kinetin = N⁶-furfurylamino purine), **GA = terpene** (GA₃), **ABA = carotenoid derivative**, **Ethylene = gas** (C₂H₄).',
          '**Function ke hisaab se 2 groups:** (i) **Growth promoters** — cell division, enlargement, pattern formation, tropic growth, flowering, fruiting, seed formation: **Auxin, GA, Cytokinin.** (ii) **Growth inhibitors** — wounds/stress response, **dormancy, abscission**: **ABA.**',
          '**Ethylene** dono groups me aa sakta hai par **mostly inhibitor** hai (senescence, abscission).',
          'Class-notes shortcuts: **Auxin precursor = tryptophan** (Zn²⁺ chahiye) · **GA precursor = acetyl CoA** · **Cytokinin precursor = adenine** · **ABA = carotenoid.**',
          'Bioassay (NEET favourite): **Auxin → Avena curvature** · **GA → dwarf maize / α-amylase test** · **Cytokinin → chlorophyll preservation test** · **ABA → stomatal closure** · **Ethylene → triple response.**',
          '[Extra] Baaki PGR-like: brassinosteroids, jasmonic acid, salicylic acid, polyamines, nitric oxide (Brush-Up booklet fig).'
        ],
        key: ['Auxin: indole', 'GA: terpene', 'CK: adenine derivative', 'ABA: carotenoid', 'Ethylene: gas', 'Promoters: auxin, GA, CK', 'Inhibitor: ABA'],
        trick: '**“I-T-A-C-G”** → **I**ndole (auxin), **T**erpene (GA), **A**denine (CK), **C**arotenoid (ABA), **G**as (ethylene). Class notes: **GA = GTA** (**G**ibberellic → **T**erpene → **A**cetyl CoA), **ABC** = **A**BA → **C**arotenoid.',
        alert: 'Chemical nature swap karwa ke options dete hain (e.g. “GA — indole”). Table Step 12 ki + Tables tab me dobara dekho.',
        neet: 'NEET 2022 Ph-2: **adenine derivative = cytokinin**. NEET 2020 Covid: **“Kinetin” term kisne diya = Skoog & Miller.**',
        cyu: [{ q: 'Kaun sa PGR promoter bhi ho sakta hai aur inhibitor bhi?', a: '**Ethylene** — par largely inhibitor.' }]
      },
      {
        id: 's13', c: '56,189,248', emoji: '🔬', t: 'Step 13 · PGRs ki discovery — accidental kahaniyan',
        fig: 'f10', figs: ['g22', 'g24', 'g26'],
        body: [
          'NCERT: **paanchon PGRs ki discovery accidental** thi.',
          '**Auxin**: **Charles & Francis Darwin** ne **canary grass ke coleoptile** ko unilateral light me **light ki taraf bend** hote dekha (**phototropism**). Experiments se pata chala **coleoptile ka tip** “transmissible influence” banata hai jo bending karwata hai. **Tip cover = no bending.** Darwin ne sirf **discover** kiya, **isolate nahi**. **F.W. Went** ne **oat (Avena sativa) seedling tip** se auxin **isolate** kiya. Animals me auxin pehle **human urine** se mila.',
          '**Gibberellin**: **Bakanae (foolish seedling) disease** of rice — fungus **Gibberella fujikuroi**; **E. Kurosawa (1926)** ne sterile fungal filtrate se symptoms paida kiye → active substance = **gibberellic acid**. Symptoms: **lamba internode (bolting)**.',
          '**Cytokinin**: **F. Skoog** — tobacco stem ke **internodal segment ka callus** tabhi proliferate hua jab auxin ke saath **vascular tissue extract / yeast extract / coconut milk / DNA** mila. **Miller et al. (1955)** ne **autoclaved herring sperm DNA** se **kinetin** crystallise kiya (term bhi unhi ka).',
          '**ABA**: **mid-1960s** me teen alag groups ne **Inhibitor-B, Abscission II (Abscisin II), Dormin** report kiye — baad me **chemically same = ABA**.',
          '**Ethylene**: **H.H. Cousins (1910)** — **pake santre se nikli volatile gas** ne paas rakhe **kachche kele** ko jaldi pakaya. Baad me = **ethylene**.'
        ],
        key: ['Darwin: phototropism, canary grass', 'Went: isolated auxin, oat', 'Kurosawa 1926: bakanae', 'Skoog & Miller: kinetin 1955', 'Mid-1960s: ABA 3 names', 'Cousins 1910: orange-banana'],
        trick: '**“D-W-K-S/M-A-C”** → **D**arwin, **W**ent, **K**urosawa, **S**koog/**M**iller, **A**BA (3 names), **C**ousins. Order = **Auxin → GA → CK → ABA → Ethylene**.',
        alert: '“Auxin ko **isolate** kisne kiya?” = **Went** (Darwin nahi). “**Kinetin** term?” = **Skoog & Miller (2020 Covid)**. Kinetin plants me **naturally nahi** milta; natural = **zeatin**.',
        neet: 'Tumhari PDF me NEET 2023 ka “phenomenon influenced by auxin & major role in its discovery = **phototropism**”. 2024: Skoog ka callus — **ABA exception** (ABA nahi chahiye).',
        cyu: [{ q: 'Skoog ke tobacco callus experiment me auxin ke saath kya chahiye tha? (4 cheezein)', a: '**Vascular tissue extract, yeast extract, coconut milk, DNA** — inme se koi ek.' }]
      },
      {
        id: 's14', c: '34,197,94', emoji: '🌾', t: 'Step 14 · Auxins — functions + apical dominance + 2,4-D',
        fig: 'f11', figs: ['g32', 'g33'], viz: true,
        body: [
          '**Auxin** (Greek **auxein = to grow**). Natural: **IAA, IBA**. Synthetic: **NAA, 2,4-D**. **Growing apices** (stem + root tips) me banta hai aur **action site** tak jaata hai.',
          '**Functions:** **stem cuttings me rooting** (propagation) · **flowering promote** (pineapple) · **early fruit & leaf drop rokna** par **old mature leaves/fruits ka abscission promote** · **parthenocarpy** (tomato — seedless fruit) · **xylem differentiation + cell division**.',
          '**Herbicide**: **2,4-D** **dicot weeds** ko maarta hai par **mature monocots** (grass, wheat) ko nahi — isliye **weed-free lawns**.',
          '**Apical dominance**: growing **apical bud** **lateral (axillary) buds** ko grow hone se rokta hai. **Decapitation (shoot tip removal)** → lateral buds branches ban jaati hain. **Tea plantation, hedge-making** me use.',
          'Reason: apical bud se **auxin neeche** aa kar lateral buds ko inhibit karta hai (**auxin vs cytokinin antagonist**). Tip hatao → auxin ruk gaya → lateral bud grow.',
          'Rooting me **ethylene** bhi help karta hai par **initiate auxin karta hai**; pineapple me flowering **auxin promote** karta hai, **initiate ethylene** (class notes).'
        ],
        key: ['IAA, IBA natural · NAA, 2,4-D synthetic', 'Rooting in cuttings', 'Apical dominance', 'Parthenocarpy (tomato)', '2,4-D kills dicots'],
        trick: 'Class notes: **“Christ Xavier Had RAP AD PerFormance”** → **C**ell division · **X**ylem differentiation · **H**erbicide (2,4-D) · **R**ooting · **A**bscission · **P**arthenocarpy · **A**pical **D**ominance · **P**ineapple **F**lowering.',
        alert: 'Auxin **early** fruit/leaf drop **rokta** hai, **mature** ka abscission **promote** karta hai — dono statements NEET me aate hain. Aur **apical dominance promote** hota hai (NEET 2025 statement E “promotes growth of lateral buds” = ❌).',
        neet: 'Blueprint: Auxins se 2021–2025 me 3 Qs (ek Hard). NEET 2024 — gardener ka lawn: “**does not affect mature monocotyledonous plants**”. NEET 2025 — parthenocarpy statement.',
        cyu: [
          { q: 'Tea plantation aur hedge me shoot tip kyun kaatte hain?', a: 'Apical dominance todne ke liye — **lateral buds grow** → zyada branching, bushy plant.' },
          { q: '2,4-D se grass kyun bach jaati hai?', a: 'Ye **dicot weeds** ko affect karta hai, **mature monocots** ko nahi.' }
        ]
      },
      {
        id: 's15', c: '245,158,11', emoji: '🍇', t: 'Step 15 · Gibberellins (GA)',
        figs: ['g25', 'g35'],
        body: [
          '**100 se zyada GAs** (GA₁, GA₂, GA₃…), **fungi + higher plants** dono me. **Sab acidic.** **GA₃ (gibberellic acid)** sabse pehle mila aur **sabse zyada studied**. Chemical = **terpene**.',
          '**Axis (internode) ki length badhata hai** → **grape stalk lambe**, **apple elongate + shape improve**, **sugarcane stem lamba** → yield **20 tonnes/acre tak** badhta hai.',
          '**Senescence delay** karta hai → fruits tree par zyada der rakh sakte ho → market period extend.',
          '**GA₃ → α-amylase activate** → starch → maltose/glucose → **malting speed up** (brewing industry). Seed germination me bhi help.',
          '**Juvenile conifers** par spray → **maturity hasten** → **early seed production**.',
          '**Bolting** = flowering se pehle **internode elongation** — **beet, cabbage, rosette plants** me GA se.',
          '**ABA ≈ antagonist of GA** (dormancy vs germination). GA seed/bud dormancy **todta** hai.'
        ],
        key: ['GA₃ most studied', 'Terpene', 'Grape stalk, apple shape', 'Sugarcane +20 t/acre', 'Malting', 'Conifers early seeds', 'Bolting'],
        trick: 'Class notes: **“Malti DaS Applied for BSC LS”** → **Malt**ing · **D**elay **S**enescence · **A**pple shape · **B**olting, **S**ugarcane, **C**onifers · **L**ength of **S**talk.',
        alert: 'NEET 2020 & 2024: **sugarcane + GA**. Re-NEET 2026: **“internode elongation prior to flowering in cabbage” = GA** (ABA/IBA/ethephon nahi). 2023: **conifers = GA** (zeatin, IBA galat).',
        neet: 'Blueprint: **Gibberellins** 2020, 2023, 2024 — “recurring topic”. Ye **Easy** type: NCERT line ka seedha use.',
        cyu: [{ q: 'Bolting kise kehte hain aur kaun sa PGR karta hai?', a: 'Flowering se just pehle **internode elongation** (beet, cabbage) — **gibberellin**.' }]
      },
      {
        id: 's16', c: '236,72,153', emoji: '✂️', t: 'Step 16 · Cytokinins',
        figs: ['g37'],
        body: [
          '**Cytokinesis** (cell division) par specific effect → naam **cytokinin**. Pehle **kinetin** mila = **modified adenine (purine)**, **autoclaved herring sperm DNA** se. **Kinetin plants me naturally nahi**.',
          '**Natural cytokinin: zeatin** — **corn kernels (Zea mays) + coconut milk** se. Ab kai natural + synthetic cytokinins pata hain.',
          'Synthesis **jahan rapid cell division**: **root apices, developing shoot buds, young fruits** (class notes: SAM, RAM, small flowers, growing fruits).',
          'Functions: **new leaves, chloroplasts, lateral shoot growth, adventitious shoot formation** · **apical dominance overcome** · **nutrient mobilisation → leaf senescence delay** (isliye **anti-senescence**).',
          'Tissue culture: **auxin → rooting**, **cytokinin → shooting** (callus se). Dono ratio se organogenesis control hota hai (**high CK : IAA = shoots; high IAA : CK = roots**) [Extra].'
        ],
        key: ['Adenine derivative', 'Kinetin = artificial', 'Zeatin = natural', 'Nutrient mobilisation → delay senescence', 'Overcome apical dominance'],
        trick: 'Class notes: **“Ticket Collection ADvances Said CM”** → **T**issue **C**ulture (shooting) · **Col**lection = **Chlor**oplast ↑ · **AD** = **A**pical **D**ominance ↓ · **S**hooting · **C**ytokinesis, **M**orphogenesis, **M**obility of nutrients.',
        alert: 'NEET 2025 (Q2): “**nutrient mobilisation → delay leaf senescence**” = **Cytokinin** (GA, ethylene, ABA nahi). 2026 (3 May) match: **Kinetin — nutrient mobilisation**.',
        neet: '2026 match-the-list me 4 PGRs ek saath — 2,4-D herbicide · GA₃ brewing · Kinetin nutrient mobilisation · ABA stomatal closure. Ye pattern **har saal** repeat hoga.',
        cyu: [{ q: 'Kinetin ko naturally plants me kyun nahi dhundh sakte?', a: 'Kyunki ye **artificially** DNA (herring sperm) se bana/modify hua tha; natural plant cytokinin = **zeatin**.' }]
      },
      {
        id: 's17', c: '244,63,94', emoji: '🍌', t: 'Step 17 · Ethylene (C₂H₄) — gaseous PGR',
        figs: ['g29', 'g39'],
        body: [
          '**Simple gaseous PGR.** Banta hai **senescing tissues** aur **ripening fruits** me bahut zyada. Commercial source = **ethephon** (aqueous solution me absorb + transport hota hai, **ethylene slowly release** karta hai). Class notes: Ethylene molecular wt = **28**.',
          '**Dicot seedling ka triple response** (bioassay): **vertical growth ruk jaati**, **horizontal growth + axis thickening**, **apical hook formation**.',
          '**Senescence + abscission** promote (leaves, flowers) → cotton, cherry, walnut ki **thinning**. **Fruit ripening** (apple, banana, tomato) → **respiration rate ↑ = respiratory climactic**.',
          '**Breaks seed & bud dormancy**: **peanut germination**, **potato tuber sprouting**.',
          '**Deep-water rice**: **internode + petiole rapid elongation** → leaves/shoot paani ke upar.',
          '**Root growth + root hair formation** ↑ → absorption surface ↑.',
          '**Flowering**: **pineapple me initiation + synchronised fruit set**, **mango me flowering induce**. **Cucumber me female flowers ↑** → yield ↑ (NEET 2022).'
        ],
        key: ['Gaseous', 'Ethephon', 'Triple response', 'Respiratory climactic', 'Deep-water rice', 'Root hair', 'Cucumber ♀ flowers'],
        trick: 'Class notes: **“Add Some Raw Peanut Butter on BreaD”** → **A**bscission · **S**enescence · **R**ipening/**R**oot hair · **P**eanut **G**erminate · **B**reak **B**ud **D**ormancy.',
        alert: 'NEET 2022 Ph-1: gaseous PGR = **root growth + root hair formation** (not kill weeds / malting / apical dominance). **Ethylene** = fruit ripening **aur** abscission **aur** female flowers.',
        neet: 'Blueprint: Ethylene 2022–2023 me 3 Qs. Mixed statements aate hain — pineapple me **initiate flowering** = ethylene (auxin sirf promote).',
        cyu: [{ q: 'Respiratory climactic kya hai?', a: 'Ripening ke time **fruit ki respiration rate me achanak badhoti** — ethylene karta hai.' }]
      },
      {
        id: 's18', c: '168,85,247', emoji: '🌵', t: 'Step 18 · Abscisic acid (ABA) — stress hormone',
        body: [
          '**ABA** = **general growth inhibitor + metabolism inhibitor**. **Carotenoid derivative.** Discover hua **abscission + dormancy** ke role ke liye.',
          'Functions: **seed germination inhibit** · **seed development, maturation, dormancy** — dormancy se **seeds desiccation aur unfavourable conditions** jhel pate hain · **stomata closure** · **stress tolerance ↑**.',
          'Isliye **“stress hormone”** (NCERT Q5: water stress → stomata band → water loss kam).',
          'Aksar **GA ka antagonist** hai. **Abscission: leaf, flower, fruit** me promote (class notes).',
          'Mid-1960s ke teen naam: **Inhibitor-B** (metabolism ↓), **Abscisin II** (abscission ↑), **Dormin** (seed dormancy ↑).'
        ],
        key: ['Stress hormone', 'Stomata close', 'Dormancy ↑', 'Antagonist of GA', 'Carotenoid derived'],
        trick: '**ABA = A**ll **B**ad **A**ctivities for growth: **A**bscission, **B**uds/seeds dormant, **A**ntagonist of GA.',
        alert: 'NEET 2025 statement D “ABA is a plant growth **promoter**” = ❌. ABA = **inhibitor**. Par ye bhi: ABA stress me **useful** hota hai (growth rokta hai taaki plant survive kare).',
        cyu: [{ q: 'ABA ko stress hormone kyun kehte hain?', a: 'Water stress me **stomata band** karta hai, **stress tolerance** badhata hai, dormancy se seeds ko desiccation se bachata hai.' }]
      },
      {
        id: 's19', c: '245,158,11', emoji: '🎯', t: 'Step 19 · PGR kab kaun? — NCERT Q8 + interactions',
        body: [
          '**(a) Twig me rooting** → **auxin** (IBA/NAA). **(b) Fruit jaldi pakana** → **ethylene/ethephon**. **(c) Leaf senescence delay** → **cytokinin** (GA bhi delay karta hai par NCERT answer cytokinin).',
          '**(d) Axillary buds me growth** → **cytokinin** (ya decapitation). **(e) Rosette plant bolt karwana** → **GA**. **(f) Immediate stomatal closure** → **ABA**.',
          'PGR **individualistic ya synergistic**, **complementary ya antagonistic** — jaise **GA–ABA antagonist**; **auxin–cytokinin** apical dominance me antagonist, tissue culture me partners.',
          'Kai events me **ek se zyada PGR** milkar kaam karte hain: **dormancy, abscission, senescence, apical dominance, vernalisation, flowering, seed germination, plant movements**.',
          'PGR **sirf ek tarah ka intrinsic control** hai. Baaki: **genomic control** aur **extrinsic factors** (light/temperature) — ye bhi kai baar **PGR ke through** kaam karte hain.',
          '**NCERT Q10:** (a) GA₃ rice seedlings par → **bakanae jaisa**: lambe, weak (internode ↑). (b) Dividing cells differentiate nahi karein → **organs/tissues nahi bante, cell mass hi rahegi**. (c) Sada fruit kachche fruits ke saath → **ethylene** se sab **jaldi pak/sad** jaayenge. (d) Culture me cytokinin na dala → **cell division/shoot formation nahi** (callus nahi badhega).'
        ],
        key: ['Rooting: Auxin', 'Ripening: Ethylene', 'Delay senescence: CK', 'Bolting: GA', 'Stomata close: ABA'],
        trick: '**“A-E-C-C-G-A”** → **A**uxin rooting, **E**thylene ripening, **C**ytokinin senescence, **C**ytokinin axillary bud, **G**A bolting, **A**BA stomata.',
        neet: 'Match-the-list (PGR ↔ function) + “correct statements” ye NEET 2023–2026 ka **favourite format** hai.'
      },
      {
        id: 's20', c: '16,185,129', emoji: '☀️', t: 'Step 20 · [Extra] Photoperiodism aur vernalisation (NCERT Q7 & Q9)',
        body: [
          '[Extra] **Photoperiodism** = flowering par **din/raat ki length** ka asar. **Short-day plants (SDP)**: critical length se **kam light + zyada dark** par flower (jaise chrysanthemum, soyabean, tobacco). **Long-day plants (LDP)**: critical se **zyada light** par (wheat, radish, spinach). **Day-neutral**: photoperiod se farak nahi (tomato, cotton, maize).',
          'Asli factor **dark period ki length** hai — ek hi jagah par SDP aur LDP **dono simultaneously flower** kar sakte hain kyunki unke **critical photoperiods alag** hote hain (NCERT Q7).',
          '**Light perception ki site = leaf** (NEET 2019, 2021), shoot apex nahi. Leaf me **phytochrome** (chromoprotein, Pr ↔ Pfr) light notice karta hai aur **florigen** (hypothetical flowering hormone) leaf se **shoot apex** tak jaata hai.',
          'Is liye **defoliated plant photoperiodic cycle ko respond nahi karta** (NCERT Q9) — jahan perceive karne wale leaves hi nahi.',
          '**Vernalisation** = **low temperature (cold) treatment** se flowering induce/fast — jaise winter wheat, barley, rye. Perception **shoot apex** par hota hai.',
          'NCERT ke mutabik light aur temperature bhi PGR ke through kaam karte hain (vernalisation, flowering, dormancy, seed germination, plant movements).'
        ],
        key: ['SDP / LDP / Day-neutral', 'Dark period matters', 'Leaf = perception', 'Florigen', 'Vernalisation = cold'],
        trick: '**“Leaf dekhe, Apex bole”** — photoperiod leaf perceive karta hai; vernalisation **apex** perceive karta hai.',
        alert: 'NEET 2019 aur 2021: site of perception of light for photoperiodism = **leaf** — axillary bud/stem/shoot apex galat.'
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/b11c13-fig13-1.jpg', t: 'Fig 13.1 · Bean ka germination aur seedling development', cap: 'Seed coat → cotyledon → hypocotyl (cotyledon ke neeche) → epicotyl hook → epicotyl (cotyledon ke upar). Radicle se root system, plumule se shoot.', c: '34,197,94' },
      { id: 'f2', src: 'ncert/b11c13-fig13-2.jpg', t: 'Fig 13.2 · SAM, RAM aur vascular cambium ki location', cap: 'Arrows = growth ki direction. SAM/RAM → length (primary). Vascular cambium → girth (secondary growth).', c: '56,189,248' },
      { id: 'f3', src: 'ncert/b11c13-fig13-3.jpg', t: 'Fig 13.3 · Parallel line technique — elongation zone', cap: 'Equal doori par lines (A–G). Baad me A, B, C, D (apex ke just peeche) sabse zyada elongate hue.', c: '16,185,129' },
      { id: 'f4', src: 'ncert/b11c13-fig13-4.jpg', t: 'Fig 13.4 · Arithmetic vs geometric aur embryo ke phases', cap: '(a) Arithmetic: ek hi daughter divide. (b) Geometric: dono divide. (c) Zygote → geometric phase (all cells divide) → arithmetic phase.', c: '244,63,94' },
      { id: 'f5', src: 'ncert/b11c13-fig13-5.jpg', t: 'Fig 13.5 · Constant linear growth', cap: 'Length vs time = straight line. Lt = L0 + rt.', c: '245,158,11' },
      { id: 'f6', src: 'ncert/b11c13-fig13-6.jpg', t: 'Fig 13.6 · Sigmoid growth curve', cap: 'Lag → exponential (log) → stationary. Typical of cells in culture, many higher plants and plant organs.', c: '236,72,153' },
      { id: 'f7', src: 'ncert/b11c13-fig13-7.jpg', t: 'Fig 13.7 · Absolute vs relative growth rate', cap: 'Leaf A: 5 → 10 cm². Leaf B: 50 → 55 cm². Dono +5 cm² par relative growth A = 100%, B = 10%.', c: '168,85,247' },
      { id: 'f8', src: 'ncert/b11c13-fig13-8.jpg', t: 'Fig 13.8 · Plant cell ke development ki sequence', cap: 'Meristematic cell → plasmatic growth/cell division → expansion (elongation) → differentiation + maturation → mature cell → senescence → death.', c: '34,197,94' },
      { id: 'f9', src: 'ncert/b11c13-fig13-9.jpg', t: 'Fig 13.9 · Heterophylly — larkspur aur buttercup', cap: '(a) Larkspur: juvenile vs adult leaf. (b) Buttercup: terrestrial (air) vs water habitat leaves.', c: '56,189,248' },
      { id: 'f10', src: 'ncert/b11c13-fig13-10.jpg', t: 'Fig 13.10 · Coleoptile tip = auxin ka source', cap: '(a) intact tip → light ki taraf bend (b) tip removed → no bending (c) tip covered → no bending (d) tip ka influence neeche jaakar bending.', c: '245,158,11' },
      { id: 'f11', src: 'ncert/b11c13-fig13-11.jpg', t: 'Fig 13.11 · Apical dominance', cap: '(a) Apical bud intact — lateral buds dabe hue. (b) Decapitation — lateral buds branches me grow.', c: '244,63,94' },
      { id: 'g06', src: 'notes/pgd-slide06.jpg', t: 'Class notes · Parallel line technique (B→E elongation)', cap: 'Elongation sirf B se E tak; A–B aur E–F elongate nahi karte. Teen zones: meristematic, elongation, maturation.', c: '16,185,129' },
      { id: 'g07', src: 'notes/pgd-slide07.jpg', t: 'Class notes · Regions of root', cap: '① Meristematic (small cells, dense protoplasm, large nuclei, thin cellulosic wall) ② Elongation (vacuolation ↑, wall starts thickening) ③ Maturation (differentiated; root hairs ↑ surface area).', c: '34,197,94' },
      { id: 'g08', src: 'notes/pgd-slide08.jpg', t: 'Class notes · Arithmetic vs geometric', cap: 'Arithmetic: +1 each step (ek daughter permanent). Geometric: 1→2→4→8→16 (dono meristematic). Zygote pehle geometric, phir arithmetic.', c: '244,63,94' },
      { id: 'g09', src: 'notes/pgd-slide09.jpg', t: 'Class notes · Arithmetic growth numerical', cap: '5 cm initial, rate 1 cm/day, 5 din → 10 cm. Graph origin se nahi, kam se kam ek cell division ke liye.', c: '245,158,11' },
      { id: 'g10', src: 'notes/pgd-slide10.jpg', t: 'Class notes · Geometric growth & sigmoid', cap: 'Lag (initial number small) → Log/exponential → Stationary (inhibitors ↑, nutrients ↓). r = relative rate = efficiency index.', c: '236,72,153' },
      { id: 'g11', src: 'notes/pgd-slide11.jpg', t: 'Class notes · Absolute vs relative growth', cap: 'Absolute = final − initial. Relative = absolute ÷ initial. Leaf 1: 5/5 = 100%; Leaf 2: 5/50 = 10%.', c: '168,85,247' },
      { id: 'g15', src: 'notes/pgd-slide15.jpg', t: 'Class notes · Dicot stem — de/re-differentiation', cap: 'SAM → differentiate → medullary ray (parenchyma) → de-differentiation → interfascicular cambium → re-differentiation → 2° xylem & 2° phloem.', c: '168,85,247' },
      { id: 'g20', src: 'notes/pgd-slide20.jpg', t: 'Class notes · PGRs master table', cap: 'Activity / made-up-of / precursor / bioassay: Auxin (Indole, Tryptophan, Avena curvature) · GA (Terpene, Acetyl CoA, dwarf maize + α-amylase) · CK (Adenine, chlorophyll preservation) · ABA (Carotenoid, stomata closure) · Ethylene (gas, triple response).', c: '56,189,248' },
      { id: 'g21', src: 'notes/pgd-slide21.jpg', t: 'Class notes · Tryptophan → IAA aur cytokinin (purine)', cap: 'Tryptophan (Zn²⁺) → indole acetic acid. DNA me purines (A, G) aur pyrimidines (C, U, T). Kinetin = modified adenine — plants me naturally nahi.', c: '34,197,94' },
      { id: 'g22', src: 'notes/pgd-slide22.jpg', t: 'Class notes · Discovery of auxin (Darwin)', cap: 'Canary grass unilateral light → tip bend. Tip covered → no bending. Auxin darker side me banta hai → us side zyada elongation. “Transmissible influence”.', c: '245,158,11' },
      { id: 'g24', src: 'notes/pgd-slide24.jpg', t: 'Class notes · Discovery of gibberellic acid (1926)', cap: 'Gibberella fujikuroi → bakane/foolish seedling disease → internode ↑ (bolting). Kurosawa ne elaborate kiya.', c: '16,185,129' },
      { id: 'g25', src: 'notes/pgd-slide25.jpg', t: 'Class notes · GA ke bioassay: dwarf maize + α-amylase', cap: 'GA → internode ↑ (bolting). GA → α-amylase ↑ → starch → maltose → glucose → ATP; malting → alcohol.', c: '244,63,94' },
      { id: 'g26', src: 'notes/pgd-slide26.jpg', t: 'Class notes · Discovery of cytokinin', cap: 'Skoog: tobacco callus + auxin + (vascular extract / yeast / coconut milk). Miller: autoclaved herring sperm DNA → kinetin (modified adenine). Natural = zeatin.', c: '236,72,153' },
      { id: 'g29', src: 'notes/pgd-slide29.jpg', t: 'Class notes · Ethylene triple response', cap: '① Vertical growth stops ② Horizontal growth ↑, axis thickening ③ Apical hook formation.', c: '168,85,247' },
      { id: 'g32', src: 'notes/pgd-slide32.jpg', t: 'Class notes · Parthenocarpy aur apical dominance', cap: 'Parthenocarpy = fruit without fertilisation (seedless tomato). Apical bud: auxin + , cytokinin − (antagonists). Decapitation → branching ↑.', c: '34,197,94' },
      { id: 'g33', src: 'notes/pgd-slide33.jpg', t: 'Class notes · Auxin trick', cap: '“Christ Xavier Had RAP AD PerFormance”.', c: '245,158,11' },
      { id: 'g35', src: 'notes/pgd-slide35.jpg', t: 'Class notes · GA trick', cap: '“Malti DaS Applied for BSC LS”.', c: '56,189,248' },
      { id: 'g37', src: 'notes/pgd-slide37.jpg', t: 'Class notes · Cytokinin trick', cap: '“Ticket Collection ADvances Said CM”.', c: '236,72,153' },
      { id: 'g39', src: 'notes/pgd-slide39.jpg', t: 'Class notes · Ethylene trick', cap: '“Add Some Raw Peanut Butter on BreaD”.', c: '244,63,94' }
    ],

    flows: [
      { id: 'w1', t: 'Zygote se mature plant — poora safar', c: '34,197,94', nodes: [
        ['Zygote (2n)', 'Poora blueprint'], ['Embryo → Seed', 'Food stored; unfavourable me dormancy'],
        ['Favourable conditions (O₂, H₂O, temp, light)', 'Germination'], ['Seedling → Plantlet', 'Primary growth: SAM + RAM → length'],
        ['Mature plant', 'Secondary growth (dicot/gymno): girth'], ['Senescence → Death', 'Development complete'] ] },
      { id: 'w2', t: 'Root tip ke zones (apex se upar)', c: '16,185,129', nodes: [
        ['Root cap', 'Meristem protect + soil me raasta'], ['Meristematic zone', 'Dividing cells, large nuclei, thin primary wall'],
        ['Elongation zone', 'Vacuolation ↑, enlargement, new wall'], ['Maturation zone', 'Differentiation, wall thick, root hairs'] ] },
      { id: 'w3', t: 'Dedifferentiation → redifferentiation (dicot stem)', c: '168,85,247', nodes: [
        ['SAM / meristematic cell', 'Divide + differentiate'], ['Permanent cell: medullary ray (parenchyma)', 'Divide nahi kar raha'],
        ['De-differentiation', 'Parenchyma → interfascicular cambium (meristem)'], ['Cambial ring divides', 'Secondary growth'],
        ['Re-differentiation', 'Secondary xylem + secondary phloem'] ] },
      { id: 'w4', t: 'Apical dominance — decapitation', c: '244,63,94', nodes: [
        ['Apical bud auxin banata hai', 'Auxin neeche jaata hai'], ['Lateral buds inhibit', 'Cytokinin antagonist'],
        ['Shoot tip kaat do (decapitation)', 'Auxin source gaya'], ['Lateral buds grow → branches', 'Tea, hedge'] ] },
      { id: 'w5', t: 'Tissue culture me PGR ka role', c: '245,158,11', nodes: [
        ['Explant (e.g. leaf mesophyll)', 'Dedifferentiation → callus'], ['Callus = undifferentiated cell mass', 'Medium: auxin + cytokinin'],
        ['High CK : IAA', 'Shooting (shoot formation)'], ['High IAA : CK', 'Rooting (root formation)'], ['Plantlet', 'Redifferentiation → whole plant'] ] }
    ],

    tables: [
      { id: 't1', t: 'Arithmetic vs Geometric growth', c: '56,189,248', head: ['Point', 'Arithmetic', 'Geometric'], rows: [
        ['Division', 'Sirf **1 daughter** divide, doosra differentiate', '**Dono daughters** divide'],
        ['Cells', '1→2→3→4→5 (+1)', '1→2→4→8→16 (×2)'], ['Graph', '**Linear (straight line)**', '**Sigmoid (S-curve)**'],
        ['Formula', 'L_{t} = L_{0} + rt', 'W_{1} = W_{0} e^{rt}'], ['Example', 'Root elongating at constant rate', 'Zygote/early embryo, cells in culture'],
        ['Phases', 'No lag/log', 'Lag → Log → Stationary'] ],
        note: 'Embryo development me pehle geometric phase (all cells divide) → phir arithmetic phase.' },
      { id: 't2', t: 'Growth ke 3 phases', c: '16,185,129', head: ['Phase', 'Kahan', 'Cell features'], rows: [
        ['Meristematic', 'Root & shoot apex', 'Rich protoplasm, **large nuclei**, thin cellulosic primary wall, **abundant plasmodesmata**'],
        ['Elongation', 'Meristem ke just proximal', '**Vacuolation ↑**, cell enlargement, new wall deposition'],
        ['Maturation', 'Elongation se aur door', 'Maximal size, **wall thickening**, protoplasm modified; tissues/cell types yahin' ] ] },
      { id: 't3', t: 'Absolute vs Relative growth rate', c: '168,85,247', head: ['Point', 'Absolute', 'Relative'], rows: [
        ['Meaning', 'Total growth per unit time', 'Growth per unit time **per initial size**'],
        ['Formula', 'Final − initial', '(Final − initial) ÷ initial'], ['Leaf A (5→10)', '5 cm²', '1 (100%)'], ['Leaf B (50→55)', '5 cm²', '0.1 (10%)'] ] },
      { id: 't4', t: 'PGRs master table', c: '34,197,94', head: ['PGR', 'Nature', 'Precursor', 'Role', 'Bioassay'], rows: [
        ['Auxin', 'Indole (IAA, IBA); NAA, 2,4-D synthetic', 'Tryptophan (Zn²⁺)', 'Promoter', 'Avena curvature'],
        ['Gibberellin', 'Terpene (GA₃)', 'Acetyl CoA', 'Promoter', 'Dwarf maize, α-amylase'],
        ['Cytokinin', 'Adenine derivative; kinetin, zeatin', 'Adenine', 'Promoter', 'Chlorophyll preservation'],
        ['ABA', 'Carotenoid derivative', 'Carotenoid', 'Inhibitor', 'Stomatal closure'],
        ['Ethylene', 'Gas (C₂H₄)', '[Extra] Methionine', 'Mostly inhibitor', 'Triple response'] ] },
      { id: 't5', t: 'Discovery — kisne, kya, kahan', c: '245,158,11', head: ['PGR', 'Scientist', 'Experiment / material'], rows: [
        ['Auxin', 'Charles & Francis Darwin; F.W. Went', 'Canary grass coleoptile → phototropism; Went isolated from **oat** coleoptile tip'],
        ['Gibberellin', 'E. Kurosawa (1926)', '**Gibberella fujikuroi** → bakanae (foolish seedling) of rice'],
        ['Cytokinin', 'F. Skoog; Miller et al. (1955)', 'Tobacco callus; **autoclaved herring sperm DNA → kinetin**'],
        ['ABA', 'Three groups (mid-1960s)', 'Inhibitor-B = abscisin II = dormin'],
        ['Ethylene', 'H.H. Cousins (1910)', 'Ripe oranges → ripen stored bananas'] ] },
      { id: 't6', t: 'PGR ke practical uses (NEET favourite)', c: '244,63,94', head: ['Use', 'PGR', 'Detail'], rows: [
        ['Rooting in cuttings', 'Auxin', 'IBA, NAA'], ['Weed-free lawn', '2,4-D (auxin)', 'Kills dicots, mature monocots safe'],
        ['Parthenocarpy tomato', 'Auxin', 'Seedless fruit'], ['Pineapple flowering', 'Auxin (promotes) / Ethylene (initiates, synchronises fruit set)', 'Mango flowering = ethylene'],
        ['Grape stalk, apple shape, sugarcane', 'Gibberellin', '+20 tonnes/acre sugarcane'], ['Malting', 'GA₃', 'α-amylase'],
        ['Juvenile conifers', 'GA', 'Early seed production'], ['Bolting', 'GA', 'Beet, cabbage, rosette plants'],
        ['Delay leaf senescence', 'Cytokinin (GA also delays senescence in fruits)', 'Nutrient mobilisation'], ['Overcome apical dominance', 'Cytokinin', 'Lateral shoots'],
        ['Fruit ripening', 'Ethylene / ethephon', 'Tomato, apple, banana'], ['Female flowers in cucumber', 'Ethylene', 'Yield ↑'],
        ['Thinning cotton, cherry, walnut', 'Ethylene (ethephon)', 'Abscission'], ['Stomatal closure', 'ABA', 'Stress hormone'], ['Seed dormancy', 'ABA ↑ (GA/ethylene break)', 'Desiccation tolerance'] ] },
      { id: 't7', t: 'Differentiation vs Dedifferentiation vs Redifferentiation', c: '168,85,247', head: ['Process', 'Cell kya karta hai', 'Example'], rows: [
        ['Differentiation', 'Meristem cell mature + specialise; division ✗', 'Tracheary element (protoplasm lost, lignified wall)'],
        ['Dedifferentiation', 'Living permanent cell **dobara divide** karna seekhta', 'Interfascicular cambium, cork cambium, **callus**'],
        ['Redifferentiation', 'Dedifferentiated cell divide → naye cells **phir mature**', '2° xylem, 2° phloem, cork'] ] },
      { id: 't8', t: 'Heterophylly (plasticity) examples', c: '56,189,248', head: ['Plant', 'Karan', 'Leaf difference'], rows: [
        ['Cotton, coriander, larkspur', 'Phase of life', 'Juvenile vs mature leaves'], ['Buttercup', 'Environment', 'Air vs water leaves (water = dissected/narrow)'] ],
        note: 'Maize plasticity ka example nahi (NEET 2022).' }
    ],

    traps: [
      { t: 'Wood ka phoolna = growth?', trap: 'Paani me lakdi phool gayi, matlab growth hui.', right: '**Growth nahi** — ye **imbibition** hai, **reversible**; growth permanent + irreversible hota hai.', c: '244,63,94' },
      { t: 'Plant growth determinate/indeterminate', trap: 'Plant growth generally determinate hota hai (NEET 2023 wrong statement).', right: '**Generally indeterminate** (open) — meristem ki wajah se. **Leaf, flower, fruit** determinate.', c: '34,197,94' },
      { t: 'Arithmetic formula me L₀ bhool jaana', trap: '20 cm, 30 cm/day, 7 din = 30×7 = 210 ya 170.', right: 'L_{t} = L_{0} + rt = 20 + 210 = **230 cm** (Re-NEET 2026).', c: '245,158,11' },
      { t: 'Maximum growth kab?', trap: 'Lag ya stationary phase me growth max.', right: '**Log (exponential) phase** me growth rate maximum (NEET 2020).', c: '56,189,248' },
      { t: 'Absolute = relative?', trap: 'Dono leaves 5 cm² badhi to dono ka relative growth bhi same.', right: 'Relative = absolute ÷ **initial**. 5/5 = 100% vs 5/50 = 10%.', c: '168,85,247' },
      { t: 'Elongation vs meristematic features', trap: 'Elongation me plasmodesmata aur large nuclei hote hain.', right: 'Wo **meristematic** ke hain. Elongation = **vacuolation ↑ + enlargement + new wall**.', c: '16,185,129' },
      { t: 'Dedifferentiation vs redifferentiation', trap: 'Parenchyma → interfascicular cambium = redifferentiation.', right: '**Dedifferentiation** (NEET 2024, 2023). Redifferentiation = cambium ke divide hue cells ka phir mature hona.', c: '168,85,247' },
      { t: 'Kinetin natural hai?', trap: 'Kinetin plants me naturally paya jaata hai.', right: 'Kinetin **artificial/modified adenine** (herring sperm DNA). **Natural = zeatin** (corn, coconut milk).', c: '236,72,153' },
      { t: 'Auxin kisne isolate kiya?', trap: 'Darwin ne auxin isolate kiya.', right: 'Darwin = **discovered** (transmissible influence). **F.W. Went = isolated**, oat coleoptile tip.', c: '245,158,11' },
      { t: 'Apical dominance', trap: 'Apical dominance lateral buds ki growth ko promote karta hai (NEET 2025 stmt E).', right: 'Apical dominance lateral buds ko **inhibit** karta hai. Cytokinin isse overcome karta hai.', c: '244,63,94' },
      { t: 'ABA = promoter?', trap: 'ABA plant growth promoter hai (NEET 2025 stmt D).', right: '**Inhibitor** — dormancy, abscission, stomata closure.', c: '34,197,94' },
      { t: 'Auxin ka abscission par asar', trap: 'Auxin sirf abscission rokta hai ya sirf promote karta hai.', right: '**Early** fruit/leaf drop **rokta**, **old mature** leaves/fruits ka abscission **promote** karta hai.', c: '56,189,248' },
      { t: 'Ethylene ya GA — bolting aur ripening', trap: 'Bolting ethylene se aur ripening GA se.', right: 'Bolting = **GA**; ripening = **ethylene**.', c: '168,85,247' },
      { t: 'Pineapple flowering', trap: 'Sirf auxin se.', right: 'Auxin **promotes**; **ethylene initiates + synchronises fruit set** (NCERT).', c: '245,158,11' },
      { t: 'Photoperiod perceive kaun karta hai', trap: 'Shoot apex light perceive karta hai.', right: '**Leaf** (NEET 2019, 2021). Vernalisation cold = shoot apex.', c: '16,185,129' }
    ],

    rapid: {
      numbers: [
        ['Maize RAM', '17,500+ new cells/hour'], ['Watermelon cell', 'size 3,50,000×'], ['Sugarcane + GA', 'upto 20 tonnes/acre'],
        ['GAs discovered', '>100 (GA₃ most studied)'], ['Kurosawa (bakanae)', '1926'], ['Miller (kinetin)', '1955'], ['Cousins (ethylene)', '1910'],
        ['ABA discovery', 'Mid-1960s (3 groups)'], ['Ethylene M.wt', '28'], ['Natural auxins', 'IAA, IBA'], ['Synthetic auxins', 'NAA, 2,4-D'],
        ['PGR groups', '5 (auxin, GA, CK, ethylene, ABA)'], ['Growth phases', '3 (meristematic, elongation, maturation)'], ['Curve phases', '3 (lag, log, stationary)'],
        ['Blueprint total (2020–26)', '24 Qs: 17 E / 4 M / 3 H'], ['NEET 2025', '2 Qs'], ['NEET 2026 (3 May)', '3 Qs'], ['Re-NEET 2026', '3 Qs']
      ],
      formulas: [
        'Arithmetic: **L_{t} = L_{0} + rt**', 'Geometric: **W_{1} = W_{0} e^{rt}**', 'Absolute growth = **final − initial**',
        'Relative growth = **(final − initial) ÷ initial**  (×100 = %)', 'r (exponential) = **relative growth rate = efficiency index**'
      ],
      mnemonics: [
        '**Auxin**: Christ Xavier Had RAP AD PerFormance — Cell division, Xylem, Herbicide, Rooting, Abscission, Parthenocarpy, Apical Dominance, Pineapple Flowering.',
        '**GA**: Malti DaS Applied for BSC LS — Malting, Delay Senescence, Apple shape, Bolting/Sugarcane/Conifers, Length of Stalk.',
        '**Cytokinin**: Ticket Collection ADvances Said CM — Tissue culture shooting, Chloroplast, Apical dominance ↓, Shooting, Cytokinesis/Mobility of nutrients.',
        '**Ethylene**: Add Some Raw Peanut Butter on BreaD — Abscission, Senescence, Ripening/Root hair, Peanut germination, Break Bud Dormancy.',
        '**ABA**: Stress hormone — stomata close, dormancy ↑, abscission, antagonist of GA.',
        '**Chemical nature**: I-T-A-C-G → Indole, Terpene, Adenine, Carotenoid, Gas.', '**Bioassays**: Auxin–Avena, GA–Dwarf maize, CK–Chlorophyll, ABA–Stomata, Ethylene–Triple response.'
      ],
      oneliners: [
        'Growth = irreversible, permanent increase; anabolism > catabolism.', 'Plant growth generally indeterminate (open) due to meristems.',
        'Primary growth = SAM + RAM (length); secondary = vascular + cork cambium (girth).', 'Growth parameters: fresh/dry weight, length, area, volume, cell number.',
        'Meristematic = large nuclei + plasmodesmata; elongation = vacuolation; maturation = wall thickening.', 'Arithmetic = one daughter divides, linear; geometric = both divide, sigmoid.',
        'Log phase = maximum growth; stationary phase = limited nutrients.', 'Absolute growth same ≠ relative growth same.',
        'Differentiation open in plants (location decides structure).', 'Dedifferentiation: parenchyma → interfascicular/cork cambium; callus in tissue culture.',
        'Plasticity = different structures by environment/life phase; heterophylly.', 'Development = growth + differentiation (germination to senescence).',
        'Intrinsic: genetic + PGR. Extrinsic: light, temp, water, O₂, nutrition.', 'Darwin discovered; Went isolated auxin (oat coleoptile).',
        'Kurosawa — bakanae — GA. Skoog & Miller — kinetin. Cousins — ethylene. ABA = inhibitor-B = abscisin II = dormin.',
        'Zeatin = natural cytokinin; kinetin = not natural.', 'Auxin prevents early drop, promotes mature abscission.',
        '2,4-D kills dicot weeds, spares mature monocots.', 'Cytokinin delays senescence by nutrient mobilisation.',
        'Ethylene: ripening, abscission, root hair, deep-water rice, cucumber ♀ flowers, triple response.', 'ABA closes stomata; antagonist of GA.',
        'Photoperiod perceived by leaf; vernalisation = cold treatment (shoot apex).'
      ]
    },

    formulas: [
      { t: 'Growth rates', c: '56,189,248', items: [
        { f: 'L_{t} = L_{0} + r·t', n: 'Arithmetic (linear) growth', use: 'Constant elongation ka sawal aaye to seedha lagao. Re-NEET 2026: 20 + 30×7 = **230 cm**.', w: 'L_{0} jodna mat bhoolna; r ka unit aur t ka unit same ho (cm/day, din).' },
        { f: 'W_{1} = W_{0} · e^{rt}', n: 'Geometric / exponential growth', use: 'Final size initial size par depend karta hai; r = relative growth rate = efficiency index.', w: 'r absolute rate nahi, **relative** hai.' },
        { f: 'Absolute growth = W_{final} − W_{initial}', n: 'Total growth per unit time', use: 'Do leaves ya organs ka growth ka seedha difference.', w: 'Isse “kaun zyada efficient” decide nahi hota.' },
        { f: 'Relative growth = (Final − Initial) ÷ Initial', n: 'Growth on common basis', use: 'A: 5/5 = 1 = 100%; B: 5/50 = 0.1 = 10%.', w: 'Initial chhota ⇒ relative zyada (agar absolute same).' }
      ] }
    ],
    mySheet: { t: 'Tumhare PW Class-notes slides — formula + curves', note: 'Vipin Sir ke Revision-09 slides se (tap = zoom).', imgs: [
      { key: 'pgd-slide08', cap: 'Arithmetic vs geometric growth' }, { key: 'pgd-slide09', cap: 'Arithmetic growth — numerical' },
      { key: 'pgd-slide10', cap: 'Geometric growth & sigmoid curve' }, { key: 'pgd-slide11', cap: 'Absolute vs relative growth' } ] },

    quiz: (function () {
      var Q = [
        ['Growth ko define kiya jaata hai:', ['Reversible increase in size', 'Irreversible permanent increase in size of organ/cell', 'Increase in water content only', 'Increase only in number of leaves'], 1, 'NCERT 13.1: irreversible permanent increase.', 'Growth'],
        ['Sookhi lakdi ka paani me phoolna:', ['Growth hai', 'Imbibition, growth nahi', 'Differentiation', 'Development'], 1, 'Reversible aur metabolism-free hai.', 'Growth'],
        ['Plant growth generally hota hai:', ['Determinate', 'Indeterminate', 'Only arithmetic', 'Only geometric'], 1, 'Meristems ke karan open/indeterminate.', 'Growth'],
        ['Cambium aur cork cambium se kya badhta hai?', ['Length', 'Girth', 'Leaf area', 'Root hair'], 1, 'Secondary growth.', 'Meristem'],
        ['Maize RAM kitne new cells per hour bana sakta hai?', ['1,750', '17,500', '1,75,000', '3,50,000'], 1, '17,500+ cells/hour.', 'Growth'],
        ['Watermelon cell ka size kitna badh sakta hai?', ['350×', '3,500×', '35,000×', '3,50,000×'], 3, 'Up to 3,50,000 times.', 'Growth'],
        ['Pollen tube ka growth kis parameter se naapte hain?', ['Area', 'Volume', 'Length', 'Fresh weight'], 2, 'Length.', 'Growth'],
        ['Dorsiventral leaf ka growth kaise naapte hain?', ['Surface area', 'Length', 'Volume', 'Cell number'], 0, 'Surface area.', 'Growth'],
        ['Meristematic phase ki cells me hota hai:', ['Increased vacuolation', 'Large nuclei + plasmodesmata', 'Thick secondary wall', 'Little protoplasm'], 1, 'Meristematic features.', 'Phases'],
        ['Elongation phase ki pehchaan:', ['Increased vacuolation, enlargement, new wall', 'Division only', 'Lignin only', 'Fixed size'], 0, 'NCERT 13.1.3.', 'Phases'],
        ['Parallel line technique se kya detect hota hai?', ['Zone of elongation', 'Root hair', 'Cambium', 'Senescence'], 0, 'Elongation zone.', 'Phases'],
        ['Arithmetic growth me:', ['Dono daughter divide', 'Ek daughter divide, doosra mature', 'No division', 'Only vacuolation'], 1, 'Linear growth.', 'Rates'],
        ['L_{0} = 10 cm, r = 2 cm/day, t = 5 din. L_{t} = ?', ['10', '15', '20', '25'], 2, '10 + 2×5 = 20 cm.', 'Rates'],
        ['Re-NEET 2026: L_{0} = 20 cm, r = 30 cm/day, 7 din.', ['50 cm', '170 cm', '230 cm', '460 cm'], 2, '20 + 30×7 = 230.', 'Rates'],
        ['Geometric growth ka graph hota hai:', ['Linear', 'S-shaped (sigmoid)', 'Parabola', 'Constant'], 1, 'Lag–log–stationary.', 'Rates'],
        ['Maximum growth kis phase me?', ['Lag', 'Log', 'Stationary', 'Senescent'], 1, 'Exponential phase.', 'Rates'],
        ['Absolute growth same ho to relative growth:', ['Always same', 'Initial size par depend', 'Zero', 'Always more for bigger'], 1, 'Relative = absolute/initial.', 'Rates'],
        ['W₁ = W₀ e^{rt} me r hai:', ['Absolute rate', 'Relative growth rate', 'Time', 'Initial size'], 1, 'Efficiency index.', 'Rates'],
        ['Interfascicular cambium parenchyma se banta hai — ye:', ['Differentiation', 'Dedifferentiation', 'Redifferentiation', 'Senescence'], 1, 'NEET 2024.', 'Diff'],
        ['Tracheary element me hota hai:', ['Rich protoplasm', 'Lignocellulosic wall, protoplasm lost', 'Thin wall', 'Dividing capacity'], 1, 'Differentiated xylem element.', 'Diff'],
        ['Heterophylly ka example (environment):', ['Cotton', 'Coriander', 'Buttercup', 'Larkspur'], 2, 'Air vs water leaves.', 'Plasticity'],
        ['Plants ka different pathways follow karna:', ['Plasticity', 'Elasticity', 'Dormancy', 'Senescence'], 0, 'NCERT 13.3.', 'Plasticity'],
        ['Auxin isolate kisne kiya?', ['Darwin', 'F.W. Went', 'Kurosawa', 'Skoog'], 1, 'Oat coleoptile tip.', 'PGR'],
        ['Bakanae disease kis PGR se jud hai?', ['Auxin', 'GA', 'Cytokinin', 'ABA'], 1, 'Gibberella fujikuroi.', 'PGR'],
        ['Natural cytokinin:', ['Kinetin', 'Zeatin', 'NAA', 'IBA'], 1, 'Corn kernel + coconut milk.', 'PGR'],
        ['2,4-D kya hai?', ['Gibberellin', 'Synthetic auxin, dicot weed killer', 'Cytokinin', 'Ethylene source'], 1, 'Herbicide.', 'PGR'],
        ['Apical dominance todne ke liye:', ['Add auxin', 'Decapitation / cytokinin', 'Add ABA', 'Add ethylene'], 1, 'Lateral buds grow.', 'PGR'],
        ['Bolting kaun karta hai?', ['Auxin', 'Gibberellin', 'Ethylene', 'ABA'], 1, 'Beet, cabbage.', 'PGR'],
        ['Fruit ripening ke liye:', ['Ethephon', 'GA₃', '2,4-D', 'ABA'], 0, 'Ethylene source.', 'PGR'],
        ['Stress hormone:', ['ABA', 'IAA', 'Zeatin', 'GA₃'], 0, 'Stomata close.', 'PGR'],
        ['Chemical nature: cytokinin =', ['Indole', 'Terpene', 'Adenine derivative', 'Carotenoid'], 2, 'Kinetin = N⁶-furfurylamino purine.', 'PGR'],
        ['ABA antagonist hai:', ['Auxin', 'GA', 'Ethylene', 'Zeatin'], 1, 'Dormancy vs germination.', 'PGR'],
        ['Deep-water rice me internode elongation:', ['Ethylene', 'ABA', 'Kinetin', '2,4-D'], 0, 'Leaves paani ke upar.', 'PGR'],
        ['Photoperiod perception ki site:', ['Shoot apex', 'Leaf', 'Axillary bud', 'Root'], 1, 'NEET 2019/2021.', 'Extra']
      ];
      return Q.map(function (r, i) { return { id: 'q' + (i + 1), q: r[0], o: r[1], a: r[2], why: r[3], tag: r[4] }; });
    })(),

    ncertQs: [
      { q: '1. Growth, differentiation, development, dedifferentiation, redifferentiation, determinate growth, meristem aur growth rate define karo.', a: '**Growth** = irreversible permanent increase in size. **Differentiation** = meristem cells ka mature ho kar specific function lena. **Development** = growth + differentiation (germination se senescence). **Dedifferentiation** = differentiated cells ka division capacity wapas lena. **Redifferentiation** = dedifferentiated cells ka divide karke phir mature hona. **Determinate growth** = limited size/period (leaf, flower, fruit). **Meristem** = dividing + self-perpetuating cells. **Growth rate** = growth per unit time.' },
      { q: '2. Flowering plant ki poori life me koi ek parameter growth dikhane ke liye kaafi kyun nahi?', a: 'Kyunki **alag stage/organ me alag parameter** kaam ka hota hai — cell number (meristem), length (root/stem), area (leaf), volume (fruit), weight (seed). Isliye ek parameter har stage par accurate nahi.' },
      { q: '3. Briefly: arithmetic, geometric, sigmoid, absolute aur relative growth rate.', a: '**Arithmetic**: ek daughter divide, linear, L_{t} = L_{0} + rt. **Geometric**: dono divide, W_{1} = W_{0}e^{rt}. **Sigmoid**: lag–log–stationary, S curve. **Absolute**: total growth per unit time. **Relative**: growth per unit initial size (ratio/%).' },
      { q: '4. 5 natural PGRs list karo aur kisi ek par note likho.', a: '**Auxin, gibberellin, cytokinin, ethylene, ABA.** Example note (cytokinin): discovered via Skoog/Miller kinetin; natural = zeatin; functions: cytokinesis, leaves/chloroplast, lateral shoots, overcome apical dominance, delay senescence; use: tissue culture, shoot induction.' },
      { q: '5. ABA ko stress hormone kyun kehte hain?', a: 'Water stress me ABA **stomata band** karwata hai aur stress tolerance badhata hai; seeds ko desiccation se bachata hai.' },
      { q: '6. “Both growth and differentiation are open in higher plants.” Comment.', a: 'Meristem se naye cells hamesha add hote hain (**open growth**); same meristem ke cells **location** ke hisaab se alag structure me mature hote hain — root cap, epidermis (**open differentiation**).' },
      { q: '7. Short day aur long day plant ek hi jagah simultaneously flower kar sakte hain — explain.', a: '[Extra] Dono ke **critical photoperiods alag** hote hain. Ek hi day length kisi ke liye critical se kam, kisi ke liye zyada ho sakti hai; flowering **dark period** par depend karti hai.' },
      { q: '8. Kaunsa PGR: (a) rooting (b) fruit pakana (c) leaf senescence delay (d) axillary bud growth (e) bolting (f) stomatal closure.', a: '(a) Auxin (b) Ethylene/ethephon (c) Cytokinin (d) Cytokinin (e) Gibberellin (f) ABA.' },
      { q: '9. Defoliated plant photoperiodic cycle ko respond karega?', a: '[Extra] **Nahi**, kyunki photoperiod **leaves** perceive karti hain; leaves nahi to florigen nahi banega.' },
      { q: '10. Kya hoga agar: (a) GA₃ rice seedlings par, (b) dividing cells differentiate nahi karein, (c) rotten fruit unripe fruits ke saath, (d) culture me cytokinin bhool jaao.', a: '(a) Internode ↑, lambe weak seedlings (bakanae). (b) Specialised tissue nahi, organ formation ruk jaayega. (c) Ethylene se kachche fruits jaldi pakenge/sadenge. (d) Cell division/shoot formation nahi hoga.' }
    ],

    link: {
      intro: 'NEET me marks wahan katte hain jahan **ek chapter ka concept doosre chapter se judta hai**. Plant growth ka sabse bada link: **meristem = Anatomy (Ch 6)**, **PGRs = Photosynthesis / Respiration / Transport**, **tissue culture = Biotechnology (Class 12)**. Neeche map + cards + miss-points + **3D tab kaise use karein** — pehle padho, phir animation se solid karo.',
      map: [
        ['Anatomy of Flowering Plants (Ch 6)', 'Meristems, cambium, secondary growth', '**SAM/RAM** = primary growth (length). **Vascular + cork cambium** = secondary growth (girth). Interfascicular cambium = **dedifferentiation** ka classic example (permanent cells wapas meristem ban jaate hain).'],
        ['Transport in Plants / Mineral Nutrition', 'Turgor, water, nutrients, Zn²⁺', 'Growth ke liye **water + minerals** zaroori. **Zn²⁺** IAA (auxin) synthesis me cofactor — deficiency se auxin ↓ → growth defects.'],
        ['Photosynthesis / Respiration', 'ATP, chlorophyll, climacteric', '**Cytokinin** chlorophyll delay karta hai (senescence slow). **Ethylene** climacteric fruits me **respiratory rise** trigger karta hai. Growth = energy demand → respiration.'],
        ['Biotechnology: Principles & Processes (Class 12)', 'Callus, totipotency, micropropagation', 'Mature cell → **dedifferentiation → callus**. Auxin : cytokinin ratio se **rooting / shooting**. Plantlet = **redifferentiation**. Totipotency = har cell me full genome.'],
        ['Cell Cycle & Division (Ch 10)', 'Mitosis, cytokinesis', 'Meristem cells continuously **mitosis** karte hain. **Cytokinin** naam hi cytokinesis se — cell division promote.']
      ],
      cards: [
        { t: 'Tissue culture = poora chapter ek jagah', emoji: '🧫', c: '34,197,94',
          links: [
            'Leaf mesophyll (permanent, specialised) → **dedifferentiation** → undifferentiated **callus**.',
            'Callus + **auxin + cytokinin** ratio: high auxin → roots; high cytokinin → shoots; balanced → both.',
            'Plantlet banne par cells **redifferentiate** (phir se specialised). Yehi **plasticity + totipotency** ka practical proof.'
          ],
          miss: 'NEET 2023: callus formation = **dedifferentiation**, “development / senescence” nahi. Differentiation ≠ dedifferentiation ≠ redifferentiation — teen alag processes.',
          think: { q: 'Callus medium me sirf cytokinin ho to kya hoga?', a: '**Shooting ↑**, rooting kam (auxin nahi). Dono hormones ka **ratio** zaruri hai — sirf ek se complete plantlet nahi.' }
        },
        { t: 'Apical dominance — 3 PGR ka mix', emoji: '✂️', c: '244,63,94',
          links: [
            '**Auxin** apical bud se neeche flow karke **lateral buds ko inhibit** karta hai (apical dominance ON).',
            '**Cytokinin** lateral buds ko free karta hai — apical dominance overcome.',
            '**Decapitation** (shoot tip kaato) = auxin source hat gaya → lateral branches grow → bushy plant (tea, hedge).'
          ],
          miss: 'Apical dominance ≠ “apical meristem growth”. Dominance = **lateral bud suppression**.',
          think: { q: 'Hedge / tea plantation ko regular kaatne se wo bushy kyun hota hai?', a: 'Tip kaatne se **apical auxin** hat jaata hai → lateral buds free → **more branches**.' }
        },
        { t: 'Seed dormancy — GA vs ABA vs ethylene', emoji: '🌰', c: '168,85,247',
          links: [
            '**ABA** = dormancy **promote** + stress hormone (stomatal closure).',
            '**GA** = dormancy **break** + α-amylase induction (aleurone → starch → sugar for embryo).',
            '**Ethylene** = peanut / potato me dormancy todta hai; fruit ripening + abscission bhi.'
          ],
          miss: 'Sab PGR “growth promoter” nahi. **ABA** aur mostly **ethylene** = inhibitors. GA dormancy todta hai, promote nahi karta dormancy.',
          think: { q: 'Agar seed me ABA high aur GA low ho to germination?', a: '**Dormancy continue** — germination nahi. GA/ABA ratio germination control karta hai.' }
        },
        { t: 'Growth maths — arithmetic vs geometric', emoji: '🧮', c: '56,189,248',
          links: [
            '**Arithmetic:** sirf 1 daughter meristematic → linear graph → **Lₜ = L₀ + rt**.',
            '**Geometric:** dono daughters divide → exponential → **W₁ = W₀ e^{rt}** → natural me **sigmoid (lag → log → stationary)**.',
            '**Absolute** growth rate = total increase; **relative** = increase ÷ initial size (efficiency).'
          ],
          miss: 'Re-NEET 2026 numerical: L₀ mat bhoolna. 20 + 30×7 = **230**, na ki 210.',
          think: { q: 'Leaf A: 5→10 cm², Leaf B: 50→55 cm². Absolute same, relative kaun zyada?', a: 'Absolute dono = 5. Relative A = 5/5 = **100%**, B = 5/50 = **10%** → A 10× efficient.' }
        }
      ],
      missed: [
        { t: 'Sigmoid curve har jagah', body: 'NCERT: natural environment me **sabhi cells, tissues, organs** ka typical curve = **sigmoid**. Sirf “whole plant” nahi.' },
        { t: 'Zeatin vs kinetin', body: '**Zeatin** = natural cytokinin (corn kernels, coconut milk). **Kinetin** = artificial (herring sperm DNA se isolate). NEET match-the-following me twist.' },
        { t: 'Pineapple flowering', body: '**Auxin** promote karta hai; **ethylene** initiate / synchronise karta hai — dono lines NCERT me hain, ek mat chhodo.' },
        { t: 'Plant growth generally indeterminate', body: 'NEET 2023 trap: “plant growth is generally **determinate**” = **galat**. Sahi = **indeterminate** (meristems lifelong). Leaf/flower/fruit = determinate.' },
        { t: 'Imbibition ≠ growth', body: 'Sookhi lakdi / raisin paani me phoolna = **reversible physical process**, protoplasm/metabolism nahi badhta → growth nahi.' }
      ],
      vizTip: [
        '**🎬 3-D cell division (arithmetic vs geometric):** Division ▶ dabao. Geometric me cells ×2 ×2 (sab blue = meristematic); arithmetic me sirf 1 blue rehta hai, baaki orange = permanent. Corner graph linear vs S-start dikhata hai. Formula yaad karne ka best visual.',
        '**📈 Sigmoid curve:** Play/slider se lag → log → stationary phases live dekho. Log phase me slope maximum = NEET 2020 answer. Linear (arithmetic) se side-by-side compare karo.',
        '**🌱 3-D root tip + parallel lines:** Growth chalao — sirf **B→E** (apex ke just peeche) elongate hota hai. Meristematic (cyan) → elongation (yellow, vacuolation) → maturation + root hairs (green). Drag se rotate. Fig 13.3 ka interactive version.',
        '**✂️ 3-D apical dominance:** Default = auxin neeche flow, lateral buds ⊣ inhibited. **Decapitate** button se tip kaato → branches grow. **Cytokinin slider** badhao → tip intact hone par bhi lateral free. Tea/hedge practice yahi hai.',
        'Learn tab me jahan “🎬 Animation dekho” button hai, wahan se seedha is tab par jump kar sakte ho. Pehle concept padho → animation chalao → CYU solve karo.'
      ]
    },

    
    viz: [],
    pyq: null
  };

  /* ------------------------------------------------------------------ PYQ (verified sources) */
  (function () {
    var T = { G: 'Growth, phases & rates', D: 'Differentiation & plasticity', A: 'Auxins', B: 'Gibberellins', C: 'Cytokinins', E: 'Ethylene', H: 'ABA & dormancy', M: 'Mixed PGR statements / match', X: 'Photoperiod, tissue culture & bioassay' };
    var COL = { G: '16,185,129', D: '168,85,247', A: '245,158,11', B: '56,189,248', C: '236,72,153', E: '244,63,94', H: '34,197,94', M: '139,92,246', X: '45,212,191' };
    var R = [
      /* ---------- Re-NEET 2026 (21 Jun) ---------- */
      ['Re-NEET 2026', 'Which of the following plant growth regulators is used as herbicide?', ['2, 4-D', 'Kinetin', 'Abscisic acid', 'Gibberellin'], 0, '**2,4-D** synthetic auxin — **dicot weeds** ko maarta hai, mature monocots ko nahi.', 'A'],
      ['Re-NEET 2026', 'Which of the following plant growth regulators promotes internode elongation prior to flowering in cabbage?', ['Abscisic acid', 'Gibberellin', 'Indole butyric acid', 'Ethephon'], 1, '**Bolting** = flowering se pehle internode elongation (beet, cabbage) = **GA**.', 'B'],
      ['Re-NEET 2026', 'Length of the stem at time 0 is 20 cm. The arithmetic growth rate is 30 cm per day. What is the length of the stem at the end of the 7th day?', ['50 cm', '170 cm', '230 cm', '460 cm'], 2, 'L_{t} = L_{0} + rt = 20 + 30×7 = **230 cm**.', 'G'],
      /* ---------- NEET 2026 (3 May — cancelled) ---------- */
      ['NEET 2026 (3 May, cancelled)', 'Heterophyllous development in response to environment is an example of which of the following phenomena?', ['Dedifferentiation', 'Elasticity', 'Redifferentiation', 'Plasticity'], 3, 'Environment/phase ke hisaab se alag leaf shape = **plasticity**.', 'D'],
      ['NEET 2026 (3 May, cancelled)', 'Match List-I with List-II. A 2,4-D · B GA₃ · C Kinetin · D ABA — I Brewing industry · II Stimulation of stomatal closure · III Herbicide · IV Nutrient mobilisation', ['A-IV, B-III, C-II, D-I', 'A-I, B-II, C-IV, D-III', 'A-III, B-I, C-IV, D-II', 'A-I, B-IV, C-III, D-II'], 2, '2,4-D → herbicide (III); GA₃ → brewing/malting (I); kinetin → nutrient mobilisation (IV); ABA → stomatal closure (II).', 'M'],
      /* ---------- NEET 2025 ---------- */
      ['NEET 2025', 'Read the following statements on plant growth and development. A. Parthenocarpy can be induced by auxins. B. Plant growth regulators can be involved in promotion as well as inhibition of growth. C. Dedifferentiation is a pre-requisite for re-differentiation. D. Abscisic acid is a plant growth promoter. E. Apical dominance promotes the growth of lateral buds. Choose the option with all correct statements.', ['A, D, E only', 'B, D, E only', 'A, B, C only', 'A, C, E only'], 2, 'A, B, C sahi. **ABA = inhibitor** (D ✗). **Apical dominance lateral buds ko inhibit** karta hai (E ✗).', 'M'],
      ['NEET 2025', 'Which one of the following phytohormones promotes nutrient mobilization which helps in the delay of leaf senescence in plants?', ['Gibberellin', 'Cytokinin', 'Ethylene', 'Abscisic acid'], 1, 'NCERT line: cytokinins promote **nutrient mobilisation** → **delay of leaf senescence**.', 'C'],
      /* ---------- NEET 2024 ---------- */
      ['NEET 2024', 'Auxin is used by gardeners to prepare weed free lawns. But no damage is caused to grass as auxin:', ['promotes apical dominance.', 'promotes abscission of mature leaves only.', 'does not affect mature monocotyledonous plants.', 'can help in cell division in grasses, to produce growth.'], 2, '**2,4-D** dicot weeds ko kill karta hai; **mature monocots** par asar nahi.', 'A'],
      ['NEET 2024', 'Formation of interfascicular cambium from fully developed parenchyma cells is an example for:', ['Differentiation', 'Redifferentiation', 'Dedifferentiation', 'Maturation'], 2, 'Parenchyma ne **division capacity dobara** paayi = **dedifferentiation**.', 'D'],
      ['NEET 2024', 'Spraying sugarcane crop with which of the following plant growth regulators, increases the length of stem, thus, increasing the yield?', ['Auxin', 'Gibberellin', 'Cytokinin', 'Abscisic acid'], 1, 'GA → internode ↑ → sugarcane yield **20 tonnes/acre tak**.', 'B'],
      ['NEET 2024', 'F. Skoog observed that callus proliferated from the internodal segments of tobacco stem when auxin was supplied with one of the following, except:', ['Extract of vascular tissues', 'Coconut milk', 'Abscisic acid', 'Yeast extract'], 2, 'Vascular extract, yeast extract, coconut milk, DNA — **ABA nahi**.', 'C'],
      ['NEET 2024', 'Statements: A. All GAs are acidic in nature. B. Auxins are antagonists to GAs. C. Zeatin was isolated from coconut milk. D. Ethylene induces flowering in mango. E. Abscisic acid induces parthenocarpy. Choose the correct set:', ['A, C, D', 'B, E', 'A, B, C', 'B, D, E'], 0, 'B ✗ (ABA GA ka antagonist hai), E ✗ (parthenocarpy = auxin). A, C, D sahi.', 'M'],
      /* ---------- NEET 2023 ---------- */
      ['NEET 2023', 'Spraying of which of the following phytohormones on juvenile conifers helps in hastening the maturity period, that leads to early seed production?', ['Indole-3-butyric acid', 'Gibberellic acid', 'Zeatin', 'Abscisic acid'], 1, 'NCERT: **GAs** juvenile conifers ki maturity hasten karte hain.', 'B'],
      ['NEET 2023', 'Which hormone promotes internode/petiole elongation in deep water rice?', ['GA₃', 'Kinetin', 'Ethylene', '2, 4-D'], 2, '**Ethylene** — leaves/shoot paani ke upar rahenge.', 'E'],
      ['NEET 2023', 'In tissue culture experiments, leaf mesophyll cells are put in a culture medium to form callus. This phenomenon may be called as:', ['Senescence', 'Differentiation', 'Dedifferentiation', 'Development'], 2, 'Differentiated cells → dividing callus = **dedifferentiation**.', 'X'],
      ['NEET 2023', 'The phenomenon which is influenced by auxin and also played a major role in its discovery is:', ['Phototropism', 'Root initiation', 'Gravitropism', 'Apical dominance'], 0, 'Darwin ka **phototropism** experiment → auxin discovery.', 'A'],
      ['NEET 2023', 'Which of the following statements is not correct?', ['Phase of cell elongation of plant cells is characterized by increased vacuolation.', 'Cells in the meristematic phase of growth exhibit abundant plasmodesmatal connections.', 'Plant growth is generally determinate.', 'Plant growth is measurable.'], 2, 'Plant growth **generally indeterminate** hai.', 'G'],
      /* ---------- NEET 2022 ---------- */
      ['NEET 2022 Ph-1', 'Which one of the following plants does not show plasticity?', ['Coriander', 'Buttercup', 'Maize', 'Cotton'], 2, 'Coriander/cotton (life phase), buttercup (environment) heterophyllous. **Maize nahi.**', 'D'],
      ['NEET 2022 Ph-1', 'The gaseous plant growth regulator is used in plants to:', ['promote root growth and root hair formation to increase the absorption surface.', 'help overcome apical dominance.', 'kill dicotyledonous weeds in the fields.', 'speed up the malting process.'], 0, 'Ethylene root growth + **root hair formation** promote karta hai.', 'E'],
      ['NEET 2022 Ph-1', 'Production of cucumber has increased manifold in recent years. Application of which phytohormone has resulted in this increased yield as the hormone is known to produce female flowers?', ['ABA', 'Gibberellin', 'Ethylene', 'Cytokinin'], 2, '**Ethylene/ethephon** cucumber me female flowers ↑.', 'E'],
      ['NEET 2022 Ph-2', 'The ability of plants to follow different pathways in response to environment leading to formation of different kinds of structures is called:', ['Differentiation', 'Redifferentiation', 'Development', 'Plasticity'], 3, 'NCERT definition of **plasticity**.', 'D'],
      ['NEET 2022 Ph-2', 'Which of the following growth regulators is an adenine derivative?', ['Abscisic acid', 'Auxin', 'Cytokinin', 'Ethylene'], 2, 'Cytokinin = **adenine (purine) derivative**.', 'C'],
      /* ---------- NEET 2021 / 2020 / older ---------- */
      ['NEET 2021', 'The plant hormone used to destroy weeds in a field is:', ['2, 4-D', 'IBA', 'IAA', 'NAA'], 0, '2,4-D = weedicide.', 'A'],
      ['NEET 2021', 'Plants follow different pathways in response to environment or phases of life to form different kinds of structures. This ability is called:', ['Plasticity', 'Maturity', 'Elasticity', 'Flexibility'], 0, 'Plasticity.', 'D'],
      ['NEET 2021', 'The site of perception of light in plants during photoperiodism is:', ['Axillary bud', 'Leaf', 'Shoot apex', 'Stem'], 1, '[Extra] **Leaf** light perceive karti hai.', 'X'],
      ['NEET 2020', 'Name the plant growth regulator which upon spraying on sugarcane crop, increases the length of stem, thus increasing the yield of sugarcane crop.', ['Ethylene', 'Abscisic acid', 'Cytokinin', 'Gibberellin'], 3, 'GA.', 'B'],
      ['NEET 2020', 'Which of the following is not an inhibitory substance governing seed dormancy?', ['Para-ascorbic acid', 'Abscisic acid', 'Gibberellic acid', 'Phenolic acid'], 2, 'GA dormancy **todta** hai (inhibitor nahi).', 'H'],
      ['NEET 2020', 'The process of growth is maximum during:', ['Lag phase', 'Senescence', 'Dormancy', 'Log phase'], 3, '**Log (exponential) phase**.', 'G'],
      ['NEET 2020 Covid', 'Who coined the term ‘Kinetin’?', ['Darwin', 'Went', 'Kurosawa', 'Skoog and Miller'], 3, 'Skoog & Miller.', 'C'],
      ['NEET 2020 Covid', 'Match the activity/function with the phytohormone: A Fruit ripener · B Herbicide · C Bolting agent · D Stress hormone — P Abscisic acid · Q GA₃ · R 2, 4-D · S Ethephon', ['A-R; B-S; C-Q; D-P', 'A-S; B-R; C-Q; D-P', 'A-S; B-Q; C-P; D-R', 'A-Q; B-R; C-S; D-P'], 1, 'Ripener = ethephon (S), herbicide = 2,4-D (R), bolting = GA₃ (Q), stress hormone = ABA (P).', 'M'],
      ['NEET 2019', 'What is the site of perception of photoperiod necessary for induction of flowering in plants?', ['Leaves', 'Lateral buds', 'Pulvinus', 'Shoot apex'], 0, '[Extra] Leaves.', 'X'],
      ['NEET 2017', 'Fruit and leaf drop at early stages can be prevented by the application of:', ['Ethylene', 'Auxins', 'Gibberellic acid', 'Cytokinins'], 1, 'Auxins early drop rokte hain.', 'A'],
      ['NEET 2016 Ph-2', 'You are given a tissue with its potential for differentiation in an artificial culture. Which pair of hormones would you add to secure shoots as well as roots?', ['IAA and gibberellin', 'Auxin and cytokinin', 'Auxin and abscisic acid', 'Gibberellin and abscisic acid'], 1, 'Auxin (rooting) + cytokinin (shooting).', 'X'],
      ['AIPMT 2015', 'Typical growth curve in plants is:', ['Linear', 'Stair-steps shaped', 'Parabolic', 'Sigmoid'], 3, 'Natural environment = sigmoid.', 'G']
    ];
    var list = R.map(function (r, i) { return { id: 'p' + (i + 1), y: r[0], q: r[1], o: r[2], a: r[3], why: r[4], tag: T[r[5]], c: COL[r[5]] }; });
    var cnt = {};
    list.forEach(function (x) { cnt[x.tag] = (cnt[x.tag] || 0) + 1; });
    var NOTES = {
      'Growth, phases & rates': 'Arithmetic numerical (Re-NEET 2026), log phase, sigmoid, “determinate” trap.',
      'Differentiation & plasticity': 'Dedifferentiation (interfascicular cambium), plasticity/heterophylly, maize trap.',
      'Auxins': '2,4-D herbicide, mature monocots safe, parthenocarpy, phototropism, early drop.',
      'Gibberellins': 'Sugarcane, bolting (cabbage), conifers, malting.',
      'Cytokinins': 'Nutrient mobilisation, adenine derivative, Skoog callus, kinetin coined.',
      'Ethylene': 'Root hair, deep-water rice, cucumber female flowers, ripening.',
      'ABA & dormancy': 'Stress hormone; GA breaks dormancy.',
      'Mixed PGR statements / match': 'Multi-statement (NEET 2024, 2025) aur match-the-list (2026) — ab sabse common format.',
      'Photoperiod, tissue culture & bioassay': '[Extra] leaf perceives photoperiod; callus = dedifferentiation; auxin+CK ratio.'
    };
    var analysis = Object.keys(T).map(function (k) { return { tag: T[k], n: cnt[T[k]] || 0, c: COL[k], note: NOTES[T[k]] || '' }; }).sort(function (a, b) { return b.n - a.n; });
    CH.pyq = {
      listLabel: 'verified set',
      list: list,
      marked: [],
      source: 'Sources: (1) tumhara PW **Chapterwise Blueprint** (NEET 2020–2026 + Re-NEET 2026, total 24 Qs) · (2) EduRev “NEET PYQ 2016–2026: Plant Growth & Development” (questions + solutions) · (3) tumhari Brush-Up booklet ke PYQs (2020–2024). **NEET 2026 (3 May) cancel hua tha; Re-NEET 21 June 2026 ko hua** — dono ke tags alag hain. Image-based matching sawal (NEET 2023/2024 ki figure waali lists) yahan nahi hain. Blueprint me NEET 2026 (3 May) ke 3 Qs hain; verified sources me mujhe 2 (plasticity, match PGR) mile — teesra (phases of cell elongation) ka text mujhe nahi mila, isliye usko list me nahi daala.',
      analysis: analysis,
      tables: [
        { t: '📋 Tumhari PW blueprint — year-wise topic count', c: '244,63,94', head: ['Topic', '2020', '2021', '2022', '2023', '2024', '2025', '2026', 'Re', 'Tot'], rows: [
          ['PGR effects (generic)', '0', '0', '0', '0', '0', '1', '1', '2', '**4**'],
          ['Gibberellins', '1', '0', '0', '1', '1', '0', '0', '0', '**3**'],
          ['Plasticity', '0', '1', '1', '0', '0', '0', '1', '0', '**3**'],
          ['Auxins', '0', '1', '0', '0', '1', '1', '0', '0', '**3**'],
          ['Ethylene', '0', '0', '2', '1', '0', '0', '0', '0', '**3**'],
          ['Diff/De/Re-diff', '0', '0', '0', '1', '1', '0', '0', '0', '**2**'],
          ['Phases of growth', '1', '0', '0', '0', '0', '0', '0', '0', '1'],
          ['ABA', '1', '0', '0', '0', '0', '0', '0', '0', '1'],
          ['Introduction', '0', '1', '0', '0', '0', '0', '0', '0', '1'],
          ['Photoperiodism', '0', '1', '0', '0', '0', '0', '0', '0', '1'],
          ['Cell elongation phase', '0', '0', '0', '0', '0', '0', '1', '0', '1'],
          ['Arithmetic growth', '0', '0', '0', '0', '0', '0', '0', '1', '1'],
          ['**Total**', '**3**', '**4**', '**3**', '**3**', '**3**', '**2**', '**3**', '**3**', '**24**']
        ], note: 'Difficulty: 17 Easy · 4 Medium · 3 Hard. Hard Qs: Auxins, Introduction, PGR effects.' }
      ],
      patterns: [
        '**Har saal 2–4 sawal** (24 in 7 papers). Easy = NCERT ki line; Hard = statement mix.',
        '**PGR functions** sabse zyada — GA (sugarcane/bolting/conifers), auxin (2,4-D/lawn/parthenocarpy), cytokinin (nutrient mobilisation), ethylene (root hair, cucumber).',
        '**Format**: 2024–2026 me **multi-statement + match the list** zyada. Har statement alag verify karo.',
        '**Plasticity / dedifferentiation** = free marks: heterophylly, callus, interfascicular cambium.',
        '**Numerical**: Re-NEET 2026 ne arithmetic growth ka direct formula puchha — **L_{t} = L_{0} + rt**. Absolute vs relative ka numerical bhi aa sakta hai.',
        '**Latest 2026 trend**: PGR match (2,4-D – GA₃ – kinetin – ABA) + herbicide + cabbage bolting — NCERT 13.4.3 ko line-by-line padho.'
      ],
      note: 'Options original English me hain (exam jaisa). Explanations Hinglish. Year-tags source ke hisaab se; shak ho to official NTA paper se verify kar lena.'
    };
  })();

  /* ================= 3-D helper engine (same as other chapters) ================= */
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

  /* ================= Widgets (Plant Growth & Development) ================= */
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

  /* 1) 3-D cell division: arithmetic vs geometric */
  function mountDiv3D(host) {
    var s = V3.make(host, 480, 360, { k: 150, d: 6.5, yaw: 0.6, pitch: 0.38 });
    var MAXG = 5, st = { mode: 'geo', gen: 0, born: [0] };
    var info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    var row = VZ.row();
    function cnt(g, m) { return (m || st.mode) === 'geo' ? Math.pow(2, g) : g + 1; }
    row.appendChild(VZ.btn('Division ▶', function () { if (st.gen < MAXG) { st.gen++; st.born[st.gen] = performance.now(); } }, '34,197,94'));
    row.appendChild(VZ.btn('Reset', function () { st.gen = 0; st.born = [performance.now()]; }, '244,63,94'));
    row.appendChild(VZ.btn('Geometric ×2', function () { st.mode = 'geo'; st.gen = 0; st.born = [performance.now()]; }, '56,189,248'));
    row.appendChild(VZ.btn('Arithmetic +1', function () { st.mode = 'ar'; st.gen = 0; st.born = [performance.now()]; }, '245,158,11'));
    row.appendChild(VZ.btn('⟳ Auto', function () { s.auto = !s.auto; }, '168,85,247'));
    host.appendChild(row); host.appendChild(info);
    var last = '';
    VZ.loop(host, function () {
      var now = performance.now(); s.begin();
      for (var g = 0; g <= st.gen; g++) {
        var n = cnt(g), y = -1.2 + g * 0.5, rr = n === 1 ? 0 : Math.min(1.7, 0.3 + 0.05 * n), p = clamp((now - (st.born[g] || 0)) / 500, 0, 1);
        for (var i = 0; i < n; i++) {
          var a = i / n * 6.2832 + g * 0.3, x = Math.cos(a) * rr * p, z = Math.sin(a) * rr * p;
          var perm = st.mode === 'ar' && i > 0;
          if (g > 0) s.line([x, y, z], [0, y - 0.5, 0], 'rgba(148,163,184,.3)', 1);
          s.ball([x, y, z], (n > 16 ? 0.075 : 0.1) * (0.4 + 0.6 * p), perm ? '#fb923c' : '#38bdf8', p);
        }
        s.text([-2.2, y, 0], 'Gen ' + g + ' · ' + n, '#94a3b8', 10);
      }
      s.flush();
      var ctx = s.ctx, bx = s.w - 138, by = 12, bw = 124, bh = 84, k;
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, bh);
      ['geo', 'ar'].forEach(function (m) {
        ctx.strokeStyle = m === 'geo' ? '#38bdf8' : '#fb923c'; ctx.lineWidth = 2; ctx.beginPath();
        for (k = 0; k <= MAXG; k++) { var px = bx + 6 + k * (bw - 12) / MAXG, py = by + bh - 6 - cnt(k, m) / 32 * (bh - 12); if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
        ctx.stroke();
      });
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx + 6 + st.gen * (bw - 12) / MAXG, by + bh - 6 - cnt(st.gen) / 32 * (bh - 12), 4, 0, 7); ctx.fill();
      ctx.fillStyle = '#94a3b8'; ctx.font = '600 9px sans-serif'; ctx.fillText('cells vs generation', bx + 4, by + 10);
      var t = st.mode === 'geo' ? '<b>Geometric:</b> dono daughter cells divide (sab <span style="color:#38bdf8">meristematic</span>) → 1, 2, 4, 8, 16, 32 → <b>S-curve</b>, W₁ = W₀e^{rt}.' : '<b>Arithmetic:</b> ek daughter meristematic (<span style="color:#38bdf8">blue</span>) rehta hai, doosra <span style="color:#fb923c">permanent (orange)</span> → 1, 2, 3, 4, 5, 6 → <b>linear</b>, L_{t} = L_{0} + rt.';
      t += '<br>Generation <b>' + st.gen + '</b> → total cells <b>' + cnt(st.gen) + '</b>' + (st.mode === 'ar' ? ' (meristematic sirf 1)' : ' (sab meristematic)');
      if (t !== last) { info.innerHTML = t.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>').replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>'); last = t; }
    });
  }

  /* 2) Sigmoid curve: lag - log - stationary */
  function mountSigmoid(host) {
    var c = VZ.canvas(host, 480, 300), ctx = c.ctx, st = { t: 0, play: true, mode: 'both' };
    var X0 = 50, Y0 = 258, W = 410, H = 215;
    function sg(x) { return (1 / (1 + Math.exp(-10 * (x - 0.5))) - 0.0067) / 0.9866; }
    function ln(x) { return 0.06 + 0.88 * x; }
    var info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    var row = VZ.row(), tm = VZ.slider(0, 1, 0.005, 0, function (v) { st.t = v; st.play = false; });
    row.appendChild(VZ.btn('⏯ Play/Pause', function () { st.play = !st.play; }, '34,197,94'));
    row.appendChild(VZ.btn('Sigmoid', function () { st.mode = 'sig'; }, '236,72,153'));
    row.appendChild(VZ.btn('Linear', function () { st.mode = 'lin'; }, '245,158,11'));
    row.appendChild(VZ.btn('Dono', function () { st.mode = 'both'; }, '56,189,248'));
    row.appendChild(VZ.lab('Time')); row.appendChild(tm);
    host.appendChild(row); host.appendChild(info);
    var last = '';
    VZ.loop(host, function () {
      if (st.play) { st.t += 0.0025; if (st.t > 1.15) st.t = 0; tm.value = Math.min(1, st.t); }
      var T = Math.min(1, st.t), k, x, y;
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 480, 300);
      [['Lag', 0, 0.3, 'rgba(56,189,248,.12)'], ['Log (exponential)', 0.3, 0.7, 'rgba(34,197,94,.14)'], ['Stationary', 0.7, 1, 'rgba(244,63,94,.12)']].forEach(function (z) {
        ctx.fillStyle = z[3]; ctx.fillRect(X0 + z[1] * W, Y0 - H, (z[2] - z[1]) * W, H);
        ctx.fillStyle = '#cbd5e1'; ctx.font = '700 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(z[0], X0 + (z[1] + z[2]) / 2 * W, Y0 - H + 12);
      });
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X0, Y0 - H - 4); ctx.lineTo(X0, Y0); ctx.lineTo(X0 + W + 4, Y0); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.font = '600 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Time →', X0 + W / 2, 285);
      ctx.save(); ctx.translate(14, Y0 - H / 2); ctx.rotate(-1.5708); ctx.fillText('Size / weight of organ', 0, 0); ctx.restore();
      [['sig', sg, '#f472b6'], ['lin', ln, '#fbbf24']].forEach(function (cv) {
        if (st.mode !== 'both' && st.mode !== cv[0]) return;
        ctx.strokeStyle = cv[2]; ctx.lineWidth = 3; ctx.beginPath();
        for (k = 0; k <= 100; k++) { x = k / 100; if (x > T) break; y = Y0 - cv[1](x) * H; if (k) ctx.lineTo(X0 + x * W, y); else ctx.moveTo(X0 + x * W, y); }
        ctx.stroke(); ctx.fillStyle = cv[2]; ctx.beginPath(); ctx.arc(X0 + T * W, Y0 - cv[1](T) * H, 5, 0, 7); ctx.fill();
      });
      var rate = (sg(Math.min(1, T + 0.01)) - sg(T)) / 0.01, ph = T < 0.3 ? 'Lag phase' : T < 0.7 ? 'Log / exponential phase' : 'Stationary phase';
      var t = '<b>' + ph + '</b> — ' + (T < 0.3 ? 'initial cells kam, growth slow.' : T < 0.7 ? 'cells ×2 ×2…, <b>growth rate maximum</b> (NEET 2020).' : 'nutrients ↓, inhibitors ↑ → growth ruk-ti hai.') + '<br>Sigmoid slope ≈ <b>' + rate.toFixed(1) + '</b> · Linear (arithmetic) slope hamesha constant ≈ <b>0.9</b>.';
      if (t !== last) { info.innerHTML = t; last = t; }
    });
  }

  /* 3) Root tip 3-D: zones + parallel line technique */
  function mountRoot3D(host) {
    var s = V3.make(host, 480, 380, { k: 150, d: 6.5, yaw: 0.5, pitch: 0.12 }), NM = 'ABCDEFG';
    var st = { t: 0, play: false };
    var info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    var row = VZ.row(), sl = VZ.slider(0, 1, 0.005, 0, function (v) { st.t = v; st.play = false; });
    row.appendChild(VZ.btn('▶ Growth chalao', function () { st.play = !st.play; if (st.t >= 1) st.t = 0; }, '34,197,94'));
    row.appendChild(VZ.btn('Reset', function () { st.t = 0; st.play = false; sl.value = 0; }, '244,63,94'));
    row.appendChild(VZ.btn('⟳ Auto', function () { s.auto = !s.auto; }, '168,85,247'));
    row.appendChild(VZ.lab('Time')); row.appendChild(sl);
    host.appendChild(row); host.appendChild(info);
    function marks() { var y = [0.3], i; for (i = 0; i < 6; i++) y.push(y[i] + 0.3 * ((i >= 1 && i <= 3) ? 1 + 2.2 * st.t : 1)); return y; }
    function W(yl) { return -1.7 + yl * 0.8; }
    function R(yl) { return yl < 0.25 ? 0.3 * Math.sqrt(Math.max(yl, 0) / 0.25) : 0.3; }
    var last = '';
    VZ.loop(host, function () {
      if (st.play) { st.t = Math.min(1, st.t + 0.004); sl.value = st.t; if (st.t >= 1) st.play = false; }
      var m = marks(), top = m[6] + 0.3, yl, a, p, q, col, i;
      s.begin();
      s.ball([0, -1.7, 0], 0.22, '#92400e', 0.9); s.text([0.95, -1.75, 0], 'root cap', '#fcd34d', 10);
      for (yl = 0.04; yl < top; yl += 0.1) {
        col = yl < m[1] ? '#22d3ee' : yl < m[4] ? '#fbbf24' : '#4ade80';
        for (a = 0; a < 4; a++) {
          var an = a * 1.5708, an0 = an;
          p = [Math.cos(an0) * R(yl - 0.1), W(yl - 0.1), Math.sin(an0) * R(yl - 0.1)]; q = [Math.cos(an) * R(yl), W(yl), Math.sin(an) * R(yl)];
          s.line(p, q, col, 3);
        }
        s.ring([0, W(yl), 0], R(yl), col, 1.5);
        if (yl > m[4] && Math.round(yl * 10) % 2 === 0) for (a = 0; a < 6; a++) s.line([Math.cos(a * 1.047) * R(yl), W(yl), Math.sin(a * 1.047) * R(yl)], [Math.cos(a * 1.047) * (R(yl) + 0.17), W(yl) + 0.03, Math.sin(a * 1.047) * (R(yl) + 0.17)], '#bbf7d0', 1);
      }
      for (i = 0; i < 7; i++) { s.ring([0, W(m[i]), 0], 0.36, '#ffffff', 2); s.text([0.62, W(m[i]) + 0.04, 0], NM[i], '#fff', 12, true); }
      s.text([-1.25, W(m[1] / 2), 0], 'Meristematic', '#22d3ee', 11, true);
      s.text([-1.25, W((m[1] + m[4]) / 2), 0], 'Elongation (B→E)', '#fbbf24', 11, true);
      s.text([-1.25, W((m[4] + m[6]) / 2 + 0.15), 0], 'Maturation + root hairs', '#4ade80', 11, true);
      s.flush();
      var L = function (i) { return ((m[i + 1] - m[i]) / 0.3).toFixed(1) + '×'; };
      var t = 'Segments (original ke multiple): A–B <b>' + L(0) + '</b> · B–C <b>' + L(1) + '</b> · C–D <b>' + L(2) + '</b> · D–E <b>' + L(3) + '</b> · E–F <b>' + L(4) + '</b> · F–G <b>' + L(5) + '</b>.<br>Sirf <b>B→E</b> (apex ke just peeche) elongate hota hai — baaki same. Yehi <b>parallel line technique</b> ka result hai (Fig 13.3).';
      if (t !== last) { info.innerHTML = t; last = t; }
    });
  }

  /* 4) Apical dominance 3-D */
  function mountApical3D(host) {
    var s = V3.make(host, 480, 380, { k: 150, d: 6.5, yaw: 0.5, pitch: 0.15 });
    var st = { cut: false, ck: 0, g: [0.08, 0.08, 0.08, 0.08], ph: 0 }, Y = [-0.8, -0.2, 0.4, 1.0], ANG = [0.4, 2.5, 4.6, 1.6];
    var info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    var row = VZ.row();
    var bt = VZ.btn('✂ Decapitate (shoot tip kaato)', function () { st.cut = !st.cut; bt.textContent = st.cut ? '↺ Tip wapas lagao' : '✂ Decapitate (shoot tip kaato)'; }, '244,63,94');
    row.appendChild(bt);
    row.appendChild(VZ.lab('Cytokinin')); row.appendChild(VZ.slider(0, 1, 0.02, 0, function (v) { st.ck = v; }));
    row.appendChild(VZ.btn('⟳ Auto', function () { s.auto = !s.auto; }, '168,85,247'));
    host.appendChild(row); host.appendChild(info);
    var last = '';
    VZ.loop(host, function () {
      st.ph += 0.03;
      var free = st.cut || st.ck > 0.65, i, k, u, top = st.cut ? 1.2 : 1.65;
      for (i = 0; i < 4; i++) st.g[i] += ((free ? 1 : 0.08) - st.g[i]) * (0.012 + 0.008 * (3 - i));
      s.begin();
      s.ring([0, -1.3, 0], 1.0, '#92400e', 2);
      for (k = 0; k < 4; k++) s.line([0, -1.3, 0], [Math.cos(k * 1.6) * 0.7, -1.75, Math.sin(k * 1.6) * 0.7], '#a16207', 3);
      s.line([0, -1.3, 0], [0, top, 0], '#4ade80', 7);
      if (!st.cut) { s.ball([0, top, 0], 0.13, '#16a34a'); s.text([0, top + 0.3, 0], 'apical bud', '#bbf7d0', 11, true); }
      else { s.line([-0.14, top, 0], [0.14, top, 0], '#f87171', 4); s.text([0, top + 0.25, 0], '✂ cut', '#f87171', 11, true); }
      for (i = 0; i < 4; i++) {
        var g = st.g[i], len = 0.15 + 0.95 * g, e = [Math.cos(ANG[i]) * len, Y[i] + 0.12 + 0.6 * g, Math.sin(ANG[i]) * len];
        s.line([0, Y[i], 0], e, g > 0.5 ? '#4ade80' : '#86efac', 3 + 2 * g);
        s.ball(e, 0.05 + 0.07 * g, g > 0.5 ? '#16a34a' : '#facc15');
        if (g > 0.5) s.ball([e[0] * 0.55, e[1] - 0.1, e[2] * 0.55], 0.08, '#22c55e');
        if (!free) s.text([e[0], e[1] + 0.2, e[2]], '⊣', '#f87171', 14, true);
      }
      if (!st.cut) for (k = 0; k < 12; k++) { u = (st.ph * 0.35 + k / 12) % 1; s.ball([0.07 * Math.sin(k * 2), top - u * (top + 1.3), 0.07 * Math.cos(k * 2)], 0.035, '#fbbf24'); }
      if (!st.cut) s.text([0.55, 0.3, 0], 'Auxin ↓', '#fbbf24', 11, true);
      if (st.ck > 0.05) { for (k = 0; k < 9; k++) { u = (st.ph * 0.3 + k / 9) % 1; s.ball([-0.1, -1.3 + u * (top + 1.3), 0.06], 0.03, '#f472b6', Math.min(1, st.ck * 1.4)); } s.text([-0.7, -0.6, 0], 'Cytokinin ↑', '#f472b6', 11, true); }
      s.flush();
      var t = st.cut ? '<b>Decapitation:</b> auxin ka source gaya → lateral buds <b>branches</b> me grow → bushy plant (tea, hedge).' : st.ck > 0.65 ? '<b>Cytokinin high:</b> apical dominance overcome → lateral shoots grow, tip intact hone par bhi.' : '<b>Apical dominance ON:</b> apical bud ka <span style="color:#fbbf24">auxin</span> neeche aa kar lateral buds ko <b>inhibit</b> (⊣) karta hai.';
      if (t !== last) { info.innerHTML = t; last = t; }
    });
  }

  var VIZ_META = [
    { id: 'div3d', t: '3-D cell division — arithmetic (+1) vs geometric (×2)', c: '56,189,248', desc: 'Division ▶ dabao: har generation me cells 3-D layers me. Geometric = sab meristematic; arithmetic = sirf ek meristematic. Corner graph me linear vs S-start dekho.', mount: mountDiv3D },
    { id: 'sigm', t: 'Sigmoid curve — lag, log, stationary', c: '236,72,153', desc: 'Time slider/Play: curve draw hota hai, phase ka naam aur slope. Linear (arithmetic) se compare karo.', mount: mountSigmoid },
    { id: 'root3d', t: '3-D root tip — 3 zones + parallel line technique', c: '16,185,129', desc: 'Growth chalao: sirf B→E elongate hota hai. Root cap, meristematic, elongation, maturation (root hairs). Rotate karne ke liye drag.', mount: mountRoot3D },
    { id: 'apical3d', t: '3-D apical dominance — auxin, cytokinin, decapitation', c: '245,158,11', desc: 'Auxin neeche flow, lateral buds ⊣ inhibited. Decapitate karo ya cytokinin slider badhao → branches grow.', mount: mountApical3D }
  ];
  CH.viz = VIZ_META;

  window.NCERT_CHAPTERS.push(CH);
})();
