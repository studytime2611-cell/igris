/* IGRIS - NCERT Lab : Biology Class 11 · Chapter 8 - Cell: The Unit of Life
 * Data only. Engine: ncert.js. Figures: ncert-img-8.js (embedded base64, cropped from NCERT PDF for personal study).
 * Sources: NCERT Ch 8 (2026-27 reprint), PW Brush Up booklet, PW Study Module, 210-Q question bank. [Extra] = NCERT text ke bahar, par NEET me aaya hua.
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-11-08',
    subject: 'Biology',
    cls: 'XI',
    no: 8,
    unit: 'Cell: Structure and Functions',
    title: 'Cell: The Unit of Life',
    emoji: '🔬',
    c: '34,197,94',
    lead: 'Cell = life ki basic unit. Flow: Cell theory → Prokaryotic cell → Eukaryotic cell (membrane, wall, endomembrane system, mitochondria, plastids, ribosome, cytoskeleton, cilia/flagella, centrosome, nucleus, chromosome, microbodies). Har organelle ke liye 3 cheezein pakki karo: structure, function, ek unique NEET fact.',
    weight: 'PW booklet ke hisab se NEET me is chapter se 2–4 Qs/saal (2024: 4, 2023: 4, 2022: 2, 2021: 4, 2020 Covid: 4, 2020: 2) — official NTA data nahi. Sabse zyada: Golgi, ER, mitochondria, ribosome, plastids, prokaryote, chromosome types, lysosome.',

    steps: [
      {
        id: 's1', c: '34,197,94', emoji: '🔭', t: 'Step 1 · Cell kya hai? (aur kisne dekha)',
        body: [
          'Saare organisms **cells** se bane hain. Jo sirf ek cell se bane = **unicellular**; hum jaise bahut cells wale = **multicellular**.',
          'Unicellular organism ke paas (i) **independent existence** aur (ii) **life ke essential functions** karne ki capacity hoti hai. Cell ke complete structure se kam kuch bhi **independent living** nahi de sakta.',
          'Isliye cell = **fundamental structural AND functional unit** of all living organisms.',
          '**Antonie von Leeuwenhoek** ne pehli baar **live cell** dekhi aur describe ki. **Robert Brown** ne baad me **nucleus** discover kiya (1831).',
          'Microscope ke improvement aur **electron microscope** (1950s) se cell ke saare structural details samne aaye.',
          '[Extra] **Robert Hooke (1665)** ne cork me dead cells dekhe aur "cell" naam diya (book: Micrographia). Matlab: cell ka **naam** Hooke ka, **live cell** Leeuwenhoek ne, **nucleus** Brown ne.'
        ],
        key: ['Cell = structural + functional unit', 'Leeuwenhoek: live cell', 'Brown: nucleus (1831)', 'Hooke: cell naam (1665)'],
        trick: 'H-L-B: Hooke = Hello cell (naam), Leeuwenhoek = Live cell, Brown = Brain (nucleus).',
        alert: 'NCERT Ex. 1: "Robert Brown discovered the cell" = GALAT statement. Brown ne cell nahi, **nucleus** discover kiya.'
      },
      {
        id: 's2', c: '56,189,248', emoji: '📜', t: 'Step 2 · Cell theory — kisne kya diya',
        body: [
          '**1838: Matthias Schleiden** (German **botanist**) ne bahut saare plants dekhe — saare plants **alag-alag cells** se bane hain jo plant ke tissues banate hain.',
          '**1839: Theodor Schwann** (German **zoologist**) ne animal cells padhe — cells ke bahar ek patli layer hai jise aaj **plasma membrane** kehte hain. Plant tissues se unhone bataya: **cell wall plant cells ka unique character** hai.',
          'Schwann ki hypothesis: animals aur plants ke bodies **cells aur cells ke products** se bane hain.',
          'Schleiden + Schwann ne milkar **cell theory** banayi — par ye explain nahi karti thi ki **naye cells kaise bante hain**.',
          '**1855: Rudolf Virchow** ne bataya: cells divide hote hain aur naye cells **pre-existing cells** se bante hain — **Omnis cellula-e cellula**. Unhone theory ko **final shape** di.',
          '**Aaj ki cell theory (2 points):** (i) saare living organisms **cells aur cells ke products** se bane hain; (ii) **saare cells pre-existing cells se hi** bante hain.',
          '[Extra] Virchow ki book: **Cellular Pathology**. Exceptions: **viruses** (non-cellular).'
        ],
        key: ['Schleiden 1838 (plants)', 'Schwann 1839 (animals)', 'Virchow 1855', 'Omnis cellula-e cellula'],
        trick: 'Plant → Schleiden (S-S: Plant ka P = botanist). Schwann = Zoo. Virchow = V for "Vanshaj" (cells apni parent cells se).',
        alert: 'Pehle do scientists ne cells ki **origin** explain nahi ki; **Virchow ne "pre-existing cells"** wala point joda. NCERT Ex. 4(d): "cells are formed de novo from abiotic materials" = GALAT.'
      },
      {
        id: 's3', c: '245,158,11', emoji: '🧫', t: 'Step 3 · Cell ka overview — onion cell aur cheek cell se',
        body: [
          '**Onion cell** (typical plant cell): bahar **cell wall**, uske andar **cell membrane**. **Human cheek cell**: bahar sirf **membrane** (delimiting structure).',
          'Andar ek dense, **membrane-bound nucleus** — isme **chromosomes**, aur chromosomes me genetic material **DNA**.',
          '**Membrane-bound nucleus hai → Eukaryotic.** **Nahi hai → Prokaryotic.**',
          'Dono type ke cells me **cytoplasm** (semi-fluid matrix) cell ka volume bharta hai. Cytoplasm = **cellular activities ka main arena**; yahan chemical reactions chalti hain jo cell ko "living state" me rakhti hain.',
          'Nucleus ke alawa eukaryotic cells me **membrane-bound organelles** hote hain: **ER, Golgi complex, lysosomes, mitochondria, microbodies, vacuoles**. Prokaryotes me aise organelles **nahi** hote.',
          '**Ribosomes = non-membrane-bound organelles**, **dono** prokaryotic aur eukaryotic cells me. Eukaryotes me ye cytoplasm, **chloroplast**, **mitochondria** aur **rough ER** par milte hain.',
          '**Centrosome** = animal cells ka **non-membrane-bound** organelle, cell division me madad karta hai.'
        ],
        key: ['Nucleus bound = eukaryote', 'Cytoplasm = main arena', 'Ribosome: non-membranous, sab me', 'Centrosome: animal, non-membranous'],
        trick: 'Non-membrane wale yaad karo: **R-C-C** = Ribosome, Centrosome, Cytoskeleton (+ nucleolus).',
        alert: 'Ribosomes prokaryotes me **bhi** hote hain — "prokaryotes me koi organelle nahi" ka matlab **membrane-bound** organelle nahi; ribosome exception hai.'
      },
      {
        id: 's4', c: '244,63,94', emoji: '📏', t: 'Step 4 · Cell ka size aur shape',
        body: [
          'Cells **size, shape aur activity** me bahut alag hote hain. **Shape function ke hisab se** badalta hai.',
          '**Smallest cell: Mycoplasma** ≈ **0.3 µm**. **Bacteria** 3–5 µm (NCERT text). **Human RBC** ≈ **7.0 µm** diameter.',
          '**Largest isolated single cell: ostrich ka egg.** **Nerve cells** sabse **lambe** cells me se hain.',
          'Possible shapes: **disc-like, polygonal, columnar, cuboid, thread-like, irregular**. Fig 8.1: RBC (round, biconcave), WBC (amoeboid), columnar epithelial (long, narrow), nerve cell (branched, long), mesophyll (round/oval), **tracheid (elongated)**.',
          'Fig 8.2 ke size: **typical bacteria 1–2 µm**, **PPLO ≈ 0.1 µm**, **viruses 0.02–0.2 µm**, **typical eukaryotic cell 10–20 µm**.',
          '[Extra] **Surface-area : volume ratio** chhote cells me zyada hota hai → exchange fast. Isliye cells chhote rehte hain.'
        ],
        fig: 'f1', fig2: 'f2',
        key: ['Mycoplasma 0.3 µm', 'Bacteria 3–5 µm (text)', 'RBC 7 µm', 'PPLO 0.1 µm', 'Virus 0.02–0.2 µm', 'Eukaryote 10–20 µm'],
        trick: 'Chhote se bada: Virus < PPLO/Mycoplasma < Bacteria < Eukaryotic cell. Ostrich egg = sabse bada **single** cell.',
        alert: 'NCERT text me bacteria **3–5 µm**, par Fig 8.2 me **1–2 µm** — numerical Q me jo option NCERT text se match kare wo lo. PYQ 2020 Covid: **PPLO = 0.1 µm**.'
      },
      {
        id: 's5', c: '139,92,246', emoji: '🦠', t: 'Step 5 · Prokaryotic cell — big picture',
        body: [
          '**Represented by:** **bacteria, blue-green algae (cyanobacteria), mycoplasma, PPLO** (Pleuro Pneumonia Like Organisms).',
          'Generally **chhote** aur eukaryotes se **jaldi multiply** hote hain. **4 basic shapes** (bacteria): **bacillus** (rod), **coccus** (sphere), **vibrio** (comma), **spirillum** (spiral).',
          'Organisation **fundamentally same** hai, chahe shapes/functions alag hon.',
          '**Cell wall** cell membrane ko ghera hota hai — **mycoplasma ko chhodkar** (mycoplasma me cell wall nahi).',
          '**Nucleus well-defined nahi.** Genetic material **naked** — **nuclear membrane se ghira nahi**. Genomic DNA = **single circular chromosome** (nucleoid region me).',
          '**Plasmids:** genomic DNA ke alawa **chhote circular DNA** — bahut bacteria me. Plasmid DNA bacteria ko **unique phenotypic characters** deta hai, jaise **antibiotic resistance**. Isi plasmid DNA se **bacterial transformation** (foreign DNA ke saath) monitor hoti hai (higher classes).',
          '**Organelles nahi** (eukaryote jaise) — sirf **ribosomes**. Prokaryotes ki **khaas** cheezein: **inclusion bodies** aur **mesosome**.',
          '[Extra] Prokaryotic DNA **histone-free** hota hai; chromosome ko **genophore / nucleoid** kehte hain.'
        ],
        key: ['Bacteria, cyanobacteria, mycoplasma, PPLO', 'Naked circular DNA', 'Plasmid: antibiotic resistance', 'Only ribosome organelle', 'Mycoplasma: no wall'],
        trick: 'Mycoplasma = Minus wall. Plasmid = Protection (antibiotic resistance).',
        alert: 'Plasmid = **genomic DNA ke alawa** extra DNA, "main chromosome" nahi. NEET 2022 jaisa Q: "In prokaryotes only RER present" = GALAT (prokaryotes me ER hi nahi).'
      },
      {
        id: 's6', c: '34,197,94', emoji: '🧱', t: 'Step 6 · Cell envelope (3 layers) aur Gram staining',
        body: [
          'Zyadatar prokaryotes (khaaskar bacteria) me **chemically complex cell envelope**: **tightly bound three-layered structure**.',
          'Order (bahar se andar): **Glycocalyx → Cell wall → Plasma membrane**. Teeno ke functions alag, par **ek protective unit** ki tarah kaam karte hain.',
          '**Glycocalyx:** composition aur thickness alag. Loose sheath = **slime layer**; thick aur tough = **capsule**.',
          '**Cell wall:** cell ka **shape** decide karti hai aur **strong structural support** deti hai — bacterium ko **burst ya collapse** hone se bachati hai.',
          '**Plasma membrane:** **selectively permeable**, bahar ki duniya se interact karti hai; structurally **eukaryotes jaisi**.',
          '**Gram staining:** cell envelope ke difference ke aadhar par bacteria 2 groups me: jo **Gram stain lete hain = Gram positive**; jo **nahi lete = Gram negative**.',
          '[Extra] Gram +ve: **thick** peptidoglycan wall → **purple**. Gram −ve: **patli** wall + outer membrane → **pink** (safranin). Bacterial cell wall = **peptidoglycan**; mycoplasma me wall nahi (isliye pleomorphic).'
        ],
        key: ['Glycocalyx → wall → membrane', 'Slime layer vs capsule', 'Gram +ve = stain leta hai', 'Wall = shape + anti-burst'],
        trick: 'Bahar se andar: **G-W-P** = Glycocalyx, Wall, Plasma membrane ("Great Walls Protect").',
        alert: 'Teeno layers milkar **single protective unit** hain — NCERT ke exact words. Glycocalyx ko "wall" mat samjho; capsule = glycocalyx ka **thick** form.'
      },
      {
        id: 's7', c: '56,189,248', emoji: '🌀', t: 'Step 7 · Mesosome aur Chromatophores',
        body: [
          '**Mesosome** = **cell membrane ka differentiated form**, prokaryotes ka **characteristic** structure. Ye **plasma membrane ke cell ke andar infoldings (extensions)** hain.',
          'Shape: **vesicles, tubules, lamellae**.',
          '**Functions:** **cell wall formation**, **DNA replication** aur daughter cells me **distribution**, **respiration**, **secretion**, plasma membrane ka **surface area** aur **enzymatic content** badhana.',
          '**Chromatophores:** cyanobacteria jaise kuch prokaryotes me cytoplasm me **membranous extensions** jinme **pigments** hote hain (photosynthetic pigments).',
          '[Extra] Mesosome ko eukaryotic **mitochondria ka prokaryotic counterpart** (respiration enzymes) kaha jaata hai — par ye mitochondria **nahi** hai.'
        ],
        key: ['Mesosome = membrane infolding', 'Vesicles, tubules, lamellae', 'Chromatophores = pigments (cyanobacteria)'],
        trick: 'Mesosome = "Membrane ki Mod" (infolding). Chromatophore = Chromo (colour) + phore (carrier).',
        alert: 'PW "Common Error": **mesosome ≠ mitochondria**. Mesosome **membrane-bound organelle nahi**, bas plasma membrane ka fold hai.'
      },
      {
        id: 's8', c: '245,158,11', emoji: '🧬', t: 'Step 8 · Bacterial flagella, pili, fimbriae',
        body: [
          'Bacterial cells **motile ya non-motile** ho sakte hain. Motile bacteria me cell wall se nikalte **patle filamentous extensions = flagella**.',
          'Flagella ki **number aur arrangement** bacteria me alag hoti hai.',
          '**Bacterial flagellum ke 3 parts:** **Filament** (sabse lamba, cell surface se bahar), **Hook**, **Basal body**.',
          '**Pili** aur **Fimbriae** bhi surface structures hain, par **motility me role nahi**.',
          '**Pili:** elongated **tubular** structures, **special protein** se bane.',
          '**Fimbriae:** **chhote bristle-like fibres** jo cell se nikalte hain. Kuch bacteria me **rocks (streams me)** aur **host tissues** se attach hone me madad.',
          '[Extra] Bacterial flagellum protein = **flagellin**; eukaryotic flagellum **9+2 axoneme (tubulin)** hota hai — structure **alag** hai (NCERT 8.5.8).'
        ],
        key: ['Flagellum: filament + hook + basal body', 'Pili: tubular, special protein', 'Fimbriae: bristle-like, attachment', 'Pili/fimbriae ≠ motility'],
        trick: 'Flagella = Fly (move). Fimbriae = Fix (attach). Pili = Pipe-like.',
        alert: 'NEET 2016-II: "Pili and fimbriae are mainly involved in motility" = GALAT. Motility sirf **flagella** se.'
      },
      {
        id: 's9', c: '244,63,94', emoji: '⚙️', t: 'Step 9 · Prokaryotic ribosomes aur Inclusion bodies',
        body: [
          'Prokaryotes me **ribosomes plasma membrane se associated** hote hain. Size ≈ **15 nm × 20 nm**.',
          'Do subunits: **50S + 30S = 70S** ribosome. Ribosome = **protein synthesis ki site**.',
          '**Polyribosome / polysome:** kai ribosomes **ek hi mRNA** par chain me attach hote hain; polysome ke ribosomes mRNA ko proteins me translate karte hain.',
          '**Inclusion bodies:** **reserve material** ka storage, cytoplasm me **free**, **kisi membrane se bound nahi**. Examples: **phosphate granules, cyanophycean granules, glycogen granules**.',
          '**Gas vacuoles:** **blue-green** (cyanobacteria) aur **purple + green photosynthetic bacteria** me.'
        ],
        key: ['70S = 50S + 30S', 'Polysome = many ribosomes/1 mRNA', 'Inclusion bodies: no membrane', 'Gas vacuole: BGA + photosynthetic bacteria'],
        trick: 'Prokaryote = 70S (50 + 30). Eukaryote = 80S (60 + 40).',
        alert: 'NEET 2020: Inclusion body ke baare me **galat** option = "ingestion of food particles me involved" (wo vacuole/phagocytosis ka kaam hai). Polysome ≠ inclusion body (NEET 2015: **polysome** protein banata hai).'
      },
      {
        id: 's10', c: '139,92,246', emoji: '🌱', t: 'Step 10 · Eukaryotic cell — overview, plant vs animal',
        body: [
          '**Eukaryotes me:** **protists, plants, animals, fungi**.',
          'Cytoplasm ka **extensive compartmentalisation** — **membrane-bound organelles** se.',
          '**Organised nucleus** + **nuclear envelope**. Genetic material **chromosomes** me organised. Complex **locomotory aur cytoskeletal** structures.',
          '**Sab eukaryotic cells same nahi.** **Plant cell** me ye **animal cell me nahi hote**: **cell wall, plastids, large central vacuole**.',
          '**Animal cell** me **centrioles** hote hain jo **almost sab plant cells me nahi** hote.',
          'Fig 8.3 me plant cell: plasmodesmata, middle lamella, chloroplast, large vacuole. Animal cell: **microvilli, centriole**.'
        ],
        fig: 'f3',
        key: ['Plant: wall + plastid + big vacuole', 'Animal: centriole', 'Fungi, protists bhi eukaryotes'],
        trick: 'Plant = **W-P-V** (Wall, Plastid, Vacuole). Animal = centriole (C for Creature).',
        alert: '"Centrioles plant cells me absent" — NCERT: **almost sab** plant cells me absent (kuch lower plants me present hote hain).'
      },
      {
        id: 's11', c: '34,197,94', emoji: '🧈', t: 'Step 11 · Plasma membrane — kis cheez se bani hai',
        body: [
          'Membrane ka detailed structure **1950s me electron microscope** aane ke baad dekha gaya. Usse pehle **human RBC** par chemical studies se possible structure deduce hua.',
          'Membrane **mainly lipids + proteins** se bani; **carbohydrates** bhi hote hain. RBC membrane me ≈ **52% protein** aur **40% lipid** (ratio cell type ke hisab se badalta hai).',
          '**Major lipids = phospholipids**, **bilayer** me arranged. **Polar (hydrophilic) heads bahar ki taraf**, **hydrophobic (nonpolar) tails andar ki taraf** — taaki tails **aqueous environment se protected** rahein.',
          'Phospholipids ke alawa membrane me **cholesterol** bhi hota hai.',
          '**Proteins 2 types** (extraction ki aasani ke hisab se): **Peripheral** = membrane ki **surface par**; **Integral** = **partially ya totally buried** membrane me.',
          '[Extra] Models ka itihaas: **Danielli–Davson (1935)** sandwich (lipid bilayer + bahar/andar protein layers) → **Robertson unit membrane** (1959) → **Singer–Nicolson fluid mosaic (1972)**.',
          '[Extra] **Carbohydrates** membrane ke **bahar ki side** par (glycolipids + glycoproteins) — cell recognition me kaam aate hain.'
        ],
        fig: 'f4',
        key: ['Lipid bilayer', 'Heads out, tails in', 'RBC: 52% protein, 40% lipid', 'Integral vs Peripheral'],
        trick: 'Head = Hydrophilic = Hawa/paani ki taraf (bahar). Tail = Tapasya andar (hydrophobic).',
        alert: 'Integral proteins **buried** hote hain (extract karna mushkil), peripheral **surface** par. "Peripheral" = periphery = bahar ki surface.'
      },
      {
        id: 's12', c: '56,189,248', emoji: '🌊', t: 'Step 12 · Fluid mosaic model aur membrane transport',
        body: [
          '**Singer aur Nicolson (1972)** ka **fluid mosaic model** — sabse widely accepted.',
          'Lipid ki **quasi-fluid nature** ki wajah se **proteins bilayer ke andar lateral movement** kar sakte hain. Is move karne ki ability ko **fluidity** kehte hain.',
          'Fluidity zaroori hai: **cell growth, intercellular junctions banana, secretion, endocytosis, cell division** jaise functions ke liye.',
          'Plasma membrane ka sabse important function = **molecules ka transport**. Membrane **selectively permeable** hai.',
          '**Passive transport:** **energy nahi chahiye**. **Neutral solutes** **simple diffusion** se, **high → low concentration**. **Water** ka diffusion = **osmosis**.',
          '**Polar molecules** nonpolar lipid bilayer se nahi nikal sakte → inhe **carrier protein** ki zaroorat (**facilitated diffusion**).',
          '**Active transport:** kuch ions/molecules **concentration gradient ke against** (**low → high**) — **energy dependent, ATP use hota hai**. Example: **Na⁺/K⁺ pump**.',
          '[Extra] Lipids ki **flip-flop** (ek layer se dusri me) **rare** hoti hai; **proteins flip-flop nahi karte**. **Cholesterol** fluidity ko regulate karta hai.'
        ],
        key: ['Singer-Nicolson 1972', 'Lateral movement = fluidity', 'Passive: no ATP', 'Active: ATP, against gradient', 'Na⁺/K⁺ pump'],
        trick: 'Passive = Pani jaisa (downhill). Active = Aage chadhai (uphill, ATP).',
        alert: 'NEET 2023: "ions ko **gradient ke against** accumulate karna" = **Active transport** (facilitated diffusion/osmosis nahi). Facilitated diffusion me bhi ATP nahi lagta.'
      },
      {
        id: 's13', c: '245,158,11', emoji: '🧱', t: 'Step 13 · Cell wall',
        body: [
          '**Non-living rigid structure**, **fungi aur plants** (aur algae) me **plasma membrane ke bahar**.',
          '**Functions:** cell ko **shape**, **mechanical damage + infection se protection**, **cell-to-cell interaction**, **undesirable macromolecules ke liye barrier**.',
          '**Composition:** **Algae** = cellulose, galactans, mannans, minerals jaise **CaCO₃**. **Other plants** = cellulose, hemicellulose, pectins, proteins.',
          '**Primary wall:** **young plant cell** ki wall — **growth capable**; cell mature hone par growth ghatti hai.',
          '**Secondary wall:** cell mature hone par **andar ki side (membrane ki taraf)** bante hai.',
          '**Middle lamella:** mainly **calcium pectate** — **padosi cells ko glue** karti hai.',
          '**Plasmodesmata:** cell wall aur middle lamella ko **traverse** karke **neighbouring cells ke cytoplasm ko connect** karte hain.',
          '[Extra] **Fungi** ki wall = **chitin**; **bacteria** = **peptidoglycan**; secondary wall me **lignin** (hard, woody cells).'
        ],
        key: ['Plants + fungi (+ algae)', 'Primary: growing', 'Secondary: inner, mature', 'Middle lamella: Ca pectate', 'Plasmodesmata'],
        trick: 'Layers bahar se andar: **Middle lamella → Primary → Secondary → membrane**.',
        alert: 'Secondary wall **andar** (membrane ki taraf) banti hai, bahar nahi. Middle lamella me **calcium pectate** (pectin nahi bolo). Cell wall = **non-living**.'
      },
      {
        id: 's14', c: '244,63,94', emoji: '🏭', t: 'Step 14 · Endomembrane system + Endoplasmic Reticulum (ER)',
        body: [
          'Membranous organelles me se jinke **functions coordinated** hain unko ek saath **endomembrane system** kehte hain.',
          '**Endomembrane system = ER + Golgi complex + lysosomes + vacuoles.**',
          '**Mitochondria, chloroplast, peroxisomes** isme **nahi** — kyunki unke functions inse **coordinated nahi** hain. (NEET 2023: "NOT part" → **A, C, E only** = mitochondria, chloroplast, peroxisomes.)',
          '**ER:** cytoplasm me **tiny tubular structures ka network (reticulum)** — **electron microscope** se dikha. ER cytoplasm ko **2 compartments** me baantta hai: **luminal (ER ke andar)** aur **extra-luminal (cytoplasm)**.',
          '**RER:** surface par **ribosomes attached**; **protein synthesis aur secretion** karne wale cells me bahut; **extensive** hai aur **nucleus ke outer membrane se continuous**.',
          '**SER:** ribosome **nahi**; **lipid synthesis ki major site**. Animal cells me **steroidal hormones** SER me bante hain.',
          '[Extra] SER **detoxification**, **Ca²⁺ storage** (muscle me **sarcoplasmic reticulum**) bhi karta hai. ER ke forms: **cisternae, tubules, vesicles**.'
        ],
        fig: 'f5',
        key: ['Endomembrane = ER, Golgi, lysosome, vacuole', 'NOT: mito, chloroplast, peroxisome', 'RER: protein', 'SER: lipid, steroids', 'RER ~ nuclear membrane'],
        trick: 'RER = Ribosome = Roti-protein (protein). SER = Smooth = lipid/steroid.',
        alert: 'NEET 2022: "**In prokaryotes only RER present**" = GALAT (prokaryotes me ER hota hi nahi). SER me ribosome nahi — isliye smooth.'
      },
      {
        id: 's15', c: '139,92,246', emoji: '📦', t: 'Step 15 · Golgi apparatus',
        body: [
          '**Camillo Golgi (1898)** ne nucleus ke paas **densely stained reticular structures** dekhe — baad me **Golgi bodies** naam mila.',
          'Structure: kai **flat, disc-shaped sacs = cisternae**, diameter **0.5–1.0 µm**, **parallel stacked**. Cisternae ki sankhya alag-alag hoti hai; nucleus ke paas **concentrically arranged**.',
          '**2 faces:** **Convex cis face = forming face** aur **Concave trans face = maturing face**. Dono **alag par interconnected**.',
          '**Main function = packaging** — materials **intracellular targets** ya **cell ke bahar secretion** ke liye vesicles me pack hote hain.',
          '**Flow:** ER se vesicles **cis face** se fuse → cisternae me modify → **trans face** se release. Isliye Golgi **ER ke paas** rehta hai.',
          'RER ke ribosomes se bane kai **proteins Golgi cisternae me modify** hote hain, phir trans face se release.',
          '**Golgi = glycoproteins aur glycolipids ki formation ki important site.**',
          '[Extra] Plant cells me Golgi = **dictyosomes**; **acrosome** (sperm), **cell plate / cell wall material** banane me role; **lysosomes** Golgi me pack hote hain.'
        ],
        fig: 'f6',
        key: ['Golgi 1898', 'Cisternae 0.5–1.0 µm', 'cis = forming (convex)', 'trans = maturing (concave)', 'Glycoprotein + glycolipid site'],
        trick: 'cis = Coming in (ER se aata hai). trans = Transport out. "Golgi = Post office".',
        alert: 'NEET 2020: glycoproteins/glycolipids ki site = **Golgi** (ER nahi). **Cis face ER ke paas**, trans face membrane ke paas.'
      },
      {
        id: 's16', c: '244,63,94', emoji: '🧪', t: 'Step 16 · Lysosomes',
        body: [
          '**Membrane-bound vesicular structures**; **Golgi apparatus me packaging** se bante hain.',
          'Isolated lysosomal vesicles **almost sab type ke hydrolytic enzymes (hydrolases)** se bhare: **lipases, proteases, carbohydrases**.',
          'Ye enzymes **acidic pH par optimally active** hote hain.',
          'Ye **carbohydrates, proteins, lipids aur nucleic acids** — sabko digest kar sakte hain.',
          '[Extra] Lysosome = **"suicidal bags"** — fatne par enzymes cell ko digest kar dete hain (**autolysis**). Types: **primary, secondary, autophagic, residual** body. **Christian de Duve** ne discover kiya.',
          '[Extra] pH ko **alkaline** kar do to hydrolytic enzymes **inactive** ho jaate hain (NEET 2022 Ph-2).'
        ],
        key: ['Golgi se bante hain', 'Hydrolases: acidic pH', 'Digest all 4 macromolecules', 'pH alkaline → inactive'],
        trick: 'Lysosome = "Lysis" (todna) + soma (body) → todne wali body = digestion.',
        alert: 'NEET 2019: "lysosomes are formed by **packaging in the ER**" = GALAT. Sahi: **Golgi apparatus** me packaging se.'
      },
      {
        id: 's17', c: '56,189,248', emoji: '💧', t: 'Step 17 · Vacuoles',
        body: [
          'Vacuole = cytoplasm me **membrane-bound space**; ismein **water, sap, excretory products** aur wo materials jo cell ke kaam ke nahi.',
          '**Single membrane = tonoplast.**',
          '**Plant cells me vacuole cell volume ka 90% tak** ho sakta hai.',
          'Plants me **tonoplast** ions aur materials ko **concentration gradient ke against vacuole me** transport karti hai — isliye vacuole me concentration **cytoplasm se kaafi zyada** hoti hai.',
          '**Amoeba me contractile vacuole** = **osmoregulation + excretion**.',
          'Protists jaise kai cells me **food vacuoles** — food particles ko **engulf** karke bante hain.',
          '[Extra] Plant vacuole **turgor pressure**, storage aur waste disposal; isliye plant cells me large central vacuole.'
        ],
        key: ['Tonoplast: single membrane', 'Up to 90% volume', 'Ions against gradient', 'Contractile: Amoeba', 'Food vacuole: protists'],
        trick: 'Tonoplast = "Tank" ki wall (vacuole = water tank).',
        alert: 'NEET 2016-II: "**large central vacuoles in animal cells**" = GALAT (animal cells me nahi, plant cells me).'
      },
      {
        id: 's18', c: '34,197,94', emoji: '🔋', t: 'Step 18 · Mitochondria',
        body: [
          'Specially stain na karo to **microscope me easily visible nahi**. **Number cell ki physiological activity** ke hisab se badalta hai; shape/size bhi variable.',
          '**Typical shape:** sausage-shaped/cylindrical; **diameter 0.2–1.0 µm (avg 0.5 µm)**, **length 1.0–4.1 µm**.',
          '**Double membrane-bound:** **outer membrane** (continuous limiting boundary) + **inner membrane** → lumen **2 aqueous compartments** me: **outer compartment (inter-membrane space)** aur **inner compartment (matrix)**.',
          '**Inner membrane** ki **infoldings = cristae** (matrix ki taraf) → **surface area badhta hai**. Dono membranes ke **apne specific enzymes** hain.',
          '**Function:** **aerobic respiration ki site**; **ATP** banate hain → **"power houses"**.',
          '**Matrix** me: **single circular DNA**, kuch **RNA**, **70S ribosomes**, protein synthesis ke components. Mitochondria **fission** se divide hote hain.',
          '[Extra] **Semi-autonomous** (kuch proteins nuclear genes se). Electron-transport enzymes + **ATP synthase (F₀–F₁)** **inner membrane** me. Mature **mammalian RBC** me mitochondria nahi.'
        ],
        fig: 'f7',
        key: ['Double membrane', 'Cristae ↑ surface area', 'Matrix: DNA, 70S', 'Fission se divide', 'Aerobic respiration'],
        trick: 'Cristae = **C**ompartment ka **S**urface badhao. Matrix andar, intermembrane space beech me.',
        alert: 'NEET 2019: "**electron transport chain ke enzymes outer membrane me**" = GALAT → **inner membrane** (cristae). Mitochondrial DNA = **circular**, ribosomes **70S**.'
      },
      {
        id: 's19', c: '245,158,11', emoji: '🍃', t: 'Step 19 · Plastids — types',
        body: [
          'Plastids **sab plant cells** aur **euglenoids** me milte hain. **Bade** hote hain — microscope me **aasani se** dikhte hain.',
          'Specific **pigments** hone se plants ko **specific colours** milte hain. Pigment ke hisab se **3 types:**',
          '**Chloroplasts:** **chlorophyll + carotenoids** — **light energy trap** karke **photosynthesis**. **Green**.',
          '**Chromoplasts:** **fat-soluble carotenoid pigments** (carotene, xanthophylls) → **yellow, orange, red** colour.',
          '**Leucoplasts:** **colourless**, alag shapes/sizes, **stored nutrients**: **Amyloplasts** = **starch** (e.g. potato), **Elaioplasts** = **oils + fats**, **Aleuroplasts** = **proteins**.',
          '[Extra] Plastids **double membrane**, own **DNA + 70S ribosomes**. Leucoplast → **light** me chloroplast ban sakta hai (potato green ho jaata hai).'
        ],
        key: ['Chloro: green', 'Chromo: carotenoids (Y/O/R)', 'Leuco: colourless', 'Amylo: starch', 'Elaio: oil/fat', 'Aleuro: protein'],
        trick: 'A-E-A = **A**myloplast **S**tarch, **E**laioplast **O**il, **A**leuroplast **P**rotein (A–S, E–O, A–P).',
        alert: 'Plastids **sirf plants + euglenoids** me. Chromoplast ke pigments **carotenoids**, chlorophyll nahi. Leucoplast **colourless** hai.'
      },
      {
        id: 's20', c: '34,197,94', emoji: '🌿', t: 'Step 20 · Chloroplast ka structure',
        body: [
          '**Mesophyll cells** me zyadatar chloroplasts. Shape: **lens-shaped, oval, spherical, discoid, ribbon-like**. **Length 5–10 µm**, **width 2–4 µm**.',
          '**Number:** **Chlamydomonas me 1/cell**, **mesophyll me 20–40/cell**.',
          '**Mitochondria ki tarah double membrane** — **inner chloroplast membrane relatively kam permeable**.',
          '**Stroma** = inner membrane se ghira space. Stroma me **flattened membranous sacs = thylakoids**.',
          'Thylakoids **stacks (piles of coins)** me = **grana (sing. granum)** / intergranal thylakoids. Grana ko jodne wali **flat membranous tubules = stroma lamellae**. Thylakoid membrane ke andar ka space = **lumen**.',
          '**Stroma:** **carbohydrates + proteins** synthesis ke **enzymes**, **small double-stranded circular DNA**, **70S ribosomes**.',
          '**Chlorophyll pigments thylakoids me.** NCERT summary: **grana = light reactions**, **stroma = dark (Calvin) reactions**.',
          '**Ribosomes of chloroplast (70S)** < cytoplasmic (80S).'
        ],
        fig: 'f8',
        key: ['Double membrane', 'Stroma: enzymes + DNA + 70S', 'Thylakoid → granum', 'Grana: light rxn', 'Stroma: dark rxn'],
        trick: 'Coin-pile = granum. Coin = thylakoid. Poora room = stroma.',
        alert: 'NEET 2024: chloroplast DNA = **circular, double-stranded**. Chlorophyll **thylakoids** me hota hai, stroma me nahi.'
      },
      {
        id: 's21', c: '56,189,248', emoji: '🔩', t: 'Step 21 · Ribosomes (eukaryotic + prokaryotic compare)',
        body: [
          '**Granular structures**; **electron microscope** me dense particles ke roop me pehli baar **George Palade (1953)** ne dekhe.',
          '**RNA + proteins** se bane; **koi membrane nahi**.',
          '**Eukaryotic = 80S** (subunits **60S + 40S**). **Prokaryotic = 70S** (subunits **50S + 30S**). Har ribosome me **do subunits** (large + small).',
          '**S = Svedberg unit** = **sedimentation coefficient**; ye **indirectly density aur size** ka measure hai.',
          '**Kahan milte hain:** cytoplasm me free, **rough ER** par, **nuclear envelope ke outer membrane** par, aur **mitochondria + chloroplast ke andar (70S)**.',
          '**Function:** **protein synthesis**. Kai ribosomes ek mRNA par = **polyribosome**.',
          '[Extra] Ribosomal RNA (rRNA) **nucleolus** me banta hai; subunits nucleus me assemble ho ke cytoplasm me jaate hain.'
        ],
        fig: 'f9',
        key: ['Palade 1953', '80S = 60S + 40S', '70S = 50S + 30S', 'Mito + chloroplast: 70S', 'S = sedimentation'],
        trick: 'Eukaryote bada = 80S; prokaryote chhota = 70S. Mito/chloroplast **prokaryote jaise** = 70S.',
        alert: 'NEET 2017 (Gujarat): **same type ke ribosomes (70S)** kinme? → **prokaryotes + mitochondria + chloroplasts**. Ribosomes me **DNA nahi** hota (NEET 2015).'
      },
      {
        id: 's22', c: '244,63,94', emoji: '🕸️', t: 'Step 22 · Cytoskeleton',
        body: [
          'Cytoplasm me **filamentous proteinaceous structures ka elaborate network** = **cytoskeleton**.',
          '**3 components:** **microtubules**, **microfilaments**, **intermediate filaments**.',
          '**Functions:** **mechanical support**, **motility**, **cell ka shape maintain** karna.',
          '[Extra] **Microtubules** = **tubulin** (hollow, ~13 protofilaments) — spindle fibres, centrioles, cilia/flagella, cell shape. **Microfilaments** = **actin** (solid, ~6 nm) — muscle contraction, cytokinesis, amoeboid movement. **Intermediate filaments** = mechanical strength (**keratin** etc.).',
          '[Extra] Animal cell me **cell wall nahi**, isliye shape ka bada role **cytoskeleton** ka.'
        ],
        key: ['3 elements', 'Support + motility + shape', 'Microtubule: tubulin', 'Microfilament: actin'],
        trick: 'MMI = Microtubule (tubulin, hollow), Microfilament (actin, solid), Intermediate (strength).',
        alert: 'NEET 2016-I: spindle fibres, centrioles, cilia = **microtubules** se bane. Microfilaments = **single type monomer, ~6 nm** (NEET 2014).'
      },
      {
        id: 's23', c: '139,92,246', emoji: '🌬️', t: 'Step 23 · Cilia aur Flagella (eukaryotic)',
        body: [
          'Dono **cell membrane ke hair-like outgrowths** hain.',
          '**Cilia:** chhote, **oars** ki tarah kaam — **cell ya aas-paas ke fluid** ko move karate hain. **Flagella:** **comparatively lambe**, **cell movement** ke liye.',
          'Prokaryotic flagella bhi hote hain par **structurally alag** (Step 8).',
          'Electron microscope: dono **plasma membrane se covered**. **Core = axoneme** — **microtubules** long axis ke parallel.',
          '**Axoneme = 9 + 2 array:** **9 doublets** (peripheral microtubules, radially arranged) + **2 central microtubules**.',
          'Central tubules **bridges** se jude, **central sheath** se ghire. Central sheath har peripheral doublet ke **ek tubule se radial spoke** se connected → kul **9 radial spokes**. Peripheral doublets **interdoublet linkers** se bhi connected.',
          'Cilium aur flagellum **basal bodies** se nikalte hain (**centriole-like**).',
          '[Extra] Movement **dynein arms** se (microtubule sliding), ATP use hota hai.'
        ],
        fig: 'f10',
        key: ['Axoneme 9+2', '9 doublets + 2 central', '9 radial spokes', 'Basal body = centriole-like'],
        trick: 'Cilia = Chhote **oars**. Flagella = Lambe **whip**. Dono 9+2.',
        alert: 'Cilia/flagella = **9+2**; centriole = **9+0** (triplets). **Axoneme** = cilia/flagella ka core (NEET 2013: complex of synapsed chromosomes = bivalent; "Axoneme" ek wrong option tha).'
      },
      {
        id: 's24', c: '245,158,11', emoji: '⭐', t: 'Step 24 · Centrosome aur Centrioles',
        body: [
          '**Centrosome** = organelle jisme usually **do cylindrical centrioles**, jo **amorphous pericentriolar material** se ghire hote hain.',
          'Dono centrioles ek-dusre ke **perpendicular**; har centriole ka organisation **cartwheel jaisa**.',
          'Har centriole = **9 evenly spaced peripheral fibrils of tubulin**; **har fibril = triplet**; adjacent triplets **linked**. (**9+0** — beech me microtubule nahi.)',
          'Centriole ka central proximal part **hub** (proteinaceous) — **radial spokes** (protein) se peripheral triplets ke tubules se connected.',
          '**Functions:** centrioles **basal body of cilia/flagella** banate hain aur **spindle fibres** (spindle apparatus) **animal cells me cell division** ke time.',
          'Centrosome **non-membrane-bound**, **animal cells** me; centrioles **almost sab plant cells me absent**.',
          '[Extra] **S phase me duplicate** hote hain (Ch 10 se link).'
        ],
        key: ['Centrosome: 2 centrioles', 'Perpendicular', '9 triplets, 9+0', 'Hub + radial spokes', 'Basal body + spindle'],
        trick: 'Centriole = **9 × 3 = 27** microtubules (9 triplets). Cilia = 9 doublets + 2 = **20**.',
        alert: 'Centriole **9+0**; cilia **9+2**. Centrioles = **triplets**, cilia axoneme = **doublets**.'
      },
      {
        id: 's25', c: '34,197,94', emoji: '🧠', t: 'Step 25 · Nucleus',
        body: [
          '**Robert Brown (1831)** ne nucleus pehli baar describe kiya. **Basic dyes** se stain hone wale material ko **Flemming** ne **chromatin** naam diya.',
          '**Interphase nucleus** (jab cell divide nahi kar raha): **chromatin** (extended nucleoprotein fibres) + **nuclear matrix** + **nucleoli** (1 ya zyada spherical bodies).',
          '**Nuclear envelope:** **2 parallel membranes**, beech me **perinuclear space (10–50 nm)** — nucleus aur cytoplasm ke beech **barrier**.',
          '**Outer membrane** usually **ER se continuous** aur us par **ribosomes**.',
          '**Nuclear pores:** envelope ke kuch jagah par **minute pores**, jo **dono membranes ke fusion** se bante hain. **RNA aur protein** dono directions me nucleus ↔ cytoplasm in pores se jaate hain.',
          'Normally **ek nucleus/cell**; par number badalta hai. Kuch mature cells **nucleus-less**: **mammalian erythrocytes**, **vascular plants ke sieve tube cells**.',
          '**Nucleoplasm (nuclear matrix):** nucleolus + chromatin. **Nucleolus** = spherical, **membrane-bound nahi**, content nucleoplasm se continuous; **active rRNA synthesis ki site**. **Zyada protein synthesis wale cells me bade aur zyada nucleoli.**',
          '[Extra] Multinucleate examples: **muscle cell**, **Paramecium** (2 nuclei: macro + micro), **syncytium**.'
        ],
        fig: 'f11',
        key: ['Brown 1831', 'Flemming: chromatin', 'Perinuclear space 10–50 nm', 'Pores: RNA + protein', 'Nucleolus: rRNA, no membrane'],
        trick: 'Nucleolus = **rRNA ki factory**; membrane nahi, isliye "nucleoplasm se continuous".',
        alert: 'NEET 2020 Covid: **rRNA biosynthesis = nucleolus**. NEET 2015: nuclear envelope = **RER ka derivative**. Mammalian RBC aur sieve tube = **enucleate** (camelids ke RBC bhi enucleate hote hain, oval shape wale).'
      },
      {
        id: 's26', c: '56,189,248', emoji: '🧬', t: 'Step 26 · Chromatin aur Chromosomes (4 types)',
        body: [
          '**Chromatin** = **DNA + histones (basic proteins) + non-histone proteins + RNA**. Interphase me loose, indistinct network.',
          'Cell division ke dauran **chromosomes** (structured) dikhte hain — **sirf dividing cells me visible**.',
          '**1 human cell me ≈ 2 metre lamba DNA thread**, **46 chromosomes (23 pairs)** me distributed.',
          '**Har chromosome:** **primary constriction = centromere**; uske dono taraf **disc-shaped kinetochores**. **Centromere 2 chromatids ko hold** karta hai.',
          '**Centromere ki position ke hisab se 4 types:**',
          '**Metacentric:** centromere **beech me** → **2 equal arms**. **Sub-metacentric:** beech se **thoda door** → **ek chhota, ek lamba arm**.',
          '**Acrocentric:** centromere **end ke paas** → **ek extremely short, ek very long arm**. **Telocentric:** centromere **terminal**.',
          'Kuch chromosomes me **non-staining secondary constriction** constant jagah par → chhota fragment = **satellite**.',
          '[Extra] Short arm = **p arm**, long arm = **q arm**. Kinetochore = **spindle fibres ki attachment site**. **Telocentric** chromosomes **humans me nahi** hote.'
        ],
        fig: 'f12', fig2: 'f13',
        key: ['Chromatin: DNA + histone + non-histone + RNA', 'Centromere = primary constriction', 'Kinetochore: disc-shaped', 'Meta / Sub-meta / Acro / Telo', 'Satellite = secondary constriction'],
        trick: 'Centromere beech se end tak: **Meta (middle) → Sub-meta → Acro (end ke paas) → Telo (end par)**. Meta = Madhya.',
        alert: 'NEET 2021: **centromere beech me, 2 equal arms = Metacentric**. NEET 2019: **p-arm aur q-arm**. Kinetochore = **centromere ke side par**, centromere khud nahi.'
      },
      {
        id: 's27', c: '244,63,94', emoji: '🔬', t: 'Step 27 · Microbodies',
        body: [
          'Bahut saare **membrane-bound minute vesicles**, jinme **alag-alag enzymes** hote hain. **Plant aur animal dono cells** me.',
          'NCERT sirf itna kehta hai (8.5.11). **Zyada detail Extra hai:**',
          '[Extra] **Peroxisomes:** **H₂O₂** ko **catalase** se tod-te hain (detox); **plants me photorespiration**, animals me **fatty acid oxidation**.',
          '[Extra] **Glyoxysomes:** plants ke **germinating (fatty) seeds** me — **lipids → sugars** (glyoxylate cycle).',
          '[Extra] **Christian de Duve** ne microbodies (aur lysosomes) discover kiye.',
          'Peroxisomes **endomembrane system ka part nahi** (Step 14).'
        ],
        key: ['Membrane-bound vesicles', 'Enzymes inside', 'Plant + animal', 'Peroxisome: H₂O₂, catalase', 'Glyoxysome: fat → sugar'],
        trick: 'Peroxisome = **Peroxide** todta hai. Glyoxysome = **Glyoxylate** cycle (germinating seed).',
        alert: 'Microbodies **endomembrane system me nahi** hain. NEET me "organelle within organelle" ka answer **ribosome** hai, microbody nahi.'
      },
      {
        id: 's28', c: '139,92,246', emoji: '🗂️', t: 'Step 28 · Master summary — organelles ko membrane aur DNA ke hisab se baantna',
        body: [
          '**Double membrane:** **nucleus** (nuclear envelope), **mitochondria**, **plastids/chloroplast**.',
          '**Single membrane:** **ER, Golgi, lysosomes, vacuoles (tonoplast), microbodies**.',
          '**Non-membrane-bound:** **ribosomes**, **centrosome/centrioles**, **cytoskeleton**, **nucleolus**.',
          '**DNA wale organelles:** **nucleus**, **mitochondria**, **chloroplast** (mito + chloroplast me **circular DNA + 70S ribosomes**).',
          '**Endomembrane system:** ER, Golgi, lysosome, vacuole (+ nuclear envelope, ER se continuous hone ki wajah se).',
          '**Semi-autonomous organelles:** **mitochondria + chloroplast** — apna DNA, ribosome, aur fission se divide.',
          '**Sirf plants (animals me nahi):** cell wall, plastids, large central vacuole. **Sirf animals (almost):** centrioles, lysosomes (plants me kam).'
        ],
        key: ['Double: nucleus, mito, plastid', 'Single: ER, Golgi, lysosome, vacuole', 'None: ribosome, centrosome, cytoskeleton', 'DNA: nucleus, mito, chloroplast'],
        trick: 'Double wale = **N-M-P** (Nucleus, Mitochondria, Plastid). Bina membrane = **R-C-C** (Ribosome, Centrosome, Cytoskeleton).',
        alert: 'NEET 2023: Endomembrane ka part **nahi** = mitochondria, chloroplast, peroxisome. Nuclear envelope ER se continuous, par NCERT list me ER/Golgi/lysosome/vacuole hi.'
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/fig8-1.jpg', t: 'Fig 8.1 · Cells ke alag-alag shapes', cap: 'RBC (round, biconcave), WBC (amoeboid), columnar epithelial (long, narrow), nerve cell (branched, long), tracheid (elongated), mesophyll (round/oval). Shape = function.', c: '244,63,94' },
      { id: 'f2', src: 'ncert/fig8-2.jpg', t: 'Fig 8.2 · Eukaryotic cell vs doosre organisms (size)', cap: 'Typical bacteria 1–2 µm; PPLO ≈ 0.1 µm; viruses 0.02–0.2 µm; typical eukaryotic cell 10–20 µm.', c: '56,189,248' },
      { id: 'f3', src: 'ncert/fig8-3.jpg', t: 'Fig 8.3 · (a) Plant cell (b) Animal cell', cap: 'Plant: cell wall, middle lamella, plasmodesmata, chloroplast, large vacuole. Animal: centriole, microvilli. Dono me: nucleus, nucleolus, ER, Golgi, mitochondria, lysosome, peroxisome, ribosomes.', c: '34,197,94' },
      { id: 'f4', src: 'ncert/fig8-4.jpg', t: 'Fig 8.4 · Fluid mosaic model of plasma membrane', cap: 'Phospholipid bilayer, cholesterol, integral protein (buried), peripheral protein (surface), sugar chains (outer side).', c: '245,158,11' },
      { id: 'f5', src: 'ncert/fig8-5.jpg', t: 'Fig 8.5 · Endoplasmic reticulum', cap: 'Nucleus + nuclear pore; Rough ER (ribosomes on surface) continuous with nuclear envelope; Smooth ER (no ribosomes).', c: '244,63,94' },
      { id: 'f6', src: 'ncert/fig8-6.jpg', t: 'Fig 8.6 · Golgi apparatus', cap: 'Stack of flat cisternae; convex cis (forming) face aur concave trans (maturing) face; vesicles bud off.', c: '139,92,246' },
      { id: 'f7', src: 'ncert/fig8-7.jpg', t: 'Fig 8.7 · Mitochondrion (longitudinal section)', cap: 'Outer membrane, inner membrane (cristae), inter-membrane space, matrix.', c: '34,197,94' },
      { id: 'f8', src: 'ncert/fig8-8.jpg', t: 'Fig 8.8 · Chloroplast (sectional view)', cap: 'Outer + inner membrane, stroma, granum (stack of thylakoids), stroma lamella.', c: '34,197,94' },
      { id: 'f9', src: 'ncert/fig8-9.jpg', t: 'Fig 8.9 · Ribosome', cap: 'Large subunit + small subunit (80S = 60S + 40S; 70S = 50S + 30S).', c: '56,189,248' },
      { id: 'f10', src: 'ncert/fig8-10.jpg', t: 'Fig 8.10 · Cilia/flagella ka cross-section (9+2)', cap: 'Plasma membrane, 9 peripheral doublets, 2 central microtubules, central sheath, radial spokes, interdoublet bridge.', c: '139,92,246' },
      { id: 'f11', src: 'ncert/fig8-11.jpg', t: 'Fig 8.11 · Structure of nucleus', cap: 'Nucleoplasm, nucleolus, nuclear pore, nuclear membrane (envelope).', c: '34,197,94' },
      { id: 'f12', src: 'ncert/fig8-12.jpg', t: 'Fig 8.12 · Chromosome with kinetochore', cap: 'Centromere par disc-shaped kinetochores; do chromatids.', c: '56,189,248' },
      { id: 'f13', src: 'ncert/fig8-13.jpg', t: 'Fig 8.13 · Chromosome types (centromere position)', cap: 'Left to right: Metacentric (equal arms; satellite + secondary constriction dikhaya gaya), Sub-metacentric, Acrocentric, Telocentric. Short arm / long arm labelled.', c: '244,63,94' }
    ],

    flows: [
      { id: 'w1', t: 'Cell theory kaise bani', c: '56,189,248', nodes: [
        ['Hooke (1665) — cork me "cells"', 'Dead cells ka observation [Extra]'],
        ['Leeuwenhoek — live cell', 'Microscope se pehli baar'],
        ['Schleiden (1838) — plants cells se bane', 'Botanist'],
        ['Schwann (1839) — animals cells se bane; wall = plants ka character', 'Zoologist: cell theory (Schleiden + Schwann)'],
        ['Problem: naye cells kaise bante hain?', 'Theory explain nahi karti thi'],
        ['Virchow (1855) — Omnis cellula-e cellula', 'Cells = pre-existing cells se. Theory ko final shape']
      ] },
      { id: 'w2', t: 'Protein ka secretion pathway', c: '244,63,94', nodes: [
        ['Nucleus: mRNA', ''],
        ['Ribosome on RER: protein synthesis', 'Ribosomes RER par'],
        ['RER lumen me folding / modification', ''],
        ['Transport vesicles → cis face of Golgi', 'Forming (convex) face'],
        ['Golgi cisternae me modification (glycosylation, packaging)', ''],
        ['trans face (maturing, concave) → secretory vesicles', ''],
        ['Plasma membrane se secretion (exocytosis)', 'Ya lysosome / intracellular target']
      ] },
      { id: 'w3', t: 'Lysosome ka formation aur kaam', c: '139,92,246', nodes: [
        ['Hydrolytic enzymes RER par bante hain', ''],
        ['Golgi cisternae me modify + pack', 'Packaging in Golgi'],
        ['Lysosome vesicle trans face se nikalta hai', ''],
        ['Acidic pH par enzymes active', 'Carbs, proteins, lipids, nucleic acids digest'],
        ['Lysosome phat jaaye', 'Enzymes cell ko digest karte hain (autolysis) [Extra]']
      ] },
      { id: 'w4', t: 'Membrane transport — kya kaise paar hota hai?', c: '245,158,11', nodes: [
        ['Neutral solute, concentration high → low', 'Simple diffusion (passive, no ATP)'],
        ['Water, high → low', 'Osmosis (passive)'],
        ['Polar molecule', 'Lipid bilayer paar nahi kar sakta → carrier protein (facilitated diffusion, passive)'],
        ['Low → high (gradient ke against)', 'Active transport: ATP chahiye, e.g. Na⁺/K⁺ pump']
      ] },
      { id: 'w5', t: 'Ribosome ki journey (nucleolus se protein tak)', c: '56,189,248', nodes: [
        ['Nucleolus: rRNA synthesis (+ proteins aate hain)', ''],
        ['Ribosomal subunits (60S + 40S) nucleus me assemble', 'Nuclear pore se cytoplasm me [Extra]'],
        ['Cytoplasm: free / RER par attach', ''],
        ['mRNA par 80S ribosome → polysome', 'Protein synthesis']
      ] },
      { id: 'w6', t: 'Chromosome ko classify kaise karein?', c: '34,197,94', nodes: [
        ['Centromere ki position dekho', ''],
        ['Beech me, 2 equal arms', 'Metacentric'],
        ['Beech se thoda door, ek chhota + ek lamba arm', 'Sub-metacentric'],
        ['End ke bahut paas, ek extremely short + ek very long arm', 'Acrocentric'],
        ['Terminal (end par)', 'Telocentric']
      ] }
    ],

  };

  CH.tables = [
    { id: 't1', t: 'Cell theory aur discoveries — kisne kya', c: '56,189,248',
      head: ['Scientist', 'Year', 'Contribution'],
      rows: [
        ['Robert Hooke [Extra]', '1665', 'Cork me dead cells dekhe, "cell" naam diya'],
        ['Antonie von Leeuwenhoek', '—', 'Pehli baar **live cell** dekhi aur describe ki'],
        ['Robert Brown', '1831', '**Nucleus** discover kiya'],
        ['Matthias Schleiden', '1838', 'Saare **plants** cells se bane'],
        ['Theodor Schwann', '1839', '**Plasma membrane**; cell wall = plant ka unique character; animals bhi cells se bane'],
        ['Rudolf Virchow', '1855', '**Omnis cellula-e cellula**; cell theory ko final shape'],
        ['Flemming', '—', 'Nucleus ke stained material ko **chromatin** naam'],
        ['Camillo Golgi', '1898', '**Golgi apparatus** (stained reticular structures)'],
        ['George Palade', '1953', '**Ribosomes** (electron microscope se)'],
        ['Singer & Nicolson', '1972', '**Fluid mosaic model**'],
        ['Christian de Duve [Extra]', '—', '**Lysosomes + microbodies**']
      ],
      note: 'Year wale numbers NEET me direct pooche jaate hain (1838, 1839, 1855, 1972, 1898).' },
    { id: 't2', t: 'Cells ke sizes (NCERT)', c: '244,63,94',
      head: ['Cell / organism', 'Size'],
      rows: [
        ['Mycoplasma (smallest cell)', '≈ 0.3 µm'],
        ['PPLO', '≈ 0.1 µm (Fig 8.2)'],
        ['Viruses', '0.02–0.2 µm'],
        ['Typical bacteria', '1–2 µm (Fig 8.2); NCERT text: 3–5 µm'],
        ['Human RBC', '≈ 7.0 µm diameter'],
        ['Typical eukaryotic cell', '10–20 µm'],
        ['Ostrich egg', 'Largest isolated single cell'],
        ['Nerve cell', 'Longest cells me se ek']
      ] },
    { id: 't3', t: 'Prokaryotic vs Eukaryotic cell', c: '139,92,246',
      head: ['Feature', 'Prokaryotic', 'Eukaryotic'],
      rows: [
        ['Examples', 'Bacteria, cyanobacteria, mycoplasma, PPLO', 'Protists, fungi, plants, animals'],
        ['Size', 'Generally chhote', 'Bade (10–20 µm)'],
        ['Nucleus', 'Well-defined nahi; **nucleoid**, naked DNA', '**Membrane-bound**, nuclear envelope'],
        ['Genetic material', 'Circular DNA (+ **plasmids**)', 'DNA in **chromosomes** (linear, histones)'],
        ['Membrane-bound organelles', '**Nahi** (sirf ribosomes, inclusions, mesosome)', '**Hain** (ER, Golgi, mitochondria, ...)'],
        ['Ribosomes', '**70S** (50S + 30S)', '**80S** (60S + 40S) [mito/chloroplast: 70S]'],
        ['Cell wall', 'Present (mycoplasma me nahi)', 'Plants + fungi me; animals me nahi'],
        ['Flagella', 'Filament + hook + basal body', '9 + 2 axoneme'],
        ['Multiplication', 'Faster', 'Slower'],
        ['Cell division [Extra]', 'Binary fission', 'Mitosis / meiosis']
      ] },
    { id: 't4', t: 'Plant cell vs Animal cell', c: '34,197,94',
      head: ['Feature', 'Plant cell', 'Animal cell'],
      rows: [
        ['Cell wall', 'Present', 'Absent'],
        ['Plastids', 'Present', 'Absent'],
        ['Vacuole', 'Large central vacuole', 'Small / absent'],
        ['Centrioles', 'Almost absent', 'Present'],
        ['Plasmodesmata', 'Present', 'Absent'],
        ['Cytokinesis [Extra]', 'Cell plate', 'Cleavage furrow'],
        ['Lysosomes [Extra]', 'Few / rare', 'Present'],
        ['Shape [Extra]', 'Fixed (polygonal)', 'Irregular / round']
      ] },
    { id: 't5', t: 'Bacterial cell envelope — 3 layers', c: '245,158,11',
      head: ['Layer (bahar → andar)', 'Details', 'Function'],
      rows: [
        ['Glycocalyx', 'Loose = **slime layer**; thick, tough = **capsule**', 'Protection, stickiness [Extra]'],
        ['Cell wall', 'Peptidoglycan [Extra]', 'Shape + support; burst/collapse se bachao'],
        ['Plasma membrane', 'Selectively permeable, eukaryote jaisi', 'Bahar se interaction; mesosome yahin se']
      ],
      note: 'Teeno layers milkar **ek protective unit**. Mycoplasma = cell wall nahi.' },
    { id: 't6', t: 'Gram +ve vs Gram −ve [Extra]', c: '236,72,153',
      head: ['Feature', 'Gram +ve', 'Gram −ve'],
      rows: [
        ['Stain', 'Gram stain **leta hai** (purple)', 'Stain **nahi** leta (pink)'],
        ['Cell wall', 'Thick, single-layered peptidoglycan', 'Thin peptidoglycan + outer membrane'],
        ['Envelope', 'Differences ke aadhar par grouping (NCERT)', '—']
      ],
      note: 'NCERT: sirf itna ki Gram stain lene wale = positive, na lene wale = negative. Baaki [Extra].' },
    { id: 't7', t: 'Bacterial surface structures', c: '56,189,248',
      head: ['Structure', 'Nature', 'Role'],
      rows: [
        ['Flagellum', 'Filament + hook + basal body', '**Motility**'],
        ['Pili', 'Elongated tubular, special protein', 'Motility me **nahi**; (conjugation [Extra])'],
        ['Fimbriae', 'Small bristle-like fibres', 'Attachment: **rocks, host tissues**'],
        ['Mesosome', 'Plasma membrane infolding (vesicles, tubules, lamellae)', 'Wall formation, DNA replication, respiration, secretion, ↑ surface area'],
        ['Chromatophore', 'Membranous extensions (cyanobacteria)', 'Pigments / photosynthesis'],
        ['Inclusion bodies', 'No membrane; free in cytoplasm', 'Reserve material: phosphate, cyanophycean, glycogen granules'],
        ['Gas vacuoles', 'BGA + purple/green photosynthetic bacteria', 'Buoyancy [Extra]']
      ] },
    { id: 't8', t: 'Plasma membrane — lipids vs proteins', c: '245,158,11',
      head: ['Component', 'Detail'],
      rows: [
        ['Phospholipids', 'Bilayer; **polar heads bahar**, **hydrophobic tails andar**'],
        ['Cholesterol', 'Membrane me present (fluidity [Extra])'],
        ['Peripheral proteins', 'Membrane ki **surface** par'],
        ['Integral proteins', '**Partially / totally buried**'],
        ['Carbohydrates', 'Bahar ki side (glycolipid, glycoprotein)'],
        ['RBC membrane', '≈ **52% protein**, **40% lipid**']
      ] },
    { id: 't9', t: 'Passive vs Active transport', c: '34,197,94',
      head: ['Feature', 'Passive', 'Active'],
      rows: [
        ['Energy', '**Nahi** chahiye', '**ATP** chahiye'],
        ['Direction', 'High → low', '**Low → high** (gradient ke against)'],
        ['Examples', 'Simple diffusion, osmosis, facilitated diffusion', '**Na⁺/K⁺ pump**'],
        ['Carrier protein', 'Polar molecules ke liye (facilitated)', 'Required'],
        ['Neutral solutes', 'Simple diffusion', '—']
      ] },
    { id: 't10', t: 'Cell wall — layers aur composition', c: '244,63,94',
      head: ['Part', 'Where / what', 'Composition'],
      rows: [
        ['Middle lamella', 'Padosi cells ko glue karti hai', '**Calcium pectate**'],
        ['Primary wall', 'Young cell; growth capable', 'Cellulose, hemicellulose, pectin, proteins'],
        ['Secondary wall', 'Mature cell; **andar** (membrane ki taraf)', 'Extra thickening (lignin [Extra])'],
        ['Algae wall', '—', 'Cellulose, galactans, mannans, **CaCO₃**'],
        ['Plant wall', '—', 'Cellulose, hemicellulose, pectins, proteins'],
        ['Fungal wall [Extra]', '—', 'Chitin'],
        ['Plasmodesmata', 'Wall + middle lamella ko pierce karte hain', 'Neighbouring cytoplasm ko connect']
      ] },
    { id: 't11', t: 'Endomembrane system — kaun in, kaun out', c: '139,92,246',
      head: ['Organelle', 'In endomembrane?', 'Reason'],
      rows: [
        ['ER', '✅ Haan', 'Functions coordinated'],
        ['Golgi complex', '✅ Haan', '—'],
        ['Lysosomes', '✅ Haan', 'Golgi se bante hain'],
        ['Vacuoles', '✅ Haan', '—'],
        ['Mitochondria', '❌ Nahi', 'Functions coordinated nahi'],
        ['Chloroplast', '❌ Nahi', '—'],
        ['Peroxisomes', '❌ Nahi', '—']
      ] },
    { id: 't12', t: 'RER vs SER', c: '56,189,248',
      head: ['Feature', 'RER', 'SER'],
      rows: [
        ['Ribosomes', 'Attached', 'Nahi'],
        ['Appearance', 'Rough', 'Smooth'],
        ['Function', '**Protein** synthesis + secretion', '**Lipid** synthesis; steroidal hormones (animals)'],
        ['Abundant in', 'Protein-secreting cells', 'Lipid/steroid-making cells [Extra]'],
        ['Connection', '**Nuclear outer membrane** se continuous', '—']
      ] },
    { id: 't13', t: 'Golgi apparatus — cis vs trans', c: '245,158,11',
      head: ['Face', 'Shape', 'Role'],
      rows: [
        ['cis (forming)', 'Convex', 'ER ke vesicles yahan fuse hote hain'],
        ['trans (maturing)', 'Concave', 'Modified proteins/lipids yahan se release'],
        ['Cisternae', 'Flat disc-shaped sacs, 0.5–1.0 µm', 'Packaging, glycoprotein, glycolipid formation']
      ] },
    { id: 't14', t: 'Mitochondria vs Chloroplast', c: '34,197,94',
      head: ['Feature', 'Mitochondria', 'Chloroplast'],
      rows: [
        ['Membranes', 'Double', 'Double (inner less permeable)'],
        ['Inner compartment', '**Matrix**', '**Stroma**'],
        ['Folds / stacks', '**Cristae**', '**Thylakoids → grana**; stroma lamellae'],
        ['DNA', 'Single circular', 'Small double-stranded circular'],
        ['Ribosomes', '70S', '70S'],
        ['Function', 'Aerobic respiration, **ATP**', 'Photosynthesis (light + dark reaction)'],
        ['Division', 'Fission', 'Fission [Extra]'],
        ['Size', '0.2–1.0 µm × 1.0–4.1 µm', '5–10 µm × 2–4 µm'],
        ['Number', 'Variable (activity ke hisab se)', '1 (Chlamydomonas) – 20–40 (mesophyll)']
      ] },
    { id: 't15', t: 'Plastids ke types', c: '244,63,94',
      head: ['Plastid', 'Pigment / content', 'Colour / role'],
      rows: [
        ['Chloroplast', 'Chlorophyll + carotenoids', 'Green; photosynthesis'],
        ['Chromoplast', 'Carotene, xanthophylls (fat-soluble carotenoids)', 'Yellow, orange, red'],
        ['Amyloplast', 'Starch (carbohydrate)', 'Colourless; e.g. potato'],
        ['Elaioplast', 'Oils + fats', 'Colourless'],
        ['Aleuroplast', 'Proteins', 'Colourless']
      ],
      note: 'Amylo/Elaio/Aleuro = **leucoplasts** (colourless).' },
    { id: 't16', t: 'Ribosomes: prokaryotic vs eukaryotic', c: '139,92,246',
      head: ['Feature', 'Prokaryotic', 'Eukaryotic'],
      rows: [
        ['Size', '**70S**', '**80S**'],
        ['Subunits', '50S + 30S', '60S + 40S'],
        ['Location', 'Associated with plasma membrane', 'Cytoplasm, RER, nuclear envelope; (70S in mito + chloroplast)'],
        ['Composition', 'RNA + proteins; no membrane', 'RNA + proteins; no membrane'],
        ['Function', 'Protein synthesis', 'Protein synthesis']
      ] },
    { id: 't17', t: 'Cytoskeleton elements [Extra details]', c: '56,189,248',
      head: ['Element', 'Protein', 'Function'],
      rows: [
        ['Microtubules', 'Tubulin (hollow)', 'Spindle, centrioles, cilia, flagella, shape'],
        ['Microfilaments', 'Actin (solid, ~6 nm)', 'Contraction, cytokinesis, movement'],
        ['Intermediate filaments', 'Keratin etc.', 'Mechanical strength']
      ],
      note: 'NCERT sirf 3 naam + functions (support, motility, shape) deta hai. Proteins [Extra].' },
    { id: 't18', t: 'Cilia vs Flagella vs Bacterial flagella', c: '245,158,11',
      head: ['Feature', 'Cilia', 'Flagella (eukaryotic)', 'Bacterial flagella'],
      rows: [
        ['Length', 'Short (like oars)', 'Longer', 'Thin filamentous'],
        ['Core structure', '9+2 axoneme', '9+2 axoneme', 'Filament + hook + basal body'],
        ['Origin', 'Basal body', 'Basal body', 'Cell wall / basal body'],
        ['Function', 'Move cell / fluid', 'Cell movement', 'Cell movement']
      ] },
    { id: 't19', t: 'Centriole vs Axoneme (9+0 vs 9+2)', c: '236,72,153',
      head: ['Feature', 'Centriole', 'Cilia/flagella axoneme'],
      rows: [
        ['Arrangement', '9 + 0', '9 + 2'],
        ['Peripheral units', 'Triplets', 'Doublets'],
        ['Centre', 'Hub (protein) + radial spokes', 'Central sheath + 2 microtubules'],
        ['Role', 'Basal body, spindle formation', 'Movement']
      ] },
    { id: 't20', t: 'Nucleus ke parts', c: '34,197,94',
      head: ['Part', 'Details'],
      rows: [
        ['Nuclear envelope', '2 parallel membranes; **perinuclear space 10–50 nm**; outer membrane ER se continuous + ribosomes'],
        ['Nuclear pores', 'Dono membranes ke fusion se; **RNA + protein** ka two-way passage'],
        ['Nucleoplasm (matrix)', 'Nucleolus + chromatin ko hold karta hai'],
        ['Nucleolus', 'Spherical, **membrane nahi**; **rRNA synthesis**'],
        ['Chromatin', 'DNA + histones + non-histones + RNA']
      ] },
    { id: 't21', t: 'Chromosome types', c: '244,63,94',
      head: ['Type', 'Centromere position', 'Arms'],
      rows: [
        ['Metacentric', 'Middle', '2 equal arms'],
        ['Sub-metacentric', 'Middle se thoda door', 'Ek chhota (p), ek lamba (q)'],
        ['Acrocentric', 'End ke paas', 'Ek extremely short, ek very long'],
        ['Telocentric', 'Terminal', 'Ek hi arm']
      ],
      note: 'Satellite = secondary constriction ke baad chhota fragment. Sub-metacentric ko **L-shaped** bhi kehte hain [Extra].' },
    { id: 't22', t: 'Microbodies [Extra]', c: '139,92,246',
      head: ['Microbody', 'Where', 'Role'],
      rows: [
        ['Peroxisome', 'Plant + animal', 'H₂O₂ → catalase; photorespiration (plant), fatty-acid oxidation (animal)'],
        ['Glyoxysome', 'Germinating (fatty) seeds', 'Fat → sugar (glyoxylate cycle)']
      ] },
    { id: 't23', t: 'Organelles ko membrane ke hisab se baantna', c: '56,189,248',
      head: ['Group', 'Organelles'],
      rows: [
        ['Double membrane', 'Nucleus, mitochondria, plastids'],
        ['Single membrane', 'ER, Golgi, lysosomes, vacuoles, microbodies'],
        ['No membrane', 'Ribosomes, centrosome/centrioles, cytoskeleton, nucleolus'],
        ['Own DNA + 70S ribosomes', 'Mitochondria, chloroplast (semi-autonomous)']
      ] },
    { id: 't24', t: 'Organelle → function (one-line)', c: '245,158,11',
      head: ['Organelle', 'Function'],
      rows: [
        ['Nucleus', 'Genetic control; DNA storage'],
        ['Mitochondria', 'ATP / aerobic respiration'],
        ['Chloroplast', 'Photosynthesis'],
        ['RER', 'Protein synthesis + secretion'],
        ['SER', 'Lipid, steroid synthesis'],
        ['Golgi', 'Packaging, glycoprotein/glycolipid'],
        ['Lysosome', 'Digestion (hydrolases, acidic pH)'],
        ['Vacuole', 'Storage, osmoregulation (contractile)'],
        ['Ribosome', 'Protein synthesis'],
        ['Centrosome', 'Spindle, basal body'],
        ['Cytoskeleton', 'Support, shape, motility'],
        ['Cell wall', 'Shape + protection'],
        ['Plasma membrane', 'Selective transport'],
        ['Nucleolus', 'rRNA synthesis']
      ] }
  ];

  CH.traps = [
    { t: 'Cell kisne discover kiya, nucleus kisne', trap: 'Robert Brown ne cell discover kiya', right: 'Brown ne **nucleus** (1831) discover kiya. **Cell** Hooke ne; **live cell** Leeuwenhoek ne. (NCERT Ex. 1)', c: '244,63,94' },
    { t: 'Cell theory ke 2 points', trap: 'Cells de novo / abiotic materials se bante hain', right: 'Cells **sirf pre-existing cells** se bante hain (Virchow 1855). Schleiden–Schwann ki theory me ye point nahi tha.', c: '245,158,11' },
    { t: 'Schleiden vs Schwann', trap: 'Schleiden animals par, Schwann plants par', right: '**Schleiden = botanist = plants (1838)**; **Schwann = zoologist = animals (1839)**.', c: '56,189,248' },
    { t: 'Ribosomes prokaryotes me bhi', trap: 'Prokaryotes me koi organelle nahi, ribosome bhi nahi', right: 'Prokaryotes me **membrane-bound organelles nahi**, par **ribosomes (70S)** hote hain.', c: '34,197,94' },
    { t: 'Prokaryote me ER', trap: 'Prokaryotes me sirf RER hota hai', right: 'Prokaryotes me **ER hi nahi** hota (NEET 2022).', c: '139,92,246' },
    { t: 'Mesosome vs mitochondria', trap: 'Mesosome = mitochondria ka prokaryotic form (organelle)', right: 'Mesosome = **plasma membrane ke infoldings**, organelle nahi. Functions: wall formation, DNA replication, respiration, secretion.', c: '236,72,153' },
    { t: 'Mycoplasma', trap: 'Sab prokaryotes me cell wall hoti hai', right: '**Mycoplasma me cell wall nahi** hoti; ye **smallest cell (0.3 µm)** hai.', c: '244,63,94' },
    { t: 'Glycocalyx / capsule / slime layer', trap: 'Capsule aur slime layer alag cheezein hain', right: 'Dono **glycocalyx** ke forms: loose = slime layer, **thick/tough = capsule**. Stickiness glycocalyx se (NEET 2017).', c: '245,158,11' },
    { t: 'Pili / fimbriae', trap: 'Pili aur fimbriae motility dete hain', right: '**Motility sirf flagella** se. Pili/fimbriae = **attachment** (NEET 2016-II, 2014).', c: '56,189,248' },
    { t: 'Inclusion bodies', trap: 'Inclusion bodies membrane-bound hote hain / polysome inclusion body hai', right: 'Inclusion bodies **bina membrane**, cytoplasm me free; polysome **inclusion body nahi** (NEET 2015). Examples: phosphate, cyanophycean, glycogen granules.', c: '34,197,94' },
    { t: 'Gas vacuoles kahan', trap: 'Sab bacteria me gas vacuoles', right: 'Sirf **blue-green + purple + green photosynthetic bacteria** me (NEET 2020 Covid).', c: '139,92,246' },
    { t: 'Plant vs animal cell', trap: 'Animal cells me bhi large central vacuole', right: 'Large central vacuole + cell wall + plastids = **plant cell**. Animal cell me **centrioles** (plants me almost absent). NEET 2016-II.', c: '236,72,153' },
    { t: 'Integral vs peripheral', trap: 'Integral proteins membrane ki surface par', right: '**Peripheral = surface**; **Integral = partially/totally buried**.', c: '244,63,94' },
    { t: 'Phospholipid orientation', trap: 'Polar heads andar, tails bahar', right: '**Polar heads bahar**, **hydrophobic tails andar** (NEET 2012: "polar heads towards inner part" = GALAT).', c: '245,158,11' },
    { t: 'Fluid mosaic ka credit', trap: 'Danielli–Davson ne fluid mosaic banaya', right: 'Fluid mosaic = **Singer & Nicolson (1972)**. Danielli–Davson (1935) = sandwich model [Extra].', c: '56,189,248' },
    { t: 'Active transport', trap: 'Facilitated diffusion me bhi ATP lagta hai', right: '**Active = ATP + gradient ke against** (Na⁺/K⁺ pump). Facilitated diffusion **passive** hai (carrier protein, no ATP).', c: '34,197,94' },
    { t: 'Secondary wall kahan', trap: 'Secondary wall primary wall ke bahar', right: 'Secondary wall **andar** (membrane ki taraf) banti hai; **middle lamella = calcium pectate**.', c: '139,92,246' },
    { t: 'Endomembrane system', trap: 'Mitochondria, chloroplast, peroxisome bhi endomembrane', right: '**Endomembrane = ER + Golgi + lysosome + vacuole.** Mito, chloroplast, peroxisome **nahi** (NEET 2021, 2023).', c: '236,72,153' },
    { t: 'Lysosome ka origin', trap: 'Lysosomes ER me package hote hain', right: 'Lysosomes **Golgi apparatus** me packaging se bante hain (NEET 2019). Enzymes **acidic pH** par active.', c: '244,63,94' },
    { t: 'RER vs SER', trap: 'SER protein banata hai / RER lipid', right: '**RER = protein**; **SER = lipid + steroid**. NEET 2015: "Smooth ER – synthesis of lipids" sahi.', c: '245,158,11' },
    { t: 'Glycoprotein / glycolipid ki site', trap: 'ER me', right: '**Golgi apparatus** (NEET 2020). NEET 2013: Golgi = post-translational modification + glycosidation.', c: '56,189,248' },
    { t: 'cis vs trans face', trap: 'ER ke vesicles trans face par fuse hote hain', right: 'ER ke vesicles **cis (forming)** face se fuse, **trans (maturing)** face se release. Sequence: RER → cis → trans → secretory vesicles (NEET 2017).', c: '34,197,94' },
    { t: 'Mitochondria me ETS', trap: 'ETS enzymes outer membrane me', right: '**ETS enzymes inner membrane (cristae)** me. Outer membrane monomers ke liye permeable (NEET 2019).', c: '139,92,246' },
    { t: 'Semi-autonomous', trap: 'Mito/chloroplast me protein synthesis machinery nahi', right: 'Dono me **DNA + 70S ribosomes + protein synthesis** machinery; semi-autonomous; fission se divide (NEET 2016-I).', c: '236,72,153' },
    { t: 'Plastid pigments', trap: 'Chromoplast me chlorophyll hota hai', right: 'Chromoplast = **carotenoids (carotene, xanthophylls)**; chloroplast = chlorophyll + carotenoids; leucoplast = colourless.', c: '244,63,94' },
    { t: 'Chloroplast parts', trap: 'Grana stroma ka part, chlorophyll stroma me', right: '**Granum = thylakoid stack**; chlorophyll **thylakoids** me; stroma me enzymes + DNA + 70S. (NEET 2015: grana = stacked flattened sacs.)', c: '245,158,11' },
    { t: 'Ribosome sizes', trap: 'Chloroplast ribosomes 80S / prokaryote 80S', right: '**Prokaryote, mitochondria, chloroplast = 70S**; eukaryotic cytoplasm = **80S** (NEET 2012: "chloroplast 80S, cytoplasm 70S" = GALAT).', c: '56,189,248' },
    { t: 'Ribosomes me DNA', trap: 'Ribosomes me DNA hota hai', right: 'Ribosomes = **RNA + protein**; **DNA nahi** (NEET 2015). Membrane bhi nahi.', c: '34,197,94' },
    { t: 'Palade vs Golgi', trap: 'Golgi ne ribosome dekhe', right: '**Palade (1953) = ribosomes**; **Golgi (1898) = Golgi bodies**.', c: '139,92,246' },
    { t: 'Cytoskeleton elements', trap: 'Microfilaments = hollow tubulin', right: '**Microtubules = hollow, tubulin**; **microfilaments = solid, ~6 nm, single type monomer (actin)** (NEET 2014).', c: '236,72,153' },
    { t: 'Cilia vs centriole', trap: 'Cilia aur centriole dono 9+0', right: '**Cilia/flagella = 9+2 (doublets)**; **centriole = 9+0 (triplets)**.', c: '244,63,94' },
    { t: 'Centrioles kahan', trap: 'Plant cells me bhi centrioles', right: 'Centrioles **animal cells** me; **almost sab plant cells me absent**. Centrosome non-membranous.', c: '245,158,11' },
    { t: 'Nuclear envelope', trap: 'Nuclear envelope single membrane / SER se bana', right: '**2 parallel membranes**, perinuclear space 10–50 nm; **RER ka derivative** (NEET 2015); pores = dono membranes ka fusion.', c: '56,189,248' },
    { t: 'Nucleolus', trap: 'Nucleolus membrane-bound, spindle banata hai', right: 'Nucleolus **non-membranous**, **rRNA synthesis** site; zyada protein synthesis wale cells me **bade/zyada** (dividing cells me nahi) — NEET 2018.', c: '34,197,94' },
    { t: 'Enucleate cells', trap: 'Sab mature cells me nucleus hota hai', right: '**Mammalian RBC + sieve tube cells** me nucleus nahi (NEET 2021: "mature sieve tube elements possess conspicuous nucleus" = GALAT).', c: '139,92,246' },
    { t: 'Chromosome types', trap: 'Metacentric / acrocentric / telocentric ka confusion', right: 'Centromere beech = **metacentric**; end ke paas = **acrocentric** (NEET 2015); terminal = **telocentric**; beech se thoda door = **sub-metacentric** (arms **p** short, **q** long).', c: '236,72,153' },
    { t: 'Kinetochore vs centromere', trap: 'Spindle fibres centromere par attach', right: 'Spindle fibres **kinetochore** par attach hote hain (NEET 2016-I); kinetochore centromere ke **side par** disc-shaped.', c: '244,63,94' },
    { t: 'Chromatin ka composition', trap: 'Chromatin = DNA + histones sirf', right: 'Chromatin = **DNA + histones + non-histone proteins + RNA**.', c: '245,158,11' },
    { t: 'Microbodies', trap: 'Microbodies sirf plants me / endomembrane', right: 'Microbodies **plants + animals dono** me, **membrane-bound**, **endomembrane system ka part nahi**.', c: '56,189,248' },
    { t: 'SOURCE ERROR: NEET 2025 Reductionist Biology', trap: 'PW booklet ka answer (b) "Behavioural approach"', right: 'NCERT Unit 3 intro: **Reductionist Biology = physico-chemical approach** (option c). Booklet ki key galat hai.', c: '244,63,94' },
    { t: 'SOURCE ERROR: Camel/llama RBC', trap: 'Module: camel aur llama ke RBC me nucleus hota hai', right: 'Camelids (camel, llama) ke RBC bhi **mammals ki tarah enucleate** hote hain (sirf **oval** shape hota hai). NCERT me "most mammals" kaha gaya hai.', c: '245,158,11' },
    { t: 'SOURCE ERROR: Sizes / chapter number', trap: 'Bacteria hamesha 1–2 µm; Chapter number 7', right: 'NCERT text: bacteria **3–5 µm**; Fig 8.2: **1–2 µm**. PW booklet isko "Chapter 7" kehta hai, current NCERT numbering me ye **Chapter 8** hai.', c: '56,189,248' }
  ];

  function O(s) { return s.split('|'); }
  CH.pyq = {
    source: 'Source: NEET 2026 (Re-exam + 3 May cancelled paper) aur NEET 2025 online check kiye (EduRev, ExamSIDE) + PW Study Module (2012–2021) + PW booklet. Jahan paper ki image online nahi mili wahan List/statement solution se reconstruct kiya hai (Q me [..] likha hai). 2025 ka Reductionist Q (p1) sahi key = (c).',
    marked: [],
    list: [
      { id: 'p1', y: 'NEET 2025', q: 'Which statement refers to Reductionist Biology?', o: O('Chemical approach to study living organisms|Behavioural approach|Physico-chemical approach to study and understand living organisms|Physiological approach'), a: 2, why: 'NCERT Unit 3 intro: **physico-chemical approach = Reductionist Biology**. (PW booklet ki key (b) galat hai.)', tag: 'Intro' },
      { id: 'p2', y: 'NEET 2024', q: 'The DNA present in chloroplast is:', o: O('Linear, double stranded|Circular, double stranded|Linear, single stranded|Circular, single stranded'), a: 1, why: 'Chloroplast DNA = **small double-stranded circular** (NCERT 8.5.5).', tag: 'Plastids' },
      { id: 'p3', y: 'NEET 2023', q: 'Movement/accumulation of ions across a membrane against their concentration gradient is explained by:', o: O('Facilitated diffusion|Passive transport|Active transport|Osmosis'), a: 2, why: 'Gradient ke against + ATP = **active transport**.', tag: 'Membrane' },
      { id: 'p4', y: 'NEET 2023', q: 'Which are NOT part of the endomembrane system? A. Mitochondria B. ER C. Chloroplasts D. Golgi complex E. Peroxisomes', o: O('A, C and E only|A and D only|A, D and E only|B and D only'), a: 0, why: 'Mito, chloroplast, peroxisome ke functions endomembrane se coordinated nahi.', tag: 'Endomembrane' },
      { id: 'p5', y: 'NEET 2022', q: 'Incorrect statement about ER:', o: O('SER = sites of lipid synthesis|RER has ribosomes attached|SER is devoid of ribosomes|In prokaryotes only RER are present'), a: 3, why: 'Prokaryotes me **ER hota hi nahi**.', tag: 'ER' },
      { id: 'p6', y: 'NEET 2022 Ph-2', q: 'If pH in lysosomes is increased to alkaline, what happens?', o: O('Hydrolytic enzymes function more efficiently|Hydrolytic enzymes become inactive|Lysosomal enzymes released into cytoplasm|Lysosomal enzymes more active'), a: 1, why: 'Lysosomal hydrolases **acidic pH** par optimally active; alkaline me **inactive**.', tag: 'Lysosome' },
      { id: 'p7', y: 'NEET 2021', q: 'Incorrect statement:', o: O('Microbodies are present both in plant and animal cells|The perinuclear space forms a barrier between nucleus and cytoplasm|Nuclear pores act as passages for proteins and RNA in both directions|Mature sieve tube elements possess a conspicuous nucleus and usual cytoplasmic organelles'), a: 3, why: 'Sieve tube cells **enucleate**.', tag: 'Nucleus' },
      { id: 'p8', y: 'NEET 2021', q: 'Match: A Cristae, B Thylakoids, C Centromere, D Cisternae with (i) primary constriction (ii) disc-shaped sacs in Golgi (iii) infoldings in mitochondria (iv) flattened sacs in plastid stroma.', o: O('A-i B-iv C-iii D-ii|A-iii B-iv C-i D-ii|A-ii B-iii C-iv D-i|A-iv B-iii C-ii D-i'), a: 1, why: 'Cristae–infoldings (iii); thylakoids–stroma sacs (iv); centromere–primary constriction (i); cisternae–Golgi (ii).', tag: 'Match' },
      { id: 'p9', y: 'NEET 2021', q: 'Centromere in the middle of two equal arms — chromosome is called:', o: O('Telocentric|Sub-metacentric|Acrocentric|Metacentric'), a: 3, why: 'Middle centromere = **metacentric**.', tag: 'Chromosome' },
      { id: 'p10', y: 'NEET 2021', q: 'Organelles included in the endomembrane system:', o: O('ER, Golgi complex, Lysosomes and Vacuoles|Golgi, Mitochondria, Ribosomes and Lysosomes|Golgi, ER, Mitochondria and Lysosomes|ER, Mitochondria, Ribosomes and Lysosomes'), a: 0, why: 'Endomembrane = ER + Golgi + lysosome + vacuole.', tag: 'Endomembrane' },
      { id: 'p11', y: 'NEET 2020', q: 'Incorrect statement about inclusion bodies:', o: O('Involved in ingestion of food particles|They lie free in the cytoplasm|Reserve material in cytoplasm|Not bound by any membrane'), a: 0, why: 'Inclusion bodies = reserve material, bina membrane; ingestion unka kaam nahi.', tag: 'Prokaryote' },
      { id: 'p12', y: 'NEET 2020', q: 'Important site of formation of glycoproteins and glycolipids in eukaryotes:', o: O('Peroxisomes|Golgi bodies|Polysomes|Endoplasmic reticulum'), a: 1, why: 'NCERT 8.5.3.2: **Golgi** = glycoprotein + glycolipid site.', tag: 'Golgi' },
      { id: 'p13', y: 'NEET 2020 Covid', q: 'Biosynthesis of ribosomal RNA occurs in:', o: O('Golgi apparatus|Microbodies|Nucleolus|Ribosomes'), a: 2, why: '**Nucleolus** = rRNA synthesis.', tag: 'Nucleus' },
      { id: 'p14', y: 'NEET 2020 Covid', q: 'Inclusion bodies of blue-green, purple and green photosynthetic bacteria are:', o: O('Gas vacuoles|Centrioles|Microtubules|Contractile vacuoles'), a: 0, why: 'Gas vacuoles — NCERT 8.4.2.', tag: 'Prokaryote' },
      { id: 'p15', y: 'NEET 2020 Covid', q: 'Match (1)SER (2)RER (3)Golgi (4)Centriole with (i) protein synthesis (ii) lipid synthesis (iii) glycosylation (iv) spindle formation:', o: O('(iii)(i)(ii)(iv)|(iv)(ii)(i)(iii)|(i)(ii)(iii)(iv)|(ii)(i)(iii)(iv)'), a: 3, why: 'SER–lipid (ii); RER–protein (i); Golgi–glycosylation (iii); centriole–spindle (iv).', tag: 'Match' },
      { id: 'p16', y: 'NEET 2020 Covid', q: 'Size of PPLO:', o: O('1–2 µm|10–20 µm|0.1 µm|0.02 µm'), a: 2, why: 'Fig 8.2: PPLO ≈ 0.1 µm.', tag: 'Size' },
      { id: 'p17', y: 'NEET 2019', q: 'Shorter and longer arms of a sub-metacentric chromosome are:', o: O('s-arm and l-arm|p-arm and q-arm|q-arm and p-arm|m-arm and n-arm'), a: 1, why: 'Short = **p**, long = **q**.', tag: 'Chromosome' },
      { id: 'p18', y: 'NEET 2019', q: 'Not correct statement about lysosomes:', o: O('Numerous hydrolytic enzymes|Enzymes active under acidic pH|Membrane bound structures|Formed by packaging in the endoplasmic reticulum'), a: 3, why: 'Lysosomes **Golgi** me package hote hain.', tag: 'Lysosome' },
      { id: 'p19', y: 'NEET 2019', q: '"Omnis cellula-e cellula" was first proposed by:', o: O('Rudolf Virchow|Theodor Schwann|Schleiden|Aristotle'), a: 0, why: 'Virchow (1855).', tag: 'Cell theory' },
      { id: 'p20', y: 'NEET 2019', q: 'Incorrect statement about mitochondria:', o: O('Outer membrane is permeable to monomers of carbohydrates, fats and proteins|Enzymes of electron transport are embedded in outer membrane|Inner membrane is convoluted with infoldings|Matrix contains single circular DNA and ribosomes'), a: 1, why: 'ETS enzymes **inner membrane** me.', tag: 'Mitochondria' },
      { id: 'p21', y: 'NEET 2018', q: 'Which is NOT a prokaryote?', o: O('Saccharomyces|Mycobacterium|Nostoc|Oscillatoria'), a: 0, why: 'Saccharomyces = yeast (fungus, eukaryote).', tag: 'Prokaryote' },
      { id: 'p22', y: 'NEET 2018', q: 'True for nucleolus:', o: O('Larger nucleoli in dividing cells|It is membrane-bound|Takes part in spindle formation|Site of active ribosomal RNA synthesis'), a: 3, why: 'NCERT 8.5.10: rRNA synthesis site; **non-membranous**.', tag: 'Nucleus' },
      { id: 'p23', y: 'NEET 2018', q: 'The Golgi complex participates in:', o: O('Fatty acid breakdown|Formation of secretory vesicles|Respiration in bacteria|Activation of amino acid'), a: 1, why: 'Golgi = packaging, secretory vesicles.', tag: 'Golgi' },
      { id: 'p24', y: 'NEET 2018', q: 'Which event does NOT occur in RER?', o: O('Protein folding|Protein glycosylation|Cleavage of signal peptide|Phospholipid synthesis'), a: 3, why: 'Module key (d). Lipid synthesis = ER ka SER-type kaam; NCERT me sirf "SER = lipid synthesis". Ye question NCERT ke bahar ka hai.', tag: 'ER' },
      { id: 'p25', y: 'NEET 2018', q: 'Many ribosomes on a single mRNA form:', o: O('Polysome|Polyhedral bodies|Plastidome|Nucleosome'), a: 0, why: 'Polysome / polyribosome.', tag: 'Ribosome' },
      { id: 'p26', y: 'NEET 2018', q: 'Incorrect match:', o: O('Lampbrush chromosomes – Diplotene bivalents|Allosomes – Sex chromosomes|Submetacentric – L-shaped chromosomes|Polytene chromosomes – Oocytes of amphibians'), a: 3, why: 'Polytene = Drosophila salivary glands; lampbrush = amphibian oocytes. (Extra-NCERT)', tag: 'Chromosome' },
      { id: 'p27', y: 'NEET 2017 Delhi', q: 'Organelle that extracts energy from carbohydrates to form ATP:', o: O('Lysosome|Ribosome|Chloroplast|Mitochondrion'), a: 3, why: 'Mitochondria = power house.', tag: 'Mitochondria' },
      { id: 'p28', y: 'NEET 2017 Delhi', q: 'Component providing sticky character to the bacterial cell:', o: O('Cell wall|Nuclear membrane|Plasma membrane|Glycocalyx'), a: 3, why: 'Glycocalyx (slime layer/capsule).', tag: 'Prokaryote' },
      { id: 'p29', y: 'NEET 2017 Gujarat', q: 'Correct sequence of organelles in protein secretion:', o: O('Nucleus → ER → Ribosomes → Golgi → Secretory vesicles → Plasma membrane|Nucleus → Ribosomes → ER → Golgi → Secretory vesicles → Plasma membrane|Nucleus → Ribosomes → ER → Lysosomes → Plasma membrane|Nucleus → ER → Ribosomes → Golgi → Lysosomes → Plasma membrane'), a: 1, why: 'mRNA nucleus se → ribosomes on RER → Golgi → vesicles.', tag: 'Golgi' },
      { id: 'p30', y: 'NEET 2017 Gujarat', q: 'Pathway for packaging of secretory proteins:', o: O('RER → trans Golgi → cis Golgi → vesicles|trans Golgi → cis Golgi → RER → SER → vesicles|RER → cis Golgi → trans Golgi → secretory vesicles|cis Golgi → trans Golgi → RER → vesicles'), a: 2, why: 'ER vesicles cis face se fuse, trans se release.', tag: 'Golgi' },
      { id: 'p31', y: 'NEET 2017 Gujarat', q: 'Type of ribosomes is same in:', o: O('Eukaryotic cytoplasm, mitochondria and ER|Eukaryotic cytoplasm, mitochondria and chloroplasts|Eukaryotic cytoplasm, chloroplasts and microbodies|Prokaryotes, mitochondria and chloroplasts'), a: 3, why: 'Prokaryote + mito + chloroplast = **70S**.', tag: 'Ribosome' },
      { id: 'p32', y: 'NEET 2017 Gujarat', q: 'Reserve material in prokaryotic cells is stored as:', o: O('Basal body|Inclusion bodies|Mesosome|Polysome'), a: 1, why: 'Inclusion bodies.', tag: 'Prokaryote' },
      { id: 'p33', y: 'NEET 2017 Gujarat', q: 'A complex of ribosomes attached to a single mRNA strand:', o: O('Okazaki fragment|Polymer|Polyribosome|Polypeptide'), a: 2, why: 'Polyribosome.', tag: 'Ribosome' },
      { id: 'p34', y: 'NEET 2016-II', q: 'Organelle containing hydrolytic enzymes:', o: O('Ribosome|Mesosome|Lysosome|Microsome'), a: 2, why: 'Lysosome.', tag: 'Lysosome' },
      { id: 'p35', y: 'NEET 2016-II', q: 'Select the wrong statement:', o: O('Cyanobacteria lack flagellated cells|Mycoplasma is a wall-less microorganism|Bacterial cell wall is made of peptidoglycan|Pili and fimbriae are mainly involved in motility of bacterial cells'), a: 3, why: 'Motility = flagella; pili/fimbriae = attachment.', tag: 'Prokaryote' },
      { id: 'p36', y: 'NEET 2016-II', q: 'Select the mismatch:', o: O('Protists – Eukaryotes|Methanogens – Prokaryotes|Gas vacuoles – Green bacteria|Large central vacuoles – Animal cells'), a: 3, why: 'Large central vacuole = plant cells.', tag: 'Vacuole' },
      { id: 'p37', y: 'NEET 2016-I', q: 'Microtubules are constituents of:', o: O('Cilia, Flagella and Peroxisomes|Spindle fibres, Centrioles and Cilia|Centrioles, Spindle fibres and Chromatin|Centrosome, Nucleosome and Centrioles'), a: 1, why: 'Spindle, centrioles, cilia = microtubule-based.', tag: 'Cytoskeleton' },
      { id: 'p38', y: 'NEET 2016-I', q: 'Spindle fibres attach to:', o: O('Telomere|Kinetochore|Centromere|Kinetosome'), a: 1, why: 'Kinetochore (NCERT: disc-shaped, centromere par).', tag: 'Chromosome' },
      { id: 'p39', y: 'NEET 2016-I', q: 'Mitochondria and chloroplast are (A) semi-autonomous organelles (B) formed by division of pre-existing organelles, contain DNA but lack protein-synthesising machinery.', o: O('Both A and B are correct|B is true but A is false|A is true but B is false|Both A and B are false'), a: 2, why: 'B galat: dono me **protein-synthesising machinery (70S)** hoti hai.', tag: 'Mitochondria' },
      { id: 'p40', y: 'NEET 2015', q: 'NOT an inclusion body found in prokaryotes:', o: O('Glycogen granule|Polysome|Phosphate granule|Cyanophycean granule'), a: 1, why: 'Polysome ribosomes ka chain hai.', tag: 'Prokaryote' },
      { id: 'p41', y: 'NEET 2015', q: 'Chromosomes with centromere close to one end:', o: O('Telocentric|Sub-metacentric|Metacentric|Acrocentric'), a: 3, why: 'Acrocentric.', tag: 'Chromosome' },
      { id: 'p42', y: 'NEET 2015', q: 'Correct matching:', o: O('Rough ER – synthesis of glycogen|Rough ER – oxidation of fatty acids|Smooth ER – oxidation of phospholipids|Smooth ER – synthesis of lipids'), a: 3, why: 'SER = lipid synthesis.', tag: 'ER' },
      { id: 'p43', y: 'NEET 2015', q: 'Structures formed by stacking of flattened membranous sacs in chloroplasts:', o: O('Stroma lamellae|Stroma|Cristae|Grana'), a: 3, why: 'Thylakoid stacks = grana.', tag: 'Plastids' },
      { id: 'p44', y: 'NEET 2015', q: 'Nuclear envelope is a derivative of:', o: O('Microtubules|Rough endoplasmic reticulum|Smooth endoplasmic reticulum|Membrane of Golgi complex'), a: 1, why: 'Outer nuclear membrane RER se continuous.', tag: 'Nucleus' },
      { id: 'p45', y: 'NEET 2015', q: 'DNA is not present in:', o: O('Nucleus|Mitochondria|Chloroplast|Ribosomes'), a: 3, why: 'Ribosome = RNA + protein.', tag: 'Ribosome' },
      { id: 'p46', y: 'NEET 2015 Re', q: 'Match: A Thylakoids B Cristae C Cisternae D Chromatin with (i) disc-shaped sacs in Golgi (ii) condensed DNA structure (iii) flat membranous sacs in stroma (iv) infoldings in mitochondria.', o: O('A-iii B-iv C-i D-ii|A-iii B-i C-iv D-ii|A-iii B-iv C-ii D-i|A-iv B-iii C-i D-ii'), a: 0, why: 'Thylakoids–iii, Cristae–iv, Cisternae–i, Chromatin–ii.', tag: 'Match' },
      { id: 'p47', y: 'NEET 2015 Re', q: 'Cellular organelles with membranes are:', o: O('Chromosomes, ribosomes and ER|ER, ribosomes and nuclei|Lysosomes, Golgi apparatus and mitochondria|Nuclei, ribosome and mitochondria'), a: 2, why: 'Ribosomes + chromosomes membrane-less.', tag: 'Organelles' },
      { id: 'p48', y: 'NEET 2015 Re', q: 'Balbiani rings are sites of:', o: O('Nucleotide synthesis|Polysaccharide synthesis|RNA and protein synthesis|Lipid synthesis'), a: 2, why: 'Extra-NCERT: Balbiani rings (polytene) = RNA + protein synthesis.', tag: 'Chromosome' },
      { id: 'p49', y: 'NEET 2015 Re', q: 'Chromatophores take part in:', o: O('Growth|Movement|Respiration|Photosynthesis'), a: 3, why: 'Pigment-bearing extensions in cyanobacteria → photosynthesis.', tag: 'Prokaryote' },
      { id: 'p50', y: 'NEET 2015 Re', q: 'Structures helping some bacteria attach to rocks / host tissues:', o: O('Fimbriae|Mesosomes|Holdfast|Rhizoids'), a: 0, why: 'NCERT 8.4.1: fimbriae.', tag: 'Prokaryote' },
      { id: 'p51', y: 'NEET 2015 Re', q: 'Structure NOT found in a prokaryotic cell:', o: O('Ribosome|Mesosome|Plasma membrane|Nuclear envelope'), a: 3, why: 'Nuclear envelope eukaryote ka.', tag: 'Prokaryote' },
      { id: 'p52', y: 'NEET 2015 Re', q: 'Which is NOT membrane-bound?', o: O('Ribosomes|Lysosomes|Mesosomes|Vacuoles'), a: 0, why: 'Ribosomes non-membranous.', tag: 'Organelles' },
      { id: 'p53', y: 'NEET 2014', q: 'Motile bacteria are able to move by:', o: O('Pili|Fimbriae|Flagella|Cilia'), a: 2, why: 'Flagella.', tag: 'Prokaryote' },
      { id: 'p54', y: 'NEET 2014', q: 'Solid linear cytoskeletal elements, 6 nm, single type of monomer:', o: O('Lamins|Microtubules|Microfilaments|Intermediate filaments'), a: 2, why: 'Microfilaments (actin).', tag: 'Cytoskeleton' },
      { id: 'p55', y: 'NEET 2014', q: 'Osmotic expansion of a cell kept in water is chiefly regulated by:', o: O('Ribosomes|Mitochondria|Vacuoles|Plastids'), a: 2, why: 'Vacuole (contractile vacuole / tonoplast) osmoregulation.', tag: 'Vacuole' },
      { id: 'p56', y: 'NEET 2014', q: 'Structures performing mitochondria-like function in bacteria:', o: O('Mesosomes|Nucleoid|Ribosomes|Cell wall'), a: 0, why: 'Mesosome — respiration.', tag: 'Prokaryote' },
      { id: 'p57', y: 'NEET 2014', q: 'Match A Centriole B Chlorophyll C Cristae D Ribozymes with (i) infoldings in mitochondria (ii) thylakoids (iii) nucleic acids (iv) basal body of cilia/flagella.', o: O('A-iv B-iii C-i D-ii|A-iv B-ii C-i D-iii|A-i B-ii C-iv D-iii|A-i B-iii C-ii D-iv'), a: 1, why: 'Centriole–basal body; chlorophyll–thylakoids; cristae–infoldings; ribozymes–nucleic acids.', tag: 'Match' },
      { id: 'p58', y: 'NEET 2013', q: 'Major site for synthesis of lipids:', o: O('Nucleoplasm|RER|SER|Symplast'), a: 2, why: 'SER.', tag: 'ER' },
      { id: 'p59', y: 'NEET 2013', q: 'The Golgi complex plays a major role in:', o: O('Post-translational modification of proteins and glycosidation of lipids|Trapping light and converting it to chemical energy|Digesting proteins and carbohydrates|Energy-transferring organelles'), a: 0, why: 'Golgi = modification + packaging.', tag: 'Golgi' },
      { id: 'p60', y: 'NEET 2012 Mains', q: 'Correctly described cellular part:', o: O('Thylakoids – flattened membranous sacs forming the grana of chloroplasts|Centrioles – sites for active RNA synthesis|Ribosomes – those on chloroplasts are larger (80S), cytoplasmic smaller (70S)|Lysosomes – optimally active at pH about 8.5'), a: 0, why: 'Centrioles ≠ RNA synthesis; chloroplast ribosomes 70S; lysosomes acidic.', tag: 'Organelles' },
      { id: 'p61', y: 'NEET 2012 Mains', q: 'Which structure is an organelle within an organelle?', o: O('Ribosome|Peroxisome|ER|Mesosome'), a: 0, why: 'Ribosomes mitochondria/chloroplast ke andar bhi (module key).', tag: 'Ribosome' },
      { id: 'p62', y: 'NEET 2012', q: 'Correct statement about cell membrane:', o: O('Fluid mosaic model proposed by Singer and Nicolson|Na⁺ and K⁺ ions move by passive transport|Proteins make up 60–70% of the membrane|Lipids arranged in bilayer with polar heads towards the inner part'), a: 0, why: 'Singer & Nicolson (1972).', tag: 'Membrane' },
      { id: 'p63', y: 'NEET 2012', q: 'True about ribosomes:', o: O('Self-splicing introns of some RNAs|Prokaryotic ribosomes are 80S|Composed of ribonucleic acid and proteins|Found only in eukaryotic cells'), a: 2, why: 'RNA + protein; prokaryotes 70S.', tag: 'Ribosome' },
      { id: 'p64', y: 'NEET 2012', q: 'Which does NOT differ in E. coli and Chlamydomonas?', o: O('Cell membrane|Ribosomes|Chromosomal organisation|Cell wall'), a: 0, why: 'Cell membrane structurally same; ribosomes (70S vs 80S), chromosomes, wall differ.', tag: 'Membrane' },
      { id: 'p65', y: 'NEET 2012', q: 'Ribosomal RNA is actively synthesised in:', o: O('Ribosomes|Lysosomes|Nucleolus|Nucleoplasm'), a: 2, why: 'Nucleolus.', tag: 'Nucleus' },
      { id: 'p66', y: 'NEET 2026 Re-exam', q: 'Cell theory was formulated by:', o: O('Schleiden and Schwann|Robert Brown|Singer and Nicolson|Antonie von Leeuwenhoek'), a: 0, why: 'Schleiden (1838) + Schwann (1839); Virchow ne baad me modify kiya.', tag: 'Cell theory' },
      { id: 'p67', y: 'NEET 2026 Re-exam', q: 'Characteristics of prokaryotic cells: (a) Ribosomes made of 50S and 30S subunits (b) They can have plasmids (c) They contain mesosomes (d) They have peroxisomes', o: O('(b) and (c) only|(a) and (c) only|(a), (c) and (d) only|(a), (b) and (c) only'), a: 3, why: 'Prokaryotes me 70S (50S+30S), plasmid aur mesosome hote hain; peroxisome (membrane-bound organelle) nahi.', tag: 'Prokaryote' },
      { id: 'p68', y: 'NEET 2026 Re-exam', q: 'Mitochondrial inner membrane encloses ________.', o: O('Matrix|Cytosol|Mucus|Aqueous humor'), a: 0, why: 'Inner membrane ke andar ka inner compartment = **matrix** (NCERT 8.5.4).', tag: 'Mitochondria' },
      { id: 'p69', y: 'NEET 2026 Re-exam', q: 'Match: A Cristae, B Cisternae, C Thylakoids, D Phospholipid with I Flat membrane sacs in stroma of chloroplast, II Infoldings in mitochondria, III Cell membrane, IV Disc-shaped sacs in Golgi apparatus.', o: O('A-III B-IV C-I D-II|A-II B-IV C-I D-III|A-II B-IV C-III D-I|A-IV B-III C-I D-II'), a: 1, why: 'Cristae–II; Cisternae–IV; Thylakoids–I; Phospholipid–III (cell membrane).', tag: 'Match' },
      { id: 'p70', y: 'NEET 2026 Re-exam', q: 'The plastid that stores xanthophyll is known as ________.', o: O('Chloroplast|Chromoplast|Aleuroplast|Amyloplast'), a: 1, why: 'Chromoplast = fat-soluble carotenoids (carotene, xanthophylls).', tag: 'Plastids' },
      { id: 'p71', y: 'NEET 2026 Re-exam', q: 'Endomembrane system includes ________.', o: O('ER, Golgi complex, lysosomes and vacuole|ER, chloroplast, peroxisomes and vacuole|Mitochondria, chloroplast, peroxisomes and vacuole|Golgi complex, chloroplast, peroxisomes and vacuole'), a: 0, why: 'E-G-L-V.', tag: 'Endomembrane' },
      { id: 'p72', y: 'NEET 2026 Re-exam', q: 'Smooth endoplasmic reticulum ________.', o: O('Has ribosomes attached to its surface|Is the major site for the synthesis of lipids|Is actively involved in protein synthesis|Is a site for the synthesis of carbohydrates'), a: 1, why: 'SER = lipid + steroid synthesis; ribosome nahi.', tag: 'ER' },
      { id: 'p73', y: 'NEET 2026 (3 May, cancelled)', q: 'Site for active ribosomal RNA synthesis:', o: O('Nucleolus|Chromatin|Centrosome|Kinetochore'), a: 0, why: 'Nucleolus (non-membranous).', tag: 'Nucleus' },
      { id: 'p74', y: 'NEET 2026 (3 May, cancelled)', q: 'Non-membrane bound cell organelles found in both prokaryotic and eukaryotic cells are:', o: O('Centrosomes|Ribosomes|Lysosomes|Mitochondria'), a: 1, why: 'Ribosomes — sab cells me, no membrane.', tag: 'Organelles' },
      { id: 'p75', y: 'NEET 2026 (3 May, cancelled)', q: 'Correct statements: A. Endomembrane system includes Golgi, ER and mitochondria. B. RER bears ribosomes on its surface. C. Both mitochondria and plastids have circular DNA. D. Network of microtubules, microfilaments and intermediate filaments = cytoskeleton. E. Mitochondrion is a single membrane-bound structure.', o: O('C, D and E only|A and B only|A, B and C only|B, C and D only'), a: 3, why: 'A galat (mito endomembrane me nahi); E galat (mito double membrane).', tag: 'Organelles' },
      { id: 'p76', y: 'NEET 2026 (3 May, cancelled)', q: 'Correct statements about eukaryotic cell membrane: A. RBC membrane ≈ 52% protein. B. Major phospholipids form a bilayer. C. Extensions of plasma membrane into the cell form mesosomes. D. Inner tails of lipids are hydrophobic, protected from aqueous medium. E. Glycocalyx is present on the outer surface of the plasma membrane.', o: O('A, C and E only|B, C and E only|C, D and E only|A, B, D and E only'), a: 3, why: 'C galat — mesosome **prokaryotes** ka feature hai.', tag: 'Membrane' },
      { id: 'p77', y: 'NEET 2025', q: 'Assertion (A): Primary function of the Golgi apparatus is to package materials made by the ER and deliver to intracellular targets and outside the cell. Reason (R): Vesicles with materials made by the ER fuse with the cis face of Golgi, and they are modified and released from the trans face.', o: O('(A) true, (R) false|(A) false, (R) true|Both true and (R) is the correct explanation of (A)|Both true but (R) is not the correct explanation of (A)'), a: 2, why: 'NCERT 8.5.3.2: packaging + cis→trans flow; isi wajah se Golgi ER ke paas rehta hai.', tag: 'Golgi' },
      { id: 'p78', y: 'NEET 2025', q: 'Choose the correct option: A. Eukaryotic ribosomes are 80S, prokaryotic 70S. B. Each ribosome has two sub-units. C. 80S = 60S + 40S; 70S = 50S + 30S. D. 80S = 60S + 20S; 70S = 50S + 20S. E. 80S = 60S + 30S; 70S = 50S + 30S. [statements solution se reconstruct]', o: O('A, B and E are true|B, D and E are true|A, B and C are true|A, B and D are true'), a: 2, why: 'A, B, C sahi. D (20S) aur E (80S me 30S) galat.', tag: 'Ribosome' },
      { id: 'p79', y: 'NEET 2025', q: 'A specialised membranous structure in a prokaryotic cell which helps in cell wall formation, DNA replication and respiration is:', o: O('Cristae|Endoplasmic reticulum|Mesosome|Chromatophores'), a: 2, why: 'Mesosome — plasma membrane infoldings.', tag: 'Prokaryote' },
      { id: 'p80', y: 'NEET 2025', q: 'Match: A Centromere, B Cilium, C Cristae, D Cell membrane with I Mitochondrion, II Cell division, III Cell movement, IV Phospholipid bilayer.', o: O('A-IV B-II C-III D-I|A-II B-III C-I D-IV|A-I B-II C-III D-IV|A-II B-I C-IV D-III'), a: 1, why: 'Centromere–cell division (kinetochore → spindle); cilium–movement; cristae–mitochondrion; membrane–phospholipid bilayer. [List-II wording solution se reconstruct]', tag: 'Match' },
      { id: 'p81', y: 'NEET 2024', q: 'Match: A Nucleolus, B Centriole, C Leucoplasts, D Golgi apparatus with I Site of formation of glycolipid, II Organisation like the cartwheel, III Site of active rRNA synthesis, IV For storing nutrients.', o: O('A-III B-II C-IV D-I|A-II B-III C-I D-IV|A-III B-IV C-II D-I|A-I B-II C-III D-IV'), a: 0, why: 'Nucleolus–rRNA; centriole–cartwheel; leucoplast–storage; Golgi–glycolipid.', tag: 'Match' },
      { id: 'p82', y: 'NEET 2024', q: 'Statement I: Mitochondria and chloroplasts are both double membrane-bound organelles. Statement II: Inner membrane of mitochondria is relatively less permeable, as compared to chloroplast.', o: O('Both correct|Both incorrect|I correct, II incorrect|I incorrect, II correct'), a: 2, why: 'NCERT: **chloroplast** ki inner membrane relatively less permeable — II galat.', tag: 'Mitochondria' },
      { id: 'p83', y: 'NEET 2024', q: 'Match: A Axoneme, B Cartwheel pattern, C Crista, D Satellite with I Centriole, II Cilia and flagella, III Chromosome, IV Mitochondria.', o: O('A-IV B-III C-II D-I|A-IV B-II C-III D-I|A-II B-IV C-I D-III|A-II B-I C-IV D-III'), a: 3, why: 'Axoneme–cilia/flagella; cartwheel–centriole; crista–mitochondria; satellite–chromosome.', tag: 'Match' },
      { id: 'p84', y: 'NEET 2024', q: 'Cell wall formation in bacteria is facilitated by:', o: O('Ribosomes|Mesosomes|Golgi apparatus|Centrosomes'), a: 1, why: 'Mesosomes (wall formation, DNA replication).', tag: 'Prokaryote' },
      { id: 'p85', y: 'NEET 2024', q: 'Statement I: Golgi cisternae are concentrically arranged near the nucleus with distinct convex cis (forming) face and concave trans (maturing) face. Statement II: The cis and trans faces are identical and interconnected.', o: O('Both true|Both false|I true, II false|I false, II true'), a: 2, why: 'Cis/trans faces **entirely different**, but interconnected.', tag: 'Golgi' },
      { id: 'p86', y: 'NEET 2024', q: 'Match: A Metacentric, B Sub-metacentric, C Acrocentric, D Telocentric with I terminal centromere, II middle centromere with two equal arms, III centromere slightly away from the middle (unequal arms), IV centromere close to the end (one extremely short, one very long arm).', o: O('A-II B-I C-IV D-III|A-IV B-I C-II D-III|A-I B-II C-III D-IV|A-II B-III C-IV D-I'), a: 3, why: 'Meta–II; sub-meta–III; acro–IV; telo–I.', tag: 'Chromosome' },
      { id: 'p87', y: 'NEET 2024 Re-exam', q: 'Match: A Flemming, B Robert Brown, C George Palade, D Camillo Golgi with I Disc-shaped sacs near nucleus, II Chromatin, III Ribosomes, IV Nucleus.', o: O('A-II B-IV C-III D-I|A-II B-III C-I D-IV|A-I B-II C-III D-IV|A-IV B-II C-III D-I'), a: 0, why: 'Flemming–chromatin; Brown–nucleus; Palade–ribosomes; Golgi–cisternae.', tag: 'Match' },
      { id: 'p88', y: 'NEET 2024 Re-exam', q: 'Match: A F₁ particles, B Histones, C Axoneme, D Cisternae with I Chromosomes, II Cilia, III Golgi apparatus, IV Mitochondria.', o: O('A-II B-I C-IV D-III|A-IV B-I C-II D-III|A-IV B-I C-III D-II|A-IV B-III C-I D-II'), a: 1, why: 'F₁–mitochondria; histones–chromosomes; axoneme–cilia; cisternae–Golgi.', tag: 'Match' },
      { id: 'p89', y: 'NEET 2023 Manipur', q: 'Statement I: In bacteria, mesosomes are formed by extensions of the plasma membrane. Statement II: Mesosomes in bacteria help in DNA replication and cell wall formation.', o: O('I correct, II incorrect|I incorrect, II correct|Both correct|Both incorrect'), a: 2, why: 'NCERT 8.4.1 — dono sahi.', tag: 'Prokaryote' },
      { id: 'p90', y: 'NEET 2023 Manipur', q: 'Correct about Golgi apparatus: (A) Important site of formation of glycoproteins and glycolipids (B) Produces ATP (C) Modifies proteins synthesised by ribosomes on ER (D) Facilitates ion transport (E) Provides mechanical support.', o: O('(B) and (C) only|(A) and (C) only|(A) and (D) only|(D) and (E) only'), a: 1, why: 'A + C sahi; ATP = mitochondria; support = cytoskeleton.', tag: 'Golgi' },
      { id: 'p91', y: 'NEET 2023', q: 'Which function is carried out by the cytoskeleton in a cell?', o: O('Lipid synthesis|Protein synthesis|Motility|DNA replication'), a: 2, why: 'Cytoskeleton: mechanical support, **motility**, shape.', tag: 'Cytoskeleton' },
      { id: 'p92', y: 'NEET 2022 Ph-2', q: 'Which type of substance would face difficulty passing through the cell membrane?', o: O('Substance soluble in lipids|Substance with hydrophobic moiety|Substance with hydrophilic moiety|All substances irrespective of moiety'), a: 2, why: 'Polar/hydrophilic molecules nonpolar bilayer paar nahi kar sakte — carrier protein chahiye.', tag: 'Membrane' }
    ],
    analysis: [
      { tag: 'Prokaryotes (envelope, mesosome, pili/fimbriae, inclusion bodies, size)', n: 16, c: '34,197,94', note: 'Sabse zyada: mesosome (2023, 2024 x2, 2025, 2026 Re), glycocalyx, pili/fimbriae, inclusion bodies, PPLO size, 70S + plasmid (2026 Re).' },
      { tag: 'Match-the-column (cristae, thylakoids, cisternae, centromere, scientists)', n: 10, c: '245,158,11', note: '2014, 2015 Re, 2020 Covid, 2021, 2024 (x4), 2025, 2026 Re — har saal lagbhag ek match.' },
      { tag: 'Golgi apparatus', n: 8, c: '139,92,246', note: 'cis/trans statements (2024 x2), A-R (2025), glycoprotein site (2020), packaging pathway (2017), secretory vesicles (2018), 2023 Manipur.' },
      { tag: 'Chromosome / centromere / kinetochore', n: 7, c: '244,63,94', note: 'Types (2015, 2021, 2024), p/q arms (2019), kinetochore (2016-I), satellite.' },
      { tag: 'Ribosomes (70S vs 80S, subunits, polysome)', n: 7, c: '56,189,248', note: '2025 statements (50S/30S/60S/40S), 2017 same ribosomes, 2015 DNA absent, polysome 2018, organelle-in-organelle 2012.' },
      { tag: 'Nucleus (nucleolus rRNA, envelope, enucleate)', n: 6, c: '34,197,94', note: 'Nucleolus rRNA = 2012, 2018, 2020 Covid, 2024 match, 2026 (cancelled) — 5 baar!' },
      { tag: 'ER (RER vs SER)', n: 5, c: '236,72,153', note: '2013, 2015, 2018, 2022, 2026 Re (SER = lipid).' },
      { tag: 'Membrane + transport', n: 5, c: '244,63,94', note: '2012, 2022 Ph-2, 2026 (RBC 52%, lipid bilayer, glycocalyx), E. coli vs Chlamydomonas.' },
      { tag: 'Mitochondria', n: 5, c: '245,158,11', note: 'ETS inner membrane (2019), semi-autonomous (2016-I), 2024 statement, matrix (2026 Re), F₁ (2024 Re).' },
      { tag: 'Organelles / membrane-bound vs non-membrane-bound', n: 5, c: '56,189,248', note: '2015 Re x2, 2012, 2026 (cancelled) x2 — "ribosome = non-membranous in both".' },
      { tag: 'Endomembrane system', n: 3, c: '139,92,246', note: '2021, 2023, 2026 Re.' },
      { tag: 'Plastids', n: 3, c: '34,197,94', note: '2015 grana, 2024 chloroplast DNA, 2026 Re xanthophyll/chromoplast.' },
      { tag: 'Lysosome / Vacuole / Cytoskeleton / Cell theory / Intro / Size', n: 12, c: '236,72,153', note: 'Lysosome 3 (pH 2022, packaging 2019), vacuole 2, cytoskeleton 3 (motility 2023), cell theory 2 (2019, 2026 Re).' }
    ],
    patterns: [
      '**NEET 2026 me is chapter se 11 Qs** aaye (7 Re-exam + 4 cancelled 3 May paper) — ab tak ka sabse zyada. 2025: 5, 2024: 9 (main + re-exam), 2023: 5, 2022: 3.',
      'Chapter me **sabse zyada repeat:** prokaryote (mesosome!), match-the-column, Golgi (cis/trans), chromosome types, ribosome (70S/80S), nucleolus = rRNA.',
      '**NEET 2025/2026 ka style:** NCERT ki **seedhi lines** par statement / Assertion-Reason (Golgi A-R, ribosome subunits, membrane statements A–E). Isliye NCERT line-by-line + Link & Think tab ki "hidden concepts" padho.',
      '**Same concept, naye format:** NEET 2024 me mesosome 2 baar, Golgi faces 2 baar, nucleolus 2 baar — repeat milta hai.',
      '**Mere guess (NEET 2027):** endomembrane (kaun in/out), cell membrane statements (52% protein, heads/tails), mitochondria vs chloroplast statements, chromosome types match, Gram stain / plasmid / mesosome A-R, SER vs RER.'
    ],
    note: 'Count 92 Qs ka hai (sources me jitne mile — edurev, examside, PW, module). Official NTA count nahi; 2025 ke 2 Qs (ribosome statements, match) ki wording solution se reconstruct hai.'
  };

  CH.rapid = {
    numbers: [
      ['Mycoplasma', '0.3 µm (smallest)'], ['PPLO', '≈ 0.1 µm'], ['Typical bacteria', '1–2 µm (fig); 3–5 µm (text)'], ['Human RBC', '≈ 7 µm'], ['Typical eukaryotic cell', '10–20 µm'],
      ['Virus', '0.02–0.2 µm'], ['Ribosome (pro)', '70S = 50S + 30S; 15 × 20 nm'], ['Ribosome (euk)', '80S = 60S + 40S'],
      ['Membrane (RBC)', '52% protein, 40% lipid'], ['Fluid mosaic', 'Singer & Nicolson 1972'], ['Cell theory', 'Schleiden 1838, Schwann 1839, Virchow 1855'],
      ['Nucleus', 'Robert Brown 1831'], ['Golgi', 'Camillo Golgi 1898; cisternae 0.5–1.0 µm'], ['Ribosomes seen', 'Palade 1953'],
      ['Vacuole', 'Up to 90% of plant cell volume'], ['Mitochondria size', '0.2–1.0 µm × 1.0–4.1 µm'], ['Chloroplast size', '5–10 µm × 2–4 µm'],
      ['Chloroplast number', '1 (Chlamydomonas) – 20–40 (mesophyll)'], ['Perinuclear space', '10–50 nm'], ['DNA per human cell', '≈ 2 m; 46 chromosomes'],
      ['Cilia/flagella', '9 + 2; 9 radial spokes'], ['Centriole', '9 + 0 (triplets)']
    ],
    formulas: ['70S = 50S + 30S', '80S = 60S + 40S', 'Axoneme = 9 doublets + 2 central', 'Centriole = 9 triplets + 0', 'Cell envelope = glycocalyx + wall + membrane', 'Flagellum = filament + hook + basal body', 'Chromatin = DNA + histone + non-histone + RNA'],
    mnemonics: [
      '**Endomembrane = E-G-L-V** (ER, Golgi, Lysosome, Vacuole). **NOT:** M-C-P (Mito, Chloroplast, Peroxisome).',
      '**Non-membranous = R-C-C-N** (Ribosome, Centrosome, Cytoskeleton, Nucleolus).',
      '**Double membrane = N-M-P** (Nucleus, Mitochondria, Plastid).',
      '**Leucoplasts A-E-A:** Amyloplast starch, Elaioplast oil, Aleuroplast protein.',
      '**Chromosome types:** Meta (middle) → Sub-meta → Acro (near end) → Telo (end).',
      '**Envelope G-W-P:** Glycocalyx, Wall, Plasma membrane.',
      '**Hooke / Leeuwenhoek / Brown:** Hello cell / Live cell / Brain (nucleus).',
      '**cis = coming in (forming, convex); trans = transport out (maturing, concave).**'
    ],
    oneliners: [
      'Cell = fundamental structural + functional unit of life.',
      'Cell theory (final): cells + products of cells; all cells from pre-existing cells (Virchow 1855).',
      'Mycoplasma = smallest cell, no cell wall; ostrich egg = largest isolated single cell.',
      'Prokaryote: no nucleus membrane, no membrane-bound organelles, only ribosomes (70S); plasmids = extra circular DNA.',
      'Cell envelope: glycocalyx (slime layer/capsule) → cell wall → plasma membrane.',
      'Mesosome = plasma membrane infolding; functions: wall formation, DNA replication, respiration, secretion.',
      'Chromatophores = pigment-bearing extensions in cyanobacteria.',
      'Pili + fimbriae: no motility; fimbriae attach to rocks / host tissues.',
      'Inclusion bodies: no membrane; phosphate, cyanophycean, glycogen granules; gas vacuoles in photosynthetic bacteria.',
      'Plant cell: wall + plastids + large central vacuole; animal: centrioles.',
      'Membrane: phospholipid bilayer (heads out), cholesterol, integral + peripheral proteins; fluid mosaic (1972).',
      'Passive: simple diffusion / osmosis / facilitated; Active: ATP, against gradient, Na⁺/K⁺ pump.',
      'Cell wall: cellulose (+hemicellulose, pectin, proteins); algae: galactans, mannans, CaCO₃; middle lamella = Ca pectate.',
      'ER: RER = protein; SER = lipid + steroids; RER continuous with nuclear outer membrane.',
      'Golgi: cis (forming) → trans (maturing); packaging; glycoprotein + glycolipid site.',
      'Lysosome: from Golgi; hydrolases active at acidic pH; digests all 4 macromolecule types.',
      'Vacuole: tonoplast; up to 90%; contractile (Amoeba) + food vacuoles.',
      'Mitochondria: double membrane, cristae, matrix (circular DNA + 70S); aerobic respiration; fission.',
      'Plastids: chloroplast (chlorophyll + carotenoids), chromoplast (carotenoids), leucoplast (colourless).',
      'Chloroplast: stroma + thylakoids (grana) + stroma lamellae; DNA circular ds, 70S; grana = light, stroma = dark reaction.',
      'Ribosome: RNA + protein, no membrane; Palade 1953; 80S (euk) / 70S (pro, mito, chloroplast).',
      'Cytoskeleton: microtubules + microfilaments + intermediate filaments → support, motility, shape.',
      'Cilia/flagella: 9+2 axoneme; centriole 9+0; both from basal body.',
      'Centrosome: 2 centrioles perpendicular; basal body + spindle; animal cells.',
      'Nucleus: envelope (2 membranes, pores), nucleoplasm, nucleolus (rRNA), chromatin.',
      'Chromosome: centromere (primary constriction) + kinetochores; types by centromere; satellite = secondary constriction.',
      'Microbodies: peroxisome (H₂O₂ → catalase), glyoxysome (fat → sugar).'
    ]
  };

  function Q(id, q, o, a, why, tag) { return { id: id, q: q, o: o, a: a, why: why, tag: tag }; }
  CH.quiz = [
    Q('q1', 'Cells sirf pre-existing cells se bante hain — ye kisne bataya?', ['Schleiden', 'Schwann', 'Virchow', 'Robert Brown'], 2, 'Virchow (1855): Omnis cellula-e cellula.', 'Cell theory'),
    Q('q2', 'Live cell sabse pehle kisne dekhi aur describe ki?', ['Robert Hooke', 'Leeuwenhoek', 'Robert Brown', 'Schleiden'], 1, 'Antonie von Leeuwenhoek.', 'Cell theory'),
    Q('q3', 'Nucleus ko kisne discover kiya (1831)?', ['Robert Brown', 'Flemming', 'Golgi', 'Palade'], 0, 'Robert Brown (nucleus). Flemming ne chromatin naam diya.', 'Cell theory'),
    Q('q4', 'Plants ke cells ka observation (1838) kisne kiya?', ['Schwann', 'Schleiden', 'Virchow', 'Brown'], 1, 'Schleiden = German botanist.', 'Cell theory'),
    Q('q5', 'NCERT ke hisab se smallest cell kaun si hai?', ['Mycoplasma', 'E. coli', 'Human RBC', 'Yeast'], 0, 'Mycoplasma ≈ 0.3 µm.', 'Size'),
    Q('q6', 'Largest isolated single cell?', ['Ostrich egg', 'Nerve cell', 'Amoeba', 'Human ovum'], 0, 'Ostrich egg.', 'Size'),
    Q('q7', 'Human RBC ka diameter lagbhag?', ['0.3 µm', '3 µm', '7 µm', '20 µm'], 2, '≈ 7.0 µm.', 'Size'),
    Q('q8', 'Neeche me se eukaryote kaun hai?', ['PPLO', 'Mycoplasma', 'Yeast', 'Cyanobacteria'], 2, 'Yeast = fungus (eukaryote).', 'Prokaryote'),
    Q('q9', 'Bacteria ka basic shape NAHI hai:', ['Bacillus', 'Coccus', 'Spirillum', 'Cuboid'], 3, 'Bacteria: bacillus, coccus, vibrio, spirillum.', 'Prokaryote'),
    Q('q10', 'Plasmid kya hota hai?', ['Main chromosome', 'Genomic DNA ke bahar chhota circular DNA', 'Ribosome subunit', 'Inclusion body'], 1, 'Plasmid = extra circular DNA (antibiotic resistance).', 'Prokaryote'),
    Q('q11', 'Bacterial cell envelope bahar se andar:', ['Glycocalyx → cell wall → plasma membrane', 'Cell wall → glycocalyx → plasma membrane', 'Plasma membrane → cell wall → glycocalyx', 'Cell wall → plasma membrane → glycocalyx'], 0, 'G-W-P order.', 'Prokaryote'),
    Q('q12', 'Capsule kya hai?', ['Thick, tough glycocalyx', 'Loose glycocalyx sheath', 'Cell wall ki layer', 'Plasma membrane ka fold'], 0, 'Loose = slime layer; thick = capsule.', 'Prokaryote'),
    Q('q13', 'Mesosome ke baare me GALAT statement:', ['Plasma membrane ka infolding', 'Respiration me madad', 'Mitochondria jaisa membrane-bound organelle', 'Surface area badhata hai'], 2, 'Mesosome membrane-bound organelle nahi, bas membrane ka fold.', 'Prokaryote'),
    Q('q14', 'Chromatophores kahan?', ['Cyanobacteria me pigments', 'Eukaryotic nucleus me', 'Mitochondria ke andar', 'Lysosome me'], 0, 'Pigment-bearing membranous extensions in cyanobacteria.', 'Prokaryote'),
    Q('q15', 'Bacterial flagellum ke 3 parts:', ['Filament, hook, basal body', 'Axoneme, hook, spoke', 'Filament, sheath, centriole', 'Hub, spoke, rim'], 0, 'Filament + hook + basal body.', 'Prokaryote'),
    Q('q16', 'Bacteria ko rocks / host tissues se attach karne me kaun madad karta hai?', ['Flagella', 'Fimbriae', 'Chromatophores', 'Gas vacuoles'], 1, 'Fimbriae (NCERT 8.4.1).', 'Prokaryote'),
    Q('q17', 'Prokaryotic ribosomes:', ['70S (50S + 30S)', '80S (60S + 40S)', '70S (60S + 40S)', '80S (50S + 30S)'], 0, 'Prokaryote 70S.', 'Ribosome'),
    Q('q18', 'Inclusion body ka example NAHI:', ['Phosphate granule', 'Cyanophycean granule', 'Glycogen granule', 'Lysosome'], 3, 'Lysosome membrane-bound organelle hai.', 'Prokaryote'),
    Q('q19', 'Polysome kya hai?', ['Ek mRNA par kai ribosomes', 'Ek ribosome par kai mRNA', 'Plastids ka group', 'Ribosome ki subunits'], 0, 'Polyribosome.', 'Ribosome'),
    Q('q20', 'Sirf plant cells me kya milta hai?', ['Cell wall, plastids, large central vacuole', 'Centriole, lysosome', 'Nucleus, ER, Golgi', 'Ribosome, mitochondria'], 0, 'Plant-specific: wall, plastids, central vacuole.', 'Plant vs animal'),
    Q('q21', 'Plasma membrane me phospholipid bilayer ka orientation:', ['Heads andar, tails bahar', 'Heads bahar, tails andar', 'Dono andar', 'Dono bahar'], 1, 'Polar heads bahar, hydrophobic tails andar.', 'Membrane'),
    Q('q22', 'Fluid mosaic model kisne diya?', ['Singer & Nicolson (1972)', 'Danielli & Davson', 'Robertson', 'Schleiden & Schwann'], 0, 'Singer & Nicolson.', 'Membrane'),
    Q('q23', 'RBC membrane me approx:', ['52% protein, 40% lipid', '40% protein, 52% lipid', '90% lipid', '90% protein'], 0, 'NCERT 8.5.1.', 'Membrane'),
    Q('q24', 'Integral proteins:', ['Partially/totally buried', 'Sirf surface par', 'Sirf carbohydrate', 'Cholesterol'], 0, 'Peripheral surface par, integral buried.', 'Membrane'),
    Q('q25', 'Membrane fluidity ke liye kaun sa function zaroori NAHI?', ['Cell growth', 'Endocytosis', 'Secretion', 'Light reaction ki pigments'], 3, 'Fluidity: growth, junctions, secretion, endocytosis, division.', 'Membrane'),
    Q('q26', 'Active transport ka example:', ['Na⁺/K⁺ pump', 'Osmosis', 'Simple diffusion', 'Facilitated diffusion'], 0, 'ATP use hota hai.', 'Membrane'),
    Q('q27', 'Water ka diffusion membrane ke across:', ['Osmosis', 'Active transport', 'Endocytosis', 'Exocytosis'], 0, 'Osmosis.', 'Membrane'),
    Q('q28', 'Polar molecules lipid bilayer ko kaise paar karte hain?', ['Carrier protein se', 'Simple diffusion se', 'Kuch nahi chahiye', 'Hamesha ATP se'], 0, 'Facilitated diffusion (carrier proteins).', 'Membrane'),
    Q('q29', 'Algae ki cell wall me kya hai?', ['Cellulose, galactans, mannans, CaCO₃', 'Chitin', 'Peptidoglycan', 'Sirf lignin'], 0, 'NCERT 8.5.2.', 'Cell wall'),
    Q('q30', 'Middle lamella mainly:', ['Calcium pectate', 'Cellulose', 'Lignin', 'Chitin'], 0, 'Ca pectate.', 'Cell wall'),
    Q('q31', 'Secondary wall kahan bante hai?', ['Andar (membrane ki taraf)', 'Middle lamella ke bahar', 'Nucleus me', 'Vacuole me'], 0, 'Inner side.', 'Cell wall'),
    Q('q32', 'Plasmodesmata:', ['Neighbouring cells ke cytoplasm ko connect', 'Nucleus ke pores', 'Ribosome parts', 'Golgi cisternae'], 0, 'Wall + middle lamella traverse karte hain.', 'Cell wall'),
    Q('q33', 'Endomembrane system?', ['ER, Golgi, lysosomes, vacuoles', 'ER, mitochondria, Golgi', 'Golgi, chloroplast, lysosome', 'ER, ribosome, nucleus'], 0, 'E-G-L-V.', 'Endomembrane'),
    Q('q34', 'RER kis se continuous?', ['Nuclear outer membrane', 'Plasma membrane', 'Golgi cis face', 'Vacuole'], 0, 'NCERT: RER nucleus ke outer membrane se continuous.', 'ER'),
    Q('q35', 'SER ka kaam:', ['Protein synthesis', 'Lipid + steroid synthesis', 'Photosynthesis', 'DNA replication'], 1, 'SER lipid synthesis ki major site.', 'ER'),
    Q('q36', 'Golgi ka forming face kaunsa?', ['cis (convex)', 'trans (concave)', 'trans (convex)', 'cis (concave)'], 0, 'cis = forming = convex.', 'Golgi'),
    Q('q37', 'Golgi bodies kisne dekhe (1898)?', ['Camillo Golgi', 'Palade', 'Brown', 'Singer'], 0, 'Camillo Golgi.', 'Golgi'),
    Q('q38', 'Lysosomes kahan package hote hain?', ['Golgi apparatus', 'ER', 'Mitochondria', 'Nucleus'], 0, 'Golgi packaging.', 'Lysosome'),
    Q('q39', 'Lysosomal enzymes ka optimum pH:', ['Acidic', 'Neutral', 'Alkaline', 'pH 8.5'], 0, 'Hydrolases acidic pH par.', 'Lysosome'),
    Q('q40', 'Plant vacuole ki membrane:', ['Tonoplast', 'Plasmalemma', 'Thylakoid', 'Cristae'], 0, 'Tonoplast.', 'Vacuole'),
    Q('q41', 'Contractile vacuole kis me aur kis liye?', ['Amoeba; osmoregulation + excretion', 'Plants; photosynthesis', 'Bacteria; motility', 'RBC; storage'], 0, 'NCERT 8.5.3.4.', 'Vacuole'),
    Q('q42', 'Cristae ka function:', ['Surface area badhana', 'Protein synthesis', 'DNA store', 'Light trap'], 0, 'Inner membrane ke infoldings → enzymes ke liye zyada surface.', 'Mitochondria'),
    Q('q43', 'Mitochondrial matrix me kya hota hai?', ['Circular DNA + 70S ribosomes', 'Linear DNA + 80S ribosomes', 'Koi DNA nahi', 'Sirf RNA'], 0, 'NCERT 8.5.4.', 'Mitochondria'),
    Q('q44', 'Plastids kahan milte hain?', ['Plants aur euglenoids', 'Animals', 'Fungi', 'Bacteria'], 0, 'NCERT 8.5.5.', 'Plastids'),
    Q('q45', 'Aleuroplast kya store karta hai?', ['Proteins', 'Starch', 'Oils', 'Pigments'], 0, 'Aleuro = protein.', 'Plastids'),
    Q('q46', 'Chromoplast ke pigments:', ['Carotenoids (carotene, xanthophylls)', 'Chlorophyll a', 'Anthocyanin only', 'Melanin'], 0, 'Yellow/orange/red.', 'Plastids'),
    Q('q47', 'Thylakoids ke stacks ko kehte hain:', ['Grana', 'Stroma', 'Cristae', 'Cisternae'], 0, 'Grana (singular granum).', 'Plastids'),
    Q('q48', 'Chloroplast ke stroma me hota hai:', ['Enzymes + circular DNA + 70S ribosomes', 'Chlorophyll only', 'Linear DNA + 80S', 'Sirf RNA'], 0, 'NCERT 8.5.5.', 'Plastids'),
    Q('q49', 'Ribosomes sabse pehle kisne dekhe (1953)?', ['Palade', 'Golgi', 'Brown', 'Flemming'], 0, 'George Palade.', 'Ribosome'),
    Q('q50', 'Eukaryotic 80S ribosome ke subunits:', ['60S + 40S', '50S + 30S', '70S + 10S', '60S + 30S'], 0, '80S = 60S + 40S.', 'Ribosome'),
    Q('q51', 'S (Svedberg unit) ka matlab?', ['Sedimentation coefficient', 'Size of subunit', 'Speed of RNA', 'Synthesis rate'], 0, 'Sedimentation coefficient (density + size ka indirect measure).', 'Ribosome'),
    Q('q52', 'Cytoskeleton ke 3 parts:', ['Microtubules, microfilaments, intermediate filaments', 'Cilia, flagella, centriole', 'Actin, tubulin, myosin sirf', 'Chromatin, nucleolus, pore'], 0, 'NCERT 8.5.7.', 'Cytoskeleton'),
    Q('q53', 'Cilia/flagella ka axoneme arrangement:', ['9+2', '9+0', '9+1', '8+2'], 0, '9 doublets + 2 central.', 'Cilia'),
    Q('q54', 'Centriole ka arrangement:', ['9+0 triplets', '9+2 doublets', '9+2 triplets', '8+1'], 0, 'Cartwheel; 9 triplets.', 'Centrosome'),
    Q('q55', 'Axoneme me radial spokes kitne?', ['2', '9', '18', '20'], 1, 'Nine radial spokes.', 'Cilia'),
    Q('q56', 'Nuclear envelope ke beech perinuclear space:', ['10–50 nm', '1–2 µm', '0.5–1 µm', '100 nm'], 0, 'NCERT 8.5.10.', 'Nucleus'),
    Q('q57', 'Nuclear pores se kya jaata hai?', ['RNA aur protein dono directions me', 'Sirf DNA', 'Sirf lipids', 'ATP only'], 0, 'RNA + protein.', 'Nucleus'),
    Q('q58', 'Nucleolus ki site-of-function:', ['rRNA synthesis', 'Protein secretion', 'Lipid synthesis', 'Photosynthesis'], 0, 'rRNA.', 'Nucleus'),
    Q('q59', 'Centromere end ke bahut paas ho to chromosome:', ['Acrocentric', 'Metacentric', 'Telocentric', 'Sub-metacentric'], 0, 'Acrocentric.', 'Chromosome'),
    Q('q60', 'Satellite chromosome me kis wajah se?', ['Secondary constriction', 'Primary constriction', 'Kinetochore', 'Telomere'], 0, 'Non-staining secondary constriction.', 'Chromosome'),
    Q('q61', 'Chromatin ka composition:', ['DNA + histone + non-histone + RNA', 'DNA + lipid', 'RNA + histone only', 'DNA only'], 0, 'NCERT 8.5.10.', 'Nucleus'),
    Q('q62', 'Peroxisome H₂O₂ ko kis enzyme se todta hai?', ['Catalase', 'Lipase', 'Protease', 'Amylase'], 0, '[Extra] catalase.', 'Microbodies'),
    Q('q63', 'Glyoxysome kahan aur kya karta hai?', ['Germinating fatty seeds; lipid → sugar', 'RBC; haemoglobin', 'Bacteria; motility', 'Nucleus; rRNA'], 0, '[Extra] glyoxylate cycle.', 'Microbodies'),
    Q('q64', 'Kis organelle me DNA nahi hota?', ['Mitochondria', 'Chloroplast', 'Nucleus', 'Ribosome'], 3, 'Ribosome = RNA + protein.', 'Organelles'),
    Q('q65', 'Semi-autonomous organelles:', ['Mitochondria + chloroplast', 'ER + Golgi', 'Lysosome + vacuole', 'Ribosome + centrosome'], 0, 'Apna DNA + 70S ribosome + fission.', 'Organelles'),
    Q('q66', 'Mature nucleus-less cells:', ['Mammalian RBC + sieve tube cells', 'Neurons', 'Muscle cells', 'Hepatocytes'], 0, 'NCERT 8.5.10.', 'Nucleus'),
    Q('q67', 'Reductionist Biology ka matlab:', ['Physico-chemical approach', 'Behavioural approach', 'Taxonomic approach', 'Ecological approach'], 0, 'NCERT Unit 3 intro.', 'Intro')
  ];

  CH.ncertQs = [
    { q: '1. Which is not correct? (a) Robert Brown discovered the cell (b) Schleiden and Schwann formulated cell theory (c) Virchow: cells from pre-existing cells (d) Unicellular organism carries out life activities in single cell', a: '**(a)** — Robert Brown ne **nucleus** discover kiya, cell nahi.' },
    { q: '2. New cells generate from: (a) bacterial fermentation (b) regeneration of old cells (c) pre-existing cells (d) abiotic materials', a: '**(c) pre-existing cells.**' },
    { q: '3. Match: (a) Cristae (b) Cisternae (c) Thylakoids with (i) flat membranous sacs in stroma (ii) infoldings in mitochondria (iii) disc-shaped sacs in Golgi', a: '**(a)–(ii), (b)–(iii), (c)–(i).**' },
    { q: '4. Which is correct? (a) All cells have nucleus (b) Animal and plant cells both have well-defined cell wall (c) In prokaryotes, no membrane-bound organelles (d) Cells form de novo from abiotic materials', a: '**(c).**' },
    { q: '5. Mesosome kya hai? Functions batao.', a: 'Prokaryotes me **plasma membrane ke infoldings** (vesicles, tubules, lamellae). **Functions:** cell wall formation, DNA replication + daughter cells me distribution, respiration, secretion, surface area + enzyme content badhana.' },
    { q: '6. Neutral solutes membrane ke across kaise jaate hain? Polar molecules?', a: '**Neutral solutes** simple diffusion se (high → low). **Polar molecules** nonpolar bilayer paar nahi kar sakte → **carrier proteins (facilitated diffusion)**. Kuch ions/molecules **low → high** (active transport, ATP use, e.g. Na⁺/K⁺ pump).' },
    { q: '7. Do double-membrane organelles ke naam, characteristics, functions, labelled diagrams.', a: '**Mitochondria + chloroplast.** Mitochondria: outer + inner membrane (cristae), matrix; DNA, 70S ribosomes; **aerobic respiration/ATP**. Chloroplast: outer + inner membrane, stroma, thylakoids/grana, DNA, 70S; **photosynthesis**. Diagrams: **Fig 8.7 + Fig 8.8** (Diagrams tab).' },
    { q: '8. Prokaryotic cells ki characteristics?', a: 'Nucleus membrane-bound nahi (nucleoid, naked circular DNA + plasmids); no membrane-bound organelles (sirf 70S ribosomes); cell wall (mycoplasma ko chhodkar); glycocalyx-wall-membrane envelope; mesosome, inclusion bodies; chhote aur jaldi multiply.' },
    { q: '9. Multicellular organisms me division of labour samjhao.', a: 'Alag-alag cells alag functions ke liye specialised (RBC — O₂ transport, nerve cell — impulse, muscle — contraction, epithelial — protection). Cells → tissues → organs → organ systems; isse efficiency badhti hai. [Extra]' },
    { q: '10. Cell is the basic unit of life — discuss.', a: 'Unicellular organism independent existence + essential life functions karta hai; **cell se kam kuch independent living nahi de sakta**. Multicellular organisms cells aur cells ke products se bane; naye cells sirf pre-existing cells se (cell theory).' },
    { q: '11. Nuclear pores kya hain? Function?', a: 'Nuclear envelope ke **dono membranes ke fusion** se bane minute pores. **RNA aur protein molecules** nucleus ↔ cytoplasm dono directions me move karte hain.' },
    { q: '12. Lysosomes aur vacuoles — dono endomembrane, par functions alag. Comment.', a: '**Lysosomes:** Golgi me pack, hydrolytic enzymes (acidic pH), digest macromolecules. **Vacuoles:** tonoplast se ghire; water/sap/excretory products store, plant me 90% volume, ions gradient ke against, contractile (osmoregulation), food vacuoles.' },
    { q: '13. Nucleus aur centrosome ka structure (labelled diagram).', a: '**Nucleus:** envelope (2 membranes, perinuclear space 10–50 nm, pores), nucleoplasm, nucleolus (rRNA), chromatin; Fig 8.11. **Centrosome:** 2 centrioles perpendicular, pericentriolar material, 9 triplets (9+0), hub + radial spokes; basal body + spindle.' },
    { q: '14. Centromere kya hai? Chromosome classification? Diagram.', a: '**Centromere = primary constriction**; disc-shaped kinetochores uske sides par; 2 chromatids ko hold karta hai. **Types:** metacentric (middle), sub-metacentric, acrocentric (end ke paas), telocentric (terminal). **Fig 8.13** (Diagrams tab).' }
  ];


  CH.link = {
    intro: 'Is tab me 3 cheezein hain: (1) **ye chapter baaki chapters se kahan judta hai**, (2) **NCERT ki wo deep lines jo padhte waqt nazar se nikal jaati hain** par NEET statement-wale Qs me aati hain, (3) **Think-questions** jinke answer tumhe khud sochne chahiye (NCERT ne khud bhi kuch sawal chhode hain). [Extra] = NCERT text ke bahar.',
    chapters: [
      { emoji: '🧬', t: 'Ch 9 · Biomolecules', c: '34,197,94', pts: [
        'Membrane = **phospholipid (amphipathic: polar head + hydrophobic tails) + protein + cholesterol** — lipid aur protein ka structure Ch 9 se samjho.',
        '**Lysosomal hydrolases, catalase (peroxisome), recombinase-type enzymes** = proteins/enzymes — enzyme ka **optimum pH** (lysosome acidic) Ch 9 ka concept hai.',
        '**Ribosome = rRNA + protein**, **chromatin = DNA + histone + non-histone + RNA** — nucleic acid + protein dono Ch 9 me.',
        '**Cell wall:** cellulose, hemicellulose, pectin (polysaccharides); fungi me chitin [Extra]; **glycoprotein / glycolipid** (Golgi) = carbohydrate + protein/lipid.',
        'Unit 3 intro: **Reductionist biology = physico-chemical approach**, jisme **cell-free systems** se organic compounds aur unke molecular kaam dekhe jaate hain — Ch 9 isi approach ka example hai.'
      ] },
      { emoji: '🔄', t: 'Ch 10 · Cell Cycle and Cell Division', c: '56,189,248', pts: [
        '**Centrosome/centriole S phase me duplicate** hote hain; animal cell me **spindle apparatus** centrioles se.',
        '**Kinetochore** (centromere par disc-shaped) = spindle attachment; **centromere ki position** (meta/sub-meta/acro/telo) metaphase–anaphase me chromosome ki shape dikhati hai.',
        '**Chromatin → chromosome:** chromosomes sirf **dividing cells me visible**; interphase me loose chromatin. Prophase me **nucleolus + nuclear envelope + ER + Golgi gayab**, telophase me wapas.',
        '**Cytokinesis:** animal = furrow; plant = **cell plate** (Golgi/ER ke residual parts se); **mitochondria + plastids** daughter cells me distribute — isliye interphase me duplicate.',
        '**Plant cell me centriole nahi** — isliye plant cell me spindle bina centriole ke (anastral) banta hai.'
      ] },
      { emoji: '🌿', t: 'Ch 11 · Photosynthesis in Higher Plants', c: '34,197,94', pts: [
        '**Chloroplast** (Step 20) ka structure yahan kaam aata hai: **grana (thylakoids) = light reaction**, **stroma = Calvin cycle** (enzymes).',
        '**Thylakoid lumen me H⁺ accumulate** hota hai (chemiosmosis) — isliye lumen aur stroma alag compartments hain (NEET 2022 Ph-2 ne ye match pucha).',
        '**Pigments:** chlorophyll thylakoid membrane me; **carotenoids** (carotene, xanthophyll) chloroplast + chromoplast me; chromoplast = colour (flowers, fruits).',
        '**Mesophyll cells** me 20–40 chloroplasts (NCERT Ch 8) — leaf anatomy se jodo; chloroplast me **apna DNA + 70S ribosome** → kuch proteins khud banata hai.'
      ] },
      { emoji: '🔋', t: 'Ch 12 · Respiration in Plants', c: '245,158,11', pts: [
        '**Glycolysis cytoplasm** me; **Krebs cycle mitochondrial matrix** me; **ETS + ATP synthase inner membrane (cristae)** me.',
        '**Porins** = outer mitochondrial membrane ke bade pores (NEET 2022 Ph-2) [Extra]; **F₀–F₁ (oxysomes)** inner membrane par (NEET 2024 Re: F₁ particles ↔ mitochondria).',
        '**Prokaryotes me mitochondria nahi** → respiration enzymes **plasma membrane / mesosome** par (NEET 2014: "structures performing mitochondria function in bacteria = mesosomes").',
        '**Cristae = surface area ↑** → zyada ETS aur ATP synthase → zyada ATP.'
      ] },
      { emoji: '🧪', t: 'Class 12 · Molecular Basis of Inheritance', c: '139,92,246', pts: [
        '**Prokaryotic DNA = circular, naked (histone-free)**; eukaryotic = chromatin with **histones/nucleosomes** — Ch 8 ke chromatin se aage ka detail.',
        '**rRNA nucleolus me**; **ribosome = translation ki site**; **polysome** = ek mRNA par kai ribosomes — Ch 8 me seedha hai, Class 12 me translation.',
        '**Prokaryotes me nuclear membrane nahi** → transcription aur translation **saath-saath** ho sakte hain; eukaryotes me nucleus (transcription) aur cytoplasm (translation) alag [Extra].',
        '**Extranuclear inheritance:** mitochondria + chloroplast (aur plasmid) ke genes — Ch 8 me bataya ki unke paas **apna circular DNA** hai.',
        '**Plasmid** = bacterial transformation / **cloning vector** — NCERT Ch 8 ki ek hi line Biotechnology me poora chapter ban jaati hai.'
      ] },
      { emoji: '🦠', t: 'Ch 2 · Biological Classification (+ Plant Kingdom)', c: '236,72,153', pts: [
        '**Kingdom Monera** = bacteria, cyanobacteria, mycoplasma, archaebacteria — Ch 8 me prokaryotic cell ka structure.',
        '**Cell walls:** bacteria = peptidoglycan; fungi = chitin; plants = cellulose; diatoms/other protists [Extra] — Ch 2 me detail.',
        '**Euglenoids me plastids** (NCERT Ch 8 ki line) — Euglena ka Ch 2 se link; **fungal hyphae coenocytic** (multinucleate, Rhizopus).',
        '**Cyanobacteria:** chromatophores, gas vacuoles, heterocyst [Extra] — Ch 2/3 me photosynthetic prokaryotes.'
      ] },
      { emoji: '🌱', t: 'Transport / water relations (edition ke hisab se chapter number alag)', c: '244,63,94', pts: [
        '**Osmosis** = water ka diffusion (NCERT Ch 8 8.5.1); **plasmolysis** me **cell wall + plasma membrane + vacuole (tonoplast)** ka role.',
        '**Active transport pumps** (Na⁺/K⁺ pump; tonoplast ke ions against gradient) — yahin se transport ka concept shuru.',
        '**Plasmodesmata** = symplastic pathway (NEET 2010: effective transport pathway between adjacent cells) — Ch 8 8.5.2 me.',
        'NEET 2023 me "active transport" ka Q aaya jo is chapter ke membrane concept se hi solve hota hai.'
      ] },
      { emoji: '🧍', t: 'Animal / Human chapters (Ch 7, 15, 17, 18, Human Reproduction)', c: '56,189,248', pts: [
        '**Ch 7 Structural Organisation in Animals:** epithelial tissue, **cell junctions** (tight/adhering/gap), **microvilli** (Fig 8.3b me bhi) — cell ki shape function ke hisab se.',
        '**Ch 15 Body Fluids:** **RBC enucleate, biconcave, ~7 µm**; WBC amoeboid + **lysosomes** (phagocytosis); platelets.',
        '**Ch 17 Locomotion:** **microfilaments (actin) + myosin** muscle contraction; cilia/flagella ka 9+2 movement.',
        '**Ch 18 Neural:** **nerve cell** = longest cells me se (Fig 8.1); neuron me **G₀ (Ch 10)**.',
        '**Human Reproduction (XII):** **sperm** = flagellum (9+2) + **mitochondria** (middle piece) + **acrosome** (Golgi se bana) [Extra].'
      ] },
      { emoji: '🔬', t: 'Ch 6 · Anatomy of Flowering Plants (aur plant tissues)', c: '245,158,11', pts: [
        '**Sieve tube cells = enucleate** (NEET 2021) par companion cell ke through zinda; **tracheid = elongated dead cell** (Fig 8.1).',
        '**Meristems** (apical + lateral cambium) = jahan cells hamesha divide hote hain (Ch 10 ka link).',
        '**Secondary wall + lignin** = xylem fibres/vessels ki strength — Ch 8 ke primary/secondary wall ka application.'
      ] }
    ],

    hidden: [
      { t: '"Cells AND PRODUCTS of cells"', nc: 'Cell theory (i): "all living organisms are composed of cells and products of cells." Schwann ki hypothesis bhi: bodies of animals and plants are composed of cells and products of cells.', why: 'Statement-based Q me "sirf cells" likha ho to wo adhoora hai. Hair, cuticle, cell wall, mucus = cell ke products.' },
      { t: 'Plasma membrane aur cell wall — Schwann ka sach', nc: 'Schwann (1839) ne animal cells me **thin outer layer** (aaj ka plasma membrane) bataya; plant tissues dekh ke kaha: **cell wall plant cells ka unique character** hai.', why: 'Option me "Schwann ne cell wall ko animal cells ka character bataya" = galat.' },
      { t: 'Cell theory ki kamzori', nc: '"This theory however did not explain how new cells were formed." Virchow ne **modified hypothesis to give the cell theory a final shape**.', why: 'Q: "Cell theory ko final shape kisne di?" → Virchow, Schleiden/Schwann nahi.' },
      { t: 'Cytoplasm ka matlab', nc: '"A semi-fluid matrix called cytoplasm occupies the volume of the cell... main arena of cellular activities in both plant and animal cells" (Q 2010: "main arena" = cytoplasm).', why: 'Nucleus/organelle ko "main arena" mat chuno — NCERT ka word **cytoplasm** hai.' },
      { t: 'Ribosome — 4 jagah milte hain', nc: '"Ribosomes are found not only in cytoplasm but also within the two organelles — chloroplasts, mitochondria — and on rough ER." (8.5.10: nuclear envelope ke outer membrane par bhi.)', why: '"Organelle within organelle" aur "non-membrane organelle in both pro/eukaryote" dono isi se bante hain.' },
      { t: 'Centrosome: "animal cells" vs centriole: "almost all plant cells me nahi"', nc: '8.3: "Animal cells contain another non-membrane-bound organelle called centrosome." 8.5: "centrioles which are absent in almost all plant cells".', why: '"Absent in all plant cells" likha option = overstated (NCERT me "almost").' },
      { t: 'Do alag sizes — text vs figure', nc: 'Text: Mycoplasma 0.3 µm, bacteria 3–5 µm. Fig 8.2: typical bacteria 1–2 µm, PPLO ≈ 0.1 µm, viruses 0.02–0.2 µm, typical eukaryotic cell 10–20 µm.', why: 'PYQ 2020 Covid: PPLO = 0.1 µm (figure se). Hamesha option ke andar relative order dekho.' },
      { t: 'Plasmid ka dusra kaam', nc: '"In higher classes you will learn that this plasmid DNA is used to monitor bacterial transformation with foreign DNA."', why: 'Plasmid = antibiotic resistance **aur** transformation/vector — NEET XII link.' },
      { t: 'Cell envelope = "single protective unit"', nc: '"Although each layer of the envelope performs distinct function, they act together as a single protective unit." Glycocalyx **differs in composition and thickness**.', why: 'Statement: "teeno layers alag-alag kaam karti hain, aapas me related nahi" = galat.' },
      { t: 'Pili ki cheez protein', nc: 'Pili = "elongated tubular structures made of a **special protein**"; fimbriae = "small bristle-like fibres"; filament = longest part of flagellum.', why: 'Matching Q: pili = tubular; fimbriae = bristle-like; dono motility me nahi.' },
      { t: 'Prokaryotic ribosome — plasma membrane se associated', nc: '"In prokaryotes, ribosomes are associated with the plasma membrane of the cell. About 15 nm by 20 nm."', why: 'Eukaryote me free/RER; prokaryote me **membrane-associated**. Size line kabhi-kabhi pooch lete hain.' },
      { t: 'Inclusion bodies — "unique in prokaryotes"', nc: '"Prokaryotes have something unique in the form of inclusions" (phosphate granules, cyanophycean granules, glycogen granules); gas vacuoles in BGA + purple + green photosynthetic bacteria.', why: 'Polysome / ribosome inclusion body nahi (NEET 2015).' },
      { t: 'RBC membrane ke %', nc: '"In human beings, the membrane of the erythrocyte has approximately 52 per cent protein and 40 per cent lipids."', why: 'NEET 2026 (cancelled) statement me "52% protein" sahi tha. Baaki bacha hissa (carbohydrate etc.) NCERT exact nahi bolta.' },
      { t: 'Lipid tails — "saturated hydrocarbons"', nc: '"This ensures that the nonpolar tail of saturated hydrocarbons is protected from the aqueous environment."', why: 'Tails nonpolar/hydrophobic hain; heads polar/hydrophilic. NEET 2026 statement D isi line se.' },
      { t: 'Fluidity ki definition', nc: '"The quasi-fluid nature of lipid enables lateral movement of proteins within the overall bilayer. This ability to move within the membrane is measured as its fluidity."', why: 'Fluidity = **lateral movement of proteins** ki ability. Importance: growth, junctions, secretion, endocytosis, cell division.' },
      { t: 'Passive transport ka NCERT wording', nc: '"Many molecules can move **briefly** across the membrane without any requirement of energy" aur "Movement of water by diffusion is called osmosis."', why: 'Osmosis = water ka **diffusion**. Polar molecules ke liye **carrier protein** (facilitated).' },
      { t: 'Cell wall sirf protection nahi', nc: 'Cell wall "gives shape, protects from mechanical damage and infection, **helps in cell-to-cell interaction** and provides **barrier to undesirable macromolecules**." Primary wall "capable of growth which gradually diminishes".', why: 'Multiple-function statement Qs me "cell-to-cell interaction" wala point miss ho jaata hai.' },
      { t: 'Endomembrane ka reason', nc: '"Many of these are considered together as an endomembrane system **because their functions are coordinated**." Mitochondria, chloroplast, peroxisomes ke functions "not coordinated".', why: 'Reason-based Q: "kyun?" → functions **coordinated**. Peroxisomes ka naam yahin aata hai.' },
      { t: 'ER ke do compartments', nc: '"ER divides the intracellular space into two distinct compartments — luminal (inside ER) and extra luminal (cytoplasm)." RER "continuous with the outer membrane of the nucleus."', why: 'Luminal/extra-luminal wording Assertion-Reason me aa sakta hai.' },
      { t: 'ER ka summary wala kaam', nc: 'NCERT Summary: "ER helps in the transport of substances, synthesis of proteins, lipoproteins and glycogen."', why: 'Chapter ke ant ki Summary se bhi Qs bante hain — lipoprotein + glycogen yaad rakho [Summary line].' },
      { t: 'Golgi — dono face "entirely different but interconnected"', nc: '"The cis and the trans faces of the organelle are entirely different, but interconnected." Vesicles ER se **cis** face par fuse hote hain; proteins **trans** face se release.', why: 'NEET 2024 (2 baar!) aur NEET 2025 (A-R) — in lines se. "Identical faces" = galat; "released from cis face" = galat.' },
      { t: 'Lysosome ka formation', nc: '"These are membrane bound vesicular structures **formed by the process of packaging in the golgi apparatus**." Hydrolases (lipases, proteases, carbohydrases) **optimally active at acidic pH**; digest carbohydrates, proteins, lipids **and nucleic acids**.', why: 'NEET 2019, 2022 Ph-2, 2016-II — teeno isi paragraph se.' },
      { t: 'Tonoplast ka active transport', nc: '"In plants, the tonoplast facilitates the transport of a number of ions and other materials **against concentration gradients** into the vacuole."', why: 'Vacuole me concentration cytoplasm se zyada kyun? → tonoplast pumps.' },
      { t: 'Mitochondria: stain ke bina nahi dikhte', nc: '"Unless specifically stained, not easily visible under the microscope." Number = physiological activity; "two membranes have their own specific enzymes"; "mitochondria divide by fission".', why: 'NEET 2019: ETS enzymes **inner membrane** me; outer membrane continuous limiting boundary.' },
      { t: 'Plastids sirf plants + euglenoids', nc: '"Plastids are found in all plant cells and in euglenoides." Chloroplast number 1 (Chlamydomonas) to 20–40 (mesophyll); inner membrane "relatively less permeable"; chloroplast ribosomes (70S) "smaller" than cytoplasmic (80S).', why: 'NEET 2024: statement "mito inner membrane less permeable than chloroplast" = galat. Plastid ka kisi animal me hona = galat.' },
      { t: 'Svedberg unit ka asli matlab', nc: '"S stands for sedimentation coefficient; it is **indirectly a measure of density and size**." "Both 70S and 80S are composed of two subunits."', why: 'NEET 2025 ke ribosome statements (B + C) isi se. D/E me 20S/30S jaise galat subunits aate hain.' },
      { t: 'Cilia: 9 radial spokes', nc: 'Central tubules connected by bridges, enclosed by **central sheath**, which is connected to **one tubule of each peripheral doublet** by a radial spoke. "Thus there are **nine** radial spokes." Prokaryotic flagella "structurally different".', why: 'Count-based Q: spokes = 9; microtubules = 9×2 + 2 = 20.' },
      { t: 'Centriole: triplets + hub', nc: 'Nine evenly spaced peripheral fibrils of tubulin, each a **triplet**; adjacent triplets **linked**; central part of proximal region = **hub**, connected to triplets by **radial spokes made of protein**.', why: 'NEET 2024: "cartwheel pattern" ↔ centriole. 9+0, not 9+2.' },
      { t: 'Nucleus: "erythrocytes of MANY mammals"', nc: '"Some mature cells even lack nucleus, e.g., erythrocytes of **many mammals** and sieve tube cells of vascular plants." Outer nuclear membrane bears ribosomes; pores formed by **fusion** of two membranes.', why: 'NCERT khud poochta hai: "Would you consider these cells as living?" (Think section dekho).' },
      { t: 'Nucleolus ke baare me 3 lines', nc: '"Content of nucleolus is continuous with the rest of nucleoplasm as it is **not a membrane bound structure**." Site of active rRNA synthesis; **larger and more numerous** in cells actively carrying out protein synthesis.', why: 'NEET 2018 + 2026 (cancelled) + 2024 match + 2020 Covid — sabse zyada repeat hone wali line.' },
      { t: 'Chromosome sirf dividing cells me', nc: '"Every chromosome (**visible only in dividing cells**) has a primary constriction (centromere) on the sides of which disc-shaped kinetochores." A human cell: ~2 m DNA, 46 chromosomes.', why: '"Interphase me chromosomes dikhte hain" = galat (chromatin dikhta hai).' },
      { t: 'Satellite kahan se', nc: '"Sometimes a few chromosomes have **non-staining secondary constrictions at a constant location**. This gives the appearance of a small fragment called the satellite."', why: 'NEET 2024: Satellite ↔ chromosome. Primary constriction = centromere; secondary = satellite wali.' },
      { t: 'Summary ki hidden lines', nc: 'Summary: "Mitochondria help in **oxidative phosphorylation**"; "grana = **light reactions**, stroma = **dark reactions**"; "Centrosome and centriole form the **basal body** of cilia and flagella"; "Nucleus ... plays a major role in **heredity**".', why: 'Summary line ko ignore mat karo — "NCERT summary" se bhi direct statements bante hain.' },
      { t: 'Unit 3 intro (Ch 8 se pehle ka page)', nc: '"Cell theory also created a sense of mystery... the requirement of **integrity of cellular organisation** for living phenomena." **Reductionist Biology** = physico-chemical approach, cell-free systems.', why: 'NEET 2025 ne seedha yahin se pucha (Reductionist Biology).' },
      { t: 'Fig 8.3 ke labels — sirf figure me', nc: 'Plant cell: plasmodesmata, middle lamella, large vacuole, chloroplast. Animal cell: microvilli, centriole. Dono me peroxisome, lysosome, Golgi, ER, mitochondria.', why: 'Figure-based Q me "kaun sa label plant cell me nahi hota" — in labels ko pehchano.' }
    ],

    think: [
      { q: 'NCERT poochta hai: kin organisms me ek cell me ek se zyada nucleus hote hain?', a: '**Paramecium** (macro + micronucleus), **skeletal muscle fibres**, **Rhizopus / fungal hyphae (coenocytic)**, **Vaucheria**, **coconut ka liquid endosperm (syncytium)**.' },
      { q: 'NCERT poochta hai: nucleus-less mature cells (mammalian RBC, sieve tube) ko "living" maanoge?', a: 'Dono **metabolically active** hain (RBC me anaerobic glycolysis; sieve tube cell companion cell ki madad se), par **divide nahi kar sakte / protein nahi bana sakte** — isliye "adhoori" life. Ye NCERT 8.1 ka point jodta hai: **complete cell structure ke bina independent living nahi**.' },
      { q: 'Prokaryotes ke paas ER nahi, to unke proteins kahan bante hain?', a: 'Free **70S ribosomes** (aur plasma membrane se associated ribosomes) par. **Koi nuclear membrane nahi**, isliye transcription + translation ek hi compartment me saath chal sakte hain [Extra].' },
      { q: 'Lysosome ke andar ke enzymes cell ko kyun nahi khate?', a: 'Enzymes **acidic pH** par hi active hote hain aur **membrane** ke andar band hain; leak ho bhi jayein to cytoplasm ka pH neutral-ish hota hai → inactive (NEET 2022 Ph-2). Bahut zyada burst = **autolysis**.' },
      { q: 'Kin cells me RER zyada aur kin me SER zyada milega?', a: '**RER** — protein secrete karne wale cells (enzyme/antibody banane wale). **SER** — steroid hormone banane wale cells (adrenal cortex, testis/ovary) aur lipid synthesis wale. NCERT: RER protein synthesis & secretion wale cells me; SER lipid/steroid.' },
      { q: 'Golgi hamesha ER ke paas kyun?', a: 'ER ke vesicles **cis face** se fuse hote hain, phir modify hoke **trans face** se nikalte hain — paas hone se transport fast. NCERT yahi line likhta hai.' },
      { q: 'Mitochondria aur chloroplast "independent cell" kyun nahi maane jaate?', a: 'Apna DNA + 70S ribosome hone ke bawajood **kai proteins nuclear genes** se aate hain aur ye cell ke bahar survive/replicate nahi karte → **semi-autonomous** (NEET 2016-I).' },
      { q: 'Plant cell me large central vacuole ka faida?', a: '**Turgor/osmoregulation**, storage, waste, ions ka concentrate hona (tonoplast pumps). Animal cell me ye role dusre mechanisms ka hai [Extra].' },
      { q: 'Cristae kam ho gaye to kya hoga?', a: 'Inner membrane ka **surface area kam → ETS/ATP synthase kam → ATP kam**. Isiliye active cells (muscle, liver) me mitochondria aur cristae zyada.' },
      { q: 'Mature RBC me mitochondria kyun nahi, ye fayda kaise?', a: 'RBC jo O₂ carry karta hai usko khud use na kare — energy **anaerobic glycolysis** se leta hai; jagah haemoglobin ke liye bachti hai [Extra].' },
      { q: 'Cell wall ke bina plant cell ka kya hota?', a: 'Hypotonic medium me **burst** (osmotic stress), shape/rigidity nahi, infection se protection kam. NCERT: wall = shape + protection + cell-to-cell interaction.' },
      { q: 'Prokaryotic flagella aur eukaryotic flagella me kya farak?', a: 'Prokaryotic = **filament + hook + basal body**, cell wall se; eukaryotic = **9+2 axoneme** (microtubules), plasma membrane se ghira, basal body se. NCERT: "structurally different".' },
      { q: 'Cilia aur flagella me 9+2 hai to centriole me 9+0 kyun? Dono basal body ka kaam kaise karte hain?', a: 'Basal body = **centriole jaisa** (9 triplets, 9+0) — usse **9+2 axoneme grow** hota hai (centre ke 2 tubules cilium ke andar banta hai). Isliye "centrioles form the basal body of cilia/flagella".' }
    ],

    wow: [
      'Ek **single human cell** me ≈ **2 metre** lamba DNA hota hai — nucleus (microns) me **histones** ki wajah se pack.',
      '**Ostrich egg** = sabse bada single cell; **Mycoplasma (≈ 0.3 µm)** sabse chhota — **10 lakh se zyada Mycoplasma** ek ostrich egg ke volume me [Extra, dimensional estimate].',
      '**Mitochondria + chloroplast ka circular DNA + 70S ribosome** → ye organelles kabhi free-living bacteria jaise the (**endosymbiotic theory**) [Extra].',
      'Mammalian **RBC nucleus aur mitochondria kho deta hai** — saari jagah haemoglobin ke liye.',
      '**Human motor neuron ke axon ~1 metre** tak lambe ho sakte hain — NCERT ke "nerve cell = longest" ka asli matlab.',
      '**E. coli** ideal condition me har **20 min** me divide — isliye prokaryotes "multiply more rapidly" (NCERT).',
      '**Lysosome = "suicidal bag"** — tadpole ki tail ka gayab hona lysosomal enzymes/apoptosis se hota hai [Extra].',
      '**Catalase** (peroxisome) bahut tez enzymes me se ek hai — H₂O₂ ko turant H₂O + O₂ me tod deta hai [Extra].',
      '**Hooke ne "cell" naam cork ke khali chhote kamre dekh kar rakha** (monks ke kamre = cells) — wo **dead cells ki walls** thi [Extra].',
      'Bacterial **plasmid** antibiotic resistance ek bacteria se dusre me pahuncha sakta hai — isliye antibiotic ka galat/adhoora use dangerous hai [Extra].',
      '**Acetabularia** (single-cell alga) me Hammerling ke experiment ne dikhaya ki **nucleus** hi cell ke characters control karta hai — NCERT summary: nucleus controls organelle activities + heredity [Extra].'
    ]
  };

  window.NCERT_CHAPTERS.push(CH);
})();
