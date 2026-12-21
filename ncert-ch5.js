/* IGRIS - NCERT Lab : Biology Class 12 · Chapter 5 - Molecular Basis of Inheritance
 * Data only. Engine: ncert.js (v2: adds 🔗 Link & Think + 🎬 3D & Animation tabs).
 * Figures: ncert-img-5.js (embedded base64, cropped from the NCERT PDF "lebo105" for personal study).
 * Conventions: 5′ / 3′ use the prime sign ′ ; [Extra] = NCERT text ke bahar ka point (exam me useful).
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-12-5',
    subject: 'Biology',
    cls: 'XII',
    no: 5,
    unit: 'Genetics & Evolution',
    title: 'Molecular Basis of Inheritance',
    emoji: '🧬',
    c: '168,85,247',
    imgFile: 'ncert-img-5.js',
    lead: 'DNA/RNA ka structure → replication → transcription → genetic code → translation → gene regulation (lac operon) → Human Genome Project → DNA fingerprinting. Ye chapter ek hi story hai: **“genetic information kaise store, copy aur use hoti hai”**. Central dogma (DNA → RNA → Protein) ko dimaag me rakhoge to har section apni jagah fit ho jaata hai.',
    weight: 'NEET Biology ke sabse zyada poochhe jaane wale chapters me gina jaata hai (coaching sites ke hisaab se ~10–15% Biology weightage; official NTA data nahi). Hershey-Chase, Meselson-Stahl, transcription unit, genetic code, lac operon, HGP numbers, VNTR — sab NCERT lines se aate hain.',

    steps: [
      {
        id: 's1', c: '168,85,247', emoji: '🗺️', t: 'Step 1 · Chapter ka big picture (kya, kyun, kaise)',
        link: 'l1',
        body: [
          'Mendel ke time par “factors” ka nature clear nahi tha. Agle ~100 saal me realise hua ki **DNA = genetic material** (zyadatar organisms me).',
          '**DNA** zyadatar organisms me genetic material hai. **RNA** kuch viruses me genetic material hai, lekin mostly **messenger** hai; aur RNA **adapter (tRNA), structural (rRNA)** aur kabhi **catalytic (ribozyme)** role bhi karta hai.',
          'Chapter ka flow: **Structure of DNA → Search for genetic material → RNA world → Replication → Transcription → Genetic code → Translation → Regulation of gene expression → HGP → DNA fingerprinting**.',
          'Nucleic acids = **nucleotides ke polymers** (Class XI me padha tha: Biomolecules).',
          'Human genome ka complete sequence (last decade me) → **genomics** ka naya era.'
        ],
        key: ['DNA = genetic material (most)', 'RNA = messenger / adapter / catalyst', 'Central dogma'],
        trick: 'Chapter = 3 verbs: **Copy** (replication) → **Write** (transcription) → **Read** (translation).',
        alert: 'NCERT ka statement: DNA genetic material hai “at least for the majority of organisms” — RNA bhi kuch viruses me genetic material hai (TMV, QB phage).'
      },
      {
        id: 's2', c: '56,189,248', emoji: '🧱', t: 'Step 2 · Polynucleotide chain — nucleotide, nucleoside, linkages',
        fig: 'f1', viz: 'helix3d',
        body: [
          '**DNA = deoxyribonucleotides ka long polymer.** Length = nucleotides ya **base pairs (bp)** ki ginti — ye organism ki characteristic hai.',
          'Examples: **φX174** = **5386 nucleotides** · **Bacteriophage lambda** = **48502 bp** · **E. coli** = **4.6 × 10⁶ bp** · **Human (haploid)** = **3.3 × 10⁹ bp**.',
          'Nucleotide = **nitrogenous base + pentose sugar + phosphate**. Sugar: **ribose (RNA)**, **deoxyribose (DNA)**.',
          '**Purines**: Adenine, Guanine. **Pyrimidines**: Cytosine, Uracil, Thymine. **Cytosine** DNA + RNA dono me; **Thymine** sirf DNA me; **Uracil** RNA me (thymine ki jagah).',
          'Base + sugar (**1′C ke OH** se **N-glycosidic linkage**) = **nucleoside** (adenosine/deoxyadenosine, guanosine/deoxyguanosine, cytidine/deoxycytidine, uridine/deoxythymidine).',
          'Nucleoside + phosphate (**5′C ke OH** se **phosphoester linkage**) = **nucleotide**.',
          'Do nucleotides = **3′–5′ phosphodiester linkage** → dinucleotide → … → **polynucleotide**.',
          'Ek end par **free phosphate (5′-end)**, doosre end par **free OH of 3′C (3′-end)**. **Backbone = sugar + phosphate**; **bases backbone se bahar project** karte hain.',
          '**RNA me har nucleotide ke ribose ke 2′ position par extra –OH** hota hai; aur **thymine = 5-methyl uracil**.'
        ],
        key: ['N-glycosidic: base–1′C', 'Phosphoester: 5′C–phosphate', 'Phosphodiester: 3′–5′', 'RNA: 2′-OH', 'T = 5-methyl uracil'],
        trick: '**PuAG** (Purines = A, G) · **CUT** (Pyrimidines = C, U, T). Sugar ka number: base **1′**, phosphate **5′**, chain ka agla nucleotide **3′**.',
        alert: 'NCERT ke hisaab se **φX174 ki length “nucleotides” me** di hai (single-stranded virus), baaki “bp” me. Nucleoside ≠ nucleotide: nucleoside me phosphate nahi.'
      },
      {
        id: 's3', c: '244,63,94', emoji: '🧬', t: 'Step 3 · DNA double helix — Watson–Crick model',
        fig: 'f2', fig2: 'f3', viz: 'helix3d',
        body: [
          '**Friedrich Meischer (1869)**: nucleus me acidic substance — naam **“Nuclein”**.',
          '**1953, Watson & Crick**: **double helix** model — **Maurice Wilkins & Rosalind Franklin** ke **X-ray diffraction data** par based.',
          '**Erwin Chargaff**: double-stranded DNA me **A : T aur G : C ratio constant = 1** (A = T, G = C).',
          '(i) **Do polynucleotide chains**, backbone **sugar–phosphate**, bases **andar** project.',
          '(ii) Dono chains **anti-parallel**: ek **5′→3′**, doosri **3′→5′**.',
          '(iii) Bases **H-bonds** se paired: **A=T (2 H-bonds)**, **G≡C (3 H-bonds)**. Hamesha **purine ↔ pyrimidine** → dono strands ke beech **lagbhag uniform distance**.',
          '(iv) **Right-handed** coiling. **Pitch = 3.4 nm**, **~10 bp per turn** → **ek bp se doosre bp ka distance ≈ 0.34 nm**.',
          '(v) Ek base pair ka plane doosre par **stack** hota hai — **H-bonds + stacking = helix ki stability**.',
          'Complementarity ka matlab: ek strand ka sequence pata ho to doosre ka predict ho jaata hai (complementary ≠ identical).',
          'Agar har parental strand template ban kar naya strand banaye → **do daughter DNA, parental ke identical** → genetic implication clear.'
        ],
        key: ['Meischer 1869: Nuclein', 'Watson-Crick 1953', 'Chargaff: A=T, G=C', 'A=T 2 H-bonds', 'G≡C 3 H-bonds', 'Pitch 3.4 nm · 10 bp/turn · 0.34 nm/bp'],
        trick: '**3-4-10**: pitch **3.4 nm**, **10 bp** per turn, **0.34 nm** per bp (3.4 ÷ 10). **A-T = 2, G-C = 3** → “**AT = 2 letters, GC = 3 H-bonds**”: chhota pair, chhota number.',
        alert: 'Distance constant kyun? **Purine (2 rings) + Pyrimidine (1 ring)** hamesha pair — A–G ya C–T pair banta to distance badalta (NCERT in-text question).'
      },
      {
        id: 's4', c: '34,197,94', emoji: '➡️', t: 'Step 4 · Central dogma aur reverse flow',
        fig: 'f4',
        body: [
          'Double helix ke baad **Francis Crick** ne **Central dogma** diya: genetic information **DNA → RNA → Protein** me flow karti hai.',
          'Arrows: **DNA → DNA = replication**; **DNA → mRNA = transcription**; **mRNA → protein = translation**.',
          'Kuch viruses me flow **ulta (RNA → DNA)** hota hai — is process ko **reverse transcription** kehte hain (NCERT ka in-text question: “simple name suggest karo”).',
          '[Extra] Reverse transcription ka enzyme = **reverse transcriptase** (RNA-dependent DNA polymerase) — retroviruses (HIV) me; biotech me **cDNA** banane me use.'
        ],
        key: ['Replication', 'Transcription', 'Translation', 'Reverse transcription'],
        trick: 'Central dogma = **“DNA makes RNA makes protein”**. Reverse = **R**NA → **D**NA = “**RT**”.',
        alert: 'NCERT figure me replication ka arrow DNA par wapas ghoomta hai (DNA khud ko copy karta hai). Reverse transcription = exception, dogma ka violation nahi.'
      },
      {
        id: 's5', c: '245,158,11', emoji: '📦', t: 'Step 5 · Packaging of DNA — nucleoid, histones, nucleosome, chromatin',
        fig: 'f5', fig2: 'f6', viz: 'pack',
        body: [
          '**Length problem**: 6.6 × 10⁹ bp × 0.34 × 10⁻⁹ m/bp ≈ **2.2 metre** DNA, jabki nucleus ≈ **10⁻⁶ m**. Itna lamba polymer fit kaise hota hai?',
          'NCERT question: E. coli DNA = **1.36 mm** → bp = 1.36 × 10⁻³ ÷ 0.34 × 10⁻⁹ = **4 × 10⁶ bp** (≈ 4.6 × 10⁶ ke paas).',
          '**Prokaryotes (E. coli)**: defined nucleus nahi; **negatively charged DNA + positively charged proteins** = **nucleoid** region. DNA **large loops** me organised, proteins se held.',
          '**Eukaryotes**: **histones** = positively charged **basic proteins**; **lysine + arginine** me rich (dono ki side chains positive).',
          'Histones → **histone octamer (8 molecules)**. **−ve DNA** octamer par wrap → **nucleosome**. Typical nucleosome me **200 bp** DNA.',
          'Nucleosomes = **chromatin ki repeating unit**. EM me **“beads-on-string”**.',
          'Mammalian cell me nucleosomes ≈ 6.6 × 10⁹ ÷ 200 ≈ **3.3 × 10⁷** (theoretical; NCERT in-text question).',
          'Beads-on-string → **chromatin fibres** → **metaphase par coil + condense → chromosome**. Higher-level packaging ke liye **Non-histone Chromosomal (NHC) proteins**.',
          '**Euchromatin**: loosely packed, **light stain**, **transcriptionally active**. **Heterochromatin**: densely packed, **dark stain**, **inactive**.'
        ],
        key: ['2.2 m DNA vs 10⁻⁶ m nucleus', 'Histone octamer = 8', 'Nucleosome ≈ 200 bp', 'Lysine + Arginine', 'Euchromatin = active', 'Heterochromatin = inactive'],
        trick: '**Eu = “easy to read”** (open, active, light). **Hetero = “hidden”** (tight, inactive, dark). Histones = **K-R** (lysine–arginine) = +ve charge.',
        alert: 'Histone **octamer = 8 molecules** (NCERT). H1 histone nucleosome ke bahar linker par hota hai (figure 5.4a me label). [Extra] Octamer = H2A, H2B, H3, H4 × 2.'
      },
      {
        id: 's6', c: '236,72,153', emoji: '🐭', t: 'Step 6 · Griffith — Transforming principle (1928)',
        fig: 'f7',
        body: [
          '**Frederick Griffith (1928)** — *Streptococcus pneumoniae* (pneumonia karne wala bacterium) par experiments.',
          '**S strain** (smooth shiny colonies) = **mucous (polysaccharide) coat** → **virulent** → mice **mar jaate** hain.',
          '**R strain** (rough colonies) = coat nahi → **non-virulent** → mice **zinda**.',
          '**Heat-killed S strain** inject → mice **zinda**. **Heat-killed S + live R** inject → mice **mar gaye**; mare hue mice se **living S bacteria** mile!',
          'Conclusion: R bacteria ko heat-killed S ne **transform** kar diya. Koi **‘transforming principle’** transfer hua jisse R ne **polysaccharide coat** banana seekha → virulent.',
          'Ye **genetic material ka transfer** tha — lekin **biochemical nature** (protein? DNA? RNA?) Griffith ke experiments se **define nahi** hua.'
        ],
        key: ['S = virulent', 'R = non-virulent', 'Heat-killed S + live R → mice die', 'Transformation'],
        trick: '**S = Smooth = Sick/Strong (kills)**. **R = Rough = Remains harmless**. Mixture = “R + dead S’s gene = deadly R”.',
        alert: 'Heat se bacteria **mar jaate hain**, par **genetic material ke kuch properties destroy nahi hote** (stability — 5.2.2 me yahi use hota hai). Transformation ≠ conjugation.'
      },
      {
        id: 's7', c: '139,92,246', emoji: '🧪', t: 'Step 7 · Avery, MacLeod, McCarty — Transforming principle kya hai?',
        body: [
          '**Oswald Avery, Colin MacLeod, Maclyn McCarty (1933–44)**. Pehle genetic material **protein** samjha jaata tha.',
          'Heat-killed S cells se **proteins, DNA, RNA** etc. alag kiye aur dekha kaun **R → S** transform karta hai → **sirf DNA** ne kiya.',
          '**Proteases** (protein-digesting) aur **RNases** (RNA-digesting) ne **transformation ko affect nahi kiya** → substance protein/RNA nahi.',
          '**DNase** (DNA-digesting) ne **transformation inhibit** kar diya → **DNA hi transforming principle**.',
          'Unhone conclude kiya: **DNA = hereditary material** — par **saare biologists convinced nahi** hue.',
          'NCERT in-text: **DNA** ek nucleic acid (molecule) hai; **DNase** ek **enzyme** hai jo DNA ko digest karta hai.'
        ],
        key: ['Protease: no effect', 'RNase: no effect', 'DNase: transformation stop', 'DNA = transforming principle'],
        trick: 'Elimination: **P**rotease ✗, **R**Nase ✗, **D**Nase ✓ (stopped) → “**D**NA is the **D**eal”.',
        alert: 'Avery ne **DNase** se transformation **inhibit** hote dekha — DNase DNA ko hata deta hai, isliye result. Protease/RNase me transformation **continue** hua.'
      },
      {
        id: 's8', c: '6,182,212', emoji: '🦠', t: 'Step 8 · Hershey–Chase (1952) — unequivocal proof',
        fig: 'f8',
        body: [
          '**Alfred Hershey & Martha Chase (1952)** — **bacteriophage** (bacteria infect karne wale virus) par.',
          'Phage bacteria se chipakta hai, **genetic material andar** daalta hai; bacterial cell use apna samajh kar **naye virus particles** banati hai.',
          'Question: andar kya jaata hai — **protein ya DNA**?',
          'Ek phage culture **radioactive phosphorus (³²P)** me → **DNA radioactive** (DNA me P hota hai, protein me nahi).',
          'Doosra phage culture **radioactive sulfur (³⁵S)** me → **protein radioactive** (protein me S, DNA me nahi).',
          'Radioactive phages ko **E. coli** se attach hone diya → **blender** me agitate (viral coats alag) → **centrifuge** (virus particles ek taraf, bacteria doosri).',
          '**³²P wale phages**: **bacteria radioactive** (supernatant me radioactivity nahi) → **DNA andar gaya**.',
          '**³⁵S wale phages**: **bacteria radioactive nahi**, radioactivity **supernatant** me → **protein andar nahi gaya**.',
          'Conclusion: **DNA = genetic material** (virus → bacteria).'
        ],
        key: ['³²P → DNA', '³⁵S → protein', 'Blender = coat hata ta hai', 'Centrifuge = separate', 'DNA enters'],
        trick: '**P = DNA** (DNA me **P**hosphate). **S = protein** (**S**ulfur wale amino acids). “**P ke saath DNA, S ke saath Shell (protein coat)**”.',
        alert: 'Blender ka kaam **viral coats ko bacteria se alag karna**, centrifuge ka kaam **heavy bacteria ko neeche, light viral coats ko supernatant me** rakhna. ³²P/³⁵S **radioactive** isotopes hain (Meselson–Stahl ka ¹⁵N **non-radioactive**).'
      },
      {
        id: 's9', c: '16,185,129', emoji: '⚖️', t: 'Step 9 · Genetic material: DNA vs RNA (5.2.2)',
        link: 'l5',
        body: [
          'Hershey–Chase ke baad DNA settle hua — par baad me pata chala ki **kuch viruses me RNA genetic material** hai (**Tobacco Mosaic Virus, QB bacteriophage**).',
          'Genetic material ke **4 criteria**: (i) **replica bana sake (replication)**, (ii) **chemically + structurally stable**, (iii) **slow changes (mutation)** allow kare — evolution ke liye, (iv) **Mendelian characters** me **express** ho sake.',
          '(i) Replication: **base pairing + complementarity** ki wajah se **DNA aur RNA dono** apni duplication direct kar sakte hain. **Proteins pehle criterion me hi fail**.',
          '(ii) Stability: Griffith me heat ne bacteria ko mara par genetic material ki kuch properties bachi. **DNA ke complementary strands heat se alag hone ke baad sahi conditions me wapas jud jaate hain.**',
          '**RNA me 2′-OH group reactive** → RNA **labile aur easily degradable**; RNA **catalytic** bhi hai → reactive. Isliye **DNA chemically less reactive, structurally more stable**.',
          '**Thymine (U ki jagah)** DNA ko **additional stability** deta hai (detail: DNA repair, higher classes).',
          '(iii) Mutation: **dono mutate** karte hain; **RNA unstable → faster mutation** → RNA genome wale, short life-span wale viruses **tezi se mutate/evolve**.',
          '(iv) Expression: **RNA seedha protein code** kar sakta hai (easily express); **DNA ko RNA chahiye** protein ke liye. Protein synthesis machinery **RNA ke around evolve** hui.',
          'Conclusion: dono genetic material ho sakte hain, par **storage ke liye DNA better (stable)**, **transmission/transfer ke liye RNA better**.'
        ],
        key: ['4 criteria', 'RNA = labile (2′-OH)', 'DNA = stable (thymine, double strand)', 'RNA viruses mutate faster'],
        trick: '**S-R-M-E**: **S**tability, **R**eplication, **M**utation, **E**xpression. DNA = storage vault, RNA = courier.',
        alert: '“DNA better genetic material” ka reason **stability (2′-OH ki absence + thymine + double strand)** hai — expression me RNA aage hai. Statement-type question me ye reversal trap hota hai.'
      },
      {
        id: 's10', c: '245,158,11', emoji: '🌍', t: 'Step 10 · RNA World (5.3)',
        link: 'l5',
        body: [
          'Sawal: **pehla genetic material kaun**? NCERT: **RNA was the first genetic material.**',
          'Evidence: **metabolism, translation, splicing** jaise essential life processes **RNA ke around evolve** hue.',
          'RNA **genetic material + catalyst** dono tha (kuch biochemical reactions **RNA catalysts (ribozymes)** se hote hain, protein enzymes se nahi).',
          'Par catalyst hone se RNA **reactive → unstable**. Isliye **DNA RNA se evolve hua** — chemical modifications se zyada **stable**.',
          'DNA **double-stranded + complementary strand** → changes resist; **repair process** bhi evolve hua.',
          'Supporting facts (chapter me aage): **ribosomal 23S rRNA = ribozyme**, **splicing/introns = RNA-world ki antiquity**, **translation RNA ke around evolved**.'
        ],
        key: ['RNA first', 'DNA evolved from RNA', 'Ribozyme', 'Repair evolves with DNA'],
        trick: 'Order of evolution: **RNA → DNA → Protein-enzymes (specialised)**. “First draft RNA, final copy DNA”.',
        alert: 'Ye sirf chemical evolution ke chapter se link hota hai — NEET me **“RNA world hypothesis” / “first genetic material”** direct poochha jaata hai.'
      },
      {
        id: 's11', c: '244,63,94', emoji: '♻️', t: 'Step 11 · Replication — semiconservative + Meselson–Stahl (5.4)',
        fig: 'f9', fig2: 'f10', viz: 'ms',
        body: [
          'Watson–Crick ka original statement: *“It has not escaped our notice that the specific pairing we have postulated immediately suggests a possible copying mechanism for the genetic material.”* (1953)',
          'Scheme: **do strands alag hote hain**, har ek **template** bankar naya **complementary strand** banata hai. Replication ke baad har DNA me **ek parental + ek naya strand** → **semiconservative replication**.',
          '**Pehle E. coli me proof**, phir plants + human cells me.',
          '**Meselson & Stahl (1958)**: (i) E. coli ko **¹⁵NH₄Cl** (heavy, **non-radioactive**) me kai generations → **sab DNA heavy (¹⁵N)**.',
          '(ii) Cells ko **normal ¹⁴NH₄Cl** medium me transfer; **definite time intervals** par DNA nikala; **CsCl density gradient centrifugation** se density measure.',
          '**20 min (1st generation)** — DNA **hybrid/intermediate density** (ek ¹⁵N + ek ¹⁴N strand). **40 min (2nd generation)** — **equal hybrid + light**. (E. coli 20 min me divide hota hai.)',
          '**NCERT question (80 min = 4 generations):** total **2⁴ = 16** DNA molecules → **2 hybrid + 14 light** → **hybrid : light = 1 : 7** (12.5% : 87.5%); **heavy = 0**.',
          '**Taylor et al. (1958)**: **Vicia faba (faba beans)** me **radioactive thymidine** se chromosomes me DNA ka bhi **semiconservative** replication prove kiya.',
          'Centrifugal force: **zyada mass/density wala molecule tezi se sediment** hota hai (NCERT in-text).'
        ],
        key: ['Semiconservative', '¹⁵N (heavy, non-radioactive)', 'CsCl gradient', '20 min → hybrid', '40 min → hybrid + light', 'Taylor: Vicia faba'],
        trick: 'Generations: **Gen 0 = heavy**, **Gen 1 = all hybrid**, **Gen 2 = ½ hybrid + ½ light**, **Gen 3 = ¼ hybrid + ¾ light**, **Gen 4 = ⅛ hybrid + ⅞ light**. Hybrid molecules hamesha **2** rehte hain.',
        alert: 'Meselson–Stahl me **¹⁵N radioactive nahi** hai, sirf **density difference**. Taylor ne **radioactive thymidine** use kiya. [Extra] Conservative model me Gen 1 me **do bands (heavy + light)** dikhte; dispersive me **ek hi intermediate band** aage bhi shift hota.'
      },
      {
        id: 's12', c: '56,189,248', emoji: '⚙️', t: 'Step 12 · Replication machinery — enzymes, fork, leading/lagging (5.4.2)',
        fig: 'f11', viz: 'repl',
        body: [
          'Main enzyme: **DNA-dependent DNA polymerase** — DNA template use karke **deoxynucleotides polymerise**. Bahut **fast + accurate** (galti = mutation).',
          '**E. coli**: 4.6 × 10⁶ bp ko **~18 min** me replicate → average polymerisation **~2000 bp/second** (NCERT). Human diploid = 6.6 × 10⁹ bp.',
          '**Deoxyribonucleoside triphosphates (dNTPs)** ka **dual role**: **substrate** + **energy source** (do terminal phosphates **high-energy**, ATP jaisa).',
          'Lambe DNA me strands poori length par alag nahi ho sakte (**bahut zyada energy**) → replication ek chhote opening **replication fork** par hota hai.',
          'DNA polymerase sirf **5′→3′** direction me polymerise karta hai → fork par complication.',
          '**Template 3′→5′** par synthesis **continuous** (leading). **Template 5′→3′** par synthesis **discontinuous** (lagging) — fragments **DNA ligase** se join.',
          'DNA polymerase **khud initiate nahi** kar sakta; replication random jagah se nahi — **origin of replication (ori)** se (E. coli me ek definite region).',
          '**Recombinant DNA** me piece ko propagate karne ke liye **vector** chahiye — vector **origin of replication** deta hai.',
          'Eukaryotes me replication **S-phase** me; cell division se **coordinated**. **DNA replication ke baad cell division fail** → **polyploidy** (chromosomal anomaly).',
          '[Extra] Helicase (unwind), primase (RNA primer), topoisomerase, Okazaki fragments (lagging fragments ka naam), RNA primer ka removal.'
        ],
        key: ['DNA-dependent DNA polymerase', '5′→3′ only', 'Replication fork', 'Continuous (leading)', 'Discontinuous (lagging)', 'DNA ligase', 'ori', 'S-phase'],
        trick: 'Template **3′→5′ = “3-5 = continuous (smooth)”**; template **5′→3′ = discontinuous (broken, needs ligase)**. New strand hamesha **5′→3′** banta hai.',
        alert: 'DNA polymerase **initiate nahi karta** (primer chahiye) aur **sirf 5′→3′** — “3′→5′ synthesis” galat option hota hai. **Polyploidy** ka cause NCERT me yahi: replication ke baad cell division fail.'
      },
      {
        id: 's13', c: '34,197,94', emoji: '✍️', t: 'Step 13 · Transcription — basics aur transcription unit (5.5, 5.5.1)',
        fig: 'f12', viz: 'trans',
        body: [
          '**Transcription** = DNA ke **ek strand** se **RNA** copy karna. Complementarity same, bas **A ke saamne U** (thymine nahi).',
          '**Replication** me **poora DNA** duplicate; **transcription** me sirf **ek segment aur sirf ek strand**. Isliye boundaries (region + strand) define karne padte hain.',
          '**Dono strands kyun nahi?** (1) Dono se **alag sequence ke RNA** (complementary ≠ identical) → alag proteins → ek DNA segment do proteins code karega → complicated. (2) Dono RNA **complementary** → **double-stranded RNA** → translation block → transcription **futile**.',
          '**Transcription unit** = **Promoter + Structural gene + Terminator**.',
          '**Convention**: RNA polymerase sirf **5′→3′** banata hai → jo strand **3′→5′** hai wo **template strand**. Doosra **5′→3′** strand = **coding strand** (sequence RNA jaisa, T↔U) — ye **displace** hota hai aur khud kuch code nahi karta, phir bhi naam “coding” (NCERT: “strangely”).',
          'Promoter = **5′-end (upstream)** of structural gene (coding strand ke reference se). **RNA polymerase ka binding site**; promoter ki presence hi **template/coding strand define** karti hai.',
          'Terminator = **3′-end (downstream)** of coding strand; transcription ka end define karta hai.',
          'Additional **regulatory sequences** promoter ke aage-peeche ho sakti hain.',
          '**NCERT sequence question**: Template **3′-ATGCATGC…-5′**, Coding **5′-TACGTACG…-3′** → **RNA = 5′-UACGUACGUACGUACGUACGUACG-3′** (template ka complement; coding strand jaisa, T → U).'
        ],
        key: ['Promoter (upstream, 5′)', 'Structural gene', 'Terminator (downstream, 3′)', 'Template 3′→5′', 'Coding 5′→3′', 'A–U pair'],
        trick: '**mRNA = coding strand ki photocopy (T→U)**. Template = “**t**emplate **t**ranscribed”. Promoter **P** = **P**ehle (upstream/5′), Terminator **T** = **T**ail (3′).',
        alert: '**Sabse common galti**: coding strand ka complement mRNA samajhna. Sahi: **mRNA = template ka complement = coding strand (T→U)**. Aur “coding strand kuch code nahi karta” — naam ulta hai.'
      },
      {
        id: 's14', c: '139,92,246', emoji: '🧩', t: 'Step 14 · Gene, cistron, exon–intron; RNA types; transcription in bacteria (5.5.2–5.5.3)',
        fig: 'f13',
        body: [
          '**Gene** = functional unit of inheritance. DNA sequence jo **tRNA ya rRNA** code kare wo bhi gene. Gene ko DNA sequence se literally define karna mushkil.',
          '**Cistron** = DNA segment jo **ek polypeptide** code kare. Structural gene **monocistronic** (mostly **eukaryotes**) ya **polycistronic** (mostly **bacteria/prokaryotes**).',
          '**Eukaryotic genes split**: **exons** (expressed/coding sequences — **mature RNA me aate hain**) aur **introns** (intervening sequences — **mature RNA me nahi aate**).',
          'Promoter/regulatory sequences character ko affect karte hain — kabhi **“regulatory genes”** loosely kehte hain (par ye RNA/protein code nahi karte).',
          '**Bacteria me 3 RNA**: **mRNA** (template), **tRNA** (amino acid laata + code padhta), **rRNA** (structural + catalytic role). **Ek hi DNA-dependent RNA polymerase** sab RNA banata hai.',
          '**Steps**: **Initiation** (RNA polymerase promoter par bind, **σ factor** se) → **Elongation** (NTPs template-dependent polymerise; helix kholta hai; sirf chhota RNA stretch enzyme se bound) → **Termination** (terminator par nascent RNA + polymerase girte hain; **ρ (rho) factor**).',
          'RNA polymerase **sirf elongation** catalyse kar sakta hai; **σ = initiation factor**, **ρ = termination factor** — enzyme ki specificity badalte hain (**transient association**).',
          '**Bacteria me mRNA ko processing nahi chahiye** + transcription aur translation **same compartment** → translation **mRNA poora banne se pehle** shuru ho sakta hai → **coupled transcription–translation**.'
        ],
        key: ['Cistron', 'Monocistronic (eukaryote)', 'Polycistronic (bacteria)', 'Exon vs Intron', 'σ initiation', 'ρ termination', 'Coupled in bacteria'],
        trick: '**Exon = EXpressed / EXit** (bahar nikalte, mature RNA me). **Intron = INtervening / INside only** (hat jaate). **σ = Start (S-igma)**, **ρ = Rest/Stop (Rho)**.',
        alert: 'Bacteria me **ek hi RNA polymerase** (eukaryotes me 3). Eukaryotic gene **monocistronic + split**; bacterial gene **polycistronic** (jaise lac operon).'
      },
      {
        id: 's15', c: '244,63,94', emoji: '✂️', t: 'Step 15 · Transcription in eukaryotes — 3 RNA polymerases, splicing, capping, tailing',
        fig: 'f14', viz: 'proc',
        body: [
          'Eukaryotes me **2 extra complexities**.',
          '(i) Nucleus me **kam se kam 3 RNA polymerases** (organelles ka alag polymerase bhi). **Division of labour**:',
          '**RNA Pol I** → **rRNAs (28S, 18S, 5.8S)**. **RNA Pol II** → **mRNA ka precursor = hnRNA (heterogeneous nuclear RNA)**. **RNA Pol III** → **tRNA, 5S rRNA, snRNAs (small nuclear RNAs)**.',
          '(ii) **Primary transcript (hnRNA)** me **exons + introns** dono — **non-functional**. Isliye **splicing**: **introns hataye, exons defined order me joined**.',
          'hnRNA ka additional processing: **Capping** — 5′-end par **unusual nucleotide (methyl guanosine triphosphate)** add. **Tailing** — 3′-end par **200–300 adenylate residues (poly-A)**, **template-independent**.',
          'Fully processed hnRNA = **mRNA** → **nucleus se cytoplasm** transport → translation.',
          'Significance: **split genes = ancient feature**; **introns = antiquity**; **splicing = RNA-world ka dominance**. RNA aur RNA-dependent processes ka importance badh raha hai.'
        ],
        key: ['Pol I: rRNA (28S,18S,5.8S)', 'Pol II: hnRNA → mRNA', 'Pol III: tRNA, 5S rRNA, snRNA', 'Splicing', 'Cap (5′)', 'Poly-A tail 200–300 (3′)'],
        trick: '**I-II-III = r-m-t**: **I**→**r**RNA, **II**→**m**RNA, **III**→**t**RNA (+5S, snRNA). Order: **Cap-Splice-Tail**; cap **5′**, tail **3′**.',
        alert: 'Poly-A tail **DNA se code nahi hoti** (template-independent). **Pol II = hnRNA** (NEET favourite). 5S rRNA **Pol III** se, baaki rRNA Pol I se.'
      },
      {
        id: 's16', c: '168,85,247', emoji: '🔤', t: 'Step 16 · Genetic code (5.6) — kisne, kaise, kya features',
        fig: 'f15', viz: 'code',
        body: [
          'Translation me **nucleotide polymer → amino-acid polymer**. Nucleotides aur amino acids me **koi complementarity nahi** → isliye **code** chahiye.',
          '**George Gamow (physicist)**: 4 bases, 20 amino acids → code **combination of bases**; **triplet** (4³ = **64 codons**) — bahut zyada, par bold proposition.',
          'Triplet ka proof: **Har Gobind Khorana** (chemical method — **defined homopolymers/copolymers RNA**), **Marshall Nirenberg** (**cell-free protein synthesis system** → code decipher), **Severo Ochoa** (**polynucleotide phosphorylase** — template-independent RNA synthesis).',
          '(i) Codon **triplet**: **61 codons amino acids** code karte, **3 stop codons** (no amino acid).',
          '(ii) **Degenerate**: ek amino acid ke ek se zyada codons.',
          '(iii) mRNA me codon **contiguous**, **no punctuation (comma-less)**.',
          '(iv) **Nearly universal** (UUU = Phe bacteria se human tak). **Exceptions**: **mitochondrial codons**, kuch **protozoans**.',
          '(v) **AUG** = **Methionine** + **initiator codon** (dual function). (vi) **UAA, UAG, UGA** = **stop/terminator**.',
          '**NCERT exercise**: mRNA **AUG UUU UUC UUC UUU UUU UUC** → **Met–Phe–Phe–Phe–Phe–Phe–Phe**.',
          '**Reverse** (Met-Phe-Phe-Phe-Phe-Phe-Phe → RNA sequence) **unique nahi** → kyunki **Phe ke 2 codons (UUU, UUC)** → **degeneracy**; forward direction **unambiguous/specific** (ek codon = ek amino acid).'
        ],
        key: ['Triplet · 64 codons', '61 sense + 3 stop', 'Degenerate', 'No punctuation', 'Nearly universal', 'AUG = Met + start', 'UAA UAG UGA = stop'],
        trick: '**Stop codons**: “**U Are Annoying · U Are Gone · U Go Away**” = **UAA, UAG, UGA**. **Met = AUG = start**. **Trp = UGG** (only codon), **Met = AUG** (only codon) — non-degenerate pair.',
        alert: 'Code **degenerate hai par ambiguous nahi**. Mitochondria me code universal nahi. NCERT: “**61 codons** amino acids, **3** stop” — 64 − 3 = 61.'
      },
      {
        id: 's17', c: '245,158,11', emoji: '🔧', t: 'Step 17 · Mutations aur genetic code (5.6.1)',
        viz: 'mut', link: 'l1',
        body: [
          'Genes–DNA relation **mutation studies** se best samajh aata hai. **Large deletions/rearrangements** = gene (aur function) ka loss/gain.',
          '**Point mutation**: **single base pair** ka change. Classic: **β-globin gene me ek base pair change → glutamate ki jagah valine → sickle cell anaemia**.',
          '**Insertion/deletion of 1 ya 2 bases** → **reading frame** insertion/deletion point se aage **shift** → **frameshift insertion/deletion mutations**.',
          '**3 ya uske multiples** bases insert/delete → **ek ya kai codons** (amino acids) add/lose, par **frame unaltered** aage.',
          'NCERT analogy: **RAM HAS RED CAP** — B insert → *RAM HAS BRE DCA P*; BI → *BIR EDC AP*; BIG → **RAM HAS BIG RED CAP** (frame wapas). Deletion R,E,D ek-ek karke → *EDC AP*, *DCA P*, **RAM HAS CAP**.'
        ],
        key: ['Point mutation', 'Sickle cell: Glu → Val', 'Frameshift: 1 or 2 bases', '3 bases = frame intact'],
        trick: '**1-2 = shift (kharab), 3 = safe (frame same)**. Sickle cell = **GAG → GUG** (6th amino acid, β-chain) [Extra detail].',
        alert: 'Sickle cell **frameshift nahi** — **point (substitution)** mutation hai. 3-base deletion **frameshift nahi** karta (par ek amino acid kam ho jaata hai).'
      },
      {
        id: 's18', c: '236,72,153', emoji: '🪢', t: 'Step 18 · tRNA — adapter molecule (5.6.2)',
        fig: 'f16',
        body: [
          '**Crick** ne socha: amino acids me code **padhne ki structural speciality nahi** → ek **adapter** chahiye jo ek taraf **code padhe**, doosri taraf **specific amino acid** se bind.',
          '**tRNA** (pehle **sRNA = soluble RNA**) code se pehle ja-na-ja chuka tha; adapter role baad me pata chala.',
          'tRNA ke 2 key parts: **anticodon loop** (codon ke **complementary bases**) aur **amino acid acceptor end** (amino acid yahan bind).',
          '**Har amino acid ke liye specific tRNA**. **Initiation ke liye alag initiator tRNA**. **Stop codons ke liye koi tRNA nahi.**',
          '2D structure = **clover-leaf**; actual 3D = **compact inverted L**.',
          'Figure 5.12: **anticodon UCA ↔ codon AGU (Ser)**, **anticodon AUG ↔ codon UAC (Tyr)**.'
        ],
        key: ['Adapter (Crick)', 'Anticodon loop', 'Amino acid acceptor end', 'Initiator tRNA', 'No tRNA for stop', 'Clover-leaf → inverted L'],
        trick: 'Anticodon = codon ka **complement, anti-parallel**. Codon **AGU** ↔ anticodon **UCA** (5′ AGU 3′ ↔ 3′ UCA 5′).',
        alert: 'tRNA = **clover-leaf (secondary)** vs **inverted L (actual tertiary)** — dono options me aate hain. **tRNA stop codon ko nahi padhta** — **release factor** padhta hai.'
      },
      {
        id: 's19', c: '6,182,212', emoji: '🏭', t: 'Step 19 · Translation — ribosome, initiation, elongation, termination (5.7)',
        fig: 'f17', viz: 'transl',
        body: [
          '**Translation** = amino acids ka **polymerisation → polypeptide**; **order mRNA ke bases** se. Amino acids **peptide bond** se jude hote hain (**energy chahiye**).',
          '**Pehle phase: charging (aminoacylation) of tRNA** — amino acid **ATP ki presence me activate** hokar apne **cognate tRNA** se link.',
          'Do charged tRNAs paas aaye to peptide bond **energetically favoured**; **catalyst** rate badhata hai.',
          '**Ribosome** = protein-synthesis factory: **structural RNAs + ~80 proteins**. Inactive state me **2 subunits (large + small)**. **Small subunit mRNA se milta hai** → translation shuru.',
          '**Large subunit me 2 sites** — amino acids paas laane ke liye taaki peptide bond bane. **Ribosome catalyst bhi hai: bacteria me 23S rRNA = ribozyme** (peptide bond formation).',
          '**Translational unit (mRNA)** = **start codon AUG se stop codon tak**, ek polypeptide code. Iske bahar **UTRs (untranslated regions)** — **5′ end (start codon se pehle)** aur **3′ end (stop ke baad)** — efficient translation ke liye zaroori.',
          '**Initiation**: ribosome mRNA ke **AUG** par bind; AUG ko **sirf initiator tRNA** recognise karta hai.',
          '**Elongation**: charged tRNAs **anticodon–codon base pairing** se sequentially bind; ribosome **codon-to-codon move**; amino acids **ek-ek karke** add.',
          '**Termination**: **release factor stop codon par bind** → translation ruk jaata hai, **complete polypeptide ribosome se release**.'
        ],
        key: ['Charging: ATP', 'Ribosome: rRNA + ~80 proteins', '23S rRNA = ribozyme', 'AUG: initiator tRNA only', 'UTR: 5′ and 3′', 'Release factor at stop'],
        trick: 'Translation = **I-E-T**: **I**nitiator tRNA at AUG → **E**longation (ribosome moves) → **T**ermination (release factor). Peptide bond **ATP-powered activation pehle**.',
        alert: 'UTR **translate nahi hote** par mRNA me hote hain (start se pehle + stop ke baad). **Stop codon ke liye release factor**, tRNA nahi. Ribosome **catalyst bhi** — ribozyme.'
      },
      {
        id: 's20', c: '34,197,94', emoji: '🎚️', t: 'Step 20 · Regulation of gene expression (5.8)',
        link: 'l11',
        body: [
          'Gene expression → **polypeptide**; isliye kai levels par regulate. **Eukaryotes** me: (i) **transcriptional** (primary transcript formation), (ii) **processing level** (splicing), (iii) **mRNA transport** (nucleus → cytoplasm), (iv) **translational level**.',
          'Kyun regulate? Energy-expensive; **metabolic, physiological, environmental conditions** decide karte hain. Jaise **β-galactosidase**: lactose nahi hai to enzyme banane ki zaroorat nahi.',
          '**Embryo ka development + differentiation** = kai gene sets ka **coordinated regulation**.',
          '**Prokaryotes**: **transcription initiation ka rate** = main control point.',
          'RNA polymerase ki promoter par activity **accessory (regulatory) proteins** se regulated — **activators (positive)** aur **repressors (negative)**.',
          'Promoter ki accessibility kai cases me **operator** sequences se control; **operator promoter ke paas**, **repressor protein bind** karta hai. **Har operon ka apna operator + apna repressor** (lac operator sirf lac operon me, lac repressor se hi interact).',
          '**Operon** = bacteria me kai genes ek **common promoter + regulatory genes** se regulated (lac, trp, ara, his, val operon).'
        ],
        key: ['4 levels (eukaryote)', 'Prokaryote: transcription initiation', 'Operator', 'Repressor (−)', 'Activator (+)', 'Operon'],
        trick: 'Operator = **“on/off switch”** promoter ke paas; repressor = **“lock”** jo switch par baithta hai.',
        alert: 'Eukaryotes me regulation **4 levels** par; prokaryotes me **mostly transcription initiation**. Operon concept **bacteria** (prokaryote) ka.'
      },
      {
        id: 's21', c: '16,185,129', emoji: '🥛', t: 'Step 21 · The lac operon (5.8.1) — Jacob & Monod',
        fig: 'f18', viz: 'lac', link: 'l4',
        body: [
          '**François Jacob (geneticist) + Jacques Monod (biochemist)** — **pehla transcriptionally regulated system** elucidate kiya.',
          '**lac operon** = **polycistronic structural genes** (z, y, a) ek **common promoter + regulatory gene (i)** se regulated.',
          '**i gene** = **repressor** code (i = **inhibitor**, inducer nahi). **z** → **β-galactosidase** (lactose → galactose + glucose). **y** → **permease** (β-galactosides ke liye **cell ki permeability badhata**). **a** → **transacetylase**.',
          'Teeno products **lactose metabolism** ke liye chahiye.',
          '**Lactose = substrate of β-gal + inducer** (operon ko on/off). Glucose jaisa preferred carbon source **absent** + lactose medium me → lactose **permease** se cell me jaata hai (isliye **bahut low basal expression hamesha** chahiye).',
          '**Repressor constitutively (hamesha) i gene se banta hai.** **Inducer ke bina**: repressor **operator** se bind → **RNA polymerase transcribe nahi kar sakta** → operon OFF.',
          '**Inducer (lactose/allolactose) ke saath**: repressor **inactivate** (inducer se bind) → RNA polymerase ko **promoter access** → transcription ON → lac mRNA → β-gal + permease + transacetylase.',
          '**Glucose ya galactose inducer nahi** hain. Regulation = **enzyme synthesis ka regulation by its substrate**.',
          'Repressor se regulation = **negative regulation**. (Positive regulation bhi hota hai — NCERT level se bahar.)',
          'NCERT in-text: **lac operon kitni der express hoga?** — **jab tak lactose present hai**; lactose ke khatam hone par repressor wapas active → operator par bind → **OFF** (Exercise 10).'
        ],
        key: ['i: repressor', 'z: β-galactosidase', 'y: permease', 'a: transacetylase', 'Inducer = lactose / allolactose', 'Negative regulation', 'Polycistronic'],
        trick: '**“i-z-y-a” = I Zinda Yaad Aa**: **i** repressor, **z** β-gal, **y** permease, **a** transacetylase. Lactose **ON** karta hai (repressor ko “hatata” hai).',
        alert: 'Repressor **inducer se bind hone par inactive** hota hai — operator se hat jaata hai. **i gene operon ka part nahi** (apna promoter, constitutive). Glucose/galactose **inducer nahi** (NCERT).'
      },
      {
        id: 's22', c: '59,130,246', emoji: '🌐', t: 'Step 22 · Human Genome Project — goals, scale, methodology (5.9)',
        fig: 'f19', link: 'l6',
        body: [
          'Quest: genome ka **complete DNA sequence**. Genetic engineering (isolate + **clone** koi bhi DNA) + fast **sequencing techniques** → **1990 me launch**.',
          '**Mega project** kyun: genome **~3 × 10⁹ bp**; shuruaati cost **US $3 per bp** → **~9 billion US dollars**. Typed form me (1000 letters/page, 1000 pages/book) → **~3300 books**. Data ke liye **high-speed computing** → **Bioinformatics** ka rapid growth.',
          '**Goals**: (i) **~20,000–25,000 genes** identify; (ii) **3 billion bp** sequence; (iii) **databases** me store; (iv) **data analysis tools** improve; (v) **technology transfer** (industries); (vi) **ELSI** (ethical, legal, social issues) address.',
          '**13-year project**: **U.S. Department of Energy + National Institute of Health**; **Wellcome Trust (U.K.)** major partner; **Japan, France, Germany, China** etc. **Completed 2003**.',
          'Non-human **model organisms** bhi sequence: **bacteria, yeast, *C. elegans*, *Drosophila*, rice, *Arabidopsis*** etc.',
          '**Methodologies**: (1) **ESTs (Expressed Sequence Tags)** — sirf RNA ke roop me **express hone wale genes**. (2) **Sequence Annotation** — **poora genome (coding + non-coding)** blindly sequence, baad me regions ko function assign.',
          'Sequencing: total DNA → **random chhote fragments** → **clone** (hosts: **bacteria, yeast**; vectors: **BAC, YAC**) → amplification → **automated sequencers** (**Frederick Sanger** ke method ke principle par).',
          'Sequences **overlapping regions** se arrange (computer programs), annotate, chromosomes ko assign. **Chromosome 1** ki sequencing **May 2006** me complete (24 chromosomes = 22 autosomes + X + Y me **last**).',
          '**Genetic + physical maps**: **restriction endonuclease recognition sites ka polymorphism** + **microsatellites** (repetitive DNA).'
        ],
        key: ['1990 → 2003 (13 yrs)', '3 × 10⁹ bp · $3/bp · $9 bn', '3300 books', 'ESTs vs Sequence Annotation', 'BAC / YAC', 'Sanger principle', 'Bioinformatics', 'Chr 1: May 2006'],
        trick: '**EST = Expressed only**; **SA = Sab (all) pehle, annotate baad me**. Vectors: **B**acteria → **BAC**, **Y**east → **YAC**.',
        alert: 'Goal me genes **20,000–25,000**, “salient features” me **~30,000** (NCERT dono deta hai!). Sanger ne **protein (amino acid) sequencing** ka bhi method diya.'
      },
      {
        id: 's23', c: '245,158,11', emoji: '📊', t: 'Step 23 · Salient features + applications of HGP (5.9.1–5.9.2)',
        body: [
          '(i) Human genome = **3164.7 million bp**.',
          '(ii) **Average gene = 3000 bases**; sabse bada known gene **dystrophin = 2.4 million bases**.',
          '(iii) Total genes **~30,000** (pehle estimate **80,000–1,40,000** tha). **99.9% nucleotide bases sabhi humans me same**.',
          '(iv) **50% se zyada** discovered genes ka **function unknown**.',
          '(v) **Genome ka < 2%** hi **proteins code** karta hai.',
          '(vi)–(vii) **Repeated sequences** genome ka **bahut bada hissa**; **hundreds–thousands baar** repeat; **koi direct coding function nahi**, par chromosome **structure, dynamics, evolution** par light.',
          '(viii) **Chromosome 1 = sabse zyada genes (2968)**; **Y = sabse kam (231)**.',
          '(ix) Lagbhag **1.4 million SNPs** (single nucleotide polymorphism, “**snips**”) — **disease-associated sequences ki location** + **human history trace** karne me madad.',
          '**Applications**: disorders ka **diagnose/treat/prevent**; non-human DNA se **health care, agriculture, energy, environmental remediation**.',
          '**Challenge + impact**: pehle **ek-do genes** study; ab **whole-genome**, **high-throughput** — kisi tissue/organ/tumor ke **saare transcripts**, ya **genes + proteins ke networks**.'
        ],
        key: ['3164.7 million bp', 'Gene avg 3000 bases', 'Dystrophin 2.4 million', '~30,000 genes', '99.9% same', '< 2% coding', 'Chr 1: 2968 · Y: 231', '1.4 million SNPs'],
        trick: '“**1 = 2968 (most)**, **Y = 231 (least)**” · “**99.9 same, <2 codes, >50 unknown**”.',
        alert: 'Dystrophin = **gene** (protein dystrophin) — **largest known human gene** (X-linked; DMD se link). **99.9%** = humans ke beech similarity, **0.1% difference ≈ 3 × 10⁶ bp**.'
      },
      {
        id: 's24', c: '239,68,68', emoji: '🔍', t: 'Step 24 · DNA fingerprinting + polymorphism (5.10)',
        fig: 'f20', viz: 'fp', link: 'l1',
        body: [
          'Humans me **99.9% sequence same**. **3 × 10⁹ bp** ka **0.1% = 3 × 10⁶ bp** differences — yahi har individual ko **unique phenotype** deta hai.',
          'Har baar sequencing **mehnga/mushkil** → **DNA fingerprinting = do individuals ke DNA sequences compare karne ka quick way**.',
          '**Repetitive DNA**: chhota DNA stretch **kai baar repeat**. Bulk genomic DNA se **density gradient centrifugation** me **alag peaks**: bulk DNA = **major peak**, baaki chhote peaks = **satellite DNA**.',
          'Satellite DNA ki classification: **base composition (A:T rich / G:C rich)**, **segment length**, **repeat units ki sankhya** → **micro-satellites, mini-satellites** etc. Ye **protein code nahi** karte, par genome ka bada hissa; **high polymorphism** → fingerprinting ka basis.',
          'Kisi bhi **tissue** (blood, hair-follicle, skin, bone, saliva, sperm) ka DNA **same polymorphism** → **forensic applications**. **Inheritable** → **paternity testing**.',
          '**Polymorphism** = genetic level par variation, **mutations** se. **Somatic ya germ cells** me mutation; germ-cell mutation agar reproduction impair na kare → **sexual reproduction se population me spread**.',
          '**DNA polymorphism**: ek **locus** par **>1 allele**, population me **frequency > 0.01**. Simple: **high frequency wala inheritable mutation**. **Non-coding DNA me zyada** (immediate effect nahi) → generation dar generation accumulate.',
          '**Alec Jeffreys** ne **VNTR (Variable Number of Tandem Repeats)** satellite DNA probe use kiya. **Southern blot hybridisation + radiolabelled VNTR probe**.',
          '**Steps**: (i) **DNA isolation** → (ii) **restriction endonucleases se digestion** → (iii) **electrophoresis** (size separation) → (iv) **blotting** (nitrocellulose/nylon membrane) → (v) **labelled VNTR probe se hybridisation** → (vi) **autoradiography se detection**.',
          '**VNTR = mini-satellite**; chhota sequence **tandemly many copies**; **copy number chromosome-to-chromosome vary**. **Size 0.1–20 kb**. Autoradiogram me **kai bands** = individual ka **characteristic pattern**; **monozygotic (identical) twins ko chhodkar sabka alag**.',
          '**PCR** se sensitivity badhi → **single cell ka DNA** kaafi. Uses: **forensic**, **paternity**, **population + genetic diversity** (aaj **kai probes**).',
          'Fig 5.16: **crime scene (C) ka pattern individual B se match**, A se nahi.'
        ],
        key: ['0.1% = 3 × 10⁶ bp', 'Satellite DNA = minor peaks', 'VNTR = mini-satellite', 'Alec Jeffreys', 'Southern blot', 'Polymorphism: frequency > 0.01', 'Twins exception', 'PCR: 1 cell enough'],
        trick: 'Steps = **I-D-E-B-H-A**: **I**solate → **D**igest → **E**lectrophorese → **B**lot → **H**ybridise → **A**utoradiograph.',
        alert: 'Fingerprinting **non-coding repetitive DNA (VNTR)** par based; **monozygotic twins me identical**. Polymorphism **>0.01 frequency** (rare mutation polymorphism nahi). Pehle tareeke me **Southern blot + radioactive probe**; aaj PCR + multiple probes.'
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/b12c5-fig5-1.jpg', t: 'Fig 5.1 · A polynucleotide chain', cap: '5′ phosphate end (free P) → sugar–phosphate backbone → bases A, T, G, C bahar → 3′ hydroxyl end (free OH). Phosphodiester linkage 3′–5′.', c: '56,189,248' },
      { id: 'f2', src: 'ncert/b12c5-fig5-2.jpg', t: 'Fig 5.2 · Double stranded polynucleotide chain', cap: 'Do anti-parallel strands (5′→3′ aur 3′→5′); A=T (2 H-bonds) aur G≡C (3 H-bonds); hydrogen bonds arrow se dikhaye gaye.', c: '244,63,94' },
      { id: 'f3', src: 'ncert/b12c5-fig5-3.jpg', t: 'Fig 5.3 · DNA double helix', cap: 'Sugar-phosphate backbone bahar, base pairs andar (Adenine–Thymine, Guanine–Cytosine). Right-handed coil.', c: '244,63,94' },
      { id: 'f4', src: 'ncert/b12c5-dogma.jpg', t: 'Central dogma', cap: 'DNA ↺ (replication) · DNA → mRNA (transcription) · mRNA → protein (translation).', c: '34,197,94' },
      { id: 'f5', src: 'ncert/b12c5-fig5-4a.jpg', t: 'Fig 5.4a · Nucleosome', cap: 'DNA (−ve) histone octamer (+ve, core of histone molecules) par wrapped; H1 histone bahar.', c: '245,158,11' },
      { id: 'f6', src: 'ncert/b12c5-fig5-4b.jpg', t: 'Fig 5.4b · EM picture — “Beads-on-String”', cap: 'Electron microscope me chromatin: nucleosomes = beads, linker DNA = string.', c: '245,158,11' },
      { id: 'f7', src: 'ncert/b12c5-griffith.jpg', t: 'Griffith experiment (NCERT page 84)', cap: 'S strain → mice die · R strain → mice live · heat-killed S → mice live · heat-killed S + live R → mice die.', c: '236,72,153' },
      { id: 'f8', src: 'ncert/b12c5-fig5-5.jpg', t: 'Fig 5.5 · The Hershey–Chase experiment', cap: '³⁵S-labelled protein coat vs ³²P-labelled DNA: infection → blending → centrifugation. ³⁵S supernatant me, ³²P cells (pellet) me.', c: '6,182,212' },
      { id: 'f9', src: 'ncert/b12c5-fig5-6.jpg', t: 'Fig 5.6 · Watson–Crick model — semiconservative replication', cap: 'Parental strands separate; har ek template; har daughter DNA = 1 parental + 1 new strand.', c: '244,63,94' },
      { id: 'f10', src: 'ncert/b12c5-fig5-7.jpg', t: 'Fig 5.7 · Meselson & Stahl’s experiment', cap: '¹⁵N-DNA (heavy) → 20 min: hybrid → 40 min: hybrid + light. CsCl centrifugation bands.', c: '244,63,94' },
      { id: 'f11', src: 'ncert/b12c5-fig5-8.jpg', t: 'Fig 5.8 · Replicating fork', cap: 'Template DNA (parental strands); continuous synthesis (3′→5′ template), discontinuous synthesis (5′→3′ template); newly synthesised strands 5′→3′.', c: '56,189,248' },
      { id: 'f12', src: 'ncert/b12c5-fig5-9.jpg', t: 'Fig 5.9 · Schematic structure of a transcription unit', cap: 'Promoter (upstream, 5′), structural gene, terminator (downstream, 3′); template strand 3′→5′, coding strand 5′→3′; transcription start site.', c: '34,197,94' },
      { id: 'f13', src: 'ncert/b12c5-fig5-10.jpg', t: 'Fig 5.10 · Transcription in bacteria', cap: 'Initiation (σ factor + RNA polymerase at promoter) → Elongation → Termination (ρ/rho factor at terminator).', c: '34,197,94' },
      { id: 'f14', src: 'ncert/b12c5-fig5-11.jpg', t: 'Fig 5.11 · Transcription in eukaryotes', cap: 'hnRNA → capping (methyl-G cap at 5′) → splicing (introns out, exons joined) → polyadenylation (poly-A tail at 3′) → mRNA.', c: '244,63,94' },
      { id: 'f15', src: 'ncert/b12c5-table5-1.jpg', t: 'Table 5.1 · Codons for the various amino acids', cap: 'First position (rows) · second position (columns) · third position (right). UAA, UAG, UGA = Stop; AUG = Met (start); UGG = Trp.', c: '168,85,247' },
      { id: 'f16', src: 'ncert/b12c5-fig5-12.jpg', t: 'Fig 5.12 · tRNA — the adapter molecule', cap: 'tRNA(Ser) anticodon UCA ↔ codon AGU; tRNA(Tyr) anticodon AUG ↔ codon UAC; amino acid acceptor end (3′).', c: '236,72,153' },
      { id: 'f17', src: 'ncert/b12c5-fig5-13.jpg', t: 'Fig 5.13 · Translation', cap: 'mRNA (5′→3′) par ribosome; charged tRNAs anticodon–codon pairing se; growing polypeptide chain.', c: '6,182,212' },
      { id: 'f18', src: 'ncert/b12c5-fig5-14.jpg', t: 'Fig 5.14 · The lac operon', cap: 'p i p o z y a. Inducer ke bina: repressor operator se bound → transcription blocked. Inducer ke saath: inactive repressor → lac mRNA → β-galactosidase, permease, transacetylase.', c: '16,185,129' },
      { id: 'f19', src: 'ncert/b12c5-fig5-15.jpg', t: 'Fig 5.15 · Human Genome Project (representative diagram)', cap: 'Cell → chromosome → DNA → sequencing → computer analysis.', c: '59,130,246' },
      { id: 'f20', src: 'ncert/b12c5-fig5-16.jpg', t: 'Fig 5.16 · DNA fingerprinting (schematic)', cap: 'Individuals A, B aur crime-scene DNA (C): VNTR copy-number differences → bands on gel. C ka pattern B se match, A se nahi.', c: '239,68,68' }
    ],

    flows: [
      { id: 'w1', t: 'Central dogma — information flow', c: '34,197,94', nodes: [
        ['DNA', 'Replication → DNA (self copy)'],
        ['Transcription', 'DNA → mRNA (RNA polymerase)'],
        ['mRNA', 'Eukaryotes me processing (cap, splice, tail)'],
        ['Translation', 'mRNA → protein (ribosome + tRNA)'],
        ['Protein', 'Reverse: RNA → DNA = reverse transcription (some viruses)']
      ] },
      { id: 'w2', t: 'Griffith → Avery → Hershey–Chase (kaise DNA proven hua)', c: '236,72,153', nodes: [
        ['Griffith 1928', 'Heat-killed S + live R → mice die: “transforming principle”'],
        ['Avery, MacLeod, McCarty (1933–44)', 'Protease/RNase: no effect · DNase: transformation stop → DNA'],
        ['Hershey–Chase 1952', '³²P-DNA andar gaya, ³⁵S-protein andar nahi gaya'],
        ['Conclusion', 'DNA = genetic material (unequivocal proof)']
      ] },
      { id: 'w3', t: 'Hershey–Chase steps', c: '6,182,212', nodes: [
        ['Grow phages: ³²P medium (DNA labelled) aur ³⁵S medium (protein labelled)', ''],
        ['Infect E. coli', 'Phage attach, genetic material enters'],
        ['Blending (blender)', 'Viral coats bacteria se alag'],
        ['Centrifugation', 'Heavy bacteria pellet; light viral coats supernatant'],
        ['Measure radioactivity', '³²P: cells · ³⁵S: supernatant']
      ] },
      { id: 'w4', t: 'Meselson–Stahl (semiconservative proof)', c: '244,63,94', nodes: [
        ['E. coli in ¹⁵NH₄Cl for many generations', 'All DNA heavy (¹⁵N/¹⁵N)'],
        ['Shift to ¹⁴NH₄Cl', 'Sample every generation (20 min)'],
        ['After 20 min (Gen I)', 'All DNA hybrid (¹⁵N/¹⁴N)'],
        ['After 40 min (Gen II)', '½ hybrid + ½ light (¹⁴N/¹⁴N)'],
        ['CsCl density gradient centrifugation', 'Heavy bottom · Hybrid middle · Light top'],
        ['Conclusion', 'DNA replication = semiconservative']
      ] },
      { id: 'w5', t: 'Replication at the fork', c: '56,189,248', nodes: [
        ['Origin of replication', 'Fixed site; polymerase khud initiate nahi karta'],
        ['Helix opens → replication fork', 'Poori length par strands alag nahi (energy)'],
        ['DNA-dependent DNA polymerase (5′→3′)', 'dNTPs = substrate + energy'],
        ['Template 3′→5′ : continuous (leading)', 'Template 5′→3′ : discontinuous (lagging)'],
        ['DNA ligase', 'Fragments join'],
        ['2 daughter DNA', 'Each: 1 parental + 1 new strand']
      ] },
      { id: 'w6', t: 'Transcription in bacteria', c: '34,197,94', nodes: [
        ['RNA polymerase + σ factor binds promoter', 'Initiation'],
        ['Helix opens; NTPs polymerise (5′→3′)', 'Elongation (RNA polymerase alone)'],
        ['Terminator reached + ρ factor', 'Termination'],
        ['mRNA released', 'No processing; translation can start early (coupled)']
      ] },
      { id: 'w7', t: 'mRNA processing in eukaryotes', c: '244,63,94', nodes: [
        ['Pol II → hnRNA (exons + introns)', 'Primary transcript, non-functional'],
        ['Capping', '5′-end: methyl guanosine triphosphate'],
        ['Splicing', 'Introns removed, exons joined'],
        ['Tailing', '3′-end: 200–300 A (template-independent)'],
        ['mRNA exported to cytoplasm', 'Translation']
      ] },
      { id: 'w8', t: 'Translation', c: '6,182,212', nodes: [
        ['Charging', 'Amino acid + tRNA + ATP → aminoacyl-tRNA'],
        ['Initiation', 'Small subunit + mRNA; initiator tRNA at AUG; large subunit joins'],
        ['Elongation', 'Charged tRNA anticodon–codon pair; peptide bond (rRNA ribozyme); ribosome moves'],
        ['Termination', 'Stop codon (UAA/UAG/UGA) → release factor binds'],
        ['Polypeptide released', 'Folds into protein']
      ] },
      { id: 'w9', t: 'lac operon — OFF state (no lactose)', c: '16,185,129', nodes: [
        ['i gene → repressor (always made)', ''],
        ['Repressor binds operator', 'Active repressor'],
        ['RNA polymerase blocked at promoter', 'z, y, a not transcribed'],
        ['Operon OFF', 'Only very low basal expression']
      ] },
      { id: 'w10', t: 'lac operon — ON state (lactose present)', c: '245,158,11', nodes: [
        ['Lactose (allolactose) enters via permease', 'Inducer'],
        ['Inducer binds repressor → inactive', 'Repressor leaves operator'],
        ['RNA polymerase transcribes z-y-a', 'Polycistronic lac mRNA'],
        ['β-gal + permease + transacetylase', 'Lactose → glucose + galactose'],
        ['Lactose used up → repressor active again', 'Operon OFF']
      ] },
      { id: 'w11', t: 'Human Genome Project — workflow', c: '59,130,246', nodes: [
        ['Isolate total DNA from cell', ''],
        ['Random small fragments', 'Long DNA sequence karna mushkil'],
        ['Clone in BAC (bacteria) / YAC (yeast)', 'Amplification'],
        ['Automated sequencing (Sanger principle)', ''],
        ['Computer alignment on overlaps', 'Bioinformatics'],
        ['Annotation + assignment to chromosomes', 'Genetic + physical maps']
      ] },
      { id: 'w12', t: 'DNA fingerprinting steps', c: '239,68,68', nodes: [
        ['Isolation of DNA', ''],
        ['Restriction endonuclease digestion', ''],
        ['Gel electrophoresis', 'Size ke hisaab se separate'],
        ['Blotting to nitrocellulose / nylon', 'Southern blot'],
        ['Hybridisation with labelled VNTR probe', ''],
        ['Autoradiography', 'Band pattern = fingerprint']
      ] },
      { id: 'w13', t: 'DNA packaging hierarchy (eukaryote)', c: '245,158,11', nodes: [
        ['DNA double helix (2 nm)', '2.2 m per cell'],
        ['Nucleosome', 'DNA ~200 bp around histone octamer (8)'],
        ['Beads-on-string chromatin', 'Nucleosomes = repeating unit'],
        ['Chromatin fibre', 'NHC proteins help in higher packaging'],
        ['Metaphase chromosome', 'Maximum condensation']
      ] }
    ]
  };

  CH.tables = [
    { id: 't1', t: 'DNA vs RNA — chemical aur functional', c: '56,189,248',
      head: ['Feature', 'DNA', 'RNA'],
      rows: [
        ['Sugar', 'Deoxyribose (2′-H)', 'Ribose (2′-OH extra)'],
        ['Pyrimidine', 'Cytosine, Thymine', 'Cytosine, Uracil'],
        ['Strands', 'Mostly double-stranded helix', 'Mostly single-stranded'],
        ['Stability', 'Stable (no 2′-OH, thymine, ds, repair)', 'Labile, reactive, easily degraded'],
        ['Role', 'Genetic material (storage)', 'Messenger (mRNA), adapter (tRNA), structural/catalytic (rRNA, ribozyme); genetic material in some viruses'],
        ['Mutation rate', 'Slower', 'Faster (RNA viruses evolve faster)'],
        ['Evolution', 'Evolved from RNA', 'First genetic material (RNA world)']
      ],
      note: '2 chemical differences (NCERT in-text): **2′-OH in ribose** aur **uracil instead of thymine**.' },
    { id: 't2', t: 'Nucleoside vs nucleotide — names', c: '244,63,94',
      head: ['Base', 'Nucleoside (RNA)', 'Nucleoside (DNA)', 'Type'],
      rows: [
        ['Adenine', 'Adenosine', 'Deoxyadenosine', 'Purine'],
        ['Guanine', 'Guanosine', 'Deoxyguanosine', 'Purine'],
        ['Cytosine', 'Cytidine', 'Deoxycytidine', 'Pyrimidine'],
        ['Uracil', 'Uridine', '— (RNA only)', 'Pyrimidine'],
        ['Thymine', '— (DNA only)', 'Deoxythymidine', 'Pyrimidine']
      ],
      note: 'Base + sugar = nucleoside (N-glycosidic, 1′C). Nucleoside + phosphate (5′C, phosphoester) = nucleotide. Nucleotide–nucleotide = 3′–5′ phosphodiester.' },
    { id: 't3', t: 'Genome sizes (NCERT)', c: '245,158,11',
      head: ['Organism / virus', 'Size', 'Unit'],
      rows: [
        ['Bacteriophage φX174', '5386', 'nucleotides (single-stranded)'],
        ['Bacteriophage lambda', '48502', 'bp'],
        ['E. coli', '4.6 × 10⁶', 'bp (length 1.36 mm)'],
        ['Human (haploid)', '3.3 × 10⁹', 'bp'],
        ['Human (diploid)', '6.6 × 10⁹', 'bp (≈ 2.2 m DNA)'],
        ['HGP figure used', '3 × 10⁹ (actual 3164.7 million)', 'bp']
      ] },
    { id: 't4', t: 'Double helix — numbers', c: '34,197,94',
      head: ['Parameter', 'Value'],
      rows: [
        ['Pitch of helix', '3.4 nm'],
        ['bp per turn', '≈ 10'],
        ['Distance between adjacent bp', '≈ 0.34 nm'],
        ['A–T H-bonds', '2'],
        ['G–C H-bonds', '3'],
        ['Handedness', 'Right-handed'],
        ['Strand polarity', 'Anti-parallel (5′→3′ / 3′→5′)'],
        ['Nucleosome DNA', '≈ 200 bp around histone octamer (8 histones)']
      ] },
    { id: 't5', t: 'Experiments — who, what, result', c: '236,72,153',
      head: ['Scientist(s)', 'Year', 'Organism', 'Finding'],
      rows: [
        ['Friedrich Meischer', '1869', '—', 'Nuclein (DNA) in nucleus'],
        ['Frederick Griffith', '1928', 'Streptococcus pneumoniae, mice', 'Transformation by “transforming principle”'],
        ['Avery, MacLeod, McCarty', '1933–44', 'S. pneumoniae', 'DNA is transforming principle (DNase stops it)'],
        ['Hershey & Chase', '1952', 'Bacteriophage + E. coli', 'DNA enters bacteria; protein does not — unequivocal proof'],
        ['Watson & Crick (Wilkins, Franklin X-ray)', '1953', '—', 'Double helix; Chargaff A=T, G=C'],
        ['Meselson & Stahl', '1958', 'E. coli (¹⁵N/¹⁴N)', 'Semiconservative replication'],
        ['Taylor et al.', '1958', 'Vicia faba', 'Chromosomal DNA semiconservative (radioactive thymidine)'],
        ['Jacob & Monod', '—', 'E. coli', 'lac operon — transcriptional regulation'],
        ['Alec Jeffreys', '—', 'Human', 'DNA fingerprinting (VNTR probe)']
      ] },
    { id: 't6', t: 'Genetic code deciphering — who did what', c: '139,92,246',
      head: ['Scientist', 'Contribution'],
      rows: [
        ['George Gamow (physicist)', 'Proposed triplet code (4³ = 64)'],
        ['Har Gobind Khorana', 'Chemical method: RNA with defined sequences (homo/copolymers)'],
        ['Marshall Nirenberg', 'Cell-free protein synthesis system → deciphered code'],
        ['Severo Ochoa', 'Polynucleotide phosphorylase: template-independent RNA synthesis'],
        ['Francis Crick', 'Central dogma; adapter hypothesis (tRNA)'],
        ['Frederick Sanger', 'DNA sequencing method (HGP) + protein (amino acid) sequencing']
      ] },
    { id: 't7', t: 'Hershey–Chase — labelling', c: '6,182,212',
      head: ['Label', 'Labels which part', 'Why', 'Result'],
      rows: [
        ['³²P', 'DNA', 'DNA has P; protein has none', 'Radioactivity inside bacteria (pellet)'],
        ['³⁵S', 'Protein', 'Protein has S (Cys, Met); DNA has none', 'Radioactivity in supernatant (coats)']
      ],
      note: 'Blender = coats alag; centrifuge = bacteria pellet me, coats supernatant me.' },
    { id: 't8', t: 'Meselson–Stahl — generation-wise DNA', c: '244,63,94',
      head: ['Generation (min)', 'Total DNA molecules', 'Heavy', 'Hybrid', 'Light', 'Bands on CsCl'],
      rows: [
        ['0 (¹⁵N medium)', '1', '1', '0', '0', 'Heavy'],
        ['I (20 min)', '2', '0', '2', '0', 'Hybrid only'],
        ['II (40 min)', '4', '0', '2', '2', 'Hybrid + Light (1:1)'],
        ['III (60 min)', '8', '0', '2', '6', 'Hybrid : Light = 1 : 3'],
        ['IV (80 min)', '16', '0', '2', '14', 'Hybrid : Light = 1 : 7']
      ],
      note: 'Hybrid hamesha 2 molecules. NCERT question (80 min) answer: 1 : 7.' },
    { id: 't9', t: 'Replication vs Transcription', c: '34,197,94',
      head: ['Feature', 'Replication', 'Transcription'],
      rows: [
        ['Copies', 'Whole DNA', 'Only a segment (transcription unit)'],
        ['Strands used', 'Both as templates', 'Only one (template strand)'],
        ['Product', 'DNA (2 daughter DNA)', 'RNA'],
        ['Base pairing', 'A–T, G–C', 'A–U (uracil), G–C'],
        ['Enzyme', 'DNA-dependent DNA polymerase', 'DNA-dependent RNA polymerase'],
        ['Starts at', 'Origin of replication', 'Promoter'],
        ['Ends', 'Whole genome copied', 'Terminator'],
        ['When (eukaryote)', 'S-phase', 'Any (as needed); regulated']
      ] },
    { id: 't10', t: 'Leading vs lagging strand', c: '56,189,248',
      head: ['Feature', 'Leading (continuous)', 'Lagging (discontinuous)'],
      rows: [
        ['Template polarity', '3′→5′', '5′→3′'],
        ['Synthesis', 'Continuous', 'In fragments'],
        ['Direction wrt fork', 'Towards fork', 'Away from fork (backward)'],
        ['Joining', 'Not needed', 'DNA ligase joins fragments'],
        ['Polymerase direction', '5′→3′ always', '5′→3′ always']
      ] },
    { id: 't11', t: 'Template strand vs Coding strand', c: '34,197,94',
      head: ['Feature', 'Template strand', 'Coding strand'],
      rows: [
        ['Polarity', '3′→5′', '5′→3′'],
        ['Role', 'Read by RNA polymerase', 'Displaced, not read'],
        ['Sequence vs RNA', 'Complementary to RNA', 'Same as RNA (T in place of U)'],
        ['Reference for unit', 'No', 'Yes (promoter/terminator defined on it)'],
        ['Codes anything?', 'Yes (serves as template)', 'No — but named “coding”']
      ],
      note: 'Example: coding 5′-ATGCATGC-3′ → mRNA 5′-AUGCAUGC-3′.' },
    { id: 't12', t: 'RNA types', c: '245,158,11',
      head: ['RNA', 'Role', 'Made by (eukaryote)'],
      rows: [
        ['mRNA', 'Template for protein; carries codons', 'Pol II (as hnRNA)'],
        ['tRNA', 'Adapter: amino acid + anticodon', 'Pol III'],
        ['rRNA', 'Ribosome structure + catalysis (23S ribozyme in bacteria)', 'Pol I (28S, 18S, 5.8S); Pol III (5S)'],
        ['hnRNA', 'Precursor of mRNA (exons + introns)', 'Pol II'],
        ['snRNA', 'Small nuclear RNAs (splicing machinery) [Extra]', 'Pol III']
      ] },
    { id: 't13', t: 'Bacteria vs Eukaryotes — transcription', c: '236,72,153',
      head: ['Feature', 'Bacteria', 'Eukaryotes'],
      rows: [
        ['RNA polymerase', 'One for all RNAs', 'At least 3 in nucleus (I, II, III) + organelle polymerase'],
        ['Factors', 'σ (initiation), ρ (termination)', 'Many (beyond NCERT)'],
        ['Gene', 'Polycistronic (mostly), continuous', 'Monocistronic, split (exons/introns)'],
        ['mRNA processing', 'None needed', 'Cap, splice, poly-A tail'],
        ['Transcription/translation', 'Coupled (same compartment)', 'Separated (nucleus vs cytoplasm)']
      ] },
    { id: 't14', t: 'Eukaryotic RNA polymerases', c: '168,85,247',
      head: ['Polymerase', 'Transcribes'],
      rows: [
        ['RNA Pol I', 'rRNAs: 28S, 18S, 5.8S'],
        ['RNA Pol II', 'hnRNA (precursor of mRNA)'],
        ['RNA Pol III', 'tRNA, 5S rRNA, snRNAs']
      ],
      note: 'Trick: I → rRNA, II → mRNA, III → tRNA.' },
    { id: 't15', t: 'Nucleic acid polymerases (NCERT Ex. 6)', c: '6,182,212',
      head: ['Template', 'Product', 'Enzyme'],
      rows: [
        ['DNA', 'DNA', 'DNA-dependent DNA polymerase (replication)'],
        ['DNA', 'RNA', 'DNA-dependent RNA polymerase (transcription)'],
        ['RNA', 'DNA', 'RNA-dependent DNA polymerase = reverse transcriptase (retroviruses)'],
        ['RNA', 'RNA', 'RNA-dependent RNA polymerase (RNA replicase of RNA viruses) [Extra]']
      ] },
    { id: 't16', t: 'Genetic code — properties', c: '168,85,247',
      head: ['Property', 'Meaning', 'Example'],
      rows: [
        ['Triplet', '3 bases = 1 codon', '4³ = 64 codons'],
        ['Sense / stop', '61 amino acid + 3 stop', 'UAA, UAG, UGA stop'],
        ['Degenerate', '1 amino acid ← many codons', 'Phe: UUU, UUC'],
        ['Unambiguous', '1 codon → 1 amino acid', 'AUG only Met'],
        ['Contiguous / comma-less', 'No punctuation; read in a frame', 'Frameshift disrupts'],
        ['Nearly universal', 'Same in bacteria → humans', 'UUU = Phe; exceptions: mitochondria, some protozoans'],
        ['Start', 'AUG = Met + initiator', 'Initiator tRNA']
      ] },
    { id: 't17', t: 'Codon quick table — amino acid ke codons', c: '34,197,94',
      head: ['Amino acid', 'Codons', 'Number'],
      rows: [
        ['Met (start)', 'AUG', '1'],
        ['Trp', 'UGG', '1'],
        ['Phe', 'UUU, UUC', '2'],
        ['Tyr', 'UAU, UAC', '2'],
        ['His', 'CAU, CAC', '2'],
        ['Gln', 'CAA, CAG', '2'],
        ['Asn', 'AAU, AAC', '2'],
        ['Lys', 'AAA, AAG', '2'],
        ['Asp', 'GAU, GAC', '2'],
        ['Glu', 'GAA, GAG', '2'],
        ['Cys', 'UGU, UGC', '2'],
        ['Ile', 'AUU, AUC, AUA', '3'],
        ['Val · Pro · Thr · Ala · Gly', '4 each (xxU, xxC, xxA, xxG)', '4'],
        ['Leu · Ser · Arg', '6 each', '6'],
        ['Stop', 'UAA, UAG, UGA', '3']
      ],
      note: 'Count check: 11 amino acids ke 1–2 codons = 1+1+18 = 20, Ile 3 → 23, Val/Pro/Thr/Ala/Gly 5×4 = 20 → 43, Leu/Ser/Arg 3×6 = 18 → 61 sense codons + 3 stop = 64.' },
    { id: 't18', t: 'Transcription vs Translation', c: '244,63,94',
      head: ['Feature', 'Transcription', 'Translation'],
      rows: [
        ['Product', 'RNA', 'Polypeptide'],
        ['Machinery', 'RNA polymerase', 'Ribosome + tRNA + factors'],
        ['Based on', 'Complementarity (A–U)', 'Genetic code (codon–anticodon)'],
        ['Start signal', 'Promoter', 'AUG (initiator tRNA)'],
        ['Stop signal', 'Terminator (ρ in bacteria)', 'Stop codon + release factor'],
        ['Location (eukaryote)', 'Nucleus', 'Cytoplasm']
      ] },
    { id: 't19', t: 'lac operon — components', c: '16,185,129',
      head: ['Part', 'Product / role'],
      rows: [
        ['p (promoter)', 'RNA polymerase binding'],
        ['o (operator)', 'Repressor binding site'],
        ['i gene', 'Repressor (made constitutively; i = inhibitor)'],
        ['z gene', 'β-galactosidase: lactose → galactose + glucose'],
        ['y gene', 'Permease: increases permeability to β-galactosides'],
        ['a gene', 'Transacetylase'],
        ['Inducer', 'Lactose (allolactose); glucose/galactose cannot']
      ] },
    { id: 't20', t: 'lac operon — ON vs OFF', c: '245,158,11',
      head: ['Condition', 'Repressor', 'RNA polymerase', 'z, y, a', 'Operon'],
      rows: [
        ['No lactose', 'Active; binds operator', 'Blocked', 'Not transcribed', 'OFF'],
        ['Lactose present', 'Inactive (bound to inducer)', 'Access to promoter', 'Transcribed (polycistronic mRNA)', 'ON'],
        ['Lactose used up', 'Active again', 'Blocked', 'Stops', 'OFF (Ex. 10)']
      ] },
    { id: 't21', t: 'HGP — methodology: EST vs Sequence annotation', c: '59,130,246',
      head: ['Approach', 'What is sequenced', 'Later step'],
      rows: [
        ['ESTs (Expressed Sequence Tags)', 'Only genes expressed as RNA', 'Map/identify expressed genes'],
        ['Sequence annotation', 'Whole genome (coding + non-coding)', 'Assign functions to regions']
      ] },
    { id: 't22', t: 'HGP — salient numbers', c: '168,85,247',
      head: ['Fact', 'Value'],
      rows: [
        ['Human genome', '3164.7 million bp'],
        ['Average gene', '3000 bases'],
        ['Largest gene (dystrophin)', '2.4 million bases'],
        ['Total genes', '~30,000 (earlier 80,000–140,000)'],
        ['Same in all humans', '99.9%'],
        ['Unknown function', '> 50% of genes'],
        ['Protein-coding', '< 2% of genome'],
        ['Most genes / fewest', 'Chr 1: 2968 / Y: 231'],
        ['SNPs identified', '~1.4 million'],
        ['Duration', '1990 → 2003 (13 years)'],
        ['Chr 1 sequenced', 'May 2006 (last of 24)'],
        ['Cost estimate', '$3/bp × 3 × 10⁹ ≈ US$ 9 billion'],
        ['Storage in books', '≈ 3300 books (1000 letters × 1000 pages)']
      ] },
    { id: 't23', t: 'Satellite DNA — kya hota hai', c: '239,68,68',
      head: ['Term', 'Meaning'],
      rows: [
        ['Repetitive DNA', 'Small DNA stretch repeated many times'],
        ['Satellite DNA', 'Small peaks (vs major bulk peak) in density gradient; classified by A:T/G:C richness, length, repeat number'],
        ['Micro-satellite', 'Very short repeats (used in genome mapping)'],
        ['Mini-satellite', 'Longer repeats; VNTR belongs here'],
        ['VNTR', 'Variable Number of Tandem Repeats (0.1–20 kb); basis of Jeffreys’ fingerprinting']
      ] },
    { id: 't24', t: 'DNA fingerprinting — technique steps', c: '239,68,68',
      head: ['Step', 'What happens', 'Tool'],
      rows: [
        ['1. Isolation', 'DNA extracted (any tissue)', '—'],
        ['2. Digestion', 'Cut at specific sites', 'Restriction endonucleases'],
        ['3. Separation', 'Fragments by size', 'Gel electrophoresis'],
        ['4. Blotting', 'Transfer to membrane', 'Nitrocellulose / nylon'],
        ['5. Hybridisation', 'Probe finds VNTR bands', 'Labelled VNTR probe'],
        ['6. Detection', 'Bands visualised', 'Autoradiography']
      ] },
    { id: 't25', t: 'Euchromatin vs Heterochromatin', c: '245,158,11',
      head: ['Feature', 'Euchromatin', 'Heterochromatin'],
      rows: [
        ['Packing', 'Loose', 'Dense'],
        ['Staining', 'Light', 'Dark'],
        ['Transcription', 'Active', 'Inactive']
      ] },
    { id: 't26', t: 'Prokaryotic vs eukaryotic DNA packaging', c: '56,189,248',
      head: ['Feature', 'Prokaryote (E. coli)', 'Eukaryote'],
      rows: [
        ['Region', 'Nucleoid (no nucleus)', 'Nucleus (chromatin)'],
        ['Proteins', 'Positively charged proteins; large loops', 'Histones (Lys, Arg), octamer, NHC proteins'],
        ['Basic unit', 'Loops', 'Nucleosome (~200 bp)']
      ] }
  ];

  CH.traps = [
    { t: 'mRNA = template ka complement (coding strand jaisa)', trap: 'mRNA coding strand ka complement hota hai.', right: 'mRNA = **template ka complement** = **coding strand jaisa (T→U)**. Coding 5′-ATGC-3′ → mRNA 5′-AUGC-3′.', c: '34,197,94' },
    { t: '“Coding strand” kuch code nahi karta', trap: 'Coding strand RNA polymerase ka template hai.', right: '**Template strand (3′→5′)** read hota hai; **coding strand (5′→3′)** displace hota hai (“strangely” named — NCERT).', c: '34,197,94' },
    { t: 'Promoter ki location', trap: 'Promoter terminator ke baad (3′) hota hai / promoter template strand par reference.', right: 'Promoter = **5′ (upstream)** of structural gene; **terminator = 3′ (downstream)** — dono **coding strand ke reference se**. Promoter **RNA polymerase binding site**.', c: '56,189,248' },
    { t: 'Replication vs transcription scope', trap: 'Transcription me poora DNA / dono strands copy hote hain.', right: 'Replication = **poora DNA, dono strands**. Transcription = **ek segment, ek strand**.', c: '244,63,94' },
    { t: 'Chargaff rule', trap: 'A = G aur T = C.', right: '**A = T, G = C** (ratio = 1) — **double-stranded DNA** ke liye. Single-stranded (φX174) me ye rule nahi.', c: '245,158,11' },
    { t: 'H-bonds', trap: 'A–T me 3, G–C me 2 H-bonds.', right: '**A=T: 2** · **G≡C: 3**.', c: '236,72,153' },
    { t: 'Purine / pyrimidine', trap: 'Thymine purine hai / Guanine pyrimidine.', right: '**Purines: A, G**. **Pyrimidines: C, U, T**.', c: '56,189,248' },
    { t: 'Nucleoside vs nucleotide', trap: 'Adenosine = nucleotide.', right: 'Adenosine = **nucleoside** (base + sugar). **Nucleotide = nucleoside + phosphate** (5′C).', c: '139,92,246' },
    { t: 'Helix numbers', trap: 'Pitch 0.34 nm, 10 bp = 3.4 nm… confuse; ya left-handed.', right: '**Pitch = 3.4 nm**, **0.34 nm/bp**, **10 bp/turn**, **right-handed**.', c: '245,158,11' },
    { t: 'RNA vs DNA stability', trap: 'RNA zyada stable kyunki single-stranded / DNA reactive.', right: '**RNA labile** (2′-OH reactive, catalytic). **DNA stable** (no 2′-OH, thymine, ds, repair).', c: '244,63,94' },
    { t: 'Kaun sa better genetic material?', trap: 'RNA = better for storage.', right: '**DNA = storage**; **RNA = transmission/expression (messenger)**. Dono genetic material ho sakte hain.', c: '34,197,94' },
    { t: 'Hershey–Chase labels', trap: '³⁵S DNA label karta hai / ³²P protein.', right: '**³²P → DNA** (DNA me P); **³⁵S → protein** (protein me S). **³²P wale phage me bacteria radioactive**.', c: '6,182,212' },
    { t: 'Blender ka kaam', trap: 'Blender bacteria ko todta hai / DNA ko cut karta hai.', right: 'Blender = **viral coats ko bacteria se alag** karta hai; centrifuge = alag-alag separate.', c: '6,182,212' },
    { t: 'Griffith ne kya prove kiya', trap: 'Griffith ne prove kiya DNA genetic material hai.', right: 'Griffith = **transformation** (“transforming principle”); **biochemical nature define nahi**. **Avery et al.** ne DNA bataya; **Hershey–Chase** ne unequivocal proof.', c: '236,72,153' },
    { t: 'Avery enzymes', trap: 'DNase ne transformation continue rakha.', right: '**DNase → transformation inhibit** (DNA = principle). Protease aur RNase → **no effect**.', c: '139,92,246' },
    { t: 'Meselson–Stahl isotope', trap: '¹⁵N radioactive hai.', right: '¹⁵N **non-radioactive heavy isotope** — **density** se alag (CsCl gradient). Taylor ne **radioactive thymidine** use kiya.', c: '244,63,94' },
    { t: 'Meselson–Stahl results', trap: 'Gen I me heavy + light dono bands.', right: '**Gen I (20 min) = sirf hybrid.** **Gen II (40 min) = hybrid + light (1:1).** 80 min = hybrid:light = **1:7**.', c: '244,63,94' },
    { t: 'DNA polymerase direction', trap: 'DNA polymerase 3′→5′ synthesise karta hai / bina primer start.', right: 'Polymerase **5′→3′** (new strand). **Khud initiate nahi** karta; **origin of replication** par start.', c: '56,189,248' },
    { t: 'Leading / lagging', trap: 'Template 5′→3′ par continuous synthesis.', right: 'Template **3′→5′ → continuous**; template **5′→3′ → discontinuous (DNA ligase joins)**.', c: '56,189,248' },
    { t: 'Polyploidy ka cause', trap: 'Replication fail hone se polyploidy.', right: '**Replication ke baad cell division fail** → polyploidy (NCERT).', c: '245,158,11' },
    { t: 'Nucleosome counts', trap: 'Histone octamer = 6 / nucleosome 100 bp.', right: '**Octamer = 8 histone molecules**; **~200 bp DNA**; histones **lysine + arginine** rich (basic, +ve).', c: '245,158,11' },
    { t: 'Euchromatin vs heterochromatin', trap: 'Heterochromatin transcriptionally active.', right: '**Euchromatin = light, loose, active.** **Heterochromatin = dark, dense, inactive.**', c: '34,197,94' },
    { t: 'σ aur ρ', trap: 'RNA polymerase khud initiation + termination karta hai.', right: 'Polymerase **sirf elongation**. **σ = initiation factor**, **ρ = termination factor**.', c: '34,197,94' },
    { t: 'RNA polymerases ki division', trap: 'Pol I → mRNA, Pol II → rRNA.', right: '**Pol I → rRNA (28S,18S,5.8S)** · **Pol II → hnRNA/mRNA** · **Pol III → tRNA, 5S rRNA, snRNA**.', c: '244,63,94' },
    { t: 'Capping / tailing', trap: 'Cap 3′ par, tail 5′ par; tail DNA se code hoti.', right: '**Cap = 5′** (methyl guanosine triphosphate); **tail = 3′ poly-A (200–300), template-independent**.', c: '244,63,94' },
    { t: 'Exon / intron', trap: 'Introns mature RNA me aate hain.', right: '**Exons** mature RNA me aate hain; **introns remove** (splicing).', c: '139,92,246' },
    { t: 'Monocistronic / polycistronic', trap: 'Bacterial gene monocistronic.', right: '**Eukaryote = monocistronic (split)**; **bacteria = polycistronic** (jaise lac operon).', c: '139,92,246' },
    { t: 'Stop codons', trap: 'UGA = Trp / stop ke liye tRNA hota hai.', right: '**UAA, UAG, UGA = stop**, **koi tRNA nahi** (release factor). **UGG = Trp.**', c: '168,85,247' },
    { t: 'AUG', trap: 'AUG sirf initiator hai.', right: 'AUG = **Met + initiator codon** (dual function). Initiator tRNA hi AUG recognise karta.', c: '168,85,247' },
    { t: 'Code: degenerate ≠ ambiguous', trap: 'Degenerate matlab ek codon kai amino acids.', right: '**Degenerate = ek amino acid ke kai codons.** Ek codon = ek amino acid (unambiguous).', c: '168,85,247' },
    { t: 'Codon count', trap: '64 codons amino acids code karte hain.', right: '**61** amino acids, **3** stop (64 total).', c: '168,85,247' },
    { t: 'Universality', trap: 'Genetic code poori tarah universal.', right: '**Nearly universal** — exceptions **mitochondria** aur kuch **protozoans**.', c: '168,85,247' },
    { t: 'Frameshift', trap: '3-base deletion frameshift karta hai.', right: '**1–2 bases = frameshift.** **3 (ya multiples) = frame intact**, 1+ amino acid add/loss. Sickle cell = **point mutation**.', c: '245,158,11' },
    { t: 'tRNA structure', trap: 'tRNA actual me clover-leaf.', right: '**Clover-leaf = 2D secondary**; **actual = inverted L**. **Anticodon loop + amino acid acceptor end.**', c: '236,72,153' },
    { t: 'Ribosome catalyst', trap: 'Peptide bond ke liye sirf protein enzyme.', right: '**23S rRNA (bacteria) = ribozyme** — peptide bond catalyse. Ribosome = **rRNA + ~80 proteins**.', c: '6,182,212' },
    { t: 'UTR', trap: 'UTR translate hote hain / sirf 5′ par.', right: '**UTRs untranslated**: **5′ (start codon se pehle)** + **3′ (stop ke baad)**.', c: '6,182,212' },
    { t: 'Translation termination', trap: 'tRNA stop codon par bind karke terminate karta hai.', right: '**Release factor stop codon par bind** → polypeptide release.', c: '6,182,212' },
    { t: 'lac operon: i gene', trap: 'i = inducer.', right: '**i = inhibitor** (repressor gene). Repressor **hamesha** (constitutively) banta hai.', c: '16,185,129' },
    { t: 'lac operon inducer', trap: 'Glucose/galactose inducer.', right: 'Inducer = **lactose/allolactose**. **Glucose, galactose cannot induce.**', c: '16,185,129' },
    { t: 'lac enzymes', trap: 'z = permease, y = β-gal.', right: '**z = β-galactosidase**, **y = permease**, **a = transacetylase**.', c: '16,185,129' },
    { t: 'lac operon: kab off?', trap: 'Lactose hone par bhi operon band ho jaata.', right: 'Lactose **khatam** (β-gal se hydrolysed) → repressor active → **OFF**. Regulation = **negative regulation**.', c: '16,185,129' },
    { t: 'HGP numbers', trap: 'Genes = 80,000–1,40,000; chromosome 1 sabse kam genes.', right: '**~30,000** genes (pehle 80,000–1,40,000 estimate). **Chr 1 = 2968 (most)**, **Y = 231 (fewest)**. **<2% coding.**', c: '59,130,246' },
    { t: 'HGP time/place', trap: 'HGP 1980–1999 / sirf USA.', right: '**1990 launch, 2003 complete (13 years)**; **DoE + NIH (USA)** + **Wellcome Trust (UK)** + Japan, France, Germany, China.', c: '59,130,246' },
    { t: 'HGP methods', trap: 'EST = poora genome.', right: '**EST = only expressed (RNA) genes.** **Sequence Annotation = whole genome, baad me function.** Vectors **BAC/YAC**.', c: '59,130,246' },
    { t: 'DNA fingerprinting basis', trap: 'Coding sequences ka polymorphism.', right: '**Non-coding repetitive DNA (VNTR, satellite)** — high polymorphism. **Identical twins me same.**', c: '239,68,68' },
    { t: 'Polymorphism definition', trap: 'Koi bhi mutation = polymorphism.', right: 'Inheritable mutation **frequency > 0.01** (1%) of allele in population.', c: '239,68,68' },
    { t: 'Fingerprinting steps order', trap: 'Hybridisation → digestion → blotting.', right: '**Isolate → Digest → Electrophoresis → Blot → Hybridise (VNTR probe) → Autoradiography.**', c: '239,68,68' }
  ];

  CH.pyq = {
    setLabel: 'practice set',
    source: 'Note: is chapter ke liye year-wise NEET/AIPMT PYQs ka verified set mujhe online nahi mil paya (search results sirf summary/PDF links the, actual questions nahi), isliye galat year likhne se bachne ke liye ye 20 questions **NEET-style, NCERT-line based practice set** hain — year tag “NCERT-line” hai, asli PYQ nahi. Apne PYQ module (ya NEETprep/PW PDF) ke verified questions yahan `CH.pyq.list` me add karte jana. Coaching sites ke hisaab se Molecular Basis of Inheritance NEET ke high-weightage chapters me hai (NEETprep ne is chapter ke 28 PYQs, 1999–2023, list kiye hain) — official NTA data nahi.',
    marked: [],
    list: [
      { id: 'p1', y: 'NCERT-line', q: 'Hershey–Chase experiment me bacteria radioactive kab mile?', o: ['³⁵S-labelled protein wale phage se infection par', '³²P-labelled DNA wale phage se infection par', 'Dono phage se barabar', 'Kisi se nahi'], a: 1, why: '**³²P DNA label** karta hai; DNA andar gaya → bacteria (pellet) radioactive. ³⁵S supernatant me.', tag: 'Experiments' },
      { id: 'p2', y: 'NCERT-line', q: 'Griffith ke experiment me kaun si injection se mice mare aur unke body se live S bacteria mile, jabki injection me live S nahi tha?', o: ['Heat-killed S akela', 'Live R akela', 'Heat-killed S + live R', 'Heat-killed R akela'], a: 2, why: 'Heat-killed S ke transforming principle ne live R ko S bana diya → virulent → mice mare, live S recover hue.', tag: 'Experiments' },
      { id: 'p3', y: 'NCERT-line', q: 'Avery–MacLeod–McCarty experiment me kaun si enzyme ne transformation roka?', o: ['Protease', 'RNase', 'DNase', 'Lipase'], a: 2, why: '**DNase** DNA digest → transformation band.', tag: 'Experiments' },
      { id: 'p4', y: 'NCERT-line', q: 'Meselson–Stahl: ¹⁵N medium se ¹⁴N medium me shift ke 40 min baad DNA?', o: ['Sab heavy', 'Sab hybrid', '½ hybrid + ½ light', 'Sab light'], a: 2, why: 'Gen II (40 min): equal hybrid + light.', tag: 'Replication' },
      { id: 'p5', y: 'NCERT-line', q: 'E. coli 80 min tak ¹⁴N medium me ugaya (start: ¹⁵N DNA). Hybrid : light DNA?', o: ['1 : 1', '1 : 3', '1 : 7', '1 : 15'], a: 2, why: '4 generations → 16 molecules: 2 hybrid, 14 light → 1:7.', tag: 'Replication' },
      { id: 'p6', y: 'NCERT-line', q: 'Lagging strand synthesis kis template par discontinuous hoti hai?', o: ['3′→5′ template', '5′→3′ template', 'RNA template', 'Dono'], a: 1, why: 'Template **5′→3′** par discontinuous; **3′→5′** par continuous. Fragments **DNA ligase** se join.', tag: 'Replication' },
      { id: 'p7', y: 'NCERT-line', q: 'Transcription unit ke regions?', o: ['Promoter, structural gene, terminator', 'Operator, promoter, repressor', 'Exon, intron, cap', 'Origin, promoter, tail'], a: 0, why: 'Transcription unit = promoter + structural gene + terminator.', tag: 'Transcription' },
      { id: 'p8', y: 'NCERT-line', q: 'Coding strand 5′-ATGCATGC-3′. mRNA sequence?', o: ['5′-UACGUACG-3′', '5′-AUGCAUGC-3′', '5′-GCAUGCAU-3′', '3′-AUGCAUGC-5′'], a: 1, why: 'mRNA = coding strand (T→U): **5′-AUGCAUGC-3′**.', tag: 'Transcription' },
      { id: 'p9', y: 'NCERT-line', q: 'Eukaryotes me hnRNA kaun transcribe karta hai?', o: ['RNA Pol I', 'RNA Pol II', 'RNA Pol III', 'Primase'], a: 1, why: 'Pol II → hnRNA; Pol I → rRNA; Pol III → tRNA/5S/snRNA.', tag: 'Transcription' },
      { id: 'p10', y: 'NCERT-line', q: 'Poly-A tail kis end par aur kaise judti hai?', o: ['5′ end, template-dependent', '3′ end, template-independent', '3′ end, template-dependent', '5′ end, template-independent'], a: 1, why: '3′ end par 200–300 adenylate residues, **template-independent**.', tag: 'Processing' },
      { id: 'p11', y: 'NCERT-line', q: 'Statement I: Bacteria me transcription aur translation coupled ho sakte hain. Statement II: Bacterial mRNA ko processing ki zaroorat nahi hoti.', o: ['Dono sahi', 'Sirf I sahi', 'Sirf II sahi', 'Dono galat'], a: 0, why: 'Dono NCERT statements; II ka consequence I.', tag: 'Transcription' },
      { id: 'p12', y: 'NCERT-line', q: 'Genetic code ke baare me galat statement?', o: ['Codon triplet hai', 'Code degenerate hai', 'Ek codon kai amino acids code karta hai', 'AUG initiator hai'], a: 2, why: 'Ek codon = **ek amino acid** (unambiguous). Degenerate = ek amino acid ke kai codons.', tag: 'Genetic code' },
      { id: 'p13', y: 'NCERT-line', q: 'Total sense (amino-acid) codons?', o: ['64', '61', '60', '20'], a: 1, why: '64 − 3 stop = **61**.', tag: 'Genetic code' },
      { id: 'p14', y: 'NCERT-line', q: 'mRNA: AUG UUU UUC GGA — amino acid sequence?', o: ['Met-Phe-Phe-Gly', 'Met-Leu-Phe-Gly', 'Met-Phe-Leu-Gly', 'Met-Phe-Phe-Ala'], a: 0, why: 'AUG Met, UUU Phe, UUC Phe, GGA Gly.', tag: 'Genetic code' },
      { id: 'p15', y: 'NCERT-line', q: 'Ek mRNA me 1 base insertion ka effect?', o: ['Silent', 'Frameshift', 'Frame intact', 'Koi change nahi'], a: 1, why: '1 ya 2 base = frameshift; 3 = frame intact.', tag: 'Mutation' },
      { id: 'p16', y: 'NCERT-line', q: 'Sickle cell anaemia kis mutation se?', o: ['Frameshift deletion', 'Single base substitution: Glu → Val (β-globin)', 'Chromosomal deletion', 'Aneuploidy'], a: 1, why: 'β-globin gene me **point mutation**; glutamate → valine.', tag: 'Mutation' },
      { id: 'p17', y: 'NCERT-line', q: 'lac operon me permease kaun code karta hai?', o: ['i', 'z', 'y', 'a'], a: 2, why: 'y gene = permease; z = β-gal; a = transacetylase; i = repressor.', tag: 'lac operon' },
      { id: 'p18', y: 'NCERT-line', q: 'lac operon me inducer ki presence me repressor?', o: ['Operator se mazboot bind', 'Inactive; operator se hat jaata', 'Promoter se bind', 'Degrade nahi, par RNA pol se bind'], a: 1, why: 'Inducer repressor ko inactivate kar deta hai → transcription ON.', tag: 'lac operon' },
      { id: 'p19', y: 'NCERT-line', q: 'HGP ke baare me sahi?', o: ['1990–2003, 13 years', '1980–1993', '2000–2013', '1995–2008'], a: 0, why: 'Launched 1990; completed 2003; 13-year project.', tag: 'HGP' },
      { id: 'p20', y: 'NCERT-line', q: 'DNA fingerprinting ka basis?', o: ['Coding genes ka sequencing', 'Non-coding repetitive DNA ka polymorphism (VNTR)', 'mRNA expression', 'Histone modification'], a: 1, why: 'VNTR (mini-satellite) polymorphism; Southern blot + probe.', tag: 'Fingerprinting' }
    ],
    analysis: [
      { tag: 'Experiments (Griffith, Avery, H–C, M–S)', n: 5, c: '236,72,153', note: 'Sabse bar-bar poochhe jaane wale: labels (³²P/³⁵S), DNase, hybrid:light ratio.' },
      { tag: 'Replication / enzymes', n: 1, c: '244,63,94', note: 'Leading–lagging template polarity, 5′→3′, ligase.' },
      { tag: 'Transcription + processing', n: 5, c: '34,197,94', note: 'Template/coding, Pol I-II-III, cap/tail, coupled transcription.' },
      { tag: 'Genetic code + mutation', n: 5, c: '168,85,247', note: '61/3, degeneracy, AUG, frameshift, sickle cell.' },
      { tag: 'lac operon', n: 2, c: '16,185,129', note: 'y-permease, inducer-repressor.' },
      { tag: 'HGP + Fingerprinting', n: 2, c: '59,130,246', note: 'Dates, VNTR, steps.' }
    ],
    patterns: [
      'Zyadatar sawal **seedhe NCERT line** se: numbers (3.4 nm, 0.34 nm, 200 bp, 61 codons, 30,000 genes), experiment labels aur results.',
      '**Statement-based / assertion-reason** me common trap: template vs coding strand, degenerate vs ambiguous, DNA vs RNA stability.',
      '**Diagram-based**: transcription unit, lac operon, replication fork (5′/3′ labelling), tRNA, DNA fingerprint bands.',
      '**Calculation**: mRNA sequence from coding strand, protein from mRNA, M–S proportions, HGP cost, DNA length (2.2 m).',
      'Link-type sawal: Ch 4 (mutation, sickle cell), Biotech (PCR, vectors/ori, RFLP) — Link & Think tab dekho.'
    ],
    note: 'Ye pattern aur counts **is practice set** ke hain, official data nahi. Asli PYQ add karne par analysis update kar lena.'
  };

  CH.rapid = {
    numbers: [
      ['Pitch', '3.4 nm'], ['bp per turn', '≈ 10'], ['bp distance', '0.34 nm'], ['A–T H-bonds', '2'], ['G–C H-bonds', '3'],
      ['φX174', '5386 nucleotides'], ['Lambda', '48502 bp'], ['E. coli', '4.6 × 10⁶ bp'], ['Human haploid', '3.3 × 10⁹ bp'], ['Human diploid DNA', '≈ 2.2 m'],
      ['Nucleosome', '≈ 200 bp'], ['Histone octamer', '8 molecules'], ['E. coli division', '20 min'], ['E. coli replication', '~18 min (~2000 bp/s)'],
      ['Poly-A tail', '200–300 A'], ['Codons', '64 = 61 + 3 stop'], ['Stop codons', 'UAA, UAG, UGA'], ['Start codon', 'AUG (Met)'], ['Ribosome', '~80 proteins'],
      ['HGP', '1990 → 2003 (13 yrs)'], ['HGP cost est.', '$3/bp ≈ $9 billion'], ['Books', '≈ 3300'], ['Human genome', '3164.7 million bp'],
      ['Genes', '~30,000'], ['Avg gene', '3000 bases'], ['Dystrophin', '2.4 million bases'], ['Chr 1 / Y genes', '2968 / 231'], ['SNPs', '~1.4 million'],
      ['Same in humans', '99.9%'], ['Coding genome', '< 2%'], ['VNTR size', '0.1–20 kb'], ['Polymorphism', 'frequency > 0.01']
    ],
    formulas: [
      'DNA length = total bp × 0.34 nm  (6.6 × 10⁹ × 0.34 × 10⁻⁹ m ≈ 2.2 m)',
      'bp = DNA length ÷ 0.34 nm  (1.36 mm ÷ 0.34 nm = 4 × 10⁶ bp)',
      'Nucleosomes ≈ total bp ÷ 200  (6.6 × 10⁹ ÷ 200 ≈ 3.3 × 10⁷)',
      'Codons possible = 4³ = 64 (61 sense + 3 stop)',
      'After n generations: 2ⁿ DNA; hybrid = 2; light = 2ⁿ − 2',
      'Ex.2: C = 20% → G = 20% → A = T = (100 − 40) ÷ 2 = 30%',
      'HGP cost ≈ 3 × 10⁹ bp × $3 = $9 × 10⁹',
      'Differences between humans ≈ 0.1% of 3 × 10⁹ = 3 × 10⁶ bp',
      'mRNA = coding strand with T → U = complement of template',
      'Rate of replication = bp ÷ time ≈ 4.6 × 10⁶ ÷ 1080 s (NCERT: ≈ 2000 bp/s)'
    ],
    mnemonics: [
      '**PuAG, CUT**: Purines A, G · Pyrimidines C, U, T.',
      '**AT = 2, GC = 3** H-bonds (“GC = Greater Connection”).',
      '**3-4-10 → 3.4 nm / 0.34 nm / 10 bp**.',
      '**Hershey–Chase: P = DNA, S = protein** (³²P → DNA, ³⁵S → protein).',
      '**Avery: DNase stops it** — D for DNA.',
      '**Pol I-II-III = r-m-t** (rRNA, mRNA, tRNA).',
      '**Cap = 5′ end, Tail = 3′ end** — pehle cap (C) phir tail (T); 5 pehle, 3 baad me.',
      '**Stop codons**: U Are Annoying (UAA), U Are Gone (UAG), U Go Away (UGA).',
      '**Initiation → Elongation → Termination** (I-E-T) for both transcription and translation; σ initiates, ρ terminates.',
      '**lac: i-z-y-a** → repressor, β-gal, permease, transacetylase. “**I Zinda Yaad Aa**”.',
      '**Fingerprinting: I-D-E-B-H-A**.',
      '**Template = 3′→5′ = “t” read by enzyme; Coding = 5′→3′ = same as RNA**.'
    ],
    oneliners: [
      'DNA = long polymer of deoxyribonucleotides; length in bp is characteristic of organism.',
      'Nucleoside = base + sugar (1′C, N-glycosidic); nucleotide = + phosphate (5′C); chain via 3′–5′ phosphodiester.',
      'RNA: extra 2′-OH, uracil (thymine = 5-methyl uracil).',
      'Watson–Crick 1953 used Wilkins–Franklin X-ray; Chargaff A=T, G=C.',
      'Double helix: antiparallel, right-handed, pitch 3.4 nm, 10 bp/turn, A=T (2), G≡C (3).',
      'Central dogma: DNA → RNA → protein; reverse transcription in some viruses.',
      'Prokaryotic DNA in nucleoid (loops); eukaryotic: histones (K, R) octamer → nucleosome (~200 bp) → chromatin.',
      'Euchromatin = light, active; heterochromatin = dark, inactive.',
      'Griffith: S (smooth, virulent) vs R (rough); heat-killed S + live R kills mice → transformation.',
      'Avery et al.: DNA is transforming principle (DNase inhibits).',
      'Hershey–Chase 1952: ³²P/³⁵S; DNA enters bacteria.',
      'DNA better genetic material (stable); RNA better for transmission; RNA first (RNA world).',
      'Semiconservative replication proved by Meselson–Stahl (¹⁵N/¹⁴N, CsCl) and Taylor (Vicia faba).',
      'DNA-dependent DNA polymerase: 5′→3′, needs origin; replication fork; continuous (3′→5′ template) and discontinuous (5′→3′ template; ligase).',
      'Replication in S-phase; failure of cell division after it → polyploidy.',
      'Transcription unit = promoter + structural gene + terminator; template 3′→5′, coding 5′→3′.',
      'Bacteria: one RNA polymerase; σ initiates, ρ terminates; no mRNA processing; coupled with translation.',
      'Eukaryotes: Pol I rRNA, II hnRNA, III tRNA/5S/snRNA; splicing, capping, tailing.',
      'Exons appear in mature RNA; introns do not (RNA-world antiquity).',
      'Genetic code: triplet, 61 + 3, degenerate, contiguous, nearly universal, AUG start.',
      'Frameshift by 1–2 base insertion/deletion; 3 bases keep frame; sickle cell = Glu→Val point mutation.',
      'tRNA = adapter (anticodon loop + amino acid acceptor end); no tRNA for stop codons; clover-leaf → inverted L.',
      'Translation: charging (ATP) → initiation at AUG → elongation → termination (release factor); 23S rRNA ribozyme.',
      'UTRs are at 5′ and 3′ of mRNA and are untranslated.',
      'Gene regulation: 4 levels in eukaryotes; prokaryote main = transcription initiation.',
      'lac operon: i, z, y, a; lactose = inducer; repressor inactivated; negative regulation.',
      'HGP: 1990–2003, DoE + NIH, Wellcome Trust; BAC/YAC; Sanger; EST vs annotation; bioinformatics.',
      'Human genome 3164.7 Mbp, ~30,000 genes, 99.9% same, <2% coding; Chr1 2968, Y 231; SNPs 1.4 million.',
      'DNA fingerprinting: VNTR (Jeffreys), Southern blot, PCR; forensic, paternity, diversity; twins identical.'
    ]
  };

  function Q(id, q, o, a, why, tag) { return { id: id, q: q, o: o, a: a, why: why, tag: tag }; }
  CH.quiz = [
    Q('q1', 'DNA ka ek nucleotide kin 3 components se bana hai?', ['Base, amino acid, phosphate', 'Base, pentose sugar, phosphate', 'Base, hexose, sulphate', 'Sugar, lipid, phosphate'], 1, 'Nitrogenous base + pentose sugar + phosphate.', 'Structure'),
    Q('q2', 'Kaun sa purine hai?', ['Cytosine', 'Thymine', 'Guanine', 'Uracil'], 2, 'Purines = Adenine, Guanine.', 'Structure'),
    Q('q3', 'Nitrogenous base aur sugar ke beech kaun si linkage?', ['Phosphodiester', 'N-glycosidic (1′C)', 'Peptide', 'Phosphoester'], 1, 'Base 1′C ke OH se N-glycosidic linkage.', 'Structure'),
    Q('q4', 'Do nucleotides ke beech linkage?', ['3′–5′ phosphodiester', '2′–5′ glycosidic', '1′–5′ phosphoester', 'Peptide'], 0, '3′–5′ phosphodiester linkage.', 'Structure'),
    Q('q5', 'Polynucleotide chain ka 5′ end?', ['Free OH of 3′C', 'Free phosphate on 5′ sugar', 'Free base', 'Free amino group'], 1, '5′ end = free phosphate; 3′ end = free OH.', 'Structure'),
    Q('q6', 'RNA me DNA se ek extra functional group?', ['2′-OH on ribose', '3′-OH on ribose', 'Extra phosphate', 'Methyl on base'], 0, 'Har ribose me 2′-OH; thymine ki jagah uracil.', 'Structure'),
    Q('q7', 'Chargaff ke hisaab se double-stranded DNA me?', ['A = G, T = C', 'A = T, G = C', 'A + T = G + C', 'A = C, T = G'], 1, 'A:T aur G:C ratio constant = 1.', 'Structure'),
    Q('q8', 'A–T aur G–C me H-bonds?', ['3 aur 2', '2 aur 3', '2 aur 2', '3 aur 3'], 1, 'A=T: 2, G≡C: 3.', 'Structure'),
    Q('q9', 'DNA helix ka pitch aur bp distance?', ['0.34 nm; 3.4 nm', '3.4 nm; 0.34 nm', '34 nm; 3.4 nm', '3.4 nm; 3.4 nm'], 1, 'Pitch 3.4 nm; 10 bp/turn → 0.34 nm per bp.', 'Structure'),
    Q('q10', 'DNA double helix kaisa coil hota hai?', ['Left-handed', 'Right-handed', 'Straight', 'Alternating'], 1, 'Right-handed, anti-parallel.', 'Structure'),
    Q('q11', 'Purine–pyrimidine pairing se kya hota hai?', ['Distance badalta hai', 'Strands ke beech uniform distance', 'Strands parallel', 'H-bonds hat jaate'], 1, 'Hamesha purine opposite pyrimidine → ~constant distance.', 'Structure'),
    Q('q12', 'Double helix ko stable kaun banata hai?', ['Sirf H-bonds', 'Sirf phosphate', 'H-bonds + base stacking', 'Histones'], 2, 'H-bonds + base pair stacking.', 'Structure'),
    Q('q13', 'DNA “nuclein” kisne identify kiya?', ['Meischer', 'Chargaff', 'Griffith', 'Hershey'], 0, 'Friedrich Meischer, 1869.', 'History'),
    Q('q14', 'Central dogma kisne diya?', ['Watson', 'Crick', 'Nirenberg', 'Jacob'], 1, 'Francis Crick: DNA → RNA → Protein.', 'Central dogma'),
    Q('q15', 'RNA → DNA flow ko kya kehte hain?', ['Transcription', 'Translation', 'Reverse transcription', 'Replication'], 2, 'Reverse transcription (retroviruses).', 'Central dogma'),
    Q('q16', 'Human haploid DNA ki length (approx, 0.34 nm/bp)?', ['≈ 1.1 m', '≈ 2.2 m', '≈ 0.5 m', '≈ 10 m'], 0, 'Haploid 3.3 × 10⁹ bp → ≈ 1.1 m; diploid 6.6 × 10⁹ → ≈ 2.2 m (NCERT diploid).', 'Packaging'),
    Q('q17', 'Histones me kaun se amino acids zyada?', ['Aspartate, glutamate', 'Lysine, arginine', 'Cysteine, methionine', 'Glycine, alanine'], 1, 'Basic residues lysine, arginine → +ve charge.', 'Packaging'),
    Q('q18', 'Histone octamer me kitne histone molecules?', ['4', '6', '8', '10'], 2, '8 molecules.', 'Packaging'),
    Q('q19', 'Typical nucleosome me DNA?', ['~20 bp', '~200 bp', '~2000 bp', '~2 million bp'], 1, '~200 bp DNA.', 'Packaging'),
    Q('q20', 'Beads-on-string me “beads” kya hain?', ['Ribosomes', 'Nucleosomes', 'Plasmids', 'Chromosomes'], 1, 'Nucleosomes = chromatin ka repeating unit.', 'Packaging'),
    Q('q21', 'Transcriptionally active chromatin?', ['Heterochromatin', 'Euchromatin', 'Dono', 'Koi nahi'], 1, 'Euchromatin loose, light-stained, active.', 'Packaging'),
    Q('q22', 'Prokaryote me DNA ka region?', ['Nucleolus', 'Nucleoid', 'Nuclear envelope', 'Cytoskeleton'], 1, 'Nucleoid; large loops.', 'Packaging'),
    Q('q23', 'Griffith experiment me virulent strain?', ['R strain', 'S strain (smooth)', 'Dono', 'Koi nahi'], 1, 'S strain polysaccharide coat → virulent.', 'Experiments'),
    Q('q24', 'Heat-killed S + live R ka result?', ['Mice zinda', 'Mice mare; live S mila', 'Mice mare; R mila', 'Koi effect nahi'], 1, 'Transformation: R → S, mice died.', 'Experiments'),
    Q('q25', 'Avery et al. me DNase ka effect?', ['Transformation badha', 'Transformation inhibit', 'Koi effect nahi', 'Virulence badha'], 1, 'DNase DNA digest → transformation inhibited.', 'Experiments'),
    Q('q26', 'Hershey–Chase: DNA label?', ['³⁵S', '³²P', '¹⁵N', '¹⁴C'], 1, '³²P (DNA me phosphorus).', 'Experiments'),
    Q('q27', 'Hershey–Chase: protein label?', ['³²P', '³⁵S', '³H', '¹⁵N'], 1, '³⁵S (protein me sulfur).', 'Experiments'),
    Q('q28', 'Blender ka kaam?', ['Bacteria ko todna', 'Viral coats alag karna', 'DNA cut karna', 'Phage ko mar dena'], 1, 'Agitation se coats bacteria se alag.', 'Experiments'),
    Q('q29', 'Hershey–Chase me radioactive bacteria kis label wale phage se?', ['³⁵S', '³²P', 'Dono', 'Koi nahi'], 1, '³²P DNA andar gaya.', 'Experiments'),
    Q('q30', 'RNA genetic material kinme?', ['TMV, QB phage', 'E. coli, yeast', 'Lambda, φX174', 'Human, mouse'], 0, 'TMV aur QB bacteriophage.', 'Genetic material'),
    Q('q31', 'DNA ko stable banane wale factors?', ['2′-OH, uracil', 'No 2′-OH, thymine, double strand', 'Single strand', 'Catalytic'], 1, 'Deoxyribose (no 2′-OH), thymine, complementary strand.', 'Genetic material'),
    Q('q32', 'RNA viruses zyada tezi se evolve kyun?', ['Large genome', 'RNA unstable → faster mutation', 'DNA repair', 'Histones'], 1, 'RNA unstable → high mutation rate.', 'Genetic material'),
    Q('q33', 'Pehla genetic material?', ['DNA', 'Protein', 'RNA', 'Lipid'], 2, 'RNA world hypothesis.', 'RNA world'),
    Q('q34', 'Semiconservative replication proof kisne diya?', ['Hershey–Chase', 'Meselson–Stahl', 'Griffith', 'Avery'], 1, 'Meselson & Stahl, 1958, E. coli.', 'Replication'),
    Q('q35', 'Meselson–Stahl me ¹⁵N hai?', ['Radioactive', 'Heavy non-radioactive isotope', 'Light isotope', 'Phosphorus'], 1, 'Density se alag.', 'Replication'),
    Q('q36', '20 min baad (Gen I) DNA density?', ['Heavy', 'Hybrid', 'Light', 'Heavy + light'], 1, 'Sab hybrid (¹⁵N/¹⁴N).', 'Replication'),
    Q('q37', 'Vicia faba experiment kisne kiya, kis se?', ['Taylor; radioactive thymidine', 'Meselson; ¹⁵N', 'Griffith; mice', 'Hershey; ³⁵S'], 0, 'Taylor et al. (1958).', 'Replication'),
    Q('q38', 'DNA polymerase direction?', ['3′→5′', '5′→3′', 'Dono', 'Random'], 1, 'New strand 5′→3′.', 'Replication'),
    Q('q39', 'Lagging strand template aur fragments ko kaun join karta hai?', ['3′→5′; helicase', '5′→3′; DNA ligase', '5′→3′; polymerase', '3′→5′; ligase'], 1, 'Discontinuous on 5′→3′ template; ligase.', 'Replication'),
    Q('q40', 'Replication kahan se shuru?', ['Promoter', 'Origin of replication', 'Terminator', 'Operator'], 1, 'Origin of replication (ori).', 'Replication'),
    Q('q41', 'dNTPs ka dual role?', ['Substrate + energy', 'Enzyme + inhibitor', 'Primer + template', 'Structural + hormone'], 0, 'Substrate aur high-energy phosphates.', 'Replication'),
    Q('q42', 'Polyploidy ka NCERT cause?', ['Replication fail', 'Cell division fail after replication', 'Transcription error', 'Gene deletion'], 1, 'Replication ke baad cell division fail.', 'Replication'),
    Q('q43', 'Transcription unit?', ['Origin–gene–ligase', 'Promoter–structural gene–terminator', 'Operator–repressor–gene', 'Exon–intron–cap'], 1, 'Promoter + structural gene + terminator.', 'Transcription'),
    Q('q44', 'Template strand polarity?', ['5′→3′', '3′→5′', 'Dono', 'Koi nahi'], 1, '3′→5′ read by RNA polymerase.', 'Transcription'),
    Q('q45', 'Coding strand 5′-TACG-3′ ho to mRNA?', ['5′-UACG-3′', '5′-AUGC-3′', '3′-AUGC-5′', '5′-GCAU-3′'], 0, 'mRNA = coding strand with T → U.', 'Transcription'),
    Q('q46', 'Dono strands transcribe na hone ka reason?', ['Different proteins + double stranded RNA', 'Energy', 'Ribosomes', 'Histones'], 0, 'Different RNA/protein; dsRNA blocks translation.', 'Transcription'),
    Q('q47', 'Promoter location?', ['3′ downstream', '5′ upstream of structural gene', 'Inside gene', 'On template only'], 1, 'Upstream (5′) of structural gene.', 'Transcription'),
    Q('q48', 'σ factor?', ['Termination factor', 'Initiation factor', 'Elongation enzyme', 'Release factor'], 1, 'σ initiation; ρ termination.', 'Transcription'),
    Q('q49', 'Bacteria me RNA polymerases?', ['One', 'Two', 'Three', 'Five'], 0, 'Single DNA-dependent RNA polymerase.', 'Transcription'),
    Q('q50', 'Pol III ka product?', ['28S rRNA', 'hnRNA', 'tRNA, 5S rRNA, snRNA', 'Primer'], 2, 'Pol III: tRNA, 5S rRNA, snRNAs.', 'Transcription'),
    Q('q51', 'hnRNA kis se banta?', ['Pol I', 'Pol II', 'Pol III', 'Primase'], 1, 'Pol II.', 'Transcription'),
    Q('q52', 'Capping?', ['3′ methyl G', '5′ methyl guanosine triphosphate', '3′ poly A', '5′ poly A'], 1, '5′ cap = methyl guanosine triphosphate.', 'Processing'),
    Q('q53', 'Poly-A tail ki length?', ['20–30', '200–300', '2000–3000', '2–3'], 1, '200–300 adenylates, template-independent.', 'Processing'),
    Q('q54', 'Exons?', ['Removed during splicing', 'Appear in mature RNA', 'Regulatory', 'tRNA genes'], 1, 'Exons appear in mature RNA.', 'Processing'),
    Q('q55', 'Bacterial mRNA?', ['Capped', 'Spliced', 'Needs no processing', 'Poly-A tailed'], 2, 'No processing; coupled with translation.', 'Processing'),
    Q('q56', 'Cistron?', ['DNA segment coding polypeptide', 'Intron', 'Promoter', 'tRNA'], 0, 'Segment coding a polypeptide.', 'Gene'),
    Q('q57', 'Polycistronic mostly?', ['Eukaryotes', 'Bacteria', 'Viruses only', 'Plants'], 1, 'Bacteria (e.g., lac operon).', 'Gene'),
    Q('q58', 'Genetic code me amino acids ko code karne wale aur stop codons ki sankhya?', ['61 aur 3', '64 aur 0', '20 aur 4', '60 aur 4'], 0, '64 = 61 sense + 3 stop (UAA, UAG, UGA).', 'Genetic code'),
    Q('q59', 'Genetic code ke founder-triplet proposal?', ['Gamow', 'Khorana', 'Nirenberg', 'Ochoa'], 0, 'George Gamow, physicist.', 'Genetic code'),
    Q('q60', 'Cell-free protein synthesis se code decipher?', ['Nirenberg', 'Khorana', 'Sanger', 'Jacob'], 0, 'Marshall Nirenberg.', 'Genetic code'),
    Q('q61', 'Degenerate code?', ['One codon, many amino acids', 'One amino acid, many codons', 'No stop codon', 'Overlapping'], 1, 'Multiple codons per amino acid.', 'Genetic code'),
    Q('q62', 'UGG codes?', ['Met', 'Trp', 'Stop', 'Phe'], 1, 'UGG = Trp (UGA = stop).', 'Genetic code'),
    Q('q63', 'AUG?', ['Stop', 'Methionine and start', 'Only Trp', 'Only start'], 1, 'Dual function.', 'Genetic code'),
    Q('q64', 'AUG UUU UUC translates to?', ['Met-Phe-Phe', 'Met-Leu-Phe', 'Met-Phe-Leu', 'Phe-Phe-Phe'], 0, 'AUG Met, UUU Phe, UUC Phe.', 'Genetic code'),
    Q('q65', 'Code universal exceptions?', ['Mitochondria, some protozoans', 'Bacteria', 'Humans', 'Plants only'], 0, 'Mitochondrial codons; some protozoans.', 'Genetic code'),
    Q('q66', '1-base insertion?', ['Frameshift', 'Silent', 'Frame intact', 'Nonsense always'], 0, 'Reading frame shifts.', 'Mutation'),
    Q('q67', '3-base insertion?', ['Frameshift', 'Frame intact; extra amino acid', 'Stop', 'Deletion'], 1, 'Codon added, frame same.', 'Mutation'),
    Q('q68', 'Sickle cell mutation?', ['Frameshift in globin', 'Point mutation Glu→Val (β-globin)', 'Chromosome deletion', 'Aneuploidy'], 1, 'Single base-pair change.', 'Mutation'),
    Q('q69', 'tRNA parts?', ['Anticodon loop + acceptor end', 'Promoter + terminator', 'Cap + tail', 'Operator + repressor'], 0, 'Adapter.', 'tRNA'),
    Q('q70', 'Anticodon of codon AGU?', ['UCA', 'TCA', 'AGU', 'ACU'], 0, 'Complementary: 5′AGU3′ ↔ 3′UCA5′.', 'tRNA'),
    Q('q71', 'Stop codons ke liye tRNA?', ['Hota hai', 'Nahi hota', 'Sirf bacteria me', 'Initiator tRNA'], 1, 'No tRNA for stop codons.', 'tRNA'),
    Q('q72', 'tRNA ka actual 3D shape?', ['Clover-leaf', 'Inverted L', 'Helix', 'Sphere'], 1, 'Clover-leaf = 2D; actual inverted L.', 'tRNA'),
    Q('q73', 'tRNA charging me energy?', ['GTP', 'ATP', 'NADH', 'FAD'], 1, 'ATP-activated amino acid.', 'Translation'),
    Q('q74', 'Ribozyme in bacteria ribosome?', ['16S rRNA', '23S rRNA', '5S rRNA', 'mRNA'], 1, '23S rRNA catalyses peptide bond.', 'Translation'),
    Q('q75', 'Start codon kaun recognise karta?', ['Release factor', 'Initiator tRNA', 'σ factor', 'Ligase'], 1, 'Initiator tRNA at AUG.', 'Translation'),
    Q('q76', 'UTR?', ['Translated', 'Untranslated regions at 5′ and 3′', 'Introns', 'Promoter'], 1, 'Untranslated regions (efficient translation).', 'Translation'),
    Q('q77', 'Translation terminate kaun karta?', ['tRNA', 'Release factor', 'Ligase', 'σ'], 1, 'Release factor binds stop codon.', 'Translation'),
    Q('q78', 'Eukaryote gene regulation levels?', ['Only transcription', '4 levels', '2 levels', 'Only translation'], 1, 'Transcription, processing, transport, translation.', 'Regulation'),
    Q('q79', 'Operon?', ['Single gene unit', 'Group of genes with common promoter/regulation', 'Enzyme', 'Terminator'], 1, 'Polycistronic genes + regulatory.', 'Regulation'),
    Q('q80', 'lac operon regulatory gene?', ['z', 'y', 'i', 'a'], 2, 'i codes repressor.', 'lac operon'),
    Q('q81', 'z gene?', ['Permease', 'β-galactosidase', 'Repressor', 'Transacetylase'], 1, 'β-galactosidase.', 'lac operon'),
    Q('q82', 'Inducer?', ['Glucose', 'Galactose', 'Lactose / allolactose', 'Repressor'], 2, 'Lactose (allolactose).', 'lac operon'),
    Q('q83', 'Lactose absent → repressor?', ['Binds operator', 'Inactive', 'Binds inducer', 'Binds promoter only'], 0, 'Blocks RNA polymerase.', 'lac operon'),
    Q('q84', 'lac operon regulation kaisa?', ['Positive only', 'Negative regulation by repressor', 'None', 'Translational'], 1, 'NCERT: negative regulation.', 'lac operon'),
    Q('q85', 'Lactose khatam hone par?', ['Operon ON rahega', 'Repressor wapas operator se bind → OFF', 'Permease banega', 'i gene band'], 1, 'No inducer → repressor active.', 'lac operon'),
    Q('q86', 'Assertion (A): Hershey–Chase me ³²P se bacteria radioactive mile. Reason (R): DNA me phosphorus hota hai, protein me nahi.', ['A, R sahi; R sahi explanation', 'A, R sahi; R explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 0, 'DNA phosphorus-containing → label.', 'Experiments'),
    Q('q87', 'Assertion (A): Genetic code degenerate hai. Reason (R): Ek codon kai amino acids code karta hai.', ['A, R sahi; R explanation', 'A, R sahi; R explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 2, 'Degenerate = ek amino acid ke kai codons; codon unambiguous.', 'Genetic code'),
    Q('q88', 'Statement I: HGP 2003 me complete hua. Statement II: Chromosome 1 ki sequencing May 2006 me complete hui.', ['Dono sahi', 'Sirf I sahi', 'Sirf II sahi', 'Dono galat'], 0, 'NCERT facts.', 'HGP'),
    Q('q89', 'HGP me BAC?', ['Bacterial artificial chromosome', 'Bacterial acid compound', 'Basic assembly code', 'Binary assay chip'], 0, 'BAC & YAC vectors.', 'HGP'),
    Q('q90', 'Humans me DNA similarity?', ['90%', '99.9%', '50%', '75%'], 1, '99.9% same.', 'HGP'),
    Q('q91', 'Sabse bada human gene?', ['Insulin', 'Dystrophin', 'Globin', 'Histone'], 1, '2.4 million bases.', 'HGP'),
    Q('q92', 'VNTR?', ['Coding gene', 'Mini-satellite repeats; fingerprinting probe', 'tRNA', 'Operator'], 1, 'Variable number of tandem repeats.', 'Fingerprinting'),
    Q('q93', 'DNA fingerprinting developer?', ['Alec Jeffreys', 'Sanger', 'Khorana', 'Franklin'], 0, 'Alec Jeffreys.', 'Fingerprinting'),
    Q('q94', 'Identical twins?', ['Different fingerprints', 'Same fingerprint', 'Random', 'No bands'], 1, 'Monozygotic twins exception.', 'Fingerprinting'),
    Q('q95', 'Polymorphism threshold?', ['> 0.01', '> 0.5', '> 0.1', '> 0.001'], 0, 'Frequency greater than 0.01.', 'Fingerprinting'),
    Q('q96', 'Fingerprinting me restriction enzyme step?', ['Hybridisation', 'Digestion', 'Autoradiography', 'Blotting'], 1, 'Digestion by restriction endonucleases.', 'Fingerprinting')
  ];

  CH.ncertQs = [
    { q: '1. Nitrogenous bases aur nucleosides me group karo: Adenine, Cytidine, Thymine, Guanosine, Uracil, Cytosine.', a: '**Nitrogenous bases**: Adenine, Thymine, Uracil, Cytosine. **Nucleosides**: Cytidine, Guanosine.' },
    { q: '2. Double-stranded DNA me 20% cytosine ho to adenine kitna %?', a: 'C = 20% → **G = 20%** (G = C). G + C = 40%, so A + T = 60% → **A = 30%** (A = T).' },
    { q: '3. One strand 5′-ATGCATGCATGCATGCATGCATGCATGC-3′. Complementary strand 5′→3′?', a: 'Complement (3′→5′) = TACGTACG… ; 5′→3′ me likha: **5′-GCATGCATGCATGCATGCATGCATGCAT-3′** (reverse complement).' },
    { q: '4. Coding strand 5′-ATGCATGCATGCATGCATGCATGCATGC-3′. mRNA sequence?', a: 'mRNA coding strand jaisa (T → U): **5′-AUGCAUGCAUGCAUGCAUGCAUGCAUGC-3′**.' },
    { q: '5. Kaun si property ne Watson–Crick ko semiconservative replication suggest karwayi?', a: '**Specific base pairing / complementarity** — ek strand ka sequence doosre ko determine karta hai, isliye har parental strand template ban kar identical daughter DNA bana sakta hai (har DNA = 1 parental + 1 new strand).' },
    { q: '6. Template (DNA/RNA) aur product (DNA/RNA) ke hisaab se nucleic acid polymerases?', a: '(1) **DNA-dependent DNA polymerase** (DNA → DNA). (2) **DNA-dependent RNA polymerase** (DNA → RNA). (3) **RNA-dependent DNA polymerase** = reverse transcriptase (RNA → DNA). (4) **RNA-dependent RNA polymerase** (RNA → RNA) [Extra: RNA viruses].' },
    { q: '7. Hershey–Chase ne DNA aur protein ko kaise differentiate kiya?', a: 'Viruses ko **³²P** (DNA label; DNA me P) aur **³⁵S** (protein label; protein me S) medium me ugaya. Infection ke baad **blender** se coats alag, **centrifuge** se separate. **³²P** bacteria me mila (DNA enter), **³⁵S** supernatant me (protein nahi gaya).' },
    { q: '8. Differentiate: (a) Repetitive DNA vs Satellite DNA (b) mRNA vs tRNA (c) Template vs coding strand', a: '(a) **Repetitive DNA** = chhota DNA stretch kai baar repeat. **Satellite DNA** = repetitive DNA jo density-gradient me bulk DNA ke alag chhote peaks banata hai; micro/mini-satellite types. (b) **mRNA** codons ke saath protein template; **tRNA** adapter (anticodon + amino acid), clover-leaf/inverted L. (c) **Template**: 3′→5′, RNA polymerase isse padhta; **coding**: 5′→3′, sequence RNA jaisa (T/U), displaced.' },
    { q: '9. Translation me ribosome ke do essential roles?', a: '(1) **mRNA se bind** karke **platform** deta hai; do charged tRNAs ko paas laata hai (large subunit ke 2 sites). (2) **Peptide bond formation catalyse** (23S rRNA ribozyme in bacteria); **ribosome mRNA par move** karta hai.' },
    { q: '10. Lactose ke saath induced lac operon kuch der baad shut kyun?', a: 'Lactose β-galactosidase se **hydrolyse** ho jaata hai (glucose + galactose) → **inducer khatam** → repressor active hokar **operator se bind** → transcription band. (Lactose present = operon ON.)' },
    { q: '11. Function (1–2 lines): (a) Promoter (b) tRNA (c) Exons', a: '(a) **Promoter**: RNA polymerase ka binding site; transcription initiate; template/coding strand define. (b) **tRNA**: adapter — anticodon se codon padhta + specific amino acid laata. (c) **Exons**: coding/expressed sequences jo mature RNA me aate hain.' },
    { q: '12. HGP ko mega project kyun kehte hain?', a: 'Genome ~3 × 10⁹ bp; cost **$3/bp → ~US$ 9 billion**; data storage ~**3300 books** (1000 letters × 1000 pages); **13-year** project, kai countries; high-speed computing + **bioinformatics**.' },
    { q: '13. DNA fingerprinting kya hai? Applications?', a: 'Repetitive (VNTR) non-coding DNA ke **polymorphism** ke basis par do individuals ke DNA ki **quick comparison** (band pattern). **Applications**: forensic science, paternity testing, population/genetic diversity study.' },
    { q: '14. Briefly: (a) Transcription (b) Polymorphism (c) Translation (d) Bioinformatics', a: '(a) DNA ke ek strand se RNA banana (complementarity, A–U). (b) Genetic level variation; inheritable mutation population me frequency > 0.01. (c) mRNA ke codons ke hisaab se amino acids ka polymerisation → polypeptide (ribosome + tRNA). (d) Biological data (genome sequences) ke store/retrieve/analysis ke computer-based tools; HGP se grow hua.' }
  ];

  /* ---------- 🔗 LINK & THINK ---------- */
  CH.link = {
    intro: 'NEET me marks wahan katte hain jahan **ek chapter ka concept doosre chapter se judta hai**. Neeche har card me: 🔗 link, 🤔 socho (answer tap karke dekho) aur ⚠️ “students yahan miss karte hain”.',
    map: [
      ['Principles of Inheritance & Variation (Ch 4)', 'Mendel, alleles, mutation, sickle cell, sex-linked, chromosomal disorders', 'Gene = DNA segment; allele = same locus ke variants; mutation (point, frameshift) yahin molecular level par samjhi jaati hai.'],
      ['Cell Cycle & Cell Division (XI)', 'S-phase, G1/G2, metaphase chromosomes, cytokinesis', 'Replication S-phase me; chromatin → chromosome metaphase me; cytokinesis fail → polyploidy.'],
      ['Cell: The Unit of Life (XI)', 'Nucleus, nucleolus, ribosomes (70S/80S), organelle DNA', 'rRNA nucleolus me (Pol I); ribosome subunits; mitochondria ke apne codon exceptions.'],
      ['Biomolecules (XI)', 'Nucleotides, amino acids, enzymes, peptide bond, ribozyme', 'Peptide bond, Lys/Arg, Cys/Met (S), enzyme specificity, ribozyme (RNA enzyme).'],
      ['Evolution (XII)', 'Chemical evolution, mutation, speciation, molecular homology', 'RNA world, DNA from RNA, universal code = common ancestry, polymorphism → evolution.'],
      ['Biotechnology: Principles & Processes (Ch 9)', 'Vectors, ori, restriction enzymes, PCR, electrophoresis, cloning', 'ori = replication origin; PCR = DNA polymerase; RFLP/VNTR blot; BAC/YAC; lacZ (blue-white).'],
      ['Biotechnology & Its Applications', 'Transgenics, RNAi, gene therapy, insulin, diagnostics', 'RNAi = gene silencing (mRNA); cDNA from mRNA (reverse transcriptase); DNA probes.'],
      ['Human Health & Disease', 'Genetic disorders, cancer, HIV/AIDS', 'HIV = retrovirus (RNA → DNA); mutations → cancer; genetic disease = gene mutations.'],
      ['Reproduction chapters', 'Gametes, meiosis, fertilisation, twins', 'Germ-line mutations are inherited; identical twins = same fingerprint; paternity = Mendelian inheritance of VNTR.'],
      ['Biodiversity & Conservation', 'Genetic, species, ecosystem diversity', 'DNA fingerprinting measures population/genetic diversity.'],
      ['Chemical Coordination (XI) / Development', 'Hormone action, differentiation', 'Steroid hormones alter gene expression; differentiation = differential gene regulation.'],
      ['Physics + Chemistry', 'Isotopes, centrifugation, X-ray, electrophoresis, H-bonds', '¹⁵N/³²P/³⁵S isotopes; CsCl sedimentation; X-ray diffraction; DNA −ve charge → gel; H-bond counts.']
    ],
    cards: [
      { id: 'l1', t: 'Principles of Inheritance & Variation (Ch 4) — mutation, alleles, polymorphism', emoji: '🧬', c: '244,63,94', with: 'Genetics',
        links: [
          '**Mendel ke “factors” = genes = DNA segments.** Ye chapter batata hai gene **kya hai** aur **kaise express** hota hai (DNA → RNA → protein → trait).',
          '**Allele** (Ch 4) = ek locus ke variants → **DNA polymorphism** ki definition me yahi word (frequency > 0.01).',
          '**Sickle cell anaemia**: Ch 4 me autosomal recessive disorder; yahan **molecular cause = single base change (Glu → Val) in β-globin**. Dono chapter se poochha jaata hai.',
          '**Point vs frameshift vs chromosomal mutation**: Ch 4 ki chromosomal aberrations (deletion, aneuploidy, polyploidy) ke saath yahan point/frameshift. **Polyploidy** = replication ke baad cell division fail.',
          '**Dystrophin** (largest human gene, X-linked) ↔ **Duchenne muscular dystrophy** (X-linked recessive). **Y chromosome** = fewest genes (231) ↔ sex determination.',
          '**Paternity test**: bachche ko **ek allele (VNTR band) maa se, ek pita se** — Mendelian inheritance + DNA fingerprinting.',
          '**Germ-line mutation** inheritable; **somatic mutation** nahi — Ch 4 ke mutation + gametogenesis ka link.'
        ],
        miss: 'Students sickle cell ko “frameshift” ya “chromosomal” bata dete hain. Sahi: **point (substitution) mutation**, β-globin gene.',
        think: { q: 'Ek gene me 3 consecutive bases delete hue (codon boundary par) vs 1 base delete hua. Kis case me protein zyada damaged hoga aur kyun?', a: '**1-base deletion** me **reading frame shift** hota hai → deletion point ke baad **saare codons badal** jaate hain (often premature stop). **3-base deletion** me sirf **ek amino acid kam** hota hai, frame intact. Isliye 1-base deletion zyada damaging.' } },
      { id: 'l2', t: 'Cell Cycle & Cell Division — S-phase, metaphase, polyploidy', emoji: '🔄', c: '56,189,248', with: 'Cell cycle',
        links: [
          '**Replication S-phase** me hota hai: G1 (2C) → S (2C → 4C) → G2 (4C). DNA content double hota hai, par **chromosome number same**.',
          '**Chromatin → chromosome** metaphase par maximum condensed — yahi dekhne ke liye metaphase chosen hota hai (karyotype).',
          '**Semiconservative**: har **sister chromatid** me ek DNA molecule jisme ek old + ek new strand.',
          '**Polyploidy**: S-phase ke baad **cytokinesis/karyokinesis fail** → DNA 4C par stuck (Ch 4 chromosomal disorders).',
          'Replication **sirf ek baar per cell cycle** — meiosis me bhi ek replication, do divisions.'
        ],
        miss: 'Students “Meselson–Stahl ki generation” ko cell cycle se nahi jodte: **ek generation = ek S-phase = ek round of replication**.',
        think: { q: 'Ek cell ¹⁵N-DNA ke saath ¹⁴N medium me 2 cell cycles (generations) divide kare. Ek cell me kitne DNA molecules heavy, hybrid, light milenge (mean per 4 daughter cells ke total)?', a: '2 generations → **4 DNA molecules (per original molecule)**: **0 heavy, 2 hybrid, 2 light**. Gen I: sab hybrid. Gen II: ½ hybrid + ½ light.' } },
      { id: 'l3', t: 'Cell: The Unit of Life — ribosome, nucleolus, organelle DNA', emoji: '🔬', c: '34,197,94', with: 'Cell',
        links: [
          '**Nucleolus** = rRNA synthesis (Pol I) + ribosome subunit assembly. **5S rRNA** nucleolus ke bahar **Pol III** se.',
          '**Ribosome**: prokaryote **70S (50S + 30S)**, eukaryote **80S (60S + 40S)**; bacteria ka **23S rRNA = ribozyme** [S values Class XI]. NCERT chapter me “large + small subunit”.',
          '**Mitochondria/chloroplast** me apna **DNA + ribosomes + RNA polymerase** (NCERT: organelle polymerase) → **mitochondrial codon exceptions**.',
          '**Nucleoid vs nucleus**: prokaryote me **no nuclear envelope** → transcription–translation **coupled**; eukaryote me nucleus me transcription, cytoplasm me translation.',
          '**Histones** nucleus me; **chromatin/NHC proteins** ↔ chromosome structure.'
        ],
        miss: 'Log sochte hain “ribosome = protein-only”. NCERT: **structural RNAs + ~80 proteins**; **rRNA catalytic**.',
        think: { q: 'Bacteria me translation transcription khatam hone se pehle kyun shuru ho jaata hai, eukaryotes me nahi?', a: 'Bacteria me **nucleus nahi** (same compartment) aur **mRNA ko processing nahi** chahiye → ribosome nascent mRNA par jud sakta hai. Eukaryotes me transcription **nucleus**, processing (cap, splice, tail) ke baad mRNA **cytoplasm** jaata hai.' } },
      { id: 'l4', t: 'Biomolecules — nucleotides, enzymes, ribozyme, lactose', emoji: '⚗️', c: '245,158,11', with: 'Biomolecules',
        links: [
          '**Nucleic acid = nucleotides ka polymer** (Class XI Biomolecules). Chapter 5 uska function hai.',
          '**Peptide bond** (protein synthesis) ↔ amino acids; **Lys, Arg** = basic (histone); **Cys, Met** = sulfur (³⁵S label).',
          '**Enzymes**: Biomolecules me “sab enzymes proteins” — par **ribozyme (23S rRNA, splicing RNA)** exception. DNase/RNase/protease = **enzyme specificity** (Avery).',
          '**lac operon**: lactose = **disaccharide** (galactose + glucose, β-glycosidic) ↔ **β-galactosidase** hydrolysis. **Enzyme induction = substrate se regulation**.',
          '**High-energy phosphates**: dNTP/ATP ki terminal phosphate energy — bioenergetics.',
          '**Phosphodiester bond** DNA backbone; **H-bonds** base pairs; **hydrophobic stacking**.'
        ],
        miss: 'Hershey–Chase me S **protein** me kyun? — **cysteine aur methionine** me sulfur; DNA me **phosphate backbone** me P.',
        think: { q: '³⁵S protein ko hi kyun label karta hai? Kaun se amino acids me S hai?', a: '**Cysteine aur methionine** me sulfur hota hai; DNA (sugar–phosphate–base) me sulfur nahi → ³⁵S sirf protein label karta hai.' } },
      { id: 'l5', t: 'Evolution — RNA world, mutation, universal code', emoji: '🌍', c: '139,92,246', with: 'Evolution',
        links: [
          '**Chemical evolution / origin of life**: RNA world (pehla genetic material + catalyst) → DNA (stable) → protein enzymes.',
          '**Universal genetic code** = **common ancestry** ka molecular evidence (homology at molecular level).',
          '**Mitochondrial exceptions** ↔ **endosymbiont** (mitochondria prokaryote-origin).',
          '**Mutation → variation → natural selection**. **RNA viruses** (flu, HIV) **tezi se mutate** → antigenic variation, drug resistance.',
          '**Polymorphism** populations me allele frequency (**Hardy–Weinberg**) aur **speciation** (NCERT: polymorphisms evolution + speciation me important).',
          '**SNPs** → human migration/history trace.'
        ],
        miss: 'Miller–Urey (chemical evolution) **organic molecules** ka origin; RNA world **informational molecule** ka origin — dono alag hypotheses.',
        think: { q: 'Agar genetic code universal hai to mitochondria me exceptions kyun? Kaun si evolutionary theory support karti?', a: 'Mitochondria **ancient endosymbiotic bacteria** se bane jinke **apne genome + translation system** hain, jo host se thoda diverge hue → kuch codons ke meaning alag. Ye **endosymbiotic theory** ke saath fit hota hai.' } },
      { id: 'l6', t: 'Biotechnology: Principles & Processes — vectors, PCR, blotting, lacZ', emoji: '🧪', c: '16,185,129', with: 'Biotech',
        links: [
          '**Origin of replication (ori)**: vector me ori ke bina DNA piece propagate nahi hota (NCERT yahin batata hai).',
          '**PCR**: DNA polymerase + primers + thermal cycling — fingerprinting me **single cell** se bhi DNA amplify (NCERT ref to Ch 9). **Taq polymerase** heat-stable.',
          '**Restriction endonucleases + gel electrophoresis + blotting + hybridisation** = DNA fingerprinting ke steps (Ch 9 ki technology).',
          '**BAC, YAC** vectors = HGP me clone karne ke liye; **cloning host** E. coli/yeast.',
          '**lacZ** (β-galactosidase gene) **insertional inactivation** = **blue-white screening** — lac operon ke gene ka biotech use.',
          '**Eukaryotic gene bacteria me express** karne ke liye **cDNA** (spliced mRNA → reverse transcriptase): bacteria ke paas **splicing machinery nahi**.',
          'DNA **negatively charged** → electrophoresis me **anode (+)** ki taraf.'
        ],
        miss: 'HGP “sequencing” hai par **cloning (BAC/YAC) + Sanger + computing** — teen technologies. Students sirf “Sanger” yaad rakhte hain.',
        think: { q: 'Human gene ko E. coli me express karna ho to genomic DNA ke bajaye cDNA kyun use karte hain?', a: 'Human **genomic gene me introns** hote hain; **bacteria introns splice nahi** kar sakte (spliceosome nahi). **mRNA → cDNA** (reverse transcriptase) me introns pehle hi hata hote hain → sahi protein.' } },
      { id: 'l7', t: 'Biotechnology & Its Applications — RNAi, insulin, gene therapy', emoji: '💊', c: '236,72,153', with: 'Biotech apps',
        links: [
          '**RNA interference (RNAi)**: complementary dsRNA **mRNA ko silence** karta hai → **protein nahi bana** (translation-level regulation, Step 20). *Meloidogyne incognita* se bachaav (tobacco).',
          '**Insulin**: eukaryotic gene ka expression + chain processing (**A, B chains; C peptide removal**) — **post-translational processing**.',
          '**Gene therapy** (ADA deficiency): **defective gene replace** karne ka molecular logic.',
          '**Molecular diagnosis**: PCR + DNA probes; **DNA fingerprinting** forensics.',
          '**Bt toxin gene** — transgene expression ke liye promoter/regulatory sequences (promoter concept).'
        ],
        miss: 'RNAi regulation **post-transcriptional** hai — central dogma ke beech me mRNA ko kaat/block karta hai.',
        think: { q: 'RNAi central dogma ke kis step ko block karta hai?', a: '**mRNA → protein (translation)** ko, kyunki complementary dsRNA se mRNA silence ho jaata hai (mRNA translate nahi hota).' } },
      { id: 'l8', t: 'Human Health & Disease — retrovirus, cancer, genetic disease', emoji: '🩺', c: '239,68,68', with: 'Health',
        links: [
          '**HIV = retrovirus**: ssRNA → **reverse transcriptase** → **cDNA** → host DNA me integrate (proviral DNA) — NCERT ka “RNA → DNA” process.',
          '**Cancer**: **cell cycle regulation genes** (oncogenes / proto-oncogenes) me mutation; gene regulation breakdown.',
          '**Genetic disorders**: Mendelian (sickle cell, thalassemia, DMD) = **gene mutations**; **thalassemia = reduced synthesis of globin chain** (regulation/quantity), **sickle cell = quality** (Glu→Val).',
          '**Mutagens** (UV, X-ray, chemicals) → DNA damage → mutation (repair mechanisms: NCERT ref).',
          '**Streptococcus pneumoniae** (Griffith) = pneumonia bacterium — infectious disease chapters ka organism.'
        ],
        miss: 'Thalassemia vs sickle cell: **quantitative** (globin chains kam) vs **qualitative** (abnormal haemoglobin).',
        think: { q: 'HIV genome RNA hai par host DNA me kaise integrate hota hai?', a: '**Reverse transcriptase** viral RNA se **DNA copy (cDNA)** banata hai; wo **host genome me integrate** hokar provirus ban jaata hai — phir host machinery se viral RNA/proteins.' } },
      { id: 'l9', t: 'Reproduction — gametes, twins, paternity', emoji: '👶', c: '168,85,247', with: 'Reproduction',
        links: [
          '**Germ cells** ke mutations inheritable; **somatic** nahi. **Sexual reproduction** se polymorphism spread.',
          '**Identical (monozygotic) twins**: ek zygote → **same DNA fingerprint** (NCERT exception). **Dizygotic twins** alag.',
          '**Meiosis crossing over + independent assortment** → variation; polymorphism ka reservoir.',
          '**Paternity test**: **fertilisation** me ek allele (VNTR) maa se, ek pita se.'
        ],
        miss: 'Dizygotic twins ka DNA fingerprint **alag** hota hai (sibling jaisa); sirf monozygotic twins same.',
        think: { q: 'Crime scene sample se fingerprint match ho gaya, par suspect ke monozygotic twin ke saath bhi match aayega — kyun?', a: 'Monozygotic twins **ek hi zygote se** → **identical genome** → **same VNTR pattern**. Isliye sirf DNA fingerprint se unhe alag nahi kiya jaa sakta (NCERT exception).' } },
      { id: 'l10', t: 'Biodiversity & Conservation — genetic diversity', emoji: '🌿', c: '16,185,129', with: 'Ecology',
        links: [
          'Biodiversity ka **genetic level** (ek species me allele/gene diversity) — **DNA fingerprinting** population/genetic diversity measure karta hai.',
          '**Model organisms** (HGP: yeast, C. elegans, Drosophila, rice, Arabidopsis) — **conservation/agri** applications.',
          '**Genome sequencing** endangered species ki **genetic diversity** analyse karne me.'
        ],
        miss: 'Genetic diversity ek hi species ke **andar** ka variation hai (SNPs, VNTR) — species diversity nahi.',
        think: { q: 'Kisi endangered species ke population me VNTR pattern bahut similar mile to iska conservation ke liye kya matlab hai?', a: '**Kam genetic diversity** (inbreeding) → disease/environment change ke liye **vulnerable**; conservation me alag-alag populations ke beech gene flow badhana chahiye.' } },
      { id: 'l11', t: 'Chemical Coordination & Development — gene regulation in action', emoji: '🎛️', c: '59,130,246', with: 'Development',
        links: [
          '**Embryo ka development + differentiation** = kai gene sets ka **coordinated regulation** (NCERT 5.8). Har cell me same genome, **alag genes ON**.',
          '**Steroid hormones** cell me jaakar **receptor** se bind hokar **transcription** badalte hain [Extra link].',
          '**Plant growth: differentiation, dedifferentiation, redifferentiation** (Plant growth chapter) = gene regulation.',
          '**Operon concept** — prokaryotic “hormone-like” response to nutrient.'
        ],
        miss: 'Differentiation me **DNA badalta nahi**, sirf **kaunsi genes express** hoti hain.',
        think: { q: 'Neuron aur RBC ka DNA same hai to dono alag kyun dikhte hain?', a: 'Dono me **same genome** hota hai; **differential gene expression** (alag transcription factors, regulation) se alag proteins bante hain → alag structure/function. (RBC me mammals me nucleus bhi nahi.)' } },
      { id: 'l12', t: 'Physics + Chemistry — isotopes, centrifugation, X-ray, electrophoresis', emoji: '⚛️', c: '56,189,248', with: 'Physics/Chem',
        links: [
          '**Isotopes (Chemistry)**: ³²P, ³⁵S **radioactive**; ¹⁵N **stable heavy**. Mass number, neutrons.',
          '**Centrifugal force (Physics)**: zyada density → tezi se sediment; **CsCl density gradient** me DNA apni density par rukta hai.',
          '**X-ray diffraction** (Franklin, Wilkins) = **Bragg/wave optics** — helix ki periodicity (3.4 nm) pata chali.',
          '**Electrophoresis**: DNA **negatively charged** (phosphate) → electric field me **anode**; chhote fragments **zyada door**.',
          '**H-bond (Chemistry)**: A–T 2, G–C 3 → **G–C rich DNA zyada heat-stable** (melting temperature [Extra]).',
          '**Electron microscope** (beads-on-string) = resolution (Physics).'
        ],
        miss: 'Students “heavy N = radioactive” sochte hain. ¹⁵N **stable** hai; sirf **mass/density** alag.',
        think: { q: 'Gel electrophoresis me DNA kis electrode ki taraf jaata hai aur kyun?', a: '**Anode (+)** ki taraf, kyunki DNA ke **phosphate groups negatively charged** hain. Chhote fragments zyada door tak.' } }
    ],
    missed: [
      { t: 'mRNA ko complement samajhna', body: 'Coding strand = mRNA jaisa (T→U). **Template ka complement = mRNA**, coding strand ka complement nahi.' },
      { t: 'AUG vs ATG vs TAC', body: 'mRNA me **AUG**; coding strand me **ATG**; template me **TAC** (3′-TAC-5′).' },
      { t: 'φX174 “nucleotides” me', body: 'NCERT ne φX174 ki size **nucleotides** me di (single-stranded); lambda **bp** me. Chargaff rule ss me nahi.' },
      { t: 'Haploid vs diploid', body: '**3.3 × 10⁹ = haploid**, **6.6 × 10⁹ = diploid** (2.2 m calculation); HGP me **3 × 10⁹**, actual **3164.7 Mbp**.' },
      { t: 'Radioactive vs heavy isotope', body: 'H–C: **³²P/³⁵S radioactive**; M–S: **¹⁵N non-radioactive**; Taylor: **radioactive thymidine**.' },
      { t: 'Promoter defines strands', body: 'Promoter ki **presence/position** se template vs coding decide hota hai (switch with terminator → reverse).' },
      { t: 'Poly-A tail template-independent', body: 'DNA me poly-T nahi hota; tail enzymatically add hoti hai.' },
      { t: 'No tRNA for stop codons', body: 'Termination **release factor** karta hai.' },
      { t: 'i = inhibitor', body: 'lac operon ka **i** repressor gene, constitutive — inducer nahi.' },
      { t: 'Sanger ke do kaam', body: 'DNA sequencing method **aur** protein amino-acid sequencing (NCERT remark).' },
      { t: 'Reverse transcription ≠ RNA replication', body: 'RNA → **DNA**. RNA → RNA = RNA-dependent RNA polymerase.' },
      { t: 'Twins', body: 'Monozygotic = same fingerprint; **dizygotic = different**.' },
      { t: 'Genes 20–25k vs 30k', body: 'NCERT goal me 20,000–25,000; salient features me ~30,000 — option ke hisaab se context dekho.' },
      { t: 'Operon = bacteria', body: 'Eukaryotes me operon nahi (NCERT); monocistronic + split genes.' },
      { t: 'Euchromatin/heterochromatin = staining', body: 'Light = active (eu), dark = inactive (hetero).' }
    ]
  };

  /* ---------- 🎬 3D & ANIMATION widgets (self-contained, no libraries) ---------- */
  var VZ = {};
  VZ.h = function (tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; };
  VZ.btn = function (label, fn, c) {
    var b = VZ.h('button', '', label); b.type = 'button'; b.className = 'nc-btn'; if (c) b.style.setProperty('--c', c);
    b.onclick = fn; return b;
  };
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
  VZ.COMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
  VZ.BASECOL = { A: '#f59e0b', T: '#8b5cf6', G: '#22c55e', C: '#38bdf8', U: '#f472b6' };
  /* standard genetic code, order U C A G */
  VZ.AA3 = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'Stop' };
  VZ.CODE = (function () {
    var s = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', b = 'UCAG', m = {}, i, j, k;
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) for (k = 0; k < 4; k++) m[b[i] + b[j] + b[k]] = s[16 * i + 4 * j + k];
    return m;
  })();
  VZ.translate = function (rna, stopAtStop) {
    var out = [], i, c, a;
    for (i = 0; i + 2 < rna.length; i += 3) { c = rna.substr(i, 3); a = VZ.CODE[c]; if (!a) break; if (a === '*') { out.push('*'); if (stopAtStop) break; } else out.push(a); }
    return out;
  };
  VZ.aaName = function (a) { return VZ.AA3[a] || a; };

  /* ===== 1. 3-D DNA helix ===== */
  function mountHelix(host) {
    var N = 20, seq = 'ATGCATGCATGCATGCATGC';
    var C = VZ.canvas(host, 560, 400), ctx = C.ctx, W = C.w, H = C.h;
    var st = { yaw: 0.6, auto: true, labels: false, open: 0, drag: false, lx: 0 };
    var R = 1.45, DY = 0.33, OFF = 2.5;
    var row = VZ.row();
    var bAuto = VZ.btn('⏸ Auto-rotate', function () { st.auto = !st.auto; bAuto.textContent = st.auto ? '⏸ Auto-rotate' : '▶ Auto-rotate'; });
    var bLab = VZ.btn('🏷️ Labels + H-bonds', function () { st.labels = !st.labels; });
    var sl = VZ.h('input'); sl.type = 'range'; sl.min = 0; sl.max = 100; sl.value = 0; sl.style.cssText = 'flex:1;min-width:120px'; sl.oninput = function () { st.open = sl.value / 100; };
    row.appendChild(bAuto); row.appendChild(bLab); row.appendChild(VZ.h('span', 'font-size:11px;color:var(--muted)', 'Unwind (replication fork) →')); row.appendChild(sl);
    host.insertBefore(row, C.cv);
    C.cv.addEventListener('pointerdown', function (e) { st.drag = true; st.lx = e.clientX; try { C.cv.setPointerCapture(e.pointerId); } catch (_) {} });
    C.cv.addEventListener('pointerup', function () { st.drag = false; });
    C.cv.addEventListener('pointermove', function (e) { if (!st.drag) return; st.yaw += (e.clientX - st.lx) * 0.012; st.lx = e.clientX; });
    function P(x, y, z) {
      var cs = Math.cos(st.yaw), sn = Math.sin(st.yaw);
      var x1 = x * cs + z * sn, z1 = -x * sn + z * cs, f = 18, k = f / (f - z1), s = 50;
      return { x: W / 2 + x1 * s * k, y: H / 2 - y * s * k, z: z1, k: k };
    }
    VZ.loop(host, function () {
      if (st.auto && !st.drag) st.yaw += 0.012;
      ctx.clearRect(0, 0, W, H);
      var items = [], i, yc = (N - 1) * DY / 2, openRows = Math.round(st.open * (N - 1));
      for (i = 0; i < N; i++) {
        var th = i * 2 * Math.PI / 10, y = i * DY - yc, isOpen = i >= N - openRows;
        var r1 = R, r2 = R;
        var ox = isOpen ? 0.5 + 0.2 * (i - (N - openRows)) : 0;
        var a = P(r1 * Math.cos(th) + ox, y, -r1 * Math.sin(th));
        var b = P(r2 * Math.cos(th + OFF) - ox, y, -r2 * Math.sin(th + OFF));
        var b1 = seq[i], b2 = VZ.COMP[b1];
        items.push({ t: 'rung', a: a, b: b, b1: b1, b2: b2, open: isOpen, z: (a.z + b.z) / 2, i: i });
        items.push({ t: 'ph', p: a, col: '#38bdf8', z: a.z });
        items.push({ t: 'ph', p: b, col: '#f472b6', z: b.z });
        if (i > 0) {
          var pth = (i - 1) * 2 * Math.PI / 10, py = (i - 1) * DY - yc, pOpen = (i - 1) >= N - openRows;
          var pr = R, pox = pOpen ? 0.5 + 0.2 * ((i - 1) - (N - openRows)) : 0;
          var a0 = P(pr * Math.cos(pth) + pox, py, -pr * Math.sin(pth));
          var b0 = P(pr * Math.cos(pth + OFF) - pox, py, -pr * Math.sin(pth + OFF));
          items.push({ t: 'bb', a: a0, b: a, col: '#38bdf8', z: (a0.z + a.z) / 2 });
          items.push({ t: 'bb', a: b0, b: b, col: '#f472b6', z: (b0.z + b.z) / 2 });
        }
      }
      items.sort(function (u, v) { return u.z - v.z; });
      items.forEach(function (it) {
        var dep = 0.55 + 0.45 * Math.max(0, Math.min(1, (it.z + 2) / 4));
        ctx.globalAlpha = dep;
        if (it.t === 'bb') { ctx.strokeStyle = it.col; ctx.lineWidth = 3.2 * ((it.a.k + it.b.k) / 2); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(it.a.x, it.a.y); ctx.lineTo(it.b.x, it.b.y); ctx.stroke(); }
        else if (it.t === 'ph') { ctx.fillStyle = it.col; ctx.beginPath(); ctx.arc(it.p.x, it.p.y, 4.6 * it.p.k, 0, 6.3); ctx.fill(); }
        else {
          var mx = (it.a.x + it.b.x) / 2, my = (it.a.y + it.b.y) / 2, g = it.open ? 0.28 : 0.5;
          var ax = it.a.x + (mx - it.a.x) * (it.open ? 0.5 : 1), ay = it.a.y + (my - it.a.y) * (it.open ? 0.5 : 1);
          var bx = it.b.x + (mx - it.b.x) * (it.open ? 0.5 : 1), by = it.b.y + (my - it.b.y) * (it.open ? 0.5 : 1);
          ctx.lineWidth = 4 * it.a.k; ctx.lineCap = 'butt';
          ctx.strokeStyle = VZ.BASECOL[it.b1]; ctx.beginPath(); ctx.moveTo(it.a.x, it.a.y); ctx.lineTo(it.open ? ax : (it.a.x + mx) / 2, it.open ? ay : (it.a.y + my) / 2); ctx.stroke();
          ctx.strokeStyle = VZ.BASECOL[it.b2]; ctx.beginPath(); ctx.moveTo(it.b.x, it.b.y); ctx.lineTo(it.open ? bx : (it.b.x + mx) / 2, it.open ? by : (it.b.y + my) / 2); ctx.stroke();
          if (!it.open) {
            ctx.strokeStyle = VZ.BASECOL[it.b1]; ctx.beginPath(); ctx.moveTo((it.a.x + mx) / 2, (it.a.y + my) / 2); ctx.lineTo(mx, my); ctx.stroke();
            ctx.strokeStyle = VZ.BASECOL[it.b2]; ctx.beginPath(); ctx.moveTo((it.b.x + mx) / 2, (it.b.y + my) / 2); ctx.lineTo(mx, my); ctx.stroke();
          }
          if (st.labels && it.z > -0.2) {
            ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.font = '700 ' + (11 * it.a.k) + 'px monospace'; ctx.textAlign = 'center';
            ctx.fillText(it.b1, it.a.x + (mx - it.a.x) * 0.35, it.a.y + (my - it.a.y) * 0.35 - 4);
            ctx.fillText(it.b2, it.b.x + (mx - it.b.x) * 0.35, it.b.y + (my - it.b.y) * 0.35 - 4);
            if (!it.open) { var hb = (it.b1 === 'A' || it.b1 === 'T') ? 2 : 3; ctx.fillStyle = '#fde68a'; ctx.fillText(new Array(hb + 1).join('·'), mx, my + 3 * it.a.k); }
          }
        }
        ctx.globalAlpha = 1;
      });
      ctx.fillStyle = '#e5e7eb'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Strand 1 (blue): 5′ ↓ 3′', 10, 18); ctx.fillStyle = '#f9a8d4'; ctx.fillText('Strand 2 (pink): 3′ ↑ 5′ (anti-parallel)', 10, 34);
      ctx.fillStyle = '#9ca3af'; ctx.fillText('Drag to rotate · right-handed · 10 bp/turn · pitch 3.4 nm · 0.34 nm/bp', 10, H - 10);
      ctx.fillStyle = '#e5e7eb'; ctx.font = '600 11px monospace';
      ctx.fillText('A orange · T violet · G green · C blue', 10, H - 28);
    });
    VZ.note(host, '👆 Drag karke 3D me ghumao. **Labels** on karo: A=T par **2 H-bonds**, G≡C par **3**. **Unwind** slider se upar ka hissa khulta hai — replication fork ka preview (strands alag, base pairs tut-te hain).'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'));
  }

  /* ===== 11. Genetic-code explorer ===== */
  function mountCode(host) {
    var order = 'UCAG', sel = null, filt = 'none';
    var info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin:8px 0;min-height:42px');
    var wrap = VZ.h('div', 'overflow-x:auto');
    var row = VZ.row();
    [['none', 'Sab'], ['start', 'Start AUG'], ['stop', 'Stop codons'], ['one', 'Sirf 1 codon (Met, Trp)'], ['six', '6-codon amino acids']].forEach(function (f) {
      row.appendChild(VZ.btn(f[1], function () { filt = f[0]; sel = null; draw(); }));
    });
    host.appendChild(row); host.appendChild(wrap); host.appendChild(info);
    function counts() { var c = {}; Object.keys(VZ.CODE).forEach(function (k) { c[VZ.CODE[k]] = (c[VZ.CODE[k]] || 0) + 1; }); return c; }
    var CNT = counts();
    function on(a) {
      if (sel) return a === sel;
      if (filt === 'start') return a === 'M';
      if (filt === 'stop') return a === '*';
      if (filt === 'one') return CNT[a] === 1 && a !== '*';
      if (filt === 'six') return CNT[a] === 6;
      return true;
    }
    function draw() {
      var h = '<table style="border-collapse:collapse;font:12px monospace;min-width:420px;width:100%"><tr><th style="padding:4px"></th>';
      order.split('').forEach(function (b) { h += '<th style="padding:4px;color:#a78bfa">2nd: ' + b + '</th>'; });
      h += '<th></th></tr>';
      order.split('').forEach(function (b1) {
        order.split('').forEach(function (b3, r) {
          h += '<tr>' + (r === 0 ? '<th rowspan="4" style="padding:4px;color:#34d399;border-top:2px solid rgba(255,255,255,.2)">1st: ' + b1 + '</th>' : '');
          order.split('').forEach(function (b2) {
            var cd = b1 + b2 + b3, a = VZ.CODE[cd], lit = on(a);
            var col = a === '*' ? '#fb7185' : (a === 'M' ? '#34d399' : '#e5e7eb');
            h += '<td data-aa="' + a + '" style="cursor:pointer;padding:3px 6px;border-top:' + (r === 0 ? '2px solid rgba(255,255,255,.2)' : '1px solid rgba(255,255,255,.06)') + ';opacity:' + (lit ? 1 : 0.18) + ';color:' + col + ';background:' + (lit && (sel || filt !== 'none') ? 'rgba(168,85,247,.22)' : 'transparent') + '">' + cd + ' <b>' + VZ.aaName(a) + '</b></td>';
          });
          h += '<td style="padding:3px 6px;color:#9ca3af">3rd: ' + b3 + '</td></tr>';
        });
      });
      h += '</table>';
      wrap.innerHTML = h;
      [].forEach.call(wrap.querySelectorAll('td[data-aa]'), function (td) { td.onclick = function () { sel = td.getAttribute('data-aa'); draw(); }; });
      var msg;
      if (sel) {
        var cl = Object.keys(VZ.CODE).filter(function (k) { return VZ.CODE[k] === sel; });
        msg = '<b>' + VZ.aaName(sel) + '</b> ke codons: <code>' + cl.join(', ') + '</code> — total <b>' + cl.length + '</b>. ' + (cl.length > 1 ? 'Isko **degeneracy** kehte hain (ek amino acid, kai codons).' : 'Sirf ek codon — non-degenerate.').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      } else if (filt === 'start') msg = '**AUG** = Methionine + initiator codon (dual function).'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      else if (filt === 'stop') msg = '**UAA, UAG, UGA** = 3 stop codons — koi tRNA nahi, release factor bind hota hai.'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      else if (filt === 'one') msg = 'Sirf **Met (AUG)** aur **Trp (UGG)** ke ek-ek codon.'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      else if (filt === 'six') msg = '**Leu, Ser, Arg** — 6 codons each.'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      else msg = 'Kisi codon par tap karo — uske amino acid ke **saare synonymous codons** highlight honge. 64 = 61 sense + 3 stop.'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      info.innerHTML = msg;
    }
    draw();
  }

  /* ===== 2. Replication fork ===== */
  function mountRepl(host) {
    var C = VZ.canvas(host, 640, 480), ctx = C.ctx, W = C.w, H = C.h;
    var st = { p: 0.15, play: false, lig: false };
    var row = VZ.row();
    var bPlay = VZ.btn('▶ Play', function () { if (st.p >= 1) st.p = 0; st.play = !st.play; bPlay.textContent = st.play ? '⏸ Pause' : '▶ Play'; });
    var cb = VZ.h('label', 'font-size:12px;display:flex;gap:5px;align-items:center'); var chk = VZ.h('input'); chk.type = 'checkbox'; chk.onchange = function () { st.lig = chk.checked; }; cb.appendChild(chk); cb.appendChild(document.createTextNode('DNA ligase ON'));
    var sl = VZ.h('input'); sl.type = 'range'; sl.min = 0; sl.max = 100; sl.value = 15; sl.style.cssText = 'flex:1;min-width:120px'; sl.oninput = function () { st.p = sl.value / 100; st.play = false; bPlay.textContent = '▶ Play'; };
    row.appendChild(bPlay); row.appendChild(cb); row.appendChild(VZ.h('span', 'font-size:11px;color:var(--muted)', 'Fork progress →')); row.appendChild(sl);
    host.insertBefore(row, C.cv);
    var cx = 320, yTop = 40, yb = 385, ex = 205;
    function armX(side, y, yj) { return cx + side * (12 + (y - yj) * (ex - 12) / (yb - yj)); }
    function line(x1, y1, x2, y2, col, w, arrow) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      if (arrow) { var a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 9 * Math.cos(a - 0.45), y2 - 9 * Math.sin(a - 0.45)); ctx.lineTo(x2 - 9 * Math.cos(a + 0.45), y2 - 9 * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); }
    }
    function txt(s, x, y, col, al, f) { ctx.fillStyle = col || '#e5e7eb'; ctx.textAlign = al || 'left'; ctx.font = f || '700 12px sans-serif'; ctx.fillText(s, x, y); }
    VZ.loop(host, function () {
      if (st.play) { st.p += 0.0025; if (st.p >= 1) { st.p = 1; st.play = false; bPlay.textContent = '▶ Play'; } sl.value = Math.round(st.p * 100); }
      ctx.clearRect(0, 0, W, H);
      var yj = 310 - st.p * 235, k;
      /* parental duplex */
      line(cx - 12, yTop, cx - 12, yj, '#38bdf8', 3); line(cx + 12, yTop, cx + 12, yj, '#38bdf8', 3);
      for (k = yTop; k < yj; k += 12) { ctx.strokeStyle = 'rgba(148,163,184,.45)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - 12, k); ctx.lineTo(cx + 12, k); ctx.stroke(); }
      /* template arms */
      line(cx - 12, yj, cx - ex, yb, '#38bdf8', 3); line(cx + 12, yj, cx + ex, yb, '#38bdf8', 3);
      /* leading strand (left): continuous, 5' at bottom, 3' growing at fork */
      var t0 = 0.07, nx = -1;
      function off(side, y) { return side * 16; }
      var yS = yj + (yb - yj) * t0;
      line(armX(-1, yb - 2, yj) + 16, yb - 2, armX(-1, yS, yj) + 16, yS, '#f43f5e', 3.5, true);
      /* lagging strand (right): fragments */
      var FL = 52, gap = 12, per = FL + gap, kk, topY, grow, complete = [];
      for (kk = 0; kk < 12; kk++) {
        topY = yb - 8 - (kk + 1) * per + gap;
        if (topY < yj + 6) { complete.push(false); continue; }
        grow = Math.min(FL, (topY - yj) * 1.1);
        var yEnd = topY + grow, done = grow >= FL - 0.5;
        complete.push(done);
        var col = (st.lig && done) ? '#f43f5e' : '#fb923c';
        line(armX(1, topY, yj) - 16, topY, armX(1, yEnd, yj) - 16, yEnd, col, 3.5, true);
        if (kk === 0) txt('5′', armX(1, topY, yj) - 34, topY + 4, '#fb923c', 'right');
      }
      if (st.lig) {
        for (kk = 0; kk < 11; kk++) {
          if (complete[kk] && complete[kk + 1]) {
            var y1 = yb - 8 - (kk + 1) * per + gap, y2 = yb - 8 - (kk + 2) * per + gap + FL;
            line(armX(1, y2, yj) - 16, y2, armX(1, y1, yj) - 16, y1, '#22c55e', 3.5);
          }
        }
      }
      /* labels */
      txt('5′', cx - 30, yTop + 4, '#cbd5e1', 'right'); txt('3′', cx + 30, yTop + 4, '#cbd5e1', 'left');
      txt('3′', cx - ex - 6, yb + 6, '#cbd5e1', 'right'); txt('5′', cx + ex + 6, yb + 6, '#cbd5e1', 'left');
      txt('5′', armX(-1, yb, yj) + 30, yb + 4, '#f43f5e', 'left'); txt('3′', armX(-1, yS, yj) + 24, yS - 6, '#f43f5e', 'left', '700 12px sans-serif');
      txt('Parental DNA', cx + 24, yTop + 22, '#93c5fd', 'left', '600 11px sans-serif');
      /* enzymes */
      ctx.fillStyle = '#a78bfa'; ctx.beginPath(); ctx.arc(cx, yj - 6, 13, 0, 6.3); ctx.fill(); txt('Hel', cx, yj - 2, '#fff', 'center', '700 10px sans-serif');
      ctx.fillStyle = 'rgba(167,139,250,.9)'; ctx.fillRect(cx - 60, yj - 30, 118, 0);
      txt('Helicase [Extra]', cx - 22, yj - 8, '#c4b5fd', 'right', '600 11px sans-serif'); txt('replication fork', cx + 22, yj - 8, '#c4b5fd', 'left', '600 11px sans-serif');
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(armX(-1, yS, yj) + 54, yS + 22, 24, 11, 0, 0, 6.3); ctx.fill(); txt('DNA pol', armX(-1, yS, yj) + 54, yS + 26, '#111', 'center', '700 10px sans-serif');
      /* legend */
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(14, 14, 14, 4); txt('Template (parental)', 34, 20, '#e5e7eb', 'left', '600 11px sans-serif');
      ctx.fillStyle = '#f43f5e'; ctx.fillRect(14, 30, 14, 4); txt('New strand (5′→3′)', 34, 36, '#e5e7eb', 'left', '600 11px sans-serif');
      ctx.fillStyle = '#fb923c'; ctx.fillRect(14, 46, 14, 4); txt('Fragments (lagging)', 34, 52, '#e5e7eb', 'left', '600 11px sans-serif');
      txt('Continuous (leading) — template 3′→5′', 14, H - 34, '#f43f5e', 'left', '700 12px sans-serif');
      txt('Discontinuous (lagging) — template 5′→3′; DNA ligase joins', 14, H - 14, '#fb923c', 'left', '700 12px sans-serif');
    });
    VZ.note(host, 'Play dabao: fork upar (parental DNA ki taraf) badhta hai. **Left arm**: new strand **continuous** (template 3′→5′). **Right arm**: **fragments** (template 5′→3′) — **DNA ligase ON** karke gaps join hote dekho. Polymerase hamesha **5′→3′** banata hai.'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'));
  }

  /* ===== 3. Transcription ===== */
  function mountTrans(host) {
    var inp = VZ.h('input', 'flex:1;min-width:160px;padding:7px 10px;border-radius:10px;border:1px solid var(--line);background:var(--panel2,#181822);color:inherit;font:13px monospace;letter-spacing:1px');
    inp.value = 'TACGGATTCGCAATG'.length ? 'ATGCAGTTCGGATAC' : '';
    var row = VZ.row(); row.appendChild(VZ.h('span', 'font-size:12px', 'Coding strand 5′→3′:')); row.appendChild(inp);
    var st = { seq: '', i: 0, play: false, timer: null };
    var bStep = VZ.btn('⏭ Step', function () { step(); }), bPlay = VZ.btn('▶ Play', function () { st.play = !st.play; bPlay.textContent = st.play ? '⏸ Pause' : '▶ Play'; if (st.play) run(); }), bReset = VZ.btn('↺ Reset', function () { load(); });
    row.appendChild(bStep); row.appendChild(bPlay); row.appendChild(bReset);
    var box = VZ.h('div', 'overflow-x:auto;padding:10px;border-radius:12px;background:#0b1020;border:1px solid rgba(var(--c),.4)');
    var out = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:8px');
    host.appendChild(row); host.appendChild(box); host.appendChild(out);
    function cell(ch, bg, colr, hl) { return '<span style="display:inline-block;width:24px;height:26px;line-height:26px;text-align:center;margin:1px;border-radius:6px;font:700 13px monospace;background:' + bg + ';color:' + colr + ';' + (hl ? 'box-shadow:0 0 0 2px #fde047;' : '') + '">' + ch + '</span>'; }
    function blank() { return '<span style="display:inline-block;width:24px;height:26px;margin:1px"></span>'; }
    function load() {
      var s = inp.value.toUpperCase().replace(/[^ATGC]/g, '').slice(0, 30);
      if (s.length < 4) { out.innerHTML = '⚠️ Kam se kam 4 bases (A, T, G, C) likho.'; return; }
      st.seq = s; st.i = 0; st.play = false; bPlay.textContent = '▶ Play'; draw();
    }
    function draw() {
      var s = st.seq, n = s.length, i, h1 = '', h2 = '', h3 = '', pol = '';
      for (i = 0; i < n; i++) {
        h1 += cell(s[i], VZ.BASECOL[s[i]], '#0b1020');
        h2 += cell(VZ.COMP[s[i]], VZ.BASECOL[VZ.COMP[s[i]]], '#0b1020', i === st.i - 1 || false);
        h3 += i < st.i ? cell(s[i] === 'T' ? 'U' : s[i], VZ.BASECOL[s[i] === 'T' ? 'U' : s[i]], '#0b1020', i === st.i - 1) : blank();
        pol += (i === Math.max(0, st.i - 1) && st.i < n + 1 && st.i > 0 && st.i <= n) ? '<span style="display:inline-block;width:24px;margin:1px;text-align:center;font-size:20px;line-height:20px">🟠</span>' : '<span style="display:inline-block;width:24px;margin:1px"></span>';
      }
      var lab = function (t, c) { return '<div style="font:700 10px sans-serif;color:' + c + ';margin:6px 0 1px;white-space:nowrap">' + t + '</div>'; };
      box.innerHTML = '<div style="white-space:nowrap">' + lab('Promoter ▸ (upstream, 5′) ... RNA polymerase yahin bind hota hai', '#93c5fd') +
        lab('CODING strand 5′ → 3′  (sequence = mRNA jaisa, T for U)', '#fde68a') + h1 +
        lab('TEMPLATE strand 3′ → 5′  (RNA polymerase isko padhta hai)', '#86efac') + h2 +
        lab('RNA polymerase 🟠 (5′→3′ synthesis, helix kholta hai)', '#fdba74') + '<div>' + pol + '</div>' +
        lab('mRNA 5′ → 3′ (A–U, G–C)', '#f9a8d4') + h3 + lab('◂ Terminator (downstream, 3′): polymerase + RNA girte hain', '#93c5fd') + '</div>';
      var rna = ''; for (i = 0; i < st.i; i++) rna += (s[i] === 'T' ? 'U' : s[i]);
      out.innerHTML = 'mRNA ab tak: <code style="font-size:13px">5′-' + (rna || '…') + (st.i >= n ? '-3′' : '…') + '</code>' + (st.i >= n ? '<br>✅ <b>Termination</b>: mRNA = template ka complement = coding strand (T→U): <code>' + s.replace(/T/g, 'U') + '</code>' : '<br>Har step me ek nucleotide add: **template ke base ke saamne complementary** (template A ↔ mRNA <b>U</b>, T ↔ A, G ↔ C, C ↔ G).'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'));
    }
    function step() { if (!st.seq) load(); if (st.i < st.seq.length) { st.i++; draw(); } else { st.play = false; bPlay.textContent = '▶ Play'; } }
    function run() { if (!host.isConnected) return; if (!st.play) return; if (st.i >= st.seq.length) { st.i = 0; } step(); setTimeout(function () { if (st.play && st.i < st.seq.length) run(); else { st.play = false; bPlay.textContent = '▶ Play'; } }, 650); }
    inp.onchange = load; load();
  }

  /* ===== 4. mRNA processing (eukaryote) ===== */
  function mountProc(host) {
    var st = { s: 0 };
    var stage = VZ.h('div', 'padding:14px 8px;border-radius:12px;background:#0b1020;border:1px solid rgba(var(--c),.4);overflow-x:auto');
    var msg = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:8px;min-height:44px');
    var row = VZ.row();
    var steps = [['0 hnRNA', 0], ['1 Capping', 1], ['2 Splicing', 2], ['3 Tailing', 3]];
    steps.forEach(function (x) { row.appendChild(VZ.btn(x[0], function () { st.s = x[1]; draw(); })); });
    row.appendChild(VZ.btn('▶ Auto', function () { st.s = 0; draw(); var k = 1; var iv = setInterval(function () { if (!host.isConnected || k > 3) { clearInterval(iv); return; } st.s = k++; draw(); }, 1300); }, '34,197,94'));
    host.appendChild(row); host.appendChild(stage); host.appendChild(msg);
    function ex(n, w, col) { return '<div style="flex:0 0 ' + w + 'px;height:34px;border-radius:7px;background:' + col + ';color:#0b1020;font:800 12px sans-serif;display:grid;place-items:center">' + n + '</div>'; }
    function intr(n, show) { return '<div style="flex:0 0 ' + (show ? 70 : 0) + 'px;height:34px;overflow:hidden;opacity:' + (show ? 1 : 0) + ';transition:all .9s;border-top:3px dashed #94a3b8;margin-top:0;color:#94a3b8;font:700 11px sans-serif;text-align:center;padding-top:6px;box-sizing:border-box">' + (show ? n : '') + '</div>'; }
    function draw() {
      var sp = st.s >= 2, cap = st.s >= 1, tail = st.s >= 3;
      stage.innerHTML = '<div style="display:flex;align-items:center;gap:2px;min-width:560px">' +
        '<div style="flex:0 0 auto;margin-right:6px;font:700 11px sans-serif;color:#fda4af">5′</div>' +
        '<div style="flex:0 0 ' + (cap ? 46 : 0) + 'px;overflow:hidden;opacity:' + (cap ? 1 : 0) + ';transition:all .6s;height:34px;border-radius:17px;background:#f43f5e;color:#fff;font:800 10px sans-serif;display:grid;place-items:center;white-space:nowrap">m-G cap</div>' +
        ex('Exon 1', 90, '#34d399') + intr('Intron 1', !sp) + ex('Exon 2', 90, '#60a5fa') + intr('Intron 2', !sp) + ex('Exon 3', 90, '#fbbf24') +
        '<div style="flex:0 0 ' + (tail ? 120 : 0) + 'px;overflow:hidden;opacity:' + (tail ? 1 : 0) + ';transition:all .6s;height:34px;border-radius:8px;background:#a78bfa;color:#0b1020;font:800 11px monospace;display:grid;place-items:center;white-space:nowrap">AAAAAAAA…</div>' +
        '<div style="flex:0 0 auto;margin-left:6px;font:700 11px sans-serif;color:#fda4af">3′</div></div>' +
        '<div style="font:700 11px sans-serif;color:#94a3b8;margin-top:10px">' + (tail ? '✅ Mature mRNA → nucleus se cytoplasm (translation)' : 'Nucleus: primary transcript hnRNA (Pol II)') + '</div>';
      msg.innerHTML = ['<b>hnRNA</b> (primary transcript): <b>exons + introns</b> dono — non-functional.', '<b>Capping</b>: 5′-end par <b>methyl guanosine triphosphate</b> add.', '<b>Splicing</b>: <b>introns hataye</b>, <b>exons defined order</b> me joined.', '<b>Tailing</b>: 3′-end par <b>200–300 adenylate (poly-A)</b>, <b>template-independent</b>. Ab ye <b>mRNA</b> hai.'][st.s];
    }
    draw();
  }

  /* ===== 5. Translation ===== */
  function mountTransl(host) {
    var C = VZ.canvas(host, 700, 340), ctx = C.ctx, W = C.w, H = C.h;
    var st = { rna: '', cod: [], k: -1, done: false, rx: 0, play: false };
    var inp = VZ.h('input', 'flex:1;min-width:200px;padding:7px 10px;border-radius:10px;border:1px solid var(--line);background:var(--panel2,#181822);color:inherit;font:13px monospace;letter-spacing:1px');
    inp.value = 'AUGUUUUUCGGAAAAUAA';
    var row = VZ.row(); row.appendChild(VZ.h('span', 'font-size:12px', 'mRNA 5′→3′ (AUG se shuru):')); row.appendChild(inp);
    var bStep = VZ.btn('⏭ Step', step), bPlay = VZ.btn('▶ Play', function () { st.play = !st.play; bPlay.textContent = st.play ? '⏸ Pause' : '▶ Play'; if (st.play) auto(); }), bR = VZ.btn('↺ Reset', load);
    row.appendChild(bStep); row.appendChild(bPlay); row.appendChild(bR);
    host.insertBefore(row, C.cv);
    var info = VZ.note(host, '');
    var X0 = 44, CW = 70;
    function load() {
      var s = inp.value.toUpperCase().replace(/T/g, 'U').replace(/[^ACGU]/g, '');
      s = s.slice(0, Math.floor(s.length / 3) * 3).slice(0, 36);
      if (s.slice(0, 3) !== 'AUG') { info.innerHTML = '⚠️ mRNA <b>AUG</b> se shuru hona chahiye (start codon).'; return; }
      st.rna = s; st.cod = s.match(/.{3}/g) || []; st.k = -1; st.done = false; st.rx = X0 - 20; st.play = false; bPlay.textContent = '▶ Play';
      info.innerHTML = 'Step dabao: <b>Initiation</b> → <b>Elongation</b> (har codon par tRNA) → <b>Termination</b> (stop codon par release factor).';
    }
    function step() {
      if (!st.cod.length) load(); if (!st.cod.length) return;
      if (st.done) return;
      if (st.k < 0) { st.k = 0; info.innerHTML = '<b>Initiation</b>: small subunit mRNA se bind; <b>initiator tRNA</b> <b>AUG</b> (Met) par; large subunit judta hai.'; return; }
      var nx = st.cod[st.k + 1];
      if (!nx) { st.done = true; info.innerHTML = 'mRNA khatam (stop codon nahi mila) — NCERT me translational unit stop codon par end hoti hai.'; return; }
      var a = VZ.CODE[nx];
      if (a === '*') { st.done = true; st.k++; info.innerHTML = '<b>Termination</b>: stop codon <b>' + nx + '</b> — koi tRNA nahi; <b>release factor</b> bind → polypeptide release: <b>' + VZ.translate(st.rna, true).filter(function (x) { return x !== '*'; }).map(VZ.aaName).join('–') + '</b>'; return; }
      st.k++;
      var ac = nx.split('').map(function (c) { return { A: 'U', U: 'A', G: 'C', C: 'G' }[c]; }).join('');
      info.innerHTML = '<b>Elongation</b>: codon <b>' + nx + '</b> ↔ anticodon <b>' + ac + '</b> (3′→5′) → <b>' + VZ.aaName(a) + '</b> judta hai (peptide bond: ribosome rRNA ribozyme); ribosome ek codon aage.';
    }
    function auto() { if (!st.play || !host.isConnected) return; if (st.done) { st.play = false; bPlay.textContent = '▶ Play'; return; } step(); setTimeout(auto, 1100); }
    function rrect(x, y, w, h, r, fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); ctx.fill(); }
    function t(s, x, y, col, al, f) { ctx.fillStyle = col; ctx.textAlign = al || 'center'; ctx.font = f || '700 12px monospace'; ctx.fillText(s, x, y); }
    function tRNA(cx, codon, aa, col, charged) {
      var ac = codon.split('').map(function (c) { return { A: 'U', U: 'A', G: 'C', C: 'G' }[c]; }).join('');
      rrect(cx - 26, 146, 52, 48, 10, col); t(ac, cx, 184, '#fff', 'center', '800 13px monospace'); t('tRNA', cx, 163, '#fff', 'center', '700 10px sans-serif');
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(cx, 196); ctx.lineTo(cx, 238); ctx.stroke(); ctx.setLineDash([]);
      return ac;
    }
    VZ.loop(host, function () {
      ctx.clearRect(0, 0, W, H);
      var k = Math.max(st.k, 0), target = X0 + k * CW - 38;
      st.rx += (target - st.rx) * 0.12;
      /* mRNA */
      t('5′', 18, 262, '#fda4af', 'center'); t('3′', W - 14, 262, '#fda4af', 'center');
      ctx.fillStyle = '#f59e0b'; ctx.fillRect(X0 - 10, 244, st.cod.length * CW + 10, 6);
      st.cod.forEach(function (cd, i) {
        var a = VZ.CODE[cd], act = (st.k >= 0 && (i === st.k || i === st.k + 1)), col = a === '*' ? '#fb7185' : (i === 0 ? '#34d399' : '#e5e7eb');
        if (act) { ctx.fillStyle = 'rgba(250,204,21,.13)'; ctx.fillRect(X0 + i * CW - 4, 236, CW - 6, 50); }
        t(cd, X0 + i * CW + CW / 2 - 4, 270, col, 'center', '800 14px monospace'); t(VZ.aaName(a), X0 + i * CW + CW / 2 - 4, 288, '#94a3b8', 'center', '600 11px sans-serif');
      });
      if (st.k >= 0) {
        /* ribosome */
        rrect(st.rx, 36, CW * 2 + 14, 100, 42, 'rgba(34,197,94,.38)'); rrect(st.rx, 200, CW * 2 + 14, 30, 14, 'rgba(34,197,94,.5)');
        t('Large subunit', st.rx + CW + 7, 54, '#bbf7d0', 'center', '700 11px sans-serif'); t('Small subunit', st.rx + CW + 7, 219, '#bbf7d0', 'center', '700 11px sans-serif');
        t('Site 1 (chain)', st.rx + 36, 140, '#fef08a', 'center', '700 10px sans-serif'); t('Site 2 (new)', st.rx + CW + 44, 140, '#fef08a', 'center', '700 10px sans-serif');
        /* P tRNA */
        var pcx = X0 + k * CW + CW / 2 - 4;
        tRNA(pcx, st.cod[k], VZ.CODE[st.cod[k]], '#e11d48');
        /* growing chain */
        var chain = VZ.translate(st.rna, true).slice(0, k + 1), j;
        for (j = 0; j < chain.length; j++) {
          var ax = pcx - 12 - (chain.length - 1 - j) * 26, ay = 100;
          if (ax < 10) break;
          ctx.fillStyle = j === chain.length - 1 ? '#38bdf8' : '#60a5fa'; ctx.beginPath(); ctx.arc(ax, ay, 12, 0, 6.3); ctx.fill();
          t(VZ.aaName(chain[j]), ax, ay + 4, '#0b1020', 'center', '800 9px sans-serif');
          if (j > 0) { ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax - 12, ay); ctx.lineTo(ax - 14, ay); ctx.stroke(); }
        }
        t('Growing polypeptide ⟶', 14, 80, '#93c5fd', 'left', '700 11px sans-serif');
        /* A tRNA or release factor */
        var nx = st.cod[k + 1];
        if (nx && !st.done) {
          var acx = X0 + (k + 1) * CW + CW / 2 - 4;
          if (VZ.CODE[nx] === '*') { rrect(acx - 30, 146, 60, 48, 12, '#7c3aed'); t('Release', acx, 166, '#fff', 'center', '700 10px sans-serif'); t('factor', acx, 180, '#fff', 'center', '700 10px sans-serif'); }
          else tRNA(acx, nx, VZ.CODE[nx], '#0ea5e9');
        }
        if (st.done) t(st.cod[st.k] && VZ.CODE[st.cod[st.k]] === '*' ? '✅ Polypeptide released' : '', W / 2, 322, '#86efac', 'center', '700 13px sans-serif');
      } else {
        t('Step dabao ▸ initiation', W / 2, 150, '#94a3b8', 'center', '700 14px sans-serif');
      }
    });
    load();
  }

  /* ===== 6. Mutation lab ===== */
  function mountMut(host) {
    var ta = VZ.h('input', 'flex:1;min-width:220px;padding:7px 10px;border-radius:10px;border:1px solid var(--line);background:var(--panel2,#181822);color:inherit;font:13px monospace;letter-spacing:1px');
    ta.value = 'ATGGAGAAATTTGGATAA';
    var out = VZ.h('div', 'margin-top:8px;font-size:12.5px;line-height:1.8;overflow-x:auto');
    var r1 = VZ.row(); r1.appendChild(VZ.h('span', 'font-size:12px', 'Coding strand 5′→3′:')); r1.appendChild(ta);
    var r2 = VZ.row();
    var sel = VZ.h('select', 'padding:6px;border-radius:8px;background:var(--panel2,#181822);color:inherit;border:1px solid var(--line)', '<option value="sub">Substitution</option><option value="ins">Insertion</option><option value="del">Deletion</option>');
    var pos = VZ.h('input', 'width:64px;padding:6px;border-radius:8px;background:var(--panel2,#181822);color:inherit;border:1px solid var(--line)'); pos.type = 'number'; pos.value = 5; pos.min = 1;
    var bs = VZ.h('select', 'padding:6px;border-radius:8px;background:var(--panel2,#181822);color:inherit;border:1px solid var(--line)', '<option>A</option><option>T</option><option>G</option><option>C</option>'); bs.value = 'T';
    var orig = ta.value;
    r2.appendChild(sel); r2.appendChild(VZ.h('span', 'font-size:12px', 'position')); r2.appendChild(pos); r2.appendChild(VZ.h('span', 'font-size:12px', 'base')); r2.appendChild(bs);
    r2.appendChild(VZ.btn('⚡ Apply mutation', apply, '244,63,94'));
    var r3 = VZ.row(); r3.appendChild(VZ.h('span', 'font-size:11px;color:var(--muted)', 'Presets:'));
    [['Sickle-cell type (β-globin)', 'ATGGTGCACCTGACTCCTGAGGAGAAGTCTGCCGTTTAA', 'sub', 20, 'T'], ['Silent', 'ATGGAGAAATTTGGATAA', 'sub', 6, 'A'], ['Nonsense', 'ATGGAGAAATTTGGATAA', 'sub', 7, 'T'], ['+1 insertion (frameshift)', 'ATGGAGAAATTTGGATAA', 'ins', 4, 'C'], ['+3 insertion (in-frame)', 'ATGGAGAAATTTGGATAA', 'ins3', 4, 'C'], ['−1 deletion (frameshift)', 'ATGGAGAAATTTGGATAA', 'del', 4, 'C']].forEach(function (p) {
      r3.appendChild(VZ.btn(p[0], function () { ta.value = p[1]; orig = p[1]; sel.value = p[2] === 'ins3' ? 'ins' : p[2]; pos.value = p[3]; bs.value = p[4]; apply(p[2] === 'ins3'); }));
    });
    host.appendChild(r1); host.appendChild(r2); host.appendChild(r3); host.appendChild(out);
    function prot(dna) { return VZ.translate(dna.replace(/T/g, 'U'), true); }
    function show(h) { out.innerHTML = h; }
    function apply(three) {
      var s = ta.value.toUpperCase().replace(/[^ATGC]/g, ''), p = Math.max(1, Math.min(s.length + 1, parseInt(pos.value, 10) || 1)), m;
      orig = s;
      if (sel.value === 'sub') { m = s.slice(0, p - 1) + bs.value + s.slice(p); }
      else if (sel.value === 'ins') { m = s.slice(0, p - 1) + (three === true ? bs.value + 'GA' : bs.value) + s.slice(p - 1); }
      else { m = s.slice(0, p - 1) + s.slice(p); }
      var a = prot(s), b = prot(m), i, ha = '', hb = '', dl = m.length - s.length, type;
      var n = Math.max(a.length, b.length);
      for (i = 0; i < n; i++) {
        var x = a[i], y = b[i], diff = x !== y;
        ha += '<span style="display:inline-block;margin:2px;padding:3px 6px;border-radius:7px;background:' + (x ? (x === '*' ? '#7f1d1d' : '#1e3a8a') : 'transparent') + ';font:700 11px sans-serif;color:#fff">' + (x ? VZ.aaName(x) : '—') + '</span>';
        hb += '<span style="display:inline-block;margin:2px;padding:3px 6px;border-radius:7px;background:' + (y ? (y === '*' ? '#7f1d1d' : (diff ? '#b45309' : '#14532d')) : 'transparent') + ';font:700 11px sans-serif;color:#fff;' + (diff ? 'box-shadow:0 0 0 2px #fde047' : '') + '">' + (y ? VZ.aaName(y) : '—') + '</span>';
      }
      if (dl % 3 !== 0) type = '<b style="color:#fb7185">Frameshift mutation</b> — 1 ya 2 base insert/delete; reading frame mutation point ke baad badal gaya.';
      else if (dl !== 0) type = '<b style="color:#fbbf24">In-frame insertion/deletion</b> — 3 (ya multiple) bases: ek amino acid add/kam, baaki frame intact.';
      else if (a.join('') === b.join('')) type = '<b style="color:#34d399">Silent</b> (point mutation) — degeneracy ki wajah se amino acid same.';
      else if (b.indexOf('*') >= 0 && (a.indexOf('*') < 0 || b.indexOf('*') < a.indexOf('*'))) type = '<b style="color:#fb7185">Nonsense</b> (point mutation) — premature stop codon, chhota polypeptide.';
      else type = '<b style="color:#fbbf24">Missense</b> (point mutation) — amino acid badla (jaise sickle cell: Glu → Val).';
      var dot = function (z) { return z.replace(/(.{3})/g, '$1 '); };
      show('Original DNA (coding): <code>' + dot(s) + '</code><br>Mutant DNA (coding): <code>' + dot(m) + '</code><br>mRNA (mutant): <code>' + dot(m.replace(/T/g, 'U')) + '</code><br><div style="margin-top:6px">Original protein: ' + ha + '</div><div>Mutant protein: ' + hb + '</div><div style="margin-top:6px">Result: ' + type + '</div>');
    }
    apply();
  }

  /* ===== 7. lac operon ===== */
  function mountLac(host) {
    var st = { lac: 0 };
    var row = VZ.row();
    var bAdd = VZ.btn('🥛 Lactose add karo', function () { st.lac = 100; draw(); }, '16,185,129');
    var bClr = VZ.btn('🚫 Lactose hatao', function () { st.lac = 0; draw(); });
    row.appendChild(bAdd); row.appendChild(bClr);
    var box = VZ.h('div', 'border-radius:12px;background:#0b1020;border:1px solid rgba(var(--c),.4);padding:6px');
    var msg = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:8px;min-height:50px');
    host.appendChild(row); host.appendChild(box); host.appendChild(msg);
    var iv = setInterval(function () { if (!host.isConnected) { clearInterval(iv); return; } if (st.lac > 0) { st.lac = Math.max(0, st.lac - 2); draw(); } }, 220);
    function g(x, w, lab, col, sub, dy) { return '<rect x="' + x + '" y="150" width="' + w + '" height="34" rx="6" fill="' + col + '"/><text x="' + (x + w / 2) + '" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">' + lab + '</text>' + (sub ? '<text x="' + (x + w / 2) + '" y="' + (200 + (dy || 0)) + '" text-anchor="middle" font-size="10" fill="#94a3b8">' + sub + '</text>' : ''); }
    function draw() {
      var on = st.lac > 0;
      var s = '<svg viewBox="0 0 640 300" style="width:100%;display:block" font-family="sans-serif">';
      s += '<line x1="20" y1="184" x2="620" y2="184" stroke="#475569" stroke-width="3"/>';
      s += g(30, 34, 'p', '#60a5fa', 'promoter') + g(64, 110, 'i', '#fbbf24', 'repressor gene') + g(190, 34, 'p', '#60a5fa', 'promoter', 0) + g(224, 34, 'o', '#fb7185', 'operator', 14) + g(258, 130, 'z', '#34d399', 'β-galactosidase') + g(388, 90, 'y', '#a78bfa', 'permease') + g(478, 90, 'a', '#f472b6', 'transacetylase');
      /* repressor */
      if (!on) {
        s += '<ellipse cx="258" cy="128" rx="26" ry="16" fill="#f97316"/><text x="258" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Repressor</text>';
        s += '<path d="M119 150 C119 90 200 100 215 122" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="4 3"/><text x="140" y="95" font-size="11" fill="#fdba74">i gene → repressor (hamesha)</text>';
        s += '<ellipse cx="190" cy="128" rx="22" ry="13" fill="#eab308"/><text x="190" y="132" text-anchor="middle" font-size="9" font-weight="800" fill="#0b1020">RNA pol</text><text x="190" y="108" text-anchor="middle" font-size="16" fill="#ef4444">✖</text>';
      } else {
        s += '<ellipse cx="120" cy="75" rx="26" ry="16" fill="#9ca3af"/><text x="120" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Repressor</text><circle cx="152" cy="68" r="9" fill="#22d3ee"/><text x="152" y="71" text-anchor="middle" font-size="8" font-weight="800" fill="#0b1020">lac</text><text x="120" y="50" text-anchor="middle" font-size="10" fill="#cbd5e1">inactive (inducer bound)</text>';
        s += '<ellipse cx="262" cy="130" rx="22" ry="13" fill="#eab308"/><text x="262" y="134" text-anchor="middle" font-size="9" font-weight="800" fill="#0b1020">RNA pol</text>';
        s += '<path d="M280 128 C330 95 380 160 440 120 S540 150 585 125" fill="none" stroke="#fb923c" stroke-width="3"/><text x="430" y="105" font-size="11" fill="#fdba74">lac mRNA (polycistronic)</text>';
        s += '<circle cx="300" cy="238" r="12" fill="#34d399"/><text x="300" y="242" text-anchor="middle" font-size="9" font-weight="800" fill="#0b1020">β-gal</text><circle cx="430" cy="238" r="12" fill="#a78bfa"/><text x="430" y="242" text-anchor="middle" font-size="8" font-weight="800" fill="#0b1020">perm.</text><circle cx="520" cy="238" r="12" fill="#f472b6"/><text x="520" y="242" text-anchor="middle" font-size="8" font-weight="800" fill="#0b1020">acet.</text>';
      }
      s += '<text x="30" y="272" font-size="12" fill="#e5e7eb">Lactose level:</text><rect x="120" y="262" width="200" height="12" rx="6" fill="#1f2937"/><rect x="120" y="262" width="' + (st.lac * 2) + '" height="12" rx="6" fill="#22d3ee"/>';
      s += '<text x="620" y="272" text-anchor="end" font-size="14" font-weight="800" fill="' + (on ? '#34d399' : '#fb7185') + '">Operon ' + (on ? 'ON' : 'OFF') + '</text></svg>';
      box.innerHTML = s;
      msg.innerHTML = on ? '<b>Lactose present</b>: lactose/allolactose = <b>inducer</b> → repressor <b>inactive</b> → RNA polymerase z-y-a transcribe karta hai → β-gal lactose ko <b>glucose + galactose</b> me todta hai. <b>Lactose kam hota jaata hai…</b>' : '<b>Lactose absent / khatam</b>: repressor (i gene se constitutive) <b>operator se bind</b> → RNA polymerase <b>block</b> → structural genes OFF (sirf bahut low basal expression). <i>Exercise 10 ka answer: lactose use ho jaane par operon shut.</i>';
    }
    draw();
  }

  /* ===== 8. Meselson–Stahl simulator ===== */
  function mountMS(host) {
    var C = VZ.canvas(host, 680, 360), ctx = C.ctx, W = C.w, H = C.h;
    var st = { g: 1, m: 'semi' };
    var row = VZ.row();
    [['semi', 'Semiconservative'], ['cons', 'Conservative [Extra]'], ['disp', 'Dispersive [Extra]']].forEach(function (m) { row.appendChild(VZ.btn(m[1], function () { st.m = m[0]; draw(); }, m[0] === 'semi' ? '244,63,94' : null)); });
    var sl = VZ.h('input'); sl.type = 'range'; sl.min = 0; sl.max = 4; sl.value = 1; sl.style.cssText = 'flex:1;min-width:120px'; sl.oninput = function () { st.g = +sl.value; draw(); };
    row.appendChild(VZ.h('span', 'font-size:11px;color:var(--muted)', 'Generation →')); row.appendChild(sl);
    host.insertBefore(row, C.cv);
    var info = VZ.note(host, '');
    function mols() {
      var n = Math.pow(2, st.g), a = [], i;
      if (st.g === 0) return [{ f: 1 }];
      if (st.m === 'semi') { for (i = 0; i < n; i++) a.push({ f: i < 2 ? 0.5 : 0 }); }
      else if (st.m === 'cons') { for (i = 0; i < n; i++) a.push({ f: i === 0 ? 1 : 0 }); }
      else { for (i = 0; i < n; i++) a.push({ f: 1 / n }); }
      return a;
    }
    function t(s, x, y, col, al, f) { ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.font = f || '700 12px sans-serif'; ctx.fillText(s, x, y); }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var ms = mols(), n = ms.length, i, g = st.g;
      t('Generation ' + g + ' (' + g * 20 + ' min) — total DNA molecules: ' + n, 14, 22, '#e5e7eb');
      t('🔴 ¹⁵N strand (heavy)   🔵 ¹⁴N strand (light)', 14, 42, '#94a3b8', 'left', '600 11px sans-serif');
      var cols = n > 8 ? 2 : 1, per = Math.ceil(n / cols);
      ms.forEach(function (m, idx) {
        var c = Math.floor(idx / per), r = idx % per, x = 20 + c * 190, y = 62 + r * (n > 8 ? 36 : 34);
        var segs = 8, w = 160 / segs, s;
        for (s = 0; s < segs; s++) {
          var heavyTop, heavyBot;
          if (st.m === 'disp' && g > 0) { heavyTop = heavyBot = (s / segs) < m.f; }
          else if (st.m === 'semi' || g === 0) { heavyTop = m.f >= 0.5 || (g === 0); heavyBot = g === 0 ? true : (m.f >= 1); }
          else { heavyTop = heavyBot = m.f >= 1; }
          ctx.fillStyle = heavyTop ? '#ef4444' : '#3b82f6'; ctx.fillRect(x + s * w, y, w - 1, 7);
          ctx.fillStyle = heavyBot ? '#ef4444' : '#3b82f6'; ctx.fillRect(x + s * w, y + 11, w - 1, 7);
        }
        t(m.f >= 1 ? 'heavy' : (m.f <= 0 ? 'light' : 'hybrid'), x + 166, y + 14, '#9ca3af', 'left', '600 10px sans-serif');
      });
      /* tube */
      var tx = 480, ty = 70, tw = 70, th = 250;
      ctx.fillStyle = '#1e293b'; ctx.fillRect(tx, ty, tw, th); ctx.strokeStyle = '#64748b'; ctx.strokeRect(tx, ty, tw, th);
      t('CsCl gradient', tx + tw / 2, ty - 8, '#cbd5e1', 'center', '700 11px sans-serif'); t('↓ g', tx + tw + 14, ty + 14, '#94a3b8', 'left', '700 12px sans-serif');
      var groups = {}; ms.forEach(function (m) { var k = m.f.toFixed(3); groups[k] = (groups[k] || 0) + 1; });
      Object.keys(groups).forEach(function (k) {
        var f = parseFloat(k), y = ty + th - 20 - (1 - f) * (th - 50), frac = groups[k] / n;
        ctx.fillStyle = 'rgba(250,250,250,' + (0.25 + 0.7 * frac) + ')'; ctx.fillRect(tx + 6, y - 5, tw - 12, 10);
        t(f >= 1 ? 'Heavy' : (f <= 0 ? 'Light' : (st.m === 'disp' ? 'Intermediate' : 'Hybrid')) + ' ' + Math.round(frac * 100) + '%', tx + tw + 14, y + 4, '#e5e7eb', 'left', '600 11px sans-serif');
      });
      var hyb = ms.filter(function (m) { return m.f > 0 && m.f < 1; }).length, lig = ms.filter(function (m) { return m.f <= 0; }).length;
      var exp = '';
      if (g === 1) exp = st.m === 'semi' ? '✅ Observed: ek hi hybrid band — semiconservative se match (conservative me 2 bands hoti).' : (st.m === 'cons' ? '❌ Observed me heavy+light do bands nahi mile — conservative reject.' : '⚠️ Gen 1 me dispersive bhi ek band deta hai — Gen 2 par fark padta hai.');
      else if (g === 2) exp = st.m === 'semi' ? '✅ Observed: hybrid + light (1:1) — semiconservative.' : (st.m === 'disp' ? '❌ Observed me ek intermediate band nahi, do bands mile — dispersive reject.' : '❌ Conservative ka pattern observed se alag.');
      info.innerHTML = 'Semiconservative: <b>hybrid hamesha 2</b>, light = 2<sup>n</sup> − 2. Is generation me → hybrid <b>' + (st.m === 'semi' ? hyb : '—') + '</b>, light <b>' + (st.m === 'semi' ? lig : '—') + '</b>' + (st.m === 'semi' && g > 0 ? ' (hybrid : light = ' + hyb + ' : ' + lig + ')' : '') + '.<br>' + exp + '<br><span style="color:var(--muted)">NCERT sawal: 80 min = Gen 4 → 16 molecules → hybrid : light = 1 : 7.</span>';
    }
    draw();
  }

  /* ===== 9. DNA packaging ===== */
  function mountPack(host) {
    var C = VZ.canvas(host, 640, 330), ctx = C.ctx, W = C.w, H = C.h;
    var st = { s: 0, auto: false };
    var names = ['DNA double helix', 'Nucleosome: DNA + histone octamer', 'Beads-on-string chromatin', 'Chromatin fibre (coiled)', 'Metaphase chromosome'];
    var facts = ['Naked DNA: double helix ~2 nm wide. Human cell me ≈ 2.2 m lamba!', 'Negatively charged DNA, positively charged histone octamer (8; Lys + Arg rich) ke around wrap — ~200 bp per nucleosome (H1 histone bahar).', 'EM me “beads-on-string”: nucleosomes = beads. Mammalian cell me ≈ 3.3 × 10⁷ nucleosomes.', 'Beads-on-string ka higher-order coiling — NHC proteins ki zaroorat.', 'Metaphase par maximum condensation → chromosome (ye nucleus 10⁻⁶ m me fit).'];
    var row = VZ.row();
    var sl = VZ.h('input'); sl.type = 'range'; sl.min = 0; sl.max = 4; sl.value = 0; sl.style.cssText = 'flex:1;min-width:140px'; sl.oninput = function () { st.s = +sl.value; st.auto = false; draw(); };
    var bAuto = VZ.btn('▶ Zoom-out Auto', function () { st.auto = !st.auto; });
    row.appendChild(bAuto); row.appendChild(VZ.h('span', 'font-size:11px;color:var(--muted)', 'Packaging level →')); row.appendChild(sl);
    host.insertBefore(row, C.cv);
    var info = VZ.note(host, '');
    setTimeout(function tick() { if (!host.isConnected) return; if (st.auto) { st.s = (st.s + 1) % 5; sl.value = st.s; draw(); } setTimeout(tick, 1800); }, 1800);
    function helix(x0, y, len, amp, col) { var x; ctx.lineWidth = 3; [0, Math.PI].forEach(function (ph, k) { ctx.strokeStyle = k ? '#f472b6' : col; ctx.beginPath(); for (x = 0; x <= len; x += 2) { var yy = y + amp * Math.sin(x / 7 + ph); if (x === 0) ctx.moveTo(x0 + x, yy); else ctx.lineTo(x0 + x, yy); } ctx.stroke(); }); }
    function nuc(cx, cy, r) { ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; var a; for (a = 0; a < 2; a++) { ctx.beginPath(); ctx.ellipse(cx, cy, r + 3, r * 0.55, 0.5 + a * 0.5, 0, 6.3); ctx.stroke(); } }
    function draw() {
      ctx.clearRect(0, 0, W, H); var s = st.s, i;
      ctx.fillStyle = '#e5e7eb'; ctx.font = '800 14px sans-serif'; ctx.textAlign = 'left'; ctx.fillText((s + 1) + '. ' + names[s], 14, 24);
      if (s === 0) { helix(70, 170, 500, 22, '#38bdf8'); }
      else if (s === 1) { helix(30, 170, 150, 14, '#38bdf8'); nuc(320, 170, 46); helix(420, 170, 190, 14, '#38bdf8'); ctx.fillStyle = '#fde68a'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('histone octamer (8)', 320, 245); ctx.fillText('H1', 350, 105); ctx.strokeStyle = '#fde68a'; ctx.strokeRect(340, 92, 22, 62); }
      else if (s === 2) { ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(20, 175); for (i = 0; i < 7; i++) { ctx.lineTo(80 + i * 80, 175 + (i % 2 ? -6 : 6)); } ctx.stroke(); for (i = 0; i < 7; i++) nuc(60 + i * 85, 175 + (i % 2 ? -4 : 4), 21); }
      else if (s === 3) { for (i = 0; i < 26; i++) { var a = i * 0.62, x = 70 + i * 21, y = 170 + 52 * Math.sin(a); nuc(x, y, 13); } ctx.strokeStyle = 'rgba(56,189,248,.8)'; ctx.lineWidth = 2; ctx.beginPath(); for (i = 0; i < 26; i++) { var xx = 70 + i * 21, yy = 170 + 52 * Math.sin(i * 0.62); if (i) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); }
      else { [-0.16, 0.16].forEach(function (rot) { ctx.fillStyle = 'rgba(244,114,182,.85)'; ctx.beginPath(); ctx.ellipse(320, 175, 17, 120, rot, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 1.5; for (i = -5; i <= 5; i++) { if (i === 0) continue; var cy = 175 + i * 20, cxx = 320 + Math.tan(rot) * (cy - 175) * -1; ctx.beginPath(); ctx.moveTo(cxx - 14, cy); ctx.lineTo(cxx + 14, cy); ctx.stroke(); } }); ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(320, 175, 9, 0, 6.3); ctx.fill(); ctx.fillStyle = '#e5e7eb'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('2 sister chromatids + centromere', 380, 175); }
      ctx.fillStyle = '#9ca3af'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'right'; ctx.fillText('Level ' + (s + 1) + '/5 · DNA compaction ↑', W - 12, H - 10);
      info.innerHTML = '<b>' + facts[s] + '</b><br>Euchromatin = loose, light, active; heterochromatin = dense, dark, inactive.';
    }
    draw();
  }

  /* ===== 10. DNA fingerprint gel ===== */
  function mountFP(host) {
    var C = VZ.canvas(host, 640, 380), ctx = C.ctx, W = C.w, H = C.h;
    var lanes = [
      { n: 'Crime scene', b: [11, 9, 8, 6, 5, 2], c: '#f43f5e' },
      { n: 'Suspect A', b: [4, 3, 7, 6, 10, 5], c: '#38bdf8' },
      { n: 'Suspect B', b: [11, 9, 8, 6, 5, 2], c: '#22c55e' },
      { n: 'Suspect C', b: [7, 3, 9, 4, 12, 6], c: '#f59e0b' },
      { n: 'B ka identical twin', b: [11, 9, 8, 6, 5, 2], c: '#a78bfa' },
      { n: 'B ka bhai/behen', b: [11, 3, 8, 4, 5, 7], c: '#94a3b8' }
    ];
    var st = { t: 0, run: false };
    var row = VZ.row();
    row.appendChild(VZ.btn('⚡ Run gel', function () { st.t = 0; st.run = true; }, '239,68,68'));
    row.appendChild(VZ.btn('↺ Reset', function () { st.t = 0; st.run = false; }));
    host.insertBefore(row, C.cv);
    var info = VZ.note(host, 'Gel run karo: **chhote fragments (kam repeats) zyada door** jaate hain; DNA negative → **upar (−) se neeche (+)**. Crime-scene lane kis lane se match karti hai?'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'));
    function yOf(r, p) { var fin = 60 + (13 - r) / 12 * 270; return 50 + (fin - 50) * p; }
    VZ.loop(host, function () {
      if (st.run) { st.t = Math.min(1, st.t + 0.007); if (st.t >= 1) st.run = false; }
      var e = 1 - Math.pow(1 - st.t, 2);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#e5e7eb'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center';
      var lw = W / lanes.length;
      lanes.forEach(function (ln, i) {
        var x = lw * i + lw / 2, match = e >= 1 && ln.b.join() === lanes[0].b.join();
        ctx.fillStyle = 'rgba(30,41,59,.9)'; ctx.fillRect(x - 28, 34, 56, H - 60);
        if (match) { ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3; ctx.strokeRect(x - 30, 32, 60, H - 56); }
        ctx.fillStyle = '#0b1020'; ctx.fillRect(x - 22, 38, 44, 8);
        ln.b.forEach(function (r) { ctx.fillStyle = ln.c; ctx.fillRect(x - 22, yOf(r, e), 44, 5); });
        ctx.fillStyle = match ? '#86efac' : '#cbd5e1'; ctx.font = '700 10px sans-serif';
        var words = ln.n.split(' '), l1 = words.slice(0, 2).join(' '), l2 = words.slice(2).join(' ');
        ctx.fillText(l1, x, 16); ctx.fillText(l2, x, 28);
        if (match && i > 0) { ctx.fillStyle = '#86efac'; ctx.fillText('MATCH', x, H - 10); }
      });
      if (e >= 1) { ctx.fillStyle = '#94a3b8'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('(−) well', 6, 52); ctx.fillText('(+) neeche', 6, H - 28); }
    });
    var n2 = VZ.note(host, 'Dhyan do: <b>B aur uska identical (monozygotic) twin</b> dono match karte hain — sirf fingerprint se alag nahi kiye ja sakte. Non-identical sibling ke kuch bands share hote hain par pattern alag. (Bands illustrative hain.)');
  }

  var VIZ_META = [
    { id: 'helix3d', t: '3-D DNA double helix (rotate + unwind)', c: '56,189,248', desc: 'Right-handed, anti-parallel, 10 bp/turn, A=T (2 H-bonds) / G≡C (3).', mount: mountHelix },
    { id: 'pack', t: 'DNA packaging — nucleosome se chromosome tak', c: '245,158,11', desc: 'Octamer → nucleosome → beads-on-string → fibre → metaphase chromosome.', mount: mountPack },
    { id: 'ms', t: 'Meselson–Stahl simulator', c: '244,63,94', desc: 'Generation slider + 3 models: semiconservative alone observed pattern deta hai.', mount: mountMS },
    { id: 'repl', t: 'Replication fork — leading vs lagging', c: '56,189,248', desc: 'Fork animate hota hai; continuous vs discontinuous synthesis; DNA ligase.', mount: mountRepl },
    { id: 'trans', t: 'Transcription — template se mRNA banao', c: '34,197,94', desc: 'Apni coding strand likho: template, polymerase, mRNA (T→U).', mount: mountTrans },
    { id: 'proc', t: 'Eukaryotic mRNA processing — cap, splice, tail', c: '244,63,94', desc: 'hnRNA → capping → splicing → poly-A tailing.', mount: mountProc },
    { id: 'code', t: 'Genetic code explorer (degeneracy, start/stop)', c: '168,85,247', desc: 'Amino acid par tap → saare synonymous codons.', mount: mountCode },
    { id: 'transl', t: 'Translation — ribosome, tRNA, polypeptide', c: '6,182,212', desc: 'Initiation → elongation → termination (release factor); apni mRNA daalo.', mount: mountTransl },
    { id: 'mut', t: 'Mutation lab — silent, missense, nonsense, frameshift', c: '245,158,11', desc: 'Base badlo/insert/delete karo; protein ka effect dekho (sickle cell preset).', mount: mountMut },
    { id: 'lac', t: 'lac operon — ON / OFF', c: '16,185,129', desc: 'Lactose add karo; repressor, RNA polymerase, enzymes; lactose khatam → OFF.', mount: mountLac },
    { id: 'fp', t: 'DNA fingerprinting — gel simulator', c: '239,68,68', desc: 'Crime-scene vs suspects; identical twin ka caveat.', mount: mountFP }
  ];
  CH.viz = VIZ_META;

  window.NCERT_CHAPTERS.push(CH);
})();
