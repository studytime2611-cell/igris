/* IGRIS - NCERT Lab : Biology Class 11 · Chapter 5 - Morphology of Flowering Plants
 * Data + interactive animations / 3D (rootzone, modification sorter, 3D leaf, 3D phyllotaxy, inflorescence, symmetry,
 *   3D flower positions, aestivation, androecium, placentation, drupe, seed explorer, floral formula lab).
 * Engine: ncert.js (supports CH.anims + s.anim + CH.link{intro,chapters,hidden,think,wow}). Figures: ncert-img-c11-5.js.
 * Sources: NCERT Biology XI Ch 5 (2022-23 print: Fabaceae, Solanaceae, Liliaceae); PW class notes + PW Botany blueprint (screenshot);
 *   PYQs from EduRev / RankUp / ExamSIDE (2016-2026). [Extra] = NCERT text ke bahar (PW notes / old NCERT / PYQ).
 * File naming: Class 12 ch5 already uses ncert-ch5.js / bio-12-5 -> yahan id 'bio-11-5', file ncert-c11-ch5.js, images 'b11c5-fig5-N'.
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];
  var CH = {
    id: 'bio-11-5',
    subject: 'Biology',
    cls: 'XI',
    no: 5,
    unit: 'Structural Organisation in Plants & Animals',
    title: 'Morphology of Flowering Plants',
    emoji: '🌼',
    c: '250,204,21',
    lead: 'Root → stem → leaf → inflorescence → flower → fruit → seed → floral formula → 3 families. Pure chapter ka ek hi rule hai: **“part ka naam + uski position + uska example” ek saath yaad karo** (jaise **axile = China rose, tomato, lemon**). Har step me pehle concept, phir NCERT ki line, phir NEET ka pattern aata hai — aur step ke neeche animation/3D hai jise chala ke khud verify karo.',
    weight: 'PW Botany Blueprint (aapka screenshot) ke hisaab se **NEET 2020–2026 (Re-NEET 2026 sahit) me is chapter se 27 questions** aaye — **Easy 11, Medium 10, Hard 6**; har saal **3–5** (2024 me 5). Sabse zyada: **Solanaceae (3)** aur **Placentation (3)**. Latest papers (2026 / Re-NEET 2026): **Solanaceae, Placentation, Racemose inflorescence, Root regions, Phyllotaxy**. Yani NCERT ki lines aur examples thorough ho to 11/27 questions seedhe easy the.',

    steps: [
      {
        id: 's1', c: '250,204,21', emoji: '🗺️', t: 'Step 1 · Chapter ka big picture — root system, shoot system, node aur internode',
        fig: 'f1',
        body: [
          'Angiosperms (flowering plants) me **structure ki diversity itni zyada hai** ki pehli nazar me sab alag lagte hain — par NCERT ki pehli hi line ek common baat pakadti hai: **sab angiosperms me root, stem, leaves, flowers aur fruits hote hain.** Is chapter ka kaam inhi parts ke **standard technical terms aur definitions** sikhana hai, kyunki bina inke na classification (Ch 2–3) samajh aata hai, na kisi paudhe ka description likha ja sakta hai.',
          'Dusri baat: har part me **variations** milte hain, aur ye variations **adaptations** hain — **alag habitats ke liye, protection ke liye, climbing ke liye, storage ke liye** (e.g., carrot ki jad food store karti hai, cactus ke spines defence karte hain). Isliye chapter me jahan bhi koi **modification** padhoge, uska **function aur example** ek saath yaad karna hai.',
          'Ab ek simple experiment socho: koi bhi **weed ukhaad ke dekho** — usme **roots, stem aur leaves** milenge, aur agar mausam sahi ho to **flowers aur fruits** bhi. Jo hissa **zameen ke andar** hai wo **root system** hai, aur jo **zameen ke upar** hai wo **shoot system** (Fig 5.1). **Shoot system = stem + branches + leaves + buds + flowers + fruits.**',
          'Shoot system ke do shabd bahut baar aayenge: **node** aur **internode**. **Node = stem ka wo point jahan leaves bante hain**; **internode = do nodes ke beech ka hissa.** Har leaf ke **axil** (leaf aur stem ke beech ke kone) me ek **axillary bud** hoti hai, aur stem ke tip par **terminal bud**. Root system me primary root ke saath uski **lateral roots of several orders** — **secondary, tertiary…** — judi hoti hain.',
          'Chapter ka flow NCERT ne aise rakha hai: **5.1 Root → 5.2 Stem → 5.3 Leaf → 5.4 Inflorescence → 5.5 Flower → 5.6 Fruit → 5.7 Seed → 5.8 Semi-technical description → 5.9 Families (Fabaceae, Solanaceae, Liliaceae).** Sochne ka tarika: **neeche se upar, aur phir flower → fruit → seed.** Ye order hi baad me **semi-technical description** ka order banega (habit → vegetative → floral).',
          '[Extra · PW class notes] NEET me **Brassicaceae, Malvaceae, Asteraceae aur Poaceae** se bhi sawal aa chuke hain (blueprint: 2021 me Brassicaceae aur Poaceae). Isliye Step 23 me inki **quick comparison** di hai — par NCERT-based answer hamesha pehle priority.'
        ],
        key: ['Sab angiosperms me root, stem, leaf, flower, fruit', 'Underground = root system; upar = shoot system', 'Node = leaf nikalne ka point; Internode = beech ka hissa', 'Families: Fabaceae · Solanaceae · Liliaceae'],
        trick: '**N**ode = **N**ikalta hai leaf. **I**nternode = **I**ntermediate (beech ka). Shoot = **S**tem + **H**ar upar wali cheez (leaf, flower, fruit).',
        alert: 'Ye chapter **examples yaad karne wala** hai: PW blueprint ke 27 me se **11 easy** questions seedhe NCERT lines the — sirf definition se marks nahi aate, **example + position** bhi chahiye.'
      },
      {
        id: 's2', c: '34,197,94', emoji: '🌱', t: 'Step 2 · Root system — tap, fibrous aur adventitious',
        fig: 'f2', anim: 'a2',
        body: [
          'Root ki kahani **seed ke andar se** shuru hoti hai: germination ke waqt embryo ka **radicle** bahar nikalta hai. **Majority of dicots me radicle ka direct elongation hi primary root ban jaata hai**, jo **mitti me seedha neeche** jaati hai. Is primary root par **lateral roots** (secondary, tertiary, …) lagti hain — **primary root + uski branches = tap root system.** Example jo NCERT deta hai: **mustard** (Fig 5.2a).',
          'Ab monocots ka scene alag hai. **Monocotyledonous plants me primary root short-lived hoti hai** aur uski jagah **bahut saari roots** le leti hain, jo **stem ke base se nikalti hain** — ye **fibrous root system** hai. NCERT example: **wheat** (Fig 5.2b). Is line ko dhyan se yaad rakho: **“stem ke base se originate”** — NEET 2020 ne yahi pucha tha: *“The roots that originate from the base of the stem are: fibrous roots”* (prop, lateral ya primary nahi).',
          'Teesri category tab banti hai jab roots **radicle ke alawa plant ke kisi aur part se** nikalen — inhe **adventitious roots** kehte hain. NCERT ke examples: **grass, Monstera aur banyan tree** (Fig 5.2c). Dhyan do: fibrous roots bhi technically radicle se nahi aati, par NCERT unhe **alag system** (monocot ka normal root system) maanta hai, isliye answer likhte waqt **“stem ke base se = fibrous”** aur **“kisi bhi aur part se (jaise banyan ki hanging roots) = adventitious”** — yeh farak rakho.',
          'Root system ke **4 functions** NCERT ne seedhe likhe hain: **(i) mitti se water aur minerals ka absorption, (ii) plant parts ko proper anchorage, (iii) reserve food material ka storage, (iv) plant growth regulators ka synthesis.** Statement-wale questions me inme se koi ek ya do galat jod diye jaate hain (jaise “photosynthesis”), isliye in 4 ko exact yaad rakho.',
          '[Extra · PW notes] Quick family-link: **tap root = zyadatar dicot families (Poaceae ko chhod kar)**; **fibrous root = Poaceae (monocot)**; **grasses aur maize/sugarcane me adventitious + stilt roots**; aur **turnip = tap root jo food store karta hai (Brassicaceae)**. Ye lines baad me family-wise comparison me kaam aayengi.',
          'Neeche animation me **Root-modification sorter** hai — usme tap, fibrous aur adventitious roots ke examples ko sahi box me daalo; galat jagah daalne par turant explanation milega.'
        ],
        key: ['Tap: dicot — primary root radicle se (mustard)', 'Fibrous: monocot — stem ke base se (wheat)', 'Adventitious: radicle ke alawa kahin se (grass, Monstera, banyan)', '4 functions: absorption, anchorage, storage, PGR synthesis'],
        trick: '**Tap = dicot** (ek mota main root, mustard); **Fibrous = monocot** (baal-jaisi roots, wheat); **Adventitious = radicle ke alawa kahin se bhi** (banyan, grass).',
        alert: 'NEET 2020 ka answer **fibrous roots** tha (“originate from the base of the stem”). Prop roots (banyan) adventitious hain par option me galat the.'
      },
      {
        id: 's3', c: '56,189,248', emoji: '🔬', t: 'Step 3 · Regions of the root (5.1.1) — root cap se root hair tak',
        fig: 'f3', anim: 'a1',
        body: [
          'Ab root ke **tip** ko lens se dekhte hain. Sabse bahar, apex par, ek **thimble jaisi structure** hoti hai — **root cap**. Iska kaam hai **root ke nazuk apex ko protect karna jab wo mitti me raasta banata hai.** Dhyan rahe: **root cap meristem nahi hai**, wo sirf cover/protection hai.',
          'Root cap se **kuch millimetre upar** **region of meristematic activity** hai. Yahan ki cells **bahut chhoti, thin-walled aur dense protoplasm wali** hoti hain aur **baar-baar divide** karti hain — yahin se naye cells ban kar root ke baaki hisson ko cells dete hain.',
          'Meristematic zone ke **proximal** cells (yani uske upar ki taraf) **rapid elongation aur enlargement** se guzarti hain — ye **region of elongation** hai, aur **root ki length me growth** ke liye yahi responsible hai.',
          'Elongation zone ki cells dheere-dheere **differentiate aur mature** hoti hain. Isliye is zone ko, jo elongation ke proximal hai, **region of maturation** kehte hain. **Isi region ki kuch epidermal cells** se **bahut fine, delicate, thread-like structures** nikalti hain — **root hairs**. **Root hairs mitti se water aur minerals absorb karte hain.**',
          'Pura order tip se base ki taraf yaad rakho: **root cap → meristematic activity → elongation → maturation (root hairs).** NEET ne is chapter ka sabse **seedha sawal** yahin se poocha hai: **NEET 2026 (3 May)** — *“root hairs kis region se arise hote hain?” → region of maturation*; **NEET 2017 (do baar)** — *“root hairs develop from the region of maturation”* aur *“absorption of water and minerals mostly occurs in region of maturation”*.',
          'Neeche animation me **root tip ka live view** hai: meristem me cells divide hoti dikhengi, elongation zone me lambi hoti hain, maturation zone me root hairs nikalte hain. Har region ko tap karke uska function padho.'
        ],
        key: ['Order: cap → meristematic → elongation → maturation', 'Root hairs = region of maturation ki epidermal cells', 'Length growth = region of elongation', 'Root cap = protection (meristem nahi)'],
        trick: '**C-M-E-M**: **C**ap, **M**eristematic, **E**longation, **M**aturation — “**C**ute **M**ango **E**ating **M**an”.',
        alert: 'Root hair ka answer **maturation** — option me “elongation” aur “meristematic” ko dekh ke confuse mat hona. Root hair **epidermal cell ka outgrowth** hai (pura cell nahi, unicellular).'
      },
      {
        id: 's4', c: '244,63,94', emoji: '🥕', t: 'Step 4 · Modifications of root (5.1.2) — storage, support aur respiration',
        fig: 'f4', fig2: 'f5', anim: 'a2',
        body: [
          'Root ka normal kaam absorption aur conduction hai. Par kai plants me roots **shape aur structure badal** kar **doosre kaam** karti hain — NCERT teen kaam gintaa hai: **support, storage of food aur respiration** (Fig 5.4, 5.5). Is poore section ko isi teen-category me yaad rakho, to examples apne aap sahi box me jaayenge.',
          '**Storage:** jab jad **swell ho kar food store** kare. **Tap roots** — **carrot, turnip**; **adventitious roots** — **sweet potato**. (Fig 5.5 me **asparagus** bhi dikhaya hai.) Ek classic NEET trap: **sweet potato root hai (adventitious), potato stem hai** — dono underground aur food-storing, par origin alag (isliye analogous). NEET 2018: *“Sweet potato is a modified adventitious root.”*',
          '**Support:** pehle **banyan tree** ke **hanging structures** — ye **prop roots** hain jo tree ko support dete hain. Phir **maize aur sugarcane** ke stem ke **lower nodes** se nikalne wali supporting roots — **stilt roots**. Dono adventitious hain par support ki alag style: prop = upar se latak kar, stilt = niche ke nodes se tirchi hokar.',
          '**Respiration:** **Rhizophora** jaise plants jo **swampy / mangrove** areas me ugte hain, unki bahut si roots **mitti se bahar vertically upward** nikal aati hain — inko **pneumatophores** kehte hain, aur wo **respiration ke liye oxygen** leti hain (kyunki mud me O₂ kam hota hai). NEET 2017/2018 ne yahi pucha: *“pneumatophores aur vivipary wale plants = halophytes.”*',
          '[Extra] **Homology/analogy:** sweet potato (root) aur **turnip** (root) **homologous**; sweet potato (root) aur **potato (stem)** **analogous** — AIPMT 2011 ne yahi pucha tha. Ye idea Evolution chapter se judta hai.',
          'Neeche ka **sorter** animation modification ka poora game hai: ek example aata hai (carrot, banyan, maize, Rhizophora, potato, Opuntia, pea tendril…) — tumhe batana hai ki wo **root/stem/leaf** ka kaun sa modification hai aur uska function kya hai.'
        ],
        key: ['Storage: carrot, turnip (tap) · sweet potato (adventitious)', 'Support: prop (banyan) · stilt (maize, sugarcane)', 'Respiration: pneumatophores (Rhizophora)', 'Sweet potato = root; potato = stem'],
        trick: '**Prop** = banyan ki latakti jadein (**P**arent support); **Stilt** = maize/sugarcane ke **lower nodes**; **Pneumatophore** = **P**ani me **P**ranvayu.',
        alert: 'Pneumatophores **photosynthesis ke liye nahi, respiration ke liye** hain; aur **vertically upward** badhti hain (downward nahi).'
      },
      {
        id: 's5', c: '245,158,11', emoji: '🪵', t: 'Step 5 · The Stem (5.2) — features aur functions',
        fig: 'f1', anim: 'a3',
        body: [
          'Root ke baad shoot system ka sabse bada hissa — **stem**. NCERT ka sawal hi yahi hai: **stem ko root se alag kaise pehchanen?** Jawab NCERT ki definition me hai: **stem = axis ka ascending part jo branches, leaves, flowers aur fruits bear karta hai**, aur ye **embryo ke plumule** se develop hota hai (root radicle se).',
          'Stem ki pehchaan hai **nodes aur internodes**. **Node = jahan leaves bante hain**, **internode = do nodes ke beech ka hissa.** Stem par **buds** hoti hain, jo **terminal ya axillary** ho sakti hain. Jawani me stem generally **green** hota hai, baad me **woody aur dark brown**. Root me node/internode nahi hote — ye difference sabse sharp hai.',
          'Stem ka **main function** hai **branches ko phailana** taaki wo **leaves, flowers aur fruits** ko bear kar saken. Saath hi stem **water, minerals aur photosynthates** ko conduct karta hai. Kuch stems ek extra kaam bhi karte hain — **food ka storage, support, protection aur vegetative propagation** — isi extra kaam se agla step (modifications) nikalta hai.',
          'Ek important side-note: jo bhi cheez **underground** hai wo **root hi ho ye zaroori nahi** — **potato, ginger, turmeric** underground hain par **stems** hain (kyunki unme nodes aur buds hain). Ye NCERT ke exercise ka seedha sawal bhi hai: *“Underground parts of a plant are not always roots.”*',
          'Neeche animation me **3D stem + leaf** model hai: stem par nodes, internodes, axillary bud aur terminal bud ko tap karke dekho, aur dekho ki leaf ka **axil** kahan hota hai.'
        ],
        key: ['Stem ← plumule; root ← radicle', 'Nodes + internodes + buds (terminal/axillary)', 'Conducts water, minerals, photosynthates', 'Underground ≠ hamesha root'],
        trick: 'Stem = **S**hoot ka **T**ana: **node** (leaf nikalta), **internode** (beech), **bud** (naya branch).',
        alert: 'Node-internode **sirf stem me** hote hain — isliye “potato/ginger = stem” ka proof hi nodes aur eyes (axillary buds) hain.'
      },
      {
        id: 's6', c: '236,72,153', emoji: '🥔', t: 'Step 6 · Modifications of stem (5.2.1) — storage, climbing, protection, spreading',
        fig: 'f6', anim: 'a2',
        body: [
          'Stem “typical” stem jaisa hamesha nahi hota — NCERT likhta hai: **stems modified ho jaate hain different functions ke liye** (Fig 5.6). Chaar bade kaam yaad rakho: **food storage, climbing, protection, aur vegetative spreading.**',
          '**Underground stems — food storage + perennation:** **potato, ginger, turmeric, zaminkand, Colocasia.** Ye **food store** karte hain aur **organs of perennation** bhi hain — **unfavourable conditions ko tide over** karne ke liye. Potato ki “eyes” = **axillary buds**.',
          '**Climbing:** **stem tendrils** **axillary buds se** develop hote hain; **slender aur spirally coiled** hote hain; **gourds (cucumber, pumpkin, watermelon) aur grapevines** me. **Protection:** **axillary buds** hi **woody, straight, pointed thorns** ban jaati hain — **Citrus, Bougainvillea** — jo **browsing animals se protect** karte hain.',
          '**Arid regions:** kuch plants stem ko **flat (Opuntia)** ya **fleshy cylindrical (Euphorbia)** bana lete hain — inme **chlorophyll** hota hai aur **photosynthesis stem hi karta hai**. NEET trap: cactus me **spines = leaves** (modified), par **flat green body = stem**.',
          '**Spreading / vegetative propagation** (NCERT me 4 patterns): **(a) grass aur strawberry** ke underground/spreading stems naye niches me phailte hain aur purane hisse mar jaane par naye plants ban jaate hain; **(b) mint aur jasmine** me base se ek patli lateral branch aerial grow karke **arch downwards** zameen ko touch karti hai; **(c) Pistia aur Eichhornia** (aquatic) me short internodes wali lateral branch, har node par **leaves ka rosette + roots ka tuft**; **(d) banana, pineapple, Chrysanthemum** me basal/underground lateral branches **horizontally** badh kar phir **obliquely upward** nikalti hain aur **leafy shoots** deti hain.',
          '[Extra · naam] Inhi 4 patterns ke naam: **runner (grass, strawberry), stolon (mint, jasmine), offset (Pistia, Eichhornia), sucker (banana, pineapple, chrysanthemum).** Ginger = **rhizome**, potato = **tuber**, Colocasia/zaminkand = **corm**. NEET 2017: *“Bougainvillea thorns are modifications of stem”*; NEET 2016: *“Nepenthes pitcher = leaf modification (stem nahi).”*',
          'Animation me **modification sorter** phir se kholo — is baar stem wale examples (potato, ginger, cucumber tendril, Citrus thorn, Opuntia) par focus karo.'
        ],
        key: ['Potato, ginger, turmeric, zaminkand, Colocasia = storage + perennation', 'Tendril aur thorn = axillary bud se', 'Opuntia flat, Euphorbia fleshy (photosynthetic)', 'Spreading: grass/strawberry; mint/jasmine; Pistia/Eichhornia; banana/pineapple/chrysanthemum'],
        trick: 'Stem ke **tendril + thorn** dono **axillary bud** se (**gourd, Citrus, Bougainvillea**). Cactus ke **spines = leaves**.',
        alert: 'Stem tendril (gourd) aur leaf tendril (**pea**) — dono climbing ke liye par **origin alag** → **analogous**. Thorn (stem) aur spine (leaf) ka bhi yahi hisaab.'
      },
      {
        id: 's7', c: '34,197,94', emoji: '🍃', t: 'Step 7 · The Leaf (5.3) — leaf base, petiole aur lamina',
        fig: 'f7', anim: 'a3',
        body: [
          'Ab shoot ka sabse important photosynthetic organ — **leaf**. NCERT ki definition: **leaf = stem par lagi hui lateral, generally flattened structure, jo node par develop hoti hai aur apne axil me ek bud rakhti hai** — wahi **axillary bud** baad me **branch** ban jaati hai.',
          'Leaves **shoot apical meristem** se nikalte hain aur **acropetal order** me arrange hote hain (naye leaves apex ke paas). Ye **photosynthesis ke sabse important vegetative organs** hain. Aur NCERT ka sabse pehla structural point: **typical leaf ke 3 main parts — leaf base, petiole, lamina** (Fig 5.7a).',
          '**Leaf base:** isse leaf stem se **attached** hota hai, aur isi par **do chhote leaf-jaise structures = stipules** ho sakte hain. **Monocots** me leaf base **expand ho kar sheath** ban jaata hai jo stem ko **partially ya wholly cover** karta hai. **Kuch leguminous plants** me leaf base **swollen** hota hai — **pulvinus**.',
          '**Petiole:** ye **lamina ko light me hold** karta hai. NCERT ki bahut sundar line: **lambi, patli, flexible petioles leaf blade ko hawa me flutter** karne dete hain — isse **leaf cool** hota hai aur **fresh air leaf surface** par aati hai.',
          '**Lamina (leaf blade):** **green expanded part** jisme **veins aur veinlets** hain; beech ki **prominent vein = midrib**. **Veins** do kaam karte hain: **rigidity** dete hain aur **water, minerals, food** ke **transport channels** hain. Shape, margin, apex, surface aur incision leaf-leaf alag hota hai.',
          'Neeche animation me **3D leaf** hai — lamina, midrib, petiole, leaf base, stipules aur axillary bud ko rotate karke dekho. Dhyan rakhna: **bud petiole ke axil me hoti hai.**'
        ],
        key: ['Leaf = lateral, node par, axil me bud', 'Leaf base (stipules / sheath / pulvinus) · petiole · lamina', 'Petiole flexible → fluttering → cooling', 'Veins = rigidity + transport'],
        trick: '**Stipule** = stem ke paas **chhote pankh**; **Pulvinus** = **P**hoola hua leaf base (legume); **Sheath** = **monocot**.',
        alert: 'Axillary bud **petiole ke axil me** hoti hai — **leaflets ke axil me nahi** (compound leaf me bhi). Ye next step ka core point hai.'
      },
      {
        id: 's8', c: '56,189,248', emoji: '🕸️', t: 'Step 8 · Venation aur types of leaves (5.3.1–5.3.2) — simple vs compound',
        fig: 'f8', anim: 'a3',
        body: [
          'Lamina me veins aur veinlets ka jo **arrangement** hota hai use **venation** kehte hain. Do types: **reticulate** (veinlets **jaal/network** banate hain) aur **parallel** (veins ek-doosre ke **parallel** chalti hain). **Dicots** me generally **reticulate**, **zyadatar monocots** me **parallel**.',
          'Ab leaf ke **do bade types**: **simple** aur **compound**. **Simple leaf** = lamina **entire** hai, ya agar incised bhi hai to **incisions midrib ko touch nahi karte.** **Compound leaf** = **incisions midrib tak pahunch kar** lamina ko **kai leaflets** me tod dete hain.',
          'NCERT ka ek chhota par important rule: **bud petiole ke axil me simple aur compound dono me hoti hai, par compound leaf ke leaflets ke axil me nahi.** Isliye compound leaf ka har leaflet “alag leaf/branch” nahi hai — poora compound leaf ek hi leaf hai.',
          'Compound leaves ke **do types** (Fig 5.8): **pinnately compound** me **leaflets ek common axis = rachis** par lagte hain — **rachis = leaf ke midrib ka representation** — example **neem**. **Palmately compound** me **leaflets ek hi common point par**, yani **petiole ke tip par**, lagte hain — example **silk cotton**.',
          '[Extra · examples] Pinnate: **neem, rose, tamarind**; Palmate: **silk cotton, Cannabis**. NCERT me sirf **neem (pinnate)** aur **silk cotton (palmate)**.',
          'Animation me **leaf ka mode badlo** — simple reticulate, simple parallel (monocot sheath ke saath), pinnate aur palmate compound — aur dekho ki **axillary bud kis jagah** milti hai aur kis jagah nahi.'
        ],
        key: ['Reticulate = dicot; Parallel = most monocots', 'Simple: incisions midrib tak nahi', 'Compound: incisions midrib tak → leaflets', 'Pinnate: rachis (neem) · Palmate: ek point (silk cotton)'],
        trick: '**Pinn**ate = **pin/feather** (rachis par leaflets); **Palm**ate = **hatheli** — ek point se ungliyan.',
        alert: 'Compound leaf ke **leaflets ke axil me bud nahi** hoti — “leaflet = branch” samajhna **galat**.'
      },
      {
        id: 's9', c: '245,158,11', emoji: '🔄', t: 'Step 9 · Phyllotaxy (5.3.3) aur modifications of leaves (5.3.4)',
        fig: 'f9', fig2: 'f10', anim: 'a4',
        body: [
          'Ab sawal ye hai ki stem par leaves **kis pattern me** lagte hain. Is **pattern of arrangement of leaves on the stem or branch** ko hi **phyllotaxy** kehte hain (**Re-NEET 2026 ne ye definition seedha poochi**: *“Phyllotaxy is the pattern of arrangement of leaves”*). Iske **3 types** hain — **alternate, opposite aur whorled** (Fig 5.9).',
          '**Alternate:** **har node par ek hi leaf**, aur agle node par doosri taraf — **china rose, mustard, sunflower**. **Opposite:** **har node par do leaves**, ek-doosre ke **saamne** — **Calotropis, guava**. **Whorled:** **node par do se zyada leaves** ek **whorl (gol ghera)** me — **Alstonia**. Neeche 3D animation me node par kitne leaves hain wo gin kar dekho.',
          'NEET 2017 ne ek ulta tarika use kiya: *“Opposite type of phyllotaxy is NOT present in: guava / Calotropis / mint / mango”* — **mango alternate hai**, baaki opposite. Isliye examples ko type ke saath jod ke yaad rakho, sirf “opposite me guava hai” nahi.',
          '**Leaf modifications:** kabhi-kabhi leaf **photosynthesis ke alawa kaam** karne lagta hai. **Tendrils** (climbing) — **pea**; **spines** (defence) — **cacti** (Fig 5.10); **fleshy leaves** (food storage) — **onion, garlic**. Ek aur NCERT example: **Australian acacia** me **leaves chhote aur short-lived** hote hain, aur **petiole expand ho kar green** ho jaata hai aur **food synthesise** karta hai — iss expanded petiole ko **phyllode** kehte hain.',
          '**Insectivorous plants** — **pitcher plant** aur **Venus fly-trap** ke leaves bhi **modified leaves** hain (insects pakadne ke liye). NEET 2016 trap: *“Pitcher of Nepenthes is NOT a stem modification”* — wo **leaf** ka modification hai.',
          'Yaad rakhne ka sabse safe tarika ek table hai: **organ → modification → function → example** — Step 24 ke tables me di hai. Abhi animation me **phyllotaxy 3D** ko rotate karo aur **top view** me dekho ki whorled me leaves **kitne angle par** failte hain.'
        ],
        key: ['Alternate: china rose, mustard, sunflower', 'Opposite: Calotropis, guava', 'Whorled: Alstonia', 'Pea tendril · cactus spines · onion/garlic fleshy · Australian acacia phyllode'],
        trick: '**Opposite** = **C**alotropis + **G**uava (“**C**ar **G**ate ke do pillars saamne-saamne”). **Whorled** = **Alstonia**. **Alternate** = china rose, mustard, sunflower.',
        alert: 'Pea ka **tendril = leaf modification** (stem tendril = gourd). Cactus me **spines = leaves**, par **flat green body = stem**. Mango me phyllotaxy **alternate** (NEET 2017 trap).'
      },
      {
        id: 's10', c: '168,85,247', emoji: '🌿', t: 'Step 10 · Inflorescence (5.4) — flower = modified shoot; racemose vs cymose',
        fig: 'f11', fig2: 'f12', anim: 'a5',
        body: [
          'Pehle ek bahut important sawal: **flower aakhir hai kya?** NCERT ka jawab: **flower ek modified shoot hai** — jahan **shoot apical meristem floral meristem me badal jaata hai.** Is badlav me **internodes elongate nahi hote**, axis **condensed** ho jaata hai, aur apex **leaves ki jagah** alag-alag **floral appendages ko laterally, successive nodes par** banata hai. **NEET 2023** ne isi se assertion-reason banaya (dono true aur R explain karta hai A ko).',
          'Ek chhota par exam-worthy point: **jab shoot tip poora flower me transform ho jaata hai to wo flower hamesha solitary hota hai** — ye NEET blueprint me **“Inflorescence (Solitary Flowers) – Hard (2023)”** ke naam se aaya.',
          '**Inflorescence** = **floral axis par flowers ki arrangement.** Ye arrangement is par depend karti hai ki **axis ka apex flower me develop hua ya grow karta raha** — isi se do bade types: **racemose** aur **cymose.**',
          '**Racemose:** **main axis grow karta rehta hai**; flowers **laterally** bante hain, aur **acropetal succession** me — **purane flowers base par, naye apex ki taraf** (Fig 5.11, Cassia). **NEET 2026 (3 May)** ne yahi pucha: *“In racemose inflorescence — flowers are borne in an acropetal succession.”*',
          '**Cymose:** **main axis flower me terminate** ho jaata hai, isliye **growth limited**; flowers **basipetal order** me bante hain (**naye flowers base ki taraf**, sabse purana flower top/center me) — Fig 5.12. Yaad rakhne ka formula: **racemose = unlimited + acropetal, cymose = limited + basipetal.**',
          '[Extra · PW notes] Families se link: **Fabaceae — racemose**; **Brassicaceae — raceme**; **Asteraceae — capitulum (head)**; **Poaceae — spikes of spikelets**; **Solanaceae — cymose (ya solitary axillary)**; **Malvaceae — cymose/raceme.**',
          'Animation me **time slider** hai: flowers ek-ek karke khulte dikhte hain aur har flower par **opening-order number** likha hai — dekho ki racemose me **oldest = base**, cymose me **oldest = tip/center**.'
        ],
        key: ['Flower = modified shoot (SAM → floral meristem)', 'Racemose: axis grows; acropetal', 'Cymose: axis ends in flower; basipetal', 'Tip → flower: solitary'],
        trick: '**R**acemose = **R**ukta nahi (axis chalta rahta); **C**ymose = **C**ut-off (axis flower pe ruk jaata).',
        alert: 'Racemose me **youngest flower apex par**, cymose me **youngest flower base par**. “Cymose me growth unlimited” — **galat**.'
      },
      {
        id: 's11', c: '244,63,94', emoji: '🌺', t: 'Step 11 · The Flower (5.5) — whorls, bisexual/unisexual, symmetry, merous, bracts',
        fig: 'f14', anim: 'a6',
        body: [
          '**Flower angiosperms ki reproductive unit** hai — **sexual reproduction ke liye bana**. Typical flower me **4 alag whorls** hote hain jo **thalamus (receptacle)** — pedicel ke swollen end — par **successively** lage hote hain: **calyx, corolla, androecium aur gynoecium** (Fig 5.14).',
          'In chaaron me **calyx aur corolla accessory organs** hain, jabki **androecium aur gynoecium reproductive organs**. **Lily** jaise flowers me **calyx aur corolla alag-alag pehchane nahi jaate**, unhe **perianth** kehte hain. Jis flower me **androecium aur gynoecium dono** hon wo **bisexual**; jisme **sirf stamens ya sirf carpels** hon wo **unisexual**.',
          '**Symmetry** (flower ko kaise kaata jaye aur do barabar halves milen). **Actinomorphic (radial)**: **kisi bhi radial plane se** do equal halves — **mustard, datura, chilli**. **Zygomorphic (bilateral)**: **sirf ek particular vertical plane** se do similar halves — **pea, gulmohur, bean, Cassia**. **Asymmetric (irregular)**: **kisi bhi vertical plane se do similar halves nahi** — **canna**. Neeche animation me mirror-line ghuma ke khud test karo.',
          'NEET me ye bahut aaya hai: **NEET 2025** — *zygomorphic = pea*; **NEET 2024** — *actinomorphic = Datura*; **NEET 2022** — *zygomorphic = gulmohar aur Cassia* (mustard, datura, chilli actinomorphic); **NEET 2016** — *radial symmetry = Brassica*. Blueprint me bhi **Symmetry (2022, 2024, 2025)** ka seedha count hai.',
          'Phir **merous**: agar floral appendages **3, 4 ya 5 ke multiple** me hon to flower **trimerous, tetramerous ya pentamerous**. Aur **bracts** (pedicel ke base par **reduced leaf**) wale flowers **bracteate**; bina bract ke **ebracteate**.',
          '[Extra · PW] Whorl-count: **trimerous = monocots (Liliaceae, Poaceae)**; **tetramerous = Brassicaceae**; **pentamerous = Solanaceae, Fabaceae, Malvaceae, Asteraceae**.'
        ],
        key: ['4 whorls: calyx, corolla, androecium, gynoecium', 'Accessory: calyx+corolla; Reproductive: androecium+gynoecium', 'Actino: mustard, datura, chilli · Zygo: pea, gulmohur, bean, Cassia · Asymmetric: canna', 'Perianth: lily'],
        trick: '**Zygo** = **ek hi plane** (bilateral, pea). **Actino** = **any plane** (radial, mustard).',
        alert: 'Floral formula me **⊕ = actinomorphic, % = zygomorphic** (NEET 2025 ke statement me ⊕ = zygomorphic likha tha — **galat**).'
      },
      {
        id: 's12', c: '16,185,129', emoji: '📍', t: 'Step 12 · Position of floral parts on thalamus — hypogynous, perigynous, epigynous',
        fig: 'f13', anim: 'a7',
        body: [
          'Ab thalamus par **calyx, corolla, androecium** ki position **ovary ke respect me** dekhte hain — isi se flowers **3 types** me baante jaate hain (Fig 5.13): **hypogynous, perigynous, epigynous.** Ek hi trick lagao: **ovary kahan hai aur baaki parts kahan.**',
          '**Hypogynous:** **gynoecium sabse upar** (highest position) aur baaki parts **uske niche** lage hote hain. Isliye **ovary superior** kehlata hai. Examples: **mustard, china rose, brinjal.**',
          '**Perigynous:** **gynoecium centre me**, aur baaki parts **thalamus ke rim par, lagbhag same level** par. Ovary **half inferior** hoti hai. Examples: **plum, rose, peach.** (NEET 2020: *“ovary half inferior in plum”*.)',
          '**Epigynous:** thalamus ka **margin upar ki taraf badh kar ovary ko poori tarah enclose** kar leta hai aur **uske saath fuse** ho jaata hai; baaki floral parts **ovary ke upar se** nikalte hain. Isliye ovary **inferior**. Examples: **guava, cucumber aur sunflower ke ray florets.** (NEET 2020: *“ray florets have inferior ovary”*.)',
          '**NEET 2024:** diagram dekh kar position pehchani — dono diagrams **perigynous** the. **NEET 2023 (Manipur) match:** zygomorphic–Cassia, hypogynous–mustard, perigynous–plum, epigynous–cucumber. **AIPMT 2015:** perigynous flowers → **rose**.',
          'Neeche 3D flower me **mode badlo** (Hypogynous / Perigynous / Epigynous) — thalamus ka shape badlega aur ovary ki position (superior / half-inferior / inferior) live dikhegi. **Exploded view** se **4 whorls** alag karke dekho.'
        ],
        key: ['Hypogynous: gynoecium highest → ovary superior (mustard, china rose, brinjal)', 'Perigynous: rim par same level → half inferior (plum, rose, peach)', 'Epigynous: thalamus ovary se fused → inferior (guava, cucumber, ray florets)'],
        trick: '**Hypo** = ovary **H**igh. **Peri** = parts **rim (around)**. **Epi** = parts ovary ke **upar** (e**P**I = “par”).',
        alert: 'Guava **epigynous (inferior)** hai, perigynous nahi; china rose **hypogynous**. Rose **perigynous** (half-inferior).'
      },
      {
        id: 's13', c: '236,72,153', emoji: '🎨', t: 'Step 13 · Calyx, corolla aur aestivation (5.5.1.1–5.5.1.2)',
        fig: 'f15', anim: 'a8',
        body: [
          '**Calyx** flower ka **sabse bahar ka whorl** hai; uske members **sepals** hain. Sepals generally **green aur leaf-jaise** hote hain aur **bud stage me flower ko protect** karte hain. Agar sepals **united** hon to **gamosepalous**, **free** hon to **polysepalous**.',
          '**Corolla** **petals** se banta hai. Petals aksar **brightly coloured** hote hain taaki **insects ko pollination ke liye attract** karein. Calyx ki tarah corolla bhi **gamopetalous (united)** ya **polypetalous (free)** ho sakta hai, aur iska **shape** **tubular, bell-shaped, funnel-shaped ya wheel-shaped** ho sakta hai.',
          'Ab ek aur concept: **aestivation** = **floral bud me sepals ya petals ke arrangement ka mode**, **same whorl ke dusre members ke respect me.** Iske **4 main types** NCERT ne diye: **valvate, twisted, imbricate, vexillary** (Fig 5.15).',
          '**Valvate:** sepals/petals **bas margin par touch**, **overlap nahi** — **Calotropis**. **Twisted:** **ek member ka margin agle ko overlap karta hai** aur aise hi aage (ek spiral direction me) — **china rose, lady’s finger (bhindi), cotton**. **Imbricate:** margins overlap karte hain par **kisi particular direction me nahi** — **Cassia, gulmohur**.',
          '**Vexillary (papilionaceous):** **pea aur bean** ke flowers me **5 petals**: sabse bada **standard (vexillum)** do **lateral petals = wings** ko overlap karta hai, aur wings do sabse chhote **anterior petals = keel** ko overlap karte hain. **NEET 2023:** *“posterior, lateral aur anterior petals = Standard, Wings aur Keel.”*',
          '**NEET 2022 Ph-2 aur NEET 2023** ne aestivation ka match diya: imbricate–Cassia, valvate–Calotropis, vexillary–bean, twisted–cotton. Neeche animation me **top view** me 5 petals dikhte hain — mode badal kar overlap ka pattern dekho. [Extra · PW notes] Solanaceae: calyx **valvate**, corolla **valvate**; Malvaceae: corolla **twisted**.'
        ],
        key: ['Valvate: Calotropis', 'Twisted: china rose, bhindi, cotton', 'Imbricate: Cassia, gulmohur', 'Vexillary: pea, bean (standard–wings–keel)'],
        trick: '**V**alvate = **V**ery close (bas touch). **T**wisted = **T**ez ghumav. **I**mbricate = **I**dhar-udhar overlap. **V**exillary = pea.',
        alert: 'Twisted me **fixed spiral direction**, imbricate me **koi direction nahi** — dono me overlap hota hai, valvate me nahi.'
      },
      {
        id: 's14', c: '34,197,94', emoji: '🌾', t: 'Step 14 · Androecium (5.5.1.3) — stamen, staminode, adelphy, epipetalous',
        fig: 'f14', anim: 'a9',
        body: [
          '**Androecium = stamens ka whorl.** Har **stamen male reproductive organ** hai jisme **filament (stalk)** aur **anther** hote hain. **Anther usually bilobed** hota hai aur **har lobe me do chambers = pollen sacs** (isliye **dithecous**) — **pollen grains pollen sacs me bante hain.** Jo **stamen sterile** ho (pollen nahi banata) use **staminode** kehte hain.',
          'Stamens **free** ho sakte hain (**polyandrous**) ya **kuch hisse tak united**. Pehle stamens ka **petals ya perianth se attach** hona dekho: jab stamens **petals se attached** hon to **epipetalous** (**brinjal**); jab **perianth (tepals) se attached** hon to **epiphyllous** (**lily**).',
          'Ab stamens ke **filaments ka aapas me union (adelphy)**: **ek bundle me** = **monoadelphous** (**china rose**); **do bundles me** = **diadelphous** (**pea** — 9+1); **do se zyada bundles me** = **polyadelphous** (**citrus**). Dhyan rahe — adelphy me **filaments judte hain, anthers free** rehte hain.',
          'Ek aur variation: **same flower me filaments ki length alag** ho sakti hai — **Salvia aur mustard** (mustard me **tetradynamous: 4 lambe + 2 chhote**, formula A2+4).',
          'NEET me ye topic repeat hota hai: **NEET 2024** — *monoadelphous–china rose, diadelphous–pea, polyadelphous–citrus, epiphyllous–lily*; **NEET 2021** — *diadelphous stamens = pea*; **NEET 2016 Ph-2** — *polyadelphous androecium se related*; **NEET 2023** — *Fabaceae ka specific = diadelphous + dithecous* (Solanaceae me epipetalous, Liliaceae me epiphyllous).',
          'Animation me **stamen builder** hai: mode chuno (polyandrous / mono / di / polyadelphous / epipetalous / epiphyllous) aur dekho kaun sa part kisse juda hai.'
        ],
        key: ['Stamen = filament + anther (dithecous)', 'Staminode = sterile stamen', 'Mono: china rose · Di: pea (9)+1 · Poly: citrus', 'Epipetalous: brinjal · Epiphyllous: lily'],
        trick: '**Epi-petal** = petal par chipka; **Epi-phyll** = perianth (tepal) par. **Mono/Di/Poly + adelphous** = bundles ki ginti.',
        alert: 'Adelphy **androecium** ka term hai; apocarpous/syncarpous **gynoecium** ke terms hain — dono ko mix mat karna (NEET 2016 Ph-2).'
      },
      {
        id: 's15', c: '244,63,94', emoji: '🌸', t: 'Step 15 · Gynoecium (5.5.1.4) — carpel, ovary, apocarpous aur syncarpous',
        fig: 'f14', anim: 'a10',
        body: [
          '**Gynoecium = flower ka female reproductive part**, jo **ek ya zyada carpels** se banta hai. Har **carpel ke 3 parts**: **stigma, style aur ovary.** **Ovary** = **enlarged basal part**; uske upar **elongated tube = style**; style ko **stigma** se jodta hai; **stigma** generally style ke **tip** par hota hai aur **pollen grains ka receptive surface** hai.',
          'Har ovary me **ek ya zyada ovules** hote hain jo ek **flattened, cushion-like placenta** par attached hote hain. Jab **gynoecium me ek se zyada carpels** hon to do possibility: carpels **free** hon to **apocarpous** (**lotus, rose**) aur **fused** hon to **syncarpous** (**mustard, tomato**).',
          'Fertilisation ke baad kya hota hai ye NCERT ne ek line me bata diya: **ovules → seeds** aur **ovary → fruit.** (Isliye aage “fruit = mature ripened ovary”.)',
          'NEET patterns: **NEET 2016** — *tricarpellary syncarpous gynoecium = Liliaceae*; **NEET 2024 Re-exam** — *monocarpellary, unilocular ovary with many ovules = Sesbania aur Indigofera* (Fabaceae); **NEET 2016 Ph-2** — *“pistils fused together” = syncarpous.*',
          '[Extra · PW] Family-wise gynoecium: **Fabaceae G₁ (monocarpellary)**, **Solanaceae/Brassicaceae G(2)**, **Liliaceae G(3)**, **Malvaceae G(5–∞)**, **Asteraceae Ḡ(2) (inferior)**, **Poaceae G(1–3)**.',
          'Neeche **placentation animation** me ovary ka cross-section hai — carpels ki ginti aur ovules ki position dono ek saath dikhte hain; agla step isi ka **placentation** hai.'
        ],
        key: ['Carpel = stigma + style + ovary', 'Apocarpous: lotus, rose · Syncarpous: mustard, tomato', 'Ovule → seed; ovary → fruit', 'Tricarpellary syncarpous = Liliaceae'],
        trick: '**A**pocarpous = **A**lag carpels (free); **S**yncarpous = **S**ath (fused) — “**syn** = saath”.',
        alert: 'Fused carpels = **syncarpous**; fused stamens (filaments) = **adelphous**. Dono alag whorls ke terms hain.'
      },
      {
        id: 's16', c: '245,158,11', emoji: '🧭', t: 'Step 16 · Placentation — marginal, axile, parietal, free central, basal',
        fig: 'f16', anim: 'a10',
        body: [
          '**Placentation = ovary ke andar ovules ki arrangement.** Ye chapter ka **sabse zyada repeat hone wala topic** hai: PW blueprint me **Placentation ke 3 questions** (2023, 2026, Re-NEET 2026), aur **NEET 2024 (2 papers), 2019, 2016** me bhi. Isliye har type ko **ovary ke cross-section ki picture + example** ke saath pakdo.',
          '**Marginal:** placenta **ventral suture par ek ridge** banata hai aur ovules is ridge par **do rows** me hote hain — **pea** (Fabaceae). **Axile:** placenta **axial** (centre me) hota hai aur ovules usse attached hote hain — ovary **multilocular** hoti hai: **china rose, tomato, lemon** (aur petunia).',
          '**Parietal:** ovules **ovary ki inner wall ya peripheral part** par develop hote hain; ovary **one-chambered** hoti hai par **false septum** ban jaane se **two-chambered** ho jaati hai — **mustard, Argemone.** **Free central:** ovules **central axis** par hote hain aur **septa absent** hote hain — **Dianthus, primrose.**',
          '**Basal:** placenta **ovary ke base** par develop hota hai aur **ek single ovule** attached hota hai — **sunflower, marigold** (Asteraceae).',
          'Quick decision trick: **(1)** ek hi ovule + base → **basal**; **(2)** kai chambers (septa) + centre me axis → **axile**; **(3)** ek chamber + ovules **diwaar par** → **parietal**; **(4)** ek chamber + **beech me akeli column** → **free central**; **(5)** ek carpel + ridge/two rows → **marginal.**',
          'NEET traps: **NEET 2023** — *axile = China rose, Petunia, Lemon* (Dianthus = free central, pea = marginal, mustard = parietal); **NEET 2026 (3 May)** — *Marginal–Pea, Axile–Lemon, Parietal–Mustard, Basal–Marigold*; **Re-NEET 2026** — *Marginal–Pea, Axile–Tomato, Parietal–Argemone, Free central–Primrose*.',
          'Animation me **random ovary cross-section** aayega — type pehchano, aur “Learn” mode me har type ko highlight karke example dekho.'
        ],
        key: ['Marginal: pea', 'Axile: china rose, tomato, lemon', 'Parietal: mustard, Argemone', 'Free central: Dianthus, primrose', 'Basal: sunflower, marigold'],
        trick: '**M-A-P-F-B** → pea · lemon · mustard · primrose · marigold (har type ka ek anchor example).',
        alert: 'Mustard ovary **parietal** par **false septum** se 2-chambered; **Dianthus = free central** (axile nahi); **pea = marginal** (axile nahi).'
      },
      {
        id: 's17', c: '16,185,129', emoji: '🥭', t: 'Step 17 · The Fruit (5.6) — pericarp, parthenocarpy aur drupe',
        fig: 'f17', anim: 'a11',
        body: [
          'Fertilisation ke baad ovary ka kya hota hai? NCERT ka jawab: **fruit = mature ya ripened ovary, jo fertilisation ke baad develop hota hai.** Fruit angiosperms ki **characteristic feature** hai. Agar **fruit bina fertilisation ke bane** to use **parthenocarpic fruit** kehte hain.',
          'Fruit generally **pericarp (fruit wall) + seeds** se bana hota hai. **Pericarp dry ya fleshy** ho sakta hai. Jab **pericarp thick aur fleshy** hota hai to **3 layers** me differentiate hota hai: **epicarp (outer), mesocarp (middle) aur endocarp (inner).**',
          'NCERT ek hi fruit type vistaar se padhata hai: **drupe**. **Mango aur coconut dono drupe** hain — dono **monocarpellary superior ovary** se develop hote hain aur **one-seeded** hote hain (Fig 5.17).',
          '**Mango me:** pericarp **well differentiated** — **outer thin epicarp**, **middle fleshy edible mesocarp**, **inner stony hard endocarp.** **Coconut me** (jo bhi drupe hai) **mesocarp fibrous** hota hai.',
          'NEET: **NEET 2017** — *coconut fruit = drupe* aur *coconut ka edible part (morphologically) = endosperm*; **NEET 2024 match** — *mango = drupe.* Blueprint me **“Fruit (Types of fruits) – Hard (2024)”** hai — isliye **drupe ke layer-wise edible parts** bhi dhyan se.',
          '[Extra · PW notes] Families ke fruit: **Brassicaceae = siliqua/silicula**, **Fabaceae = legume**, **Solanaceae = berry/capsule**, **Malvaceae = loculicidal capsule**, **Asteraceae = cypsela**, **Poaceae = caryopsis**, **Liliaceae = capsule (rarely berry)**.',
          'Animation me **mango aur coconut ka cross-section** hai — layer par tap karke naam, function aur “edible?” dekho.'
        ],
        key: ['Fruit = mature ovary (fertilisation ke baad)', 'Parthenocarpic = bina fertilisation', 'Pericarp: epicarp–mesocarp–endocarp', 'Drupe: mango, coconut (monocarpellary superior, 1-seeded)'],
        trick: '**D**rupe = **D**o examples (mango, coconut); mango = **stony endocarp**, coconut = **fibrous mesocarp.**',
        alert: 'Coconut ka **edible part endosperm** hai (mesocarp nahi); mango ka **edible = mesocarp.** Fruit “mature ovary” hai, seed nahi.'
      },
      {
        id: 's18', c: '56,189,248', emoji: '🫘', t: 'Step 18 · The Seed (5.7) — dicotyledonous seed ka structure',
        fig: 'f18', anim: 'a12',
        body: [
          'Fertilisation ke baad **ovules seeds ban jaate hain.** **Seed = seed coat + embryo.** **Embryo = radicle + embryonal axis + ek (wheat, maize) ya do (gram, pea) cotyledons.** Yaani cotyledon ki ginti hi monocot/dicot ka seed-level farak hai.',
          '**Dicot seed (bean/gram)** ke parts (Fig 5.18): sabse bahar **seed coat** — jiski **2 layers**: **outer testa** aur **inner tegmen.** Seed coat par ek **scar = hilum**, jis ke through developing seed **fruit se attached** tha. **Hilum ke thoda upar ek chhota pore = micropyle.**',
          'Seed coat ke andar **embryo**: **embryonal axis aur do cotyledons.** **Cotyledons often fleshy aur reserve food se bhare** hote hain. **Axis ke dono ends par radicle (jo root banega) aur plumule (jo shoot banega)** hote hain.',
          'Ab **endosperm** ka sawal: **castor** jaise seeds me **double fertilisation se bana endosperm** food-storing tissue hai — ye **endospermic seeds** hain. **Bean, gram aur pea** me **mature seed me endosperm nahi** hota — ye **non-endospermous seeds** hain (food cotyledons me store).',
          '**NEET 2025 (match)** me **non-albuminous seeds = groundnut/bean/pea**, **perisperm = persistent nucellus** (black pepper, beet) aaya — yani endospermic/non-endospermic ka concept direct tested hai. [Extra] **Hilum = jahan funicle attached tha** (AIPMT 2015).',
          'Animation me **dicot aur monocot seed ek hi canvas me** hai — buttons se part select karo, drawing me wo highlight hoga aur uska function likha aayega.'
        ],
        key: ['Seed = seed coat + embryo', 'Testa (outer) + tegmen (inner)', 'Hilum (scar) · micropyle (pore)', 'Endospermic: castor · Non-endospermous: bean, gram, pea'],
        trick: '**Testa = Tough outer**, **Tegmen = inner thin**. Hilum = **fruit se jodne wala scar**; micropyle = **pani aur pollen-tube ka chhota pore**.',
        alert: 'Dicot seed me **scutellum nahi** hota. “Non-endospermous” = **mature seed me endosperm nahi** (developing me tha).'
      },
      {
        id: 's19', c: '34,197,94', emoji: '🌽', t: 'Step 19 · Monocot seed (5.7.2) — maize grain, scutellum aur aleurone',
        fig: 'f19', anim: 'a12',
        body: [
          '**Monocot seeds generally endospermic** hote hain, **par orchids ke seeds non-endospermic**. Is exception ko NCERT ne seedha likha hai, isliye ek **statement me “all monocot seeds endospermic” likha ho to galat** hai.',
          '**Maize jaise cereals me:** **seed coat membranous** hota hai aur **fruit wall se generally fused** — isliye maize/wheat ka “seed” asal me **grain (caryopsis)** hai (seed + fruit wall). **Endosperm bulky** hai aur food store karta hai.',
          '**Endosperm ka outer covering** embryo ko endosperm se **ek proteinous layer = aleurone layer** se alag karta hai. **NEET 2025** ne ye line seedha di: *“protein-rich layer jo embryo ko endosperm se alag karti hai = aleurone layer.”* [Extra] Germination me aleurone layer **amylase aur protease** secrete karti hai.',
          '**Embryo small** hota hai aur endosperm ke **ek end ke groove** me sthit. Isme **ek large, shield-shaped cotyledon = scutellum** aur ek **short axis** (plumule + radicle) hota hai. **NEET 2016:** *“Cotyledon of maize grain is called scutellum.”*',
          'Plumule aur radicle **sheaths** se ghire hote hain: **plumule ka sheath = coleoptile**, **radicle ka sheath = coleorhiza.** NEET 2024 ke diagram question me **radicle** (root banane wala part) pehchanna tha.',
          '[Extra] **Epiblast** = grass embryo ka rudimentary (vestigial) second cotyledon (NEET 2025 match). Wheat/maize **endospermic** hote hain (AIPMT 2014: “grasses ka seed non-endospermic” = galat). Animation me monocot seed ko select karke **scutellum, aleurone, coleoptile, coleorhiza** ko ek-ek karke highlight karo.'
        ],
        key: ['Maize: seed coat + fruit wall fused', 'Aleurone = proteinous layer (embryo | endosperm)', 'Scutellum = single shield-shaped cotyledon', 'Coleoptile → plumule; Coleorhiza → radicle'],
        trick: '**Coleo-ptile** = **p**lumule ka cover; **Coleo-rhiza** = **r**adicle (**rh** = root) ka cover.',
        alert: 'Maize/wheat ka **“seed” grain (caryopsis)** hai; orchids = monocot par **non-endospermic**.'
      },
      {
        id: 's20', c: '168,85,247', emoji: '📝', t: 'Step 20 · Semi-technical description (5.8) — floral formula aur floral diagram',
        fig: 'f20', anim: 'a13',
        body: [
          'Kisi bhi paudhe ko **ek saath, standard tareeke se** likhne ka naam **semi-technical description** hai. NCERT ke hisaab se description **brief, simple aur scientific language** me, aur **proper sequence** me honi chahiye: **habit → vegetative characters (root, stem, leaves) → floral characters (inflorescence, flower parts) → floral diagram aur floral formula.**',
          '**Floral formula** symbols ka ek **shorthand** hai: **Br = bracteate, K = calyx, C = corolla, P = perianth, A = androecium, G = gynoecium.** **G̲ (G ke niche line) = superior ovary**, **Ḡ (G ke upar line) = inferior ovary.** **♂ male, ♀ female, ⚥ bisexual.** **⊕ = actinomorphic, % = zygomorphic flower.**',
          '**Fusion** (ek hi whorl ke parts ka judna) **bracket ( ) me figure rakh kar** dikhaya jaata hai, jabki **adhesion** (ek whorl ke parts ka doosre whorl se judna, jaise stamens ka petals se) **parts ke upar ek line (arc)** se dikhaya jaata hai. Example: Solanaceae me **C aur A ke upar arc** = **epipetalous stamens.**',
          '**Floral diagram** flower ke **parts ki number, arrangement aur ek-doosre se relation** dikhata hai. **Mother axis ki position top par ek dot** se dikhayi jaati hai. **Calyx outermost, gynoecium centre** — whorls successive circles me. NCERT Fig 5.20: **mustard (Brassicaceae)** = **⊕ ⚥ K₂₊₂ C₄ A₂₊₄ G̲₍₂₎.**',
          'NEET me **formula decoding** seedha aata hai: **NEET 2025** — *“⊕ = zygomorphic aur G̲ = inferior” galat; “⊕ = actinomorphic aur G̲ = superior” sahi*; **NEET 2021** — floral formulas ko families se match; **NEET 2009** — *⊕ ⚥ K(5) C(5) A5 G̲(2) = tobacco (Solanaceae)*; **NEET 2026 (3 May)** — Solanaceae ka correct formula (image).',
          'Animation me **floral formula lab** hai: family chuno — formula, **floral diagram** aur har symbol ka meaning live dikhega; “Decode” mode me formula ko dekh kar family pehchano.'
        ],
        key: ['Order: habit → vegetative → floral → diagram → formula', 'Bracket = fusion; line above = adhesion', '⊕ actino · % zygo · G̲ superior · Ḡ inferior', 'Mustard: ⊕ ⚥ K2+2 C4 A2+4 G̲(2)'],
        trick: '**G ke niche line = ovary niche (superior)**; **G ke upar line = ovary upar (inferior)** — “under = superior”.',
        alert: 'NEET 2025: statement I (⊕ zygomorphic aur G̲ inferior) — **dono galat**. Formula me **K(5) ka bracket = united sepals**, K5 = free.'
      },
      {
        id: 's21', c: '244,63,94', emoji: '🫛', t: 'Step 21 · Fabaceae (5.9.1) — pea family',
        fig: 'f21', anim: 'a13',
        body: [
          'Pehla family: **Fabaceae**, jise pehle **Papilionoideae** kehte the (**Leguminosae** ki ek subfamily); **poori duniya me** milta hai. NCERT ka representative: **Pisum sativum (pea).**',
          '**Vegetative characters:** **trees, shrubs, herbs**; **root me root nodules** (nitrogen fixation); stem **erect ya climber**; leaves **alternate, pinnately compound ya simple, leaf base pulvinate, stipulate, reticulate venation.**',
          '**Floral characters:** **inflorescence racemose**; flower **bisexual, zygomorphic.** **Calyx:** **5 sepals, gamosepalous, valvate/imbricate.** **Corolla:** **5 petals, polypetalous, papilionaceous** — **posterior standard, do lateral wings, do anterior keel** (keel stamens aur pistil ko enclose karta hai) → **vexillary aestivation.**',
          '**Androecium:** **10, diadelphous (9+1), anthers dithecous.** **Gynoecium:** **ovary superior, monocarpellary, unilocular, many ovules, style single.** (Placentation: **marginal**.) **Fruit: legume**; **seeds: one to many, non-endospermic.**',
          '**Floral formula:** **% ⚥ K(5) C1+2+(2) A(9)+1 G̲₁.** Ise todke padho: **%** (zygomorphic), **⚥** bisexual, **K(5)** united calyx, **C1+2+(2)** = 1 standard + 2 wings + 2 (united) keel, **A(9)+1** = 9 united + 1 free, **G̲₁** = single superior carpel.',
          '**Economic importance:** **pulses** (gram, arhar, sem, moong, soyabean), **edible oil** (soyabean, groundnut), **dye** (Indigofera), **fibre** (sunhemp), **fodder** (Sesbania, Trifolium), **ornamentals** (lupin, sweet pea), **medicine** (muliathi).',
          'NEET: **NEET 2022** — *vexillary + diadelphous = Pisum sativum*; **NEET 2023** — *Fabaceae ke stamens specific: diadelphous + dithecous.* PW notes me **K5** likha hai par **NCERT me K(5)** (gamosepalous) — NEET NCERT wala maanta hai.'
        ],
        key: ['% ⚥ K(5) C1+2+(2) A(9)+1 G̲₁', 'Zygomorphic · papilionaceous · vexillary', 'Diadelphous (9+1) · monocarpellary · marginal', 'Legume; non-endospermic; root nodules'],
        trick: '**F**abaceae = **F**lag (standard) + wings + keel: **1+2+(2)**; stamens **(9)+1**; **1** carpel.',
        alert: 'Fabaceae me **sepals united K(5)**, par petals **polypetalous** (keel ke do petals thoda united: **(2)**). Placentation **marginal**, axile nahi.'
      },
      {
        id: 's22', c: '245,158,11', emoji: '🍅', t: 'Step 22 · Solanaceae (5.9.2) — potato family (NEET ka favourite)',
        fig: 'f22', anim: 'a13',
        body: [
          '**Solanaceae** ek **large family** hai, commonly **“potato family”.** **Tropics, subtropics aur temperate zones** me bhi milta hai. NCERT example: **Solanum nigrum (makoi).** Blueprint me ye **sabse zyada (3 questions)** wala family hai — 2023, 2026 aur Re-NEET 2026 — isliye ise sabse dhyan se.',
          '**Vegetative:** zyadatar **herbs, shrubs**, kabhi chhote trees; **stem herbaceous, aerial, erect, cylindrical, branched, solid ya hollow, hairy ya glabrous**; **potato (Solanum tuberosum) me underground stem**; **leaves alternate, simple (rarely pinnately compound), exstipulate, reticulate.**',
          '**Floral characters:** **inflorescence solitary, axillary ya cymose (Solanum)**; flower **bisexual, actinomorphic.** **Calyx:** 5 sepals, **united, persistent, valvate.** **Corolla:** 5 petals, **united, valvate.** **Androecium:** **5 stamens, epipetalous.**',
          '**Gynoecium:** **bicarpellary, obliquely placed, syncarpous; ovary superior, bilocular; placenta swollen with many ovules; axile placentation.** **Fruit: berry ya capsule.** **Seeds: many, endospermous.**',
          '**Floral formula:** **⊕ ⚥ K(5) C(5) A5 G̲(2)** — **C aur A ke upar arc** (epipetalous = adhesion) aur **G̲** (superior). **Economic importance:** food (**tomato, brinjal, potato**), spice (**chilli**), medicine (**belladonna, ashwagandha**), fumigatory (**tobacco**), ornamental (**petunia**).',
          '**Re-NEET 2026:** *“Solanaceae ke characteristic features: (a) bisexual+actinomorphic, (b) 5 united sepals, (c) 5 epipetalous stamens ✔; (d) ovary inferior ✘”* → (a),(b),(c). **NEET 2022 Ph-2:** floral diagram → Solanaceae. **NEET 2026 (3 May):** correct floral formula (image) ⊕ ⚥ K(5) C(5) A5 G̲(2).',
          'Animation me Solanaceae chuno — **floral diagram** me 5 united sepals, 5 united petals, 5 epipetalous stamens aur 2 carpels dekho.'
        ],
        key: ['⊕ ⚥ K(5) C(5) A5 G̲(2)', 'Epipetalous · axile · superior ovary', 'Berry/capsule; endospermous', 'Potato = underground stem'],
        trick: '**S**olanaceae = **5-5-5-2**: K(5) C(5) A5 G(2); **S**uperior ovary (**G̲**).',
        alert: 'Ovary **superior** (option “inferior” = trap). Calyx **persistent**; inflorescence **cymose/solitary axillary**.'
      },
      {
        id: 's23', c: '16,185,129', emoji: '🌷', t: 'Step 23 · Liliaceae (5.9.3) aur [Extra] Brassicaceae, Malvaceae, Asteraceae, Poaceae',
        fig: 'f23', anim: 'a13',
        body: [
          '**Liliaceae — “Lily family”**, **monocots** ka characteristic representative; poori duniya me. NCERT example: **Allium cepa (onion).** **Vegetative:** **perennial herbs**, **underground bulbs/corms/rhizomes**; leaves **mostly basal, alternate, linear, exstipulate, parallel venation.**',
          '**Floral:** inflorescence **solitary/cymose, often umbellate clusters**; flower **bisexual, actinomorphic.** **Perianth: 6 tepals (3+3)**, often united into tube, **valvate.** **Androecium:** **6 stamens (3+3), epitepalous (epiphyllous).** **Gynoecium:** **tricarpellary, syncarpous; ovary superior, trilocular with many ovules; axile placentation.**',
          '**Fruit:** capsule (rarely berry); **seed endospermous.** **Floral formula: Br ⊕ ⚥ P(3+3) A3+3 G̲(3)** (P aur A ke upar arc). **Economic importance:** ornamentals (**tulip, Gloriosa**), medicine (**Aloe**), vegetables (**Asparagus**), **colchicine (Colchicum autumnale)**. **NEET 2016:** *tricarpellary syncarpous = Liliaceae.*',
          '[Extra · PW notes — NCERT me nahi, par NEET me aaye] **Brassicaceae (Cruciferae, mustard):** **tetramerous**, **⊕ ⚥ K2+2 C4 A2+4 G̲(2)**, **tetradynamous** stamens, **parietal** placentation (false septum), **siliqua/silicula**, **ebracteate**, **raceme**, non-endospermic; NEET 2021 me formula-matching, NEET 2017 me *tetradynamous = Brassicaceae.*',
          '[Extra] **Malvaceae (china rose, cotton, bhindi):** **epicalyx (3–7)**, **K(5) valvate, C5 twisted, A(∞) monoadelphous + epipetalous, G̲(5–∞) axile**, **loculicidal capsule**, mucilage cells. **Asteraceae (sunflower):** **capitulum**, **ray florets** (♀, zygomorphic, K_p C(5) A₀ Ḡ(2)) + **disc florets** (⚥, actinomorphic, K_p C(5) A(5) Ḡ(2)); **pappus = hairy modified calyx**; **inferior ovary; basal placentation; cypsela.**',
          '[Extra] **Poaceae (grass, wheat, maize):** **monocot**, **fibrous root + stilt/adventitious roots**, **parallel venation**, **sheathing leaf base**, **spikelets**; flower **Br ⚥ P₂ A₃ G̲₍₁₋₃₎** (PW); **perianth = lodicules (P2)**, **bract = palea (inferior + superior)**, **glumes**; **fruit caryopsis.** Dhyan: PW comparison slide me Asteraceae corolla “K(5)” **typo** hai — **corolla = C(5)**.',
          'Animation me Liliaceae ka floral diagram (3-3-3, trimerous) dekho aur Fabaceae/Solanaceae se compare karo.'
        ],
        key: ['Br ⊕ ⚥ P(3+3) A3+3 G̲(3)', 'Tricarpellary syncarpous · axile · bulbs/corms/rhizomes', 'Aloe, Asparagus, tulip, Gloriosa; colchicine = Colchicum', 'PW extras: Brassicaceae · Malvaceae · Asteraceae · Poaceae'],
        trick: '**Lili = 3-3-3**: tepals 3+3, stamens 3+3, carpels 3. Bract **Br** sirf Liliaceae ke NCERT formula me.',
        alert: 'Liliaceae me **calyx-corolla nahi, perianth (tepals)**; stamens **epiphyllous** (tepals se attached).'
      },
      {
        id: 's24', c: '56,189,248', emoji: '🧮', t: 'Step 24 · Family identification toolkit — “feature → family” aur NEET approach',
        anim: 'a13',
        body: [
          'Ab chapter ka revision **ek reverse-engineering** se karte hain: **feature dikha → family batao.** Sabse pehle **root aur venation**: **tap root + reticulate** = saare dicots (Fabaceae, Solanaceae, Brassicaceae, Malvaceae, Asteraceae); **fibrous root + parallel venation** = **monocots (Poaceae, Liliaceae).**',
          '**Inflorescence:** **racemose = Fabaceae**, **cymose = Solanaceae (Malvaceae)**, **raceme = Brassicaceae**, **capitulum = Asteraceae**, **spikelets = Poaceae.** **Symmetry:** **zygomorphic = Fabaceae** (aur Asteraceae ke ray florets, Poaceae); baaki **actinomorphic.** **Whorl multiples:** **3 = Liliaceae/Poaceae**, **4 = Brassicaceae**, **5 = Fabaceae, Solanaceae, Malvaceae, Asteraceae.**',
          '**Androecium:** epipetalous = Solanaceae; epiphyllous = Liliaceae; monoadelphous = Malvaceae; diadelphous = Fabaceae; tetradynamous (2+4) = Brassicaceae. **Gynoecium/placentation:** marginal = Fabaceae; axile = Solanaceae, Malvaceae, Liliaceae; parietal = Brassicaceae; basal = Asteraceae. **Ovary:** **inferior = Asteraceae**, baaki superior.',
          '**Fruit aur seed:** siliqua = Brassicaceae; legume = Fabaceae; berry/capsule = Solanaceae; loculicidal capsule = Malvaceae; cypsela = Asteraceae; caryopsis = Poaceae. **Non-endospermic = Brassicaceae, Fabaceae**; **endospermic = Solanaceae, Liliaceae, Asteraceae, Poaceae** (Malvaceae +/−).',
          '**NEET method:** (1) **keywords** (epipetalous, axile, vexillary, diadelphous) se **family** pakdo; (2) formula me **brackets** (fusion) aur **arc** (adhesion) check karo; (3) **G underline / overline** = superior/inferior; (4) **⊕ ya %** symmetry. Statement-wale sawal me **ek hi galat word** (jaise “inferior”) aksar trap hota hai — NCERT line se mila ke dekho.',
          'Animation me **“Decode” mode** ko 10 baar chalao — random formula aayega aur tumhe family batani hai. Agar 8/10 sahi aaye to chapter ka Botany-part tayyar hai.'
        ],
        key: ['Keyword → family', 'Bracket = fusion; arc = adhesion', 'Superior = G underline', 'Non-endospermic: Brassicaceae, Fabaceae'],
        trick: '**“FSL + BMAP”**: **F**abaceae-**S**olanaceae-**L**iliaceae (NCERT) + **B**rassicaceae-**M**alvaceae-**A**steraceae-**P**oaceae (PW extras).',
        alert: 'PW slide me Brassicaceae “bract absent”, baaki 5 me present — NCERT me bracts ka explicit comparison **nahi**; **Br** sirf Liliaceae formula me.'
      }
    ],
    figs: [
      { id: 'f1', src: 'ncert/b11c5-fig5-1.jpg', t: 'Fig 5.1 · Parts of a flowering plant', cap: 'Shoot system: flower, fruit, stem, leaf, bud, node, internode. Root system: primary root + secondary roots.', c: '250,204,21' },
      { id: 'f2', src: 'ncert/b11c5-fig5-2.jpg', t: 'Fig 5.2 · Types of roots', cap: '(a) Tap (mustard) · (b) Fibrous (wheat) · (c) Adventitious (Monstera/banyan).', c: '34,197,94' },
      { id: 'f3', src: 'ncert/b11c5-fig5-3.jpg', t: 'Fig 5.3 · Regions of the root-tip', cap: 'Tip se upar: root cap → region of meristematic activity → region of elongation → region of maturation (root hairs).', c: '56,189,248' },
      { id: 'f4', src: 'ncert/b11c5-fig5-4.jpg', t: 'Fig 5.4 · Modification of root for support', cap: 'Banyan tree — hanging prop roots tree ko support dete hain.', c: '244,63,94' },
      { id: 'f5', src: 'ncert/b11c5-fig5-5.jpg', t: 'Fig 5.5 · Root modification: storage + respiration', cap: '(a) Storage: turnip, carrot, sweet potato, asparagus · (b) Respiration: pneumatophores of Rhizophora.', c: '244,63,94' },
      { id: 'f6', src: 'ncert/b11c5-fig5-6.jpg', t: 'Fig 5.6 · Modifications of stem', cap: '(a) Storage: ginger, zaminkand, potato · (b) Support: tendril · (c) Protection: Bougainvillea thorn · (d) Spread: Oxalis (roots from nodes).', c: '236,72,153' },
      { id: 'f7', src: 'ncert/b11c5-fig5-7.jpg', t: 'Fig 5.7 · Structure of a leaf', cap: '(a) Lamina, stipule, petiole, leaf base, axillary bud · (b) Reticulate venation · (c) Parallel venation.', c: '34,197,94' },
      { id: 'f8', src: 'ncert/b11c5-fig5-8.jpg', t: 'Fig 5.8 · Compound leaves', cap: '(a) Pinnately compound (neem, rachis) · (b) Palmately compound (silk cotton).', c: '56,189,248' },
      { id: 'f9', src: 'ncert/b11c5-fig5-9.jpg', t: 'Fig 5.9 · Types of phyllotaxy', cap: '(a) Alternate — china rose · (b) Opposite — guava · (c) Whorled — Alstonia.', c: '245,158,11' },
      { id: 'f10', src: 'ncert/b11c5-fig5-10.jpg', t: 'Fig 5.10 · Modifications of leaf', cap: '(a) Pea tendril (support) · (b) Cactus spines (protection) · (c) Onion fleshy leaves (storage).', c: '245,158,11' },
      { id: 'f11', src: 'ncert/b11c5-fig5-11.jpg', t: 'Fig 5.11 · Racemose inflorescence', cap: 'Main axis grows continuously; flowers acropetal (purane base par, naye apex par).', c: '168,85,247' },
      { id: 'f12', src: 'ncert/b11c5-fig5-12.jpg', t: 'Fig 5.12 · Cymose inflorescence', cap: 'Main axis flower me terminate; limited growth; basipetal order.', c: '168,85,247' },
      { id: 'f13', src: 'ncert/b11c5-fig5-13.jpg', t: 'Fig 5.13 · Position of floral parts on thalamus', cap: '(a) Hypogynous (b, c) Perigynous (d) Epigynous.', c: '16,185,129' },
      { id: 'f14', src: 'ncert/b11c5-fig5-14.jpg', t: 'Fig 5.14 · Parts of a flower', cap: 'Pedicel, calyx (sepals), corolla (petals), androecium (stamens), gynoecium (carpel).', c: '244,63,94' },
      { id: 'f15', src: 'ncert/b11c5-fig5-15.jpg', t: 'Fig 5.15 · Types of aestivation in corolla', cap: '(a) Valvate (b) Twisted (c) Imbricate (d) Vexillary.', c: '236,72,153' },
      { id: 'f16', src: 'ncert/b11c5-fig5-16.jpg', t: 'Fig 5.16 · Types of placentation', cap: '(a) Marginal (b) Axile (c) Parietal (d) Free central (e) Basal.', c: '245,158,11' },
      { id: 'f17', src: 'ncert/b11c5-fig5-17.jpg', t: 'Fig 5.17 · Parts of a fruit', cap: '(a) Mango · (b) Coconut — epicarp, mesocarp, endocarp, seed. Dono drupe.', c: '16,185,129' },
      { id: 'f18', src: 'ncert/b11c5-fig5-18.jpg', t: 'Fig 5.18 · Structure of dicotyledonous seed', cap: 'Seed coat, hilum, micropyle, cotyledons, plumule, radicle.', c: '56,189,248' },
      { id: 'f19', src: 'ncert/b11c5-fig5-19.jpg', t: 'Fig 5.19 · Structure of a monocotyledonous seed (maize)', cap: 'Seed coat + fruit wall, aleurone layer, endosperm, scutellum, coleoptile, plumule, radicle, coleorhiza.', c: '34,197,94' },
      { id: 'f20', src: 'ncert/b11c5-fig5-20.jpg', t: 'Fig 5.20 · Floral diagram + floral formula (mustard)', cap: '⊕ ⚥ K2+2 C4 A2+4 G̲(2). Mother axis ka dot top par; calyx outermost, gynoecium centre.', c: '168,85,247' },
      { id: 'f21', src: 'ncert/b11c5-fig5-21.jpg', t: 'Fig 5.21 · Pisum sativum (pea) — Fabaceae', cap: '(a) Flowering twig (b) Flower (c) Petals (d) Reproductive parts (e) L.S. carpel (f) Floral diagram.', c: '244,63,94' },
      { id: 'f22', src: 'ncert/b11c5-fig5-22.jpg', t: 'Fig 5.22 · Solanum nigrum (makoi) — Solanaceae', cap: '(a) Flowering twig (b) Flower (c) L.S. flower (d) Stamens (e) Carpel (f) Floral diagram.', c: '245,158,11' },
      { id: 'f23', src: 'ncert/b11c5-fig5-23.jpg', t: 'Fig 5.23 · Allium cepa (onion) — Liliaceae', cap: '(a) Plant (b) Inflorescence (c) Flower (d) Floral diagram.', c: '16,185,129' }
    ],

    flows: [
      { id: 'w1', t: 'Flowering plant ka body — ek nazar me', c: '250,204,21', nodes: [
        ['Seed → embryo', 'Radicle (root) · plumule (shoot)'],
        ['Root system (underground)', 'Tap / fibrous / adventitious; absorption, anchorage, storage, PGR'],
        ['Shoot system (upar)', 'Stem → node, internode, buds'],
        ['Leaf (node par)', 'Leaf base · petiole · lamina; axil me bud'],
        ['Flower (modified shoot)', 'Inflorescence par; 4 whorls'],
        ['Fertilisation', 'Ovule → seed; ovary → fruit'] ] },
      { id: 'w2', t: 'Root tip — regions (tip se base)', c: '56,189,248', nodes: [
        ['Root cap', 'Protection'],
        ['Region of meristematic activity', 'Cells small, thin-walled, divide'],
        ['Region of elongation', 'Cells lambi → length growth'],
        ['Region of maturation', 'Differentiate; root hairs → absorption'] ] },
      { id: 'w3', t: 'Modification identify karne ka decision', c: '244,63,94', nodes: [
        ['Node + bud / eyes?', 'Haan → STEM (potato, ginger, tendril, thorn)'],
        ['Radicle / adventitious root?', 'Haan → ROOT (carrot, turnip, banyan, Rhizophora)'],
        ['Axil me bud + lamina?', 'Haan → LEAF (pea tendril, cactus spine, onion)'],
        ['Function?', 'Storage · Support · Protection · Climbing · Respiration · Photosynthesis'] ] },
      { id: 'w4', t: 'Phyllotaxy — node par kitne leaves?', c: '245,158,11', nodes: [
        ['1 leaf per node', 'Alternate: china rose, mustard, sunflower'],
        ['2 leaves per node', 'Opposite: Calotropis, guava'],
        ['> 2 leaves per node', 'Whorled: Alstonia'] ] },
      { id: 'w5', t: 'Inflorescence — racemose ya cymose?', c: '168,85,247', nodes: [
        ['Main axis grow karta rehta hai?', 'Haan → RACEMOSE (acropetal; youngest at apex)'],
        ['Main axis flower me khatam?', 'Haan → CYMOSE (basipetal; youngest at base)'],
        ['Shoot tip → flower?', 'Solitary flower'] ] },
      { id: 'w6', t: 'Flower ki position — ovary ko dekho', c: '16,185,129', nodes: [
        ['Ovary sabse upar, baaki niche', 'Hypogynous → superior (mustard, china rose, brinjal)'],
        ['Ovary beech me, baaki rim par', 'Perigynous → half inferior (plum, rose, peach)'],
        ['Thalamus ovary ko cover + fuse', 'Epigynous → inferior (guava, cucumber, ray florets)'] ] },
      { id: 'w7', t: 'Placentation — ovary cross-section se', c: '245,158,11', nodes: [
        ['Ek ovule, base par', 'BASAL (sunflower, marigold)'],
        ['Kai chambers + central axis', 'AXILE (china rose, tomato, lemon)'],
        ['Ek chamber, wall par ovules', 'PARIETAL (mustard, Argemone)'],
        ['Ek chamber, central column, septa nahi', 'FREE CENTRAL (Dianthus, primrose)'],
        ['Ek carpel, ridge / do rows', 'MARGINAL (pea)'] ] },
      { id: 'w8', t: 'Flower → fruit → seed', c: '34,197,94', nodes: [
        ['Pollination + fertilisation', 'Ovule fertilised'],
        ['Ovule → seed', 'Seed coat (testa + tegmen) + embryo'],
        ['Ovary → fruit', 'Pericarp: epi, meso, endo'],
        ['Bina fertilisation fruit', 'Parthenocarpic'] ] },
      { id: 'w9', t: 'Semi-technical description ka sequence', c: '168,85,247', nodes: [
        ['Habit (+ habitat)', 'Herb / shrub / tree'],
        ['Vegetative characters', 'Root, stem, leaf'],
        ['Floral characters', 'Inflorescence + flower parts (K, C, A, G)'],
        ['Floral diagram', 'Mother axis dot; whorls'],
        ['Floral formula', 'Symbols; bracket = fusion; arc = adhesion'] ] },
      { id: 'w10', t: 'Family pehchaan — questions ka flow', c: '56,189,248', nodes: [
        ['Fibrous root + parallel venation?', 'Monocot → Poaceae / Liliaceae'],
        ['Zygomorphic + diadelphous + legume?', 'Fabaceae'],
        ['Epipetalous + axile + berry?', 'Solanaceae'],
        ['3+3 tepals + tricarpellary?', 'Liliaceae'],
        ['Tetradynamous + siliqua?', 'Brassicaceae [Extra]'],
        ['Capitulum + pappus + cypsela?', 'Asteraceae [Extra]'] ] }
    ],

    tables: [
      { id: 't1', t: 'Root system — 3 types', c: '34,197,94', head: ['Type', 'Origin', 'Plants', 'Example'], rows: [
        ['Tap', 'Radicle ka direct elongation → primary root + laterals', 'Dicots', 'Mustard'],
        ['Fibrous', 'Primary root short-lived; roots stem ke base se', 'Monocots', 'Wheat'],
        ['Adventitious', 'Radicle ke alawa kisi bhi part se', 'Kuch plants', 'Grass, Monstera, banyan'] ],
        note: 'Functions: absorption, anchorage, storage, PGR synthesis.' },
      { id: 't2', t: 'Regions of root (tip → base)', c: '56,189,248', head: ['Region', 'Cells', 'Function'], rows: [
        ['Root cap', 'Thimble-like', 'Apex ko protect'],
        ['Meristematic activity', 'Small, thin-walled, dense protoplasm', 'Repeated division'],
        ['Elongation', 'Rapid elongation + enlargement', 'Root length growth'],
        ['Maturation', 'Differentiate; epidermal cells → root hairs', 'Absorption of water + minerals'] ] },
      { id: 't3', t: 'Root modifications', c: '244,63,94', head: ['Function', 'Modification', 'Example'], rows: [
        ['Storage', 'Tap root swollen', 'Carrot, turnip'],
        ['Storage', 'Adventitious root swollen', 'Sweet potato [Extra: asparagus]'],
        ['Support', 'Prop roots', 'Banyan'],
        ['Support', 'Stilt roots (lower nodes)', 'Maize, sugarcane'],
        ['Respiration', 'Pneumatophores', 'Rhizophora (mangrove)'] ] },
      { id: 't4', t: 'Stem modifications', c: '236,72,153', head: ['Function', 'Modified stem', 'Example'], rows: [
        ['Storage + perennation', 'Underground stems', 'Potato, ginger, turmeric, zaminkand, Colocasia'],
        ['Climbing', 'Stem tendril (axillary bud)', 'Gourds, grapevine'],
        ['Protection', 'Thorn (axillary bud)', 'Citrus, Bougainvillea'],
        ['Photosynthesis', 'Flattened / fleshy cylindrical', 'Opuntia / Euphorbia'],
        ['Spread', 'Spreading underground/aerial stems', 'Grass, strawberry (runner) · mint, jasmine (stolon) · Pistia, Eichhornia (offset) · banana, pineapple, chrysanthemum (sucker)'] ] },
      { id: 't5', t: 'Leaf modifications', c: '245,158,11', head: ['Function', 'Modification', 'Example'], rows: [
        ['Climbing', 'Tendril', 'Pea'],
        ['Defence', 'Spines', 'Cactus'],
        ['Storage', 'Fleshy leaves', 'Onion, garlic'],
        ['Photosynthesis', 'Phyllode (expanded petiole)', 'Australian acacia'],
        ['Insect trapping', 'Modified leaves', 'Pitcher plant, Venus fly-trap'] ] },
      { id: 't6', t: 'Venation + type of leaf', c: '34,197,94', head: ['Feature', 'Meaning', 'Example / plants'], rows: [
        ['Reticulate venation', 'Veinlets form network', 'Dicots'],
        ['Parallel venation', 'Veins parallel', 'Most monocots'],
        ['Simple leaf', 'Incisions midrib tak nahi', '—'],
        ['Compound leaf', 'Incisions midrib tak → leaflets', '—'],
        ['Pinnately compound', 'Leaflets common axis (rachis) par', 'Neem'],
        ['Palmately compound', 'Leaflets ek common point par', 'Silk cotton'] ] },
      { id: 't7', t: 'Phyllotaxy', c: '245,158,11', head: ['Type', 'Leaves per node', 'Example'], rows: [
        ['Alternate', '1', 'China rose, mustard, sunflower'],
        ['Opposite', '2 (saamne)', 'Calotropis, guava'],
        ['Whorled', '> 2 (whorl)', 'Alstonia'] ] },
      { id: 't8', t: 'Racemose vs cymose', c: '168,85,247', head: ['Feature', 'Racemose', 'Cymose'], rows: [
        ['Main axis', 'Grows continuously (unlimited)', 'Terminates in flower (limited)'],
        ['Order of flowers', 'Acropetal', 'Basipetal'],
        ['Youngest flower', 'Apex par', 'Base par'],
        ['Oldest flower', 'Base par', 'Top/centre'],
        ['[Extra] Families', 'Fabaceae, Brassicaceae (raceme)', 'Solanaceae, Malvaceae'] ] },
      { id: 't9', t: 'Flower — symmetry aur terms', c: '244,63,94', head: ['Term', 'Meaning', 'Example'], rows: [
        ['Actinomorphic', 'Radial; any radial plane → 2 equal halves', 'Mustard, datura, chilli'],
        ['Zygomorphic', 'Bilateral; ek hi vertical plane', 'Pea, gulmohur, bean, Cassia'],
        ['Asymmetric', 'Koi plane nahi', 'Canna'],
        ['Bisexual / Unisexual', 'A+G dono / sirf ek', '—'],
        ['Tri/Tetra/Pentamerous', 'Parts 3/4/5 ke multiple', '—'],
        ['Bracteate / Ebracteate', 'Bract hai / nahi', '—'] ] },
      { id: 't10', t: 'Position of floral parts', c: '16,185,129', head: ['Type', 'Gynoecium', 'Ovary', 'Example'], rows: [
        ['Hypogynous', 'Sabse upar', 'Superior', 'Mustard, china rose, brinjal'],
        ['Perigynous', 'Beech me, parts rim par', 'Half inferior', 'Plum, rose, peach'],
        ['Epigynous', 'Thalamus enclose + fused', 'Inferior', 'Guava, cucumber, ray florets of sunflower'] ] },
      { id: 't11', t: 'Aestivation', c: '236,72,153', head: ['Type', 'Description', 'Example'], rows: [
        ['Valvate', 'Margins touch, overlap nahi', 'Calotropis'],
        ['Twisted', 'Ek margin agle ko overlap (spiral)', 'China rose, bhindi, cotton'],
        ['Imbricate', 'Overlap, koi direction nahi', 'Cassia, gulmohur'],
        ['Vexillary', 'Standard > wings > keel', 'Pea, bean'] ] },
      { id: 't12', t: 'Androecium terms', c: '34,197,94', head: ['Term', 'Matlab', 'Example'], rows: [
        ['Polyandrous', 'Stamens free', '—'],
        ['Monoadelphous', 'Filaments 1 bundle', 'China rose'],
        ['Diadelphous', '2 bundles (9)+1', 'Pea'],
        ['Polyadelphous', '> 2 bundles', 'Citrus'],
        ['Epipetalous', 'Petals se attached', 'Brinjal'],
        ['Epiphyllous', 'Perianth se attached', 'Lily'],
        ['Staminode', 'Sterile stamen', '—'],
        ['Variable filament length', 'Salvia, mustard (2+4)', '—'] ] },
      { id: 't13', t: 'Gynoecium + placentation', c: '244,63,94', head: ['Term', 'Matlab', 'Example'], rows: [
        ['Apocarpous', 'Carpels free', 'Lotus, rose'],
        ['Syncarpous', 'Carpels fused', 'Mustard, tomato'],
        ['Marginal', 'Ridge, 2 rows', 'Pea'],
        ['Axile', 'Axis, multilocular', 'China rose, tomato, lemon'],
        ['Parietal', 'Inner wall (false septum)', 'Mustard, Argemone'],
        ['Free central', 'Central axis, no septa', 'Dianthus, primrose'],
        ['Basal', 'Base, single ovule', 'Sunflower, marigold'] ] },
      { id: 't14', t: 'Fruit', c: '16,185,129', head: ['Term', 'Matlab'], rows: [
        ['Fruit', 'Mature/ripened ovary (post-fertilisation)'],
        ['Parthenocarpic', 'Bina fertilisation'],
        ['Pericarp', 'Fruit wall: epicarp + mesocarp + endocarp'],
        ['Drupe', 'Mango, coconut; monocarpellary superior ovary; 1-seeded'],
        ['Mango', 'Thin epicarp · fleshy edible mesocarp · stony endocarp'],
        ['Coconut', 'Mesocarp fibrous'] ] },
      { id: 't15', t: 'Dicot seed vs monocot seed (maize)', c: '56,189,248', head: ['Feature', 'Dicot (bean/gram)', 'Monocot (maize)'], rows: [
        ['Cotyledon', '2', '1 (scutellum)'],
        ['Seed coat', 'Testa + tegmen', 'Membranous, fused with fruit wall'],
        ['Endosperm', 'Absent (bean, gram, pea); castor present', 'Bulky (generally endospermic); orchids non-endospermic'],
        ['Special parts', 'Hilum, micropyle', 'Aleurone, coleoptile, coleorhiza'],
        ['Plumule/radicle', 'Exposed axis ends', 'Covered by coleoptile/coleorhiza'] ] },
      { id: 't16', t: 'Floral formula symbols', c: '168,85,247', head: ['Symbol', 'Matlab'], rows: [
        ['Br', 'Bracteate'], ['K', 'Calyx'], ['C', 'Corolla'], ['P', 'Perianth'], ['A', 'Androecium'], ['G', 'Gynoecium'],
        ['G̲ (underline)', 'Superior ovary'], ['Ḡ (overline)', 'Inferior ovary'],
        ['♂ / ♀ / ⚥', 'Male / female / bisexual'], ['⊕ / %', 'Actinomorphic / zygomorphic'],
        ['( )', 'Fusion within whorl'], ['arc above parts', 'Adhesion between whorls']] },
      { id: 't17', t: 'NCERT ki 3 families — side by side', c: '245,158,11', head: ['Feature', 'Fabaceae', 'Solanaceae', 'Liliaceae'], rows: [
        ['Example', 'Pea', 'Makoi / potato', 'Onion'],
        ['Plant type', 'Dicot', 'Dicot', 'Monocot'],
        ['Inflorescence', 'Racemose', 'Solitary/axillary/cymose', 'Solitary/cymose, umbellate'],
        ['Symmetry', 'Zygomorphic', 'Actinomorphic', 'Actinomorphic'],
        ['Calyx/Corolla', 'K(5) · C1+2+(2)', 'K(5) · C(5)', 'P(3+3) tepals'],
        ['Androecium', '(9)+1 diadelphous', '5 epipetalous', '3+3 epiphyllous'],
        ['Gynoecium', 'G̲₁ monocarpellary', 'G̲(2) bicarpellary', 'G̲(3) tricarpellary'],
        ['Placentation', 'Marginal', 'Axile', 'Axile'],
        ['Fruit', 'Legume', 'Berry/capsule', 'Capsule'],
        ['Seed', 'Non-endospermic', 'Endospermous', 'Endospermous'],
        ['Formula', '% ⚥ K(5) C1+2+(2) A(9)+1 G̲₁', '⊕ ⚥ K(5) C(5) A5 G̲(2)', 'Br ⊕ ⚥ P(3+3) A3+3 G̲(3)'] ] },
      { id: 't18', t: '[Extra · PW] 6 families — vegetative + sex', c: '56,189,248', head: ['Feature', 'Brassicaceae', 'Fabaceae', 'Solanaceae', 'Malvaceae', 'Asteraceae', 'Poaceae'], rows: [
        ['Other name', 'Cruciferae', 'Papilionaceae / Leguminosae', 'Potato family', 'Okra/cotton/china rose', 'Compositae', 'Gramineae'],
        ['Root', 'Tap', 'Tap', 'Tap', 'Tap', 'Tap', 'Fibrous'],
        ['Plant', 'Dicot', 'Dicot', 'Dicot', 'Dicot', 'Dicot', 'Monocot'],
        ['Venation', 'Reticulate', 'Reticulate', 'Reticulate', 'Reticulate', 'Reticulate', 'Parallel'],
        ['Sex', '⚥', '⚥', '⚥', '⚥', 'Ray ♀, Disc ⚥', '⚥'],
        ['Whorl multiple', '4', '5', '5', '5', '5', '3'],
        ['Cotyledons', '2', '2', '2', '2', '2', '1'] ],
        note: 'PW comparison slides se. NCERT me sirf Fabaceae, Solanaceae, Liliaceae.' },
      { id: 't19', t: '[Extra · PW] 6 families — floral formula', c: '245,158,11', head: ['Family', 'Calyx', 'Corolla', 'Androecium', 'Gynoecium'], rows: [
        ['Brassicaceae', 'K2+2', 'C4', 'A2+4', 'G̲(2)'],
        ['Fabaceae', 'K(5) [PW: K5]', 'C1+2+(2)', '(9)+1', 'G̲₁'],
        ['Solanaceae', 'K(5)', 'C(5)', 'A5', 'G̲(2)'],
        ['Malvaceae', 'Epi K3–7, K(5)', 'C5', 'A(∞)', 'G̲(5–∞)'],
        ['Asteraceae', 'Kp (pappus)', 'C(5)  [slide typo: K(5)]', 'Ray A0 · Disc A(5)', 'Ḡ(2)'],
        ['Poaceae', 'P2 (lodicules)', '—', 'A3', 'G̲(1–3)'] ] },
      { id: 't20', t: '[Extra · PW] 6 families — inflorescence, ovary, placenta, fruit', c: '16,185,129', head: ['Family', 'Inflorescence', 'Symmetry', 'Ovary', 'Endosperm', 'Placenta', 'Fruit'], rows: [
        ['Brassicaceae', 'Raceme', '⊕', 'Superior', '−', 'Parietal', 'Siliqua/silicula'],
        ['Fabaceae', 'Racemose', '%', 'Superior', '−', 'Marginal', 'Legume'],
        ['Solanaceae', 'Cymose', '⊕', 'Superior', '+', 'Axile', 'Capsule/berry'],
        ['Malvaceae', 'Cymose/raceme', '⊕', 'Superior', '+/−', 'Axile', 'Loculicidal capsule'],
        ['Asteraceae', 'Capitulum', 'Ray %, disc ⊕', 'Inferior', '+', 'Basal', 'Cypsela'],
        ['Poaceae', 'Spikelets', '%', 'Superior', '+', '—', 'Caryopsis'] ] },
      { id: 't21', t: 'PW Botany Blueprint — Morphology (NEET 2020–2026)', c: '250,204,21', head: ['Topic', '2020', '2021', '2022', '2023', '2024', '2025', '2026', 'Re-26', 'Total', 'E/M/H'], rows: [
        ['Flower: Gynoecium (carpels)', '2', '', '', '', '', '', '', '', '2', 'E2'],
        ['Root (types)', '1', '', '', '', '', '', '', '', '1', 'E'],
        ['Family: Brassicaceae', '', '1', '', '', '', '', '', '', '1', 'H'],
        ['Family: Poaceae', '', '1', '', '', '', '', '', '', '1', 'M'],
        ['Flower: Androecium (stamens)', '', '1', '', '', '1', '', '', '', '2', 'E1 M1'],
        ['Flower (symmetry)', '', '', '1', '', '1', '', '', '', '2', 'E1 M1'],
        ['Flower: Aestivation', '', '', '1', '', '', '', '', '', '1', 'E'],
        ['Leaf (modifications)', '', '', '1', '', '', '', '', '', '1', 'M'],
        ['Family: Solanaceae', '', '', '', '1', '', '', '1', '1', '3', 'M2 H1'],
        ['Flower: Placentation', '', '', '', '1', '', '', '1', '1', '3', 'E1 M1 H1'],
        ['Inflorescence (solitary)', '', '', '', '1', '', '', '', '', '1', 'H'],
        ['Flower (terminology / thalamus / position)', '', '', '', '', '1', '1', '', '', '2', 'E1 M1'],
        ['Seed (monocot)', '', '', '', '', '1', '1', '', '', '2', 'E1 M1'],
        ['Fruit (types)', '', '', '', '', '1', '', '', '', '1', 'H'],
        ['Floral formula (semi-technical)', '', '', '', '', '', '1', '', '', '1', 'H'],
        ['Inflorescence (racemose)', '', '', '', '', '', '', '1', '', '1', 'M'],
        ['Root (regions)', '', '', '', '', '', '', '1', '', '1', 'E'],
        ['Leaf (phyllotaxy)', '', '', '', '', '', '', '', '1', '1', 'E'],
        ['TOTAL', '3', '3', '3', '3', '5', '3', '4', '3', '27', 'E11 M10 H6'] ],
        note: 'Source: aapka PW “Botany: Chapterwise Blueprint” screenshot (Morphology of Flowering Plants). Insight: Solanaceae sabse zyada (3, mostly Medium); Placentation har kuch saal repeat; Hard questions: Brassicaceae, Solanaceae, Placentation, solitary flowers, fruit types, floral formula.' },
      { id: 't22', t: 'Homology vs analogy — chapter ke examples [Extra]', c: '168,85,247', head: ['Pair', 'Relation', 'Reason'], rows: [
        ['Sweet potato (root) vs turnip (root)', 'Homologous', 'Dono modified roots'],
        ['Sweet potato (root) vs potato (stem)', 'Analogous', 'Same function (storage), origin alag'],
        ['Stem tendril vs pea leaf tendril', 'Analogous', 'Climbing; stem vs leaf'],
        ['Bougainvillea thorn vs Cucurbita tendril', 'Homologous', 'Dono axillary buds ke modification'],
        ['Cactus spines vs Citrus thorn', 'Analogous', 'Leaf vs stem origin'] ] }
    ],
    traps: [
      { t: 'Fibrous root ka origin', trap: 'Fibrous roots radicle se banti hain.', right: 'Monocots me primary root short-lived; **fibrous roots stem ke base se** nikalti hain (NEET 2020).', c: '34,197,94' },
      { t: 'Adventitious = fibrous?', trap: 'Banyan aur wheat dono ki roots fibrous.', right: 'Wheat = **fibrous**; banyan/grass/Monstera = **adventitious** (radicle ke alawa kisi bhi part se).', c: '34,197,94' },
      { t: 'Root hair ka region', trap: 'Root hairs elongation zone me bante hain.', right: '**Region of maturation** ki epidermal cells se (NEET 2017, 2026).', c: '56,189,248' },
      { t: 'Root cap = meristem', trap: 'Root cap me cell division hoti hai.', right: 'Root cap sirf **protection**; division **meristematic region** me.', c: '56,189,248' },
      { t: 'Sweet potato vs potato', trap: 'Sweet potato aur potato dono modified stem.', right: 'Sweet potato = **adventitious root**; potato = **underground stem** (eyes = axillary buds).', c: '244,63,94' },
      { t: 'Pneumatophores ka kaam', trap: 'Pneumatophores photosynthesis / support ke liye.', right: '**Respiration** (oxygen) ke liye, **vertically upward**, Rhizophora/halophytes.', c: '244,63,94' },
      { t: 'Prop vs stilt', trap: 'Prop aur stilt roots same hain.', right: '**Prop** = banyan ki hanging roots; **stilt** = maize/sugarcane ke **lower nodes** se.', c: '244,63,94' },
      { t: 'Underground = root', trap: 'Jo underground hai wo root hai.', right: 'Potato, ginger, turmeric, Colocasia **stems** hain (nodes + buds).', c: '245,158,11' },
      { t: 'Tendril kahan se', trap: 'Sab tendrils leaf se bante hain.', right: 'Pea = **leaf tendril**; cucumber/pumpkin/grapevine = **stem tendril (axillary bud)**.', c: '236,72,153' },
      { t: 'Cactus ka body', trap: 'Cactus ke spines aur green body dono leaves.', right: 'Spines = **modified leaves**; flat green body = **stem** (Opuntia, photosynthesis).', c: '236,72,153' },
      { t: 'Nepenthes pitcher', trap: 'Pitcher modified stem hai.', right: '**Modified leaf** (NEET 2016); Venus fly-trap bhi leaf.', c: '236,72,153' },
      { t: 'Bud ki position', trap: 'Compound leaf ke leaflets ke axil me bud hoti hai.', right: 'Bud **petiole ke axil** me; **leaflets ke axil me nahi**.', c: '34,197,94' },
      { t: 'Rachis', trap: 'Rachis petiole ka hissa hai.', right: 'Pinnately compound leaf me **rachis = midrib ka representation** (neem).', c: '56,189,248' },
      { t: 'Opposite phyllotaxy', trap: 'Mango me opposite phyllotaxy.', right: 'Mango **alternate**; opposite = Calotropis, guava (NEET 2017).', c: '245,158,11' },
      { t: 'Phyllode', trap: 'Australian acacia me leaves bade hote hain.', right: 'Leaves **small, short-lived**; **petiole expand + green** (phyllode) photosynthesis karta hai.', c: '245,158,11' },
      { t: 'Racemose vs cymose order', trap: 'Racemose = basipetal.', right: '**Racemose = acropetal + unlimited**; **cymose = basipetal + limited**.', c: '168,85,247' },
      { t: 'Solitary flower', trap: 'Solitary flower inflorescence ka type nahi, plant ki galti.', right: 'Jab **shoot tip poora flower ban jaaye** to flower hamesha solitary (NEET 2023).', c: '168,85,247' },
      { t: 'Symmetry examples', trap: 'Mustard, datura, chilli zygomorphic hain.', right: 'Ye **actinomorphic**; **zygomorphic = pea, gulmohur, bean, Cassia**; **canna asymmetric**.', c: '244,63,94' },
      { t: 'Formula symbols', trap: '⊕ zygomorphic, G̲ inferior.', right: '**⊕ actinomorphic, % zygomorphic; G̲ superior, Ḡ inferior** (NEET 2025).', c: '168,85,247' },
      { t: 'Guava ki position', trap: 'Guava perigynous.', right: 'Guava, cucumber, ray florets = **epigynous (inferior)**; perigynous = plum, rose, peach.', c: '16,185,129' },
      { t: 'China rose position', trap: 'China rose epigynous.', right: 'China rose, mustard, brinjal = **hypogynous (superior)**.', c: '16,185,129' },
      { t: 'Twisted vs imbricate', trap: 'Cassia aur cotton dono twisted.', right: 'Twisted = **china rose, bhindi, cotton**; imbricate = **Cassia, gulmohur** (koi direction nahi).', c: '236,72,153' },
      { t: 'Vexillary parts', trap: 'Keel sabse bada petal.', right: '**Standard sabse bada**, wings lateral, **keel sabse chhote anterior (2)**.', c: '236,72,153' },
      { t: 'Adelphy vs carpel terms', trap: 'Fused filaments = syncarpous.', right: 'Fused **filaments = adelphous (mono/di/poly)**; fused **carpels = syncarpous**.', c: '34,197,94' },
      { t: 'Epipetalous vs epiphyllous', trap: 'Brinjal epiphyllous, lily epipetalous.', right: '**Brinjal epipetalous**; **lily epiphyllous** (perianth se attached).', c: '34,197,94' },
      { t: 'Pea ka androecium', trap: 'Pea monoadelphous.', right: 'Pea = **diadelphous (9)+1**; china rose monoadelphous; citrus polyadelphous.', c: '34,197,94' },
      { t: 'Dianthus ki placentation', trap: 'Dianthus axile.', right: '**Free central** (primrose bhi); pea = marginal; mustard = parietal.', c: '245,158,11' },
      { t: 'Sunflower placentation', trap: 'Sunflower axile.', right: '**Basal** (single ovule) — sunflower, marigold.', c: '245,158,11' },
      { t: 'Mustard ovary', trap: 'Mustard ovary hamesha two-chambered.', right: 'Parietal: ovary **one-chambered**, **false septum** se 2-chambered.', c: '245,158,11' },
      { t: 'Fruit', trap: 'Fruit ovule ka mature form.', right: 'Fruit = **mature ovary**; **ovule → seed**.', c: '16,185,129' },
      { t: 'Coconut edible part', trap: 'Coconut ka edible = mesocarp.', right: 'Coconut ka mesocarp **fibrous**; edible **endosperm** (NEET 2017).', c: '16,185,129' },
      { t: 'Monocot seed', trap: 'Sab monocot seeds endospermic.', right: 'Generally endospermic, par **orchids non-endospermic**.', c: '56,189,248' },
      { t: 'Castor vs bean', trap: 'Castor non-endospermic.', right: 'Castor **endospermic**; bean, gram, pea **non-endospermous**.', c: '56,189,248' },
      { t: 'Scutellum', trap: 'Scutellum dicot seed ka cotyledon.', right: '**Monocot (maize)** ka single shield-shaped cotyledon.', c: '56,189,248' },
      { t: 'Coleoptile vs coleorhiza', trap: 'Coleoptile radicle ka sheath.', right: '**Coleoptile → plumule**; **coleorhiza → radicle**.', c: '56,189,248' },
      { t: 'Solanaceae ovary', trap: 'Solanaceae ka ovary inferior.', right: 'Ovary **superior**; inferior sirf **Asteraceae** (sunflower) — Re-NEET 2026.', c: '245,158,11' },
      { t: 'Fabaceae calyx', trap: 'Fabaceae calyx polysepalous.', right: 'NCERT: **gamosepalous K(5)**; corolla polypetalous.', c: '244,63,94' },
      { t: 'Liliaceae perianth', trap: 'Liliaceae me K aur C alag.', right: '**Perianth P(3+3)** (tepals); stamens epiphyllous.', c: '16,185,129' },
      { t: 'Asteraceae floral parts', trap: 'Pappus = corolla.', right: 'Pappus = **modified calyx (Kp)**; ray florets ♀ zygomorphic, disc ⚥ actinomorphic.', c: '16,185,129' }
    ],

    rapid: {
      numbers: [
        ['Root regions', '4: cap · meristematic · elongation · maturation'], ['Phyllotaxy types', '3: alternate · opposite · whorled'], ['Aestivation types', '4: valvate · twisted · imbricate · vexillary'],
        ['Placentation types', '5 (Fig 5.16): marginal · axile · parietal · free central · basal'], ['Whorls of flower', '4: calyx · corolla · androecium · gynoecium'],
        ['Pea stamens', '10 = (9)+1 diadelphous'], ['Pea petals', '5 = 1 standard + 2 wings + 2 keel'], ['Solanaceae', '5 sepals, 5 petals, 5 stamens, 2 carpels'],
        ['Liliaceae', 'Perianth 3+3, stamens 3+3, carpels 3'], ['Mustard', 'K2+2 C4 A2+4 G(2)'], ['Carpel parts', '3: stigma · style · ovary'], ['Pericarp layers', '3: epi · meso · endo'],
        ['Seed coat layers', '2: testa · tegmen'], ['Blueprint NEET 2020–26', '27 Qs (E11 · M10 · H6)'], ['Dicot seed cotyledons', '2 (monocot 1: scutellum)']
      ],
      formulas: [
        '**Fabaceae:** % ⚥ K(5) C1+2+(2) A(9)+1 G̲₁',
        '**Solanaceae:** ⊕ ⚥ K(5) C(5) A5 G̲(2)',
        '**Liliaceae:** Br ⊕ ⚥ P(3+3) A3+3 G̲(3)',
        '**Brassicaceae [Extra]:** ⊕ ⚥ K2+2 C4 A2+4 G̲(2)',
        '**Malvaceae [Extra]:** Epi K3–7, K(5) C5 A(∞) G̲(5–∞)',
        '**Asteraceae [Extra]:** Ray Br ♀ % Kp C(5) A0 Ḡ(2) · Disc Br ⚥ ⊕ Kp C(5) A(5) Ḡ(2)',
        '**Poaceae [Extra]:** Br ⚥ P2 A3 G̲(1–3)',
        '**Symbols:** ⊕ actino · % zygo · G̲ superior · Ḡ inferior · ( ) fusion · arc adhesion'
      ],
      mnemonics: [
        '**Root zones:** “**C**ute **M**ango **E**ating **M**an” = Cap, Meristematic, Elongation, Maturation.',
        '**Placentation M-A-P-F-B:** pea · lemon · mustard · primrose · marigold.',
        '**Position:** **Hypo = High ovary; Peri = rim; Epi = parts upar (ovary inferior)**.',
        '**Aestivation:** Valvate = Calotropis · Twisted = China rose, cotton, bhindi · Imbricate = Cassia, gulmohur · Vexillary = pea/bean.',
        '**Adelphy:** Mono = china rose · Di = pea · Poly = citrus.',
        '**Opposite phyllotaxy:** Calotropis + guava; whorled: Alstonia; alternate: china rose, mustard, sunflower.',
        '**FSL + BMAP** = Fabaceae–Solanaceae–Liliaceae (+ Brassicaceae–Malvaceae–Asteraceae–Poaceae).'
      ],
      oneliners: [
        'Shoot system = stem + leaves + flowers + fruits; underground = root system.',
        'Tap root = dicot (radicle se); fibrous = monocot (stem ke base se); adventitious = radicle ke alawa.',
        'Root hairs = region of maturation; length growth = elongation zone.',
        'Storage roots: carrot, turnip, sweet potato · prop: banyan · stilt: maize, sugarcane · pneumatophore: Rhizophora.',
        'Stem modifications: potato, ginger, turmeric (storage); tendrils, thorns (axillary bud); Opuntia/Euphorbia (photosynthesis).',
        'Leaf = lateral, node par, bud axil me; 3 parts: leaf base, petiole, lamina.',
        'Pinnate: rachis (neem); palmate: silk cotton; bud leaflets ke axil me nahi.',
        'Leaf modification: pea tendril, cactus spines, onion fleshy, Australian acacia phyllode, pitcher plant.',
        'Racemose = acropetal, unlimited; cymose = basipetal, limited.',
        'Hypogynous = superior; perigynous = half inferior; epigynous = inferior (guava, cucumber).',
        'Actino: mustard, datura, chilli; zygo: pea, gulmohur, bean, Cassia; canna asymmetric.',
        'Fruit = mature ovary; drupe = mango, coconut; coconut edible = endosperm.',
        'Dicot seed: testa, tegmen, hilum, micropyle; maize: aleurone, scutellum, coleoptile, coleorhiza.',
        'Castor endospermic; bean/gram/pea non-endospermous; orchids non-endospermic monocot.',
        'Floral formula: bracket = fusion; arc = adhesion; G̲ superior; Ḡ inferior.'
      ]
    },

    quiz: (function () {
      var Q = [
        ['Underground part of a flowering plant is called:', ['Shoot system', 'Root system', 'Node', 'Internode'], 1, 'Underground = root system; upar = shoot system.', 'Basics'],
        ['Part of stem where leaves arise is:', ['Internode', 'Node', 'Axil', 'Rachis'], 1, 'Node par leaf bante hain.', 'Basics'],
        ['Tap root system seen in:', ['Wheat', 'Mustard', 'Maize', 'Grass'], 1, 'Mustard — dicot.', 'Root'],
        ['Fibrous roots originate from:', ['Radicle', 'Base of the stem', 'Root cap', 'Leaves'], 1, 'NEET 2020.', 'Root'],
        ['Adventitious roots arise from:', ['Radicle only', 'Parts other than radicle', 'Plumule only', 'Root hair'], 1, 'Banyan, grass, Monstera.', 'Root'],
        ['Which is NOT a function of the root system?', ['Absorption', 'Anchorage', 'Photosynthesis', 'Storage'], 2, 'Root photosynthesis nahi karti.', 'Root'],
        ['Thimble-like covering at root apex:', ['Root hair', 'Root cap', 'Epidermis', 'Cortex'], 1, 'Protects apex.', 'Root'],
        ['Cells small, thin-walled, dense protoplasm, dividing:', ['Elongation zone', 'Meristematic region', 'Maturation zone', 'Root cap'], 1, 'Meristematic activity.', 'Root'],
        ['Root hairs develop in:', ['Meristematic region', 'Elongation region', 'Region of maturation', 'Root cap'], 2, 'NEET 2017/2026.', 'Root'],
        ['Region responsible for increase in root length:', ['Maturation', 'Elongation', 'Cap', 'Root hair'], 1, 'Rapid elongation.', 'Root'],
        ['Carrot and turnip are modified:', ['Adventitious roots', 'Tap roots', 'Stems', 'Leaves'], 1, 'Tap root storage.', 'Root mod'],
        ['Sweet potato is a modified:', ['Stem', 'Adventitious root', 'Tap root', 'Leaf'], 1, 'NEET 2018.', 'Root mod'],
        ['Hanging roots of banyan are:', ['Stilt roots', 'Prop roots', 'Pneumatophores', 'Fibrous roots'], 1, 'Prop roots.', 'Root mod'],
        ['Supporting roots from lower nodes of maize:', ['Prop', 'Stilt', 'Tap', 'Pneumatophore'], 1, 'Stilt roots.', 'Root mod'],
        ['Pneumatophores are found in:', ['Banyan', 'Rhizophora', 'Carrot', 'Maize'], 1, 'Swampy areas (halophytes).', 'Root mod'],
        ['Stem develops from:', ['Radicle', 'Plumule', 'Cotyledon', 'Hypocotyl only'], 1, 'Plumule.', 'Stem'],
        ['Potato is a modified:', ['Root', 'Underground stem', 'Leaf', 'Fruit'], 1, 'Eyes = axillary buds.', 'Stem mod'],
        ['Stem tendrils are formed from:', ['Terminal bud', 'Axillary bud', 'Leaf base', 'Root'], 1, 'Gourds, grapevine.', 'Stem mod'],
        ['Thorns of Citrus and Bougainvillea are modified:', ['Leaves', 'Stems', 'Roots', 'Stipules'], 1, 'Axillary buds.', 'Stem mod'],
        ['Opuntia stem is:', ['Fleshy cylindrical', 'Flattened', 'Underground', 'Tendril'], 1, 'Euphorbia = fleshy cylindrical.', 'Stem mod'],
        ['Mint and jasmine spread by:', ['Stolons', 'Bulbs', 'Corms', 'Tubers'], 0, '[Extra] NCERT: lateral branch arching to ground.', 'Stem mod'],
        ['Three main parts of a leaf:', ['Lamina, petiole, leaf base', 'Blade, rachis, stipule', 'Midrib, vein, node', 'Petiole, lamina, bud'], 0, 'NCERT 5.3.', 'Leaf'],
        ['Swollen leaf base of legumes:', ['Stipule', 'Pulvinus', 'Sheath', 'Rachis'], 1, 'Pulvinus.', 'Leaf'],
        ['Leaf base expands into sheath in:', ['Dicots', 'Monocots', 'Gymnosperms', 'Ferns'], 1, 'Monocots.', 'Leaf'],
        ['Parallel venation is typical of:', ['Most monocots', 'Dicots', 'Orchid only', 'Legumes'], 0, 'Reticulate in dicots.', 'Leaf'],
        ['Rachis represents:', ['Petiole', 'Midrib', 'Leaf base', 'Stipule'], 1, 'Pinnately compound.', 'Leaf'],
        ['Silk cotton has:', ['Pinnate leaf', 'Palmately compound leaf', 'Simple leaf', 'Tendril'], 1, 'Palmate.', 'Leaf'],
        ['Axillary bud is present in the axil of:', ['Leaflets', 'Petiole', 'Rachis', 'Lamina'], 1, 'Not in leaflets.', 'Leaf'],
        ['Opposite phyllotaxy example:', ['China rose', 'Guava', 'Mustard', 'Alstonia'], 1, 'Guava, Calotropis.', 'Phyllotaxy'],
        ['Whorled phyllotaxy:', ['Sunflower', 'Alstonia', 'Calotropis', 'China rose'], 1, 'More than two leaves at a node.', 'Phyllotaxy'],
        ['Pea tendril is a modified:', ['Stem', 'Leaf', 'Root', 'Stipule'], 1, 'Leaf tendril.', 'Leaf mod'],
        ['Fleshy leaves store food in:', ['Onion', 'Cactus', 'Pea', 'Acacia'], 0, 'Onion, garlic.', 'Leaf mod'],
        ['Phyllode occurs in:', ['Australian acacia', 'Pea', 'Neem', 'Banyan'], 0, 'Expanded petiole.', 'Leaf mod'],
        ['Flower is a modified:', ['Root', 'Shoot', 'Leaf only', 'Stipule'], 1, 'Shoot apical meristem → floral meristem.', 'Inflorescence'],
        ['In racemose inflorescence flowers are borne in:', ['Basipetal order', 'Acropetal order', 'Random', 'Whorls'], 1, 'NEET 2026.', 'Inflorescence'],
        ['Cymose inflorescence has:', ['Unlimited growth', 'Limited growth', 'No flowers', 'Spirals'], 1, 'Main axis terminates.', 'Inflorescence'],
        ['Calyx and corolla together are:', ['Reproductive whorls', 'Accessory organs', 'Fruits', 'Bracts'], 1, 'Androecium + gynoecium = reproductive.', 'Flower'],
        ['Zygomorphic flower example:', ['Mustard', 'Datura', 'Pea', 'Chilli'], 2, 'Pea, gulmohur, bean, Cassia.', 'Symmetry'],
        ['Canna flower is:', ['Actinomorphic', 'Zygomorphic', 'Asymmetric', 'Bisexual only'], 2, 'Irregular.', 'Symmetry'],
        ['Perianth is present in:', ['Mustard', 'Lily', 'Pea', 'Datura'], 1, 'Calyx-corolla not distinct.', 'Flower'],
        ['Bracteate flower has:', ['No bracts', 'Bracts', 'No petals', 'No sepals'], 1, 'Ebracteate = no bract.', 'Flower'],
        ['Hypogynous flower — ovary is:', ['Superior', 'Half inferior', 'Inferior', 'Absent'], 0, 'Mustard, china rose, brinjal.', 'Position'],
        ['Perigynous flower example:', ['Guava', 'Plum', 'Mustard', 'Cucumber'], 1, 'Plum, rose, peach.', 'Position'],
        ['Epigynous flower:', ['Rose', 'Brinjal', 'Guava', 'China rose'], 2, 'Inferior ovary.', 'Position'],
        ['Calotropis shows aestivation:', ['Twisted', 'Valvate', 'Imbricate', 'Vexillary'], 1, 'Valvate.', 'Aestivation'],
        ['China rose, cotton and bhindi have aestivation:', ['Valvate', 'Twisted', 'Imbricate', 'Vexillary'], 1, 'Twisted.', 'Aestivation'],
        ['Cassia and gulmohur:', ['Imbricate', 'Valvate', 'Twisted', 'Vexillary'], 0, 'Imbricate.', 'Aestivation'],
        ['Largest petal of pea flower:', ['Wing', 'Standard', 'Keel', 'Sepal'], 1, 'Vexillum.', 'Aestivation'],
        ['Sterile stamen is:', ['Staminode', 'Style', 'Pistil', 'Filament'], 0, 'No pollen.', 'Androecium'],
        ['Stamens attached to petals:', ['Epiphyllous', 'Epipetalous', 'Monoadelphous', 'Diadelphous'], 1, 'Brinjal.', 'Androecium'],
        ['Lily stamens are:', ['Epipetalous', 'Epiphyllous', 'Diadelphous', 'Polyadelphous'], 1, 'Attached to perianth.', 'Androecium'],
        ['Pea androecium:', ['Monoadelphous', 'Diadelphous', 'Polyadelphous', 'Polyandrous'], 1, '(9)+1.', 'Androecium'],
        ['Citrus stamens are:', ['Monoadelphous', 'Diadelphous', 'Polyadelphous', 'Free'], 2, 'More than two bundles.', 'Androecium'],
        ['Each anther lobe has:', ['1 pollen sac', '2 pollen sacs', '4 pollen sacs', '3 pollen sacs'], 1, 'Dithecous: 4 sacs per anther.', 'Androecium'],
        ['Carpels free:', ['Syncarpous', 'Apocarpous', 'Monocarpellary', 'Bicarpellary'], 1, 'Lotus, rose.', 'Gynoecium'],
        ['Mustard and tomato gynoecium:', ['Apocarpous', 'Syncarpous', 'Monocarpellary', 'Absent'], 1, 'Fused.', 'Gynoecium'],
        ['Receptive surface for pollen:', ['Style', 'Stigma', 'Ovary', 'Placenta'], 1, 'Stigma.', 'Gynoecium'],
        ['Axile placentation:', ['Pea', 'Lemon', 'Mustard', 'Sunflower'], 1, 'China rose, tomato, lemon.', 'Placentation'],
        ['Parietal placentation:', ['Argemone', 'Primrose', 'Marigold', 'Pea'], 0, 'Mustard, Argemone.', 'Placentation'],
        ['Free central placentation:', ['Dianthus', 'Tomato', 'Pea', 'Sunflower'], 0, 'Dianthus, primrose.', 'Placentation'],
        ['Basal placentation with single ovule:', ['Marigold', 'Lemon', 'Mustard', 'Pea'], 0, 'Asteraceae.', 'Placentation'],
        ['Marginal placentation:', ['Pea', 'China rose', 'Dianthus', 'Argemone'], 0, 'Ridge, 2 rows.', 'Placentation'],
        ['Fruit is developed from:', ['Ovule', 'Ovary', 'Stigma', 'Style'], 1, 'Mature ovary.', 'Fruit'],
        ['Fruit without fertilisation:', ['Drupe', 'Parthenocarpic', 'Legume', 'Berry'], 1, 'Parthenocarpic.', 'Fruit'],
        ['Mango and coconut are:', ['Berries', 'Drupes', 'Legumes', 'Capsules'], 1, 'Monocarpellary, superior ovary, 1-seeded.', 'Fruit'],
        ['Edible part of mango:', ['Epicarp', 'Mesocarp', 'Endocarp', 'Seed coat'], 1, 'Fleshy mesocarp.', 'Fruit'],
        ['Seed coat of dicot seed has:', ['Testa + tegmen', 'Aleurone + scutellum', 'Pericarp + endosperm', 'Cotyledons only'], 0, 'Two layers.', 'Seed'],
        ['Hilum is:', ['A pore', 'A scar', 'A cotyledon', 'A layer'], 1, 'Scar of attachment.', 'Seed'],
        ['Non-endospermous seeds:', ['Castor', 'Bean', 'Maize', 'Wheat'], 1, 'Bean, gram, pea.', 'Seed'],
        ['Shield-shaped cotyledon of maize:', ['Coleoptile', 'Scutellum', 'Aleurone', 'Testa'], 1, 'Scutellum.', 'Seed'],
        ['Protein-rich layer around endosperm:', ['Aleurone', 'Scutellum', 'Testa', 'Epicarp'], 0, 'Aleurone.', 'Seed'],
        ['Sheath of radicle in maize:', ['Coleoptile', 'Coleorhiza', 'Aleurone', 'Scutellum'], 1, 'Coleorhiza.', 'Seed'],
        ['Floral diagram shows mother axis by:', ['A dot', 'An arc', 'A bracket', 'A star'], 0, 'Dot on top.', 'Semi-technical'],
        ['G with a line below means:', ['Inferior ovary', 'Superior ovary', 'Bicarpellary', 'Apocarpous'], 1, 'G̲ = superior.', 'Semi-technical'],
        ['⊕ in floral formula indicates:', ['Zygomorphic', 'Actinomorphic', 'Unisexual', 'Perianth'], 1, '% = zygomorphic.', 'Semi-technical'],
        ['K(5) means:', ['5 free sepals', '5 united sepals', '5 petals', '5 stamens'], 1, 'Bracket = fusion.', 'Semi-technical'],
        ['Fabaceae floral formula:', ['⊕ ⚥ K(5) C(5) A5 G̲(2)', '% ⚥ K(5) C1+2+(2) A(9)+1 G̲₁', 'Br ⊕ ⚥ P(3+3) A3+3 G̲(3)', '⊕ ⚥ K2+2 C4 A2+4 G̲(2)'], 1, 'Pea family.', 'Families'],
        ['Solanaceae flower:', ['Zygomorphic', 'Actinomorphic', 'Asymmetric', 'Unisexual'], 1, 'Bisexual, actinomorphic.', 'Families'],
        ['Solanaceae ovary:', ['Inferior', 'Superior', 'Half inferior', 'Absent'], 1, 'Bilocular, axile.', 'Families'],
        ['Potato family:', ['Fabaceae', 'Solanaceae', 'Liliaceae', 'Poaceae'], 1, 'Solanaceae.', 'Families'],
        ['Liliaceae gynoecium:', ['Monocarpellary', 'Bicarpellary', 'Tricarpellary syncarpous', 'Apocarpous'], 2, 'G̲(3).', 'Families'],
        ['Colchicine is obtained from:', ['Aloe', 'Colchicum autumnale', 'Asparagus', 'Tulip'], 1, 'Liliaceae.', 'Families'],
        ['Fabaceae fruit and seed:', ['Berry, endospermic', 'Legume, non-endospermic', 'Capsule, endospermic', 'Cypsella, endospermic'], 1, 'Legume.', 'Families'],
        ['Tetradynamous stamens:', ['Fabaceae', 'Brassicaceae', 'Solanaceae', 'Liliaceae'], 1, '[Extra] 2+4.', 'Families'],
        ['Ray florets have:', ['Superior ovary', 'Inferior ovary', 'Half inferior ovary', 'No ovary'], 1, 'Epigynous in Asteraceae.', 'Families'],
        ['Cypsella is the fruit of:', ['Asteraceae', 'Poaceae', 'Fabaceae', 'Malvaceae'], 0, '[Extra] caryopsis = Poaceae.', 'Families']
      ];
      return Q.map(function (r, i) { return { id: 'q' + (i + 1), q: r[0], o: r[1], a: r[2], why: r[3], tag: r[4] }; });
    })(),

    ncertQs: [
      { q: '1. Modification of root kya hai? Banyan, turnip aur mangrove me kaun si modification?', a: 'Jab roots **absorption/conduction ke alawa** koi doosra kaam karne ke liye **shape aur structure badal** leti hain to ise **modification of root** kehte hain. **(a) Banyan:** **prop roots** (support). **(b) Turnip:** **tap root swollen** — **food storage**. **(c) Mangrove (Rhizophora):** **pneumatophores** — vertically upward roots, **respiration**.' },
      { q: '2. Justify: (i) Underground parts of a plant are not always roots. (ii) Flower is a modified shoot.', a: '**(i)** **Potato, ginger, turmeric, Colocasia** underground hain par **stems** hain — inme **nodes, internodes aur axillary buds (eyes)** hote hain; roots me ye nahi hote. **(ii)** Flower me **shoot apical meristem floral meristem** ban jaata hai; **internodes elongate nahi hote**, axis condensed; apex **leaves ki jagah floral appendages** successive nodes par banata hai.' },
      { q: '3. Pinnately compound leaf palmately compound leaf se kaise alag?', a: '**Pinnately compound:** leaflets **ek common axis = rachis** par (rachis = midrib ka representation) — **neem**. **Palmately compound:** leaflets **ek common point (petiole ke tip)** par — **silk cotton**. Dono me **bud petiole ke axil** me hoti hai, leaflets ke axil me nahi.' },
      { q: '4. Differentiate: (a) Racemose aur cymose inflorescence (b) Fibrous root aur adventitious root (c) Apocarpous aur syncarpous ovary.', a: '**(a)** Racemose: main axis grows, flowers **acropetal**, unlimited growth; Cymose: axis flower me terminate, **basipetal**, limited growth. **(b)** Fibrous: monocots me primary root short-lived, roots **stem ke base se** (wheat); Adventitious: **radicle ke alawa kisi bhi part se** (banyan, grass, Monstera). **(c)** Apocarpous: carpels **free** (lotus, rose); Syncarpous: carpels **fused** (mustard, tomato).' },
      { q: '5. Phyllotaxy ko examples ke saath samjhao.', a: '**Phyllotaxy = stem/branch par leaves ke arrangement ka pattern.** **Alternate** — har node par ek leaf (china rose, mustard, sunflower); **Opposite** — har node par do leaves saamne (Calotropis, guava); **Whorled** — node par >2 leaves whorl me (Alstonia).' },
      { q: '6. Define: aestivation, placentation, actinomorphic, zygomorphic, superior ovary, perigynous flower, epipetalous stamen.', a: '**Aestivation:** bud me sepals/petals ka arrangement (valvate, twisted, imbricate, vexillary). **Placentation:** ovary me ovules ki arrangement. **Actinomorphic:** radial symmetry (mustard). **Zygomorphic:** bilateral (pea). **Superior ovary:** gynoecium sabse upar, hypogynous flower. **Perigynous:** ovary beech me, baaki parts thalamus rim par, half-inferior (rose, plum). **Epipetalous:** stamens petals se attached (brinjal).' },
      { q: '7. Gram seed aur maize seed (V.S.) ke labelled diagram ka description.', a: '**Gram (dicot):** seed coat (testa, tegmen), hilum, micropyle, **2 cotyledons**, plumule, radicle; non-endospermic. **Maize (monocot):** seed coat + fruit wall fused, **aleurone layer**, **endosperm**, **scutellum**, **coleoptile (plumule)**, **coleorhiza (radicle)**, embryo ek end ke groove me. (Fig 5.18, 5.19 dekho.)' },
      { q: '8. Placentation ke types describe karo.', a: '**Marginal** — ventral suture ridge par 2 rows (pea). **Axile** — central axis, multilocular (china rose, tomato, lemon). **Parietal** — inner wall par, false septum (mustard, Argemone). **Free central** — central axis, septa absent (Dianthus, primrose). **Basal** — ovary ke base par single ovule (sunflower, marigold).' },
      { q: '9. Flower kya hai? Typical angiosperm flower ke parts.', a: 'Flower **angiosperms ki reproductive unit** hai (modified shoot). **4 whorls** thalamus par: **calyx (sepals), corolla (petals), androecium (stamens = filament + anther), gynoecium (carpels = stigma + style + ovary)**. Calyx+corolla **accessory**; androecium+gynoecium **reproductive**.' },
      { q: '10. Leaf modifications plants ki kaise madad karti hain?', a: '**Tendrils** (pea) — climbing/support; **spines** (cactus) — defence + water loss kam; **fleshy leaves** (onion, garlic) — food storage; **phyllode** (Australian acacia) — photosynthesis; **pitcher plant, Venus fly-trap** — insects ko pakadna.' },
      { q: '11. Inflorescence ke various forms describe karo.', a: '**Racemose** (main axis continues, acropetal; Fabaceae raceme) aur **cymose** (axis terminates in flower, basipetal; Solanum). Solitary flower tab banta hai jab shoot tip flower ban jaye. [Extra] Capitulum (Asteraceae), spikelets (Poaceae).' },
      { q: '12. Formula likho: actinomorphic, bisexual, hypogynous flower; 5 united sepals, 5 free petals, 5 free stamens, 2 united carpels, superior ovary, axile placentation.', a: '**⊕ ⚥ K(5) C5 A5 G̲(2)** — ⊕ actino, ⚥ bisexual, **K(5)** united sepals, **C5** free petals, **A5** free stamens, **G̲(2)** 2 fused carpels, underline = superior ovary.' },
      { q: '13. Thalamus par floral members ki insertion ke hisaab se arrangement describe karo.', a: '**Hypogynous** (gynoecium highest, ovary superior: mustard), **perigynous** (ovary centre, parts on rim, half inferior: rose, plum), **epigynous** (thalamus ovary ko enclose + fuse, inferior: guava, cucumber).' },
      { q: 'In-text: Root storage ke aur examples?', a: 'Radish, beet, asparagus (storage roots); sweet potato (adventitious). [Extra]' },
      { q: 'In-text: Stem aur root me farak kya hai?', a: 'Stem plumule se, **nodes/internodes/buds** wala; root radicle se, nodes nahi, root cap/root hair.' },
      { q: 'In-text: Pea aur bean flowers me kaun si aestivation?', a: '**Vexillary (papilionaceous):** standard > wings > keel.' }
    ],
    link: {
      intro: 'Morphology = paudhe ka **bahar ka structure**. NEET me marks wahan katte hain jahan ye **doosre chapters ke andar ke structure, function aur genetics** se judta hai: **root hair ↔ Anatomy/Transport**, **flower ↔ Sexual Reproduction**, **pea ↔ Mendel (Genetics)**, **modifications ↔ Evolution (homology–analogy) + Ecology**. Neeche har link ke saath **“yahan students miss karte hain”** wali lines aur socho-wale sawal hain.',
      chapters: [
        { emoji: '🔬', t: 'Anatomy of Flowering Plants (Ch 6)', c: '56,189,248', pts: [
          '**Root hair = epidermal cell ka outgrowth** (Morphology me region of maturation) → Anatomy me **epidermis, cortex, endodermis (Casparian strip), pericycle, xylem-phloem** ka pura path.',
          '**Venation** (reticulate/parallel) = bahar ka dikhna; andar **vascular bundles** ka arrangement (dicot vs monocot leaf/stem).',
          '**Stem ke node par leaf + axillary bud** → Anatomy me **vascular connection** (leaf trace). **Secondary growth** (woody stem) = “woody, dark brown” line ka andar ka karan.',
          '**Dicot vs monocot root/stem/leaf** — Morphology ke tap/fibrous aur reticulate/parallel ka internal version.'] },
        { emoji: '🧬', t: 'Principles of Inheritance and Variation (Class 12 Ch 4)', c: '244,63,94', pts: [
          '**Mendel ka pea = Pisum sativum (Fabaceae)** — **bisexual, self-pollinating flower** (isliye **emasculation** + bagging); 7 traits me **flower position (axial/terminal), pod shape/colour, seed shape/colour, stem height** — sab isi chapter ke parts hain.',
          '**Seed shape round/wrinkled**, **seed colour yellow/green** = **cotyledon/seed ke characters** (Step 18).',
          '**Anther dithecous (4 pollen sacs)** → gametes → Mendel ke laws; **carpel (stigma–style–ovary)** → ovules (female gametes).',
          '**Flowers ke genetics (Antirrhinum, Mirabilis)** me bhi 4 whorls wahi hain.'] },
        { emoji: '🌸', t: 'Sexual Reproduction in Flowering Plants (Class 12 Ch 2)', c: '236,72,153', pts: [
          '**Androecium → microsporangia**: dithecous anther = **tetrasporangiate** (4 pollen sacs); **gynoecium → ovule/megasporangium**. Placentation ka asar **ovule ki ginti** par (basal = 1 ovule).',
          '**Double fertilisation → endosperm** → **endospermic (castor, maize)** vs **non-endospermic (bean, pea)** seeds; **perisperm** (persistent nucellus).',
          '**Ovule → seed, ovary → fruit; parthenocarpy** (bina fertilisation, auxin se).',
          '**Embryo of monocot** (scutellum, epiblast, coleoptile/coleorhiza) = Step 19; **pollination agents** → bright petals (corolla).'] },
        { emoji: '🌍', t: 'Biological Classification / Plant Kingdom (Ch 2–3)', c: '34,197,94', pts: [
          '**Angiosperm = monocot vs dicot**: tap/fibrous, reticulate/parallel, **3/4–5 merous**, 1/2 cotyledon — Morphology ke terms hi **taxonomic characters** hain.',
          '**Family = floral characters par based** (K, C, A, G; **floral formula**) — Taxonomy chapter ke “family, genus, species” hierarchy ka practical version.',
          '**Fabaceae/Solanaceae/Liliaceae** ke economic uses → Plant diversity ke examples.'] },
        { emoji: '💧', t: 'Transport in Plants + Mineral Nutrition (Class 11)', c: '16,185,129', pts: [
          '**Root hairs ka absorption**: surface area ↑ → **water/mineral uptake** (osmosis, active transport); **mycorrhiza** root se milkar.',
          '**Fabaceae ki root nodules** → **biological nitrogen fixation** (Rhizobium) — “root with root nodules” line ka link.',
          '**Pneumatophores = aeration roots**; **stem/petiole** me **xylem + phloem** conduction — “conducts water, minerals, photosynthates” ka mechanism.'] },
        { emoji: '☀️', t: 'Photosynthesis in Higher Plants (Class 11)', c: '245,158,11', pts: [
          '**Leaf = main photosynthetic organ**; **lamina + veins** (vein = transport); **petiole fluttering** → cooling + fresh air (**gas exchange**).',
          '**Phyllode (Australian acacia), Opuntia stem, Euphorbia** — **modified organs jo photosynthesis karte hain** (C4/CAM xerophytes me).',
          '**Phyllotaxy** — **light capture** ke liye leaves ka arrangement (**mosaic**).'] },
        { emoji: '📈', t: 'Plant Growth and Development (Class 11)', c: '168,85,247', pts: [
          '**Root tip regions = growth phases**: **meristematic (division) → elongation (enlargement) → maturation (differentiation)** — Growth chapter ke **three phases of growth** ka exact example.',
          '**Tendril coiling = thigmotropism**; **seed germination**: radicle → root, plumule → shoot (coleoptile protects in maize).',
          '**Parthenocarpic fruit** auxins se; **flower = shoot apical meristem → floral meristem** (**vernalisation/photoperiodism** triggers).'] },
        { emoji: '🧪', t: 'Strategies for Food Production / Biotech (Class 12)', c: '244,63,94', pts: [
          '**Hybridisation** me **emasculation + bagging + pollination** — exactly Mendel/Morgan jaisa (Fig 5.2 type steps); **flower structure** ke bina breeding samajh nahi aati.',
          '**Vegetative propagation** (potato tuber, ginger rhizome, banana sucker, mint stolon) → **tissue culture / micropropagation**.',
          '**Economic importance of families**: pulses/oil (Fabaceae), potato-tomato (Solanaceae), onion-Aloe (Liliaceae), cotton (Malvaceae) → crop improvement.'] },
        { emoji: '🦎', t: 'Evolution + Organisms & Populations (Class 12)', c: '34,197,94', pts: [
          '**Homology**: thorn (Bougainvillea) ↔ tendril (Cucurbita) — **dono axillary buds**; **sweet potato ↔ turnip** (roots). **Analogy**: sweet potato (root) ↔ potato (stem); cactus spines ↔ Citrus thorn.',
          '**Adaptations (Ecology)**: xerophytes (Opuntia, spines), halophytes (**pneumatophores**), hydrophytes (**Pistia, Eichhornia**), climbers (tendrils).',
          '**Convergent evolution**: alag origin par same function (storage roots/stems; spines vs thorns).'] }
      ],
      hidden: [
        { t: 'Adventitious roots — “radicle ke alawa”', nc: 'Roots arise from parts of the plant other than the radicle (grass, Monstera, banyan).', why: 'Statement me “radicle se” aaya to galat; fibrous roots bhi **stem ke base se**, isliye NEET 2020 ne “base of the stem” se fibrous poocha.' },
        { t: 'Pneumatophores — oxygen ke liye', nc: 'Rhizophora: roots grow vertically upwards to get oxygen for respiration.', why: 'Photosynthesis/support likha ho to galat; “vertically upward” word exam me aata hai.' },
        { t: 'Axillary bud sirf petiole ke axil me', nc: 'Bud is present in the axil of petiole… but not in the axil of leaflets.', why: 'Compound leaf ke leaflets “branch” nahi — statement trap.' },
        { t: 'Shoot tip → flower = solitary', nc: 'When a shoot tip transforms into a flower, it is always solitary.', why: 'NEET 2023 Hard question isi line par: solitary flower ka matlab apex flower me badla.' },
        { t: 'Calyx+corolla accessory', nc: 'Calyx and corolla are accessory organs, androecium and gynoecium reproductive organs.', why: 'Sawal ulta bana ke poochte hain (“androecium accessory” = galat).' },
        { t: 'Perianth only when not distinct', nc: 'In flowers like lily, calyx and corolla are not distinct and are termed perianth.', why: 'Perianth ko “sab flowers me hota hai” samajhna galat; Liliaceae formula me P.' },
        { t: 'Epigynous = thalamus fused with ovary', nc: 'Margin of thalamus grows upward enclosing the ovary completely and getting fused with it.', why: 'Guava/cucumber **inferior** ovary; perigynous nahi (NEET 2023 match).' },
        { t: 'Drupe = monocarpellary superior, one-seeded', nc: 'Mango and coconut fruit is drupe, from monocarpellary superior ovaries and one-seeded.', why: 'Coconut ka mesocarp **fibrous**; edible = **endosperm** (NEET 2017).' },
        { t: 'Orchids non-endospermic monocot', nc: 'Monocot seeds generally endospermic but some, as in orchids, are non-endospermic.', why: '“All monocots endospermic” statement galat.' },
        { t: 'Maize seed coat fused with fruit wall', nc: 'In maize the seed coat is membranous and generally fused with the fruit wall.', why: 'Isliye maize grain = caryopsis; aleurone ka question yahin se.' },
        { t: 'Floral diagram me mother axis dot', nc: 'The position of the mother axis is represented by a dot on the top of the floral diagram.', why: 'NEET 2025 statement-types; calyx outermost, gynoecium centre.' },
        { t: 'Bracket = fusion; line = adhesion', nc: 'Fusion is indicated by enclosing figures within bracket and adhesion by a line above symbols.', why: 'K(5) vs K5 (NEET ke options ka farak); epipetalous ka arc.' },
        { t: 'Fabaceae “Papilionoideae” — Leguminosae ki subfamily', nc: 'Family was earlier called Papilionoideae, a subfamily of Leguminosae.', why: 'Family ke old/new naam wale statements.' },
        { t: 'Solanaceae: bicarpellary obliquely placed', nc: 'Gynoecium bicarpellary obliquely placed, syncarpous; ovary superior, bilocular; axile.', why: 'AIPMT 2006 “oblique septa” question; Re-NEET 2026 “ovary inferior” trap.' }
      ],
      think: [
        { q: 'Sweet potato aur potato dono underground food store karte hain — phir bhi ek root, ek stem kyun?', a: 'Potato me **nodes aur axillary buds (eyes)** hain → **stem**. Sweet potato me **nahi** → **adventitious root**. Function same, origin alag → **analogous**.' },
        { q: 'Racemose me axis “grow karta rehta hai” — iska seedha result kya?', a: '**Acropetal succession**: naye flowers apex par; unlimited growth. Cymose me axis flower me khatam → limited growth, basipetal.' },
        { q: 'Pea ka flower zygomorphic kyun hai aur uska aestivation vexillary kyun?', a: '5 petals **alag size/shape** (standard, wings, keel) → sirf **ek vertical plane** se symmetric → zygomorphic; aur **standard > wings > keel** overlap = **vexillary**.' },
        { q: 'Mustard ovary “one-chambered” hai par do chambers dikhte hain — kyun?', a: '**Parietal placentation**: ovules wall par, aur **false septum** ban jaata hai → **two-chambered** dikhta hai (Brassicaceae).' },
        { q: 'Guava aur cucumber ka ovary inferior kyun?', a: '**Epigynous**: thalamus margin upar badh kar **ovary ko enclose + fuse**; baaki parts ovary ke upar → ovary niche = **inferior**.' },
        { q: 'Coconut ka “paani” aur “malai” morphologically kya hain?', a: 'Dono **endosperm** — paani = **free nuclear endosperm (liquid)**, malai = **cellular endosperm**. Fruit = **drupe** (mesocarp fibrous).' },
        { q: 'NCERT: “Can you give some more such examples?” — root storage ke aur examples?', a: 'Radish, beet (tap root); asparagus (Fig 5.5); sweet potato (adventitious).' },
        { q: 'Maize grain ko “seed” bolna kitna sahi?', a: 'Seed coat **fruit wall se fused** → asal me **grain = caryopsis (fruit)**; andar seed. Isliye aleurone, scutellum seed parts, par pericarp fruit part.' }
      ],
      wow: [
        'Ek **banyan tree** ki **prop roots** itni ho sakti hain ki ek tree poora jungle jaisa lagta hai — Kolkata ka Great Banyan lagbhag 3,000 prop roots ke saath ~3.5 acre me phaila hai. [Extra]',
        '**Venus fly-trap** ke leaf-lobes touch ke baad ek second se bhi kam me band ho sakte hain — modified leaf ka kamaal. [Extra]',
        '**Pea tendrils** touch milte hi coil karte hain (**thigmotropism**) — Mendel ka pea apne hi support ko pakadta tha.',
        '**Rhizophora** (mangrove) ki **pneumatophores** mud me oxygen na hone par “snorkel” ki tarah kaam karti hain.',
        '**Banana** typically **parthenocarpic** hai — bina fertilisation ke fruit; isliye seedless. [Extra]',
        '**Potato ki “eyes”** = axillary buds — ek tuber ko tukdo me kaat kar naya paudha ugaya ja sakta hai.',
        '**Coconut** ka **liquid endosperm** dunia ke sabse bade single-cell(nuclear) endosperm examples me se hai (free-nuclear). [Extra]'
      ]
    },
    anims: []
  };

  /* ------------------------------------------------------------------ PYQ (verified sources) */
  (function () {
    var T = {
      R: 'Root (types, regions, modifications)', S: 'Stem & leaf (modifications, phyllotaxy)', I: 'Inflorescence & flower basics',
      P: 'Symmetry & position of floral parts', A: 'Aestivation', E: 'Androecium & gynoecium', L: 'Placentation',
      F: 'Fruit & seed', M: 'Floral formula & families'
    };
    var COL = { R: '34,197,94', S: '245,158,11', I: '168,85,247', P: '16,185,129', A: '236,72,153', E: '244,63,94', L: '250,204,21', F: '56,189,248', M: '244,63,94' };
    var R = [
      ['Re-NEET 2026', 'Phyllotaxy is the pattern of arrangement of ____.', ['sepals', 'leaves', 'flowers', 'fruits'], 1, 'Phyllotaxy = stem/branch par **leaves** ka arrangement (alternate, opposite, whorled).', 'S'],
      ['Re-NEET 2026', 'Match List-I with List-II. A Marginal placentation · B Axile placentation · C Parietal placentation · D Free central placentation — I Argemone · II Tomato · III Primrose · IV Pea', ['A-IV, B-II, C-I, D-III', 'A-II, B-IV, C-I, D-III', 'A-IV, B-II, C-III, D-I', 'A-IV, B-III, C-I, D-II'], 0, 'Marginal–**Pea**, Axile–**Tomato**, Parietal–**Argemone**, Free central–**Primrose**.', 'L'],
      ['Re-NEET 2026', 'Characteristic features of Solanaceae: (a) Flowers bisexual and actinomorphic (b) Calyx five sepals, united (c) Androecium five stamens, epipetalous (d) Ovary is inferior', ['(b), (c) and (d) only', '(a), (b) and (c) only', '(d) only', '(a) and (b) only'], 1, '(a), (b), (c) NCERT lines; **(d) galat** — ovary **superior**, bicarpellary, axile.', 'M'],
      ['NEET 2026 (3 May, cancelled)', 'In angiosperms, root hairs arise from which one of the following regions of the root?', ['The root cap zone', 'The region of meristematic activity', 'The region of elongation', 'The region of maturation'], 3, 'Epidermal cells of the **region of maturation** → root hairs.', 'R'],
      ['NEET 2026 (3 May, cancelled)', 'In racemose inflorescence, ____.', ['the main axis terminates in a flower', 'flowers are solitary', 'the growth is limited', 'flowers are borne in an acropetal succession'], 3, 'Racemose: axis grows continuously, flowers **acropetal**; (a),(c) cymose ki lines.', 'I'],
      ['NEET 2026 (3 May, cancelled)', 'Match List I (Placentation) with List II (Example): A Marginal · B Axile · C Parietal · D Basal — I Mustard · II Pea · III Marigold · IV Lemon', ['A-II, B-IV, C-I, D-III', 'A-I, B-III, C-II, D-IV', 'A-III, B-I, C-IV, D-II', 'A-IV, B-II, C-I, D-III'], 0, 'Marginal–**Pea (II)**, Axile–**Lemon (IV)**, Parietal–**Mustard (I)**, Basal–**Marigold (III)**.', 'L'],
      ['NEET 2025', 'Which of the following is an example of a zygomorphic flower?', ['Pea', 'Chilli', 'Petunia', 'Datura'], 0, '**Pea** zygomorphic; chilli, petunia (Solanaceae) aur datura actinomorphic.', 'P'],
      ['NEET 2025', 'Statement I: In a floral formula ⊕ stands for zygomorphic nature of the flower and G̲ stands for inferior ovary. Statement II: In a floral formula ⊕ stands for actinomorphic nature of the flower and G̲ stands for superior ovary.', ['Statement I is correct but Statement II is incorrect', 'Statement I is incorrect but Statement II is correct', 'Both Statement I and Statement II are correct', 'Both Statement I and Statement II are incorrect'], 1, '⊕ = actinomorphic; **G̲ = superior** (Ḡ = inferior). Statement I galat.', 'M'],
      ['NEET 2025', 'In the seeds of cereals, the outer covering of endosperm separates the embryo by a protein-rich layer called:', ['Integument', 'Aleurone layer', 'Coleoptile', 'Coleorhiza'], 1, '**Aleurone layer** — proteinous layer; coleoptile/coleorhiza = sheaths of plumule/radicle.', 'F'],
      ['NEET 2025', 'Match List-I with List-II. A Scutellum · B Non-albuminous seeds · C Epiblast · D Perisperm — I Remnants of persistent nucellus · II Cotyledon of monocot seed · III Groundnut, bean, gram, pea · IV Rudimentary second cotyledon of grass embryo (List-II text solution se reconstruct)', ['A-IV, B-III, C-I, D-II', 'A-II, B-IV, C-III, D-I', 'A-II, B-III, C-IV, D-I', 'A-IV, B-III, C-II, D-I'], 2, 'Scutellum = **monocot cotyledon (II)**; non-albuminous = **groundnut, bean, pea (III)**; epiblast = **vestigial cotyledon (IV)**; perisperm = **persistent nucellus (I)**.', 'F'],
      ['NEET 2024 Re-exam', 'Match List-I with List-II: (A) Vexillary aestivation (B) Epipetalous stamens (C) Epiphyllous stamens (D) Perigynous flower — (I) Brinjal (II) Peach (III) Pea (IV) Lily', ['A-III, B-I, C-IV, D-II', 'A-III, B-IV, C-I, D-II', 'A-III, B-II, C-I, D-IV', 'A-II, B-I, C-IV, D-III'], 0, 'Vexillary–**Pea**, epipetalous–**Brinjal**, epiphyllous–**Lily**, perigynous–**Peach**.', 'A'],
      ['NEET 2024 Re-exam', 'Match: (A) China rose (B) Mustard (C) Primrose (D) Marigold — (I) Free central (II) Basal (III) Axile (IV) Parietal', ['A-IV, B-III, C-II, D-I', 'A-II, B-III, C-IV, D-I', 'A-III, B-IV, C-I, D-II', 'A-III, B-IV, C-II, D-I'], 2, 'China rose–**axile**, mustard–**parietal**, primrose–**free central**, marigold–**basal**.', 'L'],
      ['NEET 2024 Re-exam', 'Which examples show monocarpellary, unilocular ovary with many ovules? A. Sesbania B. Brinjal C. Indigofera D. Tobacco E. Asparagus', ['B and E only', 'C, D and E only', 'A, B and D only', 'A and C only'], 3, 'Fabaceae (**Sesbania, Indigofera**) = monocarpellary, unilocular, many ovules; brinjal/tobacco bicarpellary bilocular; asparagus tricarpellary.', 'E'],
      ['NEET 2024', 'Which of the following is an example of actinomorphic flower?', ['Datura', 'Cassia', 'Pisum', 'Sesbania'], 0, '**Datura** actinomorphic; Cassia, Pisum, Sesbania zygomorphic.', 'P'],
      ['NEET 2024', 'Match List I with List II: A Rose · B Pea · C Cotton · D Mango — I Twisted aestivation · II Perigynous flower · III Drupe · IV Marginal placentation', ['A-II, B-IV, C-I, D-III', 'A-I, B-II, C-III, D-IV', 'A-IV, B-III, C-II, D-I', 'A-II, B-III, C-IV, D-I'], 0, 'Rose–**perigynous**, pea–**marginal**, cotton–**twisted**, mango–**drupe**.', 'L'],
      ['NEET 2024', 'Match (Types of stamens): A Monoadelphous · B Diadelphous · C Polyadelphous · D Epiphyllous — I Citrus · II Pea · III Lily · IV China-rose', ['A-IV, B-II, C-I, D-III', 'A-IV, B-I, C-II, D-III', 'A-I, B-II, C-IV, D-III', 'A-III, B-I, C-IV, D-II'], 0, 'Mono–**china rose**, di–**pea**, poly–**citrus**, epiphyllous–**lily**.', 'E'],
      ['NEET 2024', 'Match: A Polyadelphous · B Syncarpous · C Staminode · D Epipetalous — I Citrus · II Sterile stamen · III Brinjal · IV Fused carpels (List-II text solution se reconstruct)', ['A-I, B-IV, C-II, D-III', 'A-II, B-I, C-III, D-IV', 'A-II, B-III, C-I, D-IV', 'A-I, B-II, C-IV, D-III'], 0, 'Polyadelphous–**Citrus**, syncarpous–**fused carpels**, staminode–**sterile stamen**, epipetalous–**brinjal**.', 'E'],
      ['NEET 2023 Manipur', 'In Calotropis, aestivation is:', ['Valvate', 'Vexillary', 'Imbricate', 'Twisted'], 0, '**Valvate** — Calotropis.', 'A'],
      ['NEET 2023 Manipur', 'In a pea flower, five petals — one posterior, two lateral, two anterior — are named respectively:', ['Keel, Wings and Standard', 'Vexillum, Keel and Standard', 'Keel, Standard and Carina', 'Standard, Wings and Keel'], 3, '**Standard (posterior), Wings (lateral), Keel (anterior)**.', 'A'],
      ['NEET 2023 Manipur', 'Match: (A) Zygomorphic (B) Hypogynous (C) Perigynous (D) Epigynous — (I) Mustard (II) Plum (III) Cassia (IV) Cucumber', ['(A)-(I), (B)-(II), (C)-(IV), (D)-(III)', '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)', '(A)-(IV), (B)-(I), (C)-(III), (D)-(II)', '(A)-(III), (B)-(I), (C)-(II), (D)-(IV)'], 3, 'Zygomorphic–**Cassia**, hypogynous–**mustard**, perigynous–**plum**, epigynous–**cucumber**.', 'P'],
      ['NEET 2023', 'Family Fabaceae differs from Solanaceae and Liliaceae. Characteristics of stamens specific to Fabaceae but not found in Solanaceae or Liliaceae:', ['Polyadelphous and epipetalous stamens', 'Monoadelphous and monothecous anthers', 'Epiphyllous and dithecous anthers', 'Diadelphous and dithecous anthers'], 3, 'Fabaceae = **diadelphous**; Solanaceae epipetalous; Liliaceae epiphyllous. Anthers dithecous sab me.', 'E'],
      ['NEET 2023', 'Assertion A: A flower is a modified shoot wherein the shoot apical meristem changes to floral meristem. Reason R: Internodes of the shoot get condensed and the apex produces floral appendages laterally at successive nodes instead of leaves.', ['Both A and R true but R is NOT the correct explanation of A', 'A is true but R is false', 'A is false but R is true', 'Both A and R true and R is the correct explanation of A'], 3, 'NCERT 5.4 — **condensed internodes** hi “modified shoot” ka explanation hai.', 'I'],
      ['NEET 2023', 'Axile placentation is observed in:', ['China rose, Beans and Lupin', 'Tomato, Dianthus and Pea', 'China rose, Petunia and Lemon', 'Mustard, Cucumber and Primrose'], 2, 'Beans/Lupin/Pea = marginal; Dianthus, primrose = free central; mustard, cucumber = parietal.', 'L'],
      ['NEET 2022', 'Identify the correct set of statements: (a) leaflets are modified into pointed hard thorns in Citrus and Bougainvillea (b) axillary buds form slender and spirally coiled tendrils in cucumber and pumpkin (c) stem is flattened and fleshy in Opuntia and modified to perform the function of leaves (d) Rhizophora shows vertically upward growing roots that help to get oxygen for respiration (e) subaerially growing stems in grasses and strawberry help in vegetative propagation', ['(b) and (c) only', '(a) and (d) only', '(b), (c), (d) and (e) only', '(a), (b), (d) and (e) only'], 2, '(a) galat — thorns **stem (axillary bud)** ke modification hain, leaflets ke nahi.', 'S'],
      ['NEET 2022', 'Which one of the following plants shows vexillary aestivation and diadelphous stamens?', ['Colchicum autumnale', 'Pisum sativum', 'Allium cepa', 'Solanum nigrum'], 1, '**Pisum sativum** (Fabaceae).', 'A'],
      ['NEET 2022', 'The flowers are zygomorphic in: (a) Mustard (b) Gulmohar (c) Cassia (d) Datura (e) Chilly', ['(a), (b) and (c) only', '(b), (c) only', '(d), (e) only', '(c), (d), (e) only'], 1, 'Gulmohar, Cassia zygomorphic; mustard, datura, chilli actinomorphic.', 'P'],
      ['NEET 2021', 'Diadelphous stamens are found in:', ['China rose', 'Citrus', 'Pea', 'China rose and citrus'], 2, '**Pea** (9)+1.', 'E'],
      ['NEET 2020', 'The roots that originate from the base of the stem are:', ['Fibrous roots', 'Primary roots', 'Prop roots', 'Lateral roots'], 0, 'Fibrous roots stem ke base se.', 'R'],
      ['NEET 2020', 'Ray florets have:', ['inferior ovary', 'superior ovary', 'hypogynous ovary', 'half inferior ovary'], 0, 'Asteraceae — epigynous, **inferior ovary**.', 'P'],
      ['NEET 2020', 'The ovary is half inferior in:', ['Brinjal', 'Mustard', 'Sunflower', 'Plum'], 3, 'Perigynous → **plum** (rose, peach).', 'P'],
      ['NEET 2019', 'Placentation, in which ovules develop on the inner wall of the ovary or in peripheral part, is:', ['Basal', 'Axile', 'Parietal', 'Free central'], 2, 'NCERT line — **parietal**.', 'L'],
      ['NEET 2018', 'Pneumatophores occur in:', ['Carnivorous plants', 'Free-floating hydrophytes', 'Halophytes', 'Submerged hydrophytes'], 2, 'Mangrove/halophytes — respiration.', 'R'],
      ['NEET 2018', 'Sweet potato is a modified:', ['Tap root', 'Adventitious root', 'Stem', 'Rhizome'], 1, 'Adventitious storage root.', 'R'],
      ['NEET 2017', 'In Bougainvillea thorns are the modifications of:', ['Stipules', 'Adventitious root', 'Stem', 'Leaf'], 2, 'Axillary bud → stem thorn.', 'S'],
      ['NEET 2017', 'The morphological nature of the edible part of coconut is:', ['Perisperm', 'Cotyledon', 'Endosperm', 'Pericarp'], 2, 'Endosperm (cellular + free nuclear).', 'F'],
      ['NEET 2017', 'Root hairs develop from the region of:', ['Maturation', 'Elongation', 'Root cap', 'Meristematic activity'], 0, 'Region of maturation.', 'R'],
      ['NEET 2017', 'Plants which produce characteristic pneumatophores and show vivipary belong to:', ['Mesophytes', 'Halophytes', 'Psammophytes', 'Hydrophytes'], 1, 'Mangrove = halophytes.', 'R'],
      ['NEET 2017', 'Coconut fruit is a:', ['Drupe', 'Berry', 'Nut', 'Capsule'], 0, 'Monocarpellary superior ovary, 1-seeded, fibrous mesocarp.', 'F'],
      ['NEET 2017 (Gujarati)', 'In roots, absorption of water and minerals mostly occurs in the:', ['Region of elongation', 'Region of maturation', 'Meristematic region', 'Root cap'], 1, 'Root hairs → maturation zone.', 'R'],
      ['NEET 2017 (Gujarati)', 'Tetradynamous stamens are characteristic of:', ['Solanaceae', 'Fabaceae', 'Liliaceae', 'Brassicaceae'], 3, '[Extra] 4 long + 2 short = Brassicaceae.', 'M'],
      ['NEET 2017 (Gujarati)', 'Opposite type of phyllotaxy is not present in:', ['Guava', 'Calotropis', 'Mint', 'Mango'], 3, 'Mango **alternate**.', 'S'],
      ['NEET 2016 Phase 2', 'The term ‘polyadelphous’ is related to:', ['gynoecium', 'androecium', 'corolla', 'calyx'], 1, 'Stamens in >2 bundles (Citrus).', 'E'],
      ['NEET 2016 Phase 2', 'Radial symmetry is found in the flowers of:', ['Brassica', 'Trifolium', 'Pisum', 'Cassia'], 0, 'Brassica actinomorphic.', 'P'],
      ['NEET 2016 Phase 2', 'Free-central placentation is found in:', ['Dianthus', 'Argemone', 'Brassica', 'Citrus'], 0, 'Dianthus, primrose.', 'L'],
      ['NEET 2016 Phase 2', 'Match: a. Pistils fused together · b. Formation of gametes · c. Hyphae of higher Ascomycetes · d. Unisexual female flower — (i) Gametogenesis (ii) Pistillate (iii) Syncarpous (iv) Dikaryotic', ['a-(iv), b-(iii), c-(i), d-(ii)', 'a-(ii), b-(i), c-(iv), d-(iii)', 'a-(i), b-(ii), c-(iv), d-(iii)', 'a-(iii), b-(i), c-(iv), d-(ii)'], 3, 'Fused pistils = syncarpous; female flower = pistillate.', 'E'],
      ['NEET 2016 Phase 1', 'The standard petal of a papilionaceous corolla is also called:', ['Carina', 'Pappus', 'Vexillum', 'Corona'], 2, 'Standard = vexillum; keel = carina.', 'A'],
      ['NEET 2016 Phase 1', 'Tricarpellary, syncarpous gynoecium is found in flowers of:', ['Liliaceae', 'Solanaceae', 'Fabaceae', 'Poaceae'], 0, 'Liliaceae G̲(3).', 'M'],
      ['NEET 2016 Phase 1', 'Which of the following is not a stem modification?', ['Pitcher of Nepenthes', 'Thorns of citrus', 'Tendrils of cucumber', 'Flattened structures of Opuntia'], 0, 'Pitcher = leaf.', 'S'],
      ['NEET 2016 Phase 1', 'Cotyledon of maize grain is called:', ['Coleoptile', 'Scutellum', 'Plumule', 'Coleorhiza'], 1, 'Scutellum.', 'F'],
      ['AIPMT 2015', 'Leaves become modified into spines in:', ['Silk Cotton', 'Opuntia', 'Pea', 'Onion'], 1, 'Cactus (Opuntia) spines = leaves.', 'S'],
      ['AIPMT 2015', 'The hilum is a scar on the:', ['seed, where micropyle was present', 'seed, where funicle was attached', 'fruit, where it was attached to pedicel', 'fruit, where style was present'], 1, 'NCERT: scar through which developing seed was attached (funicle).', 'F'],
      ['AIPMT 2015', 'Keel is the characteristic feature of flower of:', ['Tomato', 'Tulip', 'Indigofera', 'Aloe'], 2, 'Papilionaceous (Fabaceae).', 'A'],
      ['AIPMT 2015', 'Perigynous flowers are found in:', ['Rose', 'Guava', 'Cucumber', 'China rose'], 0, 'Rose, plum, peach.', 'P'],
      ['AIPMT 2014', 'An example of edible underground stem is:', ['Groundnut', 'Sweet potato', 'Potato', 'Carrot'], 2, 'Potato = stem tuber.', 'S'],
      ['AIPMT 2014', 'Which one of the following statements is correct?', ['Mango is a parthenocarpic fruit', 'A proteinaceous aleurone layer is present in maize grain', 'A sterile pistil is called a staminode', 'The seed in grasses is not endospermic'], 1, 'Aleurone — proteinous layer; staminode = sterile **stamen**; grasses endospermic.', 'F'],
      ['AIPMT 2014', 'When the margins of sepals or petals overlap one another without any particular direction, the condition is termed:', ['Imbricate', 'Twisted', 'Valvate', 'Vexillary'], 0, 'Imbricate (Cassia, gulmohur).', 'A'],
      ['AIPMT 2014', 'Non-albuminous seed is produced in:', ['Castor', 'Wheat', 'Pea', 'Maize'], 2, 'Pea (bean, gram) non-endospermous.', 'F'],
      ['NEET 2013', 'In china rose the flowers are:', ['Actinomorphic, hypogynous with twisted aestivation', 'Actinomorphic, epigynous with valvate aestivation', 'Zygomorphic, hypogynous with imbricate aestivation', 'Zygomorphic, epigynous with twisted aestivation'], 0, 'China rose: actinomorphic, hypogynous, **twisted**.', 'P'],
      ['AIPMT 2012 Mains', 'How many plants have marginal placentation? Mustard, Gram, Tulip, Asparagus, Arhar, Sun hemp, Chilli, Colchicum, Onion, Moong, Pea, Tobacco, Lupin.', ['Four', 'Five', 'Six', 'Three'], 2, 'Gram, Arhar, Sunhemp, Moong, Pea, Lupin (Fabaceae) = **6**.', 'L'],
      ['AIPMT 2012', 'The gynoecium consists of many free pistils in flowers of:', ['Michelia', 'Aloe', 'Tomato', 'Papaver'], 0, '[Extra] Michelia = apocarpous.', 'E'],
      ['AIPMT 2012', 'Phyllode is present in:', ['Opuntia', 'Asparagus', 'Euphorbia', 'Australian Acacia'], 3, 'Phyllode = expanded petiole.', 'S'],
      ['AIPMT 2012', 'Vexillary aestivation is characteristic of the family:', ['Brassicaceae', 'Fabaceae', 'Asteraceae', 'Solanaceae'], 1, 'Pea family.', 'A'],
      ['AIPMT 2012', 'Cymose inflorescence is present in:', ['Brassica', 'Solanum', 'Sesbania', 'Trifolium'], 1, 'Solanum (Solanaceae).', 'I'],
      ['AIPMT 2012', 'Placentation in tomato and lemon is:', ['Axile', 'Parietal', 'Free central', 'Marginal'], 0, 'Axile.', 'L'],
      ['AIPMT 2011 Mains', 'Whorled simple leaves with reticulate venation are present in:', ['China Rose', 'Alstonia', 'Calotropis', 'Neem'], 1, 'Alstonia — whorled.', 'S'],
      ['AIPMT 2011 Mains', 'Sweet potato is homologous to:', ['Ginger', 'Turnip', 'Potato', 'Colocasia'], 1, 'Dono modified roots.', 'R'],
      ['AIPMT 2011', 'The “eyes” of the potato tuber are:', ['Axillary buds', 'Root buds', 'Flower buds', 'Shoot buds'], 0, 'Potato = stem; eyes = axillary buds.', 'S'],
      ['AIPMT 2011', 'Which one of the following statements is correct?', ['Flower of tulip is a modified shoot', 'In tomato, fruit is a capsule', 'Seeds of orchids have oil-rich endosperms', 'Placentation in primrose is basal'], 0, 'Tomato berry; orchid seeds non-endospermic; primrose free central.', 'I'],
      ['AIPMT 2011', 'A drupe develops in:', ['Tomato', 'Mango', 'Wheat', 'Pea'], 1, 'Mango drupe.', 'F'],
      ['AIPMT 2011', 'The ovary is half inferior in flowers of:', ['Guava', 'Peach', 'Cucumber', 'Cotton'], 1, 'Perigynous — peach.', 'P'],
      ['AIPMT 2011', 'Flowers are zygomorphic in:', ['Datura', 'Mustard', 'Gulmohur', 'Tomato'], 2, 'Gulmohur (Fabaceae).', 'P'],
      ['AIPMT 2010 Mains', 'A xerophytic plant in which the stem is modified into the flat green and succulent structure:', ['Opuntia', 'Casuarina', 'Hydrilla', 'Acacia'], 0, 'Opuntia.', 'S'],
      ['AIPMT 2010 Mains', 'Statements: (A) In vexillary aestivation the large posterior petal is standard, two lateral wings and two small anterior keel (B) Floral formula for Liliaceae is ⊕ ⚥ P₃₊₃ A₃₊₃ G̲₃ (C) In pea flower the stamens are monadelphous (D) Floral formula for Solanaceae is ⊕ ⚥ K₍₃₎ C₍₃₎ A₍₄₎ G̲₍₂₎. The correct statements are:', ['(A) and (C)', '(A) and (B)', '(B) and (C)', '(C) and (D)'], 1, 'Pea **diadelphous** (C galat); Solanaceae K(5) C(5) A5 (D galat).', 'M'],
      ['AIPMT 2010', 'The scutellum observed in a grain of wheat or maize is comparable to which part of the seed in other monocotyledons?', ['Plumule', 'Cotyledon', 'Endosperm', 'Aleurone layer'], 1, 'Scutellum = cotyledon.', 'F'],
      ['AIPMT 2010', 'In unilocular ovary with a single ovule the placentation is:', ['Axile', 'Marginal', 'Basal', 'Free Central'], 2, 'Basal (sunflower, marigold).', 'L'],
      ['AIPMT 2010', 'The technical term used for the androecium in a flower of China rose is:', ['Polyadelphous', 'Monadelphous', 'Diadelphous', 'Polyandrous'], 1, 'Monoadelphous.', 'E'],
      ['AIPMT 2010', 'Ovary is half-inferior in the flowers of:', ['Cucumber', 'Guava', 'Plum', 'Brinjal'], 2, 'Plum (perigynous).', 'P'],
      ['AIPMT 2010', 'Keel is characteristic of the flowers of:', ['Bean', 'Gulmohur', 'Cassia', 'Calotropis'], 0, 'Papilionaceous bean.', 'A'],
      ['AIPMT 2009', 'The floral formula ⊕ ⚥ K(5) C(5) A5 G̲(2) is that of:', ['Soybean', 'Sunnhemp', 'Tobacco', 'Tulip'], 2, 'Tobacco (Solanaceae).', 'M'],
      ['AIPMT 2009', 'An example of axile placentation is:', ['Dianthus', 'Lemon', 'Marigold', 'Argemone'], 1, 'Lemon.', 'L'],
      ['AIPMT 2008', 'Dry indehiscent single-seeded fruit formed from bicarpellary syncarpous inferior ovary is:', ['Cremocarp', 'Caryopsis', 'Cypsela', 'Berry'], 2, '[Extra] Cypsela — Asteraceae.', 'F'],
      ['AIPMT 2006', 'What type of placentation is seen in sweet pea?', ['Basal', 'Axile', 'Free central', 'Marginal'], 3, 'Marginal (Fabaceae).', 'L'],
      ['AIPMT 2006', 'Pentamerous, actinomorphic flowers, bicarpellary ovary with oblique septa, and fruit a capsule or berry are characteristic features of:', ['Asteraceae', 'Brassicaceae', 'Solanaceae', 'Liliaceae'], 2, 'Solanaceae (ovary obliquely placed).', 'M']
    ];
    var list = R.map(function (r, i) { return { id: 'p' + (i + 1), y: r[0], q: r[1], o: r[2], a: r[3], why: r[4], tag: T[r[5]] }; });
    var cnt = {}; list.forEach(function (x) { cnt[x.tag] = (cnt[x.tag] || 0) + 1; });
    var NOTES = {};
    NOTES[T.R] = 'Root hairs = maturation (2017, 2026), fibrous (2020), pneumatophores (2017, 2018), sweet potato (2018).';
    NOTES[T.S] = 'Bougainvillea thorn, cactus spines, phyllode, opposite phyllotaxy (mango trap), Re-NEET 2026 phyllotaxy.';
    NOTES[T.I] = 'Racemose acropetal (2026), flower = modified shoot (2023), cymose = Solanum.';
    NOTES[T.P] = 'Zygomorphic: pea (2025), gulmohar/Cassia (2022); actinomorphic: Datura (2024); half inferior: plum; ray florets inferior; hypo/peri/epi match.';
    NOTES[T.A] = 'Calotropis valvate, vexillary = pea, imbricate, standard–wings–keel, keel in Indigofera/bean.';
    NOTES[T.E] = 'Adelphy (mono/di/poly), epipetalous brinjal, epiphyllous lily, Fabaceae diadelphous+dithecous (2023), staminode, monocarpellary ovary (2024 Re).';
    NOTES[T.L] = 'Sabse repeat: 2026, Re-NEET 2026, 2024 Re, 2024, 2023, 2019, 2016 — marginal/axile/parietal/free central/basal + examples.';
    NOTES[T.F] = 'Aleurone, scutellum, epiblast, non-albuminous seeds (2025), coconut drupe/endosperm (2017), hilum.';
    NOTES[T.M] = 'Solanaceae (3 blueprint Qs): features (Re-NEET 2026), formula, floral diagram; ⊕/G̲ symbols (2025); tetradynamous Brassicaceae.';
    var analysis = Object.keys(T).map(function (k) { return { tag: T[k], n: cnt[T[k]] || 0, c: COL[k], note: NOTES[T[k]] || '' }; }).sort(function (a, b) { return b.n - a.n; });
    CH.pyq = {
      source: 'Sources: **RankUp** (97 NEET + AIPMT questions, 2005–2026, text + options), **EduRev** “NEET PYQ 2016–26: Morphology of Flowering Plants” (answers + solutions, NEET 2025/2024/2023/2026), aur **aapka PW Botany Blueprint screenshot** (year-wise topic counts). Answers NCERT lines se verify kiye; image-wale questions (NEET 2026 floral-formula, 2024 perigynous diagram, 2024 radicle diagram, 2021 formula-match, 2022 floral diagram) yahan MCQ nahi bane — unke concepts Step 20–22 aur floral-formula animation me covered hain. “List-II text solution se reconstruct” likha sawalon ki List-II official paper se nahi balki solution se rebuild hai.',
      marked: [],
      list: list,
      analysis: analysis,
      patterns: [
        '**PW blueprint (2020–2026): 27 Qs — Easy 11, Medium 10, Hard 6**; har saal 3–5 (2024: 5). Solanaceae (3) aur Placentation (3) sabse zyada.',
        '**Latest papers (2026 + Re-NEET 2026):** root hairs (maturation), racemose acropetal, placentation match ×2, Solanaceae features, phyllotaxy — yani **ek-ek NCERT line**.',
        '**Match-the-list ab dominant**: placentation, aestivation, stamens (adelphy), symmetry/position — **example + term** pair pakka rakho.',
        '**Hard questions ke patterns:** Brassicaceae/Poaceae families (2021), solitary flower (2023), fruit types (2024), floral formula decoding (2025).',
        '**Traps:** ⊕ vs %, G̲ vs Ḡ; guava (epigynous) vs plum (perigynous); Dianthus (free central) vs pea (marginal); mango alternate; Solanaceae ovary superior; coconut edible = endosperm.'
      ],
      note: 'Count ' + list.length + ' Qs (online sources me jitne text-complete mile). Official NTA count nahi. Syllabus se bahar ke purane sawal (composite/aggregate fruits, aril, vegetative propagation, caruncle) maine hata diye; 2 purane “[Extra]” sawal (Brassicaceae tetradynamous, cypsela, Michelia) rakhe. NEET 2026 ke 3 May wale paper ko NTA ne cancel kiya tha aur Re-NEET 21 June 2026 ko hua — dono ke tags alag hain.'
    };
  })();

  /* =====================================================================================
   * 🎬 Animations / 3D (no external library). Boot: 1x1 <img onload="NCM5.init(this)"> (works after innerHTML).
   * ===================================================================================== */
  var NCM5 = window.NCM5 = window.NCM5 || {};
  NCM5.types = NCM5.types || {};
  var GIF = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  var ASTYLE = '<style>.nca{font-size:12px;line-height:1.55}.nca button{cursor:pointer;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.08);color:inherit;border-radius:9px;padding:6px 10px;font-weight:700;font-size:11px;margin:2px;font-family:inherit}.nca button.on{background:rgba(56,189,248,.35);border-color:rgba(56,189,248,.9)}.nca button:active{transform:scale(.96)}.nca canvas{width:100%;max-width:560px;height:auto;display:block;margin:0 auto;border-radius:12px;touch-action:none}.nca .bx{border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:8px 10px;background:rgba(255,255,255,.05);margin:6px 0}.nca .err{color:#f87171;font-weight:700}.nca .ok{color:#4ade80;font-weight:700}.nca .bad{color:#f87171;font-weight:700}.nca table{border-collapse:collapse;width:100%}.nca td,.nca th{padding:4px 6px;border-bottom:1px solid rgba(255,255,255,.1);text-align:left}</style>';
  function W(type) { return ASTYLE + '<div class="nca" data-nctype="' + type + '"><div class="nb"></div><img alt="" src="' + GIF + '" style="display:none" onload="NCM5.init(this)"></div>'; }
  NCM5.init = function (img) {
    var root = img.closest ? img.closest('.nca') : null;
    if (!root || root.__inited) { if (img.remove) img.remove(); return; }
    root.__inited = true;
    var f = NCM5.types[root.getAttribute('data-nctype')];
    try { if (f) f(root.querySelector('.nb')); } catch (e) { root.insertAdjacentHTML('beforeend', '<div class="err">⚠️ Animation load nahi hui: ' + e.message + '</div>'); }
    if (img.remove) img.remove();
  };
  var VZ = {};
  VZ.h = function (tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; };
  VZ.btn = function (label, fn, c) { var b = VZ.h('button', '', label); b.type = 'button'; if (c) b.style.borderColor = 'rgba(' + c + ',.85)'; b.onclick = fn; return b; };
  VZ.row = function () { return VZ.h('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0'); };
  VZ.canvas = function (host, w, hh) {
    var cv = VZ.h('canvas', 'width:100%;max-width:' + w + 'px;display:block;margin:0 auto;border-radius:12px;background:#0b1020;border:1px solid rgba(255,255,255,.18);touch-action:none');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = w * dpr; cv.height = hh * dpr; cv.style.aspectRatio = w + ' / ' + hh;
    var ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    host.appendChild(cv);
    return { cv: cv, ctx: ctx, w: w, h: hh };
  };
  VZ.note = function (host, html) { var n = VZ.h('div', 'font-size:12px;line-height:1.7;margin-top:8px;color:#94a3b8', html); host.appendChild(n); return n; };
  VZ.loop = function (host, fn) {
    var stop = false;
    (function tick(t) { if (stop || !host.isConnected) return; try { fn(t); } catch (e) { console.error(e); return; } requestAnimationFrame(tick); })(0);
    return function () { stop = true; };
  };
  VZ.sel = function (opts, val, fn) {
    var s = VZ.h('select', 'background:#0f172a;color:#e2e8f0;border:1px solid rgba(255,255,255,.3);border-radius:8px;padding:5px 8px;font-size:13px');
    opts.forEach(function (o) { var op = document.createElement('option'); op.value = Array.isArray(o) ? o[0] : o; op.textContent = Array.isArray(o) ? o[1] : o; s.appendChild(op); });
    s.value = val; s.onchange = function () { fn(s.value); }; return s;
  };
  VZ.lab = function (txt) { return VZ.h('span', 'font-size:12px;color:#94a3b8', txt); };
  VZ.slider = function (min, max, step, val, fn) {
    var r = VZ.h('input'); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = val; r.style.cssText = 'flex:1;min-width:120px;accent-color:#38bdf8';
    r.oninput = function () { fn(parseFloat(r.value)); }; return r;
  };
  VZ.gcd = function (a, b) { return b ? VZ.gcd(b, a % b) : a; };
  VZ.rnd = function (n) { return Math.floor(Math.random() * n); };

  /* ---- tiny 3-D engine: yaw/pitch drag-rotate, perspective, painter's algorithm ---- */
  var V3 = {};
  V3.make = function (host, w, h, opt) {
    opt = opt || {};
    var c = VZ.canvas(host, w, h), ctx = c.ctx;
    var s = { cv: c.cv, ctx: ctx, w: w, h: h, yaw: opt.yaw == null ? 0.55 : opt.yaw, pitch: opt.pitch == null ? 0.28 : opt.pitch, k: opt.k || 120, d: opt.d || 6, f: opt.f || 6, auto: opt.auto !== false, items: [], drag: false, oy: opt.oy || 0 };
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
      return { x: s.w / 2 + x1 * f * s.k, y: s.h / 2 - y1 * f * s.k + s.oy, z: z2, f: f };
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
  /* chromosome: vertical, centred at (x,y,z); len L; replicated -> two chromatids */
  V3.chrom = function (s, x, y, z, L, col, rep, wd, label) {
    var off = rep ? 0.055 : 0, w = wd || 7, i;
    for (i = 0; i < (rep ? 2 : 1); i++) {
      var o = rep ? (i ? off : -off) : 0;
      s.line([x + o, y - L / 2, z], [x + o * 0.2, y, z], col, w);
      s.line([x + o * 0.2, y, z], [x + o, y + L / 2, z], col, w);
    }
    s.ball([x, y, z], 0.065, '#f8fafc');
    if (label) s.text([x, y + L / 2 + 0.16, z], label, col, 11, true);
  };


  /* ===== a1. Root-tip regions — animated cell conveyor ===== */
  function mountRootZone(host) {
    var c = VZ.canvas(host, 460, 340), ctx = c.ctx, W = c.w, H = c.h;
    var Z = [
      { id: 'cap', n: 'Root cap', y0: 0, y1: 40, col: '#a16207', t: '**Thimble-like** structure root ke apex par; tender apex ko **mitti me raasta banate waqt protect** karta hai. Meristem nahi.' },
      { id: 'mer', n: 'Region of meristematic activity', y0: 40, y1: 95, col: '#22c55e', t: 'Cap se **kuch mm upar**. Cells **bahut chhoti, thin-walled, dense protoplasm**; **baar-baar divide** hoti hain.' },
      { id: 'elo', n: 'Region of elongation', y0: 95, y1: 185, col: '#38bdf8', t: 'Cells **rapid elongation + enlargement** — **root ki length me growth** isi se.' },
      { id: 'mat', n: 'Region of maturation', y0: 185, y1: 300, col: '#f472b6', t: 'Cells **differentiate aur mature**; kuch **epidermal cells se root hairs** — **water + minerals absorption**.' }
    ];
    var sel = null, play = true, ph = 0, D = [40];
    function hh(d) { return d < 95 ? 8 : d < 185 ? 8 + (d - 95) / 90 * 26 : 34; }
    for (var i = 0; i < 40 && D[D.length - 1] < 330; i++) D.push(D[D.length - 1] + hh(D[D.length - 1]));
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px', '**Region** par tap karo.'.replace(/\*\*/g, ''));
    Z.forEach(function (z) { row.appendChild(VZ.btn(z.n.replace('Region of ', ''), function () { sel = sel === z.id ? null : z.id; show(); }, '56,189,248')); });
    row.appendChild(VZ.btn('⏯ Play/Pause', function () { play = !play; }, '245,158,11'));
    host.insertBefore(row, c.cv); host.appendChild(info);
    function md(s) { return s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
    function show() { var z = Z.filter(function (x) { return x.id === sel; })[0]; info.innerHTML = z ? '<b style="color:' + z.col + '">' + z.n + '</b> — ' + md(z.t) : 'Region ka button dabao — cells ka size aur function dikhega. Order (tip → base): <b>cap → meristematic → elongation → maturation</b>.'; }
    show();
    var X = 150, RW = 80, base = H - 26;
    function yS(d) { return base - d; }
    VZ.loop(host, function () {
      if (play) { ph += 0.006; if (ph >= 1) ph -= 1; }
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#3f2a14'; ctx.beginPath(); ctx.moveTo(X - RW / 2, yS(40)); ctx.quadraticCurveTo(X - RW / 2, yS(2), X, yS(0)); ctx.quadraticCurveTo(X + RW / 2, yS(2), X + RW / 2, yS(40)); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2; ctx.stroke();
      for (var s = 0; s < D.length - 2; s++) {
        var d0 = D[s] + (D[s + 1] - D[s]) * ph, d1 = D[s + 1] + (D[s + 2] - D[s + 1]) * ph;
        if (d1 > 300) break;
        var zc = d0 < 95 ? '#22c55e' : d0 < 185 ? '#38bdf8' : '#f472b6';
        ctx.fillStyle = zc + '33'; ctx.strokeStyle = zc; ctx.lineWidth = 1.2; ctx.fillRect(X - RW / 2 + 3, yS(d1), RW - 6, d1 - d0 - 1.5); ctx.strokeRect(X - RW / 2 + 3, yS(d1), RW - 6, d1 - d0 - 1.5);
        ctx.fillStyle = zc; ctx.beginPath(); ctx.arc(X, yS((d0 + d1) / 2), d0 < 95 ? 2 : 3.4, 0, 7); ctx.fill();
        if (d0 > 185) { var hl = Math.min(30, (d0 - 185) * 0.3 + 4); ctx.strokeStyle = '#fbcfe8'; ctx.lineWidth = 1.6; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(X + sd * RW / 2, yS((d0 + d1) / 2)); ctx.quadraticCurveTo(X + sd * (RW / 2 + hl * 0.6), yS((d0 + d1) / 2) - 6, X + sd * (RW / 2 + hl), yS((d0 + d1) / 2) - 2); ctx.stroke(); }); }
      }
      Z.forEach(function (z) {
        var on = sel === z.id; var ya = yS(z.y1), yb = yS(z.y0);
        if (on) { ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(X - RW / 2 - 40, ya, RW + 80, yb - ya); }
        ctx.strokeStyle = z.col; ctx.lineWidth = on ? 4 : 2; ctx.beginPath(); ctx.moveTo(X + RW / 2 + 48, ya + 2); ctx.lineTo(X + RW / 2 + 56, ya + 2); ctx.lineTo(X + RW / 2 + 56, yb - 2); ctx.lineTo(X + RW / 2 + 48, yb - 2); ctx.stroke();
        ctx.fillStyle = z.col; ctx.font = (on ? '700 ' : '600 ') + '12px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(z.n.replace('Region of ', ''), X + RW / 2 + 64, (ya + yb) / 2 + 4);
      });
      ctx.fillStyle = '#94a3b8'; ctx.font = '600 11px sans-serif'; ctx.fillText('↑ cells conveyor: divide → elongate → mature', 10, 16);
    });
  }

  /* ===== a2. Modification sorter / root-type sorter ===== */
  function mountModSort(host) {
    var MOD = [
      ['Carrot', 'Root · Storage', 'Tap root swollen'], ['Turnip', 'Root · Storage', 'Tap root swollen (Brassicaceae)'], ['Sweet potato', 'Root · Storage', 'Adventitious root swollen'],
      ['Banyan hanging roots', 'Root · Support', 'Prop roots'], ['Maize / sugarcane lower-node roots', 'Root · Support', 'Stilt roots'], ['Rhizophora upward roots', 'Root · Respiration', 'Pneumatophores'],
      ['Potato', 'Stem · Storage', 'Underground stem; eyes = axillary buds'], ['Ginger', 'Stem · Storage', 'Underground stem'], ['Turmeric', 'Stem · Storage', 'Underground stem'], ['Colocasia', 'Stem · Storage', 'Underground stem'],
      ['Cucumber / pumpkin tendril', 'Stem · Climbing', 'Axillary bud → tendril'], ['Grapevine tendril', 'Stem · Climbing', 'Axillary bud → tendril'],
      ['Citrus thorn', 'Stem · Protection', 'Axillary bud → thorn'], ['Bougainvillea thorn', 'Stem · Protection', 'Axillary bud → thorn (NEET 2017)'],
      ['Opuntia (flat green body)', 'Stem · Photosynthesis', 'Flattened stem'], ['Euphorbia', 'Stem · Photosynthesis', 'Fleshy cylindrical stem'],
      ['Mint / jasmine lateral branch', 'Stem · Spreading', 'Arches to touch ground'], ['Pistia / Eichhornia', 'Stem · Spreading', 'Rosette of leaves + tuft of roots'],
      ['Pea tendril', 'Leaf · Climbing', 'Leaf tendril'], ['Cactus spines', 'Leaf · Protection', 'Leaves → spines'], ['Onion / garlic', 'Leaf · Storage', 'Fleshy leaves'],
      ['Australian acacia phyllode', 'Leaf · Photosynthesis', 'Expanded green petiole'], ['Pitcher plant / Venus fly-trap', 'Leaf · Insect trapping', 'Modified leaves']
    ];
    var TYP = [['Mustard', 'Tap root', 'Radicle → primary root (dicot)'], ['Wheat', 'Fibrous root', 'Monocot; roots from stem base'], ['Grass', 'Adventitious root', 'Not from radicle'], ['Banyan', 'Adventitious root', 'Roots from non-radicle parts'], ['Monstera', 'Adventitious root', 'Not from radicle'], ['Gram / pea', 'Tap root', 'Dicot'], ['Maize (basal roots)', 'Fibrous root', 'Monocot']];
    var st = { mode: 'mod', i: 0, score: 0, n: 0, done: false, deck: [] };
    var top = VZ.row(), card = VZ.h('div', 'border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:10px 12px;margin:6px 0;background:rgba(255,255,255,.05)'), foot = VZ.h('div', 'margin:4px 0');
    host.appendChild(top); host.appendChild(card); host.appendChild(foot);
    function shuffle(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
    function reset(m) { st.mode = m; st.deck = shuffle(m === 'mod' ? MOD : TYP); st.i = 0; st.score = 0; st.n = 0; st.done = false; draw(); }
    function draw() {
      top.innerHTML = '';
      top.appendChild(VZ.btn('Modification sorter', function () { reset('mod'); }, '244,63,94'));
      top.appendChild(VZ.btn('Root types sorter', function () { reset('typ'); }, '34,197,94'));
      var it = st.deck[st.i % st.deck.length], pool = st.mode === 'mod' ? MOD : TYP, all = [];
      pool.forEach(function (x) { if (all.indexOf(x[1]) < 0) all.push(x[1]); });
      var opts = [it[1]]; shuffle(all).forEach(function (o) { if (opts.length < 4 && opts.indexOf(o) < 0) opts.push(o); }); opts = shuffle(opts);
      card.innerHTML = '<div style="font-size:11px;opacity:.7">' + (st.mode === 'mod' ? 'Ye kis organ ka modification hai aur function kya?' : 'Ye kaun sa root system hai?') + '</div><div style="font-size:18px;font-weight:800;margin:4px 0">' + it[0] + '</div>';
      var box = VZ.h('div', 'display:flex;flex-wrap:wrap');
      opts.forEach(function (o) {
        var b = VZ.btn(o, function () {
          if (st.done) return; st.done = true; st.n++;
          var ok = o === it[1]; if (ok) st.score++;
          foot.innerHTML = '<div class="' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✅ Sahi!' : '❌ Sahi answer: ' + it[1]) + '</div><div>' + it[2] + '</div><div style="opacity:.8;margin-top:4px">Score: ' + st.score + ' / ' + st.n + '</div>';
          var nx = VZ.btn('Next ▶', function () { st.i++; st.done = false; foot.innerHTML = ''; draw(); }, '34,197,94'); foot.appendChild(nx);
        }); box.appendChild(b);
      });
      card.appendChild(box);
    }
    reset('mod');
  }

  /* ===== a3. 3-D shoot + leaf (nodes, buds, simple/compound, venation) ===== */
  function mountShoot3D(host) {
    var s = V3.make(host, 460, 340, { k: 165, d: 6.5, yaw: 0.4, pitch: 0.18, auto: false, oy: 12 });
    var st = { mode: 'shoot', lab: true, osc: true };
    var G = '#22c55e', G2 = '#16a34a', ST = '#a3e635';
    var MODES = [['shoot', 'Shoot (node/internode/buds)'], ['ret', 'Simple · reticulate'], ['par', 'Simple · parallel (monocot)'], ['pin', 'Pinnately compound'], ['pal', 'Palmately compound']];
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    MODES.forEach(function (m) { row.appendChild(VZ.btn(m[1], function () { st.mode = m[0]; }, '34,197,94')); });
    row.appendChild(VZ.btn('Labels', function () { st.lab = !st.lab; }, '245,158,11')); row.appendChild(VZ.btn('⟳ Auto', function () { st.osc = !st.osc; }, '56,189,248'));
    host.appendChild(row); host.appendChild(info);
    function blade(cx, cy, cz, ang, len, wid, col, vein) {
      var n = 14, pts = [], i, ca = Math.cos(ang), sa = Math.sin(ang);
      for (i = 0; i <= n; i++) { var t = i / n, w = Math.sin(Math.PI * t) * wid; pts.push([cx + ca * len * t - sa * w, cy + len * t * 0.0 + 0.0, cz + sa * len * t + ca * w]); }
      for (i = n; i >= 0; i--) { var t2 = i / n, w2 = Math.sin(Math.PI * t2) * wid; pts.push([cx + ca * len * t2 + sa * w2, cy, cz + sa * len * t2 - ca * w2]); }
      s.poly(pts, col, 'rgba(0,0,0,.35)', 0.92);
      s.line([cx, cy, cz], [cx + ca * len, cy, cz + sa * len], '#bbf7d0', 2);
      if (vein) for (i = 1; i < 6; i++) { var t3 = i / 6.2, w3 = Math.sin(Math.PI * t3) * wid * 0.8; [-1, 1].forEach(function (sg) { s.line([cx + ca * len * t3, cy, cz + sa * len * t3], [cx + ca * len * (t3 + 0.12) - sa * sg * w3, cy, cz + sa * len * (t3 + 0.12) + ca * sg * w3], '#bbf7d0', 1); }); }
    }
    function leafUp(cx, cy, len, wid, col, mode, ang) {   /* leaf in x-y plane, pointing along `ang` from vertical */
      var n = 14, pts = [], i, sa = Math.sin(ang), ca = Math.cos(ang);
      function P(t, w) { return [cx + sa * len * t + ca * w, cy + ca * len * t - sa * w, 0.1 * w * w]; }
      for (i = 0; i <= n; i++) { var t = i / n; pts.push(P(t, Math.sin(Math.PI * t) * wid)); }
      for (i = n; i >= 0; i--) { var t2 = i / n; pts.push(P(t2, -Math.sin(Math.PI * t2) * wid)); }
      s.poly(pts, col, 'rgba(0,0,0,.4)', 0.93);
      var a = P(0, 0), b = P(1, 0); s.line(a, b, '#d9f99d', 2.2);
      if (mode === 'ret') for (i = 1; i < 8; i++) { var tt = i / 8.5, w = Math.sin(Math.PI * tt) * wid * 0.85; [-1, 1].forEach(function (sg) { s.line(P(tt, 0), P(tt + 0.15, sg * w), '#d9f99d', 1); }); }
      if (mode === 'par') for (i = -3; i <= 3; i++) { var pa = [], q; for (q = 0; q <= 8; q++) { var tq = q / 8; pa.push(P(tq, i * wid * 0.24 * Math.sin(Math.PI * tq))); } for (q = 0; q < 8; q++) s.line(pa[q], pa[q + 1], '#d9f99d', 1); }
    }
    VZ.loop(host, function () {
      if (!s.drag && st.osc) { if (st.mode === 'shoot') s.yaw += 0.005; else s.yaw = 0.35 + 0.75 * Math.sin(Date.now() / 1700); }
      s.begin(); var m = st.mode, txt = '';
      if (m === 'shoot') {
        s.line([0, -1.5, 0], [0, 1.35, 0], ST, 9);
        [-0.9, -0.2, 0.5].forEach(function (y, i) {
          var a = i * Math.PI, ca = Math.cos(a), sa = Math.sin(a);
          s.ball([0, y, 0], 0.09, '#fde68a');
          s.line([0.0, y, 0], [ca * 0.45, y + 0.12, sa * 0.45], G2, 5);
          blade(ca * 0.45, y + 0.12, sa * 0.45, a, 0.95, 0.3, G, true);
          s.ball([ca * 0.07, y + 0.1, sa * 0.07], 0.075, '#f87171');
          if (st.lab) { s.text([ca * 0.2, y + 0.3, sa * 0.2], 'axillary bud', '#fca5a5', 10); s.text([-0.35 * (ca || 1), y - 0.12, 0], 'node', '#fde68a', 10, true); }
        });
        s.ball([0, 1.42, 0], 0.11, '#fb7185'); if (st.lab) { s.text([0.0, 1.7, 0], 'terminal bud', '#fda4af', 10); s.text([0.3, -0.55, 0], 'internode', '#d9f99d', 10, true); }
        txt = '<b>Node</b> = leaf nikalne ka point; <b>internode</b> = do nodes ke beech. Har leaf ke <b>axil</b> me <b>axillary bud</b>; stem tip par <b>terminal bud</b>. Stem plumule se bana.';
      } else {
        var stemX = -0.25; s.line([stemX, -1.6, 0], [stemX, -0.4, 0], ST, 9);
        s.ball([stemX, -1.05, 0], 0.08, '#fde68a');
        s.line([stemX, -1.05, 0], [0, -0.7, 0], G2, 5);
        s.ball([stemX + 0.07, -0.98, 0.0], 0.075, '#f87171');
        s.ball([stemX, -1.12, 0.0], 0.0001, '#000');
        [-1, 1].forEach(function (sg) { leafUp(stemX + 0.02, -1.0, 0.28, 0.07, '#4ade80', 'none', sg * 1.0); });
        if (m === 'par') { for (var r = 0; r < 3; r++) s.ring([stemX, -1.25 + r * 0.12, 0], 0.15, '#86efac', 2); }
        if (m === 'ret') leafUp(0, -0.7, 1.7, 0.62, G, 'ret', 0);
        if (m === 'par') leafUp(0, -0.7, 1.7, 0.45, G, 'par', 0);
        if (m === 'pin') {
          s.line([0, -0.7, 0], [0, 1.0, 0], '#d9f99d', 3);
          for (var i = 0; i < 6; i++) { var y = -0.35 + i * 0.27, sg = i % 2 ? 1 : -1; leafUp(0, y, 0.55, 0.14, G, 'none', sg * 1.0); leafUp(0, y + 0.05, 0.55, 0.14, G, 'none', -sg * 1.0); }
          if (st.lab) s.text([0.18, 0.9, 0], 'rachis', '#d9f99d', 11, true);
        }
        if (m === 'pal') { [-1.1, -0.55, 0, 0.55, 1.1].forEach(function (a) { leafUp(0, -0.45, 1.2, 0.26, G, 'none', a); }); s.ball([0, -0.45, 0], 0.07, '#fde68a'); }
        if (st.lab) {
          s.text([stemX - 0.1, -1.55, 0], 'stem', ST, 10, true); s.text([0.0, -0.55, 0], 'petiole', '#d9f99d', 10, true);
          s.text([stemX + 0.3, -0.92, 0], 'axillary bud', '#fca5a5', 10); s.text([stemX - 0.1, -1.2, 0.2], 'stipules', '#86efac', 9);
          if (m === 'pin' || m === 'pal') s.text([0.9, 0.5, 0], 'leaflets: NO bud', '#fda4af', 10, true);
          if (m === 'ret' || m === 'par') s.text([0.7, 0.2, 0], 'lamina + midrib', '#d9f99d', 10, true);
          if (m === 'par') s.text([stemX - 0.1, -1.38, 0], 'sheath', '#86efac', 10);
        }
        txt = { ret: '<b>Simple leaf, reticulate venation</b> (dicot): veinlets network; incisions midrib tak nahi.', par: '<b>Parallel venation</b> (most monocots); leaf base <b>sheath</b> bana kar stem ko cover karta hai.', pin: '<b>Pinnately compound</b> (neem): leaflets <b>rachis</b> par; <b>bud sirf petiole ke axil me</b>, leaflets ke axil me nahi.', pal: '<b>Palmately compound</b> (silk cotton): leaflets <b>ek common point (petiole tip)</b> par.' }[m];
      }
      s.flush(); s.hud('drag = rotate', 8, 332);
      info.innerHTML = txt;
    });
    VZ.note(host, 'Leaf = <b>lateral, flattened, node par</b>, axil me bud. 3 parts: <b>leaf base, petiole, lamina</b>.');
  }

  /* ===== a4. 3-D phyllotaxy ===== */
  function mountPhyllo3D(host) {
    var s = V3.make(host, 460, 340, { k: 140, d: 6.5, yaw: 0.5, pitch: 0.28 });
    var st = { mode: 'alt', top: false };
    var info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px'), row = VZ.row();
    [['alt', 'Alternate (1/node)'], ['opp', 'Opposite (2/node)'], ['whorl', 'Whorled (>2/node)']].forEach(function (m) { row.appendChild(VZ.btn(m[1], function () { st.mode = m[0]; }, '245,158,11')); });
    row.appendChild(VZ.btn('Top view ⇄ Side view', function () { st.top = !st.top; }, '56,189,248')); row.appendChild(VZ.btn('⟳ Auto', function () { s.auto = !s.auto; }, '34,197,94'));
    host.appendChild(row); host.appendChild(info);
    function leaf(y, a, col) {
      var ca = Math.cos(a), sa = Math.sin(a), n = 10, pts = [], i, len = 1.0, wid = 0.2;
      for (i = 0; i <= n; i++) { var t = i / n, w = Math.sin(Math.PI * t) * wid; pts.push([ca * (0.08 + len * t) - sa * w, y + 0.12 + 0.18 * t, sa * (0.08 + len * t) + ca * w]); }
      for (i = n; i >= 0; i--) { var t2 = i / n, w2 = Math.sin(Math.PI * t2) * wid; pts.push([ca * (0.08 + len * t2) + sa * w2, y + 0.12 + 0.18 * t2, sa * (0.08 + len * t2) - ca * w2]); }
      s.poly(pts, col, 'rgba(0,0,0,.4)', 0.92);
    }
    var tp = 0.28;
    VZ.loop(host, function () {
      var m = st.mode, target = st.top ? 1.45 : 0.28; s.pitch += (target - s.pitch) * 0.08;
      s.begin(); s.line([0, -1.6, 0], [0, 1.6, 0], '#a3e635', 8);
      var cols = { alt: '#22c55e', opp: '#38bdf8', whorl: '#f472b6' };
      for (var i = 0; i < 6; i++) {
        var y = -1.25 + i * 0.5; s.ball([0, y, 0], 0.07, '#fde68a');
        if (m === 'alt') leaf(y, i * 2.4, cols[m]);
        else if (m === 'opp') { var a = (i % 2) * Math.PI / 2; leaf(y, a, cols[m]); leaf(y, a + Math.PI, cols[m]); }
        else { for (var k = 0; k < 4; k++) leaf(y, k * Math.PI / 2 + (i % 2) * Math.PI / 4, cols[m]); }
        s.text([-0.28, y, 0], String(i + 1), '#fde68a', 10, true);
      }
      s.flush(); s.hud((st.top ? 'TOP VIEW' : 'SIDE VIEW') + ' · numbers = nodes', 8, 16, '#e2e8f0');
      info.innerHTML = { alt: '<b>Alternate</b>: har node par <b>ek leaf</b> — china rose, mustard, sunflower.', opp: '<b>Opposite</b>: har node par <b>do leaves saamne-saamne</b> — Calotropis, guava (mango nahi!).', whorl: '<b>Whorled</b>: node par <b>>2 leaves</b> ek ghere me — Alstonia.' }[m];
    });
    VZ.note(host, 'Top view me dekho: alternate me leaves <b>spiral</b> me, opposite me <b>pairs</b> me (decussate), whorled me <b>ring</b> me.');
  }

  /* ===== a5. Inflorescence — racemose vs cymose time-lapse ===== */
  function mountInflo(host) {
    var c = VZ.canvas(host, 460, 340), ctx = c.ctx, W = c.w, H = c.h, st = { T: 0, play: true };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    var sl = VZ.slider(0, 7, 0.02, 0, function (v) { st.T = v; st.play = false; });
    row.appendChild(VZ.lab('Time →')); row.appendChild(sl); row.appendChild(VZ.btn('▶ Play', function () { st.play = true; if (st.T >= 7) st.T = 0; }, '34,197,94'));
    host.insertBefore(row, c.cv); host.appendChild(info);
    function flower(x, y, r, age, n) {
      if (age < 0) return;
      var op = Math.min(1, age / 1.2), rr = r * (0.35 + 0.65 * op);
      ctx.fillStyle = op < 0.35 ? '#86efac' : 'hsl(' + (330 - Math.min(age, 4) * 6) + ',70%,' + (72 - Math.min(age, 4) * 6) + '%)';
      if (op < 0.35) { ctx.beginPath(); ctx.arc(x, y, rr * 0.6, 0, 7); ctx.fill(); }
      else { for (var i = 0; i < 5; i++) { var a = i * 1.2566 + 0.3; ctx.beginPath(); ctx.arc(x + Math.cos(a) * rr * 0.55, y + Math.sin(a) * rr * 0.55, rr * 0.5, 0, 7); ctx.fill(); } ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(x, y, rr * 0.28, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#0b1020'; ctx.font = '700 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(n, x, y + 3.5);
    }
    function line(a, b, x, y, col, w) { ctx.strokeStyle = col || '#a3e635'; ctx.lineWidth = w || 3; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(x, y); ctx.stroke(); }
    VZ.loop(host, function () {
      if (st.play) { st.T += 0.012; if (st.T > 7) { st.T = 7; st.play = false; } sl.value = st.T; }
      var T = st.T; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#e2e8f0'; ctx.font = '700 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('RACEMOSE', 115, 18); ctx.fillText('CYMOSE', 345, 18);
      /* racemose */
      var top = Math.min(300, 40 + T * 40);
      line(115, 320, 115, 320 - top, '#a3e635', 4);
      ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.arc(115, 320 - top - 4, 5, 0, 7); ctx.fill();
      for (var i = 1; i <= 7; i++) {
        var y = 320 - i * 38, born = i - 0.2; if (T < born) continue;
        var sd = i % 2 ? -1 : 1, age = T - born;
        line(115, y, 115 + sd * 34, y - 8, '#a3e635', 2.5); flower(115 + sd * 40, y - 10, 15, age, i);
      }
      ctx.fillStyle = '#38bdf8'; ctx.font = '600 11px sans-serif'; ctx.fillText('acropetal ↑ : youngest = apex', 115, 334);
      /* cymose */
      var lv = [[1, 60, [345]], [2.4, 130, [300, 390]], [4.2, 205, [268, 322, 368, 422]]];
      var n = 1; line(345, 320, 345, Math.max(60, 320 - T * 270), '#a3e635', 4);
      if (T > 0.96) flower(345, 52, 17, T - 0.96, 1);
      if (T >= 2) { var g = Math.min(1, (T - 2) / 0.8); line(345, 122, 345 + (-45) * g, 122 - 14 * g, '#a3e635', 2.5); line(345, 122, 345 + 45 * g, 122 - 14 * g, '#a3e635', 2.5); if (T > 2.6) { flower(300, 106, 15, T - 2.6, 2); flower(390, 106, 15, T - 2.6, 3); } }
      if (T >= 4.2) { var g2 = Math.min(1, (T - 4.2) / 0.8); [[300, 106, -28], [300, 106, 28], [390, 106, -28], [390, 106, 28]].forEach(function (p, ix) { var ex = p[0] + p[2] * g2, ey = 190 - 0; line(p[0], 190 - 6, p[0] + p[2] * g2, 190 - 20 * g2, '#a3e635', 2.2); }); }
      if (T >= 3.4) { var g3 = Math.min(1, (T - 3.4) / 0.8); line(300, 112, 300, 190, '#a3e635', 2); line(390, 112, 390, 190, '#a3e635', 2); }
      if (T > 5.0) { [272, 328, 362, 418].forEach(function (x, ix) { flower(x, 172, 13, T - 5.0, 4 + ix); }); }
      ctx.fillStyle = '#f472b6'; ctx.textAlign = 'center'; ctx.fillText('basipetal ↓ : youngest = base', 345, 334);
      info.innerHTML = '<b>Racemose:</b> axis <b>grow karta rehta hai</b> (apex par bud), flowers <b>acropetal</b> — <b>1 (oldest) base par</b>, naye apex ki taraf. <b>Cymose:</b> axis <b>flower me terminate</b> (1 = terminal, oldest), baad ke flowers <b>neeche (basipetal)</b>; growth <b>limited</b>.';
    });
  }

  /* ===== a6. Symmetry tester — rotate the mirror plane ===== */
  function mountSymmetry(host) {
    var c = VZ.canvas(host, 460, 300), ctx = c.ctx, W = c.w, H = c.h, st = { f: 'actino', ang: 90 };
    var row = VZ.row(), info = VZ.h('div', 'font-size:13px;line-height:1.7;margin-top:6px');
    [['actino', 'Actinomorphic (mustard)'], ['zygo', 'Zygomorphic (pea)'], ['asym', 'Asymmetric (canna)']].forEach(function (f) { row.appendChild(VZ.btn(f[1], function () { st.f = f[0]; }, '244,63,94')); });
    host.insertBefore(row, c.cv);
    var r2 = VZ.row(); r2.appendChild(VZ.lab('Plane angle:')); r2.appendChild(VZ.slider(0, 165, 15, 90, function (v) { st.ang = v; })); host.insertBefore(r2, c.cv); host.appendChild(info);
    function petal(x, y, rx, ry, rot, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
    VZ.loop(host, function () {
      var cx = W / 2, cy = H / 2 + 4; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      if (st.f === 'actino') { for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; petal(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62, 34, 15, a, i % 2 ? '#fde047' : '#facc15'); } ctx.fillStyle = '#65a30d'; ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 7); ctx.fill(); }
      if (st.f === 'zygo') { petal(cx, cy - 62, 52, 36, 0, '#c084fc'); petal(cx - 62, cy + 6, 40, 20, -0.5, '#a78bfa'); petal(cx + 62, cy + 6, 40, 20, 0.5, '#a78bfa'); petal(cx, cy + 56, 24, 30, 0, '#fde68a'); ctx.fillStyle = '#65a30d'; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, 7); ctx.fill(); }
      if (st.f === 'asym') { petal(cx - 30, cy - 66, 48, 20, -0.6, '#fb923c'); petal(cx + 62, cy - 24, 30, 46, 0.5, '#ef4444'); petal(cx + 26, cy + 58, 52, 16, 0.2, '#f59e0b'); petal(cx - 66, cy + 22, 22, 36, 0.9, '#dc2626'); ctx.fillStyle = '#65a30d'; ctx.beginPath(); ctx.arc(cx + 4, cy, 10, 0, 7); ctx.fill(); }
      var ok = st.f === 'actino' ? true : st.f === 'zygo' ? st.ang === 90 : false;
      var r = 130, a = st.ang * Math.PI / 180; ctx.strokeStyle = ok ? '#4ade80' : '#f87171'; ctx.lineWidth = 3; ctx.setLineDash([8, 5]); ctx.beginPath(); ctx.moveTo(cx - Math.cos(a) * r, cy + Math.sin(a) * r); ctx.lineTo(cx + Math.cos(a) * r, cy - Math.sin(a) * r); ctx.stroke(); ctx.setLineDash([]);
      var n = st.f === 'actino' ? 'any radial plane' : st.f === 'zygo' ? 'sirf 1 vertical plane' : 'koi plane nahi';
      ctx.fillStyle = '#94a3b8'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Top view · mirror plane', 8, 16);
      info.innerHTML = (ok ? '<span class="ok">✔ Do similar halves</span>' : '<span class="bad">✘ Halves similar nahi</span>') + ' — plane ' + st.ang + '°. <b>' + { actino: 'Actinomorphic (radial): kisi bhi radial plane se 2 equal halves — mustard, datura, chilli.', zygo: 'Zygomorphic (bilateral): sirf ek particular vertical plane (90°) — pea, gulmohur, bean, Cassia.', asym: 'Asymmetric (irregular): kisi bhi vertical plane se do similar halves nahi — canna.' }[st.f] + '</b> (' + n + ')';
    });
  }

  /* ===== a7. 3-D flower — hypogynous / perigynous / epigynous ===== */
  function mountFlower3D(host) {
    var s = V3.make(host, 460, 340, { k: 250, d: 6.2, yaw: 0.5, pitch: 0.3, oy: 92 });
    var st = { m: 'hypo', cut: true, lab: true };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    [['hypo', 'Hypogynous'], ['peri', 'Perigynous'], ['epi', 'Epigynous']].forEach(function (m) { row.appendChild(VZ.btn(m[1], function () { st.m = m[0]; }, '16,185,129')); });
    row.appendChild(VZ.btn('Cut-away ⇄ Full', function () { st.cut = !st.cut; }, '245,158,11')); row.appendChild(VZ.btn('Labels', function () { st.lab = !st.lab; }, '56,189,248')); row.appendChild(VZ.btn('⟳ Auto', function () { s.auto = !s.auto; }, '34,197,94'));
    host.appendChild(row); host.appendChild(info);
    function surf(rf, y0, y1, col, alpha, a0, a1) {
      var NA = 16, NY = 6, i, j;
      for (j = 0; j < NY; j++) { var ya = y0 + (y1 - y0) * j / NY, yb = y0 + (y1 - y0) * (j + 1) / NY, ra = rf(ya), rb = rf(yb);
        for (i = 0; i < NA; i++) { var t0 = a0 + (a1 - a0) * i / NA, t1 = a0 + (a1 - a0) * (i + 1) / NA;
          s.poly([[ra * Math.cos(t0), ya, ra * Math.sin(t0)], [ra * Math.cos(t1), ya, ra * Math.sin(t1)], [rb * Math.cos(t1), yb, rb * Math.sin(t1)], [rb * Math.cos(t0), yb, rb * Math.sin(t0)]], col, 'rgba(0,0,0,.18)', alpha); } }
    }
    VZ.loop(host, function () {
      var m = st.m, a0 = st.cut ? 0.2 : 0, a1 = st.cut ? Math.PI + 0.2 : Math.PI * 2;
      s.begin();
      var cup, ovy, ovr, ovh, py, pr;
      if (m === 'hypo') { cup = function (y) { return 0.38 - y * 0.6; }; ovy = 0.55; ovh = 0.42; py = 0.14; pr = 0.36; surf(cup, -0.15, 0.1, '#a3e635', 0.9, a0, a1); }
      if (m === 'peri') { cup = function (y) { return 0.2 + Math.pow(y / 0.75, 1.6) * 0.55; }; ovy = 0.4; ovh = 0.4; py = 0.78; pr = 0.76; surf(cup, -0.05, 0.78, '#a3e635', 0.5, a0, a1); }
      if (m === 'epi') { cup = function (y) { return 0.34; }; ovy = 0.45; ovh = 0.5; py = 0.98; pr = 0.34; surf(cup, -0.05, 0.98, '#a3e635', 0.45, a0, a1); }
      surf(function (y) { var t = (y - (ovy - ovh)) / (2 * ovh); return t <= 0 || t >= 1 ? 0.01 : 0.26 * Math.sqrt(1 - Math.pow(2 * t - 1, 2)); }, ovy - ovh, ovy + ovh, '#fde68a', 0.97, 0, Math.PI * 2);
      for (var i = 0; i < 5; i++) {
        var a = i * 1.2566 + 0.3, ca = Math.cos(a), sa = Math.sin(a);
        s.poly([[ca * pr, py, sa * pr], [ca * (pr + 0.16) - sa * 0.07, py - 0.14, sa * (pr + 0.16) + ca * 0.07], [ca * (pr + 0.16) + sa * 0.07, py - 0.14, sa * (pr + 0.16) - ca * 0.07]], '#16a34a', 'rgba(0,0,0,.3)', 0.95);
        s.poly([[ca * pr, py + 0.02, sa * pr], [ca * (pr + 0.5) - sa * 0.15, py + 0.5, sa * (pr + 0.5) + ca * 0.15], [ca * (pr + 0.58), py + 0.62, sa * (pr + 0.58)], [ca * (pr + 0.5) + sa * 0.15, py + 0.5, sa * (pr + 0.5) - ca * 0.15]], '#f472b6', 'rgba(0,0,0,.25)', 0.88);
        var b = a + 0.6; s.line([Math.cos(b) * pr * 0.8, py, Math.sin(b) * pr * 0.8], [Math.cos(b) * (pr * 0.7), py + 0.55, Math.sin(b) * (pr * 0.7)], '#fbbf24', 2.2); s.ball([Math.cos(b) * (pr * 0.7), py + 0.57, Math.sin(b) * (pr * 0.7)], 0.045, '#f59e0b');
      }
      s.line([0, ovy + ovh, 0], [0, Math.max(py + 0.75, ovy + ovh + 0.35), 0], '#fff7ed', 3); s.ball([0, Math.max(py + 0.78, ovy + ovh + 0.38), 0], 0.06, '#fb7185');
      if (st.lab) {
        s.hud(m === 'hypo' ? 'ovary: SUPERIOR (hypogynous)' : m === 'peri' ? 'ovary: HALF-INFERIOR (perigynous)' : 'ovary: INFERIOR (epigynous)', 8, 16, '#fde68a');
        s.text([-0.6, -0.15, 0.3], 'thalamus', '#bef264', 10, true); s.text([0.9, py + 0.4, 0], 'petals', '#f9a8d4', 10); s.text([-0.5, py - 0.1, 0.55], 'sepals', '#86efac', 10);
      }
      s.flush(); s.hud('drag = rotate', 8, 332);
      info.innerHTML = { hypo: '<b>Hypogynous</b>: gynoecium <b>sabse upar</b>, baaki parts <b>niche</b> → ovary <b>superior</b> (mustard, china rose, brinjal).', peri: '<b>Perigynous</b>: gynoecium <b>centre me</b>, baaki parts <b>thalamus rim par same level</b> → <b>half inferior</b> (plum, rose, peach).', epi: '<b>Epigynous</b>: thalamus ka margin <b>upar badh kar ovary ko enclose + fuse</b>; baaki parts ovary ke <b>upar</b> → <b>inferior</b> (guava, cucumber, ray florets of sunflower).' }[m];
    });
  }

  /* ===== a8. Aestivation — top view of 5 petals/sepals ===== */
  function mountAestiv(host) {
    var c = VZ.canvas(host, 460, 300), ctx = c.ctx, W = c.w, H = c.h, st = { m: 'valvate' };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    [['valvate', 'Valvate'], ['twisted', 'Twisted'], ['imbricate', 'Imbricate'], ['vexillary', 'Vexillary']].forEach(function (m) { row.appendChild(VZ.btn(m[1], function () { st.m = m[0]; draw(); }, '236,72,153')); });
    host.insertBefore(row, c.cv); host.appendChild(info);
    var COLS = ['#f472b6', '#a78bfa', '#38bdf8', '#34d399', '#fbbf24'];
    function arcSeg(cx, cy, r0, r1, a0, a1, col, wd) {
      ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.beginPath();
      var n = 24; for (var i = 0; i <= n; i++) { var t = i / n, a = (a0 + (a1 - a0) * t) * Math.PI / 180, r = r0 + (r1 - r0) * t; var x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke();
    }
    function draw() {
      var cx = W / 2, cy = H / 2 + 6, R = 82, m = st.m, k; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      if (m === 'valvate') for (k = 0; k < 5; k++) arcSeg(cx, cy, R, R, k * 72 + 2, k * 72 + 70, COLS[k], 12);
      if (m === 'twisted') for (k = 0; k < 5; k++) arcSeg(cx, cy, R + 9, R - 9, k * 72, k * 72 + 86, COLS[k], 11);
      if (m === 'imbricate') { var rad = [R + 14, R + 4, R - 2, R + 8, R - 14], ofs = [0, 72, 144, 216, 288]; [4, 3, 2, 1, 0].forEach(function (kk) { arcSeg(cx, cy, rad[kk], rad[kk], ofs[kk] - 4, ofs[kk] + 80, COLS[kk], 11); }); }
      if (m === 'vexillary') { arcSeg(cx, cy, R + 16, R + 16, 160, 380, '#f472b6', 13); arcSeg(cx, cy, R - 2, R - 2, 170, 255, '#a78bfa', 12); arcSeg(cx, cy, R - 2, R - 2, 285, 370, '#a78bfa', 12); arcSeg(cx, cy, R - 22, R - 22, 60, 110, '#fde047', 12); arcSeg(cx, cy, R - 22, R - 22, 70, 120, '#fbbf24', 12); }
      ctx.fillStyle = '#65a30d'; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, 7); ctx.fill();
      ctx.fillStyle = '#94a3b8'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('T.S. of bud (top view)', 8, 16);
      if (m === 'vexillary') { ctx.fillStyle = '#f9a8d4'; ctx.fillText('standard', cx - 28, cy - R - 26); ctx.fillStyle = '#c4b5fd'; ctx.fillText('wing', cx - R - 40, cy + 4); ctx.fillText('wing', cx + R + 8, cy + 4); ctx.fillStyle = '#fde68a'; ctx.fillText('keel (2)', cx - 22, cy + R + 6); }
      info.innerHTML = { valvate: '<b>Valvate</b>: margins <b>bas touch</b>, overlap nahi — <b>Calotropis</b>.', twisted: '<b>Twisted</b>: har ek ka margin <b>agle ko overlap</b> (ek hi spiral direction) — <b>china rose, lady’s finger, cotton</b>.', imbricate: '<b>Imbricate</b>: margins overlap par <b>kisi fixed direction me nahi</b> (ek bahar, ek andar) — <b>Cassia, gulmohur</b>.', vexillary: '<b>Vexillary (papilionaceous)</b>: <b>standard</b> sabse bada → 2 <b>wings</b> ko overlap → wings 2 chhote <b>keel</b> petals ko — <b>pea, bean</b>.' }[m];
    }
    draw();
  }

  /* ===== a9. Androecium — adelphy, epipetalous, epiphyllous ===== */
  function mountAndroecium(host) {
    var c = VZ.canvas(host, 460, 320), ctx = c.ctx, W = c.w, H = c.h, st = { m: 'poly', ts: false };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    [['poly', 'Polyandrous (free)'], ['mono', 'Monoadelphous'], ['di', 'Diadelphous (9)+1'], ['polyad', 'Polyadelphous'], ['epip', 'Epipetalous'], ['epiph', 'Epiphyllous']].forEach(function (m) { row.appendChild(VZ.btn(m[1], function () { st.m = m[0]; draw(); }, '34,197,94')); });
    row.appendChild(VZ.btn('Anther T.S. ⇄', function () { st.ts = !st.ts; draw(); }, '245,158,11'));
    host.insertBefore(row, c.cv); host.appendChild(info);
    function L(x0, y0, x1, y1, col, w) { ctx.strokeStyle = col || '#fbbf24'; ctx.lineWidth = w || 2.4; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
    function an(x, y) { ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1; [-4, 4].forEach(function (d) { ctx.beginPath(); ctx.ellipse(x + d, y, 4.4, 7, 0, 0, 7); ctx.fill(); ctx.stroke(); }); }
    function draw() {
      var m = st.m, cx = 230, by = 262; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      var pc = m === 'epiph' ? '#fcd34d' : '#f9a8d4';
      ctx.fillStyle = pc; ctx.strokeStyle = 'rgba(0,0,0,.35)'; [-1, 1].forEach(function (sg) { ctx.beginPath(); ctx.moveTo(cx + sg * 20, by); ctx.quadraticCurveTo(cx + sg * 120, by - 40, cx + sg * 105, by - 150); ctx.quadraticCurveTo(cx + sg * 60, by - 100, cx + sg * 14, by - 20); ctx.closePath(); ctx.fill(); ctx.stroke(); });
      ctx.fillStyle = '#84cc16'; ctx.beginPath(); ctx.ellipse(cx, by + 6, 40, 12, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.ellipse(cx, by - 30, 20, 30, 0, 0, 7); ctx.fill(); L(cx, by - 58, cx, by - 125, '#fef3c7', 4); ctx.fillStyle = '#fb7185'; ctx.beginPath(); ctx.arc(cx, by - 128, 5, 0, 7); ctx.fill();
      var offs = [-64, -34, 34, 64, 0];
      if (m === 'poly') offs.forEach(function (o, i) { var ax = cx + o * 1.2, ay = by - 120 - (i % 2) * 14; L(cx + o * 0.5, by - 4, ax, ay); an(ax, ay); });
      if (m === 'mono') { ctx.fillStyle = 'rgba(251,191,36,.55)'; ctx.fillRect(cx - 17, by - 100, 34, 100); ctx.strokeStyle = '#d97706'; ctx.strokeRect(cx - 17, by - 100, 34, 100); offs.forEach(function (o, i) { var ax = cx + o * 1.2, ay = by - 140 - (i % 2) * 8; L(cx + (o > 0 ? 8 : o < 0 ? -8 : 0), by - 100, ax, ay); an(ax, ay); }); }
      if (m === 'di') { ctx.fillStyle = 'rgba(251,191,36,.55)'; ctx.fillRect(cx - 17, by - 92, 34, 92); ctx.strokeStyle = '#d97706'; ctx.strokeRect(cx - 17, by - 92, 34, 92); [-60, -40, -20, 0, 20, 40, 60].forEach(function (o) { var ax = cx + o * 0.9 - 6, ay = by - 136 + Math.abs(o) * 0.12; L(cx + o * 0.2, by - 92, ax, ay); an(ax, ay); }); L(cx + 52, by - 3, cx + 62, by - 130, '#fbbf24', 3); an(cx + 62, by - 134); ctx.fillStyle = '#fde68a'; ctx.font = '700 11px sans-serif'; ctx.fillText('1 free', cx + 68, by - 118); ctx.fillText('9 united', cx + 20, by - 150); }
      if (m === 'polyad') [-58, 0, 58].forEach(function (b) { ctx.fillStyle = 'rgba(251,191,36,.55)'; ctx.fillRect(cx + b - 8, by - 70, 16, 70); [-14, 0, 14].forEach(function (o) { var ax = cx + b + o * 1.6, ay = by - 118; L(cx + b + o * 0.3, by - 70, ax, ay); an(ax, ay); }); });
      if (m === 'epip' || m === 'epiph') { [-1, 1].forEach(function (sg) { [0, 1].forEach(function (k) { var x0 = cx + sg * (62 + k * 14), y0 = by - 56 - k * 26, ax = cx + sg * (46 - k * 22), ay = by - 130 - k * 6; L(x0, y0, ax, ay); ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(x0, y0, 3, 0, 7); ctx.fill(); an(ax, ay); }); }); ctx.fillStyle = '#e2e8f0'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(m === 'epip' ? 'filaments PETALS se attached (brinjal)' : 'filaments PERIANTH (tepals) se attached (lily)', cx, 18); }
      ctx.textAlign = 'left';
      if (st.ts) { ctx.fillStyle = 'rgba(15,23,42,.92)'; ctx.fillRect(W - 150, 8, 142, 130); ctx.strokeStyle = '#fbbf24'; ctx.strokeRect(W - 150, 8, 142, 130); var ix = W - 79, iy = 72; ctx.fillStyle = '#f59e0b'; [-30, 30].forEach(function (d) { ctx.beginPath(); ctx.ellipse(ix + d, iy, 28, 38, 0, 0, 7); ctx.fill(); }); ctx.fillStyle = '#fef3c7'; [[-30, -14], [-30, 14], [30, -14], [30, 14]].forEach(function (p) { ctx.beginPath(); ctx.arc(ix + p[0], iy + p[1], 9, 0, 7); ctx.fill(); }); ctx.fillStyle = '#e2e8f0'; ctx.font = '600 10px sans-serif'; ctx.fillText('Bilobed anther: 2 lobes × 2', W - 144, 126); }
      info.innerHTML = { poly: '<b>Polyandrous</b>: stamens <b>free</b>.', mono: '<b>Monoadelphous</b>: filaments <b>ek bundle/tube</b> — <b>china rose</b>.', di: '<b>Diadelphous</b>: <b>do bundles (9)+1</b> — <b>pea</b>.', polyad: '<b>Polyadelphous</b>: <b>>2 bundles</b> — <b>citrus</b>.', epip: '<b>Epipetalous</b>: stamens <b>petals se attached</b> — <b>brinjal</b> (Solanaceae).', epiph: '<b>Epiphyllous</b>: stamens <b>perianth se attached</b> — <b>lily</b> (Liliaceae).' }[m] + ' Stamen = <b>filament + anther</b> (anther bilobed, har lobe me 2 pollen sacs = dithecous). Adelphy me <b>anthers free</b>.';
    }
    draw();
  }

  /* ===== a10. Placentation — learn + quiz ===== */
  function mountPlacenta(host) {
    var c = VZ.canvas(host, 460, 300), ctx = c.ctx, W = c.w, H = c.h;
    var TYPES = [['marginal', 'Marginal', 'Pea', 'Ridge (ventral suture), ovules 2 rows; monocarpellary'], ['axile', 'Axile', 'China rose, tomato, lemon', 'Central axis; multilocular ovary (septa)'], ['parietal', 'Parietal', 'Mustard, Argemone', 'Inner wall par; 1 chamber (false septum se 2)'], ['free', 'Free central', 'Dianthus, primrose', 'Central column; septa ABSENT'], ['basal', 'Basal', 'Sunflower, marigold', 'Ovary ke base par single ovule']];
    var st = { t: 'axile', fs: false, quiz: false, q: null, score: 0, n: 0, done: false };
    var row = VZ.row(), row2 = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    host.insertBefore(row, c.cv); host.insertBefore(row2, c.cv); host.appendChild(info);
    function ov(x, y, r, col) { ctx.fillStyle = col || '#fde68a'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); }
    function circ(cx, cy, r) { ctx.strokeStyle = '#84cc16'; ctx.lineWidth = 6; ctx.fillStyle = '#1a2e05'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.stroke(); }
    function line(a, b, c2, d, col, w) { ctx.strokeStyle = col || '#84cc16'; ctx.lineWidth = w || 4; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c2, d); ctx.stroke(); }
    function drawT(t) {
      var cx = W / 2, cy = H / 2 + 6, i; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      if (t === 'marginal') { ctx.fillStyle = '#1a2e05'; ctx.strokeStyle = '#84cc16'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(cx, cy, 150, 50, 0, 0, 7); ctx.fill(); ctx.stroke(); line(cx - 130, cy + 38, cx + 130, cy + 38, '#bef264', 5); for (i = 0; i < 7; i++) { ov(cx - 108 + i * 36, cy + 24, 9); ov(cx - 108 + i * 36 + 12, cy + 8, 8); } ctx.fillStyle = '#bef264'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('ridge (ventral suture) — L.S. of pea ovary', 90, cy + 78); }
      if (t === 'axile') { circ(cx, cy, 98); [90, 210, 330].forEach(function (a) { var r = a * Math.PI / 180; line(cx, cy, cx + Math.cos(r) * 98, cy + Math.sin(r) * 98, '#84cc16', 4); }); ov(cx, cy, 11, '#bef264'); [30, 150, 270].forEach(function (a) { var r = a * Math.PI / 180; ov(cx + Math.cos(r - 0.25) * 36, cy + Math.sin(r - 0.25) * 36, 8); ov(cx + Math.cos(r + 0.25) * 36, cy + Math.sin(r + 0.25) * 36, 8); }); ctx.fillStyle = '#bef264'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('3 locules · central axis · T.S.', cx, cy + 118); }
      if (t === 'parietal') { circ(cx, cy, 98); for (i = 0; i < 6; i++) { var a = i * 1.0472 + 0.4; ov(cx + Math.cos(a) * 83, cy + Math.sin(a) * 83, 9); } if (st.fs) { ctx.setLineDash([6, 4]); line(cx - 98, cy, cx + 98, cy, '#f87171', 3); ctx.setLineDash([]); } ctx.fillStyle = '#bef264'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(st.fs ? 'false septum → 2 chambers (mustard)' : 'ovules on inner wall · 1 chamber · T.S.', cx, cy + 118); }
      if (t === 'free') { circ(cx, cy, 98); line(cx, cy - 20, cx, cy + 20, '#bef264', 14); for (i = 0; i < 7; i++) { var b = i * 0.8976; ov(cx + Math.cos(b) * 30, cy + Math.sin(b) * 30, 7); } ctx.fillStyle = '#bef264'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('central column · NO septa · T.S.', cx, cy + 118); }
      if (t === 'basal') { ctx.fillStyle = '#1a2e05'; ctx.strokeStyle = '#84cc16'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(cx, cy, 68, 100, 0, 0, 7); ctx.fill(); ctx.stroke(); ov(cx, cy + 74, 16); ctx.fillStyle = '#bef264'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('single ovule at base · L.S.', cx, cy + 124); }
    }
    function render() {
      row.innerHTML = ''; row2.innerHTML = '';
      row.appendChild(VZ.btn('Learn', function () { st.quiz = false; render(); }, '34,197,94')); row.appendChild(VZ.btn('🎯 Quiz', function () { st.quiz = true; st.done = false; st.q = TYPES[VZ.rnd(5)][0]; render(); }, '244,63,94'));
      if (!st.quiz) {
        TYPES.forEach(function (t) { row2.appendChild(VZ.btn(t[1], function () { st.t = t[0]; render(); }, '245,158,11')); });
        if (st.t === 'parietal') row2.appendChild(VZ.btn('False septum on/off', function () { st.fs = !st.fs; render(); }, '248,113,113'));
        drawT(st.t); var tt = TYPES.filter(function (x) { return x[0] === st.t; })[0];
        info.innerHTML = '<b>' + tt[1] + '</b> — ' + tt[3] + '. <b>Example:</b> ' + tt[2] + '.';
      } else {
        drawT(st.q);
        TYPES.forEach(function (t) { row2.appendChild(VZ.btn(t[1], function () { if (st.done) return; st.done = true; st.n++; var ok = t[0] === st.q; if (ok) st.score++; var tt = TYPES.filter(function (x) { return x[0] === st.q; })[0]; info.innerHTML = (ok ? '<span class="ok">✅ Sahi</span>' : '<span class="bad">❌ Ye ' + tt[1] + ' hai</span>') + ' — ' + tt[3] + ' · <b>' + tt[2] + '</b> · Score ' + st.score + '/' + st.n; var nx = VZ.btn('Next ▶', function () { st.done = false; st.q = TYPES[VZ.rnd(5)][0]; render(); }, '34,197,94'); info.appendChild(VZ.h('div', '')); info.lastChild.appendChild(nx); }, '56,189,248')); });
        info.innerHTML = 'Ye kaun si placentation hai?';
      }
    }
    render();
  }

  /* ===== a11. Drupe — mango vs coconut layers ===== */
  function mountDrupe(host) {
    var c = VZ.canvas(host, 460, 300), ctx = c.ctx, W = c.w, H = c.h, st = { f: 'mango', sel: null };
    var F = {
      mango: [['epicarp', 'Epicarp', 1.0, '#f97316', 'Outer **thin** skin.'], ['mesocarp', 'Mesocarp', 0.9, '#fbbf24', '**Fleshy, EDIBLE** middle layer.'], ['endocarp', 'Endocarp', 0.5, '#a16207', 'Inner **stony hard** layer (stone).'], ['seed', 'Seed', 0.34, '#fde68a', 'Seed inside the stone (**one-seeded**).']],
      coconut: [['epicarp', 'Epicarp', 1.0, '#92400e', 'Outer smooth skin.'], ['mesocarp', 'Mesocarp (husk)', 0.92, '#b45309', '**FIBROUS** mesocarp (coir).'], ['endocarp', 'Endocarp (shell)', 0.7, '#451a03', '**Hard** shell.'], ['seed', 'Seed coat', 0.64, '#7c2d12', 'Thin brown coat.'], ['endo', 'Endosperm (kernel)', 0.6, '#f8fafc', '**Edible white kernel** = cellular endosperm.'], ['liq', 'Liquid endosperm', 0.4, '#bae6fd', 'Coconut **water** = free-nuclear liquid endosperm.']]
    };
    var row = VZ.row(), row2 = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    host.insertBefore(row, c.cv); host.insertBefore(row2, c.cv); host.appendChild(info);
    function md(s) { return s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
    function render() {
      row.innerHTML = ''; row2.innerHTML = ''; row.appendChild(VZ.btn('Mango', function () { st.f = 'mango'; st.sel = null; render(); }, '249,115,22')); row.appendChild(VZ.btn('Coconut', function () { st.f = 'coconut'; st.sel = null; render(); }, '180,83,9'));
      F[st.f].forEach(function (l) { row2.appendChild(VZ.btn(l[1], function () { st.sel = l[0]; render(); }, '56,189,248')); });
      var cx = W / 2, cy = H / 2, RX = 150, RY = 108; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      F[st.f].forEach(function (l) { ctx.fillStyle = l[3]; ctx.beginPath(); ctx.ellipse(cx, cy, RX * l[2], RY * l[2], st.f === 'mango' ? -0.3 : 0, 0, 7); ctx.fill(); });
      if (st.f === 'coconut') { ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 1; for (var i = 0; i < 90; i++) { var a = i * 0.0698, r1 = 0.74, r2 = 0.9; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * RX * r1, cy + Math.sin(a) * RY * r1); ctx.lineTo(cx + Math.cos(a) * RX * r2, cy + Math.sin(a) * RY * r2); ctx.stroke(); } ctx.fillStyle = '#e5e7eb'; ctx.beginPath(); ctx.arc(cx + RX * 0.5, cy - RY * 0.18, 6, 0, 7); ctx.fill(); }
      if (st.sel) { var l = F[st.f].filter(function (x) { return x[0] === st.sel; })[0]; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.ellipse(cx, cy, RX * l[2], RY * l[2], st.f === 'mango' ? -0.3 : 0, 0, 7); ctx.stroke(); ctx.setLineDash([]); info.innerHTML = '<b>' + l[1] + '</b> — ' + md(l[4]); }
      else info.innerHTML = '<b>Drupe</b>: ' + (st.f === 'mango' ? 'mango — epicarp (thin) · mesocarp (fleshy, edible) · endocarp (stony)' : 'coconut — mesocarp fibrous; edible part = endosperm') + '. Dono <b>monocarpellary superior ovary</b> se, <b>one-seeded</b>. Layer ka button dabao.';
    }
    render();
  }

  /* ===== a12. Seed explorer — dicot (bean) vs monocot (maize) ===== */
  function mountSeed(host) {
    var c = VZ.canvas(host, 460, 320), ctx = c.ctx, W = c.w, H = c.h, st = { s: 'dicot', sel: null };
    var P = {
      dicot: [['testa', 'Testa', 'Seed coat ki **outer** layer.'], ['tegmen', 'Tegmen', 'Seed coat ki **inner** layer.'], ['hilum', 'Hilum', '**Scar** jahan se seed **fruit se attached** tha.'], ['micropyle', 'Micropyle', 'Hilum ke upar **chhota pore**.'], ['cotyledon', 'Cotyledons (2)', 'Often **fleshy, reserve food**.'], ['plumule', 'Plumule', 'Embryonal axis ka ek end → **shoot**.'], ['radicle', 'Radicle', 'Axis ka doosra end → **root**.']],
      monocot: [['coat', 'Seed coat + fruit wall', '**Membranous**, generally **fused** with fruit wall.'], ['aleurone', 'Aleurone layer', '**Proteinous** layer: endosperm ko embryo se alag karti hai.'], ['endo', 'Endosperm', '**Bulky**, food store.'], ['scutellum', 'Scutellum', '**Single shield-shaped cotyledon**.'], ['coleoptile', 'Coleoptile', '**Plumule** ka sheath.'], ['plumule', 'Plumule', 'Shoot banane wala part.'], ['radicle', 'Radicle', 'Root banane wala part.'], ['coleorhiza', 'Coleorhiza', '**Radicle** ka sheath.']]
    };
    var row = VZ.row(), row2 = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    host.insertBefore(row, c.cv); host.insertBefore(row2, c.cv); host.appendChild(info);
    function md(s) { return s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
    function hl(id) { return st.sel === id; }
    function stroke(col, id, w) { ctx.strokeStyle = hl(id) ? '#ffffff' : col; ctx.lineWidth = hl(id) ? (w || 3) + 3 : (w || 3); }
    function draw() {
      var cx = W / 2, cy = H / 2 + 4; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      if (st.s === 'dicot') {
        ctx.fillStyle = '#7c2d12'; ctx.beginPath(); ctx.ellipse(cx, cy, 170, 108, 0, 0, 7); ctx.fill(); stroke('#b45309', 'testa', 5); ctx.stroke();
        ctx.fillStyle = '#d6b88c'; ctx.beginPath(); ctx.ellipse(cx, cy, 158, 96, 0, 0, 7); ctx.fill(); stroke('#fcd34d', 'tegmen', 3); ctx.stroke();
        ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.ellipse(cx - 40, cy, 100, 78, 0, 0, 7); ctx.ellipse(cx + 40, cy, 100, 78, 0, 0, 7); ctx.fill(); stroke('#a16207', 'cotyledon', 2); ctx.beginPath(); ctx.ellipse(cx - 40, cy, 100, 78, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx + 40, cy, 100, 78, 0, 0, 7); ctx.stroke();
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - 24, cy - 14); ctx.quadraticCurveTo(cx, cy + 6, cx + 70, cy + 70); ctx.stroke();
        stroke('#4ade80', 'plumule', 4); ctx.beginPath(); ctx.moveTo(cx - 24, cy - 14); ctx.lineTo(cx - 40, cy - 42); ctx.moveTo(cx - 24, cy - 14); ctx.lineTo(cx - 8, cy - 40); ctx.stroke();
        stroke('#fb923c', 'radicle', 7); ctx.beginPath(); ctx.moveTo(cx + 48, cy + 50); ctx.lineTo(cx + 74, cy + 92); ctx.stroke();
        ctx.fillStyle = hl('hilum') ? '#fff' : '#451a03'; ctx.beginPath(); ctx.ellipse(cx + 10, cy + 104, 18, 8, 0, 0, 7); ctx.fill();
        ctx.fillStyle = hl('micropyle') ? '#fff' : '#fde047'; ctx.beginPath(); ctx.arc(cx + 66, cy + 100, 5, 0, 7); ctx.fill();
      } else {
        var x0 = cx - 80, y0 = cy - 130, w = 160, h = 260;
        ctx.fillStyle = '#92400e'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 60); ctx.fill(); stroke('#f59e0b', 'coat', 4); ctx.stroke();
        ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.roundRect(x0 + 7, y0 + 7, w - 14, h - 14, 54); ctx.fill(); stroke('#fcd34d', 'aleurone', 3); ctx.stroke();
        ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.roundRect(x0 + 15, y0 + 15, w - 30, h - 30, 48); ctx.fill(); stroke('#ca8a04', 'endo', 2); ctx.stroke();
        ctx.save(); ctx.translate(x0 + 12, y0 + h - 16); ctx.scale(1.55, 1.55);
        ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.moveTo(0, -112); ctx.quadraticCurveTo(66, -108, 66, 0); ctx.lineTo(6, -22); ctx.closePath(); ctx.fill(); stroke('#c2410c', 'scutellum', 2); ctx.stroke();
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(22, -52); ctx.lineTo(22, -86); ctx.stroke();
        stroke('#4ade80', 'coleoptile', 2.4); ctx.beginPath(); ctx.moveTo(12, -50); ctx.lineTo(22, -100); ctx.lineTo(32, -50); ctx.stroke();
        stroke('#22c55e', 'plumule', 2.4); ctx.beginPath(); ctx.moveTo(22, -70); ctx.lineTo(22, -84); ctx.stroke();
        ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(22, -50); ctx.lineTo(22, -14); ctx.stroke();
        stroke('#fb7185', 'radicle', 3); ctx.beginPath(); ctx.moveTo(22, -40); ctx.lineTo(22, -20); ctx.stroke();
        stroke('#e879f9', 'coleorhiza', 2.4); ctx.beginPath(); ctx.moveTo(12, -46); ctx.lineTo(13, -6); ctx.lineTo(31, -6); ctx.lineTo(32, -46); ctx.stroke();
        ctx.restore();
      }
    }
    function render() {
      row.innerHTML = ''; row2.innerHTML = '';
      row.appendChild(VZ.btn('Dicot seed (bean/gram)', function () { st.s = 'dicot'; st.sel = null; render(); }, '244,63,94')); row.appendChild(VZ.btn('Monocot seed (maize)', function () { st.s = 'monocot'; st.sel = null; render(); }, '34,197,94'));
      P[st.s].forEach(function (p) { row2.appendChild(VZ.btn(p[1], function () { st.sel = p[0]; render(); }, '56,189,248')); });
      draw();
      var p = P[st.s].filter(function (x) { return x[0] === st.sel; })[0];
      info.innerHTML = p ? '<b>' + p[1] + '</b> — ' + md(p[2]) : (st.s === 'dicot' ? 'Dicot: <b>seed coat = testa + tegmen</b>; <b>hilum, micropyle</b>; 2 cotyledons; castor endospermic, bean/gram/pea non-endospermous.' : 'Monocot (maize): <b>generally endospermic</b> (orchids nahi); <b>aleurone</b>, <b>scutellum</b>, <b>coleoptile (plumule), coleorhiza (radicle)</b>. Part ka button dabao.');
    }
    render();
  }

  /* ===== a13. Floral formula + floral diagram lab ===== */
  function mountFormula(host) {
    var c = VZ.canvas(host, 460, 330), ctx = c.ctx, W = c.w, H = c.h;
    var FAM = {
      fab: { n: 'Fabaceae', f: '% ⚥ K<sub>(5)</sub> C<sub>1+2+(2)</sub> A<sub>(9)+1</sub> <u>G</u><sub>1</sub>', sym: '%', tok: [['%', 'zygomorphic'], ['⚥', 'bisexual'], ['K(5)', '5 sepals united (gamosepalous)'], ['C1+2+(2)', 'standard 1 + wings 2 + keel 2 (united)'], ['A(9)+1', 'diadelphous: 9 united + 1 free'], ['G̲1', 'monocarpellary, superior ovary']] },
      sol: { n: 'Solanaceae', f: '⊕ ⚥ K<sub>(5)</sub> C<sub>(5)</sub> A<sub>5</sub> <u>G</u><sub>(2)</sub>', sym: '⊕', tok: [['⊕', 'actinomorphic'], ['⚥', 'bisexual'], ['K(5)', '5 united sepals (persistent, valvate)'], ['C(5)', '5 united petals (valvate)'], ['A5', '5 stamens, epipetalous (arc above C and A)'], ['G̲(2)', '2 united carpels, superior, axile']] },
      lil: { n: 'Liliaceae', f: 'Br ⊕ ⚥ P<sub>(3+3)</sub> A<sub>3+3</sub> <u>G</u><sub>(3)</sub>', sym: '⊕', tok: [['Br', 'bracteate'], ['⊕', 'actinomorphic'], ['P(3+3)', '6 tepals (3+3), united'], ['A3+3', '6 stamens, epiphyllous'], ['G̲(3)', '3 united carpels (tricarpellary syncarpous), superior, axile']] },
      bra: { n: 'Brassicaceae [Extra]', f: '⊕ ⚥ K<sub>2+2</sub> C<sub>4</sub> A<sub>2+4</sub> <u>G</u><sub>(2)</sub>', sym: '⊕', tok: [['⊕', 'actinomorphic'], ['K2+2', '4 sepals in 2 whorls (free)'], ['C4', '4 free petals (cross)'], ['A2+4', 'tetradynamous: 2 short + 4 long'], ['G̲(2)', '2 united carpels, superior; parietal (false septum)']] }
    };
    var st = { f: 'sol', quiz: false, q: null, score: 0, n: 0, done: false };
    var row = VZ.row(), fbox = VZ.h('div', 'font-size:20px;font-weight:800;text-align:center;margin:6px 0;letter-spacing:1px'), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:4px');
    host.insertBefore(row, c.cv); host.insertBefore(fbox, c.cv); host.appendChild(info);
    function A(cx, cy, r, a0, a1, col, wd) { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke(); }
    function pet(cx, cy, r, a, rx, ry, col) { ctx.fillStyle = col; ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * r, cy + Math.sin(a) * r, rx, ry, a, 0, 7); ctx.fill(); ctx.stroke(); }
    function stam(x, y) { ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1; [-3, 3].forEach(function (d) { ctx.beginPath(); ctx.ellipse(x + d, y, 3.4, 5.2, 0, 0, 7); ctx.fill(); ctx.stroke(); }); }
    function carpel(cx, cy, n, plac) {
      ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 25, 0, 7); ctx.fill(); ctx.stroke(); var i, a;
      if (plac === 'axile') for (i = 0; i < n; i++) { a = i * 2 * Math.PI / n - Math.PI / 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 25, cy + Math.sin(a) * 25); ctx.stroke(); ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.arc(cx + Math.cos(a + Math.PI / n) * 11, cy + Math.sin(a + Math.PI / n) * 11, 3.2, 0, 7); ctx.fill(); }
      if (plac === 'parietal') { for (i = 0; i < 4; i++) { a = i * 1.5708 + 0.8; ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 19, cy + Math.sin(a) * 19, 3, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.moveTo(cx - 25, cy); ctx.lineTo(cx + 25, cy); ctx.stroke(); }
      if (plac === 'marginal') { ctx.fillStyle = '#b45309'; [-8, -3, 3, 8].forEach(function (d) { ctx.beginPath(); ctx.arc(cx + d, cy + 10, 3, 0, 7); ctx.fill(); }); }
    }
    function diagram(k) {
      var cx = 230 - 90, cy = 170, i, a; ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(cx, cy - 138, 5, 0, 7); ctx.fill(); ctx.font = '600 10px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('mother axis', cx + 9, cy - 134);
      if (k === 'sol') {
        for (i = 0; i < 5; i++) { a = i * 1.2566 - 1.5708 + 0.3; A(cx, cy, 108, a - 0.55, a + 0.55, '#22c55e', 6); } A(cx, cy, 108, 0, 7, 'rgba(34,197,94,.3)', 2);
        for (i = 0; i < 5; i++) { a = i * 1.2566 - 1.5708; pet(cx, cy, 78, a, 30, 18, '#f9a8d4'); } A(cx, cy, 78, 0, 7, 'rgba(244,114,182,.4)', 2);
        for (i = 0; i < 5; i++) { a = i * 1.2566 - 1.5708; var x = cx + Math.cos(a) * 54, y = cy + Math.sin(a) * 54; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 66, cy + Math.sin(a) * 66); ctx.lineTo(x, y); ctx.stroke(); stam(x, y); }
        carpel(cx, cy, 2, 'axile');
      }
      if (k === 'lil') {
        for (i = 0; i < 3; i++) { a = i * 2.0944 - 1.5708; pet(cx, cy, 88, a, 38, 20, '#fda4af'); } for (i = 0; i < 3; i++) { a = i * 2.0944 - 1.5708 + 1.0472; pet(cx, cy, 70, a, 34, 17, '#fb7185'); }
        for (i = 0; i < 6; i++) { a = i * 1.0472 - 1.5708; var x2 = cx + Math.cos(a) * 46, y2 = cy + Math.sin(a) * 46; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62); ctx.lineTo(x2, y2); ctx.stroke(); stam(x2, y2); }
        carpel(cx, cy, 3, 'axile'); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy + 128, 18, 0.2, 2.9); ctx.stroke(); ctx.fillStyle = '#e2e8f0'; ctx.fillText('bract', cx + 24, cy + 150);
      }
      if (k === 'fab') {
        A(cx, cy, 100, 0.2, 5.9, '#22c55e', 6);
        pet(cx, cy, 70, -1.5708, 44, 24, '#c084fc'); pet(cx, cy, 62, 3.1416, 26, 20, '#a78bfa'); pet(cx, cy, 62, 0, 26, 20, '#a78bfa'); pet(cx, cy, 46, 1.2, 15, 12, '#fde047'); pet(cx, cy, 46, 1.94, 15, 12, '#fde047');
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 30, 0.35, 2.7); ctx.stroke(); for (i = 0; i < 9; i++) { var aa = 0.35 + i * 0.2625; stam(cx + Math.cos(aa) * 30, cy + Math.sin(aa) * 30); } stam(cx - 28, cy - 16);
        carpel(cx, cy, 1, 'marginal');
      }
      if (k === 'bra') {
        for (i = 0; i < 4; i++) { a = i * 1.5708 - 1.5708 + 0.78; A(cx, cy, 104, a - 0.5, a + 0.5, '#22c55e', 6); }
        for (i = 0; i < 4; i++) { a = i * 1.5708 - 1.5708; pet(cx, cy, 76, a, 34, 22, '#fde047'); }
        [[0, -1], [0, 1]].forEach(function (p, ix) { stam(cx + 30, cy + (ix ? 32 : -32)); stam(cx - 30, cy + (ix ? 32 : -32)); }); stam(cx + 38, cy); stam(cx - 38, cy);
        carpel(cx, cy, 2, 'parietal');
      }
    }
    function render() {
      row.innerHTML = '';
      row.appendChild(VZ.btn('Floral diagram', function () { st.quiz = false; render(); }, '168,85,247')); row.appendChild(VZ.btn('🎯 Decode (formula → family)', function () { st.quiz = true; st.done = false; var ks = Object.keys(FAM); st.q = ks[VZ.rnd(ks.length)]; render(); }, '244,63,94'));
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      if (!st.quiz) {
        Object.keys(FAM).forEach(function (k) { row.appendChild(VZ.btn(FAM[k].n.replace(' [Extra]', ''), function () { st.f = k; render(); }, '56,189,248')); });
        var F = FAM[st.f]; diagram(st.f); fbox.innerHTML = F.f;
        ctx.fillStyle = '#e2e8f0'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(F.n, 8, 16); ctx.fillStyle = '#94a3b8'; ctx.font = '600 10px sans-serif'; ctx.fillText('outer → inner: calyx, corolla, stamens, carpels', 8, 322);
        var tx = 250; ctx.fillStyle = '#cbd5e1'; ctx.font = '600 11px sans-serif'; F.tok.forEach(function (t, i) { ctx.fillStyle = '#fbbf24'; ctx.fillText(t[0], tx, 70 + i * 40); ctx.fillStyle = '#cbd5e1'; ctx.fillText(t[1].length > 30 ? t[1].slice(0, 30) + '…' : t[1], tx, 84 + i * 40); });
        info.innerHTML = '<b>' + F.n + '</b> · bracket = <b>fusion</b>, arc = <b>adhesion</b> (Solanaceae: C aur A ke upar; Liliaceae: P aur A ke upar); <b>G̲ underline = superior ovary</b>.' + F.tok.map(function (t) { return '<br>• <b>' + t[0] + '</b> = ' + t[1]; }).join('');
      } else {
        fbox.innerHTML = FAM[st.q].f; ctx.fillStyle = '#94a3b8'; ctx.font = '600 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Ye formula kis family ka hai?', W / 2, 160);
        Object.keys(FAM).forEach(function (k) { row.appendChild(VZ.btn(FAM[k].n.replace(' [Extra]', ''), function () { if (st.done) return; st.done = true; st.n++; var ok = k === st.q; if (ok) st.score++; info.innerHTML = (ok ? '<span class="ok">✅ Sahi</span>' : '<span class="bad">❌ Ye ' + FAM[st.q].n + ' hai</span>') + ' · Score ' + st.score + '/' + st.n + '<br>' + FAM[st.q].tok.map(function (t) { return '• <b>' + t[0] + '</b> = ' + t[1]; }).join('<br>'); info.appendChild(VZ.h('div', '')); info.lastChild.appendChild(VZ.btn('Next ▶', function () { st.done = false; var ks = Object.keys(FAM); st.q = ks[VZ.rnd(ks.length)]; render(); }, '34,197,94')); }, '56,189,248')); });
        info.innerHTML = 'Clue lo: ⊕ ya %, K/C/P, A ka (9)+1, G ke carpels.';
      }
    }
    render();
  }

  NCM5.types.rootzone = mountRootZone; NCM5.types.modsort = mountModSort; NCM5.types.shoot3d = mountShoot3D; NCM5.types.phyllo3d = mountPhyllo3D;
  NCM5.types.inflo = mountInflo; NCM5.types.symmetry = mountSymmetry; NCM5.types.flower3d = mountFlower3D; NCM5.types.aestiv = mountAestiv;
  NCM5.types.androecium = mountAndroecium; NCM5.types.placenta = mountPlacenta; NCM5.types.drupe = mountDrupe; NCM5.types.seed = mountSeed; NCM5.types.floralformula = mountFormula;

  CH.anims = [
    { id: 'a1', t: 'Root tip — cells ka live conveyor (4 regions)', c: '56,189,248', hint: 'Region ka button dabao: cells ka size aur function dikhega.', cap: 'Meristem me chhoti dividing cells → elongation me lambi → maturation me root hairs.', html: W('rootzone') },
    { id: 'a2', t: 'Modification sorter + root-type sorter', c: '244,63,94', hint: 'Example dikhega — organ + function chuno; score banta hai.', cap: 'Root / stem / leaf modifications ko example se pakdo.', html: W('modsort') },
    { id: 'a3', t: '3D shoot + leaf (node, bud, simple/compound, venation)', c: '34,197,94', hint: 'Drag se ghumao; mode badlo.', cap: 'Axillary bud petiole ke axil me — leaflets ke axil me nahi.', html: W('shoot3d') },
    { id: 'a4', t: '3D phyllotaxy — alternate / opposite / whorled', c: '245,158,11', hint: 'Top view se leaves ka pattern dekho.', cap: 'Per node 1 / 2 / >2 leaves.', html: W('phyllo3d') },
    { id: 'a5', t: 'Inflorescence time-lapse — racemose vs cymose', c: '168,85,247', hint: 'Time slider chalao; numbers = opening order.', cap: 'Racemose acropetal; cymose basipetal.', html: W('inflo') },
    { id: 'a6', t: 'Symmetry tester — mirror plane ghumao', c: '244,63,94', hint: 'Flower chuno aur plane angle badlo.', cap: 'Actinomorphic any plane; zygomorphic one plane; asymmetric none.', html: W('symmetry') },
    { id: 'a7', t: '3D flower — hypogynous / perigynous / epigynous', c: '16,185,129', hint: 'Mode badlo; cut-away se ovary dekho.', cap: 'Ovary superior / half inferior / inferior.', html: W('flower3d') },
    { id: 'a8', t: 'Aestivation — valvate, twisted, imbricate, vexillary', c: '236,72,153', hint: 'Mode chuno; overlap pattern dekho.', cap: 'Calotropis · china rose · Cassia · pea.', html: W('aestiv') },
    { id: 'a9', t: 'Androecium builder — adelphy, epipetalous, epiphyllous', c: '34,197,94', hint: 'Mode chuno; anther T.S. bhi dekho.', cap: 'Mono = china rose; di = pea; poly = citrus.', html: W('androecium') },
    { id: 'a10', t: 'Placentation — learn + quiz', c: '245,158,11', hint: 'Learn me type + example; Quiz me random ovary pehchano.', cap: 'Marginal · axile · parietal · free central · basal.', html: W('placenta') },
    { id: 'a11', t: 'Drupe — mango vs coconut layers', c: '16,185,129', hint: 'Layer ka button dabao.', cap: 'Mango mesocarp edible; coconut edible = endosperm.', html: W('drupe') },
    { id: 'a12', t: 'Seed explorer — dicot vs monocot', c: '56,189,248', hint: 'Part chuno — drawing me highlight hoga.', cap: 'Testa/tegmen/hilum/micropyle; aleurone/scutellum/coleoptile/coleorhiza.', html: W('seed') },
    { id: 'a13', t: 'Floral formula + floral diagram lab', c: '168,85,247', hint: 'Family chuno; “Decode” me formula → family.', cap: 'Bracket = fusion; arc = adhesion; G̲ = superior.', html: W('floralformula') }
  ];
  window.NCERT_CHAPTERS.push(CH);
})();
