/* IGRIS - NCERT Lab : Biology Class 12 · Chapter 4 - Principles of Inheritance and Variation
 * Data + widgets. Engine: ncert.js (v2: 🔗 Link & Think + 🎬 3D & Animation tabs).
 * Figures: ncert-img-4.js (embedded base64, cropped from the NCERT PDF "lebo104" for personal study).
 * Text base: NCERT Biology XII, Reprint 2026-27 (sections 4.1–4.8). [Extra] = NCERT text ke bahar ka point (exam me useful).
 * NOTE: NCERT ke contents-page par section numbering (4.4 Sex Determination, 4.5 Mutation, 4.6 Genetic Disorders) body se alag hai.
 *       Body me: 4.4 Polygenic · 4.5 Pleiotropy · 4.6 Sex determination · 4.7 Mutation · 4.8 Genetic disorders. Yahan body wali numbering follow ki hai.
 * NOTE: NCERT me “Figure 4.13” do baar aaya hai (honey bee + pedigree symbols). Yahan dono alag figure hain (f13, f14).
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-12-4',
    subject: 'Biology',
    cls: 'XII',
    no: 4,
    unit: 'Genetics & Evolution',
    title: 'Principles of Inheritance and Variation',
    emoji: '🌱',
    c: '34,197,94',
    imgFile: 'ncert-img-4.js',
    lead: 'Mendel ke laws → dominance ke exceptions (incomplete, co-dominance, multiple alleles, pleiotropy, polygenic) → dihybrid cross → chromosomal theory → linkage & recombination → sex determination → mutation → pedigree → genetic disorders. Pura chapter ek sawal ka jawab hai: **“trait parent se bachche tak kaise jaata hai aur kabhi kabhi badal kyun jaata hai?”** Rule yaad rakho: **gene = pair me, gamete = ek allele, zygote = dubara pair.**',
    weight: 'NEET Biology ke sabse zyada poochhe jaane wale chapters me se ek — module ke hisaab se har paper me ~4–5 MCQ, aur chapter-wise PYQ lists me NEET 2022 me 12–13, 2024 me ~12 questions tak is chapter se aaye (list ke tags ke hisaab se; official NTA count nahi). Probability sawal (blood group, colour blindness, dihybrid), sex-determination (honeybee, grasshopper), aur disorders (Down, Klinefelter, Turner, sickle cell) har saal repeat hote hain.',

    steps: [
      {
        id: 's1', c: '34,197,94', emoji: '🗺️', t: 'Step 1 · Chapter ka big picture — inheritance, variation, genetics',
        link: 'l1',
        body: [
          '**Genetics** = biology ki wo branch jo **inheritance** (characters parent → progeny) aur **variation** (progeny parents se kitna alag) dono ko study karti hai.',
          '**Inheritance** = wo process jisse characters parent se progeny me jaate hain; yahi **heredity** ka basis hai. **Variation** = progeny ka parents se differ karne ki degree.',
          'Insaan ko **8000–1000 B.C.** se pata tha ki variation ka ek karan **sexual reproduction** me chhupa hai. Wild populations ki natural variations ko le kar **artificial selection + domestication** se breeds bane — jaise ancestral wild cows se **Sahiwal cow (Punjab)**.',
          'Hamare ancestors ko inheritance & variation ka pata tha, par **scientific basis** (kyun/kaise) nahi pata tha — wo Mendel ke baad samajh aaya.',
          'Chapter ka flow: **Mendel’s laws → one gene → two genes → chromosomal theory → linkage → polygenic & pleiotropy → sex determination → mutation → genetic disorders.**',
          '[Extra] **W. Bateson** ne term **“Genetics”** diya (aur “allelomorph/allele”); **Johannsen** ne **gene, genotype, phenotype**; **Mendel = Father of Genetics**, **Bateson = Father of Modern Genetics**, **T.H. Morgan = Father of Experimental Genetics**, **Garrod = Father of Human/Biochemical genetics** (alkaptonuria, “one mutant gene – one metabolic block”).',
          'Theory ko connect karo: parent ke paas traits hote hain; reproduction me hereditary information offspring tak transfer hoti hai. Offspring resemblance = inheritance, aur siblings/offspring ke differences = variation. Genetics dono ko ek saath explain karta hai. Sexual reproduction me gametes ke formation aur fusion ke dauran combinations badalte hain, isliye variation mil sakti hai. Artificial selection me humans desired traits wale organisms ko breed karte hain; natural variation pehle se population me hoti hai.',
        ],
        key: ['Genetics = inheritance + variation', 'Sahiwal = artificial selection', 'Mendel → Sutton-Boveri → Morgan'],
        trick: 'Fathers: **M**endel = Genetics · **B**ateson = **M**odern · **M**organ = **E**xperimental · **G**arrod = **H**uman (“Man Bana Mera Genetics Hero”).',
        alert: 'Yaad rakho: NCERT contents-page me section numbers (4.4 Sex determination…) body se alag chhape hain. Concepts same hain — number par mat atko.'
      },
      {
        id: 's2', c: '56,189,248', emoji: '🫛', t: 'Step 2 · Mendel kyun safal hua — pea, true-breeding lines, 7 pairs',
        fig: 'f1',
        body: [
          'Mid-19th century me **Gregor Mendel** ne **garden pea (Pisum sativum)** par **hybridisation experiments** kiye — **7 saal (1856–1863)**. Laws of inheritance propose kiye; results **1865** me publish hue par **1900 tak unrecognised** rahe.',
          '**Pehli baar biology me statistical analysis aur mathematical logic** lagaya. **Large sampling size** → data credible. **Successive generations** (F₁, F₂, F₃…) me inferences confirm kiye → ye **general rules** the, ideas nahi.',
          'Mendel ne **opposing (contrasting) traits** wale characters chune — tall/dwarf, yellow/green seeds.',
          '**True-breeding line** = jisme **continuous self-pollination** ke baad trait **kai generations tak stable** rehta hai (homozygous).',
          'Mendel ne **14 true-breeding pea varieties** chuni, **pairs me** — har pair **sirf ek character ke contrasting traits** me alag. Yani **7 pairs of contrasting characters** (14 ≠ 7 — dono numbers alag cheez hain).',
          'Seven characters (Table 4.1 / Fig 4.1): **stem height** tall/dwarf · **flower colour** violet/white · **flower position** axial/terminal · **pod shape** inflated(full)/constricted · **pod colour** green/yellow · **seed shape** round/wrinkled · **seed colour** yellow/green.',
          '[Extra] Pea kyun: bisexual **self-pollinating** flower (isliye cross ke liye **emasculation** chahiye), chhota life cycle, ek pod me kai seeds, easily distinguishable contrasting traits, pure lines available.',
          '[Extra] **S. Blixt**: Mendel ke 7 genes sirf **4 chromosomes (1, 4, 5, 7)** par hain — do gene chr 1 par, teen chr 4 par, par ek-doosre se kaafi door → isliye Mendel ko **linkage nahi dikha** (NCERT me nahi, module/extra).',
          'Mendel ke experimental design ka logic: agar ek hi character ke do clear contrasting forms ko compare karein, to inheritance pattern ko observe karna easy hota hai. True-breeding parents ka result predictable/stable hota hai, isliye F₁ aur F₂ me jo difference aaye use track kiya ja sakta hai. Self-pollination pea me naturally hoti hai; controlled cross ke liye pollen source ko manage karna padta hai. 14 varieties ka matlab 7 trait-pairs ke dono alternatives — har pair ek character ke liye.',
        ],
        key: ['1856–1863 (7 saal)', '14 true-breeding lines', '7 pairs of contrasting traits', 'Published 1865, rediscovered 1900'],
        trick: '**Seven** chars: **S**eed shape, **S**eed colour, **F**lower colour, **F**lower position, **P**od shape, **P**od colour, **S**tem height. Mendel ne **trichomes, pod length, fruit colour** nahi liye (NEET traps!).',
        alert: 'NEET dono numbers alag-alag poochhta hai: **14 true-breeding varieties** (2020) aur **7 contrasting characters/pairs** (2016, 2020 Re-NEET, 2022).'
      },
      {
        id: 's3', c: '168,85,247', emoji: '🔤', t: 'Step 3 · Genetics ki language — gene, allele, genotype, phenotype, symbols',
        body: [
          'Mendel ne bataya ki kuch **“factors”** parent se offspring ko **gametes** ke through **stable, unchanged** jaate hain. Aaj hum inhe **genes** kehte hain — **units of inheritance**, jinme trait express karne ki **information** hoti hai.',
          '**Alleles** = **contrasting traits** code karne wale genes — **same gene ke slightly different forms** (T aur t).',
          'Symbols: **F₁ me jo trait dikhe uska capital letter, doosre ka small letter** — tall = **T**, dwarf = **t**. (Tall ke liye T aur dwarf ke liye **d** mat lo — pata nahi chalega ki ye ek hi gene ke alleles hain.)',
          '**Homozygous** = dono alleles identical (TT, tt) · **Heterozygous** = dono alleles different (Tt). Pea me height ke pair: **TT, Tt ya tt**.',
          '**Genotype** = genetic makeup (TT, Tt, tt). **Phenotype** = observable/descriptive trait (tall, dwarf). Tt ka phenotype? → tall (TT jaisa).',
          '**Monohybrid** = ek character ke liye heterozygous (Tt); **monohybrid cross** = ek character ke contrasting traits wale parents (TT × tt). **Dihybrid** = do characters ke liye heterozygous (RrYy); **dihybrid cross** = do characters me alag parents.',
          '**P** = parental generation · **F₁ (Filial₁)** = first hybrid generation · **F₂** = F₁ ko self karne se.',
          '[Extra] **Locus** = chromosome par gene ki position (1 locus → 1 gene, ≥2 alleles). **Hemizygous** = jisme gene ka sirf ek allele ho (male me X-linked gene) — dominant/recessive dono express. **Heterosis (hybrid vigour)** = heterozygous offspring ka parents se superior hona; inbreeding se homozygosity → **inbreeding depression**.',
          '[Extra] **Reciprocal cross** = wahi do genotypes, par gametes ke sources ulte (♀A×♂B aur ♀B×♂A). **Back cross** = F₁ × koi bhi parent; **test cross** = F₁/dominant phenotype × **recessive** parent.',
          'Ek simple mental model: gene information ka unit hai; allele usi gene ke alternate version ko kehte hain. Diploid organism me aam taur par homologous chromosomes par ek locus ke do alleles hote hain. Alleles same hon to homozygous, different hon to heterozygous. Genotype combination ko batata hai, phenotype us combination ka observable expression hai; environment bhi kuch phenotypes ko influence kar sakta hai. Isliye genotype aur phenotype related hain, par identical terms nahi.',
        ],
        key: ['Allele = same gene ka form', 'Genotype vs Phenotype', 'Capital = F₁ trait', 'Monohybrid Tt · Dihybrid RrYy'],
        trick: '**Homo** = same (TT) · **Hetero** = different (Tt). **Geno-type** = **g**ene ka **t**ype (andar), **Pheno-type** = **ph**ysical (bahar).',
        alert: 'Allele ≠ gene ka alag gene. **Allele = same locus ke alternative forms**; **alag characters ke genes alleles nahi** hote (T aur R alleles nahi hain).'
      },
      {
        id: 's4', c: '244,63,94', emoji: '🧪', t: 'Step 4 · Monohybrid cross (4.2) — Mendel ka tall × dwarf experiment',
        fig: 'f2', fig2: 'f3',
        body: [
          'Mendel ne **tall × dwarf** pea cross kiya (one gene ka inheritance). Seeds collect kiye, ugaaye → **F₁ (Filial₁ progeny)**.',
          'Cross banane ke steps (Fig 4.2): female parent ke flower se **anthers hatao (emasculation)** → doosre parent ke flower se **pollen transfer (pollination)** → pod/seeds → F₁ plants. [Extra] Emasculation ke baad flower ko **bag** se cover karte hain taaki unwanted pollen na pade.',
          '**Result F₁:** **saare plants tall** — jaise ek parent; **koi dwarf nahi**. Baaki 6 pairs me bhi F₁ hamesha **ek hi parent** jaisa dikha; doosre parent ka trait **gayab**.',
          'Phir **tall F₁ ko self-pollinate** kiya → **F₂ me kuch dwarf nikle**! F₁ me jo trait chhup gaya tha wo wapas aaya.',
          '**F₂ ratio:** **3/4 tall : 1/4 dwarf = 3 : 1**. Baaki traits me bhi F₂ me **3 : 1**.',
          '**No blending:** F₂ ke saare plants ya to **tall** ya **dwarf** — **in-between height nahi**. Parental traits apne original form me wapas aaye.',
          'F₁ aur F₂ dono me contrasting traits kabhi blend nahi hue — ye **blending inheritance ka khandan** hai.',
          'Cross ko sequence me samjho: parental tall aur dwarf plants se gametes bante hain; fertilisation ke baad F₁ hybrids bante hain. F₁ me tallness dikhna dwarf allele ke absent hone ka proof nahi—F₁ genotype me dono alleles present hain, lekin recessive trait express nahi hota. F₁ selfing par alleles ke combinations dobara bante hain aur dwarf phenotype F₂ me aa sakta hai. 3:1 phenotypic ratio ideal Mendelian assumptions me expected hota hai.',
        ],
        key: ['F₁: sab tall', 'F₂: 3 tall : 1 dwarf', 'No blending'],
        trick: '**F₁ = ek hi jaisa, F₂ = 3:1** — ye har dominant-recessive cross ka signature hai.',
        alert: 'F₂ me dwarf **naya trait nahi** hai — F₁ me **hidden** tha (recessive allele F₁ me present tha, express nahi hua).'
      },
      {
        id: 's5', c: '245,158,11', emoji: '🔲', t: 'Step 5 · Punnett square, genotypic vs phenotypic ratio, binomial',
        fig: 'f4', viz: 'punnett',
        body: [
          'Mendel ka model: gamete me **ek hi allele** jaata hai (meiosis me alleles **segregate**). **Random process** → har gamete me T ya t aane ka **50% chance** (crossings se verified).',
          'Fertilisation me pollen ka allele + egg ka allele milta hai → zygote me phir **pair**. TT (tall) ke gametes = **T**; tt (dwarf) ke gametes = **t** → F₁ = **Tt** (hybrid = heterozygous).',
          '**Punnett square** (British geneticist **Reginald C. Punnett**) = genetic cross me **offspring ke saare possible genotypes ki probability** nikalne ka graphical tarika. Possible gametes **top row** aur **left column** me likhte hain; andar ke boxes = combinations.',
          'NCERT ke symbols: **♀ (eggs)** aur **♂ (pollen)**. F₁ (Tt) self → gametes **T aur t equal (1/2 : 1/2)**. Random fertilisation → zygotes **TT, Tt, tt**.',
          '**Genotypic ratio** TT : Tt : tt = **1/4 : 1/2 : 1/4 = 1 : 2 : 1**. **Phenotypic ratio** tall : dwarf = **3 : 1** (3/4 tall = 1/4 TT + 1/2 Tt).',
          'Externally **TT aur Tt me fark nahi** dikhta → sirf phenotype dekh kar genotype nahi bata sakte. Dominance isi liye genotypic (1:2:1) aur phenotypic (3:1) ratio ko alag karta hai.',
          '**Binomial form:** (½T + ½t)² = ¼ TT + ½ Tt + ¼ tt.',
          'Mendel ne F₂ dwarfs ko self kiya → **F₃, F₄ me bhi dwarf hi** → dwarf = **homozygous tt**. (Sawal: tall F₂ ko self karte to? → **TT** se sab tall; **Tt** se 3 tall : 1 dwarf.) [Extra] Tall F₂ me **1/3 TT : 2/3 Tt**.',
          'Punnett square ko probability grid samjho, offspring ka actual census nahi. Har row/column gamete ka possible allele represent karta hai; box me fertilisation ke baad genotype aata hai. Tt × Tt me chaar equally likely combinations TT, Tt, Tt, tt hote hain. Genotype ratio 1:2:1 hai, lekin dominance ke kaaran TT aur Tt dono tall dikhte hain—isi liye phenotype ratio 3:1 banta hai. Ratios large offspring sample ke expected proportions hain.',
        ],
        key: ['3 : 1 phenotypic', '1 : 2 : 1 genotypic', 'Punnett = British, R.C. Punnett', '(½T+½t)²'],
        trick: 'Genotypic **1:2:1**, phenotypic **3:1** — “**1-2-1 andar, 3-1 bahar**”.',
        alert: 'Incomplete dominance / co-dominance me **phenotypic ratio bhi 1:2:1** ho jaata hai (genotypic jaisa) — NEET 2012: “dono ratios 1:2:1 → incomplete dominance”.'
      },
      {
        id: 's6', c: '56,189,248', emoji: '⚖️', t: 'Step 6 · Mendel ke do laws — Dominance aur Segregation',
        body: [
          'Monohybrid cross se Mendel ne **do general rules** diye: **First Law = Law of Dominance**, **Second Law = Law of Segregation**.',
          '**Law of Dominance** (F₁ par based): (i) Characters **discrete units (factors)** se control hote hain. (ii) Factors **pairs me** hote hain. (iii) **Dissimilar pair me ek factor doosre par dominate** karta hai (dominant vs recessive).',
          'Dominance explain karta hai: **F₁ me sirf ek parental character** dikhna, **F₂ me dono** dikhna, aur **3 : 1 ratio**.',
          '**Law of Segregation** (F₂ par based): alleles **blend nahi** hote; dono characters F₂ me **as such** wapas milte hain (F₁ me ek hidden tha). Gamete formation me ek pair ke **factors/alleles segregate** hote hain — **gamete ko pair ke dono me se sirf ek factor** milta hai.',
          '**Homozygous parent → saare gametes similar** (ek type). **Heterozygous parent → do type ke gametes, equal proportion me.**',
          '[Extra] Segregation ko **“Law of purity of gametes”** bhi kehte hain — gamete hamesha “pure” (ek allele wala) hota hai, hybrid nahi.',
          '[Extra] **Segregation universal hai** — incomplete dominance / co-dominance me bhi lagta hai. **Dominance ke exceptions** = incomplete dominance, co-dominance.',
          'Law of Dominance cross ke F₁ observation ko describe karta hai: heterozygote me dominant allele ka trait express hota hai, recessive trait masked rehta hai (complete dominance ke case me). Law of Segregation ka core meiosis hai: allele pair gamete formation ke waqt separate hota hai, so each gamete carries one allele. Fertilisation pair ko restore karta hai. Recessive phenotype ka F₂ me wapas aana segregation ka strong evidence hai; alleles blend nahi hote.',
        ],
        key: ['Law 1 = Dominance (F₁)', 'Law 2 = Segregation (F₂)', 'Gamete = ek allele', 'Segregation = purity of gametes'],
        trick: '**D**ominance = **D**ikhta kaun (F₁ me). **S**egregation = **S**eparate hona (gametes me).',
        alert: 'NEET 2019 (Antirrhinum): “Law of segregation does not apply” = **galat** statement. Incomplete dominance me **dominance fail**, par **segregation sahi**.'
      },
      {
        id: 's7', c: '236,72,153', emoji: '🔍', t: 'Step 7 · Test cross aur back cross — genotype kaise pata kare',
        fig: 'f5', viz: 'punnett',
        body: [
          'Problem: dominant phenotype wale plant (tall F₂) ka genotype **TT hai ya Tt** — dekhkar pata nahi chalta.',
          'Mendel ka solution: us plant ko **recessive parent (dwarf, tt)** se cross kiya — isko **test cross** kaha.',
          '**Definition:** **dominant phenotype wala organism (jiska genotype jaanna hai) × recessive (homozygous recessive) parent** — self-cross ke bajay.',
          'Fig 4.5 (violet W dominant, white w recessive): **WW × ww → sab Ww = sab violet** (unknown = homozygous dominant). **Ww × ww → ½ Ww violet : ½ ww white = 1 : 1** (unknown = heterozygous).',
          '**Tt × tt → 1 Tt : 1 tt** (1:1). **TT × tt → sab Tt.**',
          'Kyun kaam karta hai: recessive parent sirf **t gametes** deta hai, isliye offspring ka phenotype **unknown parent ke gametes** ko seedha dikha deta hai.',
          '**Dihybrid test cross:** RrYy × rryy → **1 : 1 : 1 : 1** (independent assortment). Agar **parental types zyada, recombinants kam** → genes **linked** (NEET 2016).',
          '[Extra] **Back cross** = F₁ ka **kisi bhi parent** se cross (dominant ya recessive). **Test cross = back cross ka special case (recessive parent ke saath).** NEET 2024 match: allele–III, test cross–IV, back cross–I, ploidy–II.',
          'Test cross ka use dominant phenotype ke genotype ko distinguish karne me hai: dominant-looking individual ko homozygous recessive se cross karte hain. Agar unknown TT ho, offspring sab dominant phenotype; agar Tt ho, recessive phenotype offspring me expected hota hai. Back cross ka broader meaning F₁ ko kisi bhi parental genotype se cross karna hai; test cross specifically recessive parent use karta hai. Dono terms ko interchangeable mat samjho.',
        ],
        key: ['Test cross: dominant × recessive', 'Ww × ww → 1:1', 'WW × ww → all dominant', 'Back cross ⊃ test cross'],
        trick: 'Test cross ka partner **hamesha homozygous recessive (tt / bb / ww)** hota hai. Result **1:1** = unknown **heterozygous**; **sab dominant** = unknown **homozygous**.',
        alert: 'NEET 2012: “test cross karte hain **F₂ plant ka genotype** pata karne ke liye” — not “do species ka breeding” aur not “linkage predict karne ko” (wo uska side-use hai).'
      },
      {
        id: 's8', c: '34,197,94', emoji: '🧫', t: 'Step 8 · Dominance kya hai? — enzyme wali explanation (loss of function)',
        link: 'l8',
        body: [
          'Sawal: kuch alleles dominant, kuch recessive kyun? Iske liye samjho **gene karta kya hai**: har gene ek **trait ki information** rakhta hai. Diploid me **har gene ki do copies** (alleles) hoti hain.',
          'Heterozygote me do alleles **alag** ho sakte hain — ek allele me **change (mutation)** aa gaya, jisse uski information badal gayi.',
          'Example: gene jo ek **enzyme** banata hai (substrate S ko transform karne wala). **Normal allele → normal enzyme.** Modified allele teen tarah ka ho sakta hai: **(i) normal/less efficient enzyme, (ii) non-functional enzyme, (iii) koi enzyme nahi**.',
          'Case (i): modified allele **unmodified ke equivalent** → same phenotype (aise **equivalent allele pairs bahut common** hain).',
          'Case (ii)/(iii): enzyme non-functional ya absent → phenotype **sirf unmodified (functioning) allele** par depend karta hai. **Functioning allele = dominant; modified (non-functional) allele = generally recessive.**',
          'Yani **recessive trait = non-functional enzyme ya enzyme ka na banna** (loss of function) ki wajah se dikhta hai.',
          'NCERT ka nishkarsh: **dominance gene ya uske product ki autonomous property nahi hai.** Ye **gene product + phenotype jo hum examine karein** dono par depend karta hai (jab ek hi gene kai phenotypes influence kare).',
          'Pea seed example (starch synthesis, alleles **B, b**): **BB** → starch effectively synthesise → **large starch grains** → seed **round**. **bb** → kam efficient → **small grains** → seed **wrinkled**. **Bb → round** (B dominant) **par starch grains intermediate** → grain size ko phenotype maane to **incomplete dominance**!',
          '[Extra] Wrinkled seed ka molecular karan: **starch branching enzyme (SBE) ka absence** (module).',
          'Dominance ko trait ki ‘strength’ ya allele ki population me commonness na samjho. NCERT enzyme model me functional allele sufficient enzyme bana sakta hai, jisse product/normal phenotype develop hota hai; loss-of-function recessive allele kam ya non-functional enzyme de sakta hai. Heterozygote me ek functional copy enough ho sakti hai, isliye dominant phenotype. Yeh ek explanatory model hai—har gene ka dominance mechanism exactly aisa nahi hota.',
        ],
        key: ['Dominant = functional allele', 'Recessive = non-functional/no enzyme', 'Dominance phenotype-dependent'],
        trick: '“**Recessive = Rota hua (broken) enzyme**” — heterozygote me ek working copy bachi hai to kaam chal jaata hai.',
        alert: 'NEET 2018: “Starch synthesis in pea : Multiple alleles” = **wrongly matched**. Sahi: **pleiotropy / ek gene ke do alleles (B, b)**, multiple alleles nahi.'
      },
      {
        id: 's9', c: '244,63,94', emoji: '🌸', t: 'Step 9 · Incomplete dominance (4.2.2.1) — snapdragon (dog flower)',
        fig: 'f6', viz: 'punnett',
        body: [
          'Jab Mendel ke experiments **doosre plants/traits** par repeat hue, kabhi **F₁ ka phenotype dono parents jaisa nahi tha — beech ka (intermediate)** tha. Isko **incomplete dominance** kehte hain.',
          'Classic example: **dog flower / snapdragon (Antirrhinum sp.)** flower colour. **RR (red) × rr (white) → F₁ = Rr = PINK**.',
          'F₁ ko self karne par **F₂: 1 RR red : 2 Rr pink : 1 rr white.**',
          '**Genotypic ratio normal Mendelian 1:2:1** hi hai, lekin **phenotypic ratio 3:1 se badal kar 1:2:1** ho gaya.',
          'Karan: **R, r par poori tarah dominant nahi** → **Rr ko pink dekh kar RR (red) aur rr (white) se alag pehchana ja sakta hai.**',
          '**Blending nahi:** F₂ me red aur white **wapas** aaye → alleles apni identity nahi khote → **segregation lagta hai**, **dominance nahi**.',
          '[Extra] Aur examples: **Mirabilis jalapa (4 o’clock plant)** flower colour; **Andalusian fowl** (black × splashed-white → blue).',
          'Pea ke starch grain size (Step 8) bhi incomplete dominance ka example hai jab grain size phenotype maana jaye.',
          'Incomplete dominance me heterozygote ka phenotype parental phenotypes ke beech ka hota hai; koi allele complete dominance show nahi karta. Snapdragon me red (RR) × white (rr) se F₁ pink (Rr); F₁ selfing par F₂ red:pink:white = 1:2:1. Yahan phenotype ratio genotype ratio ke saath match karta hai, kyunki teen genotypes teen visibly different phenotypes dete hain. Pink ko blending of alleles nahi kehna—alleles R aur r distinct rehte hain.',
        ],
        key: ['RR × rr → Rr pink', 'F₂ 1 : 2 : 1 (dono ratios)', 'Dominance ❌ · Segregation ✅'],
        trick: 'Incomplete dominance me **F₁ = beech ka (pink)**; **F₂ = 1:2:1**. Phenotype ratio = genotype ratio.',
        alert: 'NEET 2024: **pink (Rr) × red (RR)** → progeny **red + pink (1:1)** — white nahi. NEET 2019: segregation “not apply” = incorrect.'
      },
      {
        id: 's10', c: '168,85,247', emoji: '🩸', t: 'Step 10 · Co-dominance aur multiple alleles (4.2.2.2) — ABO blood groups',
        link: 'l7', viz: 'abo',
        body: [
          '**Co-dominance:** F₁ **dono parents jaisa** — dono alleles **apna-apna** phenotype express karte hain. Example: **ABO blood groups**.',
          'ABO ek hi **gene I** se control hota hai. **RBC plasma membrane** par **sugar polymers** bahar nikle hote hain; sugar ka **kind gene decide** karta hai.',
          'Gene **I ke 3 alleles: Iᴬ, Iᴮ aur i**. **Iᴬ aur Iᴮ sugar ke thode alag forms** banate hain; **allele i koi sugar nahi** banata.',
          'Insaan diploid → **har person ke paas teen me se sirf do alleles**.',
          '**Iᴬ aur Iᴮ, i par completely dominant**: Iᴬ + i → sirf Iᴬ express (i sugar nahi banata); Iᴮ + i → sirf Iᴮ.',
          '**Iᴬ + Iᴮ saath → dono apne sugar express** (co-dominance) → RBC par **A aur B dono type ke sugar** → **AB** group.',
          '3 alleles → **6 genotypes** (IᴬIᴬ, IᴬIᴮ, Iᴬi, IᴮIᴮ, Iᴮi, ii) → **4 phenotypes: A, B, AB, O** (Table 4.2). NCERT ka sawal: “How many phenotypes?” → **4**.',
          '**Multiple alleles** = ek character ko **2 se zyada alleles** govern kar rahe hon. Ek individual me **sirf 2** hote hain, isliye multiple alleles **sirf population studies** me dikhte hain.',
          '[Extra] Blood group ka inheritance = **dominance + co-dominance + multiple alleles** teeno (NEET 2018 ka answer: “Dominance + Co-dominance + Multiple alleles”); polygenic **nahi**, incomplete dominance **nahi**.',
          'Co-dominance me heterozygote dono alleles ke products ko saath express karta hai, kisi ek ko mask nahi kiya jata. ABO system me Iᴬ aur Iᴮ co-dominant hain, aur i recessive hai; ek gene ke multiple alleles population me ho sakte hain, though ek diploid person ke paas us locus par do alleles hi hote hain. Blood group phenotype se possible genotype infer karo, par A aur B dono phenotype alleles ka combined expression AB me hota hai.',
        ],
        key: ['Gene I: Iᴬ, Iᴮ, i', '6 genotypes · 4 phenotypes', 'IᴬIᴮ = AB (co-dominance)', 'Multiple alleles = population level'],
        trick: '**A + B = AB (dono bolte hain)**; **i chup (recessive)**. O group = **ii** (koi sugar nahi).',
        alert: 'NEET 2020: “**IA aur IB saath me same type ka sugar express karte hain**” = **galat** (wo **dono alag** sugar express karte hain).'
      },
      {
        id: 's11', c: '245,158,11', emoji: '🧬', t: 'Step 11 · Pleiotropy (4.5) — ek gene, kai phenotypes',
        link: 'l8',
        body: [
          'Ab tak hum ek gene ka **ek phenotype/trait** par effect dekh rahe the. Kabhi **ek gene multiple phenotypic expressions** dikha sakta hai — aise gene ko **pleiotropic gene** kehte hain.',
          'Mechanism (zyadatar cases me): gene ka effect **metabolic pathways** par hota hai, jo **alag-alag phenotypes** me contribute karte hain.',
          'NCERT example: **Phenylketonuria (PKU)** — gene jo **phenylalanine hydroxylase** enzyme code karta hai uska **single-gene mutation**. Phenotype: **mental retardation** + **hair aur skin pigmentation me kami**.',
          'Pea me: **starch synthesis wala ek gene** (Step 8) → starch grain size, seed shape dono ko influence. [Extra] **Seed coat colour aur flower colour** ek hi gene se regulate hote hain (module).',
          '[Extra] Sickle-cell anaemia bhi pleiotropic: ek β-globin mutation → anaemia, RBC sickling, organ damage, malaria resistance (heterozygote).',
          '**Pleiotropy vs polygenic**: pleiotropy = **1 gene → many traits**; polygenic = **many genes → 1 trait**.',
          'Pleiotropy me ek gene ka effect multiple traits/phenotypic features par padta hai. Gene kisi protein ya pathway ko affect karta hai; woh pathway body ke multiple tissues/functions me use ho sakta hai, isliye ek genetic change se several outcomes nazar aa sakte hain. Yaad rakho: pleiotropy ‘one gene → many effects’ hai; polygenic inheritance iska reverse pattern hai jahan ‘many genes → one trait’.',
        ],
        key: ['1 gene → many traits', 'PKU = best example (NEET)', 'Phenylalanine hydroxylase'],
        trick: '**Pleio = Plenty** (ek gene, plenty of effects). **Poly = Paise ke liye saare gene mil kar ek trait** (many genes → 1 trait).',
        alert: 'NEET 2020 Re-NEET: “The best example for pleiotropy” → **Phenylketonuria** (colour blindness, ABO, skin colour nahi). NEET 2026 match: **PKU = Pleiotropy**.'
      },
      {
        id: 's12', c: '16,185,129', emoji: '📈', t: 'Step 12 · Polygenic inheritance (4.4) — skin colour, height',
        viz: 'poly',
        body: [
          'Mendel ke traits **distinct alternate forms** wale the (purple/white). Par asli duniya me **bahut traits gradient** me hote hain — insaano me sirf “tall ya short” nahi, **height ki poori range**.',
          'Aise traits generally **teen ya zyada genes** se control hote hain → **polygenic traits**. Saath me **environment** ka influence bhi (polygenic inheritance me).',
          'Polygenic trait me **har allele ka contribution phenotype me dikhta hai — effect additive** hota hai.',
          'NCERT example: **human skin colour**. Maano teen genes **A, B, C**; dominant A, B, C = **dark skin**; recessive a, b, c = **light skin**. **AABBCC = sabse dark**, **aabbcc = sabse light**, **3 dominant + 3 recessive = intermediate**. Yani **kitne dominant alleles hain (count)** → skin ki darkness.',
          '[Extra] **AABBCC × aabbcc → F₁ AaBbCc (intermediate)**; F₂ me **7 phenotypic classes** (0 se 6 dominant alleles) = **1 : 6 : 15 : 20 : 15 : 6 : 1 (out of 64)**. n gene pairs → **(2n + 1) phenotypic classes**; extremes ka chance = **(¼)ⁿ** each. Distribution **bell-shaped (continuous variation)**.',
          'Polygenic traits **Mendel ke simple dominant-recessive ratios (3:1, 9:3:3:1) nahi** follow karte — **NEET 2025 ka answer: non-Mendelian inheritance pattern** (options me).',
          '**Examples:** skin colour, height, (eye colour, weight — module).',
          'Polygenic inheritance me ek quantitative trait par multiple genes contribute karte hain, aksar additive effect ke saath. Isliye phenotypes discrete categories ki jagah continuous range me mil sakte hain—jaise skin colour ya height, jisme environment bhi contribution de sakta hai. Ek gene ke dominant/recessive simple 3:1 ratio se aise traits explain nahi hote. More contributing loci generally more possible phenotype combinations create karte hain.',
        ],
        key: ['≥ 3 genes, additive', 'AABBCC darkest · aabbcc lightest', '(2n+1) classes', 'Environment bhi'],
        trick: 'Polygenic = **“count the capital letters”**: jitne capital, utna dark.',
        alert: 'Statement-type sawal (ExamSIDE ke NEET 2024 Re-exam stem ke hisaab se): “Many **alleles** of a single gene → polygenic” **galat**; “polygenic me effect of each allele **additive**” **sahi**. Many alleles of ek gene = **multiple alleles**.'
      },
      {
        id: 's13', c: '244,63,94', emoji: '🎲', t: 'Step 13 · Dihybrid cross (4.3) — RRYY × rryy, 9:3:3:1',
        fig: 'f7', viz: 'punnett',
        body: [
          'Mendel ne aise pea plants bhi cross kiye jo **do characters** me alag the: **yellow + round** seed vs **green + wrinkled** seed.',
          'F₁ me sab **yellow + round** → **yellow dominant (Y)**, **round dominant (R)** — ye **wahi result** jo alag-alag monohybrid crosses me mila tha.',
          'Parents: **RRYY × rryy**; gametes **RY** aur **ry**; F₁ = **RrYy** (round yellow, dihybrid).',
          'F₁ self → F₂ me **yellow : green = 3 : 1** aur **round : wrinkled = 3 : 1** (alag-alag dekhne par monohybrid jaisa).',
          'Dono saath dekhne par F₂ **phenotypic ratio = 9 : 3 : 3 : 1** — **9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green**.',
          '9:3:3:1 ko **(3 round : 1 wrinkled) × (3 yellow : 1 green)** ke product se derive kiya ja sakta hai.',
          'F₁ ke **4 types ke gametes** (♀ me 4, ♂ me 4): **RY, Ry, rY, ry** — har ek **25% = ¼**. Punnett square me **16 boxes**.',
          '**9 genotypes** aur **4 phenotypes**. **Genotypic ratio ≠ 9:3:3:1** — wo hai **1 : 2 : 1 : 2 : 4 : 2 : 1 : 2 : 1** (RRYY 1, RRYy 2, RrYY 2, RrYy 4, RRyy 1, Rryy 2, rrYY 1, rrYy 2, rryy 1).',
          '**Parental types:** round yellow (9) + wrinkled green (1). **Recombinants (naye combinations):** round green (3) + wrinkled yellow (3).',
          'Dihybrid cross do characters ko ek hi cross me track karta hai. RRYY × rryy parents se F₁ RrYy banta hai. Agar genes independently assort karein aur complete dominance ho, F₁ chaar gamete types (RY, Ry, rY, ry) equal probability se banata hai. F₁ self-cross ke 16 combinations phenotype groups me 9:3:3:1 ratio dete hain. Is ratio ki conditions important hain; linkage ya different dominance patterns se expected ratio change ho sakta hai.',
        ],
        key: ['9 : 3 : 3 : 1', '16 boxes · 9 genotypes · 4 phenotypes', '4 gametes × ¼', 'New: round green & wrinkled yellow'],
        trick: 'Dihybrid = **do monohybrid ka product**: (3:1)² = 9:3:3:1. Genotype: (1:2:1)² = 1:2:1:2:4:2:1:2:1.',
        alert: 'NCERT ka sawal: “Is genotypic ratio also 9:3:3:1?” → **Nahi** (1:2:1:2:4:2:1:2:1). NEET 2022: **yellow + inflated pod** (G g, I i) F₂ me = **3/16 = 18.75%**.'
      },
      {
        id: 's14', c: '56,189,248', emoji: '🔀', t: 'Step 14 · Law of Independent Assortment (4.3.1) + probability shortcuts',
        fig: 'f9', viz: 'seg3d',
        body: [
          '**Law of Independent Assortment (Mendel ka 3rd law):** “jab do pairs of traits ek hybrid me combine hote hain, **ek pair ka segregation doosre pair ke segregation se independent** hota hai.”',
          'Gametes me kaise: R aur r **50:50** alag hote hain; Y aur y **50:50** — ye dono **independent**. Isliye **r-wale gametes me 50% Y, 50% y** aur **R-wale me bhi 50% Y, 50% y**.',
          'Isliye **4 gamete types (RY, Ry, rY, ry), har ek 25%** — 4 pollen types, 4 egg types.',
          'Cytological basis (Fig 4.9): **Meiosis I (metaphase/anaphase)** me do homologous pairs **plate par independent orientation** lete hain — **Possibility I vs II** — isliye alag combos (orange+green ya orange+red).',
          'Ye **tab sach hai jab genes alag chromosomes par ya same chromosome par kaafi door hon**. Same chromosome par paas-paas ho to **linkage** (Step 16).',
          '[Extra] **Quick formulas (n = heterozygous gene pairs, independent):** gamete types **2ⁿ** · F₂ genotypes **3ⁿ** · F₂ phenotypes **2ⁿ** (complete dominance) · F₂ combinations **4ⁿ** · test-cross classes **2ⁿ**.',
          '**NCERT Q3:** 4 loci heterozygous → **2⁴ = 16 gamete types**. AaBbCc → 8 gametes; AABbCC → **2** (sirf Bb heterozygous).',
          '[Extra] **Product rule:** independent events ki probability **multiply**; **sum rule:** mutually exclusive outcomes **add**. TtYy × Ttyy me **tall green = ¾ × ½ = 3/8**.',
          'Independent assortment ka matlab ek gene-pair ke alleles ka gamete me segregation doosre gene-pair se independent ho—yeh un genes ke liye applicable hai jo linked nahi hain (ya sufficiently unlinked behave karte hain). Probability ko multiply tab karte hain jab events independent hon; separate probabilities ko add karte hain jab mutually exclusive outcomes ka total chahiye. Dihybrid gamete probability me har allele ka selection 1/2, so combination 1/2 × 1/2 = 1/4.',
        ],
        key: ['2ⁿ gametes · 3ⁿ genotypes · 2ⁿ phenotypes', 'Independent = alag chromosome/door', 'Meiosis I orientation'],
        trick: 'Heterozygous gene pairs gino (n) → **gametes 2ⁿ**. Homozygous pair gametes **nahi badhata**.',
        alert: 'Independent assortment **sirf non-linked** genes par — NEET 2022 A-R: Assertion (close genes par independent assortment fail) sahi, par Reason “closely located genes assort independently” **galat**.'
      },
      {
        id: 's15', c: '168,85,247', emoji: '🔬', t: 'Step 15 · Chromosomal theory of inheritance (4.3.2) — Sutton & Boveri → Morgan',
        fig: 'f8', fig2: 'f9', viz: 'seg3d', link: 'l2',
        body: [
          'Mendel ne **1865** me publish kiya par **1900 tak unrecognised** — 4 karan: (1) **communication** aasan nahi tha, wide publicity nahi; (2) **genes ko stable discrete units** maanna — contemporaries ke liye **continuous variation** ka explanation nahi tha; (3) **mathematics se biology explain** karna naya tha; (4) **physical proof nahi** — genes kya hain ye bata nahi paye.',
          '**1900:** **de Vries, Correns, von Tschermak** ne **independently** Mendel ke results rediscover kiye. Microscopy se **cell division** dikhne lagi → nucleus me **chromosomes** (“coloured bodies”, staining se) double aur divide hote dikhe. **1902 tak meiosis me chromosome movement** worked out.',
          '**Walter Sutton aur Theodor Boveri**: **chromosomes ka behaviour genes ke parallel** hai → chromosome movement se **Mendel’s laws explain** kiye. Sutton ne chromosomal segregation + Mendelian principles jod kar **“chromosomal theory of inheritance”** naam diya.',
          'Key facts: **chromosomes aur genes dono pairs me**; gene ke **do alleles homologous chromosomes ki homologous sites** par.',
          'Table 4.3: **pairs me hona · gamete me ek hi (segregation) · ek pair doosre se independent** — chromosomes aur genes **dono** ke liye same. NCERT ka sawal “column A ya B chromosome?” → **table se bata nahi sakte, kyunki dono identical behave** karte hain — yahi Sutton–Boveri ka parallelism!',
          '**Experimental verification: Thomas Hunt Morgan + colleagues**, **Drosophila melanogaster** par → sexual reproduction ki variation ka basis samjha.',
          'Drosophila kyun: **simple synthetic medium** me ugta hai; **life cycle ~2 hafte**; **ek mating se bahut progeny**; **male-female clearly alag**; **kai hereditary variations** low-power microscope se dikhti hain.',
          'Fig 4.8: 4 chromosomes wali cell me meiosis → G₁, G₂, bivalent, meiosis I/II anaphase, germ cells. **Fig 4.9: Possibility I / II** (Table 4.3 aur Independent assortment).',
          'Chromosomal theory ne Mendelian factors ko chromosome behaviour se connect kiya: genes chromosomes par located hote hain; homologous chromosomes pairing/separation gamete formation me allele segregation ko explain karti hai. Sutton aur Boveri ne conceptual theory develop ki, Morgan aur colleagues ne Drosophila experiments se evidence/verification diya. Theory aur experimental verification ko alag roles me yaad rakho. Meiosis chromosome movement ka central bridge hai.',
        ],
        key: ['Sutton–Boveri = theory', 'Morgan = experimental verification', 'de Vries·Correns·Tschermak (1900)', 'Drosophila: 2 weeks life cycle'],
        trick: 'Theory **propose** = **S**utton & **B**overi (SB). **Prove/verify** = **M**organ. “**SB ne socha, Morgan ne dikhaya**.”',
        alert: 'NEET repeat: “**Chromosomal theory proposed by**” = **Sutton & Boveri** (not Morgan, not Mendel); “**Experimental verification by**” = **Morgan**. NEET 2017: “**Linkage and recombination discovered by Sutton**” = galat (Morgan).'
      },
      {
        id: 's16', c: '244,63,94', emoji: '🔗', t: 'Step 16 · Linkage aur recombination (4.3.3) — Morgan, Sturtevant, gene maps',
        fig: 'f10', fig2: 'f11', viz: 'link3d', link: 'l2',
        body: [
          'Morgan ne Drosophila me kai **dihybrid crosses** kiye (Mendel ke pea jaise) — **sex-linked genes** study karne ke liye. Example: **yellow-bodied, white-eyed ♀ × brown-bodied, red-eyed ♂**, phir F₁ intercross.',
          '**Observation:** dono genes **independently segregate nahi hue**; F₂ ratio **9:3:3:1 se bahut deviate**.',
          'Genes **X chromosome** par the. Jab do genes **same chromosome par** ho to **parental gene combinations non-parental se bahut zyada** milte hain.',
          'Morgan ne is **physical association** ko **linkage** kaha, aur **non-parental gene combinations banna = recombination**.',
          '**Kuch genes tightly linked (recombination bahut kam), kuch loosely linked (zyada).** **y–w = 1.3%** recombination (tightly linked); **w–m (miniature wing) = 37.2%** (loosely). Fig 4.11: Cross A parental 98.7% / recombinant 1.3%; Cross B parental 62.8% / recombinant 37.2%.',
          '**Alfred Sturtevant** (Morgan ka student) ne **recombination frequency ko genes ke beech distance ka measure** maana aur **gene positions “map”** kiye. Aaj **genetic maps** whole-genome sequencing (jaise **Human Genome Project**) ka **starting point**.',
          '[Extra] **1% recombination = 1 map unit = 1 centiMorgan (cM)** (NEET 2019). **Observed recombination 50% se zyada nahi hoti** (50% = independent assortment jaisa). **Tightly linked → recombination bahut kam, parental bahut zyada** (AIPMT 2013: “50% recombination wale genes tightly linked hain” = galat).',
          '[Extra] **Crossing over** = homologous (non-sister) chromatids ke beech segment exchange, **pachytene (prophase I)** me; enzyme **recombinase** (NEET 2022 Ph-2). **Linkage group** = ek chromosome ke saare linked genes → linkage groups = **haploid chromosome number**.',
          '[Extra] **Term “linkage” Morgan ne coin kiya** (NEET/AIPMT 2015). Bateson & Punnett ne sweet pea me pehle abnormal ratios dekhe (coupling/repulsion).',
          'Linked genes same chromosome par located hote hain, isliye parental combinations often more frequently inherit hote hain. Crossing over meiosis me non-parental combinations (recombinants) create kar sakta hai. Genes jitne close, crossover ke beech me aane ki probability generally utni low; distance badhne par recombination frequency usually badhti hai. Sturtevant ne recombination frequency ko genetic mapping ke liye use kiya. Recombination frequency 50% se zyada ko map distance ki tarah interpret nahi karte.',
        ],
        key: ['y–w 1.3% (tight)', 'w–m 37.2% (loose)', '1% = 1 cM', 'Sturtevant = mapping', 'Linkage → parental > recombinant'],
        trick: '**Linkage = chipka hua**; paas = kam recombination, door = zyada. Gene order nikalne ke liye **sabse bada %** = **dono ends**.',
        alert: 'NEET 2022: a–c 5%, b–c 15%, b–d 9%, a–b 20%, c–d 24%, a–d 29% → order **a, c, b, d**. Widget me khud try karo (“Gene mapper”).'
      },
      {
        id: 's17', c: '56,189,248', emoji: '♂️♀️', t: 'Step 17 · Sex determination (4.6) — XO, XY, ZW, heterogamety',
        fig: 'f12', viz: 'sex3d', link: 'l9',
        body: [
          'Sex determination ka initial clue **insects** ke cytological observations se mila. **Henking (1891)** ne kuch insects me spermatogenesis me ek **nuclear structure** trace kiya jo **50% sperms ko mila, 50% ko nahi** — naam diya **“X body”**; significance samajh nahi paya. Baad me pata chala wo ek **chromosome** hai → **X-chromosome**.',
          '**XO type** (zyadatar insects): **saare eggs me ek extra X** (autosomes ke alawa); **kuch sperms me X, kuch me nahi**. **X-wale sperm + egg → female; bina X wale sperm + egg → male.** Male aur female me **chromosome number equal nahi**.',
          '**Grasshopper = XO type**: **male me sirf ek X (XO)**, **female me XX**. Sex chromosome = X; baaki **autosomes**.',
          '**XY type** (kai insects aur mammals incl. man, **Drosophila**): male aur female me **same chromosome number**. **Male = autosomes + XY** (Y chhota); **female = autosomes + XX**.',
          'XO aur XY dono me **male do alag gametes** banata hai → **male heterogamety**.',
          '**Birds (ZW type):** **female = ZW**, **male = ZZ** (autosomes + ). **Female do type ke gametes** (Z-wale, W-wale) banati hai → **female heterogamety**. Total chromosomes male-female me same.',
          'NCERT ka sawal: birds me **sperm ya egg** sex decide karta hai? → **Egg (female ka gamete)**.',
          '[Extra] **Chromosome counts (NEET 2026):** grasshopper species me **23 aur 24 chromosome wale members → males (XO = 23) aur females (XX = 24)**.',
          '[Extra] Drosophila me sex **X : autosome ratio** (Bridges) se; humans me **Y ka SRY/TDF** male development start karta hai (NCERT me nahi).',
          'Sex determination systems ko chromosome composition se samjho, organism ke naam ratne se pehle. XO system me ek sex XX aur doosra X0 hota hai; XY me XX versus XY; ZW system me ZZ versus ZW. Heterogametic sex do type ke sex-chromosome gametes banata hai; homogametic sex ek type. Notation me 0 ka matlab second sex chromosome absent, not zero autosomes.',
        ],
        key: ['Henking X body 1891', 'XO: grasshopper', 'XY: human, Drosophila', 'ZW: birds (♀ heterogametic)', 'Male heterogamety vs female'],
        trick: '**ZW = “Z”aroor “W”oman heterogametic** → birds me female ZW. **Mammals me male XY.**',
        alert: 'NEET 2019: “domesticated fowls me **sex of progeny sperm** par depend” = **galat** (egg par depend — female heterogametic).'
      },
      {
        id: 's18', c: '245,158,11', emoji: '🐝', t: 'Step 18 · Humans me sex determination (4.6.1) aur honey bee (4.6.2)',
        fig: 'f13', viz: 'sex3d', link: 'l9',
        body: [
          'Humans me **XY type**: **23 pairs me se 22 pairs autosomes** (male-female same). **Female = XX; male = XY.**',
          '**Spermatogenesis** me **50% sperm X wale**, **50% Y wale**. **Female sirf ek type ka ovum (X)**.',
          'Ovum + **X sperm → XX → girl**; ovum + **Y sperm → XY → boy**. Isliye **bachche ka sex father ke sperm** se decide hota hai; **har pregnancy me 50% boy/50% girl**.',
          'NCERT ka social note: samaj me **ladki paida karne ka dosh mahila par** lagaya jaata hai aur unhe ostracise kiya jaata hai — ye **galat dhaarna** hai, biologically **sperm** responsible hai.',
          '**Honey bee = haplodiploid system:** **number of chromosome sets** par sex depend. **Fertilised egg (sperm + egg) → female (queen ya worker, diploid, 2n = 32).** **Unfertilised egg → male drone, by parthenogenesis, haploid n = 16.**',
          '**Drone ki khaas baatein:** **sperms mitosis se** banata hai (haploid hai → meiosis ho nahi sakta). **Father nahi hota** → **sons nahi ho sakte**, par **grandfather hota hai aur grandsons ho sakte hain**. Fig 4.13: queen (32) meiosis → 16 eggs; drone (16) mitosis → 16 sperm; fertilised → female 32; unfertilised → male 16.',
          '**NEET 2026 (3 May):** honey bee statements — “A fertilised → female; B unfertilised → male parthenogenesis; C male has half chromosomes; **D males produce sperms by meiosis ❌**; E haplodiploid” → **A, B, C, E sahi**. NEET 2026 (cancelled paper) ka Q: “kis animal me haploid cells mitosis se gametes banate hain?” → **male honey bee**.',
          'Human XY system me egg typically X carry karta hai, sperm X ya Y carry kar sakta hai; fertilisation par XX ya XY zygote possibilities banti hain. Honey bee haplodiploidy me fertilised eggs diploid females (queen/worker), unfertilised eggs haploid males (drones) develop karte hain. Honey bee ka mechanism XY jaisa nahi—male ka haploid hona key difference hai. Environmental/social conditions may influence female caste development, while ploidy links to sex.',
        ],
        key: ['Sperm decides sex in humans', '22 autosome pairs + XX/XY', 'Bee: ♀ 32 · ♂ 16', 'Drone sperm = mitosis'],
        trick: '**Drone**: no father, has grandfather. **Fertilised = female, unfertilised = male.**',
        alert: 'Haplodiploid ≠ “male heterogametic”. Honey bee me **XY/ZW chromosome hi nahi**, sex = **ploidy**.'
      },
      {
        id: 's19', c: '16,185,129', emoji: '⚡', t: 'Step 19 · Mutation (4.7) — point mutation, frame-shift, mutagens',
        viz: 'sickle', link: 'l1',
        body: [
          '**Mutation** = **DNA sequence me alteration** → **genotype aur phenotype** dono me change. **Recombination ke saath mutation DNA me variation** ka doosra source hai. [Extra] Mutation = **ultimate source of new alleles**.',
          'Har **chromatid me ek DNA helix** continuous chalta hai (highly supercoiled; Ch 5). Isliye DNA ke **segment ki loss (deletion)** ya **gain (insertion/duplication)** → **chromosome me alteration** → **chromosomal aberrations** (genes chromosomes par hain). **Cancer cells me chromosomal aberrations common**.',
          '**Point mutation** = **DNA me single base pair ka change.** Classic example: **sickle-cell anaemia**.',
          '**Deletions aur insertions of base pairs → frame-shift mutations** (Ch 5).',
          '**Mutagens** = mutations induce karne wale **chemical aur physical factors**. **UV radiation** ek mutagen hai. [Extra] gamma rays, X-rays, nitrous acid, mustard gas, etc.',
          'NCERT: mutation ka mechanism is level se bahar.',
          '[Extra] Mutations: **germ-line** (gametes → inheritable) vs **somatic** (nahi). **Substitution** = point; silent / missense / nonsense (Ch 5 ke liye).',
          'Mutation genetic material me heritable change hai; gene-level change DNA sequence ko affect kar sakta hai. Point mutation ek base pair change; insertion/deletion coding sequence me reading frame shift kar sakti hai jab change three-base multiple na ho. Mutation spontaneous bhi ho sakti hai aur mutagens se induced bhi. Mutation ko automatically harmful mat maan-na: effect neutral, harmful ya rarely beneficial ho sakta hai, depending on context.',
        ],
        key: ['Point = single base pair', 'Deletion/insertion → frame-shift', 'UV = mutagen', 'Cancer: chromosomal aberrations'],
        trick: '**Point** = **1** base. **Frame-shift** = base **add/delete** (3 ke multiple nahi).',
        alert: 'NEET 2012: “**single base pair change mutation nahi karta**” = **galat** statement (wo point mutation hai).'
      },
      {
        id: 's20', c: '56,189,248', emoji: '🌳', t: 'Step 20 · Pedigree analysis (4.8.1) — symbols aur patterns padhna',
        fig: 'f14', fig2: 'f15', viz: 'pedigree', link: 'l4',
        body: [
          'Mendelian disorders ka idea sadiyon se tha (families me heritable features). Mendel ke rediscovery ke baad **human traits ka inheritance pattern analyse** karna shuru hua.',
          'Humans me **control crosses nahi ho sakte** → **family history study** ek alternative.',
          '**Pedigree analysis** = family ki **kai generations** me kisi trait ka analysis; trait ka inheritance **family tree** me dikhaya jaata hai. **Human genetics ka strong tool** — specific trait/abnormality/disease ka inheritance trace karna.',
          'Symbols (Fig 4.13 pedigree): **square = male · circle = female · diamond = sex unspecified · filled = affected · horizontal line = mating · double line = mating between relatives (consanguineous) · parents upar, children neeche (birth order left→right) · filled child = affected · diamond with number = unaffected offspring ki sankhya.**',
          'Fig 4.14: **(a) autosomal dominant** (e.g. **myotonic dystrophy**) · **(b) autosomal recessive** (e.g. **sickle-cell anaemia**).',
          'Pedigree se **dominant ya recessive** trait samajh aata hai; **autosome ya sex-chromosome-linked** bhi. NCERT: “Discuss with your teacher and design pedigrees for autosome-linked aur sex-linked characters.”',
          '[Extra] **Decision rules:** **do unaffected parents → affected child ⇒ recessive.** **Affected child ke har affected ka koi parent affected, trait har generation me ⇒ dominant.** **Mostly males affected, mother carrier se, father-to-son nahi ⇒ X-linked recessive.** **Affected father → saari daughters affected ⇒ X-linked dominant.** **Consanguineous mating** → rare **recessive** disorders ka chance zyada.',
          '[Extra] **Importance (NEET 2013):** inheritance mode, carriers ki pehchaan, genetic counselling aur risk estimation. Galat statement: “**ye batata hai ki disease kis individual ko kab hogi (certain prediction)**”.',
          'Pedigree family tree ke standardized symbols ke through trait inheritance ko trace karta hai. Generations ko rows aur individuals ko symbols se show kiya jata hai; affected/unaffected status fill/open symbol se. Pattern identify karte waqt dekho trait generations skip karta hai ya nahi, male/female me frequency, father-to-son transmission, and affected parents ke offspring. Pedigree evidence probability-based inference deta hai; incomplete family data me genotype certainty limited ho sakti hai.',
        ],
        key: ['Square ♂ · circle ♀', 'Filled = affected', 'Double line = consanguineous', 'Pedigree = human “control cross”'],
        trick: '**Skip generation + unaffected parents ⇒ Recessive.** **Har generation + affected parent ⇒ Dominant.**',
        alert: 'NEET 2023: **consanguineous mating** ka symbol = **double line** (single line = ordinary mating).'
      },
      {
        id: 's21', c: '244,63,94', emoji: '🩹', t: 'Step 21 · Mendelian disorders (4.8.2) — I: X-linked (haemophilia, colour blindness)',
        viz: 'xlink', link: 'l7',
        body: [
          'Genetic disorders 2 categories me: **Mendelian disorders** (single-gene mutation; Mendel ke principles jaise transmit; **pedigree** se trace) aur **chromosomal disorders**.',
          'Common Mendelian disorders: **Haemophilia, Cystic fibrosis, Sickle-cell anaemia, Colour blindness, Phenylketonuria, Thalassemia** etc. Ye **dominant ya recessive** ho sakte hain; **autosome ya sex chromosome** se linked.',
          '**Colour blindness:** **sex-linked recessive**; red ya green **cone** me defect → **red-green ko alag nahi** kar paate. **X chromosome ke genes me mutation.** **~8% males, ~0.4% females.** Karan: male me **ek X**, female me **do X** (recessive dusre normal X se suppress).',
          '**Colour-blind boy ka chance:** **carrier mother ka son → 50% colour-blind.** Mother khud colour-blind nahi (recessive suppressed). **Daughter normally colour-blind nahi**, jab tak **mother carrier aur father colour-blind** na ho.',
          '**Haemophilia:** **X-linked recessive**; **blood clotting cascade ka ek single protein** affected → **simple cut se non-stop bleeding**. **Carrier female → sons ko pass** kar sakti hai. **Female haemophilic hona bahut rare** — maa kam se kam carrier + **father haemophilic** (jo later stage tak survive nahi karta). **Queen Victoria** carrier thi — pedigree me kai haemophilic descendants.',
          '**X-linked recessive trait: carrier female → male progeny me transmission** (crisscross inheritance: nana → nati → nana ka naati).',
          '[Extra] **X-linked probabilities:** **normal ♂ × carrier ♀ → ½ sons affected, ½ daughters carrier, 0 daughters affected.** **Affected ♂ × normal ♀ → sab sons normal, sab daughters carrier.** **Affected ♂ × carrier ♀ → ½ sons affected, ½ daughters affected, ½ carrier.** **Affected ♀ × normal ♂ → sab sons affected, sab daughters carrier.**',
          '[Extra] **Haemophilia A = factor VIII, B (Christmas disease) = factor IX** deficiency.',
          'X-linked recessive trait me males ke paas single X chromosome hone ke kaaran ek recessive allele bhi phenotype dikha sakta hai (hemizygous). Father apna X sons ko nahi deta—sons ko Y; father ka X daughters ko milta hai. Carrier mother se sons affected ho sakte hain aur daughters carrier ho sakti hain, depending on paternal allele. Haemophilia/colour blindness examples me inheritance direction ko pedigree se carefully trace karo.',
        ],
        key: ['XLR: males zyada', 'Colour blind: 8% ♂, 0.4% ♀', 'Carrier ♀ → sons', 'Queen Victoria'],
        trick: '“**Father → son = Y only**; son ka X **hamesha mother** se.” (father ne beta ko X-linked gene nahi diya.)',
        alert: 'NEET 2016: colour-blind ♂ × homozygous normal ♀ → **son colour-blind probability = 0**. NEET 2022: colour-blind ♀ × colour-blind ♂ → **100%** progeny affected.'
      },
      {
        id: 's22', c: '168,85,247', emoji: '🧫', t: 'Step 22 · Mendelian disorders — II: Sickle-cell, PKU, Thalassemia',
        fig: 'f16', viz: 'sickle', link: 'l1',
        body: [
          '**Sickle-cell anaemia:** **autosome-linked recessive** trait; **dono parents carrier (heterozygous)** hon to offspring me. Gene ke do alleles **HbA aur HbS**; teen genotypes me se **sirf HbS HbS** diseased. **HbA HbS = carrier** (apparently unaffected, **sickle-cell trait**); transmission chance **50%**.',
          '**Defect:** β-globin chain ke **6th position par Glutamic acid (Glu) → Valine (Val)**; karan **single base substitution at 6th codon: GAG → GUG** (DNA: CTC → CAC). Fig 4.15.',
          'Mutant Hb **low oxygen tension me polymerise** → RBC **biconcave disc se elongated sickle shape**. [Extra] chromosome **11** (HBB).',
          '**Phenylketonuria:** **autosomal recessive** **inborn error of metabolism**; **enzyme missing jo phenylalanine → tyrosine** banata hai. Phenylalanine accumulate → **phenylpyruvic acid + derivatives**; **brain me jama → mental retardation**; **urine se excrete** (kidney absorption poor).',
          '**Thalassemia:** **autosome-linked recessive blood disease**; dono carrier parents. **Mutation ya deletion** → **globin chains (α aur β) ke synthesis rate me kami** → abnormal haemoglobin → **anaemia**.',
          '**α-thalassemia:** **HBA1 + HBA2** (closely linked, **chromosome 16**, har parent se) — **4 genes** me se jitne zyada affected, utna kam α-globin. **β-thalassemia:** single gene **HBB**, **chromosome 11**, dono copies ke mutation se.',
          '**Thalassemia vs sickle cell:** thalassemia = **quantitative** problem (globin **kam** banta); sickle cell = **qualitative** problem (galat/incorrectly functioning globin).',
          '**Myotonic dystrophy** = **autosomal dominant** (Fig 4.14a example). **Cystic fibrosis** = autosomal recessive [Extra].',
          '[Extra] **Heterozygote advantage:** sickle-cell trait **malaria se partial protection** → Africa me allele eliminate nahi hua (AIPMT 2006). Both parents carrier → **25% affected, 50% carrier, 25% normal**.',
          'Sickle-cell anaemia beta-globin gene me point substitution se related hai; altered haemoglobin under low oxygen conditions polymerise kar sakta hai, RBC shape/function affect hota hai. PKU metabolic pathway enzyme deficiency se phenylalanine processing impaired hoti hai. Thalassemia globin-chain synthesis ki reduced/absent production se linked hai. In examples me mutation type, affected protein/pathway, aur inheritance pattern ko alag-alag map karo—sirf disease name memorize karna enough nahi.',
        ],
        key: ['HbS: Glu→Val (6th), GAG→GUG', 'Sickle: qualitative', 'Thal: quantitative', 'α: chr 16 (HBA1, HBA2) · β: chr 11 (HBB)'],
        trick: 'Autosomal recessive: **PKU, Sickle, Thalassemia, Cystic fibrosis**. X-linked recessive: **Haemophilia, Colour blindness**. Autosomal dominant: **Myotonic dystrophy**.',
        alert: 'NEET 2022 Ph-2: “Sickle cell aur haemophilia **autosomal dominant**” = galat. NEET 2020 match: **Sickle cell = autosomal recessive, chr 11** sahi.'
      },
      {
        id: 's23', c: '244,63,94', emoji: '🧩', t: 'Step 23 · Chromosomal disorders (4.8.3) — aneuploidy, polyploidy, Down, Klinefelter, Turner',
        fig: 'f17', fig2: 'f18', viz: 'nondis', link: 'l2',
        body: [
          '**Chromosomal disorders** = chromosomes ki **absence, excess ya abnormal arrangement**.',
          '**Aneuploidy** = **cell division me chromatids ke segregation ki failure (non-disjunction)** se **ek ya zyada chromosomes ka gain/loss**. **Trisomy** = ek extra copy; **monosomy** = ek chromosome kam.',
          '**Polyploidy** = **telophase ke baad cytokinesis fail** → **poore chromosome set** ka increase (3n, 4n…). **Plants me common.** NEET 2016: telophase me **cell plate nahi banta, chromosome zyada** → **polyploidy**.',
          'Normal human cell: **46 (23 pairs)** = **22 autosome pairs + 1 sex-chromosome pair**.',
          '**Down’s syndrome:** **trisomy 21** (extra chromosome 21) → **47 chromosomes**. **Langdon Down (1866)** ne describe kiya. **Features:** short stature, **small round head**, **furrowed tongue, partially open mouth**, **broad palm with palm crease**, **physical, psychomotor, mental development retarded**; (figure: flat back of head, broad flat face, many loops on fingertips, congenital heart disease).',
          '**Klinefelter’s syndrome:** **extra X** → **47, XXY**. **Overall masculine development**, par **gynaecomastia (feminine development)**; **sterile**. Fig 4.17a: tall, feminised character.',
          '**Turner’s syndrome:** **ek X absent → 45, X0**; females; **sterile (ovaries rudimentary)**, **secondary sexual characters absent**; short stature (Fig 4.17b).',
          '[Extra] **Triple-X (XXX)** — extra X ovum ke non-disjunction se (AIPMT 2015: “abnormal ova in mother”); **Cri-du-chat** = deletion of short arm of chromosome 5. Karyotype se in disorders ko study karte hain. Edward = trisomy 18, Patau = trisomy 13.',
          'Chromosomal disorders chromosome number/structure ke changes se arise karte hain. Aneuploidy me specific chromosome ka gain/loss (e.g. trisomy/monosomy); polyploidy me complete chromosome sets increase hote hain. Down syndrome = chromosome 21 trisomy; Klinefelter = XXY; Turner = XO. Karyotype notation ko read karte waqt total chromosome count aur sex chromosomes dono check karo. Meiotic nondisjunction chromosome separation failure ka common basis hai.',
        ],
        key: ['Down: 47 (21)', 'Klinefelter: 47 XXY', 'Turner: 45 X0', 'Aneuploidy vs polyploidy'],
        trick: '**Klinefelter = Kuch Khaas (XXY): sterile male + gynaecomastia.** **Turner = Tiny (short), sterile female, 45.**',
        alert: 'NEET Re-2026: “Down’s syndrome **absence of X**, Turner’s **extra chromosome**” — dono statements **ulte** (galat). NEET 2023: **broad palm + single crease → Down’s**.'
      },
      {
        id: 's24', c: '34,197,94', emoji: '🧮', t: 'Step 24 · Problem-solving toolkit — NEET calculation ka system',
        viz: 'xlink',
        body: [
          '**Rule 1 (parents’ genotype dhoondo):** phenotype → possible genotype. Hidden clue: **kisi bachche ka recessive phenotype** ⇒ **dono parents me recessive allele**.',
          '**Rule 2 (gametes):** har parent ke **gametes likho** (heterozygous gene pair = 2 type). **Punnett** ya **forked-line** (product rule).',
          '**Rule 3 (ABO):** child **O (ii)** ⇒ dono parents me **i** allele. **AB parent × O parent** ⇒ children sirf **A ya B**, **AB aur O kabhi nahi**. A × B (IAi × IBi) ⇒ **A, B, AB, O sab possible**.',
          '**Rule 4 (X-linked):** son ka **X mother se**, **Y father se**. Daughter **ek X father se**. Female ka X-linked disease ⇒ **dono X affected**.',
          '**Rule 5 (carrier probability):** dono carriers ⇒ **¼ affected, ½ carrier, ¼ normal**. **Normal-looking** child ka carrier hone ka chance = **2/3**.',
          '**Rule 6 (linked genes):** test cross me **parental zyada** ⇒ linked. **Recombination % = recombinants ÷ total × 100**; distance **cM = %**.',
          '**Rule 7 (dihybrid):** har gene alag solve karo, **multiply**: TtYy × Ttyy → tall ¾, yy ½ ⇒ tall green = **3/8**.',
          '**Rule 8 (gene order):** sabse bada % = **dono ends**; baaki ko beech me fit karo.',
          '**Rule 9 (pedigree):** pehle **autosomal ya X-linked**, phir **dominant ya recessive** decide karo.',
          'NEET genetics problem ka repeatable workflow: (1) trait(s) and dominance identify; (2) parental genotype write; (3) gametes list—each gamete gets one allele per gene; (4) combine using Punnett square or probability; (5) count genotype classes; (6) phenotype me map; (7) ratio/probability simplify; (8) sanity-check total probabilities = 1 and offspring ratios sum to total. Pedigree/sex-linked questions me parental sex and chromosome transmission explicitly note karo.',
        ],
        key: ['Recessive child ⇒ both carry', 'Product rule ⇒ multiply', 'Son’s X = mother’s', 'Carrier risk ¼'],
        trick: '**P-G-P**: Phenotype → Genotype → Probability.',
        alert: 'Probability sawal me **“normal-looking bachche ka carrier chance 2/3”** aur **“first child daughter / son”** jaisi conditions dhyan se padho (NEET 2012: daughter of normal-visioned father ⇒ **0%**).'
      }
    ],
    figs: [
      { id: 'f1', src: 'ncert/b12c4-fig4-1.jpg', t: 'Fig 4.1 · Mendel ke 7 pairs of contrasting traits', cap: 'Seed shape round/wrinkled · seed colour yellow/green · flower colour violet/white · pod shape full/constricted · pod colour green/yellow · flower position axial/terminal · stem height tall/dwarf. Pehla = dominant, doosra = recessive.', c: '34,197,94' },
      { id: 'f2', src: 'ncert/b12c4-fig4-2.jpg', t: 'Fig 4.2 · Pea me cross banane ke steps', cap: 'Female parent ke anthers hataye (emasculation) → doosre parent ka pollen transfer (pollination) → pod ke seeds → F₁ plants.', c: '56,189,248' },
      { id: 'f3', src: 'ncert/b12c4-fig4-3.jpg', t: 'Fig 4.3 · Monohybrid cross ka diagram', cap: 'P: tall × dwarf → F₁: sab tall → selfing → F₂: 3 tall : 1 dwarf.', c: '244,63,94' },
      { id: 'f4', src: 'ncert/b12c4-fig4-4.jpg', t: 'Fig 4.4 · Punnett square (TT × tt, phir Tt × Tt)', cap: 'F₁ sab Tt. F₂ phenotypic 3 : 1, genotypic 1 : 2 : 1 (TT : Tt : tt).', c: '245,158,11' },
      { id: 'f5', src: 'ncert/b12c4-fig4-5.jpg', t: 'Fig 4.5 · Test cross', cap: 'Unknown violet × ww: sab violet → unknown WW; ½ violet ½ white → unknown Ww (1 : 1).', c: '236,72,153' },
      { id: 'f6', src: 'ncert/b12c4-fig4-6.jpg', t: 'Fig 4.6 · Snapdragon — incomplete dominance', cap: 'Red RR × white rr → pink Rr. F₂ red : pink : white = 1 : 2 : 1 (phenotypic = genotypic ratio).', c: '244,63,94' },
      { id: 'f7', src: 'ncert/b12c4-fig4-7.jpg', t: 'Fig 4.7 · Dihybrid cross (seed colour × seed shape)', cap: 'RRYY × rryy → RrYy → F₂ 16 squares: round yellow 9 : round green 3 : wrinkled yellow 3 : wrinkled green 1.', c: '245,158,11' },
      { id: 'f8', src: 'ncert/b12c4-fig4-8.jpg', t: 'Fig 4.8 · Meiosis aur germ cell formation (4 chromosomes)', cap: 'G₁ → G₂ → bivalent (meiosis I anaphase) → meiosis II anaphase → 4 germ cells. Chromosomes ek-ek karke gamete me jaate hain.', c: '168,85,247' },
      { id: 'f9', src: 'ncert/b12c4-fig4-9.jpg', t: 'Fig 4.9 · Independent assortment of chromosomes', cap: 'Possibility I: orange+green aur yellow+red. Possibility II: orange+red aur yellow+green. Dono equally likely → 4 gamete types.', c: '56,189,248' },
      { id: 'f10', src: 'ncert/b12c4-fig4-10.jpg', t: 'Fig 4.10 · Drosophila melanogaster', cap: '(a) Male — chhota, pichla hissa kaala · (b) Female — bada. Morgan ka model organism.', c: '16,185,129' },
      { id: 'f11', src: 'ncert/b12c4-fig4-11.jpg', t: 'Fig 4.11 · Linkage — Morgan ke do dihybrid crosses', cap: 'Cross A: y–w tightly linked (parental 98.7%, recombinant 1.3%). Cross B: w–m loosely linked (parental 62.8%, recombinant 37.2%).', c: '244,63,94' },
      { id: 'f12', src: 'ncert/b12c4-fig4-12.jpg', t: 'Fig 4.12 · Sex determination: XY (human, Drosophila) aur ZW (birds)', cap: '(a,b) Female XX (homogametic), male XY (heterogametic). (c) Birds: female ZW, male ZZ.', c: '56,189,248' },
      { id: 'f13', src: 'ncert/b12c4-fig4-13a.jpg', t: 'Fig 4.13 (a) · Honey bee — haplodiploidy', cap: 'Queen 32 → meiosis → 16 egg; drone 16 → mitosis → 16 sperm. Fertilised → female 32; unfertilised → male 16.', c: '245,158,11' },
      { id: 'f14', src: 'ncert/b12c4-fig4-13b.jpg', t: 'Fig 4.13 (b) · Pedigree analysis ke symbols', cap: 'Square male, circle female, diamond unspecified; filled = affected; line = mating; double line = consanguineous; diamond with 5 = five unaffected offspring.', c: '168,85,247' },
      { id: 'f15', src: 'ncert/b12c4-fig4-14.jpg', t: 'Fig 4.14 · Pedigrees: autosomal dominant (a) aur recessive (b)', cap: '(a) Myotonic dystrophy — har generation me affected. (b) Sickle-cell anaemia — unaffected parents ke affected bachche.', c: '34,197,94' },
      { id: 'f16', src: 'ncert/b12c4-fig4-15.jpg', t: 'Fig 4.15 · Normal vs sickle RBC aur β-chain', cap: 'Normal GAG (Glu) · mutant GTG/GUG (Val) at 6th codon of β-globin → HbS peptide: Val His Leu Thr Pro Val Glu.', c: '244,63,94' },
      { id: 'f17', src: 'ncert/b12c4-fig4-16.jpg', t: 'Fig 4.16 · Down’s syndrome features + karyotype', cap: 'Flat back of head, broad flat face, wrinkled tongue, palm crease, congenital heart disease; karyotype me chromosome 21 teen.', c: '236,72,153' },
      { id: 'f18', src: 'ncert/b12c4-fig4-17.jpg', t: 'Fig 4.17 · (a) Klinefelter (b) Turner', cap: '(a) Tall stature with feminised character (XXY). (b) Short stature, underdeveloped feminine character (X0).', c: '168,85,247' }
    ],

    flows: [
      { id: 'w1', t: 'Monohybrid cross — kadam dar kadam', c: '34,197,94', nodes: [
        ['P: TT (tall) × tt (dwarf)', 'True-breeding parents, homozygous'],
        ['Gametes: T  |  t', 'Meiosis me ek allele per gamete'],
        ['F₁: Tt (sab tall)', 'Dominance — t hidden'],
        ['F₁ self: Tt × Tt', 'Gametes ½T + ½t dono taraf'],
        ['F₂: 1 TT : 2 Tt : 1 tt', 'Genotypic 1:2:1'],
        ['Phenotype 3 tall : 1 dwarf', 'Dwarf = tt (homozygous)'] ] },
      { id: 'w2', t: 'Dihybrid cross — RRYY × rryy', c: '245,158,11', nodes: [
        ['P: RRYY × rryy', 'Round yellow × wrinkled green'],
        ['Gametes: RY  |  ry', 'Har parent ek type'],
        ['F₁: RrYy (round yellow)', 'Dono dominant'],
        ['F₁ gametes: RY · Ry · rY · ry', 'Har ek 25% (independent assortment)'],
        ['16 combinations (Punnett)', '9 genotypes, 4 phenotypes'],
        ['9 : 3 : 3 : 1', 'Parental 9+1 · Recombinant 3+3'] ] },
      { id: 'w3', t: 'Unknown dominant ka genotype — test cross', c: '236,72,153', nodes: [
        ['Dominant phenotype dikhta hai', 'Genotype AA ya Aa? pata nahi'],
        ['Cross with recessive aa', 'Test cross (self nahi)'],
        ['Result dekho', 'Offspring ka phenotype'],
        ['Sab dominant → AA', 'Homozygous dominant'],
        ['1 : 1 → Aa', 'Heterozygous'] ] },
      { id: 'w4', t: 'Dominance ke patterns — kaun sa kab', c: '168,85,247', nodes: [
        ['F₁ ek parent jaisa', 'Complete dominance · F₂ 3:1'],
        ['F₁ beech ka', 'Incomplete dominance · F₂ 1:2:1'],
        ['F₁ me dono parent dikhte', 'Co-dominance (AB blood group)'],
        ['≥ 3 alleles, population me', 'Multiple alleles (ABO)'],
        ['1 gene → kai traits', 'Pleiotropy (PKU)'],
        ['≥ 3 genes → 1 trait, additive', 'Polygenic (skin colour)'] ] },
      { id: 'w5', t: 'Mendel se Morgan tak — idea ka safar', c: '56,189,248', nodes: [
        ['1856–63: Mendel pea experiments', 'Laws; 1865 publish'],
        ['1865–1900: unrecognised', '4 reasons (communication, discrete units, maths, no physical proof)'],
        ['1900: de Vries · Correns · Tschermak', 'Independent rediscovery'],
        ['1902: Sutton & Boveri', 'Chromosome behaviour = gene behaviour → Chromosomal theory'],
        ['Morgan + Drosophila', 'Experimental verification, sex-linkage, linkage'],
        ['Sturtevant', 'Recombination frequency → gene map'] ] },
      { id: 'w6', t: 'Linkage → recombination → gene map', c: '244,63,94', nodes: [
        ['Do genes same chromosome par', 'Parental combination zyada'],
        ['Crossing over (pachytene)', 'Non-sister chromatids exchange'],
        ['Recombinants (non-parental)', '% = recombinants ÷ total × 100'],
        ['% = distance (1% = 1 cM)', 'Sturtevant'],
        ['Sabse bada % = dono ends', 'Beech ke genes fit karo → map'] ] },
      { id: 'w7', t: 'Sex determination — kis jeev me kaun sa system', c: '34,197,94', nodes: [
        ['Male heterogametic?', 'XO (grasshopper) · XY (human, Drosophila)'],
        ['Female heterogametic?', 'ZW female, ZZ male (birds)'],
        ['Ploidy decides?', 'Honey bee: 32 ♀ / 16 ♂'],
        ['Human: sperm decides', 'X sperm → girl, Y sperm → boy (50:50)'] ] },
      { id: 'w8', t: 'Pedigree padhne ka decision tree', c: '168,85,247', nodes: [
        ['Do unaffected parents → affected child?', 'Haan → RECESSIVE'],
        ['Har generation me, affected ka affected parent?', 'Haan → DOMINANT'],
        ['Recessive: mostly males, father→son nahi?', 'X-linked recessive'],
        ['Recessive: males aur females dono, skip generation?', 'Autosomal recessive (consanguinity?)'],
        ['Dominant: affected father → sab beti affected?', 'X-linked dominant'],
        ['Dominant: dono sex barabar?', 'Autosomal dominant'] ] },
      { id: 'w9', t: 'Genetic disorders ka classification', c: '244,63,94', nodes: [
        ['Genetic disorders', 'Do category'],
        ['Mendelian (single gene)', 'AD: myotonic dystrophy · AR: sickle, PKU, thal, CF · XLR: haemophilia, colour blindness'],
        ['Chromosomal', 'Aneuploidy (Down, Klinefelter, Turner) · Polyploidy (plants)'] ] },
      { id: 'w10', t: 'Non-disjunction → aneuploidy', c: '245,158,11', nodes: [
        ['Meiosis me chromosome/chromatid segregate nahi hue', 'Non-disjunction'],
        ['Gametes: n+1 aur n−1', 'Dono abnormal'],
        ['Normal gamete se fertilisation', '2n+1 (trisomy) ya 2n−1 (monosomy)'],
        ['Chromosome 21: n+1', 'Down’s syndrome (47)'],
        ['Sex chromosomes: XX ya XY ya O', 'Klinefelter XXY · Turner X0 · XXX'] ] },
      { id: 'w11', t: 'Sickle cell: DNA se phenotype tak', c: '236,72,153', nodes: [
        ['β-globin gene: 6th codon GAG → GTG', 'Point (substitution) mutation'],
        ['mRNA: GAG → GUG', 'Glu → Val'],
        ['HbS polymerises (low O₂)', 'Hydrophobic Val'],
        ['RBC: biconcave → sickle', 'Anaemia, blockage'],
        ['HbAHbS: carrier (trait)', 'HbSHbS: disease'] ] },
      { id: 'w12', t: 'Blood group problem solve karne ka flow', c: '168,85,247', nodes: [
        ['Child/parent ka phenotype → genotype', 'A = IᴬIᴬ ya Iᴬi · B = IᴮIᴮ ya Iᴮi · AB = IᴬIᴮ · O = ii'],
        ['Child O (ii) ⇒ dono parent me i', 'Recessive child clue'],
        ['AB × O ⇒ A ya B only', 'AB aur O impossible'],
        ['A × B (Iᴬi × Iᴮi) ⇒ A B AB O', '¼ each'] ] }
    ],

    tables: [
      { id: 't1', t: 'Mendel ke 7 contrasting characters (Table 4.1 + Fig 4.1)', c: '34,197,94', head: ['Character', 'Dominant', 'Recessive', '[Extra] Chromosome'], rows: [
        ['Stem height', 'Tall (T)', 'Dwarf (t)', '4'],
        ['Flower colour', 'Violet', 'White', '1'],
        ['Flower position', 'Axial', 'Terminal', '4'],
        ['Pod shape', 'Inflated / full', 'Constricted', '4'],
        ['Pod colour', 'Green', 'Yellow', '5'],
        ['Seed shape', 'Round (R)', 'Wrinkled (r)', '7'],
        ['Seed colour', 'Yellow (Y)', 'Green (y)', '1'] ],
        note: 'Chromosome column NCERT me nahi (Blixt, module se). 4 chromosomes (1, 4, 5, 7) par 7 genes. Pod colour NCERT me green/yellow.' },
      { id: 't2', t: 'Terminology — ek line me', c: '56,189,248', head: ['Term', 'Matlab', 'Example'], rows: [
        ['Gene', 'Unit of inheritance; trait ki information', 'Height gene'],
        ['Allele', 'Ek gene ke alternative forms (same locus)', 'T aur t'],
        ['Genotype', 'Genetic makeup', 'TT, Tt, tt'],
        ['Phenotype', 'Observable trait', 'Tall, dwarf'],
        ['Homozygous', 'Dono alleles same', 'TT, tt'],
        ['Heterozygous', 'Dono alleles alag', 'Tt'],
        ['Monohybrid', 'Ek character me heterozygous', 'Tt'],
        ['Dihybrid', 'Do characters me heterozygous', 'RrYy'],
        ['F₁ / F₂', 'First / second filial generation', 'Tt / 3:1'],
        ['Test cross', 'Dominant phenotype × recessive', 'Tt × tt'] ] },
      { id: 't3', t: 'Monohybrid cross ke saare ratios', c: '245,158,11', head: ['Cross', 'Genotypic ratio', 'Phenotypic ratio'], rows: [
        ['TT × tt (F₁)', 'All Tt', 'All tall'],
        ['Tt × Tt (F₂)', '1 TT : 2 Tt : 1 tt', '3 tall : 1 dwarf'],
        ['Tt × tt (test cross)', '1 Tt : 1 tt', '1 tall : 1 dwarf'],
        ['TT × Tt', '1 TT : 1 Tt', 'All tall'],
        ['TT × TT / tt × tt', 'All same', 'All same'],
        ['RR × rr → Rr × Rr (incomplete)', '1 : 2 : 1', '1 red : 2 pink : 1 white'] ] },
      { id: 't4', t: 'Dominance ke teen types', c: '244,63,94', head: ['Feature', 'Complete dominance', 'Incomplete dominance', 'Co-dominance'], rows: [
        ['F₁ phenotype', 'Ek parent jaisa', 'Dono ke beech ka', 'Dono parent jaisa (dono dikhte)'],
        ['F₂ phenotypic', '3 : 1', '1 : 2 : 1', '1 : 2 : 1'],
        ['F₂ genotypic', '1 : 2 : 1', '1 : 2 : 1', '1 : 2 : 1'],
        ['Example', 'Pea: tall/dwarf', 'Snapdragon pink', 'ABO: IᴬIᴮ = AB'],
        ['Heterozygote', 'Dominant jaisa', 'Intermediate', 'Dono express'] ],
        note: 'Teeno me segregation lagta hai. “Dominance ka law” sirf complete dominance me.' },
      { id: 't5', t: 'ABO blood groups (Table 4.2) + [Extra] antigen/antibody', c: '168,85,247', head: ['Genotype', 'Blood group', 'RBC sugar (antigen)', '[Extra] Plasma antibody'], rows: [
        ['IᴬIᴬ, Iᴬi', 'A', 'A', 'anti-B'],
        ['IᴮIᴮ, Iᴮi', 'B', 'B', 'anti-A'],
        ['IᴬIᴮ', 'AB', 'A aur B dono', 'koi nahi'],
        ['ii', 'O', 'koi nahi', 'anti-A aur anti-B'] ],
        note: '6 genotypes, 4 phenotypes. Antibody column NCERT 12 me nahi (Body Fluids, XI).' },
      { id: 't6', t: 'Parents → possible children (ABO)', c: '56,189,248', head: ['Parents', 'Possible children', 'Impossible'], rows: [
        ['O × O', 'O', 'A, B, AB'],
        ['A (Iᴬi) × O', 'A, O', 'B, AB'],
        ['A (IᴬIᴬ) × O', 'A only', 'B, AB, O'],
        ['A × B (Iᴬi × Iᴮi)', 'A, B, AB, O (¼ each)', '—'],
        ['AB × O', 'A, B', 'AB, O'],
        ['AB × AB', 'A, B, AB (1:1:2)', 'O'],
        ['A × A (Iᴬi × Iᴬi)', 'A, O (3:1)', 'B, AB'],
        ['AB × A (Iᴬi)', 'A, AB, B (2:1:1)', 'O'] ] },
      { id: 't7', t: 'Pleiotropy vs polygenic vs multiple alleles vs co-dominance', c: '245,158,11', head: ['Concept', 'Genes', 'Traits', 'Example'], rows: [
        ['Pleiotropy', '1 gene', 'Kai phenotypes', 'PKU'],
        ['Polygenic', '≥ 3 genes', '1 trait, additive', 'Skin colour, height'],
        ['Multiple alleles', '1 gene, ≥ 3 alleles (population)', '1 trait', 'ABO'],
        ['Co-dominance', '2 alleles dono express', '1 trait', 'AB group'],
        ['Incomplete dominance', '2 alleles', 'Intermediate', 'Snapdragon'] ] },
      { id: 't8', t: 'Dihybrid F₂ — 16 boxes ka hisab', c: '236,72,153', head: ['Genotype', 'Boxes', 'Phenotype'], rows: [
        ['RRYY', '1', 'Round yellow'],
        ['RRYy, RrYY', '2 + 2', 'Round yellow'],
        ['RrYy', '4', 'Round yellow'],
        ['RRyy', '1', 'Round green'],
        ['Rryy', '2', 'Round green'],
        ['rrYY', '1', 'Wrinkled yellow'],
        ['rrYy', '2', 'Wrinkled yellow'],
        ['rryy', '1', 'Wrinkled green'] ],
        note: 'Round yellow 1+2+2+4 = 9 · Round green 1+2 = 3 · Wrinkled yellow 1+2 = 3 · Wrinkled green 1.' },
      { id: 't9', t: 'Formulae: n heterozygous independent gene pairs', c: '16,185,129', head: ['Quantity', 'Formula', 'n = 2 (dihybrid)', 'n = 3'], rows: [
        ['Gamete types of F₁', '2ⁿ', '4', '8'],
        ['F₂ genotypes', '3ⁿ', '9', '27'],
        ['F₂ phenotypes (complete dom.)', '2ⁿ', '4', '8'],
        ['F₂ combinations', '4ⁿ', '16', '64'],
        ['Test cross classes', '2ⁿ', '4 (1:1:1:1)', '8'],
        ['Polygenic phenotype classes', '2n + 1', '5', '7'] ] },
      { id: 't10', t: 'Mendel ke laws — tulna', c: '34,197,94', head: ['Law', 'Cross', 'Statement', 'Explains'], rows: [
        ['1st: Dominance', 'Monohybrid (F₁)', 'Factors pairs me; ek dominant, ek recessive', 'F₁ ek parent jaisa, F₂ 3:1'],
        ['2nd: Segregation', 'Monohybrid (F₂)', 'Alleles gamete me alag; blend nahi (purity)', 'Recessive F₂ me wapas'],
        ['3rd: Independent assortment', 'Dihybrid', 'Ek pair ka segregation doosre se independent', '9:3:3:1, 4 gametes'] ],
        note: 'Exceptions: dominance → incomplete/co-dominance; independent assortment → linkage.' },
      { id: 't11', t: 'Chromosomes vs genes (Table 4.3)', c: '168,85,247', head: ['Behaviour', 'Chromosomes', 'Genes'], rows: [
        ['Pairs me', 'Homologous pairs', 'Allele pairs'],
        ['Gamete me', 'Ek chromosome (meiosis)', 'Ek allele'],
        ['Different pairs', 'Independently assort (metaphase I)', 'Independently assort'],
        ['Location', 'Homologous chromosome', 'Homologous sites (loci)'] ] },
      { id: 't12', t: 'Linkage vs independent assortment', c: '244,63,94', head: ['Feature', 'Independent assortment', 'Linkage'], rows: [
        ['Genes located', 'Alag chromosomes / bahut door', 'Same chromosome, paas'],
        ['Dihybrid F₂', '9 : 3 : 3 : 1', '9:3:3:1 se bahut alag'],
        ['Test cross', '1:1:1:1', 'Parental ≫ recombinant'],
        ['Recombination', '50%', '0–<50% (door → zyada)'],
        ['Discovered by', 'Mendel', 'Morgan (Drosophila) aur Bateson–Punnett (sweet pea)'] ] },
      { id: 't13', t: 'Morgan ke Drosophila numbers (Fig 4.11)', c: '245,158,11', head: ['Cross', 'Genes', 'Parental %', 'Recombinant %'], rows: [
        ['A', 'yellow (y) – white (w)', '98.7', '1.3 (tight)'],
        ['B', 'white (w) – miniature (m)', '62.8', '37.2 (loose)'] ],
        note: 'Sturtevant: recombination % ∝ distance. 1% = 1 map unit = 1 cM.' },
      { id: 't14', t: 'Sex-determination systems', c: '56,189,248', head: ['System', 'Male', 'Female', 'Heterogametic', 'Examples'], rows: [
        ['XO', 'Autosomes + X', 'Autosomes + XX', 'Male', 'Grasshopper, many insects'],
        ['XY', 'Autosomes + XY', 'Autosomes + XX', 'Male', 'Human, Drosophila'],
        ['ZW', 'ZZ', 'ZW', 'Female', 'Birds (fowl)'],
        ['Haplodiploid', 'Haploid (16) from unfertilised egg', 'Diploid (32) fertilised', 'N/A', 'Honey bee'] ] },
      { id: 't15', t: 'Honey bee — ek nazar', c: '245,158,11', head: ['Member', 'Origin', 'Chromosomes', 'Gametes'], rows: [
        ['Queen / worker', 'Fertilised egg', '32 (2n)', 'Queen: meiosis, 16 eggs'],
        ['Drone', 'Unfertilised egg (parthenogenesis)', '16 (n)', 'Sperm by mitosis'] ],
        note: 'Drone ka father nahi; grandfather aur grandsons hote hain.' },
      { id: 't16', t: 'Mutation ke types', c: '16,185,129', head: ['Type', 'Change', 'Example'], rows: [
        ['Point mutation', 'Single base pair change', 'Sickle cell (GAG→GUG)'],
        ['Frame-shift', 'Base pair deletion/insertion', 'Ch 5 reading frame'],
        ['Chromosomal aberration', 'Deletion, duplication, insertion of segment', 'Cancer cells'],
        ['Aneuploidy', 'Gain/loss of chromosome(s)', 'Down, Turner, Klinefelter'],
        ['Polyploidy', 'Extra whole set', 'Plants'] ] },
      { id: 't17', t: 'Pedigree patterns', c: '168,85,247', head: ['Pattern', 'Clues', 'Example'], rows: [
        ['Autosomal dominant', 'Har generation, ♂♀ barabar, affected ka affected parent', 'Myotonic dystrophy'],
        ['Autosomal recessive', 'Skip generation, unaffected parents → affected', 'Sickle cell, PKU, thal'],
        ['X-linked recessive', 'Mostly ♂, carrier ♀, father→son nahi', 'Haemophilia, colour blindness'],
        ['X-linked dominant [Extra]', 'Affected ♂ → sab beti affected, sons nahi', 'Vit-D resistant rickets'] ] },
      { id: 't18', t: 'Mendelian disorders — master table', c: '244,63,94', head: ['Disorder', 'Inheritance', 'Defect', 'Symptoms'], rows: [
        ['Haemophilia', 'X-linked recessive', 'Clotting protein', 'Non-stop bleeding'],
        ['Colour blindness', 'X-linked recessive', 'Red/green cone', 'Red-green confusion'],
        ['Sickle-cell anaemia', 'Autosomal recessive (chr 11)', 'HbS: Glu→Val', 'Sickle RBC, anaemia'],
        ['Phenylketonuria', 'Autosomal recessive', 'Phenylalanine hydroxylase', 'Mental retardation, low pigment'],
        ['Thalassemia', 'Autosomal recessive', 'α/β globin ↓', 'Anaemia'],
        ['Myotonic dystrophy', 'Autosomal dominant', '[Extra] Muscle', 'Muscle weakness'],
        ['Cystic fibrosis [Extra]', 'Autosomal recessive', 'Cl⁻ channel', 'Thick mucus'] ] },
      { id: 't19', t: 'Chromosomal disorders', c: '236,72,153', head: ['Disorder', 'Karyotype', 'Cause', 'Features'], rows: [
        ['Down’s', '47, trisomy 21', 'Extra chr 21', 'Short, round head, furrowed tongue, palm crease, retardation'],
        ['Klinefelter’s', '47, XXY', 'Extra X', 'Male, gynaecomastia, sterile'],
        ['Turner’s', '45, X0', 'One X missing', 'Female, sterile, short, no secondary traits'] ] },
      { id: 't20', t: 'X-linked cross results (colour blindness / haemophilia)', c: '245,158,11', head: ['Mating', 'Sons', 'Daughters'], rows: [
        ['Normal ♂ × carrier ♀', '½ affected', '½ carrier, 0 affected'],
        ['Affected ♂ × normal ♀', 'All normal', 'All carriers'],
        ['Affected ♂ × carrier ♀', '½ affected', '½ affected, ½ carrier'],
        ['Normal ♂ × affected ♀', 'All affected', 'All carriers'],
        ['Affected × affected', 'All affected', 'All affected'] ] },
      { id: 't21', t: 'Sickle cell vs thalassemia', c: '56,189,248', head: ['Feature', 'Sickle cell', 'Thalassemia'], rows: [
        ['Inheritance', 'Autosomal recessive', 'Autosomal recessive'],
        ['Cause', 'Single base substitution', 'Mutation or deletion'],
        ['Globin', 'Abnormal β chain', 'Reduced synthesis α or β'],
        ['Problem', 'Qualitative', 'Quantitative'],
        ['Genes', 'HBB chr 11', 'α: HBA1/HBA2 chr 16 · β: HBB chr 11'] ] },
      { id: 't22', t: 'Scientists aur unka kaam', c: '34,197,94', head: ['Scientist', 'Contribution'], rows: [
        ['Mendel', 'Laws of inheritance, pea, 1856–63, publish 1865'],
        ['de Vries, Correns, Tschermak', 'Rediscovery 1900'],
        ['Sutton & Boveri', 'Chromosomal theory (1902)'],
        ['T.H. Morgan', 'Verification; Drosophila; linkage; recombination'],
        ['A. Sturtevant', 'Gene mapping'],
        ['R.C. Punnett', 'Punnett square'],
        ['Henking (1891)', 'X body'],
        ['Langdon Down (1866)', 'Down’s syndrome'],
        ['[Extra] Bateson / Johannsen / Garrod', 'Genetics term / gene,genotype / inborn errors'] ] }
    ],
    traps: [
      { t: '14 varieties vs 7 pairs', trap: 'Mendel ne 7 true-breeding varieties chuni.', right: 'Mendel ne **14 true-breeding varieties** chuni, jo **7 pairs of contrasting characters** bante hain. Dono numbers alag cheez poochhte hain.', c: '34,197,94' },
      { t: 'Mendel ka time', trap: 'Mendel ne 1865–1900 tak experiments kiye.', right: 'Experiments **1856–1863 (7 saal)**; **1865 me publish**; **1900 me rediscovery**.', c: '34,197,94' },
      { t: 'Mendel ke characters', trap: 'Pod length, trichomes ya fruit colour bhi Mendel ke characters the.', right: 'Seven: seed shape, seed colour, flower colour, flower position, pod shape, pod colour, stem height. **Pod length / trichomes nahi.**', c: '34,197,94' },
      { t: 'Allele ≠ alag gene', trap: 'T aur R (height aur seed shape) alleles hain.', right: 'Alleles = **ek hi gene ke** alternative forms (T/t). **Alag characters ke genes alleles nahi.**', c: '56,189,248' },
      { t: 'Genotypic aur phenotypic ratio', trap: 'Monohybrid F₂ ka genotypic ratio 3:1 hai.', right: 'Phenotypic **3:1**, genotypic **1:2:1**. Incomplete/co-dominance me phenotypic bhi 1:2:1.', c: '245,158,11' },
      { t: 'Dihybrid genotypic ratio', trap: 'Dihybrid F₂ ka genotypic ratio bhi 9:3:3:1.', right: '9:3:3:1 **phenotypic**. Genotypic = **1:2:1:2:4:2:1:2:1** (9 genotypes).', c: '244,63,94' },
      { t: 'Law of dominance vs segregation', trap: 'F₂ me recessive ka wapas aana dominance ka result hai.', right: 'Recessive ka **F₂ me wapas** aana = **segregation** (NEET 2024 option B). Dominance = F₁ me sirf ek trait.', c: '56,189,248' },
      { t: 'Incomplete dominance me segregation', trap: 'Incomplete dominance me law of segregation fail ho jaata hai.', right: 'Fail hota hai **dominance**; **segregation lagta hai** (red, white F₂ me wapas aate hain).', c: '244,63,94' },
      { t: 'Incomplete dominance = blending', trap: 'Pink flower paint mix jaisa blend hai, alleles mix ho gaye.', right: 'Alleles **blend nahi hote** — F₂ me red aur white wapas. Sirf **phenotype intermediate**.', c: '244,63,94' },
      { t: 'Test cross ka partner', trap: 'Test cross dominant × dominant hota hai.', right: 'Test cross = **dominant phenotype × homozygous recessive**. Back cross = F₁ × **koi bhi** parent.', c: '236,72,153' },
      { t: 'Test cross result', trap: 'Test cross me 3:1 milta hai.', right: 'Monohybrid test cross: **1:1** (heterozygous) ya **sab dominant** (homozygous dominant). Dihybrid: 1:1:1:1.', c: '236,72,153' },
      { t: 'Dominant = zyada common?', trap: 'Dominant allele hamesha population me zyada common hota hai.', right: 'Dominance **functional allele** ka matlab hai, frequency ka nahi. Kai dominant diseases rare (myotonic dystrophy).', c: '34,197,94' },
      { t: 'Recessive = “galat gene hamesha”', trap: 'Recessive allele ek alag enzyme banata hai.', right: 'Recessive = **non-functional enzyme ya no enzyme** (loss of function), isliye heterozygote me ek working copy kaam chala leti hai.', c: '34,197,94' },
      { t: 'ABO: IA aur IB same sugar', trap: 'IA aur IB saath me same type ka sugar banate hain.', right: 'Dono **alag sugar** (A aur B) — **co-dominance**. Allele i koi sugar nahi.', c: '168,85,247' },
      { t: 'ABO: genotypes aur phenotypes', trap: 'ABO me 3 genotypes 3 phenotypes.', right: '**6 genotypes, 4 phenotypes**.', c: '168,85,247' },
      { t: 'Multiple alleles ek individual me', trap: 'Ek insaan me teen I alleles hote hain.', right: 'Ek individual me **sirf 2**. Multiple alleles **population level** par.', c: '168,85,247' },
      { t: 'A × B parents ka O child', trap: 'A aur B parents ka O child nahi ho sakta.', right: 'Genotype IAi × IBi ho to **O (ii) possible**. Impossible case = **AB parent × koi bhi** me O.', c: '168,85,247' },
      { t: 'Blood group: polygenic?', trap: 'Blood group inheritance polygenic hai.', right: 'ABO = **dominance + co-dominance + multiple alleles** (NEET 2018). Polygenic nahi, incomplete nahi.', c: '168,85,247' },
      { t: 'Starch synthesis = multiple alleles', trap: 'Pea me starch synthesis multiple alleles ka example.', right: 'Sirf **do alleles (B, b)**. Ek gene → grain size + seed shape = **pleiotropy** (NEET 2018 wrongly-matched).', c: '245,158,11' },
      { t: 'Pleiotropy vs polygenic', trap: 'Pleiotropy me kai genes ek trait banate hain.', right: 'Pleiotropy = **1 gene → many traits (PKU)**. Polygenic = **many genes → 1 trait (skin colour)**.', c: '245,158,11' },
      { t: 'Polygenic = Mendelian ratio', trap: 'Polygenic traits 3:1 ya 9:3:3:1 dete hain.', right: 'Additive effect + environment → **continuous, bell-curve**; **non-Mendelian** pattern (NEET 2025).', c: '245,158,11' },
      { t: 'Polygenic: many alleles ya many genes?', trap: 'Polygenic = ek gene ke kai alleles.', right: 'Ek gene ke kai alleles = **multiple alleles**. Polygenic = **kai alag genes**.', c: '245,158,11' },
      { t: 'Independent assortment vs linkage', trap: 'Same chromosome ke genes bhi hamesha independently assort karte hain.', right: 'Sirf **alag chromosomes / bahut door**. Paas-paas = **linkage** (NEET 2022 A-R).', c: '244,63,94' },
      { t: 'Linkage kisne coin kiya', trap: 'Sutton ne linkage aur recombination discover kiye.', right: '**Morgan** ne linkage/recombination terms diye. Sutton–Boveri = **chromosomal theory propose**.', c: '56,189,248' },
      { t: 'Proposed vs verified', trap: 'Chromosomal theory Morgan ne propose ki.', right: 'Propose: **Sutton & Boveri (1902)**; naam: Sutton; **experimental verification: Morgan**.', c: '56,189,248' },
      { t: 'Recombination 50%', trap: '50% recombination wale genes tightly linked hain.', right: 'Tightly linked = **kam %** (y–w 1.3%). **50% = independent assortment jaisa**.', c: '244,63,94' },
      { t: 'Gene order calculation', trap: 'Sabse chhota % wale genes ends par hote hain.', right: 'Sabse **bada %** wale genes **dono ends** par; chhota % = paas.', c: '244,63,94' },
      { t: 'cM unit', trap: '1 map unit = 10% ya 50% crossover.', right: '**1% recombination = 1 map unit = 1 cM**.', c: '244,63,94' },
      { t: 'XO me male kaun', trap: 'XO me female XO hota hai.', right: 'Grasshopper: **male XO (23)**, **female XX (24)**. Male me ek X kam.', c: '34,197,94' },
      { t: 'Birds me sex kaun decide kare', trap: 'Fowl me sperm sex decide karta hai.', right: '**Female ZW (heterogametic)** → **egg** decide karta hai (NEET 2019).', c: '34,197,94' },
      { t: 'Humans: kaun responsible', trap: 'Ladki ke janm ki zimmedari maa ki.', right: '**Father ka sperm (X ya Y)** sex decide karta hai. Har pregnancy me 50:50 (NCERT note).', c: '34,197,94' },
      { t: 'Drone ka father/sons', trap: 'Drone ka father hota hai aur wo sons paida karta hai.', right: 'Drone **unfertilised egg** se → **father nahi**; sons nahi; grandfather aur grandsons hote hain. Sperm **mitosis** se.', c: '245,158,11' },
      { t: 'Haplodiploid ≠ XY', trap: 'Honey bee me male XY hota hai.', right: 'Bee me **sex = chromosome sets (32 vs 16)**, sex chromosome nahi.', c: '245,158,11' },
      { t: 'Point mutation = mutation nahi?', trap: 'Single base change mutation nahi maana jaata.', right: '**Point mutation** = single base-pair change (sickle cell) — poori tarah mutation (NEET 2012).', c: '16,185,129' },
      { t: 'Sickle cell: frameshift ya point', trap: 'Sickle cell frameshift ya chromosomal mutation hai.', right: '**Point (substitution) mutation**: GAG→GUG, Glu→Val at 6th codon of β-globin.', c: '244,63,94' },
      { t: 'Sickle cell kis chain me', trap: 'α-globin chain ka defect.', right: '**β-globin chain** (HBB, chromosome 11).', c: '244,63,94' },
      { t: 'Thalassemia vs sickle', trap: 'Dono qualitative defect hain.', right: 'Thalassemia = **quantitative** (kam globin); sickle = **qualitative** (galat globin) — NEET 2017.', c: '244,63,94' },
      { t: 'Genetic disorder categories', trap: 'Haemophilia aur sickle cell dono sex-linked/dominant.', right: 'Haemophilia **X-linked recessive**; sickle **autosomal recessive**; myotonic dystrophy **autosomal dominant**.', c: '168,85,247' },
      { t: 'Colour blindness ratios', trap: 'Colour blindness females me zyada hoti hai.', right: '**~8% males, ~0.4% females** — male me ek X, isliye zyada.', c: '236,72,153' },
      { t: 'Carrier mother ka son', trap: 'Carrier mother ke sab sons colour blind.', right: 'Sons me **50%** affected; daughters me 50% carrier (affected nahi, jab tak father normal).', c: '236,72,153' },
      { t: 'Haemophilic female', trap: 'Haemophilic ladkiyan common hain.', right: 'Extremely **rare** — mother kam se kam carrier aur **father haemophilic** (jo later stage tak survive nahi karta).', c: '236,72,153' },
      { t: 'Son ka X kahan se', trap: 'Colour-blind father se son ko colour blindness aati hai.', right: 'Son ko **X mother se**, Y father se. Father→son X-linked transmission nahi.', c: '236,72,153' },
      { t: 'Pedigree: dominant ya recessive', trap: 'Do unaffected parents ka affected child dominant trait hota hai.', right: 'Unaffected parents → affected child ⇒ **recessive**.', c: '56,189,248' },
      { t: 'Pedigree symbol', trap: 'Single line mating between relatives dikhati hai.', right: '**Double line = consanguineous**; single = normal mating (NEET 2023).', c: '56,189,248' },
      { t: 'Down vs Turner vs Klinefelter', trap: 'Down = absence of X; Turner = extra chromosome.', right: 'Down = **trisomy 21 (47)**; Turner = **X0 (45)**; Klinefelter = **XXY (47)** (Re-NEET 2026).', c: '168,85,247' },
      { t: 'Features mix-up', trap: 'Klinefelter me short stature aur retarded development.', right: 'Wo **Down** ki features. Klinefelter: masculine + gynaecomastia + sterile (NEET 2023).', c: '168,85,247' },
      { t: 'Aneuploidy vs polyploidy', trap: 'Polyploidy = ek chromosome ka gain.', right: 'Ek/few chromosome gain-loss = **aneuploidy**; **poora set** extra (cytokinesis fail) = **polyploidy**, plants me common.', c: '56,189,248' },
      { t: 'Translocation vs crossing over', trap: 'Gene ek linkage group se doosre me crossing over se jaata hai.', right: '**Translocation** (non-homologous). Crossing over = homologous, same linkage group.', c: '56,189,248' }
    ],
    rapid: {
      numbers: [
        ['Mendel experiments', '1856–1863 (7 saal)'], ['Mendel publish', '1865'], ['Rediscovery', '1900 (de Vries, Correns, Tschermak)'],
        ['True-breeding varieties', '14'], ['Pairs of contrasting characters', '7'], ['Chromosomes with Mendel’s genes [Extra]', '4 (1, 4, 5, 7)'],
        ['Sutton & Boveri', '1902'], ['Henking X body', '1891'], ['Langdon Down', '1866'],
        ['Monohybrid F₂ phenotypic', '3 : 1'], ['Monohybrid F₂ genotypic', '1 : 2 : 1'], ['Test cross (hetero)', '1 : 1'],
        ['Dihybrid F₂ phenotypic', '9 : 3 : 3 : 1'], ['Dihybrid F₂ genotypes / phenotypes', '9 / 4'], ['Dihybrid Punnett', '16 boxes'],
        ['Dihybrid genotypic', '1:2:1:2:4:2:1:2:1'], ['Gamete types (F₁ dihybrid)', '4 (25% each)'],
        ['ABO alleles / genotypes / phenotypes', '3 / 6 / 4'], ['Incomplete dominance F₂', '1 : 2 : 1'],
        ['Polygenic (3 genes) classes', '7 → 1:6:15:20:15:6:1 (of 64)'], ['Y–W recombination', '1.3%'], ['W–M recombination', '37.2%'],
        ['Parental % (Cross A / B)', '98.7 / 62.8'], ['1 cM', '1% recombination'], ['Max recombination', '50%'],
        ['Drosophila life cycle', '≈ 2 weeks'], ['Human chromosomes', '46 (22 autosome pairs + XX/XY)'], ['Honey bee ♀ / ♂', '32 / 16'],
        ['Grasshopper ♂ / ♀', '23 (XO) / 24 (XX)'], ['Colour blindness', '~8% ♂ · ~0.4% ♀'],
        ['Sickle cell', 'β-globin 6th codon GAG→GUG · Glu→Val · chr 11'], ['α-thal genes', 'HBA1, HBA2 · chr 16'], ['β-thal gene', 'HBB · chr 11'],
        ['Down / Klinefelter / Turner', '47 (21) / 47 XXY / 45 X0'], ['Carrier × carrier', '25% : 50% : 25%']
      ],
      formulas: [
        'Gametes = **2ⁿ** (n = heterozygous gene pairs). AaBbCc → 2³ = 8; AABbCC → 2.',
        'F₂ genotypes = **3ⁿ**; F₂ phenotypes (complete dominance) = **2ⁿ**; F₂ combinations = **4ⁿ**.',
        'Product rule: P(A and B) = P(A) × P(B). Sum rule: P(A or B) = P(A) + P(B) (mutually exclusive).',
        'TtYy × Ttyy: tall green = ¾ × ½ = **3/8**; dwarf green = ¼ × ½ = **1/8**.',
        'Recombination % = (recombinant progeny ÷ total progeny) × 100 = map distance (cM).',
        'Polygenic: n gene pairs → **(2n + 1)** classes; extreme frequency each = **(¼)ⁿ**.',
        'Carrier × carrier: affected ¼; carrier ½; normal ¼; **normal-looking child carrier = ⅔**.',
        'At least one affected among k children (carrier parents) = **1 − (¾)ᵏ**.',
        'X-linked: carrier ♀ × normal ♂ → ½ sons affected, ½ daughters carrier.',
        'Sex of child: always **½ : ½**; k children same sex = (½)ᵏ.'
      ],
      mnemonics: [
        '**Mendel’s 7**: “**S**eed **S**hape/**C**olour, **F**lower **C**olour/**P**osition, **P**od **S**hape/**C**olour, **S**tem height”.',
        '**Dominance = D (F₁), Segregation = S (gametes), Independent assortment = I (do genes)** → 1-2-3 laws.',
        '**SB propose, Morgan prove** — Sutton–Boveri theory, Morgan verification.',
        '**Y–W tight (1.3), W–M loose (37.2)**. Linkage = “chipka”, recombination = “badla”.',
        '**Z W** = **Z**ero (ZZ) male? Better: “**Birds ME Female Weak = ZW**” (female heterogametic).',
        '**AB × O → A or B only**; **O child ⇒ ii ⇒ dono parent me i**.',
        '**Klinefelter = Karyotype XXY, Kuch sterile male**; **Turner = Tiny, X0**; **Down = 21 (Duniya ka sabse common trisomy)**.',
        '**Autosomal recessive = PKU, Sickle, Thal, CF** (“**P**ehle **S**ab **T**ab **C**hakkar”); **X-linked = Haemophilia, Colour blindness**.'
      ],
      oneliners: [
        'Gene = unit of inheritance; allele = alternative form at same locus; homologous chromosomes par homologous sites.',
        'Recessive trait = loss-of-function allele; dominant allele ka phenotype unmodified allele jaisa.',
        'Dominance gene ki autonomous property nahi — gene product + phenotype jo examine karo us par depend.',
        'Incomplete dominance: dominance fail, segregation sahi; phenotype ratio = genotype ratio 1:2:1.',
        'Co-dominance: heterozygote me dono allele express (IᴬIᴮ); multiple alleles sirf population me.',
        'Pleiotropy: 1 gene → many phenotypes (metabolic pathway); polygenic: many genes → 1 trait, additive, environment.',
        'Independent assortment = alag chromosomes ke genes; same chromosome par paas = linked.',
        'Linkage ka measure recombination frequency; Sturtevant ne gene map banaya.',
        'XO: grasshopper (male 23); XY: human, Drosophila; ZW: birds; honey bee haplodiploid (drone n=16, sperm mitosis).',
        'Human sex sperm decide karta hai; har pregnancy me 50:50.',
        'Point mutation (sickle) vs frameshift (deletion/insertion) vs chromosomal aberration vs aneuploidy vs polyploidy.',
        'Pedigree human ka “control cross” — dominance/recessive, autosomal/X-linked decide karne ka tool.',
        'Mendelian disorders single gene; chromosomal disorders chromosome number/structure.',
        'Sickle = qualitative, thalassemia = quantitative globin defect.',
        'Down = 47 (21), Klinefelter = 47 XXY (sterile male), Turner = 45 X0 (sterile female).'
      ]
    },

    quiz: (function () {
      var Q = [
        ['Mendel ke pea hybridisation experiments ka period kaun sa tha?', ['1856–1863', '1865–1872', '1840–1850', '1870–1877'], 0, 'NCERT 4.1: 7 saal, 1856–1863.', 'Mendel'],
        ['Mendel ne kitni true-breeding pea varieties pairs me chuni?', ['7', '14', '28', '4'], 1, '14 varieties = 7 pairs of contrasting characters.', 'Mendel'],
        ['Mendel ke experiments ki saflta ka karan nahi tha:', ['Large sampling size', 'Statistical analysis', 'Contrasting traits', 'Blending inheritance ka support'], 3, 'Mendel ne blending ko khandit kiya.', 'Mendel'],
        ['TT × tt ke F₂ me genotypic ratio?', ['3:1', '1:2:1', '9:3:3:1', '1:1'], 1, 'TT:Tt:tt = 1:2:1.', 'Monohybrid'],
        ['Tt × tt ka phenotypic ratio?', ['3:1', '1:1', 'Sab tall', '1:2:1'], 1, 'Test cross: Tt : tt = 1:1.', 'Test cross'],
        ['F₂ tall plant ka genotype jaanne ke liye kya karoge?', ['Self cross', 'Test cross with dwarf', 'Cross with TT', 'Cross with Tt'], 1, 'Test cross = × recessive (tt).', 'Test cross'],
        ['Genotype AaBbCc ke kitne types ke gametes?', ['3', '6', '8', '9'], 2, '2³ = 8.', 'Dihybrid'],
        ['Genotype AABbCC kitne types ke gametes banata hai?', ['1', '2', '4', '8'], 1, 'Sirf Bb heterozygous → 2.', 'Dihybrid'],
        ['Trihybrid F₂ me kitne alag genotypes?', ['9', '16', '27', '64'], 2, '3ⁿ = 27.', 'Dihybrid'],
        ['RrYy × RrYy: round green offspring ki probability?', ['9/16', '3/16', '1/16', '4/16'], 1, 'R_ yy = ¾ × ¼ = 3/16.', 'Dihybrid'],
        ['RrYy × rryy ka phenotypic ratio?', ['9:3:3:1', '1:1:1:1', '3:1', '1:2:1'], 1, 'Dihybrid test cross.', 'Test cross'],
        ['F₂ (RrYy selfed) me wrinkled yellow me se homozygous kitna?', ['1/3', '1/2', '1/4', '1/9'], 0, 'rrYY : rrYy = 1:2 → 1/3.', 'Dihybrid'],
        ['TtYy × ttyy me tall yellow ki probability?', ['1/8', '1/4', '3/8', '1/2'], 1, '½ × ½ = ¼.', 'Dihybrid'],
        ['Snapdragon pink × pink → F₂ ratio?', ['3:1', '1:2:1 (red:pink:white)', '9:3:3:1', '1:1'], 1, 'Incomplete dominance.', 'Dominance'],
        ['Snapdragon pink × white progeny?', ['Sab pink', '1 pink : 1 white', '3 pink : 1 white', 'Sab white'], 1, 'Rr × rr → 1:1.', 'Dominance'],
        ['Incomplete dominance me law jo fail hota hai:', ['Segregation', 'Dominance', 'Independent assortment', 'Dono'], 1, 'Dominance fail; segregation sahi.', 'Dominance'],
        ['Co-dominance ka example:', ['Pink snapdragon', 'IᴬIᴮ blood group', 'Tall pea', 'Skin colour'], 1, 'AB = dono express.', 'Dominance'],
        ['Iᴬi × Iᴬi ke children?', ['Sab A', 'A : O = 3 : 1', 'A : AB = 1 : 1', 'A : B = 1 : 1'], 1, 'IᴬIᴬ, 2 Iᴬi → A; ii → O.', 'ABO'],
        ['O group child; father A, mother B. Parents ke genotype?', ['IᴬIᴬ, IᴮIᴮ', 'Iᴬi, Iᴮi', 'IᴬIᴮ, ii', 'Iᴬi, IᴮIᴮ'], 1, 'Dono me i chahiye.', 'ABO'],
        ['AB × O parents ke bachche?', ['A, B', 'AB, O', 'A, B, AB, O', 'Sirf AB'], 0, 'IᴬIᴮ × ii → Iᴬi, Iᴮi.', 'ABO'],
        ['AB × AB: B group ki probability?', ['1/4', '1/2', '3/4', '0'], 0, 'IᴬIᴬ:IᴬIᴮ:IᴮIᴮ = 1:2:1 → B ¼.', 'ABO'],
        ['Iᴬi × IᴮIᴮ: kya impossible?', ['A', 'B', 'AB', 'O'], 3, 'O ke liye dono me i chahiye.', 'ABO'],
        ['Polygenic trait me 3 gene pairs: F₂ phenotypic classes?', ['3', '5', '7', '9'], 2, '2n+1 = 7.', 'Polygenic'],
        ['AaBbCc selfed: sabse dark (AABBCC) ka fraction?', ['1/4', '1/16', '1/64', '1/8'], 2, '(¼)³.', 'Polygenic'],
        ['PKU kis enzyme ki kami?', ['Tyrosinase', 'Phenylalanine hydroxylase', 'Amylase', 'Lipase'], 1, 'Phenylalanine → tyrosine.', 'Pleiotropy'],
        ['Pleiotropy:', ['Kai genes 1 trait', '1 gene kai traits', '2 alleles', '3 alleles'], 1, 'PKU.', 'Pleiotropy'],
        ['Sutton–Boveri ka contribution:', ['Linkage', 'Chromosomal theory', 'Recombination map', 'X body'], 1, 'Chromosomal theory (1902).', 'History'],
        ['Chromosomal theory ka experimental verification:', ['Mendel', 'Morgan', 'Sturtevant', 'Henking'], 1, 'Morgan, Drosophila.', 'History'],
        ['Mendel ka kaam 1900 tak unrecognised kyun? (NCERT me nahi)', ['Communication kam', 'Discrete units ka idea contemporaries ko manya nahi', 'Maths ka use naya', 'Sab'], 3, 'Chaaron karan.', 'History'],
        ['Drosophila ki khasiyat nahi:', ['2 hafte life cycle', 'Kam progeny', 'Sexes alag', 'Variation dikhti'], 1, 'Ek mating se bahut progeny.', 'History'],
        ['Test cross progeny: 480 parental, 120 recombinant. Distance?', ['10 cM', '20 cM', '25 cM', '40 cM'], 1, '120/600 = 20%.', 'Linkage'],
        ['A–B 10, B–C 4, A–C 14: order?', ['A B C', 'B A C', 'A C B', 'C A B'], 0, 'A–C sabse bada = ends; B beech me.', 'Linkage'],
        ['Maximum recombination frequency?', ['25%', '50%', '75%', '100%'], 1, '50% (independent jaisa).', 'Linkage'],
        ['y–w genes ke beech recombination 1.3% batata hai:', ['Door', 'Tightly linked', 'Alag chromosome', 'Sex-limited'], 1, 'Kam = tight.', 'Linkage'],
        ['Dihybrid F₂ ratio 9:3:3:1 se bahut alag ho to:', ['Genes linked', 'Dominance', 'Co-dominance', 'Mutation'], 0, 'Linkage ka signature.', 'Linkage'],
        ['Male grasshopper ke chromosome:', ['XX + autosomes', 'XY + autosomes', 'X + autosomes (XO)', 'ZZ'], 2, 'XO.', 'Sex'],
        ['Fowl me sex kaun decide karta hai?', ['Sperm', 'Egg', 'Dono', 'Environment'], 1, 'Female ZW.', 'Sex'],
        ['3 daughters ke baad 4th child boy hone ki probability?', ['1/16', '1/2', '1/8', '1/4'], 1, 'Independent, ½.', 'Sex'],
        ['Honey bee drone me chromosome?', ['32', '16', '8', '64'], 1, 'Haploid.', 'Sex'],
        ['Drone ke gametes banane ki process:', ['Meiosis', 'Mitosis', 'Amitosis', 'Parthenogenesis'], 1, 'Haploid → mitosis.', 'Sex'],
        ['Honey bee queen × drone ki beti me chromosome?', ['16', '32', '48', '8'], 1, '16 + 16.', 'Sex'],
        ['Point mutation example:', ['Down’s', 'Sickle cell', 'Turner', 'Klinefelter'], 1, 'GAG→GUG.', 'Mutation'],
        ['Frame-shift mutation kis se?', ['Substitution', 'Deletion/insertion', 'Polyploidy', 'Trisomy'], 1, 'Base add/delete.', 'Mutation'],
        ['Mutagen:', ['UV', 'Visible light', 'Sound', 'Infrared'], 0, 'UV radiation.', 'Mutation'],
        ['Sickle cell me 6th amino acid:', ['Glu→Val', 'Val→Glu', 'Gly→Ala', 'Pro→Leu'], 0, 'GAG→GUG.', 'Disorders'],
        ['Carrier × carrier (sickle): normal-looking child ke carrier hone ki probability?', ['1/4', '1/2', '2/3', '3/4'], 2, '2/(1+2).', 'Disorders'],
        ['Carrier parents ke 2 bachche: kam se kam ek affected?', ['1/16', '7/16', '9/16', '1/2'], 1, '1 − (¾)² = 7/16.', 'Disorders'],
        ['Carrier mother × normal father: haemophilic son (sab bachchon me)?', ['1/2', '1/4', '1/8', '0'], 1, '½ sons × ½ affected.', 'X-linked'],
        ['Colour-blind father × normal homozygous mother: beti?', ['Colour blind', 'Carrier', 'Normal non-carrier', '50% affected'], 1, 'XᶜX.', 'X-linked'],
        ['Colour-blind ♀ × normal ♂: sons?', ['Sab normal', 'Sab colour blind', '50%', '25%'], 1, 'XᶜXᶜ × XY.', 'X-linked'],
        ['Normal parents ka colour-blind son: mother?', ['Affected', 'Carrier', 'Normal homozygous', 'Koi bhi'], 1, 'Mother ne Xᶜ diya.', 'X-linked'],
        ['Haemophilia females me rare kyun?', ['Dominant', 'Dono X affected + father haemophilic chahiye', 'Y-linked', 'Autosomal'], 1, 'Father later stage tak survive nahi.', 'X-linked'],
        ['Pedigree: unaffected parents → affected beti:', ['X-linked recessive', 'Autosomal recessive', 'Autosomal dominant', 'X-linked dominant'], 1, 'Beti affected, parents unaffected.', 'Pedigree'],
        ['Affected father → sab beti affected, koi son nahi:', ['X-linked dominant', 'Autosomal dominant', 'XLR', 'Autosomal recessive'], 0, 'Father → beti X.', 'Pedigree'],
        ['Pedigree me double line:', ['Divorce', 'Consanguineous mating', 'Twins', 'Adoption'], 1, 'Relatives.', 'Pedigree'],
        ['Down’s syndrome ka total chromosome:', ['45', '46', '47', '48'], 2, 'Trisomy 21.', 'Chromosomal'],
        ['Turner’s syndrome karyotype:', ['44+XXY', '44+XO', '44+XYY', '44+XXX'], 1, '45, X0.', 'Chromosomal'],
        ['Klinefelter:', ['Female sterile', 'XXY male sterile', 'XO', 'XYY'], 1, '47, XXY.', 'Chromosomal'],
        ['Cytokinesis fail → poora set extra:', ['Aneuploidy', 'Polyploidy', 'Trisomy', 'Monosomy'], 1, 'Plants me common.', 'Chromosomal'],
        ['Non-disjunction meiosis I: gametes?', ['Sab normal', 'Sab abnormal (n±1)', 'Half abnormal', 'Sab diploid'], 1, '[Extra] Dono homologs ek taraf → 4 gametes abnormal.', 'Chromosomal'],
        ['Non-disjunction meiosis II: abnormal gametes?', ['0', '2 of 4', '4 of 4', '1 of 4'], 1, '[Extra] Sirf ek secondary cell fail.', 'Chromosomal'],
        ['Thalassemia vs sickle:', ['Dono qualitative', 'Thal quantitative, sickle qualitative', 'Thal qualitative', 'Dono X-linked'], 1, 'NCERT.', 'Disorders'],
        ['Myotonic dystrophy:', ['Autosomal recessive', 'Autosomal dominant', 'X-linked recessive', 'Y-linked'], 1, 'Fig 4.14a.', 'Disorders'],
        ['α-thalassemia genes:', ['HBB chr 11', 'HBA1/HBA2 chr 16', 'HBB chr 16', 'chr X'], 1, '4 genes (2 per parent).', 'Disorders'],
        ['Kon sa disorder autosomal recessive nahi?', ['PKU', 'Sickle', 'Colour blindness', 'Thalassemia'], 2, 'X-linked.', 'Disorders'],
        ['Law of purity of gametes:', ['Dominance', 'Segregation', 'Independent assortment', 'Linkage'], 1, 'Gamete me ek allele.', 'Mendel'],
        ['F₁ dihybrid RrYy ke pollen types:', ['2', '4', '8', '16'], 1, 'RY Ry rY ry.', 'Dihybrid'],
        ['Heterozygous gene pairs n=4: F₂ combinations?', ['16', '64', '256', '81'], 2, '4⁴.', 'Dihybrid'],
        ['Law of dominance explains:', ['F₁ ek parent jaisa', 'Gamete purity', '9:3:3:1', 'Linkage'], 0, 'F₁.', 'Mendel'],
        ['Hemizygous:', ['Do alleles same', 'Ek allele (male X-linked)', 'Do alleles alag', 'No allele'], 1, '[Extra] Male X-linked genes.', 'X-linked'],
        ['Sickle cell heterozygote:', ['Disease', 'Carrier (trait), malaria partial protection', 'Normal no allele', 'Sterile'], 1, '[Extra] Heterozygote advantage.', 'Disorders'],
        ['Cystic fibrosis inheritance:', ['AR', 'AD', 'XLR', 'XLD'], 0, 'Autosomal recessive.', 'Disorders'],
        ['Genetic maps kaha use hue?', ['Human Genome Project ke starting point', 'Mitosis', 'Photosynthesis', 'Evolution only'], 0, 'NCERT 4.3.3.', 'Linkage'],
        ['Morgan ke experiment me genes kis chromosome par?', ['Autosome', 'X chromosome', 'Y', 'Mitochondria'], 1, 'Sex-linked.', 'Linkage'],
        ['Mutation + recombination = ?', ['Variation', 'Replication', 'Translation', 'Transcription'], 0, 'DNA me variation.', 'Mutation'],
        ['Human male gametes me X:Y?', ['1:1', '2:1', '3:1', 'Sab X'], 0, '50:50.', 'Sex'],
        ['Skin colour 3 gene: genotype AaBbCc phenotype?', ['Darkest', 'Intermediate', 'Lightest', 'Albino'], 1, '3 dominant alleles.', 'Polygenic'],
        ['Round seed Bb me starch grain size?', ['Large', 'Small', 'Intermediate', 'Nahi'], 2, 'Incomplete dominance at grain level.', 'Dominance'],
        ['Sex-linked recessive transmission pattern:', ['Father→son', 'Carrier mother→son', 'Beti→beti only', 'Mitochondrial'], 1, 'Criss-cross.', 'X-linked'],
        ['XXX baby kaise?', ['Abnormal sperm', 'Abnormal ovum (n+1)', 'Do sperm', 'Polyploidy'], 1, 'Non-disjunction in mother.', 'Chromosomal'],
        ['F₁ tall × F₁ tall → F₃ analysis: kitne tall F₂ homozygous?', ['1/3', '1/2', '2/3', '1/4'], 0, 'TT:Tt = 1:2.', 'Monohybrid']
      ];
      return Q.map(function (r, i) { return { id: 'q' + (i + 1), q: r[0], o: r[1], a: r[2], why: r[3], tag: r[4] }; });
    })(),
    ncertQs: [
      { q: '1. Mendel ke experiment ke liye pea plant chunne ke advantages batao.', a: '**Garden pea** me: (i) **clearly contrasting traits** (7 pairs), (ii) **true-breeding varieties** available, (iii) **short life cycle**, kai seeds per pod → bade sample, (iv) **self-pollinating bisexual flower** — control ke saath cross ke liye emasculation + pollination, (v) traits **blend nahi** hote. Isse Mendel statistical analysis kar paye.' },
      { q: '2. Differentiate: (a) Dominance aur Recessive (b) Homozygous aur Heterozygous (c) Monohybrid aur Dihybrid.', a: '**(a)** Dominant = heterozygote me express hone wala allele/trait (functional allele); recessive = sirf homozygous me express, heterozygote me suppress. **(b)** Homozygous = dono alleles same (TT, tt); heterozygous = alag (Tt). **(c)** Monohybrid = ek character me hybrid (Tt), cross TT × tt, F₂ 3:1; dihybrid = do characters me hybrid (RrYy), cross RRYY × rryy, F₂ 9:3:3:1.' },
      { q: '3. Ek diploid organism 4 loci ke liye heterozygous hai — kitne types ke gametes?', a: '**2⁴ = 16** types (independent assortment maan kar).' },
      { q: '4. Monohybrid cross se Law of Dominance samjhao.', a: 'Tall (TT) × dwarf (tt) → F₁ sab **Tt, tall**. Dono alleles F₁ me hain par sirf **T** express hota hai — T **dominant**, t **recessive**. F₂ me 3 tall : 1 dwarf. Law: (i) characters discrete **factors** se control, (ii) factors **pairs** me, (iii) dissimilar pair me **ek dominant** doosre ko suppress karta hai.' },
      { q: '5. Test-cross define karo aur design karo.', a: '**Dominant phenotype wale organism (genotype unknown) × homozygous recessive parent.** Design: unknown violet (WW ya Ww) × white (ww). **WW × ww → sab Ww (violet)**; **Ww × ww → ½ Ww violet : ½ ww white (1:1)**. Result dekh kar unknown ka genotype pata chalta hai.' },
      { q: '6. Homozygous female × heterozygous male (single locus): F₁ me phenotypic distribution Punnett se nikalo.', a: 'TT (♀) × Tt (♂): gametes T | T, t → **TT : Tt = 1 : 1**; phenotype **sab tall (dominant)**. (Recessive allele ke liye tt ke bina koi recessive phenotype nahi.)' },
      { q: '7. TtYy (tall, yellow) × Ttyy (tall, green): offspring me (a) tall green (b) dwarf green ka proportion?', a: 'Tt × Tt → ¾ tall, ¼ dwarf; Yy × yy → ½ yellow, ½ green. **(a) tall green = ¾ × ½ = 3/8.** **(b) dwarf green = ¼ × ½ = 1/8.**' },
      { q: '8. Do heterozygous parents cross kiye; do loci linked hain. Dihybrid cross me F₁ me phenotypic distribution kya hogi?', a: 'Agar **linked aur crossing over nahi (complete linkage)**: coupling (RY/ry × RY/ry) → **3 round-yellow : 1 wrinkled-green** (parental only); repulsion (Ry/rY × Ry/rY) → 1 round-green : 2 round-yellow : 1 wrinkled-yellow. **Incomplete linkage (crossing over)** me **parental types zyada, recombinants kam**; ratio **9:3:3:1 se alag**. Genes jitne door, recombinants utne zyada (50% tak).' },
      { q: '9. T.H. Morgan ka genetics me contribution (briefly).', a: 'Drosophila par **chromosomal theory ka experimental verification**; **sex-linkage** (X chromosome par genes) dikhayi; **linkage** aur **recombination** terms diye (parental combinations zyada); **tight vs loose linkage** (y–w 1.3%, w–m 37.2%); student **Sturtevant** se **gene mapping**.' },
      { q: '10. Pedigree analysis kya hai? Kaise useful?', a: 'Family ki kai generations me kisi trait ka **family-tree** me analysis. Humans me control crosses nahi → alternative. **Use:** trait **dominant/recessive**, **autosomal/X-linked** pata karna; **carriers** pehchanna; genetic disorders ka **risk estimate** aur counselling.' },
      { q: '11. Humans me sex kaise determine hota hai?', a: '**XY type**: 22 pairs autosomes + XX (female) / XY (male). Male **50% X-sperm aur 50% Y-sperm**, female sirf **X ovum**. X-sperm + ovum → **XX girl**; Y-sperm + ovum → **XY boy**. **Sperm sex decide karta hai**; har pregnancy me 50:50.' },
      { q: '12. Child ka blood group O hai; father A, mother B. Parents ke genotype aur doosre bachchon ke possible genotypes?', a: 'O = **ii** → dono parents me **i**. **Father Iᴬi, mother Iᴮi.** Doosre bachche: **IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), ii (O)** — chaaron ¼ chance.' },
      { q: '13. Explain with example: (a) Co-dominance (b) Incomplete dominance.', a: '**(a) Co-dominance:** heterozygote me **dono alleles apna phenotype** express — ABO me **IᴬIᴮ = AB** (RBC par A aur B dono sugar). **(b) Incomplete dominance:** F₁ **intermediate** — snapdragon **RR red × rr white → Rr pink**; F₂ **1 red : 2 pink : 1 white**.' },
      { q: '14. Point mutation kya hai? Ek example.', a: '**DNA me single base pair ka change.** Example: **sickle-cell anaemia** — β-globin gene ke 6th codon me **GAG → GUG** (Glu → Val).' },
      { q: '15. Chromosomal theory of inheritance kisne propose kiya?', a: '**Walter Sutton aur Theodor Boveri (1902)**; Sutton ne naam diya. **Verification: T.H. Morgan.**' },
      { q: '16. Do autosomal genetic disorders aur unke symptoms.', a: '**Sickle-cell anaemia** (autosomal recessive): RBC sickle-shaped, anaemia, blockage. **Phenylketonuria** (autosomal recessive): phenylalanine accumulation → mental retardation, kam hair/skin pigment. (Aur: **Thalassemia** — anaemia; **Down’s syndrome** — autosomal aneuploidy, trisomy 21.)' },
      { q: 'In-text: Tall F₂ plant ko self karne par kya milega?', a: 'TT → sab tall. Tt → **3 tall : 1 dwarf**. Isliye F₂ tall me 1/3 TT, 2/3 Tt.' },
      { q: 'In-text: ABO me kitne phenotypes possible?', a: '**4** (A, B, AB, O) — 6 genotypes se.' },
      { q: 'In-text: Birds me sex-determination alag kaise? Sperm ya egg?', a: 'Birds me **female ZW (heterogametic)**, male ZZ; **egg (Z ya W) chick ka sex decide** karta hai.' },
      { q: 'In-text: XO type me male aur female me chromosome number barabar hote hain?', a: '**Nahi** — male me ek X kam (grasshopper male 23, female 24).' },
      { q: 'In-text: Table 4.3 me column A/B chromosome ya gene — kaise decide?', a: '**Decide nahi ho sakta** — dono columns me behaviour identical (pairs, segregation, independent assortment). Yahi **Sutton–Boveri ka parallelism**.' }
    ],

    link: {
      intro: 'NEET me marks wahan katte hain jahan **ek chapter ka concept doosre chapter se judta hai**. Neeche har card me: 🔗 link, ⚠️ “students yahan miss karte hain” aur 🤔 “socho” (tap karke answer dekho). Is chapter ka sabse bada link: **gene = DNA = Chapter 5**, **chromosome movement = Cell division (XI)**, aur **disorders = Human health + Biotech**.',
      map: [
        ['Molecular Basis of Inheritance (Ch 5)', 'Gene = DNA, central dogma, genetic code, mutation', 'Mendel ka factor = DNA segment; allele = nucleotide sequence difference; sickle cell GAG→GUG; frame-shift.'],
        ['Cell Cycle & Cell Division (XI)', 'Meiosis I/II, synapsis, crossing over, S/G2 phases, cytokinesis', 'Segregation, independent assortment, crossing over/recombination, non-disjunction, polyploidy yahin ka cytology.'],
        ['Evolution (Ch 6)', 'Variation, mutation, Hardy–Weinberg, natural selection', 'Mutation + recombination = variation (raw material); sickle allele & malaria; polyploid speciation.'],
        ['Human Health & Disease (XII)', 'Cancer, genetic disorders, immune system', 'Chromosomal aberrations in cancer; genetic disorders; genetic counselling ke baad ke chapters.'],
        ['Human Reproduction & Reproductive Health (XII)', 'Gametogenesis, fertilisation, amniocentesis, infertility', 'Sperm X/Y decides sex; sex-determination test ban; Klinefelter/Turner sterile; amniocentesis for karyotype.'],
        ['Sexual Reproduction in Flowering Plants (XII)', 'Pollination, emasculation, double fertilisation', 'Mendel ka emasculation/bagging; endosperm (3n) genotype; self-pollination → true-breeding.'],
        ['Biotechnology: Principles & Applications (XII)', 'PCR, gene therapy, DNA fingerprinting, RFLP', 'Genetic disease diagnosis, gene therapy (ADA), VNTR Mendelian inheritance; genetic maps → HGP.'],
        ['Strategies for Enhancement in Food Production (XII)', 'Plant & animal breeding, heterosis, mutation breeding', 'Test cross, hybrid vigour, inbreeding depression, polyploidy, mutation breeding; Sahiwal (intro).'],
        ['Body Fluids & Circulation (XI)', 'Blood groups, Rh factor, clotting, haemoglobin', 'ABO antigens/antibodies, Rh incompatibility; haemophilia = clotting cascade protein; thalassemia & Hb.'],
        ['Biomolecules (XI)', 'Enzymes, proteins, amino acids, polysaccharides', 'Dominance = functional enzyme; PKU enzyme; Glu→Val change; RBC sugar polymers; starch branching enzyme.'],
        ['Cell: The Unit of Life (XI)', 'Nucleus, chromosomes (centromere types), karyotype', 'Chromosome morphology; karyotype se Down/Turner/Klinefelter identification.'],
        ['Reproduction in Organisms (XII)', 'Asexual vs sexual, variation, parthenogenesis', 'Sexual reproduction = variation source; honey bee parthenogenesis.']
      ],
      cards: [
        { id: 'l1', t: 'Ch 4 ↔ Molecular Basis of Inheritance (Ch 5) — gene ka “DNA wala chehra”', emoji: '🧬', c: '244,63,94', with: 'Molecular Basis of Inheritance',
          links: [
            '**Mendel ka “factor” = gene = DNA segment** (Ch 5: gene = functional DNA unit). Ch 4 batata hai gene **kya karta hai**, Ch 5 batata hai **kya hai aur kaise express** hota hai.',
            '**Allele** = same locus ka sequence-variant. **Dominant allele = functional protein/enzyme**, recessive = **non-functional** (Step 8) — Ch 5 ka transcription–translation yahin explain karta hai.',
            '**Sickle cell:** Ch 4 me autosomal recessive; Ch 5 me **GAG→GUG point mutation, Glu→Val**. **Frame-shift** Ch 5 ke triplet code se samajh aata hai.',
            '**Pedigree + VNTR** (DNA fingerprinting) — dono **Mendelian inheritance** par.',
            '**Colour blindness & haemophilia genes** = X par DNA sequences; **mutation** unka karan.'],
          miss: 'Students sickle cell ko **frame-shift** ya **chromosomal** bata dete hain. Sahi: **point (substitution)**. Aur “recessive = bekaar gene” samajhte hain — actually **loss of function**.',
          think: { q: 'GAG ki jagah GAA ho jaye to sickle cell hoga?', a: '**Nahi.** GAA bhi **Glu** code karta hai (genetic code **degenerate**) — **silent mutation**. Sickle cell me **GUG (Val)** aata hai, isliye problem.' } },
        { id: 'l2', t: 'Ch 4 ↔ Cell Division (XI) — meiosis hi Mendel ka mechanism hai', emoji: '🔬', c: '56,189,248', with: 'Cell Cycle & Cell Division',
          links: [
            '**Segregation = anaphase I / II** me homologs/chromatids ka alag hona; gamete ko ek allele.',
            '**Independent assortment = metaphase I** me bivalents ka random orientation (Fig 4.9) → 2ⁿ gametes.',
            '**Crossing over = pachytene (prophase I)**, non-sister chromatids; **recombinase**; chiasmata diplotene me dikhte.',
            '**Non-disjunction** (meiosis I/II) → n+1, n−1 gametes → trisomy/monosomy. **Polyploidy** = cytokinesis fail.',
            '**Mitosis vs meiosis:** drone sperm **mitosis** se; queen eggs **meiosis** se.'],
          miss: 'Students “independent assortment” aur “crossing over” dono ko recombination ka karan maan lete hain — **assortment alag chromosomes ke genes**, **crossing over same chromosome ke linked genes** ko recombine karta hai.',
          think: { q: 'Linked genes ke beech crossing over na ho to F₁ dihybrid test cross me kya milega?', a: '**Sirf parental types (1:1).** Crossing over se hi **recombinant** classes aate hain; distance jitna zyada, recombinants utne zyada.' } },
        { id: 'l3', t: 'Ch 4 ↔ Evolution (Ch 6) — variation ka source', emoji: '🦎', c: '168,85,247', with: 'Evolution',
          links: [
            '**Variation = recombination + mutation** (NCERT 4.7). Natural selection inhi variations par kaam karta hai.',
            '**Hardy–Weinberg** (p² + 2pq + q²) allele frequencies ke liye; ek locus ke 2 alleles = Mendelian 1:2:1 jaisa binomial.',
            '**Sickle allele + malaria:** heterozygote me partial protection → balancing selection (Extra).',
            '**Polyploidy** plants me instant speciation; **polygenic traits** par selection (directional/stabilising/disruptive).',
            '**Chromosomal aberrations** (inversion/translocation) reproductive isolation.'],
          miss: 'Mutation “harmful hi hota hai” bol dete hain — kai **neutral/beneficial**; evolution ke liye **raw material** wahi.',
          think: { q: 'p = 0.9, q = 0.1: carrier frequency kitni?', a: '2pq = 2×0.9×0.1 = **0.18 (18%)**; affected q² = 1%.' } },
        { id: 'l4', t: 'Ch 4 ↔ Human Health & Disease — genetic disorders aur cancer', emoji: '🩺', c: '34,197,94', with: 'Human Health & Disease',
          links: [
            'Genetic disorders (Mendelian + chromosomal) **Chapter 4** me; **cancer** me **chromosomal aberrations** common (NCERT 4.7).',
            '**Genetic counselling**, pedigree analysis, **karyotyping** — diagnosis tools.',
            '**Immune system:** ABO antibodies; **Rh incompatibility** → erythroblastosis foetalis (Extra).',
            '**Mutagens** (UV, X-rays, gamma) = **carcinogens** bhi.'],
          miss: '“Genetic disease = infectious nahi, par **inherited**” — dominant/recessive/X-linked ka pattern pedigree se decide hota hai.',
          think: { q: 'Do carrier parents ke 4 bachche — saare normal hone ki probability?', a: '(¾)⁴ = **81/256 ≈ 31.6%**.' } },
        { id: 'l5', t: 'Ch 4 ↔ Reproduction chapters — gamete, fertilisation, sex', emoji: '👶', c: '236,72,153', with: 'Human Reproduction · Plant Reproduction',
          links: [
            '**Spermatogenesis** me X:Y = 1:1 → sex 50:50. **Ovum hamesha X.**',
            '**Plant endosperm 3n:** TT × tt me endosperm genotype **TTt**; Tt × Tt me TTT, TTt, Ttt, ttt (Extra).',
            '**Emasculation + bagging** (Mendel) = plant breeding ke steps.',
            '**Klinefelter/Turner** — gonad development aur secondary sexual characters.',
            '**Amniocentesis:** foetal karyotype → Down, Turner, Klinefelter detect; sex-determination misuse ban.'],
          miss: 'Triploid endosperm ka genotype bhool jaate hain (Extra) — NEET me kabhi kabhi aata hai.',
          think: { q: 'Mother Tt × father tt: seed ke embryo aur endosperm ke genotype?', a: 'Egg T → **embryo Tt, endosperm TTt** (2 polar nuclei T,T + sperm t). Egg t → **embryo tt, endosperm ttt**. Dono combos 1:1.' } },
        { id: 'l6', t: 'Ch 4 ↔ Biotechnology — gene tools', emoji: '🧪', c: '16,185,129', with: 'Biotechnology (Principles & Applications)',
          links: [
            '**PCR/ probes** se mutations (sickle, thalassemia) ka prenatal diagnosis.',
            '**Gene therapy:** defective allele ki jagah functional gene (ADA deficiency).',
            '**DNA fingerprinting:** VNTR/polymorphic loci Mendelian tarah inherit hote hain.',
            '**Genetic maps** → Human Genome Project (NCERT 4.3.3).',
            '**Transgenic crops** Mendel ke principles par breed hote hain.'],
          miss: '“Gene therapy sab disease theek karti hai” — sirf **single-gene (Mendelian)** disorders ke liye practical.',
          think: { q: 'RFLP se sickle cell kaise pata chalta hai (Extra)?', a: 'Mutation ek **restriction site** badal deti hai → fragment pattern alag → HbA vs HbS.' } },
        { id: 'l7', t: 'Ch 4 ↔ Body Fluids & Circulation — blood groups aur clotting', emoji: '🩸', c: '244,63,94', with: 'Body Fluids and Circulation',
          links: [
            '**ABO antigens (sugar)** RBC par; plasma me **antibodies** (anti-A, anti-B) — transfusion compatibility.',
            '**O = universal donor** (koi antigen nahi), **AB = universal recipient**.',
            '**Rh factor** (Extra): Rh⁻ mother × Rh⁺ father → erythroblastosis foetalis.',
            '**Haemophilia** = clotting cascade ka ek protein (factor VIII/IX); X-linked recessive.',
            '**Thalassemia/sickle** = haemoglobin (RBC) disorders.'],
          miss: 'Genotype aur antibody ko mix kar dete hain: **A group = anti-B antibody**, genotype IᴬIᴬ/Iᴬi.',
          think: { q: 'Group O ka child transfusion me kisse blood le sakta hai?', a: 'Sirf **O**. (O ke plasma me anti-A aur anti-B dono.)' } },
        { id: 'l8', t: 'Ch 4 ↔ Biomolecules — enzyme, protein, haemoglobin', emoji: '🧫', c: '245,158,11', with: 'Biomolecules',
          links: [
            '**Dominance = functional enzyme** (Step 8); enzyme = protein.',
            '**PKU:** phenylalanine hydroxylase — amino acid metabolism (phenylalanine→tyrosine).',
            '**Glu→Val:** polar/charged → non-polar hydrophobic; haemoglobin polymerisation.',
            '**Starch:** amylose/amylopectin; branching enzyme absent in wrinkled pea.',
            '**Haemoglobin:** 4 globin chains (2α + 2β) — thalassemia me reduced synthesis.'],
          miss: 'Thalassemia me Hb ka **structure normal** par **quantity kam**; sickle me quantity normal par **structure galat**.',
          think: { q: 'Val me Glu se kya farak (charge)?', a: 'Glu **negative charge** (acidic); Val **neutral non-polar** → surface hydrophobic patch → sticky polymerisation.' } },
        { id: 'l9', t: 'Ch 4 ↔ Animal kingdom — sex-determination ke alag-alag systems', emoji: '🐝', c: '34,197,94', with: 'Animal kingdom · Reproduction',
          links: [
            '**Insects:** grasshopper XO, Drosophila XY (X:A ratio), honey bee haplodiploid.',
            '**Birds, reptiles (kuch), butterflies:** ZW.',
            '**Parthenogenesis:** honey bee drone; (Extra) kuch lizards, aphids.',
            '**Mammals:** SRY gene on Y (Extra); Turner/Klinefelter se evidence ki Y male-determining hai.'],
          miss: 'Sab animals me XY nahi — **ZW** (birds) aur **haplodiploid** (bee) alag.',
          think: { q: 'Ek bird egg ka sex kab fix hota hai?', a: 'Fertilisation par — **egg ka Z ya W** decide karta hai (sperm hamesha Z).' } }
      ],
      missed: [
        { t: 'Gene vs allele vs locus', body: '**Locus = jagah**, **gene = unit**, **allele = variant**. Alag characters ke genes alleles nahi.' },
        { t: 'Meiosis ↔ Mendel', body: 'Segregation = anaphase; independent assortment = metaphase I orientation; crossing over = pachytene. Teeno alag stage.' },
        { t: 'Dominance ≠ frequency', body: 'Dominant allele common ho ye zaruri nahi; recessive = loss of function.' },
        { t: 'ABO ke 3 ideas ek saath', body: 'Dominance (Iᴬ,Iᴮ > i) + co-dominance (IᴬIᴮ) + multiple alleles (3 alleles, population level).' },
        { t: 'Sex-linked ≠ sex-limited', body: 'X-linked genes dono sexes me; male me hemizygous hone ki wajah se zyada visible.' },
        { t: 'Sickle cell ke 3 levels', body: 'DNA (GAG→GTG), mRNA (GAG→GUG), protein (Glu→Val), cell (sickle RBC), disease (autosomal recessive).' },
        { t: 'Chromosomal vs Mendelian', body: 'Down/Turner/Klinefelter = **chromosome number**, Mendelian = **single gene**; Mendelian pedigree se trace.' },
        { t: 'Honey bee ka meiosis/mitosis', body: 'Queen = meiosis; drone = mitosis (haploid hone ki wajah se).' }
      ]
    },
    viz: []
  };

  /* ------------------------------------------------------------------ PYQ (verified sources) */
  (function () {
    var T = {
      M: 'Mendel & laws', D: 'Dominance patterns', B: 'ABO blood groups', L: 'Linkage & mapping',
      C: 'Chromosomal theory & history', S: 'Sex determination', X: 'X-linked & pedigree',
      G: 'Mendelian disorders', K: 'Chromosomal disorders', U: 'Mutation & ploidy'
    };
    var COL = { M: '34,197,94', D: '244,63,94', B: '168,85,247', L: '245,158,11', C: '56,189,248', S: '16,185,129', X: '236,72,153', G: '244,63,94', K: '168,85,247', U: '56,189,248' };
    var R = [
      /* ---------- Re-NEET 2026 (21 Jun) ---------- */
      ['Re-NEET 2026', 'Statement I: Down’s syndrome is caused by the absence of one of the X-chromosomes. Statement II: Turner’s syndrome is caused by the presence of an additional copy of the chromosomes.', ['Both I and II are correct', 'Both I and II are incorrect', 'I is correct, II is incorrect', 'I is incorrect, II is correct'], 1, 'Down = **extra chromosome 21 (trisomy)**; Turner = **absence of one X (45, X0)**. Dono statements ek-doosre ke description se **ulte** → dono galat.', 'K'],
      ['Re-NEET 2026', 'For a person with blood group ‘O’, which of the following is NOT a possible combination of parents’ blood group genotypes?', ['Father: Iᴬi and Mother: Iᴮi', 'Father: Iᴬi and Mother: Iᴬi', 'Father: Iᴮi and Mother: Iᴮi', 'Father: IᴬIᴮ and Mother: Iᴬi'], 3, 'O = **ii** → **dono parents me i** chahiye. **IᴬIᴮ** parent me i hai hi nahi → O child impossible.', 'B'],
      ['Re-NEET 2026', 'Assertion A: Mendel observed that F₁ progeny plants are all tall and none are dwarf. Reason R: Stem height is a contrasting trait, with tall being dominant and dwarf being recessive.', ['Both A and R are correct, R is the correct explanation', 'Both A and R are correct, R is not the correct explanation', 'A is correct, R is not correct', 'A is not correct, R is correct'], 0, 'Tall (T) dominant over dwarf (t) → F₁ Tt sab tall. R hi A ka karan hai.', 'M'],
      /* ---------- NEET 2026 (3 May — cancelled) ---------- */
      ['NEET 2026 (3 May, cancelled)', 'Match List-I with List-II. A Incomplete dominance · B Co-dominance · C Pleiotropy · D Polygenic inheritance — I Human skin colour · II Antirrhinum flower colour · III Phenylketonuria · IV ABO blood groups', ['A-II, B-IV, C-III, D-I', 'A-I, B-III, C-II, D-IV', 'A-II, B-I, C-III, D-IV', 'A-I, B-IV, C-III, D-II'], 0, 'Incomplete = **Antirrhinum (II)**; Co-dominance = **ABO (IV)**; Pleiotropy = **PKU (III)**; Polygenic = **skin colour (I)**.', 'D'],
      ['NEET 2026 (3 May, cancelled)', 'Which statements are true for sex determination in honeybees? A Fertilised egg (sperm + egg) → female (queen/worker). B Unfertilised egg → male by parthenogenesis. C Male has half the chromosomes of female. D Males produce sperm by meiosis. E Honeybees have haplodiploid system.', ['B, C, D and E only', 'A, B, C and D only', 'A, B, D and E only', 'A, B, C and E only'], 3, '**D galat** — drone haploid hai, **sperm mitosis** se banta hai (meiosis nahi). Baaki sab NCERT 4.6.2.', 'S'],
      ['NEET 2026 (3 May, cancelled)', 'Probability of children with ‘O’ blood group when mother is heterozygous ‘A’ and father is heterozygous ‘B’:', ['50%', '0%', '75%', '25%'], 3, 'Iᴬi × Iᴮi → IᴬIᴮ, Iᴬi, Iᴮi, **ii** — 1/4 = **25%** O.', 'B'],
      ['NEET 2026 (3 May, cancelled)', 'In a grasshopper species some members have 23 and others 24 chromosomes. The 23 and 24 chromosome-bearing members are:', ['all males', 'all females', 'females and males, respectively', 'males and females, respectively'], 3, 'Grasshopper **XO**: male = autosomes + X (**23**); female = XX (**24**).', 'S'],
      ['NEET 2026 (3 May, cancelled)', 'In which animal do haploid cells divide mitotically to produce gametes?', ['Male honeybees', 'Male grasshoppers', 'Male earthworms', 'Male frogs'], 0, '**Drone** haploid hai → meiosis nahi ho sakta → **mitosis** se sperm.', 'S'],
      /* ---------- NEET 2025 ---------- */
      ['NEET 2025', 'What is the pattern of inheritance for polygenic traits?', ['Autosomal dominant pattern', 'X-linked recessive inheritance pattern', 'Mendelian inheritance pattern', 'Non-Mendelian inheritance pattern'], 3, 'Polygenic = **kai genes, additive effect, environment** → simple Mendelian ratios nahi; options me **non-Mendelian** sahi.', 'D'],
      ['NEET 2025', 'Genes R and Y follow independent assortment. If RRYY produces round yellow seeds and rryy wrinkled green seeds, the phenotypic ratio of F₂ generation will be:', ['9 : 3 : 3 : 1', '9 : 7', '1 : 2 : 1', '3 : 1'], 0, 'Dihybrid F₂ = **9:3:3:1** (round yellow : round green : wrinkled yellow : wrinkled green).', 'M'],
      /* ---------- NEET 2024 ---------- */
      ['NEET 2024', 'A pink-flowered Snapdragon plant was crossed with a red-flowered Snapdragon plant. What phenotype(s) are expected in the progeny?', ['Only red flowered plants', 'Red flowered as well as pink flowered plants', 'Only pink flowered plants', 'Red, pink as well as white flowered plants'], 1, 'Rr (pink) × RR (red) → **RR : Rr = 1 : 1** → red + pink. White (rr) possible nahi.', 'D'],
      ['NEET 2024', 'In a plant, black seed colour (BB/Bb) is dominant over white (bb). To find the genotype of a black-seeded plant, you will cross it with:', ['BB', 'bb', 'Bb', 'BB/Bb'], 1, '**Test cross** — recessive **bb** parent se.', 'M'],
      ['NEET 2024', 'Which can be explained on the basis of Mendel’s Law of Dominance? A One of a pair of factors is dominant, other recessive. B Alleles do not show any expression and both characters appear as such in F₂. C Factors occur in pairs in diploid plants. D Discrete unit controlling a character is called a factor. E Only one of the parental characters is expressed in a monohybrid cross.', ['A, B and C only', 'A, C, D and E only', 'B, C and D only', 'A, B, C, D and E'], 1, 'NCERT 4.2.1: (i) discrete factors (ii) pairs (iii) dominant/recessive. **B = segregation** hai, dominance nahi.', 'M'],
      ['NEET 2024', 'Match List I with II. A Two or more alternative forms of a gene · B Cross of F₁ with homozygous recessive parent · C Cross of F₁ with any of the parents · D Number of chromosome sets in plant — I Back cross · II Ploidy · III Allele · IV Test cross', ['A-I, B-II, C-III, D-IV', 'A-II, B-I, C-III, D-IV', 'A-III, B-IV, C-I, D-II', 'A-IV, B-III, C-II, D-I'], 2, 'Allele–III, **test cross–IV**, **back cross–I**, ploidy–II. (List text solution se reconstruct kiya.)', 'M'],
      ['NEET 2024', 'As per ABO system, father is B⁺, mother is A⁺ and child is O⁺. Their respective genotypes can be — A: Iᴮi / Iᴬi / ii · B: IᴮIᴮ / IᴬIᴬ / ii · C: IᴬIᴮ / iIᴬ / Iᴮi · D: Iᴬi / Iᴮi / Iᴬi · E: iIᴮ / iIᴬ / IᴬIᴮ', ['A only', 'B only', 'C & B only', 'D & E only'], 0, 'Child ii → **dono parents me i**. Father Iᴮi (B), mother Iᴬi (A), child ii (O) = **option A**.', 'B'],
      ['NEET 2024', 'Match List I with II. A Down’s syndrome · B α-Thalassemia · C β-Thalassemia · D Klinefelter’s syndrome — I 11th chromosome · II ‘X’ chromosome · III 21st chromosome · IV 16th chromosome', ['A-I, B-II, C-III, D-IV', 'A-II, B-III, C-IV, D-I', 'A-III, B-IV, C-I, D-II', 'A-IV, B-I, C-II, D-III'], 2, 'Down = **21**; α-thal = **16** (HBA1/HBA2); β-thal = **11** (HBB); Klinefelter = extra **X**. (List text solution se reconstruct.)', 'K'],
      /* ---------- NEET 2023 ---------- */
      ['NEET 2023', 'The phenomenon of pleiotropism refers to:', ['Presence of several alleles of a single gene controlling a single crossover', 'Presence of two alleles, each of the two genes controlling a single trait', 'A single gene affecting multiple phenotypic expression', 'More than two genes affecting a single character'], 2, 'Pleiotropy = **1 gene → kai phenotypes**. Last option = polygenic.', 'D'],
      ['NEET 2023', 'Correct statements about Klinefelter’s syndrome? A First described by Langdon Down (1866). B Overall masculine development but feminine development also expressed. C Affected individual is short statured. D Physical, psychomotor, mental development retarded. E Such individuals are sterile.', ['A and B only', 'C and D only', 'B and E only', 'A and E only'], 2, 'A, D = **Down’s**; C = Turner. Klinefelter: **masculine + gynaecomastia (B)** aur **sterile (E)**.', 'K'],
      ['NEET 2023', 'Broad palm with single palm crease is visible in a person suffering from:', ['Down’s Syndrome', 'Turner’s Syndrome', 'Klinefelter’s Syndrome', 'Thalassemia'], 0, 'NCERT Down’s: **broad palm, characteristic palm crease**.', 'K'],
      ['NEET 2023', 'Frequency of recombination between gene pairs on the same chromosome as a measure of distance between genes (to map their position) was used for the first time by:', ['Thomas Hunt Morgan', 'Sutton and Boveri', 'Alfred Sturtevant', 'Henking'], 2, '**Sturtevant** (Morgan ka student) — gene mapping.', 'L'],
      /* ---------- NEET 2022 ---------- */
      ['NEET 2022', 'XO type of sex determination can be found in:', ['Birds', 'Grasshoppers', 'Monkeys', 'Drosophila'], 1, 'Grasshopper = XO (male X0). Drosophila XY, birds ZW.', 'S'],
      ['NEET 2022', 'Statement I: Mendel studied seven pairs of contrasting traits in pea and proposed the Laws of Inheritance. Statement II: The seven characters were seed shape and colour, flower colour, pod shape and colour, flower position and stem height.', ['I incorrect, II correct', 'Both I and II are correct', 'Both I and II are incorrect', 'I correct, II incorrect'], 1, 'Table 4.1 ke 7 characters — dono sahi.', 'M'],
      ['NEET 2022', 'Which of the following occurs due to the presence of autosome-linked dominant trait?', ['Haemophilia', 'Thalassemia', 'Sickle cell anaemia', 'Myotonic dystrophy'], 3, 'Myotonic dystrophy = **autosomal dominant** (Fig 4.14a). Baaki recessive.', 'G'],
      ['NEET 2022', 'Assertion A: Mendel’s law of independent assortment does not hold good for genes located closely on the same chromosome. Reason R: Closely located genes assort independently.', ['Both A and R correct, R not the correct explanation', 'A correct, R not correct', 'A not correct, R correct', 'Both A and R correct, R is the correct explanation'], 1, 'Close genes **linked** → saath inherit; isliye R galat.', 'L'],
      ['NEET 2022', 'If a colour-blind female marries a man whose mother was also colour-blind, the chances of colour blindness in her progeny are:', ['25%', '50%', '75%', '100%'], 3, 'Man ki maa XᶜXᶜ → man **XᶜY** (colour blind). XᶜXᶜ × XᶜY → **sab affected**.', 'X'],
      ['NEET 2022', 'Recombination frequency: a–c 5%, b–c 15%, b–d 9%, a–b 20%, c–d 24%, a–d 29%. Sequence of genes on the chromosome?', ['a, d, b, c', 'd, b, a, c', 'a, b, c, d', 'a, c, b, d'], 3, 'Sabse bada = a–d 29% → ends a, d. c: a se 5 → a, c. b: d se 9 → b, d. Order **a–c–b–d** (c–b 15 ✓).', 'L'],
      ['NEET 2022 Ph-2', 'Statement I: Sickle cell anaemia and haemophilia are autosomal dominant traits. Statement II: Both are disorders of the blood.', ['I incorrect, II correct', 'Both correct', 'Both incorrect', 'I correct, II incorrect'], 0, 'Sickle = autosomal **recessive**; haemophilia = X-linked **recessive**. Dono blood disorders.', 'G'],
      ['NEET 2022 Ph-2', 'In meiosis, crossing over and exchange between homologous chromosomes are catalysed by the enzyme:', ['Polymerase', 'Phosphorylase', 'Recombinase', 'Transferase'], 2, '**Recombinase** — pachytene, non-sister chromatids.', 'L'],
      ['NEET 2022 Ph-2', 'The chromosomal theory of inheritance was proposed by:', ['Robert Brown', 'Thomas Morgan', 'Sutton and Boveri', 'Gregor Mendel'], 2, 'Proposed = **Sutton & Boveri**; verified = Morgan.', 'C'],
      ['NEET 2022 Ph-2', 'Expected percentage of F₂ progeny with yellow and inflated pod in a dihybrid cross between green-inflated pod and yellow-constricted pod pea plants:', ['9%', '100%', '56.25%', '18.75%'], 3, 'Green (G), inflated (I) dominant. yellow (gg) inflated (I_) = ¼ × ¾ = **3/16 = 18.75%**.', 'M'],
      ['NEET 2022 Ph-2', 'Female with small round head, furrowed tongue, partially open mouth, broad palm with palm crease, retarded development. Karyotype will show:', ['Trisomy of chromosome 21', '47 chromosomes with XXY', '45 chromosomes with XO', '47 chromosomes with XYY'], 0, 'Down’s syndrome = **trisomy 21**.', 'K'],
      ['NEET 2022 Ph-2', 'A normal girl whose mother is haemophilic marries a male with no ancestral haemophilia. Possible offspring phenotypes: (a) haemophilic son and haemophilic daughter (b) haemophilic son and carrier daughter (c) normal daughter and normal son (d) normal son and haemophilic daughter', ['(b) and (d) only', '(a) and (b) only', '(b) and (c) only', '(a) and (d) only'], 2, 'Girl = carrier XᴴXʰ; man XᴴY → sons: normal / haemophilic; daughters: normal / carrier (**haemophilic daughter nahi**). (b) aur (c) possible.', 'X'],
      /* ---------- NEET 2021 ---------- */
      ['NEET 2021', 'The production of gametes by parents, formation of zygotes, the F₁ and F₂ plants can be understood from a diagram called:', ['Punnett square', 'Net square', 'Bullet square', 'Punch square'], 0, 'Punnett square (R.C. Punnett, British).', 'M'],
      ['NEET 2021', 'In a cross between a male and female both heterozygous for sickle-cell anaemia gene, what percentage of progeny will be diseased?', ['25%', '100%', '50%', '75%'], 0, 'HbᴬHbˢ × HbᴬHbˢ → ¼ HbˢHbˢ = **25%**.', 'G'],
      /* ---------- NEET 2020 ---------- */
      ['NEET 2020', 'Identify the wrong statement with reference to the gene ‘I’ that controls ABO blood groups.', ['A person will have only two of the three alleles', 'When Iᴬ and Iᴮ are present together, they express the same type of sugar', 'Allele ‘i’ does not produce any sugar', 'The gene (I) has three alleles'], 1, 'Iᴬ aur Iᴮ **alag-alag sugar** express karte hain (co-dominance).', 'B'],
      ['NEET 2020', 'Experimental verification of the chromosomal theory of inheritance was done by:', ['Sutton', 'Boveri', 'Morgan', 'Mendel'], 2, '**Morgan** (Drosophila). Sutton–Boveri ne propose kiya.', 'C'],
      ['NEET 2020', 'Select the correct match: (a) Phenylketonuria – Autosomal dominant trait (b) Sickle cell anaemia – Autosomal recessive trait, chromosome-11 (c) Thalassemia – X linked (d) Haemophilia – Y linked', ['(a)', '(b)', '(c)', '(d)'], 1, 'PKU = autosomal recessive; thalassemia = autosomal recessive; haemophilia = X-linked recessive. Sickle: **autosomal recessive, chr 11**.', 'G'],
      ['NEET 2020', 'How many true-breeding pea plant varieties did Mendel select as pairs, similar except in one character with contrasting traits?', ['2', '14', '8', '4'], 1, '**14 true-breeding varieties** (= 7 pairs).', 'M'],
      ['Covid Re-NEET 2020', 'Chromosomal theory of inheritance was proposed by:', ['Bateson and Punnett', 'T.H. Morgan', 'Watson and Crick', 'Sutton and Boveri'], 3, '**Sutton & Boveri**.', 'C'],
      ['Covid Re-NEET 2020', 'The number of contrasting characters studied by Mendel for his experiments was:', ['4', '2', '7', '14'], 2, '**7** contrasting characters (14 = varieties).', 'M'],
      ['Covid Re-NEET 2020', 'The best example for pleiotropy is:', ['Phenylketonuria', 'Colour blindness', 'ABO blood group', 'Skin colour'], 0, 'PKU: ek enzyme gene → mental retardation + pigment kami.', 'D'],
      /* ---------- NEET 2019 ---------- */
      ['NEET 2019', 'What map unit (centiMorgan) is adopted in the construction of genetic maps?', ['Distance between two expressed genes, 10% cross over', 'Distance between two expressed genes, 100% cross over', 'Distance between genes on chromosomes, representing 1% cross over', 'Distance between genes on chromosomes, representing 50% cross over'], 2, '**1% recombination = 1 map unit = 1 cM**.', 'L'],
      ['NEET 2019', 'Genetic disorder with overall masculine development, gynaecomastia and sterility:', ['Turner’s syndrome', 'Klinefelter’s syndrome', 'Edward syndrome', 'Down’s syndrome'], 1, '**47, XXY** Klinefelter.', 'K'],
      ['NEET 2019', 'The frequency of recombination between gene pairs on the same chromosome as a measure of the distance between genes was explained by:', ['T.H. Morgan', 'Gregor J. Mendel', 'Alfred Sturtevant', 'Sutton Boveri'], 2, '**Sturtevant**.', 'L'],
      ['NEET 2019', 'In Antirrhinum, red × white → F₁ all pink; F₂ shows white, red and pink. Choose the incorrect statement:', ['This experiment does not follow the principle of dominance', 'Pink colour in F₁ is due to incomplete dominance', 'Ratio of F₂ is ¼ Red : ½ Pink : ¼ White', 'Law of segregation does not apply in this experiment'], 3, 'Segregation **lagta hai** (red/white F₂ me wapas aaye). Dominance fail hota hai.', 'D'],
      ['NEET 2019', 'Select the incorrect statement:', ['Male fruit fly is heterogametic', 'In male grasshoppers, 50% of sperms have no sex-chromosome', 'In domesticated fowls, sex of progeny depends on the type of sperm rather than egg', 'Human males have one sex-chromosome much shorter than the other'], 2, 'Birds me **female ZW (heterogametic)** → sex **egg** decide karta hai.', 'S'],
      /* ---------- NEET 2018 ---------- */
      ['NEET 2018', 'Select the correct statement:', ['Franklin Stahl coined the term “linkage”', 'Punnett square was developed by a British scientist', 'Spliceosomes take part in translation', 'Transduction was discovered by S. Altman'], 1, 'Punnett = **British** (R.C. Punnett). Linkage = Morgan.', 'M'],
      ['NEET 2018', 'Which of the following pairs is wrongly matched?', ['Starch synthesis in pea : Multiple alleles', 'ABO blood grouping : Co-dominance', 'XO type sex determination : Grasshopper', 'T.H. Morgan : Linkage'], 0, 'Starch synthesis gene = **pleiotropy** (B, b — do alleles).', 'D'],
      ['NEET 2018', 'Which characteristics represent ‘inheritance of blood groups’ in humans? A Dominance B Co-dominance C Multiple alleles D Incomplete dominance E Polygenic inheritance', ['B, C and E', 'A, B and C', 'B, D and E', 'A, C and E'], 1, 'Iᴬ,Iᴮ > i (dominance); IᴬIᴮ (co-dominance); 3 alleles (multiple alleles).', 'B'],
      ['NEET 2018', 'A woman has an X-linked condition on one of her X chromosomes. This chromosome can be inherited by:', ['Only daughters', 'Only sons', 'Only grandchildren', 'Both sons and daughters'], 3, 'Maa ke dono X me se koi bhi **bete aur beti dono** ko ja sakta hai.', 'X'],
      /* ---------- NEET 2017 ---------- */
      ['NEET 2017', 'Which of the following was NOT considered by Mendel in his experiments on pea?', ['Stem – tall or dwarf', 'Trichomes – glandular or non-glandular', 'Seed – green or yellow', 'Pod – inflated or constricted'], 1, '**Trichomes** Mendel ke 7 me nahi.', 'M'],
      ['NEET 2017', 'A disease caused by an autosomal primary non-disjunction is:', ['Down’s syndrome', 'Klinefelter’s syndrome', 'Turner’s syndrome', 'Sickle cell anaemia'], 0, 'Down = **autosome (21)** ka non-disjunction. Klinefelter/Turner = sex chromosome; sickle = point mutation.', 'K'],
      ['NEET 2017', 'Husband IᴬIᴮ, wife Iᴬi. How many different genotypes and phenotypes are possible among children?', ['3 genotypes; 3 phenotypes', '3 genotypes; 4 phenotypes', '4 genotypes; 3 phenotypes', '4 genotypes; 4 phenotypes'], 2, 'IᴬIᴬ, Iᴬi, IᴬIᴮ, Iᴮi = **4 genotypes**; A, AB, B = **3 phenotypes** (O nahi).', 'B'],
      ['NEET 2017', 'Which is the period of Mendel’s hybridisation experiments?', ['1856–1863', '1840–1850', '1857–1869', '1870–1877'], 0, '**1856–1863** (7 saal).', 'M'],
      ['NEET 2017', 'Thalassemia and sickle cell anaemia are caused due to a problem in globin synthesis. Select the correct statement.', ['Both are due to a qualitative defect in globin chain synthesis', 'Both are due to a quantitative defect', 'Thalassemia is due to less synthesis of globin molecules', 'Sickle cell anaemia is due to a quantitative problem of globin molecules'], 2, 'Thalassemia = **quantitative (kam synthesis)**; sickle = **qualitative (galat Hb)**.', 'G'],
      ['NEET 2017', 'Select the wrong statement:', ['Chromosomal theory of inheritance was proposed by Sutton', 'Law of Dominance and Law of Independent Assortment were proposed by Mendel', 'Linkage and recombination were discovered by Sutton', 'Three scientists independently rediscovered Mendel’s laws in 1900'], 2, 'Linkage aur recombination **Morgan** ne discover/coin kiye.', 'C'],
      ['NEET 2017', 'The recessive genes located on X-chromosome in humans are always:', ['Sub-lethal', 'Expressed in females', 'Expressed in males', 'Lethal'], 2, 'Male **hemizygous** → recessive X gene hamesha express.', 'X'],
      ['NEET 2017', 'Select the correct option:', ['Klinefelter’s syndrome is due to an extra X chromosome and results in a sterile male', 'Phenylketonuria is X-linked and results in accumulation of phenylpyruvic acid', 'Down’s syndrome is due to triploidy and results in mental retardation', 'Turner’s syndrome is due to trisomy and results in sterile female'], 0, 'PKU autosomal; Down = trisomy 21; Turner = monosomy (X0).', 'K'],
      /* ---------- NEET 2016 ---------- */
      ['NEET 2016', 'If a colour-blind man marries a woman homozygous for normal colour vision, the probability of their son being colour-blind is:', ['0', '0.5', '0.75', '1'], 0, 'XᶜY × XX → son ka X mother se = normal → **0**.', 'X'],
      ['NEET 2016', 'In a test cross involving F₁ dihybrid flies, more parental-type than recombinant-type offspring were produced. This indicates:', ['The two genes are linked and present on the same chromosome', 'Both characters are controlled by more than one gene', 'The two genes are on two different chromosomes', 'Chromosomes failed to separate during meiosis'], 0, 'Parental ≫ recombinant = **linkage**.', 'L'],
      ['NEET 2016', 'Which most appropriately describes haemophilia?', ['Chromosomal disorder', 'Dominant gene disorder', 'Recessive gene disorder', 'X-linked recessive gene disorder'], 3, 'Most specific = **X-linked recessive**.', 'X'],
      ['NEET 2016', 'Match: A Dominance B Codominance C Pleiotropy D Polygenic inheritance — (i) Many genes govern a single character (ii) In heterozygote only one allele expresses (iii) In heterozygote both alleles express fully (iv) Single gene influences many characters', ['A-iv, B-i, C-ii, D-iii', 'A-iv, B-iii, C-i, D-ii', 'A-ii, B-i, C-iv, D-iii', 'A-ii, B-iii, C-iv, D-i'], 3, 'Dominance–ii, Co-dom–iii, Pleiotropy–iv, Polygenic–i.', 'D'],
      ['NEET 2016', 'Cell at telophase: no cell plate formed, more chromosomes than other dividing cells. This would result in:', ['Somaclonal variation', 'Polyteny', 'Aneuploidy', 'Polyploidy'], 3, 'Cytokinesis fail → **poora set extra = polyploidy**.', 'U'],
      ['NEET 2016', 'Pick out the correct statements: (1) Haemophilia is sex-linked recessive (2) Down’s syndrome is due to aneuploidy (3) PKU is autosomal recessive (4) Sickle cell anaemia is X-linked recessive', ['(1), (3) and (4)', '(1), (2) and (3)', '(1) and (4)', '(2) and (4)'], 1, '(4) galat — sickle autosomal recessive.', 'G'],
      ['NEET 2016', 'A tall true-breeding pea crossed with a dwarf true-breeding pea; F₁ selfed. Genotypes of F₂ are in the ratio:', ['3 : 1 :: Tall : Dwarf', '3 : 1 :: Dwarf : Tall', '1 : 2 : 1 :: Tall homozygous : Tall heterozygous : Dwarf', '1 : 2 : 1 :: Tall heterozygous : Tall homozygous : Dwarf'], 2, 'TT : Tt : tt = 1:2:1 (genotypic).', 'M'],
      ['2015/16', 'A true-breeding plant is:', ['Near homozygous and produces offspring of its own kind', 'Always homozygous recessive', 'One that is able to breed on its own', 'Produced due to cross-pollination among unrelated plants'], 0, 'Continuous self-pollination → near-homozygous, apne jaise offspring.', 'M'],
      ['2015/16', 'How many pairs of contrasting characters in pea plants were studied by Mendel?', ['Eight', 'Seven', 'Five', 'Six'], 1, '**Seven**.', 'M'],
      ['2015/16', 'A man with blood group ‘A’ marries a woman with blood group ‘B’. What are all the possible blood groups of their offspring?', ['A, B, AB and O', 'O only', 'A and B only', 'A, B and AB only'], 0, 'Genotype unknown → (Iᴬi × Iᴮi) ho sakta hai → **A, B, AB, O sab**.', 'B'],
      /* ---------- AIPMT 2015 ---------- */
      ['AIPMT 2015', 'Multiple alleles are present:', ['At the same locus of the chromosome', 'On non-sister chromatids', 'On different chromosomes', 'At different loci on the same chromosome'], 0, 'Multiple alleles = **same locus**.', 'B'],
      ['AIPMT 2015', 'The movement of a gene from one linkage group to another is called:', ['Translocation', 'Crossing over', 'Inversion', 'Duplication'], 0, 'Non-homologous chromosomes ke beech = **translocation** (crossing over homologous ke beech, same linkage group).', 'U'],
      ['AIPMT 2015', 'Alleles are:', ['Different molecular forms of a gene', 'Heterozygotes', 'Different phenotype', 'True-breeding homozygotes'], 0, 'Allele = gene ke alag forms.', 'M'],
      ['AIPMT 2015', 'An abnormal human baby with ‘XXX’ sex chromosomes was born due to:', ['Fusion of two ova and one sperm', 'Fusion of two sperms and one ovum', 'Formation of abnormal sperms in the father', 'Formation of abnormal ova in the mother'], 3, 'XX ovum (non-disjunction) + X sperm = XXX.', 'K'],
      ['AIPMT 2015 Re', 'A colour-blind man marries a woman with normal sight who has no history of colour blindness in her family. Probability of their grandson being colour-blind:', ['1', 'Nil', '0.25', '0.5'], 2, 'XᶜY × XX → daughters carrier, sons normal. Grandsons (daughters ke sons ½ affected, sons ke sons 0) — 4 grandson types me 1 → **0.25**.', 'X'],
      ['AIPMT 2015 Re', 'The term “linkage” was coined by:', ['T. Boveri', 'G. Mendel', 'W. Sutton', 'T.H. Morgan'], 3, '**Morgan**.', 'L'],
      ['AIPMT 2015 Re', 'A gene showing co-dominance has:', ['Alleles tightly linked on the same chromosome', 'Alleles that are recessive to each other', 'Both alleles independently expressed in the heterozygote', 'One allele dominant on the other'], 2, 'Co-dominance = **dono allele heterozygote me express**.', 'D'],
      ['AIPMT 2015 Re', 'A pleiotropic gene:', ['Is a gene evolved during Pliocene', 'Controls a trait only in combination with another gene', 'Controls multiple traits in an individual', 'Is expressed only in primitive plants'], 2, 'Pleiotropic = **multiple traits**.', 'D'],
      ['AIPMT 2015 Re', 'In his classic experiments on pea plants, Mendel did not use:', ['Pod length', 'Seed shape', 'Flower position', 'Seed colour'], 0, '**Pod length** 7 characters me nahi.', 'M'],
      /* ---------- 2014–2012 ---------- */
      ['AIPMT 2014', 'A human female with Turner’s syndrome:', ['Is able to produce children with normal husband', 'Has 45 chromosomes with XO', 'Has one additional X chromosome', 'Exhibits male characters'], 1, 'Turner = **45, X0**; sterile female.', 'K'],
      ['AIPMT 2014', 'A man whose father was colour blind marries a woman whose mother was colour blind and father normal. What percentage of male children will be colour blind?', ['75%', '25%', '0%', '50%'], 3, 'Man XY (normal). Woman = carrier XᶜX. Sons: **50%** affected.', 'X'],
      ['AIPMT 2013', 'The incorrect statement with regard to haemophilia is:', ['A single protein involved in blood clotting is affected', 'It is a sex-linked disease', 'It is a recessive disease', 'It is a dominant disease'], 3, 'Haemophilia **recessive**.', 'X'],
      ['AIPMT 2013', 'Two AB persons marry; children are A : AB : B = 1 : 2 : 1. Protein electrophoresis shows both A and B proteins in AB individuals. This is an example of:', ['Complete dominance', 'Co-dominance', 'Incomplete dominance', 'Partial dominance'], 1, 'Dono alleles express → **co-dominance**.', 'D'],
      ['AIPMT 2013', 'Which Mendelian idea is depicted by a cross in which the F₁ generation resembles both the parents?', ['Co-dominance', 'Incomplete dominance', 'Law of dominance', 'Inheritance of one gene'], 0, 'F₁ **dono parent jaisa** = co-dominance (NCERT 4.2.2.2).', 'D'],
      ['AIPMT 2013', 'Which statement is NOT true for two genes showing 50% recombination frequency?', ['If on the same chromosome, they undergo more than one crossover in every meiosis', 'The genes may be on different chromosomes', 'The genes are tightly linked', 'The genes show independent assortment'], 2, '50% = independent assortment jaisa; **tightly linked nahi**.', 'L'],
      ['AIPMT 2013', 'If both parents are carriers for thalassaemia (autosomal recessive), chances of an affected child:', ['100%', 'No chance', '50%', '25%'], 3, 'Aa × Aa → ¼ aa = **25%**.', 'G'],
      ['AIPMT 2012', 'A test cross is carried out to:', ['Determine the genotype of a plant at F₂', 'Predict whether two traits are linked', 'Assess the number of alleles of a gene', 'Determine whether two species or varieties will breed successfully'], 0, 'Test cross = unknown dominant plant ka genotype.', 'M'],
      ['AIPMT 2012', 'Which is a wrong statement regarding mutations?', ['Deletion and insertion of base pairs cause frame-shift mutations', 'Cancer cells commonly show chromosomal aberrations', 'UV and gamma rays are mutagens', 'Change in a single base pair of DNA does not cause mutation'], 3, 'Single base-pair change = **point mutation** (sickle cell).', 'U'],
      ['AIPMT 2012', 'F₂ of a Mendelian cross showed genotypic and phenotypic ratios both 1 : 2 : 1. It represents:', ['Monohybrid cross with incomplete dominance', 'Co-dominance', 'Dihybrid cross', 'Monohybrid cross with complete dominance'], 0, 'Dono ratio 1:2:1 → incomplete dominance (co-dominance bhi hota hai, par is options set me intended (a)).', 'D'],
      ['AIPMT 2012', 'A normal-visioned man whose father was colour-blind marries a woman whose father was also colour-blind. Their first child is a daughter. Chance she is colour-blind?', ['50%', '100%', 'Zero percent', '25%'], 2, 'Man XY (normal) → beti ko normal X milega → affected nahi (0%). Beti carrier ho sakti hai.', 'X']
    ];
    var list = R.map(function (r, i) {
      return { id: 'p' + (i + 1), y: r[0], q: r[1], o: r[2], a: r[3], why: r[4], tag: T[r[5]], c: COL[r[5]] };
    });
    var cnt = {};
    list.forEach(function (x) { cnt[x.tag] = (cnt[x.tag] || 0) + 1; });
    var analysis = Object.keys(T).map(function (k) { return { tag: T[k], n: cnt[T[k]] || 0, c: COL[k], note: '' }; }).sort(function (a, b) { return b.n - a.n; });
    var NOTES = {
      'Mendel & laws': 'Seven characters, 14 varieties, 1856–63, Punnett square, test cross, 9:3:3:1, trichomes/pod length trap.',
      'Dominance patterns': 'Incomplete (Antirrhinum), co-dominance (AB), pleiotropy (PKU), polygenic (non-Mendelian) — matching/statement type.',
      'ABO blood groups': 'Parents→child genotype, 25% O, 4 genotypes/3 phenotypes, “O child ⇒ dono me i”.',
      'Linkage & mapping': 'Sturtevant, cM = 1%, gene order from % table, parental > recombinant, Morgan coined linkage.',
      'Chromosomal theory & history': 'Sutton–Boveri propose / Morgan verify; de Vries–Correns–Tschermak 1900.',
      'Sex determination': 'XO grasshopper (23/24), ZW birds (egg decides), honeybee haplodiploid (mitosis).',
      'X-linked & pedigree': 'Colour blindness probabilities (0, 50%, 100%, grandson 0.25), carrier mothers, haemophilia crosses.',
      'Mendelian disorders': 'Autosomal vs X-linked, sickle/thal quantitative–qualitative, myotonic dystrophy dominant.',
      'Chromosomal disorders': 'Down (21), Klinefelter XXY, Turner X0, non-disjunction, palm crease.',
      'Mutation & ploidy': 'Point mutation, polyploidy (cytokinesis fail), translocation, UV mutagen.'
    };
    analysis.forEach(function (a) { a.note = NOTES[a.tag] || ''; });
    CH.pyq = {
      setLabel: 'verified PYQ set (' + list.length + ' Qs)',
      source: 'Sources: (1) tumhara module PDF “NEET Past 10 Years Questions” (2012–2021, answer key ke saath) · (2) EduRev “NEET PYQ 2016–26: Principles of Inheritance & Variation” (2016–2026 questions + solutions) · (3) ExamSIDE chapter list se year-tags cross-check. **NEET 2026 (3 May) ka paper cancel hua tha (paper-leak); NTA ne Re-NEET 21 June 2026 ko conduct kiya** — isliye dono ke tags alag diye hain (“NEET 2026 (3 May, cancelled)” aur “Re-NEET 2026”). Image-based sawal (NEET 2025 pedigree, NEET 2023 pedigree-symbol, 2015 Re / 2012 pedigree) yahan nahi hain — unhe “Pedigree” widget aur Step 20 se practice karo. Kuch matching-type sawalon ki List-text official paper se nahi balki solution se reconstruct hai (note “reconstruct” likha hai). Module ke answer-key me ek sawal (2015 Re grandson) ka key aur explanation mismatch tha — maine explanation (0.25) liya, jo ExamSIDE se bhi match hua.',
      marked: [],
      list: list,
      analysis: analysis,
      patterns: [
        '**Har saal 4–12 sawal** is chapter se (ExamSIDE tags ke hisaab se NEET 2022: 12–13, 2024: ~12; official NTA count nahi).',
        '**Statement / assertion-reason / match-the-list** format ab dominant hai (2022–2026) — sirf definition ratna kaafi nahi, **concept ka reason** chahiye.',
        '**Direct NCERT lines**: Mendel 1856–63, 14 varieties vs 7 pairs, Sutton–Boveri vs Morgan, XO grasshopper, honeybee, Down’s/Klinefelter features.',
        '**Probability (1 sawal pakka)**: ABO cross, colour blindness / haemophilia, dihybrid proportion (3/16 etc.), carrier × carrier = 25%.',
        '**Traps**: “14 vs 7”, “proposed vs verified”, “sperm vs egg (birds)”, “IA IB same sugar”, “drone sperm meiosis”, “starch synthesis = pleiotropy”, “linkage coined by Morgan (Sutton nahi)”.',
        '**Gene mapping calculation** (NEET 2022) aur **pedigree-image** sawal (2023, 2025) — practice ke liye is chapter ke widgets use karo.'
      ],
      note: 'Options Hinglish nahi, original English me hain (exam jaisa). Out-of-syllabus (epistasis, 2014 fruit colour in squash) module ke sawal maine hata diye. Year-tags source ke hisaab se; kisi tag par shak ho to NTA official paper se mila lena.'
    };
  })();

  /* =====================================================================================
   * 🎬 3D & ANIMATION widgets — self-contained, no libraries (canvas + DOM).
   * ===================================================================================== */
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

  /* ===== 1. Punnett square lab (2-D, interactive) ===== */
  function mountPunnett(host) {
    var st = { mode: 'mono', p1: 'Tt', p2: 'Tt' };
    var MODES = [['mono', 'Monohybrid — complete dominance (T/t)'], ['inc', 'Monohybrid — incomplete dominance (R/r)'], ['di', 'Dihybrid — complete dominance (R/r × Y/y)']];
    var G1 = { mono: ['TT', 'Tt', 'tt'], inc: ['RR', 'Rr', 'rr'], di: ['RRYY', 'RRYy', 'RrYY', 'RrYy', 'RRyy', 'Rryy', 'rrYY', 'rrYy', 'rryy'] };
    var PRE = [['Tt × tt (test cross)', 'mono', 'Tt', 'tt'], ['Tt × Tt (F₂)', 'mono', 'Tt', 'Tt'], ['TT × tt (F₁)', 'mono', 'TT', 'tt'], ['Rr × Rr (pink)', 'inc', 'Rr', 'Rr'], ['RrYy × RrYy', 'di', 'RrYy', 'RrYy'], ['RrYy × rryy (test cross)', 'di', 'RrYy', 'rryy'], ['RRYY × rryy', 'di', 'RRYY', 'rryy']];
    var top = VZ.row(), out = VZ.h('div', 'overflow-x:auto');
    host.appendChild(top); host.appendChild(out);
    function gam(g) {
      var pairs = []; for (var i = 0; i < g.length; i += 2) pairs.push(g.substr(i, 2));
      var res = [''];
      pairs.forEach(function (p) { var u = p[0] === p[1] ? [p[0]] : [p[0], p[1]]; var n = []; res.forEach(function (r) { u.forEach(function (a) { n.push(r + a); }); }); res = n; });
      return res;
    }
    function norm(a, b) { var out = ''; for (var i = 0; i < a.length; i += 2) { var x = a[i] + b[i]; if (x[0] !== x[0].toUpperCase() && x[1] === x[1].toUpperCase()) x = x[1] + x[0]; out += x; } return out; }
    function pheno(g) {
      if (st.mode === 'inc') return g === 'RR' ? 'Red' : g === 'Rr' ? 'Pink' : 'White';
      if (st.mode === 'mono') return /T/.test(g) ? 'Tall' : 'Dwarf';
      return (/R/.test(g) ? 'Round' : 'Wrinkled') + ' ' + (/Y/.test(g) ? 'yellow' : 'green');
    }
    var COL = { Tall: '#22c55e', Dwarf: '#f59e0b', Red: '#ef4444', Pink: '#f9a8d4', White: '#e2e8f0', 'Round yellow': '#facc15', 'Round green': '#4ade80', 'Wrinkled yellow': '#fb923c', 'Wrinkled green': '#14b8a6' };
    function draw() {
      var a = gam(st.p1), b = gam(st.p2), cnt = {}, pc = {}, boxes = '';
      var h = '<div style="font-size:12px;margin:4px 0;color:var(--muted)">♀ gametes (rows): <b>' + a.join(', ') + '</b> · ♂ gametes (columns): <b>' + b.join(', ') + '</b></div>';
      h += '<table style="border-collapse:collapse;margin:6px 0;font-size:12px"><tr><th></th>' + b.map(function (x) { return '<th style="padding:4px 6px;color:#38bdf8">' + x + '</th>'; }).join('') + '</tr>';
      a.forEach(function (x) {
        h += '<tr><th style="padding:4px 6px;color:#f472b6">' + x + '</th>';
        b.forEach(function (y) {
          var g = norm(x, y), p = pheno(g); cnt[g] = (cnt[g] || 0) + 1; pc[p] = (pc[p] || 0) + 1;
          h += '<td style="border:1px solid #334155;padding:5px 7px;text-align:center;background:' + COL[p] + '22;border-left:4px solid ' + COL[p] + '"><b>' + g + '</b><div style="font-size:10px;opacity:.8">' + p + '</div></td>';
        });
        h += '</tr>';
      });
      h += '</table>';
      var tot = a.length * b.length;
      function ratio(o) { var ks = Object.keys(o), gd = 0; ks.forEach(function (k) { gd = VZ.gcd(gd, o[k]); }); return ks.map(function (k) { return k + ' ' + o[k] / gd; }).join(' : '); }
      h += '<div style="font-size:12.5px;line-height:1.8"><b>Boxes:</b> ' + tot + ' · <b>Genotypes (' + Object.keys(cnt).length + '):</b> ' + Object.keys(cnt).map(function (k) { return k + ' = ' + cnt[k] + '/' + tot; }).join(' · ') + '<br><b>Phenotypes (' + Object.keys(pc).length + '):</b> ' + Object.keys(pc).map(function (k) { return '<span style="color:' + COL[k] + '">■</span> ' + k + ' = ' + pc[k] + '/' + tot + ' (' + (pc[k] * 100 / tot).toFixed(1).replace('.0', '') + '%)'; }).join(' · ') + '<br><b>Genotypic ratio →</b> ' + ratio(cnt) + '<br><b>Phenotypic ratio →</b> ' + ratio(pc) + '</div>';
      out.innerHTML = h;
    }
    function ui() {
      top.innerHTML = '';
      top.appendChild(VZ.sel(MODES, st.mode, function (v) { st.mode = v; st.p1 = G1[v][1]; st.p2 = v === 'di' ? 'RrYy' : G1[v][1]; ui(); }));
      top.appendChild(VZ.lab('♀'));
      top.appendChild(VZ.sel(G1[st.mode], st.p1, function (v) { st.p1 = v; draw(); }));
      top.appendChild(VZ.lab('×  ♂'));
      top.appendChild(VZ.sel(G1[st.mode], st.p2, function (v) { st.p2 = v; draw(); }));
      var r2 = VZ.row(); PRE.forEach(function (p) { r2.appendChild(VZ.btn(p[0], function () { st.mode = p[1]; st.p1 = p[2]; st.p2 = p[3]; ui(); })); });
      top.appendChild(VZ.h('div', 'width:100%')); top.appendChild(r2);
      draw();
    }
    ui();
    VZ.note(host, 'Dhyan do: <b>homozygous parent ek hi type ka gamete</b> deta hai; <b>heterozygous gene pair 2 type</b>. Incomplete dominance me <b>phenotypic = genotypic ratio (1:2:1)</b>. Dihybrid <b>RrYy × RrYy</b> me <b>9 genotypes, 4 phenotypes, 9:3:3:1</b>.');
  }

  /* ===== 2. 3-D Punnett cube — dihybrid F2 ===== */
  function mountPunnett3D(host) {
    var s = V3.make(host, 460, 330, { k: 150, d: 6, pitch: 0.5, yaw: 0.7 });
    var gam = ['RY', 'Ry', 'rY', 'ry'];
    var tiles = [];
    function ph(g) { return (/R/.test(g) ? 'R' : 'r') + (/Y/.test(g) ? 'Y' : 'y'); }
    var PC = { RY: '#facc15', Ry: '#4ade80', rY: '#fb923c', ry: '#14b8a6' }, PN = { RY: 'Round yellow 9', Ry: 'Round green 3', rY: 'Wrinkled yellow 3', ry: 'Wrinkled green 1' };
    gam.forEach(function (a, i) {
      gam.forEach(function (b, j) {
        var g = ''; for (var k = 0; k < 2; k++) { var x = a[k] + b[k]; if (x[0] === x[0].toLowerCase() && x[1] === x[1].toUpperCase()) x = x[1] + x[0]; g += x; }
        tiles.push({ g: g, p: ph(g), gx: i - 1.5, gz: j - 1.5, y: 0 });
      });
    });
    var order = { RY: 0, Ry: 1, rY: 2, ry: 3 }, stack = {};
    tiles.forEach(function (t) { var o = order[t.p]; stack[o] = (stack[o] || 0); t.sx = (o - 1.5) * 1.15; t.sz = 0; t.sy = stack[o] * 0.34; stack[o]++; });
    var tgt = 0, cur = 0, labels = true;
    var row = VZ.row();
    row.appendChild(VZ.btn('Grid ⇄ Phenotype towers', function () { tgt = tgt ? 0 : 1; }));
    row.appendChild(VZ.btn('⟳ Auto-rotate', function () { s.auto = !s.auto; }, '56,189,248'));
    row.appendChild(VZ.btn('Labels', function () { labels = !labels; }, '245,158,11'));
    host.appendChild(row);
    var info = VZ.note(host, '');
    VZ.loop(host, function () {
      cur += (tgt - cur) * 0.08; var e = Math.abs(tgt - cur) < 0.002 ? tgt : cur; if (e === tgt) cur = tgt;
      s.begin();
      tiles.forEach(function (t) {
        var x = V3.lerp(t.gx * 0.72, t.sx, e), y = V3.lerp(0, t.sy, e) - 1.0 * e, z = V3.lerp(t.gz * 0.72, t.sz, e);
        s.box(x, y, z, 0.62, 0.3, 0.62, PC[t.p], 'rgba(0,0,0,.35)');
        if (labels && e < 0.5) s.text([x, y + 0.26, z], t.g, '#0f172a', 10, true);
      });
      if (e > 0.6) Object.keys(PN).forEach(function (k) { s.text([(order[k] - 1.5) * 1.15, -1.55, 0.2], PN[k].split(' ').slice(-1)[0], PC[k], 14, true); });
      s.flush();
      s.hud(e < 0.5 ? '16 boxes — har box 1/16' : 'Towers: 9 : 3 : 3 : 1', 8, 16);
      s.hud('drag = rotate', 8, 318);
    });
    info.innerHTML = 'Rang = <b>phenotype</b>: 🟨 round yellow (9) · 🟩 round green (3) · 🟧 wrinkled yellow (3) · 🟦 wrinkled green (1). “Towers” dabao — <b>16 boxes sirf 4 phenotype towers</b> me jama ho jaate hain, aur har tower ki unchai = ratio. Grid me alag <b>9 genotypes</b> hain (box ke upar label).';
  }

  /* ===== 3. ABO blood-group cross lab ===== */
  function mountABO(host) {
    var G = ['IᴬIᴬ', 'Iᴬi', 'IᴮIᴮ', 'Iᴮi', 'IᴬIᴮ', 'ii'];
    var st = { f: 'Iᴬi', m: 'Iᴮi' };
    function ph(g) { var a = /Iᴬ/.test(g), b = /Iᴮ/.test(g); return a && b ? 'AB' : a ? 'A' : b ? 'B' : 'O'; }
    var NM = { A: 'Iᴬ', B: 'Iᴮ', i: 'i' };
    function alleles(g) { if (g === 'ii') return ['i', 'i']; var o = []; var t = g.replace(/Iᴬ/g, 'A').replace(/Iᴮ/g, 'B'); for (var k = 0; k < t.length; k++) o.push(t[k]); return o; }
    function mk(x, y) { var o = { A: 0, B: 1, i: 2 }; var p = o[x] <= o[y] ? [x, y] : [y, x]; return p[0] === 'i' ? 'ii' : 'I' + (p[0] === 'A' ? 'ᴬ' : 'ᴮ') + (p[1] === 'i' ? 'i' : 'I' + (p[1] === 'A' ? 'ᴬ' : 'ᴮ')).replace(/^I(?=[ᴬᴮ])/, 'I'); }
    var COL = { A: '#ef4444', B: '#3b82f6', AB: '#a855f7', O: '#94a3b8' };
    var top = VZ.row(), out = VZ.h('div'); host.appendChild(top); host.appendChild(out);
    function rbc(p) {
      var sug = (p === 'A' || p === 'AB' ? '<circle cx="14" cy="13" r="3.6" fill="#ef4444"/><circle cx="46" cy="40" r="3.6" fill="#ef4444"/>' : '') + (p === 'B' || p === 'AB' ? '<rect x="40" y="9" width="7" height="7" fill="#3b82f6"/><rect x="11" y="39" width="7" height="7" fill="#3b82f6"/>' : '');
      return '<svg width="58" height="54" viewBox="0 0 60 56"><ellipse cx="30" cy="28" rx="22" ry="20" fill="#7f1d1d" stroke="#fca5a5"/><ellipse cx="30" cy="28" rx="9" ry="8" fill="#450a0a"/>' + sug + '</svg>';
    }
    function draw() {
      var fa = alleles(st.f), ma = alleles(st.m), cnt = {}, gc = {}, grid = '<table style="border-collapse:collapse;font-size:12.5px"><tr><th></th>' + ma.map(function (x) { return '<th style="padding:4px 8px;color:#f472b6">' + x + '</th>'; }).join('') + '</tr>';
      fa.forEach(function (x) {
        grid += '<tr><th style="padding:4px 8px;color:#38bdf8">' + x + '</th>';
        ma.forEach(function (y) {
          var g = mk(x, y);
          var p = ph(g); cnt[p] = (cnt[p] || 0) + 1; gc[g] = (gc[g] || 0) + 1;
          grid += '<td style="border:1px solid #334155;padding:6px 10px;text-align:center;border-left:4px solid ' + COL[p] + '"><b>' + g + '</b><div style="font-size:10px">' + p + '</div></td>';
        });
        grid += '</tr>';
      });
      grid += '</table>';
      var h = '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center"><div>' + grid + '</div><div style="font-size:12.5px;line-height:1.8">';
      ['A', 'B', 'AB', 'O'].forEach(function (k) { var n = cnt[k] || 0; h += '<div style="display:flex;align-items:center;gap:6px">' + rbc(k) + '<b style="color:' + COL[k] + ';width:28px">' + k + '</b><div style="height:12px;width:' + n * 25 + 'px;background:' + COL[k] + ';border-radius:4px"></div> ' + (n * 25) + '%</div>'; });
      h += '</div></div>';
      var f = ph(st.f), m = ph(st.m);
      h += '<div style="font-size:12.5px;margin-top:6px"><b>Father</b> ' + st.f + ' = <b style="color:' + COL[f] + '">' + f + '</b> · <b>Mother</b> ' + st.m + ' = <b style="color:' + COL[m] + '">' + m + '</b> → <b>Genotypes:</b> ' + Object.keys(gc).join(', ') + ' (' + Object.keys(gc).length + ') · <b>Phenotypes:</b> ' + Object.keys(cnt).join(', ') + ' (' + Object.keys(cnt).length + ')' + (!cnt.O ? ' · <span style="color:#f87171">O child impossible (kisi parent me i nahi)</span>' : '') + '</div>';
      out.innerHTML = h;
    }
    function ui() {
      top.innerHTML = '';
      top.appendChild(VZ.lab('Father'));
      top.appendChild(VZ.sel(G.map(function (g) { return [g, g + ' (' + ph(g) + ')']; }), st.f, function (v) { st.f = v; draw(); }));
      top.appendChild(VZ.lab('× Mother'));
      top.appendChild(VZ.sel(G.map(function (g) { return [g, g + ' (' + ph(g) + ')']; }), st.m, function (v) { st.m = v; draw(); }));
      [['A × B (Iᴬi × Iᴮi)', 'Iᴬi', 'Iᴮi'], ['AB × O', 'IᴬIᴮ', 'ii'], ['AB × AB', 'IᴬIᴮ', 'IᴬIᴮ'], ['IᴬIᴬ × ii', 'IᴬIᴬ', 'ii']].forEach(function (p) { top.appendChild(VZ.btn(p[0], function () { st.f = p[1]; st.m = p[2]; ui(); })); });
      draw();
    }
    ui();
    VZ.note(host, 'RBC par <b>laal gol = A sugar</b>, <b>neela chaukor = B sugar</b>. <b>AB</b> me dono (co-dominance); <b>O</b> me koi nahi. NEET: <b>child O ⇒ dono parent me i</b>; <b>AB × O ⇒ sirf A ya B</b>.');
  }

  /* ===== 4. Polygenic inheritance ===== */
  function mountPoly(host) {
    var c = VZ.canvas(host, 460, 250), ctx = c.ctx, st = { n: 3, env: 0, sample: null };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    row.appendChild(VZ.lab('Gene pairs (n):')); row.appendChild(VZ.slider(1, 5, 1, 3, function (v) { st.n = v; st.sample = null; }));
    row.appendChild(VZ.lab('Environment:')); row.appendChild(VZ.slider(0, 1, 0.05, 0, function (v) { st.env = v; }));
    row.appendChild(VZ.btn('Sample 200 F₂', function () {
      var k = 2 * st.n, arr = new Array(k + 1).fill(0);
      for (var i = 0; i < 200; i++) { var d = 0; for (var j = 0; j < k; j++) d += Math.random() < 0.5 ? 1 : 0; arr[d]++; }
      st.sample = arr;
    }));
    host.insertBefore(row, c.cv); host.appendChild(info);
    function binom(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
    function shade(t) { var l = 88 - t * 70; return 'hsl(25,45%,' + l + '%)'; }
    function draw() {
      var n = st.n, k = 2 * n, cls = k + 1, tot = Math.pow(4, n), W = c.w, H = c.h, bw = (W - 60) / cls, i;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      var fr = []; for (i = 0; i <= k; i++) fr.push(binom(k, i) / tot);
      var sm = fr.map(function (v, j) { if (!st.env) return v; var s = 0, wsum = 0, sig = st.env * 1.6; for (var q = 0; q <= k; q++) { var w = Math.exp(-Math.pow(j - q, 2) / (2 * sig * sig + 0.001)); s += fr[q] * w; wsum += w; } return v * (1 - st.env) + st.env * s / (wsum / cls * 1.0) / cls * 1; });
      var norm = sm.reduce(function (a, b) { return a + b; }, 0); sm = sm.map(function (v) { return v / norm; });
      var mx = Math.max.apply(null, sm.concat(st.sample ? st.sample.map(function (v) { return v / 200; }) : [0])) * 1.12;
      for (i = 0; i <= k; i++) {
        var x = 30 + i * bw, h = sm[i] / mx * (H - 70);
        ctx.fillStyle = shade(i / k); ctx.fillRect(x + 3, H - 38 - h, bw - 6, h);
        if (st.sample) { var sh = st.sample[i] / 200 / mx * (H - 70); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.strokeRect(x + 6, H - 38 - sh, bw - 12, sh); }
        ctx.fillStyle = '#e2e8f0'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(i, x + bw / 2, H - 22);
        ctx.fillStyle = '#94a3b8'; ctx.fillText(st.env ? (sm[i] * 100).toFixed(0) + '%' : binom(k, i), x + bw / 2, H - 42 - h);
      }
      ctx.fillStyle = '#94a3b8'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('dominant alleles ki ginti →  0 (lightest) … ' + k + ' (darkest)', 30, H - 6);
      ctx.fillText(st.env ? 'Environment ne classes ko smooth kar diya (continuous curve)' : 'F₂ frequency (bar upar = out of ' + tot + ')', 30, 16);
      info.innerHTML = '<b>' + n + ' gene pair(s)</b> → <b>' + cls + ' phenotypic classes</b> (2n+1). Ratio: <b>' + fr.map(function (v) { return Math.round(v * tot); }).join(' : ') + '</b> (out of ' + tot + '). Har extreme (sabse dark ya sabse light) = <b>(¼)<sup>' + n + '</sup> = 1/' + tot + '</b>.' + (n === 1 ? ' (1 gene = incomplete-dominance jaisa 1:2:1)' : '') + ' <span style="color:#38bdf8">Blue outline = random 200 F₂ ka sample.</span>';
    }
    VZ.loop(host, draw);
    VZ.note(host, 'AaBbCc × AaBbCc (3 genes) me <b>7 classes: 1:6:15:20:15:6:1</b>. Trait dominant allele ki <b>ginti</b> se decide hota hai (additive). Environment badhane par discrete bars → <b>continuous bell curve</b>.');
  }

  /* ===== 5. 3-D meiosis: segregation + independent assortment ===== */
  function mountSeg3D(host) {
    var s = V3.make(host, 460, 340, { k: 140, d: 6.5, yaw: 0.5, pitch: 0.22 });
    var COLS = { Y: '#facc15', O: '#fb923c', R: '#f87171', G: '#4ade80' };
    var LEN = { Y: 0.9, O: 0.9, R: 0.55, G: 0.55 };
    var st = { orient: 1, target: 0, pos: 0 };
    var STAGES = ['Prophase I — homologous pairs (bivalents)', 'Metaphase I — equator par independent orientation', 'Anaphase I — homologs poles ki taraf (SEGREGATION)', 'Meiosis II — 2 cells, chromatids abhi joode', 'Gametes — 4 haploid cells (chromatids alag)'];
    function side(k) { return k === 'O' ? 1 : k === 'Y' ? -1 : st.orient === 1 ? (k === 'G' ? 1 : -1) : (k === 'R' ? 1 : -1); }
    function state(stage, k) {
      var py = (k === 'Y' || k === 'O') ? 0.8 : -0.7, base = (k === 'O' || k === 'G') ? 1 : -1;
      if (stage === 0) return { x: base * 0.2, y: py, z: 0, sp: 0 };
      if (stage === 1) return { x: side(k) * 0.26, y: py, z: 0, sp: 0 };
      if (stage === 2) return { x: side(k) * 1.15, y: py, z: 0, sp: 0 };
      if (stage === 3) return { x: side(k) * 1.5, y: py * 0.9, z: 0, sp: 0 };
      return { x: side(k) * 1.9, y: py * 0.55, z: 0, sp: 1 };
    }
    var info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    var row = VZ.row();
    row.appendChild(VZ.btn('◀ Pichla', function () { st.target = Math.max(0, st.target - 1); }));
    row.appendChild(VZ.btn('Agla ▶', function () { st.target = Math.min(4, st.target + 1); }, '34,197,94'));
    row.appendChild(VZ.btn('Orientation I', function () { st.orient = 1; }, '250,204,21'));
    row.appendChild(VZ.btn('Orientation II', function () { st.orient = 2; }, '248,113,113'));
    row.appendChild(VZ.btn('🎲 Random', function () { st.orient = 1 + VZ.rnd(2); st.target = 1; }, '168,85,247'));
    row.appendChild(VZ.btn('⟳ Auto', function () { s.auto = !s.auto; }, '56,189,248'));
    host.appendChild(row); host.appendChild(info);
    function nm(a, b) { return '<span style="color:' + COLS[a] + '">■</span><span style="color:' + COLS[b] + '">■</span>'; }
    VZ.loop(host, function () {
      st.pos += (st.target - st.pos) * 0.07; if (Math.abs(st.target - st.pos) < 0.003) st.pos = st.target;
      var a = Math.min(3, Math.floor(st.pos)), f = V3.ease(st.pos - a), near = Math.round(st.pos);
      s.begin();
      if (near <= 2) s.ring([0, 0, 0], 2.15, 'rgba(148,163,184,.55)', 2);
      else if (near === 3) { s.ring([-1.5, 0, 0], 1.15, 'rgba(148,163,184,.55)', 2); s.ring([1.5, 0, 0], 1.15, 'rgba(148,163,184,.55)', 2); }
      else [[-1.9, 0.9], [-1.9, -0.9], [1.9, 0.9], [1.9, -0.9]].forEach(function (c) { s.ring([c[0], 0, c[1]], 0.62, 'rgba(148,163,184,.6)', 2); });
      if (near === 1 || near === 2) { s.line([2.1, 0, 0], [2.1, 0, 0], '#fff', 1); s.line([0, -1.7, 0], [0, 1.7, 0], 'rgba(148,163,184,.35)', 1, [4, 4]); s.text([0, -1.95, 0], 'equator', '#94a3b8', 10); }
      ['Y', 'O', 'R', 'G'].forEach(function (k) {
        var A = state(a, k), B = state(Math.min(4, a + 1), k);
        var x = V3.lerp(A.x, B.x, f), y = V3.lerp(A.y, B.y, f), sp = V3.lerp(A.sp, B.sp, f);
        if (sp < 0.05) V3.chrom(s, x, y, 0, LEN[k], COLS[k], st.pos < 3.5, 7);
        else { V3.chrom(s, x, y, 0.9 * sp, LEN[k], COLS[k], false, 7); V3.chrom(s, x, y, -0.9 * sp, LEN[k], COLS[k], false, 7); }
      });
      s.flush();
      s.hud('Stage ' + (near + 1) + '/5: ' + STAGES[near], 8, 16, '#e2e8f0'); s.hud('drag = rotate · 🟨🟧 = long pair · 🟥🟩 = short pair', 8, 332);
      var o = st.orient, p1 = o === 1 ? ['O', 'G'] : ['O', 'R'], p2 = o === 1 ? ['Y', 'R'] : ['Y', 'G'];
      info.innerHTML = near < 4 ? '<b>Orientation ' + (o === 1 ? 'I' : 'II') + '</b>: ek pole par ' + nm(p1[0], p1[1]) + ', doosre par ' + nm(p2[0], p2[1]) + '. <b>Segregation:</b> har gamete ko pair ka <b>sirf ek</b> homolog. <b>Independent assortment:</b> long pair ka orientation short pair se <b>independent</b> (I ya II, 50:50).'
        : '<b>Gametes (orientation ' + (o === 1 ? 'I' : 'II') + '):</b> 2 × ' + nm(p1[0], p1[1]) + ' + 2 × ' + nm(p2[0], p2[1]) + '. Dono orientations milakar <b>4 types</b> (2ⁿ, n=2): ' + nm('O', 'G') + ' ' + nm('Y', 'R') + ' ' + nm('O', 'R') + ' ' + nm('Y', 'G') + ' — har ek 25%. (RrYy → RY, ry, Ry, rY).';
    });
    VZ.note(host, 'NCERT Fig 4.8/4.9: <b>Anaphase I</b> me homologs alag (segregation), <b>Metaphase I</b> me bivalents ki random orientation (independent assortment). Yahi <b>Sutton–Boveri parallelism</b> hai: chromosomes ka behaviour = genes ka behaviour.');
  }

  /* ===== 6. 3-D linkage & crossing over ===== */
  function mountLink3D(host) {
    var s = V3.make(host, 460, 340, { k: 175, d: 6.5, yaw: 0.35, pitch: 0.18, auto: false });
    var st = { d: 20, u: 0, tu: 0 };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    var sl = VZ.slider(0, 50, 0.5, 20, function (v) { st.d = v; });
    row.appendChild(VZ.lab('Distance (cM) :')); row.appendChild(sl);
    row.appendChild(VZ.btn('Crossing over ▶ / ◀', function () { st.tu = st.tu ? 0 : 1; }, '244,63,94'));
    host.appendChild(row);
    var r2 = VZ.row();
    [['y–w (Morgan) 1.3', 1.3], ['w–m (Morgan) 37.2', 37.2], ['NEET 2022: a–c 5', 5], ['50 (max)', 50]].forEach(function (p) { r2.appendChild(VZ.btn(p[0], function () { st.d = p[1]; sl.value = p[1]; }, '245,158,11')); });
    r2.appendChild(VZ.btn('⟳ Auto', function () { s.auto = !s.auto; }, '56,189,248'));
    host.appendChild(r2); host.appendChild(info);
    var M = '#38bdf8', P = '#fb923c';
    VZ.loop(host, function () {
      st.u += (st.tu - st.u) * 0.07; if (Math.abs(st.tu - st.u) < 0.003) st.u = st.tu;
      var yA = 0.95, yB = yA - st.d / 50 * 1.7, yc = (yA + yB) / 2, top = 1.45, bot = -1.2, u = V3.ease(st.u);
      s.begin();
      [[-0.55, M, 0], [-0.3, M, 1], [0.3, P, 1], [0.55, P, 0]].forEach(function (c) {
        var x = c[0], col = c[1], inner = c[2];
        if (!inner) { s.line([x, top, 0], [x, bot, 0], col, 8); return; }
        var other = -x, x2 = V3.lerp(x, other, u), col2 = col === M ? P : M;
        s.line([x, top, 0], [x, yc, 0], col, 8);
        s.line([x, yc, 0], [x2, bot, 0], u > 0.5 ? col2 : col, 8);
      });
      [-0.55, -0.3, 0.3, 0.55].forEach(function (x) { s.ball([x, top + 0.06, 0], 0.07, '#f8fafc'); });
      var gx = function (x, inner, low) { var o = -x; return inner && low ? V3.lerp(x, o, u) : x; };
      [[-0.55, 0], [-0.3, 1], [0.3, 1], [0.55, 0]].forEach(function (c) {
        var x = c[0], m = x < 0, inner = c[1];
        s.ball([x, yA, 0], 0.11, m ? '#1d4ed8' : '#c2410c'); s.text([x, yA + 0.2, 0], m ? 'A' : 'a', '#f8fafc', 11, true);
        s.ball([gx(x, inner, true), yB, 0], 0.11, m ? '#0891b2' : '#ea580c'); s.text([gx(x, inner, true), yB - 0.22, 0], m ? 'B' : 'b', '#f8fafc', 11, true);
      });
      s.text([-0.42, 1.78, 0], 'maternal', M, 10); s.text([0.42, 1.78, 0], 'paternal', P, 10);
      s.line([-0.8, yc, 0], [0.8, yc, 0], 'rgba(244,63,94,.5)', 1, [3, 4]); s.text([1.05, yc, 0], 'chiasma', '#f43f5e', 10);
      s.flush();
      s.hud('A…B ke beech ' + st.d.toFixed(1) + ' cM', 8, 16, '#e2e8f0'); s.hud('drag = rotate', 8, 332);
      var par = (100 - st.d) / 2, rec = st.d / 2;
      var bar = function (lab, v, c) { return '<div style="display:flex;align-items:center;gap:6px"><b style="width:30px">' + lab + '</b><div style="height:11px;width:' + v * 3 + 'px;background:' + c + ';border-radius:4px"></div>' + v.toFixed(1) + '%</div>'; };
      info.innerHTML = '<div style="display:flex;gap:18px;flex-wrap:wrap"><div>' + bar('AB', par, '#38bdf8') + bar('ab', par, '#fb923c') + '</div><div>' + bar('Ab', rec, '#a78bfa') + bar('aB', rec, '#a78bfa') + '</div></div><b>Parental = ' + (100 - st.d).toFixed(1) + '%</b>, <b>recombinant = ' + st.d.toFixed(1) + '%</b>. ' + (st.d < 10 ? 'Tightly linked.' : st.d < 50 ? 'Loosely linked.' : '50% = independent assortment jaisa.') + ' [Extra] d% recombinants ke liye ~2d% meioses me crossing over hona padta hai (har crossover 2 of 4 chromatids ko recombinant banata hai).';
    });
    VZ.note(host, 'Crossing over <b>pachytene</b> me <b>non-sister chromatids</b> ke beech (enzyme recombinase). <b>1% recombination = 1 map unit = 1 cM</b> (Sturtevant). Slider 0 → 100% parental; slider 50 → 25% × 4 classes.');
  }

  /* ===== 7. Dihybrid test-cross simulator (linkage detector) ===== */
  function mountTest(host) {
    var c = VZ.canvas(host, 460, 250), ctx = c.ctx, st = { rf: 20, n: 400, res: null };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    row.appendChild(VZ.lab('Recombination %:')); row.appendChild(VZ.slider(0, 50, 1, 20, function (v) { st.rf = v; st.res = null; }));
    row.appendChild(VZ.btn('▶ Run test cross', run, '34,197,94'));
    [['Independent (50)', 50], ['Linked (10)', 10], ['Tight (1.3)', 1.3]].forEach(function (p) { row.appendChild(VZ.btn(p[0], function () { st.rf = p[1]; st.res = null; draw(); }, '245,158,11')); });
    host.insertBefore(row, c.cv); host.appendChild(info);
    function run() {
      var r = [0, 0, 0, 0];
      for (var i = 0; i < st.n; i++) { var x = Math.random() * 100; if (x < st.rf) r[2 + VZ.rnd(2)]++; else r[VZ.rnd(2)]++; }
      st.res = r; draw();
    }
    function draw() {
      var W = c.w, H = c.h, lab = ['AB/ab\nparental', 'ab/ab\nparental', 'Ab/ab\nrecomb.', 'aB/ab\nrecomb.'], col = ['#38bdf8', '#fb923c', '#a78bfa', '#a78bfa'], i;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      var exp = [(100 - st.rf) / 200, (100 - st.rf) / 200, st.rf / 200, st.rf / 200], vals = st.res ? st.res.map(function (v) { return v / st.n; }) : exp;
      for (i = 0; i < 4; i++) {
        var x = 40 + i * 100, h = vals[i] / 0.55 * (H - 80);
        ctx.fillStyle = col[i]; ctx.globalAlpha = st.res ? 0.95 : 0.35; ctx.fillRect(x, H - 45 - h, 70, h); ctx.globalAlpha = 1;
        ctx.fillStyle = '#e2e8f0'; ctx.font = '600 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText((vals[i] * 100).toFixed(1) + '%' + (st.res ? ' (' + st.res[i] + ')' : ''), x + 35, H - 49 - h);
        lab[i].split('\n').forEach(function (t, j) { ctx.fillStyle = j ? '#94a3b8' : '#e2e8f0'; ctx.fillText(t, x + 35, H - 28 + j * 13); });
      }
      var yl = H - 45 - 0.25 / 0.55 * (H - 80); ctx.strokeStyle = '#f43f5e'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(30, yl); ctx.lineTo(W - 10, yl); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#f43f5e'; ctx.textAlign = 'right'; ctx.fillText('25% line = independent assortment (1:1:1:1)', W - 12, 16);
      var obs = st.res ? (st.res[2] + st.res[3]) * 100 / st.n : null;
      info.innerHTML = 'F₁ dihybrid <b>AB/ab × ab/ab</b>, N = ' + st.n + '. ' + (st.res ? 'Observed recombinants = <b>' + obs.toFixed(1) + '%</b> → distance ≈ <b>' + obs.toFixed(1) + ' cM</b>. ' : 'Halka bar = expected; “Run” dabao.') + (st.rf < 50 ? ' <b>Parental ≫ recombinant ⇒ genes linked (NEET 2016).</b>' : ' <b>Four classes ≈ barabar ⇒ independent / door-door.</b>');
    }
    draw();
  }

  /* ===== 8. Gene mapper (NEET 2022 style) ===== */
  function mountMapper(host) {
    var G = ['a', 'b', 'c', 'd'], PAIRS = [['a', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'c'], ['b', 'd'], ['c', 'd']];
    var V = { 'a,b': 20, 'a,c': 5, 'a,d': 29, 'b,c': 15, 'b,d': 9, 'c,d': 24 };
    var c = VZ.canvas(host, 460, 150), ctx = c.ctx, info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    var box = VZ.row(), inputs = {};
    PAIRS.forEach(function (p) {
      var w = VZ.h('label', 'font-size:12px;color:var(--muted)', p[0] + '–' + p[1] + ' '), i = VZ.h('input'); i.type = 'number'; i.min = 0; i.max = 50; i.value = V[p.join()];
      i.style.cssText = 'width:54px;background:#0f172a;color:#e2e8f0;border:1px solid rgba(var(--c),.5);border-radius:6px;padding:3px'; i.oninput = function () { V[p.join()] = parseFloat(i.value) || 0; solve(); }; w.appendChild(i); box.appendChild(w); inputs[p.join()] = i;
    });
    host.insertBefore(box, c.cv);
    var pre = VZ.row();
    pre.appendChild(VZ.btn('NEET 2022 preset', function () { setV({ 'a,b': 20, 'a,c': 5, 'a,d': 29, 'b,c': 15, 'b,d': 9, 'c,d': 24 }); }, '34,197,94'));
    pre.appendChild(VZ.btn('Random map', function () { var o = G.slice().sort(function () { return Math.random() - 0.5; }), pos = [0], k; for (k = 1; k < 4; k++) pos.push(pos[k - 1] + 3 + VZ.rnd(14)); var nv = {}; PAIRS.forEach(function (p) { nv[p.join()] = Math.abs(pos[o.indexOf(p[0])] - pos[o.indexOf(p[1])]); }); setV(nv); }, '245,158,11'));
    host.insertBefore(pre, c.cv); host.appendChild(info);
    function setV(o) { Object.keys(o).forEach(function (k) { V[k] = o[k]; inputs[k].value = o[k]; }); solve(); }
    function perms(a) { if (a.length <= 1) return [a]; var r = []; a.forEach(function (x, i) { perms(a.filter(function (_, j) { return j !== i; })).forEach(function (p) { r.push([x].concat(p)); }); }); return r; }
    function d(x, y) { return V[x < y ? x + ',' + y : y + ',' + x]; }
    function solve() {
      var best = null;
      perms(G).forEach(function (o) {
        var pos = {}; o.forEach(function (g, i) { pos[g] = i === 0 ? 0 : d(o[0], g); });
        var err = 0; PAIRS.forEach(function (p) { err += Math.abs(d(p[0], p[1]) - Math.abs(pos[p[0]] - pos[p[1]])); });
        if (!best || err < best.err - 1e-9) best = { o: o, pos: pos, err: err };
      });
      var W = c.w, H = c.h, mx = Math.max.apply(null, G.map(function (g) { return best.pos[g]; })) || 1;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(30, 70); ctx.lineTo(W - 30, 70); ctx.stroke();
      G.forEach(function (g) {
        var x = 40 + best.pos[g] / mx * (W - 80);
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(x, 70, 11, 0, 7); ctx.fill();
        ctx.fillStyle = '#0b1020'; ctx.font = '700 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(g, x, 75);
        ctx.fillStyle = '#e2e8f0'; ctx.font = '600 11px sans-serif'; ctx.fillText(best.pos[g].toFixed(0) + ' cM', x, 100);
      });
      ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'left'; ctx.fillText('map (ek end se distance, cM) — order ulta bhi sahi (mirror)', 10, 18);
      var big = PAIRS.slice().sort(function (p, q) { return d(q[0], q[1]) - d(p[0], p[1]); })[0];
      var ord = G.slice().sort(function (p, q) { return best.pos[p] - best.pos[q]; });
      info.innerHTML = '<b>Gene order: ' + ord.join(' – ') + '</b> (ya ulta). Sabse bada % = <b>' + big.join('–') + ' = ' + d(big[0], big[1]) + '</b> ⇒ yehi <b>dono ends</b>. ' + (best.err < 0.5 ? '<span style="color:#4ade80">Saare distances perfectly fit ✔</span>' : '<span style="color:#f59e0b">Total mismatch = ' + best.err.toFixed(1) + ' (data me thodi inconsistency)</span>');
    }
    solve();
  }

  /* ===== 9. 3-D sex determination ===== */
  function mountSex3D(host) {
    var s = V3.make(host, 460, 330, { k: 150, d: 6.5, yaw: 0.0, pitch: 0.15, auto: false });
    var MODES = {
      human: { t: 'Human / Drosophila — XY', m: [['X', 0.9, '#38bdf8'], ['Y', 0.5, '#facc15']], f: [['X', 0.9, '#38bdf8'], ['X', 0.9, '#38bdf8']], mg: [['X'], ['Y']], fg: [['X']], child: function (a, b) { return a === 'Y' ? ['♂', 'XY'] : ['♀', 'XX']; }, note: 'Sperm decide karta hai: X-sperm → XX girl, Y-sperm → XY boy (50:50).' },
      grass: { t: 'Grasshopper — XO', m: [['X', 0.9, '#38bdf8']], f: [['X', 0.9, '#38bdf8'], ['X', 0.9, '#38bdf8']], mg: [['X'], ['O']], fg: [['X']], child: function (a) { return a === 'O' ? ['♂', 'XO (23)'] : ['♀', 'XX (24)']; }, note: 'Male me ek X kam: male 23 (XO), female 24 (XX). Eggs sab X.' },
      bird: { t: 'Birds — ZW (female heterogametic)', m: [['Z', 0.9, '#38bdf8'], ['Z', 0.9, '#38bdf8']], f: [['Z', 0.9, '#38bdf8'], ['W', 0.5, '#f472b6']], mg: [['Z']], fg: [['Z'], ['W']], child: function (a, b) { return b === 'W' ? ['♀', 'ZW'] : ['♂', 'ZZ']; }, note: 'Egg (Z ya W) chick ka sex decide karta hai. Sperm hamesha Z.' },
      bee: { t: 'Honey bee — haplodiploid', m: [], f: [], mg: [['n']], fg: [['n']], child: null, note: 'Fertilised egg → female (32); unfertilised egg → male drone (16, parthenogenesis). Drone sperm mitosis se.' }
    };
    var st = { mode: 'human', tally: { m: 0, f: 0 }, last: null, pf: 0.7 };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px');
    var sel = VZ.sel(Object.keys(MODES).map(function (k) { return [k, MODES[k].t]; }), 'human', function (v) { st.mode = v; st.tally = { m: 0, f: 0 }; st.last = null; });
    row.appendChild(sel);
    row.appendChild(VZ.btn('Fertilise ×1', function () { fert(1); }, '34,197,94'));
    row.appendChild(VZ.btn('×100', function () { fert(100); }, '245,158,11'));
    row.appendChild(VZ.btn('Reset', function () { st.tally = { m: 0, f: 0 }; st.last = null; }, '244,63,94'));
    host.appendChild(row);
    var r2 = VZ.row(); r2.appendChild(VZ.lab('Bee: fertilised egg probability')); r2.appendChild(VZ.slider(0, 1, 0.05, 0.7, function (v) { st.pf = v; })); host.appendChild(r2); host.appendChild(info);
    function fert(n) {
      var M = MODES[st.mode];
      for (var i = 0; i < n; i++) {
        var res;
        if (st.mode === 'bee') { var fz = Math.random() < st.pf; res = fz ? ['♀', 'fertilised → 32'] : ['♂', 'unfertilised → 16']; st.last = { a: fz ? 'sperm' : '—', b: 'egg(16)', r: res }; }
        else { var a = M.mg[VZ.rnd(M.mg.length)][0], b = M.fg[VZ.rnd(M.fg.length)][0]; res = M.child(a, b); st.last = { a: a, b: b, r: res }; }
        if (res[0] === '♂') st.tally.m++; else st.tally.f++;
      }
    }
    function dots(x, y, n, col) { for (var i = 0; i < n; i++) { var a = i * 2.4, r = 0.12 + 0.05 * Math.sqrt(i); s.ball([x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6, 0], 0.06, col); } }
    VZ.loop(host, function () {
      var M = MODES[st.mode]; s.begin();
      s.text([-1.5, 1.55, 0], '♂ Male', '#38bdf8', 13, true); s.text([1.5, 1.55, 0], '♀ Female', '#f472b6', 13, true);
      if (st.mode === 'bee') {
        dots(-1.5, 0.7, 16, '#38bdf8'); s.text([-1.5, 0.1, 0], 'Drone n=16', '#94a3b8', 10);
        dots(1.5, 0.7, 32, '#f472b6'); s.text([1.5, 0.1, 0], 'Queen 2n=32', '#94a3b8', 10);
      } else {
        M.m.forEach(function (c, i) { V3.chrom(s, -1.5 + (i - (M.m.length - 1) / 2) * 0.45, 0.7, 0, c[1], c[2], false, 8, c[0]); });
        M.f.forEach(function (c, i) { V3.chrom(s, 1.5 + (i - (M.f.length - 1) / 2) * 0.45, 0.7, 0, c[1], c[2], false, 8, c[0]); });
      }
      s.line([-1.5, 0.15, 0], [0, -0.55, 0], 'rgba(148,163,184,.5)', 1.5, [4, 4]); s.line([1.5, 0.15, 0], [0, -0.55, 0], 'rgba(148,163,184,.5)', 1.5, [4, 4]);
      s.ring([0, -1.1, 0], 0.55, 'rgba(148,163,184,.7)', 2);
      if (st.last) s.text([0, -1.1, 0], st.last.r[0] + ' ' + st.last.r[1].split(' ')[0], st.last.r[0] === '♂' ? '#38bdf8' : '#f472b6', 13, true);
      else s.text([0, -1.1, 0], '?', '#94a3b8', 18, true);
      s.flush(); s.hud('drag = rotate', 8, 322);
      var t = st.tally, n = t.m + t.f;
      info.innerHTML = '<b>' + M.t + '</b> — ' + M.note + '<br>Tally: ♂ <b>' + t.m + '</b> · ♀ <b>' + t.f + '</b>' + (n ? ' (♂ ' + (t.m * 100 / n).toFixed(0) + '% : ♀ ' + (t.f * 100 / n).toFixed(0) + '%)' : '') + (st.last && st.mode !== 'bee' ? ' · last: gamete ' + st.last.a + ' + ' + st.last.b + ' → <b>' + st.last.r[1] + '</b>' : '');
    });
    VZ.note(host, 'Humans me ratio <b>50:50</b> ke paas jaata hai (×100 chalao). Bee me <b>drone ka father nahi</b> — sirf unfertilised egg se. <b>Male heterogamety</b> = XO, XY; <b>female heterogamety</b> = ZW.');
  }

  /* ===== 10. X-linked cross lab ===== */
  function mountXlink(host) {
    var st = { m: 'XXᶜ', f: 'XY' };
    var MG = { XX: 'Normal ♀ (XX)', 'XXᶜ': 'Carrier ♀ (XXᶜ)', 'XᶜXᶜ': 'Affected ♀ (XᶜXᶜ)' }, FG = { XY: 'Normal ♂ (XY)', 'XᶜY': 'Affected ♂ (XᶜY)' };
    var top = VZ.row(), out = VZ.h('div'); host.appendChild(top); host.appendChild(out);
    function gam(g) { return g.indexOf('Y') >= 0 ? [g.replace('Y', ''), 'Y'] : (g === 'XXᶜ' ? ['X', 'Xᶜ'] : [g.substr(0, g.length / 2 | 0), g.substr(g.length / 2 | 0)]); }
    function gamF(g) { if (g === 'XX') return ['X', 'X']; if (g === 'XXᶜ') return ['X', 'Xᶜ']; return ['Xᶜ', 'Xᶜ']; }
    function kid(a, b) { // a from mother, b from father
      if (b === 'Y') return { g: a + 'Y', sex: 'M', aff: a === 'Xᶜ', car: false };
      var aff = a === 'Xᶜ' && b === 'Xᶜ', car = (a === 'Xᶜ') !== (b === 'Xᶜ');
      return { g: (a === 'Xᶜ' && b !== 'Xᶜ') ? b + a : a + b, sex: 'F', aff: aff, car: car };
    }
    function draw() {
      var mg = gamF(st.m), fg = st.f === 'XY' ? ['X', 'Y'] : ['Xᶜ', 'Y'], ks = [], h = '<table style="border-collapse:collapse;font-size:12.5px"><tr><th></th>' + fg.map(function (x) { return '<th style="padding:4px 10px;color:#38bdf8">♂ ' + x + '</th>'; }).join('') + '</tr>';
      mg.forEach(function (a, i) {
        h += '<tr><th style="padding:4px 10px;color:#f472b6">♀ ' + a + '</th>';
        fg.forEach(function (b) {
          var k = kid(a, b); ks.push(k);
          var col = k.aff ? '#ef4444' : k.car ? '#f59e0b' : '#22c55e';
          h += '<td style="border:1px solid #334155;padding:6px 12px;text-align:center;border-left:4px solid ' + col + '"><b>' + k.g + '</b><div style="font-size:10px">' + (k.sex === 'M' ? 'Son' : 'Daughter') + ' · ' + (k.aff ? 'affected' : k.car ? 'carrier' : 'normal') + '</div></td>';
        });
        h += '</tr>';
      });
      h += '</table>';
      var sons = ks.filter(function (k) { return k.sex === 'M'; }), dau = ks.filter(function (k) { return k.sex === 'F'; });
      var pc = function (arr, f) { return arr.length ? (arr.filter(f).length * 100 / arr.length).toFixed(0).replace(/^(\d+)$/, '$1') + '%' : '—'; };
      h += '<div style="font-size:12.5px;line-height:1.8;margin-top:6px"><b>Sons:</b> affected ' + pc(sons, function (k) { return k.aff; }) + ' · <b>Daughters:</b> affected ' + pc(dau, function (k) { return k.aff; }) + ', carrier ' + pc(dau, function (k) { return k.car; }) + ' · <b>Saare bachche:</b> affected ' + pc(ks, function (k) { return k.aff; }) + '</div>';
      out.innerHTML = h;
    }
    function ui() {
      top.innerHTML = '';
      top.appendChild(VZ.lab('Mother')); top.appendChild(VZ.sel(Object.keys(MG).map(function (k) { return [k, MG[k]]; }), st.m, function (v) { st.m = v; draw(); }));
      top.appendChild(VZ.lab('× Father')); top.appendChild(VZ.sel(Object.keys(FG).map(function (k) { return [k, FG[k]]; }), st.f, function (v) { st.f = v; draw(); }));
      var r2 = VZ.row();
      [['NEET 2016: ♂ affected × ♀ XX', 'XX', 'XᶜY'], ['NEET 2022: ♀ aff × ♂ aff', 'XᶜXᶜ', 'XᶜY'], ['Carrier ♀ × normal ♂ (2014/2022)', 'XXᶜ', 'XY'], ['Carrier ♀ × affected ♂', 'XXᶜ', 'XᶜY'], ['Affected ♀ × normal ♂', 'XᶜXᶜ', 'XY']].forEach(function (p) { r2.appendChild(VZ.btn(p[0], function () { st.m = p[1]; st.f = p[2]; ui(); })); });
      top.appendChild(VZ.h('div', 'width:100%')); top.appendChild(r2); draw();
    }
    ui();
    VZ.note(host, '<b>Son ka X hamesha mother se</b>, Y father se. Isliye <b>father → son X-linked transmission nahi</b>. Colour blind ya haemophilic <b>daughter</b> ke liye <b>mother kam se kam carrier + father affected</b> chahiye. <b>Grandson (AIPMT 2015 Re):</b> affected ♂ × normal ♀ → daughters carrier, sons normal; carrier daughter × normal ♂ → ½ sons affected ⇒ chaar grandson types me 1 = <b>0.25</b>.');
  }

  /* ===== 11. Pedigree reader ===== */
  function mountPedigree(host) {
    var c = VZ.canvas(host, 460, 290), ctx = c.ctx;
    var PED = {
      AD: { name: 'Autosomal dominant', rule: 'Har generation me affected; <b>affected bachche ka ek parent affected</b>; ♂ aur ♀ dono barabar; unaffected parents ke affected bachche <b>nahi</b>. (Myotonic dystrophy)',
        p: { I1: ['m', 1, 190, 0, 'Dd'], I2: ['f', 0, 270, 0, 'dd'], A: ['m', 1, 60, 1, 'Dd'], M: ['f', 0, 110, 1, 'dd'], B: ['f', 0, 170, 1, 'dd'], C: ['f', 1, 240, 1, 'Dd'], D: ['m', 0, 310, 1, 'dd'], x: ['m', 1, 45, 2, 'Dd'], y: ['f', 0, 85, 2, 'dd'], z: ['f', 1, 125, 2, 'Dd'] }, cp: [['I1', 'I2', ['A', 'B', 'C', 'D']], ['A', 'M', ['x', 'y', 'z']]] },
      AR: { name: 'Autosomal recessive', rule: '<b>Unaffected parents → affected bachcha</b> (♂ ya ♀); trait generation <b>skip</b> kar sakta hai; ♂♀ barabar. (Sickle cell, PKU, thalassemia)',
        p: { I1: ['m', 0, 190, 0, 'Aa'], I2: ['f', 0, 270, 0, 'Aa'], A: ['f', 1, 60, 1, 'aa'], M: ['m', 0, 110, 1, 'AA'], B: ['m', 0, 170, 1, 'A_'], C: ['f', 0, 240, 1, 'A_'], D: ['m', 1, 310, 1, 'aa'], x: ['m', 0, 45, 2, 'Aa'], y: ['f', 0, 85, 2, 'Aa'], z: ['m', 0, 125, 2, 'Aa'] }, cp: [['I1', 'I2', ['A', 'B', 'C', 'D']], ['M', 'A', ['x', 'y', 'z']]] },
      XLR: { name: 'X-linked recessive', rule: '<b>Mostly ♂ affected</b>; carrier (unaffected) ♀ se transmission; <b>father → son nahi</b>; affected ♂ ki daughters carrier. (Haemophilia, colour blindness)',
        p: { I1: ['m', 0, 190, 0, 'XY'], I2: ['f', 0, 270, 0, 'XXᶜ'], A: ['f', 0, 60, 1, 'XXᶜ'], M: ['m', 0, 110, 1, 'XY'], B: ['m', 1, 170, 1, 'XᶜY'], C: ['m', 0, 240, 1, 'XY'], D: ['f', 0, 310, 1, 'XX'], x: ['m', 1, 45, 2, 'XᶜY'], y: ['f', 0, 85, 2, 'XX'], z: ['m', 0, 125, 2, 'XY'] }, cp: [['I1', 'I2', ['A', 'B', 'C', 'D']], ['M', 'A', ['x', 'y', 'z']]] },
      XLD: { name: 'X-linked dominant [Extra]', rule: '<b>Affected father → saari daughters affected, koi son nahi</b>; affected mother → 50% sons & daughters. Female zyada affected.',
        p: { I1: ['m', 1, 190, 0, 'XᴰY'], I2: ['f', 0, 270, 0, 'XX'], A: ['f', 1, 60, 1, 'XᴰX'], M: ['m', 0, 110, 1, 'XY'], B: ['f', 1, 170, 1, 'XᴰX'], C: ['m', 0, 240, 1, 'XY'], D: ['m', 0, 310, 1, 'XY'], x: ['m', 1, 45, 2, 'XᴰY'], y: ['f', 1, 85, 2, 'XᴰX'], z: ['f', 0, 125, 2, 'XX'] }, cp: [['I1', 'I2', ['A', 'B', 'C', 'D']], ['M', 'A', ['x', 'y', 'z']]] }
    };
    var KEYS = Object.keys(PED), st = { cur: 'AR', geno: false, ans: null };
    var info = VZ.h('div', 'font-size:12.5px;line-height:1.8;margin-top:6px'), row = VZ.row();
    host.insertBefore(VZ.h('div', 'font-size:12.5px;margin-bottom:6px', '<b>Pedigree dekho — pattern guess karo:</b>'), c.cv);
    KEYS.forEach(function (k) { row.appendChild(VZ.btn(PED[k].name, function () { st.ans = k; draw(); })); });
    row.appendChild(VZ.btn('🎲 Next pedigree', function () { st.cur = KEYS[VZ.rnd(4)]; st.ans = null; draw(); }, '34,197,94'));
    row.appendChild(VZ.btn('Genotypes', function () { st.geno = !st.geno; draw(); }, '245,158,11'));
    host.appendChild(row); host.appendChild(info);
    function sym(p, x, y) {
      ctx.fillStyle = p[1] ? '#ef4444' : '#1e293b'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
      ctx.beginPath(); if (p[0] === 'm') ctx.rect(x - 14, y - 14, 28, 28); else ctx.arc(x, y, 15, 0, 7); ctx.fill(); ctx.stroke();
      if (st.geno) { ctx.fillStyle = '#94a3b8'; ctx.font = '600 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p[4], x, y + 28); }
    }
    function draw() {
      var D = PED[st.cur], P = D.p, W = c.w, H = c.h, Y = [40, 130, 220];
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
      D.cp.forEach(function (cp) {
        var a = P[cp[0]], b = P[cp[1]], ya = Y[a[3]], mx = (a[2] + b[2]) / 2;
        ctx.beginPath(); ctx.moveTo(a[2] + 15, ya); ctx.lineTo(b[2] - 15, ya); ctx.stroke();
        var kids = cp[2].map(function (k) { return P[k]; }), by = ya + 46;
        ctx.beginPath(); ctx.moveTo(mx, ya); ctx.lineTo(mx, by); ctx.stroke();
        var xs = kids.map(function (k) { return k[2]; }).concat([mx]); ctx.beginPath(); ctx.moveTo(Math.min.apply(null, xs), by); ctx.lineTo(Math.max.apply(null, xs), by); ctx.stroke();
        kids.forEach(function (k) { ctx.beginPath(); ctx.moveTo(k[2], by); ctx.lineTo(k[2], Y[k[3]] - 15); ctx.stroke(); });
      });
      Object.keys(P).forEach(function (k) { sym(P[k], P[k][2], Y[P[k][3]]); });
      ctx.fillStyle = '#94a3b8'; ctx.font = '700 12px sans-serif'; ctx.textAlign = 'left'; ['I', 'II', 'III'].forEach(function (t, i) { ctx.fillText(t, 8, Y[i] + 4); });
      ctx.fillStyle = '#e2e8f0'; ctx.font = '600 11px sans-serif'; ctx.fillText('■ male  ● female  filled = affected', 250, 282);
      if (st.ans) info.innerHTML = (st.ans === st.cur ? '<span style="color:#4ade80">✅ Sahi!</span> ' : '<span style="color:#f87171">❌ Ye <b>' + D.name + '</b> hai.</span> ') + D.rule;
      else info.innerHTML = '<span style="color:var(--muted)">Clue: unaffected parents ke affected bachche? sirf ♂ affected? father → daughters?</span>';
    }
    draw();
    VZ.note(host, 'Decision order: <b>(1)</b> unaffected parents → affected child? ⇒ recessive. <b>(2)</b> har generation + affected parent? ⇒ dominant. <b>(3)</b> recessive me mostly ♂ aur father→son nahi? ⇒ X-linked. <b>Double line</b> = consanguineous mating (NCERT Fig 4.13).');
  }

  /* ===== 12. 3-D non-disjunction ===== */
  function mountNondis(host) {
    var s = V3.make(host, 460, 330, { k: 160, d: 6.5, yaw: 0.12, pitch: 0.12, auto: false });
    var st = { chr: '21', type: 'I', stage: 2, play: false, t: 0 };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    row.appendChild(VZ.sel([['21', 'Chromosome 21 (autosome)'], ['X', 'Sex chromosome X (mother)']], '21', function (v) { st.chr = v; }));
    row.appendChild(VZ.sel([['N', 'Normal meiosis'], ['I', 'Non-disjunction in meiosis I'], ['II', 'Non-disjunction in meiosis II']], 'I', function (v) { st.type = v; }));
    host.appendChild(row);
    var r2 = VZ.row(); r2.appendChild(VZ.lab('Stage:')); r2.appendChild(VZ.slider(0, 2, 1, 2, function (v) { st.stage = v; st.play = false; })); r2.appendChild(VZ.btn('▶ Play', function () { st.play = true; st.t = 0; st.stage = 0; }, '34,197,94')); r2.appendChild(VZ.btn('⟳ Auto', function () { s.auto = !s.auto; }, '56,189,248')); host.appendChild(r2); host.appendChild(info);
    var slider = r2.querySelector('input');
    function cells() {
      var T = st.type, g = T === 'N' ? [1, 1, 1, 1] : T === 'I' ? [2, 2, 0, 0] : [1, 1, 2, 0];
      return { g: g, m1: T === 'I' ? [2, 0] : [1, 1] };
    }
    function drawChr(cx, cy, n, rep, col, small) { for (var i = 0; i < n; i++) V3.chrom(s, cx + (i - (n - 1) / 2) * 0.3, cy, 0, small ? 0.55 : 0.7, col, rep, 6); }
    VZ.loop(host, function () {
      if (st.play) { st.t++; var ns = Math.min(2, Math.floor(st.t / 70)); st.stage = ns; slider.value = ns; if (st.t > 210) st.play = false; }
      var col = st.chr === '21' ? '#c084fc' : '#38bdf8', C = cells(), stg = st.stage;
      s.begin();
      if (stg === 0) { s.ring([0, 0, 0], 1.9, 'rgba(148,163,184,.6)', 2); drawChr(0, 0, 2, true, col); s.text([0, -1.5, 0], 'Meiosis I se pehle: ek homologous pair', '#94a3b8', 11); }
      else if (stg === 1) { [-1.3, 1.3].forEach(function (x, i) { s.ring([x, 0, 0], 1.1, 'rgba(148,163,184,.6)', 2); drawChr(x, 0, C.m1[i], true, col); if (!C.m1[i]) s.text([x, 0, 0], 'khaali', '#f87171', 11); }); s.text([0, -1.5, 0], st.type === 'I' ? 'Meiosis I me homologs alag nahi hue' : 'Meiosis I normal', '#94a3b8', 11); }
      else { [-2.05, -0.7, 0.7, 2.05].forEach(function (x, i) { s.ring([x, 0, 0], 0.55, C.g[i] === 1 ? 'rgba(74,222,128,.8)' : 'rgba(248,113,113,.9)', 2.5); drawChr(x, 0, C.g[i], false, col, true); s.text([x, -0.95, 0], C.g[i] === 1 ? 'n' : C.g[i] === 2 ? 'n+1' : 'n−1', C.g[i] === 1 ? '#4ade80' : '#f87171', 12, true); }); s.text([0, 1.35, 0], '4 gametes', '#94a3b8', 11); }
      s.flush(); s.hud('drag = rotate', 8, 322);
      var h = '';
      if (stg === 2) {
        var res = { 0: st.chr === '21' ? ['Monosomy 21 (lethal)'] : ['X0 → <b>Turner’s</b> (45, X0) [sperm X] · YO lethal [sperm Y]'], 1: st.chr === '21' ? ['Normal'] : ['XX ya XY normal'], 2: st.chr === '21' ? ['<b>Trisomy 21 → Down’s syndrome (47)</b>'] : ['XXX (triple-X) [sperm X] · <b>XXY Klinefelter’s</b> (47) [sperm Y]'] };
        var seen = {}; C.g.forEach(function (n) { seen[n] = 1; });
        h = '<b>Normal sperm (n) se milne par:</b><br>' + Object.keys(seen).map(function (n) { return '• gamete ' + (n == 1 ? 'n' : n == 2 ? 'n+1' : 'n−1') + ' → ' + res[n][0]; }).join('<br>') + '<br><b>Abnormal gametes: ' + C.g.filter(function (n) { return n !== 1; }).length + ' / 4</b>' + (st.type === 'I' ? ' (meiosis I error → <b>sab 4 abnormal</b>)' : st.type === 'II' ? ' (meiosis II error → <b>2 normal + 2 abnormal</b>)' : '');
      } else h = 'Stage slider ko 2 par le jao ya ▶ Play dabao — gametes dikhenge.';
      info.innerHTML = h;
    });
    VZ.note(host, '<b>Aneuploidy</b> = chromosome ka gain/loss (non-disjunction). Meiosis I me <b>homologs</b> alag na hon to <b>4 me se 4 gamete abnormal</b>; meiosis II me <b>chromatids</b> alag na hon to <b>2 abnormal</b>. Mother ke X ka error → <b>Klinefelter (XXY), Turner (X0), XXX</b>.');
  }

  /* ===== 13. Sickle cell — DNA to RBC ===== */
  function mountSickle(host) {
    var c = VZ.canvas(host, 460, 330), ctx = c.ctx, st = { g: 2, o2: 25, allele: 'S' };
    var row = VZ.row(), info = VZ.h('div', 'font-size:12.5px;line-height:1.7;margin-top:6px');
    row.appendChild(VZ.sel([['0', 'HbᴬHbᴬ (normal)'], ['1', 'HbᴬHbˢ (carrier — sickle-cell trait)'], ['2', 'HbˢHbˢ (sickle-cell anaemia)']], '2', function (v) { st.g = +v; }));
    row.appendChild(VZ.btn('Sequence: HbA', function () { st.allele = 'A'; }, '34,197,94')); row.appendChild(VZ.btn('Sequence: HbS', function () { st.allele = 'S'; }, '244,63,94'));
    host.insertBefore(row, c.cv);
    var r2 = VZ.row(); r2.appendChild(VZ.lab('O₂ tension (low ← → high):')); r2.appendChild(VZ.slider(0, 100, 1, 25, function (v) { st.o2 = v; })); host.insertBefore(r2, c.cv); host.appendChild(info);
    var DNA = { A: ['GTG', 'CAC', 'CTG', 'ACT', 'CCT', 'GAG', 'GAG'], S: ['GTG', 'CAC', 'CTG', 'ACT', 'CCT', 'GTG', 'GAG'] };
    var AA = { GUG: 'Val', CAC: 'His', CUG: 'Leu', ACU: 'Thr', CCU: 'Pro', GAG: 'Glu' };
    function rbc(x, y, sick, s) {
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      if (!sick) { ctx.fillStyle = '#b91c1c'; ctx.strokeStyle = '#fca5a5'; ctx.beginPath(); ctx.ellipse(0, 0, 17, 15, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.ellipse(0, 0, 7, 6, 0, 0, 7); ctx.fill(); }
      else { ctx.fillStyle = '#b91c1c'; ctx.strokeStyle = '#fca5a5'; ctx.beginPath(); ctx.moveTo(-20, 8); ctx.quadraticCurveTo(0, -22, 20, -8); ctx.quadraticCurveTo(2, -2, -20, 8); ctx.fill(); ctx.stroke(); }
      ctx.restore();
    }
    function draw() {
      var W = c.w, H = c.h, a = st.allele, i; ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, W, H);
      ctx.font = '700 11px sans-serif'; ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'left'; ctx.fillText('β-globin gene — pehle 7 codons (' + (a === 'A' ? 'HbA normal' : 'HbS mutant') + ')', 10, 16);
      DNA[a].forEach(function (cod, k) {
        var x = 12 + k * 62, mut = (a === 'S' && k === 5), m = cod.replace(/T/g, 'U');
        ctx.fillStyle = mut ? '#7f1d1d' : '#1e293b'; ctx.strokeStyle = mut ? '#f87171' : '#334155'; ctx.lineWidth = 1.5; ctx.fillRect(x, 24, 56, 94); ctx.strokeRect(x, 24, 56, 94);
        ctx.textAlign = 'center'; ctx.fillStyle = '#e2e8f0'; ctx.font = '600 11px sans-serif'; ctx.fillText('DNA', x + 28, 38); ctx.fillStyle = '#38bdf8'; ctx.font = '700 14px monospace'; ctx.fillText(cod, x + 28, 54);
        ctx.fillStyle = '#e2e8f0'; ctx.font = '600 11px sans-serif'; ctx.fillText('mRNA', x + 28, 72); ctx.fillStyle = '#f472b6'; ctx.font = '700 14px monospace'; ctx.fillText(m, x + 28, 88);
        ctx.fillStyle = mut ? '#f87171' : '#a7f3d0'; ctx.beginPath(); ctx.arc(x + 28, 104, 11, 0, 7); ctx.fill(); ctx.fillStyle = '#0b1020'; ctx.font = '700 10px sans-serif'; ctx.fillText(AA[m], x + 28, 108);
        ctx.fillStyle = '#64748b'; ctx.font = '600 10px sans-serif'; ctx.fillText(k + 1, x + 8, 132);
      });
      ctx.fillStyle = '#f87171'; ctx.textAlign = 'left'; ctx.font = '600 11px sans-serif'; if (a === 'S') ctx.fillText('↑ 6th codon: GAG → GTG (mRNA GUG) : Glu → Val  (point mutation)', 12, 148);
      else ctx.fillText('↑ 6th codon GAG = Glu (glutamic acid)', 12, 148);
      var frac = st.g === 0 ? 0 : st.g === 2 ? Math.max(0, Math.min(1, (65 - st.o2) / 45)) : Math.max(0, Math.min(1, (14 - st.o2) / 14)) * 0.35;
      ctx.fillStyle = '#e2e8f0'; ctx.font = '700 11px sans-serif'; ctx.fillText('RBCs (O₂ = ' + st.o2 + '): sickled ≈ ' + (frac * 100).toFixed(0) + '%', 12, 176);
      for (i = 0; i < 24; i++) { var x = 30 + (i % 8) * 55, y = 210 + Math.floor(i / 8) * 40, sick = (i * 0.618 % 1) < frac; rbc(x, y, sick, 1); }
      var tx = ['Normal Hb: RBC hamesha biconcave disc.', 'Carrier: Hbᴬ bhi bana → mostly normal; bahut low O₂ par kuch sickle. 50% mutant gene pass hota hai; malaria se partial protection [Extra].', 'HbS polymerises (low O₂) → RBC sickle → capillaries block, haemolysis, anaemia.'][st.g];
      info.innerHTML = '<b>' + ['HbᴬHbᴬ', 'HbᴬHbˢ', 'HbˢHbˢ'][st.g] + ':</b> ' + tx + '<br>Carrier × carrier → <b>25% affected : 50% carrier : 25% normal</b>. Defect <b>qualitative</b> (galat globin) — thalassemia <b>quantitative</b>.';
    }
    VZ.loop(host, draw);
  }

  var VIZ_META = [
    { id: 'punnett', t: 'Punnett square lab — monohybrid, incomplete, dihybrid', c: '245,158,11', desc: 'Genotype choose karo: gametes, boxes, genotypic & phenotypic ratio apne aap. Presets: test cross, F₂ 3:1, 9:3:3:1.', mount: mountPunnett },
    { id: 'cube3d', t: '3-D Punnett — 16 boxes → 9:3:3:1 towers', c: '56,189,248', desc: 'Dihybrid F₂ ke 16 tiles rotate karo; “Towers” se phenotype classes stack hote hain.', mount: mountPunnett3D },
    { id: 'seg3d', t: '3-D meiosis — segregation + independent assortment', c: '250,204,21', desc: 'Prophase I → gametes; orientation I/II toggle; 4 gamete types (2ⁿ).', mount: mountSeg3D },
    { id: 'abo', t: 'ABO blood-group cross lab', c: '168,85,247', desc: 'Parents ka genotype chuno: child ke genotypes/phenotypes, RBC par sugar, O child kab impossible.', mount: mountABO },
    { id: 'poly', t: 'Polygenic inheritance — skin colour simulator', c: '245,158,11', desc: 'Gene pairs 1–5, F₂ classes (1:6:15:20…), environment se bell curve, random sample.', mount: mountPoly },
    { id: 'link3d', t: '3-D linkage & crossing over (recombination %)', c: '244,63,94', desc: 'Distance slider (cM), chiasma animation, parental vs recombinant gametes; Morgan presets.', mount: mountLink3D },
    { id: 'testcross', t: 'Dihybrid test-cross simulator — linkage detector', c: '34,197,94', desc: 'Recombination % set karo, 400 progeny simulate; 1:1:1:1 se deviation = linkage.', mount: mountTest },
    { id: 'mapper', t: 'Gene mapper — recombination % se gene order (NEET 2022)', c: '16,185,129', desc: 'Pair-wise % daalo, order automatically solve; sabse bada % = ends.', mount: mountMapper },
    { id: 'sex3d', t: '3-D sex determination — XY, XO, ZW, honey bee', c: '56,189,248', desc: 'Parents ke sex chromosomes, random fertilisation, 50:50 tally; bee haplodiploid.', mount: mountSex3D },
    { id: 'xlink', t: 'X-linked cross lab — colour blindness / haemophilia', c: '236,72,153', desc: 'Mother/father genotype chuno: sons, daughters, carriers ka %; NEET presets.', mount: mountXlink },
    { id: 'pedigree', t: 'Pedigree reader — AD / AR / XLR / XLD', c: '168,85,247', desc: 'Pedigree dekh kar pattern guess karo; rule + genotypes reveal.', mount: mountPedigree },
    { id: 'nondis', t: '3-D non-disjunction → Down, Klinefelter, Turner', c: '244,63,94', desc: 'Meiosis I vs II error: abnormal gametes (n±1) aur zygote outcomes.', mount: mountNondis },
    { id: 'sickle', t: 'Sickle cell — GAG→GUG se sickle RBC tak', c: '239,68,68', desc: 'DNA → mRNA → amino acid; genotype + O₂ slider se RBC shape.', mount: mountSickle }
  ];
  CH.viz = VIZ_META;

  window.NCERT_CHAPTERS.push(CH);
})();
