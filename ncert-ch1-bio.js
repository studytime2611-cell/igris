/* IGRIS — NCERT Lab : Biology Class XI · Chapter 1 — The Living World
 * Content + interactive 3-D taxonomy visualisation.
 * Figures: ncert-img-1.js (cropped source diagrams from the uploaded NCERT / Brush-Up PDFs).
 * Main content follows NCERT terminology and examples. Brush-Up-only explanations are marked [Extra].
 * PYQ trend table is transcribed from the user's chapter-wise blueprint screenshot; it is not independently re-counted.
 * Source note: the uploaded NCERT PDF ends during the Herbarium subsection. The remaining taxonomical-aid
 * descriptions below follow the standard full NCERT chapter wording; the supplied Brush-Up booklet is used
 * as a supporting revision source, not as the authority where its table formatting conflicts with NCERT.
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-11-1',
    subject: 'Biology',
    cls: 'XI',
    no: 1,
    unit: 'Diversity in the Living World',
    title: 'The Living World',
    emoji: '🌍',
    c: '56,189,248',
    imgFile: 'ncert-img-1.js',
    lead: 'Living world ki diversity ko samajhne ke liye pehle life ke features dekho → organisms ko identify aur name karo → similarities ke basis par classify karo → phir taxonomic hierarchy aur taxonomical aids use karo. Chapter ka core flow: **Living → Diversity → Taxonomy → Nomenclature → Hierarchy → Taxonomical Aids.**',
    weight: 'Tumhare supplied chapter-wise blueprint ke hisaab se 2020–2026 (Re-NEET 2026 included) me **5 questions**: Taxonomic Hierarchy **4**, Nomenclature **1**; difficulty split **2 Easy, 1 Medium, 2 Hard**. Brush-Up booklet ke overview me 1–2 MCQs/year likha hai, jo is screenshot ke count se match nahi karta — dono datasets ko mix nahi kiya gaya.',
    figNote: 'Diagram tab me NCERT Fig. 1.1 ka clean crop, Brush-Up ka living-features map aur custom-made SVG diagrams hain. 3-D tab me hierarchy ko drag karke rotate kar sakte ho aur organism/rank change kar sakte ho.',

    steps: [
      {
        id: 's1', c: '56,189,248', emoji: '🌍', t: 'Step 1 · Living World ka big picture — diversity aur biodiversity',
        link: 'l1',
        body: [
          'Living world me organisms ka range bahut wide hai — microscopic microbes se lekar plants aur large animals tak. Ye organisms cold mountains, forests, oceans, freshwater lakes, deserts aur hot springs jaise alag-alag habitats me milte hain.',
          '**Species** living organisms ka ek distinct kind/group represent karti hai. NCERT ke is text ke according known aur described species ki sankhya **1.7–1.8 million** range me di gayi hai. Exploration ke saath naye organisms identify hote rehte hain.',
          '**Biodiversity** = Earth par present organisms ki variety / number aur types. Sirf kitni species hain ye nahi, unki variety bhi important hai.',
          'Sabhi present-day organisms, aur jo organisms past me rahe, unke beech common genetic material share hota hai — bas sharing ka degree alag ho sakta hai. Isliye living world ko isolated boxes ki tarah nahi, related life forms ki diversity ki tarah samjho.',
          '[Extra] **Biodiversity conservation** ka base bhi yahi understanding hai: organisms ki identity, diversity aur relationships ko document karna.'
        ],
        key: ['Biodiversity = variety of life', 'Known species (NCERT text): 1.7–1.8 million', 'New species continue to be identified'],
        trick: '**Bio = life, diversity = variety** — organisms + unke types + unke habitats, sab diversity picture ka part hain.',
        neet: 'Species / biodiversity ka meaning aur known-described species ki NCERT figure direct statement-based question ban sakti hai.',
        cyu: [
          { q: 'NCERT text me known aur described species ki range kya di gayi hai?', a: '**1.7–1.8 million.** Ye known-described species ki count hai; total undiscovered diversity nahi.' },
          { q: 'Kya diversity sirf animals aur plants tak limited hai?', a: '**Nahi.** Microbes bhi living-world diversity ka important part hain.' }
        ]
      },
      {
        id: 's2', c: '245,158,11', emoji: '🌱', t: 'Step 2 · What is Living? — Growth aur Reproduction ki limitation',
        body: [
          '**Growth** me do aspects aate hain: **increase in mass** aur **increase in number of individuals**. Multicellular organisms me growth cell division se hoti hai; plants me ye life span ke dauran continuously ho sakti hai, jabki animals me body growth usually ek certain age tak hoti hai. Kuch tissues me baad me bhi cell division lost cells ko replace karta hai.',
          'Unicellular organisms me cell division se cell number badhta hai. In vitro culture me cells count karke growth observe kar sakte hain.',
          '**Important limitation:** mountains, boulders aur sand mounds bhi surface par material accumulate hone se size/mass badha sakte hain. Living organisms me growth **inside se** hoti hai; non-living me surface accumulation se. Isliye growth alone defining property nahi hai. Dead organism grow nahi karta.',
          '**Reproduction** = progeny banana, jisme parental features more or less similar hote hain. Sexual ke saath asexual methods bhi hoti hain: fungi me spores, yeast/Hydra me budding, Planaria me true regeneration, fungi/filamentous algae/moss protonema me fragmentation.',
          'Unicellular organisms (bacteria, unicellular algae, Amoeba) me reproduction aur growth ka distinction overlap kar sakta hai — cell number badhna dono ko represent kar sakta hai.',
          '**Exceptions:** mules, sterile worker bees aur infertile human couples reproduce nahi karte, phir bhi living hain. Isliye reproduction bhi all-inclusive defining feature nahi hai. Non-living objects apne aap reproduce/replicate nahi karte.'
        ],
        key: ['Growth = mass + individual number', 'Living growth = from inside', 'Reproduction has exceptions', 'Mule / sterile worker bee'],
        trick: '**Growth?** Mountain bhi badh sakta hai. **Reproduction?** Mule nahi karta. Dono alone life ko define nahi karte.',
        alert: '“All living organisms reproduce” **false**. “All living organisms grow” bhi definition ke liye enough nahi — living growth ko non-living accumulation se alag samjho.',
        cyu: [
          { q: 'Mountain ka size badhna aur plant ka grow karna kaise different hai?', a: 'Mountain me material **surface par accumulate** hota hai; living plant me growth **internal cell division** se hoti hai.' },
          { q: 'Planaria me NCERT ne kaunsi reproductive method ka example diya hai?', a: '**True regeneration** — fragmented organism lost part regenerate karke new organism ban sakta hai.' }
        ]
      },
      {
        id: 's3', c: '34,197,94', emoji: '🧬', t: 'Step 3 · Metabolism, Consciousness aur Emergent Properties',
        fig: 'f1', link: 'l2',
        body: [
          '**Metabolism** = body ke andar hone wali sabhi chemical reactions ka sum total. Biomolecules continuously bante aur convert hote rehte hain; thousands of reactions simultaneously chalti hain. Plants, animals, fungi aur microbes — sab metabolism show karte hain.',
          '**Metabolism living organisms ki defining feature hai.** Non-living objects metabolism show nahi karte. Lekin isolated metabolic reactions cell-free system / test tube me in vitro perform ho sakti hain. Aisi isolated reaction khud living thing nahi hoti — NCERT ise “living reaction” kehta hai. Isliye **cellular organisation of the body** life forms ki defining feature hai.',
          '**Response to stimuli:** organisms surroundings ko sense karke physical, chemical ya biological stimuli ka suitable response dete hain. Plants light, water, temperature, other organisms aur pollutants par respond karte hain. Prokaryotes se complex eukaryotes tak organisms environmental cues sense karte hain.',
          '**Consciousness** living organisms ki defining property hai. NCERT ke according humans self-consciousness bhi rakhte hain — yani apne aap ke baare me aware hote hain. Baaki organisms environment ke prati aware/respond karte hain.',
          '**Self-replication, self-organisation & interaction:** living systems apne components ko coordinated way me organise karte hain, genetic information ko next generation tak pass kar sakte hain, aur surroundings / other organisms ke saath interact karte hain. **Self-regulation** me internal processes coordinated rehte hain; Brush-Up diagram ka **homeostasis** label stable inner condition ko show karta hai. [Diagram cue] Heredity = traits ka transfer.',
          '**Emergent properties:** higher organisation ke features constituent units me individually present nahi hote; units ke interactions se emerge hote hain. Example: tissue ke properties constituent cells ke interaction se, aur organelle ke properties molecular components ke interaction se arise hote hain.',
          'NCERT ka overall description: living organisms **self-replicating, evolving, self-regulating interactive systems** hain jo external stimuli ka response de sakte hain.'
        ],
        key: ['Metabolism = all chemical reactions', 'Cellular organisation is defining', 'Consciousness is defining', 'Emergence = interaction se new property'],
        trick: '**M-C-E:** Metabolism, Consciousness, Emergence — growth/reproduction ke exceptions yaad rakhkar in core points ko separate rakho.',
        alert: 'In vitro reaction ≠ living organism. Reaction test tube me ho sakti hai, lekin isolated reaction ko living thing nahi bolte.',
        cyu: [
          { q: 'Kya isolated metabolic reaction test tube me ho sakti hai?', a: '**Haan.** Lekin isolated reaction khud living organism nahi; NCERT ise living reaction kehta hai.' },
          { q: 'Tissue ke emergent properties kahan se aate hain?', a: 'Constituent cells ke **interactions** se; property har cell me separately present hona zaroori nahi.' }
        ]
      },
      {
        id: 's4', c: '168,85,247', emoji: '🧭', t: 'Step 4 · Diversity ko study kaise karte hain — Taxonomy & Systematics',
        link: 'l3',
        body: [
          'Local names place-to-place change ho sakte hain; isse communication me confusion hota hai. Isliye organism ko globally same scientific name dena zaroori hai.',
          '**Identification** = organism ko correctly recognise karna aur decide karna ki woh kaunsa organism hai. Correct description / identity ke bina scientific naming possible nahi.',
          '**Nomenclature** = organism ko standard scientific name dena, taaki same organism duniya bhar me same accepted name se jaana jaye. Plants aur animals ke liye international naming codes follow hote hain.',
          '**Classification** = organisms ko easily observable characters / similarities ke basis par convenient groups (categories) me arrange karna.',
          '**Taxonomy** me basic processes include hote hain: **characterisation, identification, classification aur nomenclature**. Modern taxonomic studies me external + internal structure, cell structure, development process aur ecological information important hain.',
          '**Taxa (singular: taxon)** = classification ke actual groups/categories jo different ranks par ho sakte hain. Example: plants, animals, mammals, dogs — sab different levels ke taxa ho sakte hain.',
          '**Systematics** = organisms ki diversity aur relationships ka systematic study; ye evolutionary relationships ko bhi consider karta hai. Word Latin **systema** se aaya; Linnaeus ne *Systema Naturae* title use kiya.'
        ],
        key: ['Taxonomy = 4 basic processes', 'Characterisation → Identification → Classification → Nomenclature', 'Systematics includes evolutionary relationships'],
        trick: '**C-I-C-N**: Characterise → Identify → Classify → Name. Systematics me evolutionary relationship bhi add hota hai.',
        alert: 'Identification, nomenclature aur classification **same process nahi** hain. NEET inke definitions ko options me swap karta hai.',
        cyu: [
          { q: 'Systematics ko taxonomy se kaise distinguish karoge?', a: 'Systematics organisms ki diversity ko **evolutionary relationships** ke saath study karta hai; taxonomy ke core steps characterisation, identification, classification aur nomenclature hain.' }
        ]
      },
      {
        id: 's5', c: '236,72,153', emoji: '✍️', t: 'Step 5 · Binomial Nomenclature — scientific name ke 2 parts',
        fig: 'f3',
        body: [
          '**Binomial nomenclature** = organism ka scientific name do components me: **Generic name (genus) + specific epithet**. Ye system Carolus Linnaeus ne diya aur biologists worldwide follow karte hain.',
          'Example: *Mangifera indica* — **Mangifera = genus**, **indica = specific epithet**. First word genus batata hai; second component specific epithet.',
          '**Rule 1:** biological names generally Latin me hote hain ya Latinised hote hain, chahe origin kisi bhi language ka ho. Printed name *italics* me likhte hain.',
          '**Rule 2:** first word (Genus) ka first letter **Capital**; specific epithet **small letter** se start hota hai. Example: *Mangifera indica*, not *mangifera Indica*.',
          '**Rule 3:** handwritten answer me dono words ko **separately underline** karte hain; printed form me dono italic. Underline ek hi continuous line me mat jodo.',
          '**Rule 4:** scientific name ke baad author ka abbreviated name aa sakta hai — e.g. *Mangifera indica* Linn. Yahan **Linn.** Linnaeus ko indicate karta hai; author abbreviation binomial ke do components me se ek nahi hai.',
          '[Extra] Plants ke naming code ko NCERT text me **ICBN** aur animals ke liye **ICZN** kaha gaya hai. Newer terminology me botanical code ko ICN bhi kaha jaata hai; exam/NCERT phrasing me ICBN label ko pehchaano.'
        ],
        key: ['2 words: Genus + specific epithet', 'Genus Capital · epithet lowercase', 'Printed italics / handwritten separate underline', 'Author abbreviation after name'],
        trick: '**G-C / S-s** = Genus Capital, Specific epithet small. *Mangifera indica* — dono words separately italic/underline.',
        alert: 'Specific epithet akela complete scientific name nahi hota. *indica* alone nahi; **Mangifera indica** binomial hai. Author “Linn.” third component nahi — author citation hai.',
        neet: 'Supplied blueprint me Nomenclature ka 1 question (2026) mark hai. Genus/specific epithet, capitalisation aur italics/underlining ko pakka karo.',
        cyu: [
          { q: '*Homo sapiens* me genus aur specific epithet kaun sa hai?', a: '**Homo = genus**; **sapiens = specific epithet**.' },
          { q: 'Handwritten scientific name me kya karna chahiye?', a: 'Dono words ko **separately underline** karna chahiye.' }
        ]
      },
      {
        id: 's6', c: '245,158,11', emoji: '🪜', t: 'Step 6 · Taxonomic Hierarchy — broad se specific tak',
        fig: 'f2', viz: 'taxa3d',
        body: [
          'Classification ek single step nahi hota. Ye **hierarchy of steps** hoti hai; har step ek rank/category represent karta hai. Saari categories milkar **taxonomic hierarchy** banati hain.',
          '**Broad → specific sequence:** Kingdom → Phylum / Division → Class → Order → Family → Genus → Species. NCERT Fig. 1.1 is hierarchy ko **ascending order me Species se Kingdom** ki taraf dikhata hai. Animals me **Phylum**, plants me **Division** term use hota hai.',
          '**Species sabse lowest category** hai. Kingdom highest/broadest category hai. Har rank ko taxonomic category kehte hain; category ke actual biological group ko taxon (plural taxa) kaha jaata hai.',
          'Kingdom ki taraf upar jaane par **common characteristics ki sankhya decrease** hoti hai aur group broad hota jaata hai. Species ki taraf neeche aane par shared characters zyada specific/common hote hain.',
          'Lower taxa me members ke common characters zyada hote hain. Higher taxonomic categories me same-rank groups ke relationships determine karna comparatively difficult hota hai; classification complex hota hai.',
          'NCERT note: main ranks ke beech **sub-categories** bhi develop ki ja sakti hain, taaki taxa ko aur precise / scientific way se place kiya ja sake.',
          '[Extra] Mnemonic: **King Philip Came Over For Good Soup** = Kingdom, Phylum, Class, Order, Family, Genus, Species.'
        ],
        key: ['K → P/D → C → O → F → G → S', 'Lowest = Species', 'Highest = Kingdom', 'Upward: common characters decrease'],
        trick: '**K P C O F G S** — “King Philip Came Over For Good Soup”. NCERT ka ascending direction Species → Kingdom hai; broad-to-specific poochhe to sequence ulta likho. Wording carefully read karo.',
        alert: 'Hierarchy ko reverse mat karna: **Kingdom broadest**, **Species most specific**. Plants ke liye Phylum ke place par Division.',
        neet: 'Blueprint me Taxonomic Hierarchy sabse tested area hai: 4 questions. Rank order + example table dono prepare karo.',
        cyu: [
          { q: 'Genus ke just above kaunsa taxonomic rank aata hai?', a: '**Family.** Order → Family → Genus → Species.' },
          { q: 'Kingdom ki taraf move karne par common characters ka trend?', a: 'Common characters ki sankhya **decrease** hoti hai.' }
        ]
      },
      {
        id: 's7', c: '34,197,94', emoji: '🧩', t: 'Step 7 · Species se Kingdom — har taxonomic category ka meaning',
        fig: 'f4',
        body: [
          '**Species:** fundamental similarities wale individual organisms ka group; closely related species ko distinguish karne ke liye distinct morphological differences dekhe jaate hain. NCERT example: *Mangifera indica*, *Solanum tuberosum*, *Panthera leo*.',
          '**Genus:** closely related species ka group. Potato (*Solanum tuberosum*) aur brinjal (*Solanum melongena*) same genus **Solanum** me; lion, leopard, tiger same genus **Panthera** me.',
          '**Family:** related genera ka group; genus/species se comparatively fewer characters common hote hain. Plants: *Solanum*, *Petunia*, *Datura* → **Solanaceae**. Animals: *Panthera* + *Felis* → **Felidae**; dogs separate family **Canidae**.',
          '**Order:** related families ka assemblage. Animal example: **Carnivora** me Felidae aur Canidae. Plant example NCERT text: Convolvulaceae aur Solanaceae ko Polymoniales order me rakha gaya hai, mainly floral characters ke basis par.',
          '**Class:** related orders ka group. Example: order **Primata** + order **Carnivora** → class **Mammalia**.',
          '**Phylum:** related classes ka group (animals). Fishes, amphibians, reptiles, birds aur mammals — notochord + dorsal hollow neural system ke common features ki wajah se **Chordata** phylum me.',
          '**Division:** plants me classes ko higher category me group karne ke liye Phylum ka equivalent term. **Kingdom:** various phyla/divisions ko include karne wali highest category; e.g. Animalia and Plantae.',
          '[Extra] Biological Species Concept me species ko interbreeding natural populations aur reproductive isolation se define kiya jaata hai. Is chapter ke NCERT taxonomy paragraph me fundamental similarities + morphological distinction wording follow karo.'
        ],
        key: ['Species = lowest · Genus = related species', 'Family = related genera', 'Order = related families', 'Class = related orders', 'Phylum/Division = related classes', 'Kingdom = highest'],
        trick: 'Rank ko yaad rakhne ke saath **har rank kis group ka collection hai** ye pakka karo: Species → individuals; Genus → species; Family → genera; Order → families; Class → orders; Phylum/Division → classes.',
        alert: 'Species definition me Brush-Up booklet ka “interbreeding” short definition extra concept hai. NCERT chapter ke exact taxonomy wording ko ignore mat karna: **fundamental similarities + morphological differences**.',
        cyu: [
          { q: 'Potato aur brinjal same genus me hain. Genus ka naam?', a: '**Solanum.** Potato = *Solanum tuberosum*, brinjal = *Solanum melongena*.' },
          { q: 'Carnivora order me NCERT ne kaunsi do animal families ka example diya?', a: '**Felidae** aur **Canidae**.' }
        ]
      },
      {
        id: 's8', c: '16,185,129', emoji: '🧪', t: 'Step 8 · Taxonomical Aids-I — actual specimens aur living collections',
        fig: 'f5', link: 'l4',
        body: [
          'Taxonomical studies agriculture, forestry, industry aur bio-resources ki diversity samajhne me useful hain. Correct identification ke liye intensive field + laboratory studies aur actual specimens ka collection important hai.',
          '**Herbarium:** collected plant specimens ka storehouse. Specimens ko **dried, pressed aur preserved on sheets** kiya jaata hai; sheets accepted classification system ke according arranged hoti hain. Har sheet par label hota hai — date/place of collection, English/local/botanical name, family, collector name etc. Herbaria quick referral system bhi hain.',
          '**Botanical Gardens:** specialised gardens jahan **living plants** reference aur identification ke liye maintained hote hain. Har plant ke saath botanical/scientific name aur family ka label hota hai. Famous examples: Kew (England), Indian Botanical Garden (Howrah), National Botanical Research Institute (Lucknow).',
          '**Museum:** preserved plant aur animal specimens ka collection. Specimens preservative solution wale jars/containers ya dry form me ho sakte hain; insects insect boxes me pinned, large birds/mammals stuffed-preserved, aur animal skeletons bhi ho sakte hain. Biological museums educational institutes me commonly set up hote hain.',
          '**Zoological Parks (Zoos):** wild animals ko protected environment me human care ke under rakha jaata hai. Food habits aur behaviour study karne me help milti hai; conditions ko as far as possible natural habitat jaisa rakha jaata hai.'
        ],
        key: ['Herbarium = dried + pressed plant sheets', 'Botanical garden = living plants', 'Museum = preserved specimens', 'Zoo = living wild animals in protected care'],
        trick: '**H-B-M-Z:** Herbarium (sheet), Botanical Garden (live plant), Museum (preserved), Zoo (live animal).',
        alert: 'Herbarium aur Botanical Garden ko confuse mat karna: Herbarium me **dried pressed specimens**, botanical garden me **living plants**.',
        cyu: [
          { q: 'Herbarium sheet ke label par kaunsi information mil sakti hai?', a: 'Date/place of collection, English/local/botanical names, family aur collector ka naam.' },
          { q: 'Animal ke food habits aur behaviour observe karne ke liye kaunsa taxonomical aid?', a: '**Zoological Park (Zoo)** — protected environment me living wild animals.' }
        ]
      },
      {
        id: 's9', c: '168,85,247', emoji: '🔑', t: 'Step 9 · Taxonomical Aids-II — Key, Flora, Manuals, Monographs',
        link: 'l4',
        body: [
          '**Key:** plants/animals ki identification me similarities aur dissimilarities use karta hai. Key me opposite/contrasting characters ke options diye jaate hain; har choice pair ko **couplet** kehte hain. Dono options me se ek accept aur doosra reject hota hai.',
          'Key ki har individual statement ko **lead** kehte hain. Family, genus, species jaise different taxonomic categories ke liye separate keys required ho sakti hain. Keys generally **analytical** nature ki hoti hain.',
          '**Flora:** kisi given area ke plants ke habitat aur distribution ka actual account. Ye us area me milne wali plant species ka **index** provide karti hai.',
          '**Manuals:** kisi area me species ke names ki identification ke liye information provide karte hain — ready reference.',
          '**Monographs:** kisi **one taxon** par detailed information contain karte hain.',
          '[Extra] **Catalogues:** plants/animals ki systematically arranged list aur brief descriptions; identification ke liye reference. NCERT summary me recording descriptions ke means ke roop me mention hota hai.',
          'Fast difference: **Flora = area ke plants + habitat/distribution**, **Manual = names identify karne ki ready reference**, **Monograph = one taxon**.'
        ],
        key: ['Couplet = pair of contrasting choices', 'Lead = one statement in a key', 'Flora = area plants + habitat/distribution', 'Manual = area species names', 'Monograph = one taxon'],
        trick: '**F-M-M:** Flora = field/area, Manual = names, Monograph = one taxon. Key = couplet + leads.',
        alert: 'Couplet aur lead same nahi: **couplet = two contrasting leads/options ka pair**; **lead = individual statement**.',
        cyu: [
          { q: 'Key me “couplet” aur “lead” ka difference?', a: '**Couplet** = contrasting alternatives ka pair; **lead** = key ki ek individual statement.' },
          { q: 'Kisi ek taxon par detailed information kahan milegi?', a: '**Monograph.** Flora kisi area ke plants par hoti hai.' }
        ]
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/lw-characteristics.jpg', t: 'Living features — quick visual map (Brush-Up crop)', cap: 'Diagram me growth, reproduction, response, cellular structure, metabolism, heredity aur homeostasis ko living state ke around dikhaya gaya hai. NCERT ke defining-property discussion ko Step 2–3 me separately samjho.', c: '56,189,248' },
      { id: 'f2', src: 'ncert/lw-taxonomic-hierarchy.jpg', t: 'NCERT Fig 1.1 · Taxonomic hierarchy', cap: 'Species se Kingdom ki taraf ascending hierarchy: Species → Genus → Family → Order → Class → Phylum/Division → Kingdom. Diagram me arrows ascending direction dikhate hain.', c: '245,158,11' },
      { id: 'f3', t: 'Binomial nomenclature — name ko break karke samjho', cap: 'Genus ka first letter capital; specific epithet lowercase. Printed name italics me, handwritten name me dono words separately underline.', c: '236,72,153', svg: `<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Binomial nomenclature parts"><rect x="12" y="12" width="696" height="226" rx="18" fill="#101b34" stroke="#475569"/><text x="360" y="48" fill="#e2e8f0" font-size="19" font-weight="700" text-anchor="middle">Scientific name = 2 components</text><rect x="90" y="80" width="225" height="74" rx="13" fill="#1d4ed8" opacity=".85"/><rect x="405" y="80" width="225" height="74" rx="13" fill="#7c3aed" opacity=".85"/><text x="202" y="124" fill="#fff" font-size="28" font-style="italic" text-anchor="middle">Mangifera</text><text x="517" y="124" fill="#fff" font-size="28" font-style="italic" text-anchor="middle">indica</text><text x="202" y="180" fill="#bfdbfe" font-size="16" text-anchor="middle">Genus · Capital M</text><text x="517" y="180" fill="#ddd6fe" font-size="16" text-anchor="middle">Specific epithet · small i</text><text x="360" y="217" fill="#fbbf24" font-size="15" font-weight="700" text-anchor="middle">Printed: italicise both · Handwritten: underline separately</text></svg>` },
      { id: 'f4', t: 'Taxonomic categories — group ka level kaise badhta hai?', cap: 'Seven ranks alag-alag dikhaye hain. Top (Kingdom) broadest; bottom (Species) most specific. NCERT Fig. 1.1 me ascending direction Species se Kingdom hoti hai.', c: '34,197,94', svg: `<svg viewBox="0 0 720 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seven taxonomic ranks from Kingdom to Species"><rect x="8" y="8" width="704" height="374" rx="18" fill="#0b172d" stroke="#334155"/><g font-family="Arial,sans-serif" font-weight="700" text-anchor="middle"><rect x="112" y="28" width="496" height="38" rx="9" fill="#f59e0b"/><text x="360" y="53" font-size="19" fill="#241400">KINGDOM · broadest</text><rect x="132" y="76" width="456" height="38" rx="9" fill="#38bdf8"/><text x="360" y="101" font-size="18" fill="#072033">PHYLUM / DIVISION</text><rect x="152" y="124" width="416" height="38" rx="9" fill="#a78bfa"/><text x="360" y="149" font-size="18" fill="#1d103f">CLASS</text><rect x="172" y="172" width="376" height="38" rx="9" fill="#34d399"/><text x="360" y="197" font-size="18" fill="#062d20">ORDER</text><rect x="192" y="220" width="336" height="38" rx="9" fill="#fb7185"/><text x="360" y="245" font-size="18" fill="#3b0714">FAMILY</text><rect x="212" y="268" width="296" height="38" rx="9" fill="#facc15"/><text x="360" y="293" font-size="18" fill="#302400">GENUS</text><rect x="232" y="316" width="256" height="38" rx="9" fill="#22c55e"/><text x="360" y="341" font-size="18" fill="#052e16">SPECIES · most specific</text></g><text x="360" y="372" font-size="11" fill="#cbd5e1" text-anchor="middle">Higher rank = broader group · Fewer common characters</text></svg>` },
      { id: 'f5', t: 'Taxonomical aids — kis ka use kab?', cap: 'Actual specimens, living collections aur reference tools milkar identification, naming aur classification me help karte hain.', c: '16,185,129', svg: `<svg viewBox="0 0 720 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Taxonomical aids overview"><rect x="8" y="8" width="704" height="354" rx="18" fill="#0b172d" stroke="#334155"/><rect x="225" y="25" width="270" height="50" rx="14" fill="#0f766e"/><text x="360" y="56" text-anchor="middle" font-size="19" font-weight="700" fill="#ecfeff">TAXONOMICAL AIDS</text><path d="M360 75 V95 M120 95 H600 M120 95 V116 M360 95 V116 M600 95 V116" stroke="#94a3b8" stroke-width="2" fill="none"/><rect x="28" y="116" width="185" height="82" rx="12" fill="#164e63"/><text x="120" y="145" fill="#cffafe" font-size="17" font-weight="700" text-anchor="middle">Specimen store</text><text x="120" y="171" fill="#e0f2fe" font-size="13" text-anchor="middle">Herbarium · Museum</text><rect x="267" y="116" width="186" height="82" rx="12" fill="#365314"/><text x="360" y="145" fill="#ecfccb" font-size="17" font-weight="700" text-anchor="middle">Living collections</text><text x="360" y="171" fill="#f7fee7" font-size="13" text-anchor="middle">Botanical garden · Zoo</text><rect x="506" y="116" width="186" height="82" rx="12" fill="#581c87"/><text x="599" y="145" fill="#f3e8ff" font-size="17" font-weight="700" text-anchor="middle">Reference tools</text><text x="599" y="171" fill="#faf5ff" font-size="13" text-anchor="middle">Key · Flora · Manual</text><rect x="115" y="235" width="490" height="85" rx="15" fill="#1e293b" stroke="#64748b"/><text x="360" y="267" fill="#f8fafc" font-size="20" font-weight="700" text-anchor="middle">Correct identification</text><text x="360" y="294" fill="#cbd5e1" font-size="15" text-anchor="middle">→ nomenclature → classification</text><path d="M120 198 V218 H360 V235 M360 198 V235 M599 198 V218 H360" stroke="#94a3b8" stroke-width="2" fill="none"/></svg>` }
    ],

    flows: [
      { id: 'w1', t: 'Living features — why single criteria are not enough', c: '245,158,11', nodes: [
        ['Growth', 'Mountains/boulders bhi accumulate karke grow kar sakte hain → defining nahi'],
        ['Reproduction', 'Mule, sterile worker bee etc. exceptions → all-inclusive nahi'],
        ['Metabolism', 'All living organisms me; isolated in-vitro reaction itself living thing nahi'],
        ['Cellular organisation + Consciousness', 'NCERT: cellular organisation aur consciousness defining properties'],
        ['Emergence', 'Interactions se higher-level properties arise hoti hain'] ] },
      { id: 'w2', t: 'Taxonomy ka basic workflow — 4 core processes', c: '168,85,247', nodes: [
        ['Characterisation', 'Organism ke characters note karo'],
        ['Identification', 'Correctly recognise / match organism'],
        ['Classification', 'Similarities ke basis par categories me group karo'],
        ['Nomenclature', 'Accepted scientific name assign karo'],
        ['Systematics', 'Evolutionary relationships ko bhi include karta hai'] ] },
      { id: 'w3', t: 'Binomial nomenclature — name ko read kaise karein', c: '236,72,153', nodes: [
        ['Mangifera indica', 'Two-word scientific name'],
        ['Mangifera', 'Genus — first word, initial capital'],
        ['indica', 'Specific epithet — second word, lowercase'],
        ['Printed / handwritten form', 'Italics / separately underline both words'],
        ['Linn.', 'Author abbreviation name ke baad; binomial ka third part nahi'] ] },
      { id: 'w4', t: 'Taxonomic hierarchy — broad to specific', c: '245,158,11', nodes: [
        ['Kingdom', 'Highest / broadest rank'],
        ['Phylum (animals) / Division (plants)', 'Related classes'],
        ['Class', 'Related orders'],
        ['Order', 'Related families'],
        ['Family', 'Related genera'],
        ['Genus', 'Related species'],
        ['Species', 'Lowest / most specific category'] ] },
      { id: 'w5', t: 'Taxonomical aids — specimen vs living vs reference', c: '16,185,129', nodes: [
        ['Herbarium', 'Dried, pressed plant specimens on sheets'],
        ['Botanical garden', 'Living plants for reference'],
        ['Museum', 'Preserved plant/animal specimens, jars, dry material, skeletons'],
        ['Zoological park', 'Living wild animals in protected human care'],
        ['Key / Flora / Manual / Monograph', 'Identification choice / area plants / names / one taxon'] ] },
      { id: 'w6', t: 'Dichotomous key — couplet aur lead', c: '34,197,94', nodes: [
        ['Observe a character', 'Example: leaves simple vs compound'],
        ['Choose between two contrasting statements', 'One option accepted, the other rejected'],
        ['A pair of alternatives = couplet', 'Two contrasting choices together'],
        ['Each individual statement = lead', 'Follow the selected lead to next step / identity'] ] }
    ],

    tables: [
      { id: 't1', t: 'Living vs non-living — defining-property traps', c: '245,158,11', head: ['Feature', 'Living organisms', 'Important limitation / NCERT point'], rows: [
        ['Growth', 'Internal growth by cell division; mass + cell/individual number', 'Mountains, boulders, sand mounds can grow by surface accumulation; growth alone defining nahi'],
        ['Reproduction', 'Sexual / asexual methods', 'Mule, sterile worker bees, infertile couples exceptions; all-inclusive defining nahi'],
        ['Metabolism', 'Sum total of body chemical reactions', 'In-vitro isolated reactions possible, but isolated reaction is not itself a living organism'],
        ['Response / consciousness', 'Sense environment and respond to stimuli', 'Consciousness is defining property; humans have self-consciousness too'],
        ['Emergence', 'Higher-level properties arise from interactions', 'Tissue / organelle properties interactions se emerge hote hain']
      ], note: 'NCERT ka conclusion ratne se better hai — har feature ke saath uski limitation samjho.' },
      { id: 't2', t: 'Identification vs Nomenclature vs Classification vs Taxonomy', c: '168,85,247', head: ['Term', 'Meaning', 'Example / cue'], rows: [
        ['Characterisation', 'Characters / features ka description', 'External, internal, cellular, developmental, ecological features'],
        ['Identification', 'Organism ko correctly recognise karna', 'Is specimen kaunsa organism hai?'],
        ['Nomenclature', 'Standard scientific name dena', 'Mangifera indica'],
        ['Classification', 'Similarities ke basis par convenient groups banana', 'Mammals, insects, plants etc.'],
        ['Taxonomy', 'Characterisation + identification + classification + nomenclature', 'Basic taxonomic processes'],
        ['Systematics', 'Diversity + relationships, evolutionary relationships included', 'Linnaeus: Systema Naturae']
      ] },
      { id: 't3', t: 'Binomial nomenclature — rules at one glance', c: '236,72,153', head: ['Rule', 'Correct format', 'Example'], rows: [
        ['Two components', 'Genus + specific epithet', '*Mangifera indica*'],
        ['Genus', 'First word; initial capital', '*Mangifera*'],
        ['Specific epithet', 'Second word; lowercase', '*indica*'],
        ['Printed name', 'Both words italicised', '*Mangifera indica*'],
        ['Handwritten name', 'Both words separately underlined', 'Mangifera / indica — separate underlines'],
        ['Author citation', 'Abbreviated author name after specific epithet', '*Mangifera indica* Linn.']
      ], note: 'Name ke do parts hi binomial hain. “Linn.” author citation hai; scientific name ke genus/specific epithet se alag.' },
      { id: 't4', t: 'Taxonomic hierarchy — rank aur group relation', c: '245,158,11', head: ['Rank', 'Contains / represents', 'Yaad rakhne wali baat'], rows: [
        ['Kingdom', 'Different phyla (animals) / divisions (plants)', 'Highest rank'],
        ['Phylum / Division', 'Related classes', 'Animal = Phylum; Plant = Division'],
        ['Class', 'Related orders', 'e.g. Mammalia'],
        ['Order', 'Related families', 'e.g. Carnivora'],
        ['Family', 'Related genera', 'e.g. Felidae / Solanaceae'],
        ['Genus', 'Related species', 'e.g. Panthera / Solanum'],
        ['Species', 'Fundamentally similar individuals; lowest category', 'e.g. sapiens is specific epithet in Homo sapiens']
      ], note: 'Kingdom ki taraf jaoge to group broader hota hai aur common characters decrease hote hain.' },
      { id: 't5', t: 'NCERT Table 1.1 — four organisms and their taxonomic categories', c: '34,197,94', head: ['Common name', 'Biological name', 'Genus', 'Family', 'Order', 'Class', 'Phylum / Division'], rows: [
        ['Man', '*Homo sapiens*', 'Homo', 'Hominidae', 'Primata', 'Mammalia', 'Chordata'],
        ['Housefly', '*Musca domestica*', 'Musca', 'Muscidae', 'Diptera', 'Insecta', 'Arthropoda'],
        ['Mango', '*Mangifera indica*', 'Mangifera', 'Anacardiaceae', 'Sapindales', 'Dicotyledonae', 'Angiospermae'],
        ['Wheat', '*Triticum aestivum*', 'Triticum', 'Poaceae', 'Poales', 'Monocotyledonae', 'Angiospermae']
      ], note: 'Mango row ko uploaded Brush-Up table me column alignment issue tha; yahan NCERT Table 1.1 ke according correct placement diya hai.' },
      { id: 't6', t: 'Taxonomical aids — specimen / living collection / reference tool', c: '16,185,129', head: ['Aid', 'What is stored / used', 'Exam cue'], rows: [
        ['Herbarium', 'Dried, pressed, preserved plant specimens on sheets', 'Label: date/place, names, family, collector'],
        ['Botanical garden', 'Living plants for reference', 'Plant label: scientific name + family'],
        ['Museum', 'Preserved plants/animals; jars, dry specimens, pinned insects, skeletons', 'Educational institutions me common'],
        ['Zoological park', 'Living wild animals under protected human care', 'Food habits + behaviour study'],
        ['Key', 'Identification using contrasting characters', 'Couplet + lead; analytical'],
        ['Flora', 'Area ke plants ka habitat/distribution account', 'Plant species ka index'],
        ['Manual', 'Species names identify karne ki information', 'Ready reference'],
        ['Monograph', 'Information on one taxon', 'One taxon = one monograph focus'],
        ['Catalogue [Extra]', 'Systematically arranged list with brief descriptions', 'Reference for identification']
      ] }
    ],

    traps: [
      { t: 'Growth is not exclusive to living', trap: 'Sirf living organisms hi grow karte hain.', right: 'Mountains, boulders aur sand mounds bhi surface accumulation se grow kar sakte hain. Living growth internal hoti hai.', c: '245,158,11' },
      { t: 'Reproduction is not universal', trap: 'Har living organism offspring produce karta hai.', right: 'Mule, sterile worker bee aur infertile human couples reproduce nahi karte; phir bhi living hain.', c: '244,63,94' },
      { t: 'Growth vs reproduction in unicellular organisms', trap: 'Unicellular organism me dono hamesha separate events hain.', right: 'Bacteria, unicellular algae, Amoeba me cell number increase growth aur reproduction dono ko represent kar sakta hai.', c: '245,158,11' },
      { t: 'In-vitro metabolism', trap: 'Test tube me metabolic reaction ho rahi hai, to test tube system living hai.', right: 'Isolated reaction in vitro ho sakti hai, par reaction khud living organism nahi. Cellular organisation of body defining hai.', c: '34,197,94' },
      { t: 'Consciousness vs self-consciousness', trap: 'Sirf humans stimuli sense karte hain.', right: 'All organisms environmental cues sense/respond karte hain; NCERT humans ko self-conscious batata hai.', c: '34,197,94' },
      { t: 'Identification vs nomenclature', trap: 'Organism ko name dena hi uski identification hai.', right: 'Identification = organism ko recognise karna; nomenclature = accepted standard name assign karna.', c: '168,85,247' },
      { t: 'Classification vs taxonomy', trap: 'Taxonomy sirf classification ka doosra naam hai.', right: 'Taxonomy me characterisation, identification, classification aur nomenclature include hote hain.', c: '168,85,247' },
      { t: 'Systematics includes evolution', trap: 'Systematics sirf organism ko name dene tak limited hai.', right: 'Systematics evolutionary relationships ko bhi consider karta hai.', c: '168,85,247' },
      { t: 'Specific epithet capitalisation', trap: '*Mangifera Indica* correct scientific formatting hai.', right: 'Genus capital, specific epithet lowercase: *Mangifera indica*.', c: '236,72,153' },
      { t: 'Underline both words separately', trap: 'Handwritten binomial name ko ek single continuous underline dena.', right: 'Dono words separately underline hote hain; printed name me dono italic.', c: '236,72,153' },
      { t: 'Author abbreviation', trap: 'Linn. scientific name ka third binomial word hai.', right: 'Linn. author citation hai; *Mangifera indica* ke baad likha jaata hai.', c: '236,72,153' },
      { t: 'Species and hierarchy direction', trap: 'Kingdom lowest aur species highest category hai.', right: 'Kingdom highest/broadest; species lowest/most specific category.', c: '245,158,11' },
      { t: 'Phylum vs Division', trap: 'Plants aur animals dono ke liye sirf Phylum likhna hai.', right: 'Animals me Phylum; plants me equivalent category Division.', c: '245,158,11' },
      { t: 'Number of common characters', trap: 'Kingdom ki taraf jaane par common characteristics increase karte hain.', right: 'Higher rank ki taraf group broad hota hai; common characteristics decrease karte hain.', c: '245,158,11' },
      { t: 'Herbarium vs botanical garden', trap: 'Herbarium me living plants grow karte hain.', right: 'Herbarium = dried, pressed sheets; botanical garden = living plants.', c: '16,185,129' },
      { t: 'Museum vs zoo', trap: 'Museum me wild animals natural habitat me live rakhte hain.', right: 'Museum preserved specimens rakhta hai; zoological park living wild animals ko protected care me rakhta hai.', c: '16,185,129' },
      { t: 'Couplet vs lead', trap: 'Lead = pair of contrasting statements.', right: 'Couplet = contrasting choices ka pair; lead = key ka ek individual statement.', c: '16,185,129' },
      { t: 'Flora vs monograph', trap: 'Monograph area ke sabhi plants ka account hota hai.', right: 'Flora = given area ke plants ka habitat/distribution account; monograph = any one taxon.', c: '16,185,129' },
      { t: 'NCERT species wording', trap: 'NCERT taxonomy section species ko sirf interbreeding statement se define karta hai.', right: 'Uploaded Brush-Up me interbreeding shorthand hai; NCERT taxonomy paragraph: fundamental similarities + distinct morphological differences.', c: '56,189,248' },
      { t: 'Mango taxonomic row', trap: 'Mango ki family / order / class ko table ke shifted columns se read karna.', right: 'NCERT Table 1.1: Mangifera → Anacardiaceae → Sapindales → Dicotyledonae → Angiospermae.', c: '56,189,248' }
    ],

    rapid: {
      numbers: [
        ['Known + described species (NCERT text)', '1.7–1.8 million'],
        ['Taxonomy ke basic processes', '4 — characterisation, identification, classification, nomenclature'],
        ['Binomial name', '2 components — genus + specific epithet'],
        ['Main taxonomic ranks', '7 — Kingdom to Species'],
        ['Highest / lowest rank', 'Kingdom / Species'],
        ['Common characteristics upward', 'Decrease towards Kingdom'],
        ['Plant vs animal category', 'Division / Phylum'],
        ['Key terminology', 'Couplet = pair · Lead = one statement'],
        ['Herbarium', 'Dried + pressed + preserved sheets'],
        ['Botanical garden / Zoo', 'Living plants / Living wild animals']
      ],
      formulas: [
        '**Hierarchy:** Kingdom → Phylum/Division → Class → Order → Family → Genus → Species.',
        '**Taxonomy:** Characterisation → Identification → Classification → Nomenclature.',
        '**Binomial:** Genus (Capital) + specific epithet (lowercase); printed = italics, handwritten = separate underlines.',
        '**Higher rank:** group broader, common characters fewer. **Lower rank:** group specific, common characters more.',
        '**Key:** couplet = two contrasting choices; lead = one statement.'
      ],
      mnemonics: [
        '**King Philip Came Over For Good Soup** = Kingdom, Phylum, Class, Order, Family, Genus, Species.',
        '**G-C / S-s** = Genus Capital, specific epithet small.',
        '**C-I-C-N** = Characterisation → Identification → Classification → Nomenclature.',
        '**H-B-M-Z** = Herbarium (pressed sheet) · Botanical garden (living plant) · Museum (preserved specimen) · Zoo (living wild animal).',
        '**F-M-M** = Flora (area plants) · Manual (species-name reference) · Monograph (one taxon).'
      ],
      oneliners: [
        'Growth = increase in mass + number; non-living growth may be surface accumulation.',
        'Reproduction common hai, but mule / sterile worker bees exceptions hain.',
        'Metabolism = all chemical reactions in the body; isolated in-vitro reaction living thing nahi.',
        'Consciousness = defining property; human beings have self-consciousness.',
        'Emergent properties interactions of lower-level components se arise hoti hain.',
        'Taxonomy ke 4 core steps: characterisation, identification, classification, nomenclature.',
        'Systematics evolutionary relationships ko consider karta hai.',
        'Genus first word; specific epithet second word; author abbreviation baad me.',
        'Species lowest rank; Kingdom highest rank.',
        'Phylum animals me, Division plants me.',
        'Herbarium sheets: dried, pressed, preserved plant specimens + labels.',
        'Key analytical; couplet = pair of contrasting alternatives; lead = single statement.',
        'Flora = given area ke plants ka habitat/distribution account; monograph = one taxon.'
      ]
    },

    quiz: [
      { id: 'q1', q: 'NCERT ke according known aur described species ki sankhya kis range me di gayi hai?', o: ['1.7–1.8 million', '17–18 million', '1.7–1.8 billion', '0.17–0.18 million'], a: 0, why: 'NCERT text 1.7–1.8 million known and described species batata hai.', tag: 'Biodiversity' },
      { id: 'q2', q: 'Living organisms ki growth ka main cellular basis kya hai?', o: ['Surface accumulation', 'Cell division', 'Crystallisation', 'Only water absorption'], a: 1, why: 'Multicellular aur unicellular organisms me cell division growth ka basis hai.', tag: 'Living' },
      { id: 'q3', q: 'Growth ko all-inclusive defining property kyun nahi maana jaata?', o: ['Plants grow nahi karte', 'Animals grow nahi karte', 'Non-living objects bhi surface accumulation se grow kar sakte hain', 'Growth sirf reproduction ke baad hoti hai'], a: 2, why: 'Mountains, boulders aur sand mounds surface par material accumulate karke grow kar sakte hain.', tag: 'Living' },
      { id: 'q4', q: 'Inme se reproduction na karne wala living organism ka example kaun sa hai?', o: ['Amoeba', 'Mule', 'Hydra', 'Yeast'], a: 1, why: 'Mule NCERT ka classic exception hai; phir bhi living organism hai.', tag: 'Living' },
      { id: 'q5', q: 'Planaria me NCERT ne asexual reproduction ka kaunsa example diya hai?', o: ['Budding', 'Spore formation', 'True regeneration', 'Binary fission'], a: 2, why: 'Fragmented Planaria lost part regenerate karke new organism banata hai.', tag: 'Living' },
      { id: 'q6', q: 'Metabolism ka best definition kya hai?', o: ['Only digestion', 'Sum total of chemical reactions in the body', 'Only energy release', 'Only respiration'], a: 1, why: 'Metabolism body ke andar hone wali sabhi chemical reactions ka sum total hai.', tag: 'Living' },
      { id: 'q7', q: 'Cell-free system me isolated metabolic reaction ko NCERT kaise describe karta hai?', o: ['A complete living organism', 'A living reaction, but not a living thing', 'A non-chemical event', 'Reproduction'], a: 1, why: 'Isolated metabolic reactions in vitro ho sakti hain, par reaction khud living thing nahi hoti.', tag: 'Metabolism' },
      { id: 'q8', q: 'NCERT ke according living organisms ki defining property kaun si hai?', o: ['Only growth', 'Only reproduction', 'Consciousness', 'Only locomotion'], a: 2, why: 'NCERT response to environment / consciousness ko defining property batata hai.', tag: 'Living' },
      { id: 'q9', q: 'Human beings me self-consciousness ka matlab kya hai?', o: ['Sirf light par response', 'Apne aap ke baare me aware hona', 'Only reproduction', 'Only metabolism'], a: 1, why: 'NCERT ke according humans apne aap ke prati bhi conscious hain.', tag: 'Living' },
      { id: 'q10', q: 'Taxonomy ke basic processes ka correct set kaun sa hai?', o: ['Growth, reproduction, metabolism, response', 'Characterisation, identification, classification, nomenclature', 'Genus, family, order, class', 'Habitat, food, movement, colour'], a: 1, why: 'NCERT taxonomy ke four basic processes yahi hain.', tag: 'Taxonomy' },
      { id: 'q11', q: 'Systematics me taxonomy ke saath kaunsi additional understanding include hoti hai?', o: ['Only body mass', 'Evolutionary relationships', 'Only local names', 'Only habitat temperature'], a: 1, why: 'Systematics organisms ke evolutionary relationships ko bhi consider karta hai.', tag: 'Systematics' },
      { id: 'q12', q: '*Mangifera indica* me specific epithet kaun sa hai?', o: ['Mangifera', 'indica', 'Linn.', 'Mango'], a: 1, why: 'First word genus; second word specific epithet. Linn. author citation hai.', tag: 'Nomenclature' },
      { id: 'q13', q: 'Scientific name ke handwritten form me kya karna chahiye?', o: ['Dono words separately underline', 'Sirf genus underline', 'Dono words uppercase', 'Quotation marks lagao'], a: 0, why: 'NCERT rule: handwritten biological name ke dono words separately underlined hote hain.', tag: 'Nomenclature' },
      { id: 'q14', q: 'Taxonomic hierarchy me lowest category kaun si hai?', o: ['Genus', 'Family', 'Species', 'Kingdom'], a: 2, why: 'Species is the lowest taxonomic category.', tag: 'Hierarchy' },
      { id: 'q15', q: 'Related genera milkar kaunsi taxonomic category banate hain?', o: ['Species', 'Family', 'Order', 'Class'], a: 1, why: 'Family comprises related genera.', tag: 'Hierarchy' },
      { id: 'q16', q: 'Related orders ka group kya kehlata hai?', o: ['Class', 'Family', 'Genus', 'Phylum'], a: 0, why: 'Class category includes related orders.', tag: 'Hierarchy' },
      { id: 'q17', q: 'Plants me Phylum ke equivalent category kaunsi hai?', o: ['Order', 'Family', 'Division', 'Genus'], a: 2, why: 'Plants me related classes ko Division me place kiya jaata hai.', tag: 'Hierarchy' },
      { id: 'q18', q: 'Kingdom ki taraf higher rank me move karne par common characteristics ka kya trend hai?', o: ['Increase', 'Decrease', 'Same rehte hain', 'Randomly double hote hain'], a: 1, why: 'Higher categories broader hoti hain; common characters ki sankhya decrease karti hai.', tag: 'Hierarchy' },
      { id: 'q19', q: 'Herbarium me specimens kis form me preserve hote hain?', o: ['Living plants in soil', 'Dried, pressed sheets', 'Only animal skeletons', 'Aquarium tanks'], a: 1, why: 'Herbarium is a storehouse of dried, pressed and preserved plant specimens on sheets.', tag: 'Taxonomical aids' },
      { id: 'q20', q: 'Key me contrasting character choices ke pair ko kya kehte hain?', o: ['Lead', 'Couplet', 'Taxon', 'Monograph'], a: 1, why: 'A pair of contrasting alternatives is a couplet; each statement is a lead.', tag: 'Taxonomical aids' },
      { id: 'q21', q: 'Kisi ek taxon par information kis aid me hoti hai?', o: ['Flora', 'Manual', 'Monograph', 'Herbarium'], a: 2, why: 'Monographs contain information on any one taxon.', tag: 'Taxonomical aids' }
    ],

    link: {
      intro: 'The Living World aage ke Biology chapters ka vocabulary/base set karta hai: organism ko identify kaise karna hai, group kaise banana hai, aur evolutionary relationships kaise sochne hain.',
      map: [
        ['The Living World', 'Taxonomy + nomenclature + hierarchy', 'Organism identity, accepted name aur rank sequence samjho.'],
        ['Biological Classification', 'Kingdom-level groupings', 'Yahan same taxonomic vocabulary ko larger groups par apply karoge.'],
        ['Plant Kingdom / Animal Kingdom', 'Division / Phylum, Class, Order etc.', 'Chapter 1 ke ranks aur examples classification chapters me repeat honge.'],
        ['Morphology of Flowering Plants', 'Family identification', 'Plant ke vegetative + reproductive characters family recognition me help karte hain.'],
        ['Ecology & Evolution', 'Biodiversity + evolutionary relationships', 'Diversity ko habitat, interaction aur evolutionary history ke context me samjho.']
      ],
      cards: [
        { t: 'Ch 2 · Biological Classification', emoji: '🦠', c: '56,189,248', links: ['Taxonomic groups aur classification yahan larger categories me apply honge.', 'Kingdom-level distinctions ko samajhne ke liye Chapter 1 ki identification / classification terminology useful hai.'], miss: 'Classification aur nomenclature alag processes hain — organism ka group aur uska name alag cheezein hain.', think: { q: 'Kya scientific name se hi organism ki poori classification pata chal jaati hai?', a: 'Nahi. Scientific name binomial identity deta hai; full classification ke liye uske higher ranks (family/order/class...) dekhne padte hain.' } },
        { t: 'Ch 3–4 · Plant Kingdom & Animal Kingdom', emoji: '🌿', c: '34,197,94', links: ['Plant groups ke liye Division; animals ke liye Phylum terminology.', 'Class, order aur family ka use in dono classification chapters me aayega.', 'Animal Kingdom me notochord jaise characters Phylum Chordata ko identify karne me help karte hain.'], miss: 'Plant ke liye “Phylum” likh kar mat rukna — NCERT term **Division** use karta hai.' },
        { t: 'Morphology of Flowering Plants', emoji: '🌸', c: '245,158,11', links: ['Family identification external / reproductive characters par based ho sakti hai.', 'Solanaceae is chapter me family ka example; later morphology me family features detail me aayenge.'], miss: 'Family rank related genera ka group hai; ek single species ko family mat samajhna.' },
        { t: 'Biodiversity, Ecology & Evolution', emoji: '🦋', c: '168,85,247', links: ['Biodiversity organisms ki variety ko represent karti hai.', 'Systematics evolutionary relationships ko bhi include karta hai.', 'Habitat/distribution ka account Flora me record hota hai.'], miss: 'Biodiversity sirf species count nahi; organisms ki variety / types bhi important hain.' }
      ],
      missed: [
        { t: 'Taxon vs category', body: '**Category = rank** (e.g. Family); **taxon = us rank par actual group** (e.g. Felidae). Everyday questions me dono close terms ki tarah aa sakte hain, but conceptually difference yaad rakho.' },
        { t: 'NCERT examples vs shorthand', body: 'Species ke liye NCERT taxonomy paragraph ka wording fundamental similarities + morphological distinction hai. Interbreeding fertile offspring wali line ko [Extra] Biological Species Concept samjho.' },
        { t: 'Living feature exceptions', body: 'Growth aur reproduction common features hain, but dono alone defining nahi. Metabolism + consciousness ke NCERT conclusions ko separate revise karo.' },
        { t: 'Taxonomical aids', body: 'Herbarium / museum preserved materials; botanical garden / zoo living collections; key / flora / manual / monograph reference tools.' },
        { t: 'Blueprint vs booklet weightage', body: 'Tumhare two supplied resources ke counts match nahi karte. PYQ tab me exact screenshot tally ko main source mark kiya hai; booklet overview ko separate note kiya hai.' }
      ]
    },

    ncertQs: [
      { q: 'Why are living organisms classified?', a: 'Living organisms bahut diverse hain. Classification unhe convenient groups me arrange karta hai, jisse identification, study aur comparison systematic ho jaata hai.' },
      { q: 'Growth ko living organisms ki defining property kyun nahi maana ja sakta?', a: 'Non-living objects (mountains, boulders, sand mounds) surface accumulation se grow kar sakte hain. Growth alone living/non-living ko distinguish nahi karti.' },
      { q: 'Reproduction ko universal defining property kyun nahi kahenge?', a: 'Mules, sterile worker bees aur infertile human couples reproduce nahi karte, phir bhi living hain. Isliye reproduction all-inclusive nahi.' },
      { q: 'Taxonomy ke four basic processes kaun se hain?', a: 'Characterisation, identification, classification aur nomenclature.' },
      { q: 'Taxon aur taxonomic hierarchy se kya samajhte hain?', a: 'Taxon classification ka actual group/unit hai. Kingdom se Species tak ranks/categories ka ordered arrangement taxonomic hierarchy kehlata hai.' },
      { q: 'Binomial nomenclature ke main rules likho.', a: 'Scientific name ke do parts: genus + specific epithet. Genus capital, epithet lowercase; printed name italic; handwritten form me dono words separately underline. Author abbreviation name ke baad aa sakta hai.' },
      { q: 'Key kya hai? Couplet aur lead define karo.', a: 'Key similarities/dissimilarities ke basis par identification tool hai. Contrasting alternatives ka pair = couplet; key ka har individual statement = lead.' },
      { q: 'Flora aur monograph me difference kya hai?', a: 'Flora ek given area ke plants ke habitat/distribution ka account aur species index hoti hai. Monograph kisi ek taxon par information deti hai.' },
      { q: 'Herbarium aur botanical garden me difference?', a: 'Herbarium me dried, pressed plant specimens sheets par preserve hote hain; botanical garden me living plants reference ke liye labelled form me maintain hote hain.' }
    ],

    pyq: {
      listLabel: 'uploaded Brush-Up booklet: 3 year-tagged PYQs',
      source: 'Question text / answer key tumhare uploaded **The Living World (1).pdf** Brush-Up booklet ke PYQ block se liye gaye hain (2024, 2023, 2022). Original official paper PDFs yahan separately supplied nahi the, isliye in 3 items ko booklet-attributed PYQs ke roop me rakha hai. Chapter-wise blueprint table tumhare screenshot se transcribed hai; uska count independent verification claim nahi hai.',
      marked: [],
      list: [
        { id: 'p1', y: 'NEET 2024 · Brush-Up booklet', q: 'Taxonomy is the branch of biology that deals with:', o: ['Study of genes', 'Study of inheritance', 'Classification of organisms', 'Study of ecosystems'], a: 2, why: 'Taxonomy me characterisation, identification, classification aur nomenclature include hote hain. Booklet ne “classification of organisms” option mark kiya hai.', tag: 'Taxonomy' },
        { id: 'p2', y: 'NEET 2023 · Brush-Up booklet', q: 'Housefly belongs to which family?', o: ['Cyprinidae', 'Hominidae', 'Calliphoridae', 'Muscidae'], a: 3, why: 'NCERT Table 1.1: Housefly (*Musca domestica*) ki family **Muscidae** hai.', tag: 'Taxonomic hierarchy' },
        { id: 'p3', y: 'NEET 2022 · Brush-Up booklet', q: 'Taxonomic hierarchy ka broadest se most specific sequence kaunsa hai?', o: ['Kingdom, Order, Phylum, Class, Family, Genus, Species', 'Kingdom, Phylum, Class, Order, Family, Genus, Species', 'Kingdom, Class, Phylum, Family, Order, Genus, Species', 'Kingdom, Order, Class, Phylum, Family, Genus, Species'], a: 1, why: 'Correct hierarchy: Kingdom → Phylum → Class → Order → Family → Genus → Species.', tag: 'Taxonomic hierarchy' }
      ],
      analysis: [
        { tag: 'Taxonomic Hierarchy', n: 4, c: '245,158,11', note: 'Supplied blueprint screenshot: 4 questions; row has 1 Easy, 1 Medium, 2 Hard. Taxonomic ranks / examples ko focus karo.' },
        { tag: 'Nomenclature', n: 1, c: '236,72,153', note: 'Supplied blueprint screenshot: 1 question, Easy. Genus vs specific epithet + writing rules.' }
      ],
      tables: [
        { id: 'pt1', t: 'Chapter-wise blueprint — exact count from your screenshot', c: '245,158,11', head: ['Topic', '2020', '2021', '2022', '2023', '2024', '2025', '2026', 'Re-NEET 2026', 'Total', 'Easy', 'Medium', 'Hard'], rows: [
          ['Taxonomic Hierarchy', '0', '0', '1', '0', '0', '0', '0', '3', '4', '1', '1', '2'],
          ['Nomenclature', '0', '0', '0', '0', '0', '0', '1', '0', '1', '1', '0', '0'],
          ['Total', '0', '0', '1', '0', '0', '0', '1', '3', '5', '2', '1', '2']
        ], note: 'Totals include the separate Re-NEET 2026 column. Total = 5 questions; difficulty total = 2 Easy + 1 Medium + 2 Hard.' }
      ],
      patterns: [
        '**Highest share: Taxonomic Hierarchy (4/5).** Species → genus → family → order → class → phylum/division → kingdom, plus organism table values, dono important hain.',
        '**Nomenclature: 1/5** in the supplied screenshot. Capitalisation, genus vs specific epithet, italics / separate underline and author citation revise karo.',
        '**Latest shown years:** 2026 has one nomenclature question; Re-NEET 2026 has three hierarchy questions as per supplied screenshot.',
        '**Difficulty split:** hierarchy row = 1 Easy, 1 Medium, 2 Hard; nomenclature row = 1 Easy. Hard questions ko sirf mnemonic se nahi, examples ke saath solve karo.',
        'Brush-Up booklet ke cover-page overview me 2020–2024 ke liye 1–2 Q/year values diye hain, lekin uploaded chapterwise blueprint screenshot me 2020–2025 regular-paper columns ka total alag hai. Different counts ko merge/average nahi kiya gaya.'
      ],
      note: 'Blueprint counts tumhare screenshot se transcribed hain — future paper ka guarantee nahi. PYQ list me sirf booklet me diye 3 year-tagged questions rakhe hain; 2026/Re-NEET 2026 ke exact question statements screenshot me nahi the, isliye unhe fabricate nahi kiya.'
    },

    viz: []
  };

  /* =====================================================================================
   * 🎬 INTERACTIVE VISUAL — 3-D taxonomy hierarchy. No external library/network required.
   * Drag canvas to rotate; selector changes the example organism; slider highlights a rank.
   * ===================================================================================== */
  var VZ = {};
  VZ.h = function (tag, css, html) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (html != null) e.innerHTML = html;
    return e;
  };
  VZ.btn = function (label, fn, c) {
    var b = VZ.h('button', '', label); b.type = 'button'; b.className = 'nc-btn';
    if (c) b.style.setProperty('--c', c);
    b.onclick = fn; return b;
  };
  VZ.row = function () { return VZ.h('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0'); };
  VZ.canvas = function (host, w, h) {
    var cv = VZ.h('canvas', 'width:100%;max-width:' + w + 'px;display:block;margin:0 auto;border-radius:12px;border:1px solid rgba(var(--c),.45);touch-action:none;background:#081225');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = w * dpr; cv.height = h * dpr; cv.style.aspectRatio = w + ' / ' + h;
    var ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); host.appendChild(cv);
    return { cv: cv, ctx: ctx, w: w, h: h };
  };
  VZ.note = function (host, html) {
    var n = VZ.h('div', 'font-size:12px;line-height:1.7;margin-top:8px;color:var(--muted)', html);
    host.appendChild(n); return n;
  };
  VZ.sel = function (opts, val, fn) {
    var s = VZ.h('select', 'background:#0f172a;color:#e2e8f0;border:1px solid rgba(var(--c),.5);border-radius:8px;padding:6px 8px;font-size:13px;max-width:100%');
    opts.forEach(function (o) {
      var op = document.createElement('option'); op.value = Array.isArray(o) ? o[0] : o;
      op.textContent = Array.isArray(o) ? o[1] : o; s.appendChild(op);
    });
    s.value = val; s.onchange = function () { fn(s.value); }; return s;
  };
  VZ.slider = function (min, max, step, val, fn) {
    var r = VZ.h('input'); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = val;
    r.style.cssText = 'flex:1;min-width:120px;accent-color:rgb(var(--c))';
    r.oninput = function () { fn(parseFloat(r.value)); }; return r;
  };
  VZ.loop = function (host, fn) {
    var stop = false;
    (function tick() {
      if (stop || !host.isConnected) return;
      try { fn(); } catch (e) { console.error('Living World 3D', e); stop = true; return; }
      requestAnimationFrame(tick);
    })();
    return function () { stop = true; };
  };

  function mountTaxa3D(host) {
    var data = {
      human: { label: 'Human', rows: ['Animalia', 'Chordata', 'Mammalia', 'Primata', 'Hominidae', 'Homo', 'sapiens'] },
      housefly: { label: 'Housefly', rows: ['Animalia', 'Arthropoda', 'Insecta', 'Diptera', 'Muscidae', 'Musca', 'domestica'] },
      mango: { label: 'Mango', rows: ['Plantae', 'Angiospermae', 'Dicotyledonae', 'Sapindales', 'Anacardiaceae', 'Mangifera', 'indica'] },
      wheat: { label: 'Wheat', rows: ['Plantae', 'Angiospermae', 'Monocotyledonae', 'Poales', 'Poaceae', 'Triticum', 'aestivum'] }
    };
    var ranks = ['Kingdom', 'Phylum / Division', 'Class', 'Order', 'Family', 'Genus', 'Species'];
    var st = { example: 'human', rank: 6, yaw: -0.48, pitch: 0.30, auto: true, drag: false };
    var row = VZ.row(), row2 = VZ.row(), info = VZ.note(host, '');
    row.appendChild(VZ.sel([['human', 'Human · Homo sapiens'], ['housefly', 'Housefly · Musca domestica'], ['mango', 'Mango · Mangifera indica'], ['wheat', 'Wheat · Triticum aestivum']], st.example, function (v) { st.example = v; updateInfo(); }));
    row.appendChild(VZ.btn('⟳ Auto rotate: ON', function (e) { st.auto = !st.auto; e.target.textContent = '⟳ Auto rotate: ' + (st.auto ? 'ON' : 'OFF'); }, '56,189,248'));
    row.appendChild(VZ.btn('↺ Reset view', function () { st.yaw = -0.48; st.pitch = 0.30; }, '168,85,247'));
    row2.appendChild(VZ.h('span', 'font-size:12px;color:var(--muted)', 'Highlight rank:'));
    var rankLabel = VZ.h('b', 'font-size:12px;min-width:112px', 'Species');
    var slider = VZ.slider(0, 6, 1, 6, function (v) { st.rank = v; rankLabel.textContent = ranks[v]; updateInfo(); });
    row2.appendChild(slider); row2.appendChild(rankLabel);
    host.appendChild(row); host.appendChild(row2);
    var canvas = VZ.canvas(host, 460, 350), ctx = canvas.ctx, W = canvas.w, H = canvas.h;
    var lx = 0, ly = 0;
    canvas.cv.addEventListener('pointerdown', function (e) { st.drag = true; lx = e.clientX; ly = e.clientY; try { canvas.cv.setPointerCapture(e.pointerId); } catch (_) {} });
    canvas.cv.addEventListener('pointermove', function (e) {
      if (!st.drag) return;
      st.yaw += (e.clientX - lx) * 0.012;
      st.pitch = Math.max(-0.7, Math.min(0.85, st.pitch + (e.clientY - ly) * 0.009));
      lx = e.clientX; ly = e.clientY;
    });
    canvas.cv.addEventListener('pointerup', function () { st.drag = false; });
    canvas.cv.addEventListener('pointercancel', function () { st.drag = false; });

    function project(x, y, z) {
      var cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), cp = Math.cos(st.pitch), sp = Math.sin(st.pitch);
      var x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      var y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      var f = 7.3 / (7.3 + z2 + 4.8);
      return { x: W / 2 + x1 * f * 92, y: H / 2 - y1 * f * 92, z: z2 };
    }
    function face(points, fill, stroke) {
      var ps = points.map(function (p) { return project(p[0], p[1], p[2]); });
      var depth = ps.reduce(function (a, p) { return a + p.z; }, 0) / ps.length;
      return { depth: depth, draw: function () {
        ctx.beginPath(); ctx.moveTo(ps[0].x, ps[0].y);
        for (var i = 1; i < ps.length; i++) ctx.lineTo(ps[i].x, ps[i].y);
        ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke || 'rgba(226,232,240,.45)'; ctx.lineWidth = 1.2; ctx.stroke();
      } };
    }
    function cube(cx, cy, cz, sx, sy, sz, fill, edge) {
      var x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2, z0 = cz - sz / 2, z1 = cz + sz / 2;
      return [
        face([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]], shade(fill, 1.18), edge),
        face([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]], shade(fill, 0.88), edge),
        face([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]], shade(fill, 0.64), edge),
        face([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]], shade(fill, 0.78), edge),
        face([[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]], shade(fill, 0.96), edge),
        face([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]], shade(fill, 0.54), edge)
      ];
    }
    function shade(hex, k) {
      var n = parseInt(hex.replace('#', ''), 16);
      var r = Math.min(255, Math.round(((n >> 16) & 255) * k));
      var g = Math.min(255, Math.round(((n >> 8) & 255) * k));
      var b = Math.min(255, Math.round((n & 255) * k));
      return 'rgb(' + r + ',' + g + ',' + b + ')';
    }
    function updateInfo() {
      var item = data[st.example], v = st.rank, nm = item.rows[v];
      var prefix = v === 6 ? (item.label === 'Human' ? 'Homo ' : item.label === 'Housefly' ? 'Musca ' : item.label === 'Mango' ? 'Mangifera ' : 'Triticum ') : '';
      info.innerHTML = '<b>' + item.label + ' · ' + ranks[v] + ':</b> ' + (v === 6 ? '<i>' + prefix + nm + '</i>' : nm) + '<br><span style="opacity:.85">Top rank broadest hai; lower rank ki taraf group specific hota jaata hai.</span>';
    }
    function draw() {
      if (st.auto && !st.drag) st.yaw += 0.0032;
      ctx.clearRect(0, 0, W, H);
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0b1730'); bg.addColorStop(1, '#111827'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(148,163,184,.12)'; ctx.lineWidth = 1;
      for (var gx = 26; gx < W; gx += 42) { ctx.beginPath(); ctx.moveTo(gx, 18); ctx.lineTo(gx, H - 18); ctx.stroke(); }
      var palette = ['#f59e0b', '#38bdf8', '#a78bfa', '#34d399', '#fb7185', '#facc15', '#22c55e'];
      var item = data[st.example], faces = [], centres = [];
      for (var i = 0; i < 7; i++) {
        var y = 2.25 - i * 0.70, width = 4.15 - i * 0.42, depth = 1.70 - i * 0.14;
        var edge = i === st.rank ? '#ffffff' : 'rgba(226,232,240,.48)';
        faces = faces.concat(cube(0, y, 0, width, 0.48, depth, palette[i], edge));
        centres.push(project(0, y + 0.02, depth / 2 + 0.03));
      }
      faces.sort(function (a, b) { return b.depth - a.depth; }).forEach(function (x) { x.draw(); });
      for (var j = 0; j < 7; j++) {
        var p = centres[j];
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = (j === st.rank ? '700 14px sans-serif' : '600 12px sans-serif');
        ctx.fillStyle = j === st.rank ? '#fff7cc' : '#f8fafc';
        ctx.shadowColor = '#000'; ctx.shadowBlur = 4;
        ctx.fillText(ranks[j] + '  ·  ' + item.rows[j], p.x, p.y);
        ctx.shadowBlur = 0;
      }
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = '600 11px sans-serif'; ctx.fillStyle = '#94a3b8';
      ctx.fillText('Drag to rotate · slider se rank highlight karo', 12, H - 12);
    }
    updateInfo(); VZ.loop(host, draw);
  }

  CH.viz = [
    { id: 'taxa3d', t: '3-D Taxonomic Hierarchy — rotate + change organism', c: '245,158,11', desc: 'Stack ko drag karke rotate karo. Human / Housefly / Mango / Wheat select karo; slider se Kingdom se Species tak har rank highlight hoga. Example names NCERT Table 1.1 se aligned hain.', mount: mountTaxa3D }
  ];

  window.NCERT_CHAPTERS.push(CH);
})();
