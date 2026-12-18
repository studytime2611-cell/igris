/* IGRIS — NCERT Lab : Biology Class 11 · Chapter 17 — Breathing and Exchange of Gases
 * Data only. Engine: ncert.js. Add a new chapter = copy this file's shape, push to window.NCERT_CHAPTERS.
 * Figures are cropped from the NCERT chapter PDF (personal study use) -> /ncert/fig17-*.jpg
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-11-17',
    subject: 'Biology',
    cls: 'XI',
    no: 17,
    unit: 'Human Physiology',
    title: 'Breathing and Exchange of Gases',
    emoji: '🫁',
    c: '56,189,248',
    lead: 'Cell ko O₂ chahiye, CO₂ bahar jaani chahiye. Ye chapter batata hai ye exchange kahan, kaise aur kitni matra me hota hai. Numbers + diagrams + ek-line facts = NEET ke direct marks.',
    weight: 'Coaching sites ke hisab se har saal ~2–4 Qs (unofficial estimate). Transport of gases + lung volumes sabse zyada.',

    /* ------------------------------------------------------------ LEARN */
    steps: [
      {
        id: 's1', c: '244,63,94', emoji: '🔥', t: 'Step 1 · Breathing kyun? (Big picture)',
        body: [
          'Cells glucose jaise nutrients ko **indirectly** O₂ se todte hain → energy milti hai.',
          'Is catabolism me **CO₂ (harmful)** banti hai → use bahar nikalna zaroori.',
          '**Breathing** (common naam: respiration) = atmosphere ki O₂ ka cells ki CO₂ se exchange.',
          'Chest par haath rakho — up-down hona = breathing.'
        ],
        key: ['O₂ in', 'CO₂ out', 'Breathing = exchange'],
        trick: 'Breathing = bahar ka kaam (lungs). Cellular respiration = andar ka kaam (cells, Chapter 14).',
        alert: 'NCERT breathing ko "commonly known as respiration" kehta hai — par cellular respiration alag step (v) hai.'
      },
      {
        id: 's2', c: '245,158,11', emoji: '🐛', t: 'Step 2 · Alag-alag animals, alag-alag organs',
        body: [
          '**Sponges, coelenterates, flatworms** → pure body surface par **simple diffusion**.',
          '**Earthworm** → **moist cuticle**.',
          '**Insects** → **tracheal tubes** ka network (air seedha body ke andar).',
          '**Aquatic arthropods & molluscs** → **gills** (vascularised structures).',
          '**Terrestrial forms** → **lungs** (vascularised bags).',
          'Vertebrates: **fishes → gills**; **reptiles, birds, mammals → lungs**; **amphibians (frog) → lungs + moist skin**.'
        ],
        key: ['Insects: trachea', 'Fish: gills', 'Frog: skin + lungs'],
        trick: 'Habitat + organisation level decide karta hai mechanism.',
        alert: 'Insects me O₂ blood/body fluid se nahi, tracheal tubes se seedha tissues tak jaati hai (PYQ 2006 yahin se).'
      },
      {
        id: 's3', c: '34,197,94', emoji: '🧭', t: 'Step 3 · Human respiratory system — Path of air',
        fig: 'f1',
        body: [
          '**External nostrils → nasal chamber → pharynx** (food + air ka common passage).',
          'Pharynx → **larynx** (cartilaginous box = **sound box**). Swallowing ke time **glottis** ko **epiglottis** (thin elastic cartilaginous flap) dhak deta hai → food larynx me nahi jaata.',
          '**Trachea** = straight tube, mid-thoracic cavity tak; **5th thoracic vertebra** ke level par **right + left primary bronchi** me baat jaati hai.',
          'Bronchi → **secondary → tertiary bronchi → bronchioles → very thin terminal bronchioles**.',
          'Trachea, primary/secondary/tertiary bronchi aur initial bronchioles = **incomplete cartilaginous rings** se supported.',
          'Har terminal bronchiole → bahut saare **alveoli** (very thin, irregular-walled, vascularised bag-like).',
          'Bronchi + bronchioles + alveoli ka branching network = **lungs**. Do lungs, **double-layered pleura**, beech me **pleural fluid** (friction kam).',
          '**Outer pleura** → thoracic lining se contact; **inner pleura** → lung surface se contact.'
        ],
        key: ['5th thoracic vertebra', 'Incomplete rings', 'Double pleura'],
        trick: 'Path yaad karo: "Nana Ne Pyaaz Liya, Tel Bhi Barabar Tha Accha" = Nostril, Nasal chamber, Pharynx, Larynx, Trachea, Bronchi, Bronchioles, Terminal bronchioles, Alveoli.',
        alert: 'Rings COMPLETE nahi, INCOMPLETE hoti hain. Aur alveoli tak rings nahi jaati — sirf initial bronchioles tak.'
      },
      {
        id: 's4', c: '56,189,248', emoji: '⚙️', t: 'Step 4 · Conducting part vs Exchange part',
        body: [
          '**Conducting part** = external nostrils se **terminal bronchioles** tak.',
          'Iske 4 kaam: (1) air ko alveoli tak **transport**, (2) **foreign particles clear**, (3) **humidify**, (4) **body temperature** tak laana.',
          '**Exchange (respiratory) part** = **alveoli + unke ducts** → yahin O₂ aur CO₂ ka actual diffusion (blood ↔ atmospheric air).'
        ],
        key: ['Conducting: nostril → terminal bronchiole', 'Exchange: alveoli'],
        trick: 'Conducting = "Clean, Cool/Warm, Convey" — saaf, garam/nam, pahunchao.',
        alert: 'Terminal bronchiole conducting part me aata hai, exchange part me nahi.'
      },
      {
        id: 's5', c: '139,92,246', emoji: '📦', t: 'Step 5 · Thorax = air-tight box + Respiration ke 5 steps',
        body: [
          'Lungs **thoracic chamber** me hain jo **anatomically air-tight** hai.',
          'Thorax ki boundary: **dorsally vertebral column**, **ventrally sternum**, **laterally ribs**, **neeche dome-shaped diaphragm**.',
          'Thorax ka volume badla → lungs (pulmonary) ka volume bhi badalta hai. Hum **pulmonary volume ko seedha change nahi kar sakte** — isliye ye arrangement breathing ke liye essential hai.',
          '**Respiration ke 5 steps:** (i) Breathing/pulmonary ventilation → (ii) Alveolar membrane par diffusion → (iii) Blood se transport → (iv) Blood ↔ tissues diffusion → (v) Cells me O₂ ka use + CO₂ release (cellular respiration).'
        ],
        key: ['Air-tight thorax', '5 steps in sequence'],
        trick: 'Sequence: Ventilation → Diffusion → Transport → Diffusion → Utilisation (V-D-T-D-U).',
        alert: 'Sequence wale Qs me steps ulte karke options banate hain. Transport (iii) hamesha 2 diffusions ke beech.'
      },
      {
        id: 's6', c: '236,72,153', emoji: '🔄', t: 'Step 6 · Mechanism of breathing (Inspiration / Expiration)',
        fig: 'f2',
        body: [
          'Air ka move hona = lungs aur atmosphere ke beech **pressure gradient**.',
          '**Inspiration** tab hota hai jab **intra-pulmonary pressure < atmospheric pressure** (lungs me negative pressure).',
          '**Expiration** tab jab **intra-pulmonary pressure > atmospheric pressure**.',
          '**Inspiration:** diaphragm **contract** → thoracic volume ↑ (**antero-posterior axis**). External intercostals **contract** → ribs + sternum upar → volume ↑ (**dorso-ventral axis**). Pulmonary volume ↑ → pressure ↓ → air andar.',
          '**Expiration:** diaphragm + intercostals **relax** → diaphragm aur sternum normal position → volume ↓ → pressure slightly **atmospheric se upar** → air bahar.',
          'Zyada zor se breathing = **abdominal muscles** ki extra help.',
          'Healthy human = **12–16 baar/minute**. Volume measure karne ka instrument = **spirometer** (clinical assessment).'
        ],
        key: ['Diaphragm contracts', 'Ext. intercostals lift ribs', '12–16/min', 'Spirometer'],
        trick: 'Inspiration = "Diaphragm DOWN, Ribs UP, Pressure DOWN". Expiration = sab ulta.',
        alert: 'Diaphragm = antero-posterior axis, external intercostals = dorso-ventral axis. Yahi swap karke Q aata hai.'
      },
      {
        id: 's7', c: '45,212,191', emoji: '🧪', t: 'Step 7 · Respiratory volumes & capacities',
        body: [
          '**TV** (Tidal Volume): normal breath me andar/bahar jaane wali air ≈ **500 mL** → ek minute me ≈ **6000–8000 mL**.',
          '**IRV**: forcible inspiration se **extra** andar = **2500–3000 mL**.',
          '**ERV**: forcible expiration se **extra** bahar = **1000–1100 mL**.',
          '**RV** (Residual Volume): forcible expiration ke baad bhi lungs me bachi air = **1100–1200 mL**.',
          '**IC** = TV + IRV · **EC** = TV + ERV · **FRC** = ERV + RV · **VC** = ERV + TV + IRV · **TLC** = VC + RV = RV + ERV + TV + IRV.',
          'Example (TV 500, IRV 3000, ERV 1100, RV 1200): IC = 3500, EC = 1600, FRC = 2300, VC = 4600, TLC = 5800 mL.'
        ],
        key: ['TV 500', 'IRV 2500–3000', 'ERV 1000–1100', 'RV 1100–1200'],
        trick: 'Jis capacity me "R" (Residual) nahi hai wo bahar nikal sakte ho: IC, EC, VC. Jisme RV hai (FRC, TLC) wo lungs me hamesha rehti hai.',
        alert: 'VC me RV nahi hota. TLC = VC + RV. FRC = ERV + RV (TV nahi!).'
      },
      {
        id: 's8', c: '251,146,60', emoji: '↔️', t: 'Step 8 · Exchange of gases (alveoli + tissues)',
        fig: 'f3',
        body: [
          '**Primary site = alveoli.** Blood aur tissues ke beech bhi exchange hota hai.',
          'Dono jagah **simple diffusion** — mainly **pressure/concentration gradient** se.',
          'Diffusion rate ko 3 cheezein affect karti hain: **partial pressure gradient**, **gas ki solubility**, **membrane ki thickness**.',
          '**Partial pressure** = mixture me ek gas ka pressure (pO₂, pCO₂).',
          'O₂ gradient: **alveoli → blood → tissues**. CO₂ gradient ulta: **tissues → blood → alveoli**.',
          '**CO₂ ki solubility O₂ se 20–25 guna** zyada → per unit pressure difference CO₂ bahut zyada diffuse hoti hai.',
          '**Diffusion membrane = 3 layers:** (1) alveoli ka thin **squamous epithelium**, (2) alveolar capillaries ka **endothelium**, (3) beech ka **basement substance**. Total thickness **1 mm se bhi kam**.'
        ],
        key: ['Simple diffusion', 'CO₂ solubility 20–25×', '3 layers', '< 1 mm'],
        trick: 'Diffusion ko fast banane wale 3: Gradient bada, Solubility zyada, Membrane patla.',
        alert: 'CO₂ ka gradient sirf ~5 mm Hg (45 vs 40) hai phir bhi easily diffuse hoti hai — wajah high solubility, bada gradient nahi.',
        fig2: 'f4'
      },
      {
        id: 's9', c: '244,63,94', emoji: '🩸', t: 'Step 9 · Transport of O₂ (Haemoglobin + ODC)',
        fig: 'f5',
        body: [
          'Blood hi transport medium. **~97% O₂ RBCs** me, baaki **~3% plasma me dissolved**.',
          '**Haemoglobin (Hb)** = RBC ka red, **iron-containing** pigment. O₂ se **reversible** bind → **oxyhaemoglobin**.',
          'Ek Hb molecule max **4 O₂** le sakta hai.',
          'Binding mainly **pO₂** par depend; **pCO₂, H⁺ concentration, temperature** bhi interfere karte hain.',
          'Graph (% saturation vs pO₂) = **sigmoid** curve = **Oxygen Dissociation Curve (ODC)**.',
          '**Alveoli:** high pO₂, low pCO₂, low H⁺, lower temp → **oxyhaemoglobin banta hai**.',
          '**Tissues:** low pO₂, high pCO₂, high H⁺, higher temp → **O₂ dissociate hoti hai**.',
          '**100 mL oxygenated blood ≈ 5 mL O₂** tissues ko deta hai (normal conditions).'
        ],
        key: ['97% RBC + 3% plasma', '4 O₂ per Hb', 'Sigmoid ODC', '5 mL / 100 mL'],
        trick: 'Lungs me Hb ko O₂ "pakadne" ka mahaul (thanda, kam CO₂/H⁺, zyada O₂). Tissues me "chhodne" ka mahaul (garam, zyada CO₂/H⁺, kam O₂).',
        alert: 'ODC sigmoid (S-shaped) hai, hyperbola nahi. Alveoli = binding, tissues = dissociation.'
      },
      {
        id: 's10', c: '34,197,94', emoji: '💨', t: 'Step 10 · Transport of CO₂ (3 routes)',
        body: [
          '**~70% → bicarbonate (HCO₃⁻)** ke roop me.',
          '**~20–25% → RBC me Hb ke saath = carbamino-haemoglobin**.',
          '**~7% → plasma me dissolved**.',
          'Carbamino binding **pCO₂** se related; **pO₂ major factor**: tissues (pCO₂ high, pO₂ low) → zyada CO₂ binding; alveoli (pCO₂ low, pO₂ high) → CO₂ dissociate.',
          'RBC me **carbonic anhydrase** bahut zyada; plasma me bahut kam. Reaction **dono directions** me: CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺.',
          '**Tissue site** (pCO₂ high) → CO₂ blood me jaati hai → HCO₃⁻ + H⁺ banta hai.',
          '**Alveolar site** (pCO₂ low) → reaction ulti → CO₂ + H₂O → CO₂ bahar.',
          '**100 mL deoxygenated blood ≈ 4 mL CO₂** alveoli ko deta hai.'
        ],
        key: ['70% HCO₃⁻', '20–25% carbamino-Hb', '7% dissolved', '4 mL / 100 mL'],
        trick: '"7-20-70" yaad rakho: 7 plasma · 20–25 Hb · 70 bicarbonate (sabse bada hissa).',
        alert: 'Bulk of CO₂ = bicarbonate (NEET 2014, Mains 2011). RBC sirf 20–25% CO₂ carry karte hain (NEET 2010).'
      },
      {
        id: 's11', c: '139,92,246', emoji: '🧠', t: 'Step 11 · Regulation of respiration (Neural control)',
        body: [
          'Neural system respiratory rhythm ko tissues ki demand ke hisab se maintain/moderate karta hai.',
          '**Respiratory rhythm centre** = **medulla** me; primarily responsible.',
          '**Pneumotaxic centre** = **pons** me; rhythm centre ko moderate karta hai; signal se **inspiration ki duration kam** → respiratory rate badal sakta hai.',
          '**Chemosensitive area** = rhythm centre ke **adjacent**; **CO₂ aur H⁺** ke liye highly sensitive. In ke badhne par activate → rhythm centre ko signal → CO₂/H⁺ eliminate.',
          '**Aortic arch + carotid artery** ke receptors bhi CO₂/H⁺ changes sense karke rhythm centre ko signal bhejte hain.',
          '**O₂ ka role quite insignificant.**'
        ],
        key: ['Rhythm centre: medulla', 'Pneumotaxic: pons', 'CO₂ & H⁺ drive', 'O₂ insignificant'],
        trick: 'M = Main (Medulla = main rhythm). P = Pons = Pneumotaxic = Pace-modifier (inspiration chhota).',
        alert: 'Breathing ka main trigger CO₂/H⁺ hai, O₂ nahi.'
      },
      {
        id: 's12', c: '245,158,11', emoji: '🚬', t: 'Step 12 · Disorders of respiratory system',
        body: [
          '**Asthma:** breathing me difficulty, **wheezing**; cause = **bronchi aur bronchioles ki inflammation**.',
          '**Emphysema:** chronic disorder; **alveolar walls damage** → **respiratory surface ↓**. Major cause = **cigarette smoking**.',
          '**Occupational respiratory disorders:** grinding / stone-breaking industries me itni dust ki body defence cope nahi kar paata → inflammation → **fibrosis** (fibrous tissue ka proliferation) → serious lung damage. Workers ko **protective masks** pehnne chahiye.'
        ],
        key: ['Asthma: bronchi inflammation', 'Emphysema: alveoli damage', 'Fibrosis: dust'],
        trick: 'Asthma = Airways (bronchi) ka issue. Emphysema = alveoli (Exchange surface) ka issue.',
        alert: 'Asthma ≠ alveolar damage. Emphysema = smoking se alveolar walls damage.'
      }
    ],

    /* --------------------------------------------------------- FIGURES */
    figs: [
      { id: 'f1', src: 'ncert/fig17-1.jpg', t: 'Fig 17.1 · Human respiratory system', cap: 'Labels yaad karo: epiglottis, larynx, trachea, bronchus, bronchiole, alveoli, pleural membranes, pleural fluid, diaphragm, cut end of rib.', c: '34,197,94' },
      { id: 'f2', src: 'ncert/fig17-2.jpg', t: 'Fig 17.2 · Inspiration (a) vs Expiration (b)', cap: '(a) diaphragm contracted, ribs + sternum raised, thorax volume increased. (b) diaphragm relaxed & arched upwards, ribs/sternum original position, thorax volume decreased.', c: '236,72,153' },
      { id: 'f3', src: 'ncert/fig17-3.jpg', t: 'Fig 17.3 · Gas exchange at alveolus & tissues', cap: 'Alveolar air pO₂ 104, pCO₂ 40. Systemic veins (deoxygenated): pO₂ 40, pCO₂ 45. Systemic arteries (oxygenated): pO₂ 95, pCO₂ 40.', c: '251,146,60' },
      { id: 'f4', src: 'ncert/fig17-4.jpg', t: 'Fig 17.4 · Alveolus + pulmonary capillary', cap: 'Alveolar wall (one-celled thick) + basement substance + capillary endothelium = diffusion membrane.', c: '245,158,11' },
      { id: 'f5', src: 'ncert/fig17-5.jpg', t: 'Fig 17.5 · Oxygen dissociation curve', cap: 'X-axis: pO₂ (mm Hg). Y-axis: % saturation of Hb with O₂. Shape = sigmoid.', c: '244,63,94' }
    ],

    /* ----------------------------------------------------------- FLOWS */
    flows: [
      {
        id: 'w1', t: 'Path of air (nostril → alveoli)', c: '34,197,94',
        nodes: [
          ['External nostrils', 'Upper lip ke upar pair'],
          ['Nasal chamber', 'Nasal passage ke through'],
          ['Pharynx', 'Food + air ka common passage'],
          ['Larynx (sound box)', 'Glottis ← epiglottis dhakta hai (swallowing)'],
          ['Trachea', '5th thoracic vertebra par divide'],
          ['Right & left primary bronchi', ''],
          ['Secondary → Tertiary bronchi', 'Incomplete cartilaginous rings'],
          ['Bronchioles → Terminal bronchioles', 'Conducting part yahan khatam'],
          ['Alveoli', 'Exchange part — actual diffusion']
        ]
      },
      {
        id: 'w2', t: 'Inspiration — step by step', c: '236,72,153',
        nodes: [
          ['Diaphragm contracts + external intercostals contract', ''],
          ['Thoracic volume ↑', 'Antero-posterior (diaphragm) + dorso-ventral (ribs/sternum)'],
          ['Pulmonary volume ↑', ''],
          ['Intra-pulmonary pressure ↓ (< atmospheric)', 'Negative pressure in lungs'],
          ['Air atmosphere → lungs', 'INSPIRATION']
        ]
      },
      {
        id: 'w3', t: 'Expiration — step by step', c: '139,92,246',
        nodes: [
          ['Diaphragm + intercostals relax', 'Diaphragm arches up, sternum returns'],
          ['Thoracic volume ↓', ''],
          ['Pulmonary volume ↓', ''],
          ['Intra-pulmonary pressure ↑ (slightly > atmospheric)', ''],
          ['Air lungs → atmosphere', 'EXPIRATION']
        ]
      },
      {
        id: 'w4', t: 'O₂ ka safar (partial pressure cascade, mm Hg)', c: '244,63,94',
        nodes: [
          ['Atmospheric air · pO₂ 159', ''],
          ['Alveoli · pO₂ 104', 'Gradient alveoli → blood'],
          ['Deoxygenated blood · pO₂ 40', 'O₂ diffuse hoti hai → oxygenated'],
          ['Oxygenated blood · pO₂ 95', 'Heart se systemic arteries'],
          ['Tissues · pO₂ 40', 'O₂ Hb se dissociate → cells']
        ]
      },
      {
        id: 'w5', t: 'CO₂ ka safar (ulta gradient, mm Hg)', c: '56,189,248',
        nodes: [
          ['Tissues · pCO₂ 45', 'Catabolism se CO₂'],
          ['Blood (deoxygenated) · pCO₂ 45', '70% HCO₃⁻ · 20–25% carbamino-Hb · 7% dissolved'],
          ['Alveoli · pCO₂ 40', 'pCO₂ low → reaction ulti → CO₂ + H₂O'],
          ['Atmospheric air · pCO₂ 0.3', 'Expiration se bahar']
        ]
      },
      {
        id: 'w6', t: 'CO₂ as bicarbonate (carbonic anhydrase)', c: '45,212,191',
        nodes: [
          ['TISSUE: pCO₂ high → CO₂ diffuses into blood (RBC + plasma)', ''],
          ['CO₂ + H₂O → H₂CO₃  (enzyme: carbonic anhydrase, RBC me zyada)', ''],
          ['H₂CO₃ → HCO₃⁻ + H⁺', 'Bicarbonate me trapped, transport'],
          ['ALVEOLUS: pCO₂ low → reaction ulti direction me', ''],
          ['HCO₃⁻ + H⁺ → H₂CO₃ → CO₂ + H₂O → CO₂ bahar', '']
        ]
      },
      {
        id: 'w7', t: 'Regulation of respiration (feedback)', c: '139,92,246',
        nodes: [
          ['CO₂ ↑ / H⁺ ↑ in blood', ''],
          ['Chemosensitive area (medulla) + aortic arch / carotid receptors sense karte hain', ''],
          ['Respiratory rhythm centre (medulla) ko signal', 'Pneumotaxic centre (pons) isse moderate karta hai'],
          ['Breathing adjust (rate ↑) → CO₂ / H⁺ eliminate', '']
        ]
      },
      {
        id: 'w8', t: 'Respiration ke 5 steps', c: '245,158,11',
        nodes: [
          ['(i) Breathing / pulmonary ventilation', 'Air andar, CO₂-rich alveolar air bahar'],
          ['(ii) Diffusion O₂/CO₂ across alveolar membrane', ''],
          ['(iii) Transport of gases by blood', ''],
          ['(iv) Diffusion O₂/CO₂ between blood and tissues', ''],
          ['(v) Utilisation of O₂ by cells → CO₂ release', 'Cellular respiration (Ch 14)']
        ]
      }
    ],

    /* ----------------------------------------------------------- TABLES */
    tables: [
      {
        id: 't1', t: 'Respiratory organs — animal group wise', c: '245,158,11',
        head: ['Animal group', 'Organ / mode'],
        rows: [
          ['Sponges, coelenterates, flatworms', 'Simple diffusion over entire body surface'],
          ['Earthworm', 'Moist cuticle'],
          ['Insects', 'Tracheal tubes (network)'],
          ['Aquatic arthropods & molluscs', 'Gills (vascularised)'],
          ['Terrestrial forms', 'Lungs (vascularised bags)'],
          ['Fishes', 'Gills'],
          ['Reptiles, birds, mammals', 'Lungs'],
          ['Amphibians (frog)', 'Lungs + moist skin']
        ]
      },
      {
        id: 't2', t: 'Lung volumes & capacities', c: '45,212,191',
        head: ['Term', 'Meaning', 'Value / Formula'],
        rows: [
          ['TV', 'Normal breath ki air', '≈ 500 mL (6000–8000 mL/min)'],
          ['IRV', 'Forcible inspiration se extra', '2500–3000 mL'],
          ['ERV', 'Forcible expiration se extra', '1000–1100 mL'],
          ['RV', 'Forced expiration ke baad bhi bachi', '1100–1200 mL'],
          ['IC', 'Normal expiration ke baad max inspire', 'TV + IRV'],
          ['EC', 'Normal inspiration ke baad max expire', 'TV + ERV'],
          ['FRC', 'Normal expiration ke baad lungs me bachi', 'ERV + RV'],
          ['VC', 'Forced expiration ke baad max andar / forced inspiration ke baad max bahar', 'ERV + TV + IRV'],
          ['TLC', 'Forced inspiration ke end par total air', 'RV + ERV + TV + IRV = VC + RV']
        ],
        note: 'Worked example: TV 500, IRV 3000, ERV 1100, RV 1200 → IC 3500 · EC 1600 · FRC 2300 · VC 4600 · TLC 5800 mL.'
      },
      {
        id: 't3', t: 'Table 17.1 · Partial pressures (mm Hg)', c: '251,146,60',
        head: ['Gas', 'Atmos. air', 'Alveoli', 'Blood (deoxy)', 'Blood (oxy)', 'Tissues'],
        rows: [
          ['O₂', '159', '104', '40', '95', '40'],
          ['CO₂', '0.3', '40', '45', '40', '45']
        ],
        note: 'Gradients: O₂ = alveoli (104) → deoxy blood (40); oxy blood (95) → tissues (40). CO₂ = tissues (45) → blood; deoxy blood (45) → alveoli (40).'
      },
      {
        id: 't4', t: 'Alveoli vs Tissues — Hb ka behaviour', c: '244,63,94',
        head: ['Factor', 'Alveoli', 'Tissues'],
        rows: [
          ['pO₂', 'High', 'Low'],
          ['pCO₂', 'Low', 'High'],
          ['H⁺ concentration', 'Lesser', 'High'],
          ['Temperature', 'Lower', 'Higher'],
          ['O₂ + Hb', 'Oxyhaemoglobin FORMS', 'O₂ DISSOCIATES'],
          ['CO₂ + Hb', 'Carbamino-Hb dissociates (CO₂ released)', 'Carbamino-Hb forms (CO₂ binds)']
        ]
      },
      {
        id: 't5', t: 'Gas transport — kitna kaise (%)', c: '34,197,94',
        head: ['Gas', 'Route', 'Share'],
        rows: [
          ['O₂', 'RBC (oxyhaemoglobin)', '≈ 97%'],
          ['O₂', 'Plasma (dissolved)', '≈ 3%'],
          ['CO₂', 'Bicarbonate (HCO₃⁻)', '≈ 70%'],
          ['CO₂', 'RBC — carbamino-haemoglobin', '≈ 20–25%'],
          ['CO₂', 'Plasma (dissolved)', '≈ 7%']
        ],
        note: '100 mL oxygenated blood → ~5 mL O₂ tissues ko. 100 mL deoxygenated blood → ~4 mL CO₂ alveoli ko.'
      },
      {
        id: 't6', t: 'Conducting part vs Exchange part', c: '56,189,248',
        head: ['Point', 'Conducting part', 'Exchange part'],
        rows: [
          ['Structures', 'External nostrils → terminal bronchioles', 'Alveoli + their ducts'],
          ['Main job', 'Transport air, clear particles, humidify, warm to body temp', 'Actual diffusion of O₂ & CO₂ (blood ↔ air)']
        ]
      },
      {
        id: 't7', t: 'Inspiration vs Expiration', c: '236,72,153',
        head: ['Feature', 'Inspiration', 'Expiration'],
        rows: [
          ['Diaphragm', 'Contracts (flattens)', 'Relaxes (arches up)'],
          ['External intercostals', 'Contract → ribs & sternum up', 'Relax → ribs & sternum return'],
          ['Thoracic volume', 'Increases (A-P + D-V axes)', 'Decreases'],
          ['Pulmonary volume', 'Increases', 'Decreases'],
          ['Intra-pulmonary pressure', '< atmospheric (negative)', 'Slightly > atmospheric'],
          ['Air flow', 'Into lungs', 'Out of lungs']
        ]
      },
      {
        id: 't8', t: 'Neural regulation — kaun kahan', c: '139,92,246',
        head: ['Centre / receptor', 'Location', 'Role'],
        rows: [
          ['Respiratory rhythm centre', 'Medulla', 'Primary regulation of rhythm'],
          ['Pneumotaxic centre', 'Pons', 'Moderates rhythm centre; reduces duration of inspiration'],
          ['Chemosensitive area', 'Adjacent to rhythm centre', 'Highly sensitive to CO₂ & H⁺'],
          ['Receptors', 'Aortic arch + carotid artery', 'Detect CO₂ / H⁺ changes → signal rhythm centre']
        ]
      },
      {
        id: 't9', t: 'Disorders — ek nazar me', c: '245,158,11',
        head: ['Disorder', 'Site / cause', 'Effect'],
        rows: [
          ['Asthma', 'Inflammation of bronchi & bronchioles', 'Difficulty in breathing, wheezing'],
          ['Emphysema', 'Alveolar walls damaged; major cause cigarette smoking', 'Respiratory surface decreased'],
          ['Occupational (dust)', 'Grinding / stone-breaking industries', 'Inflammation → fibrosis → lung damage; masks needed']
        ]
      }
    ],

    /* ------------------------------------------------------------ TRAPS */
    traps: [
      { t: 'Vital capacity me RV bhi jodna', trap: 'VC = TV + IRV + ERV + RV', right: 'VC = ERV + TV + IRV (RV nahi). TLC = VC + RV.', c: '244,63,94' },
      { t: 'FRC ka formula', trap: 'FRC = TV + ERV', right: 'FRC = ERV + RV. (TV + ERV = Expiratory Capacity.)', c: '245,158,11' },
      { t: 'IC vs EC mix-up', trap: 'IC = TV + ERV', right: 'IC = TV + IRV · EC = TV + ERV.', c: '34,197,94' },
      { t: 'Lungs collapse kyun nahi hote', trap: 'Hamesha ek hi answer', right: '"Alveoli forceful expiration ke baad bhi collapse nahi" → **Residual volume** (NEET 2017). "Lungs breaths ke beech collapse nahi / air kabhi puri nahi nikalti" → **negative intrapleural pressure** (NEET-II 2016). Stem padho.', c: '56,189,248' },
      { t: 'CO₂ transport ka bulk', trap: '70% carbamino-Hb', right: '70% = **bicarbonate**. Carbamino-Hb = 20–25%. Dissolved = 7%.', c: '139,92,246' },
      { t: 'RBC kitna O₂ le jaate hain', trap: '80% (baaki 20% dissolved) ya 99.5%', right: 'RBC ≈ **97%**, plasma ≈ **3%**. RBC CO₂ bhi ~20–25% carry karte hain (zero nahi).', c: '236,72,153' },
      { t: 'CO₂ diffuse kyun jaldi', trap: 'Kyunki CO₂ ka pressure gradient bada hai', right: 'CO₂ gradient sirf ~5 mm Hg (45 vs 40) hai; wajah = **solubility 20–25× O₂**. O₂ ka gradient 64 mm Hg (104 vs 40).', c: '45,212,191' },
      { t: 'Axis swap', trap: 'Diaphragm → dorso-ventral', right: 'Diaphragm → **antero-posterior**. External intercostals → **dorso-ventral**.', c: '251,146,60' },
      { t: 'Intra-pulmonary pressure direction', trap: 'Inspiration me pressure badhta hai', right: 'Inspiration: intra-pulmonary pressure **< atmospheric**. Expiration: slightly **> atmospheric**.', c: '244,63,94' },
      { t: 'Insects ka O₂ kaise', trap: 'Circulating body fluid O₂ distribute karta hai', right: 'Insects: **tracheal tubes** air seedha tissues tak le jaate hain (PYQ 2006 ka incorrect statement).', c: '245,158,11' },
      { t: 'Cartilaginous rings', trap: 'Complete rings / alveoli tak rings', right: '**Incomplete** rings; trachea, bronchi aur initial bronchioles tak hi.', c: '34,197,94' },
      { t: 'Trachea ka division', trap: '4th ya 6th thoracic vertebra', right: '**5th thoracic vertebra** ke level par right + left primary bronchi.', c: '56,189,248' },
      { t: 'Terminal bronchioles kis part me', trap: 'Exchange part', right: 'Terminal bronchioles tak = **conducting part**. Alveoli + ducts = exchange part.', c: '139,92,246' },
      { t: 'Pleura ka contact', trap: 'Outer pleura lung se chipka', right: '**Outer** pleura → thoracic lining. **Inner** pleura → lung surface.', c: '236,72,153' },
      { t: 'Regulation ka main factor', trap: 'Low O₂ breathing ko control karta hai', right: 'Main = **CO₂ + H⁺** (chemosensitive area). O₂ ka role **insignificant**. Rhythm centre **medulla**, pneumotaxic centre **pons**.', c: '45,212,191' },
      { t: 'Asthma vs Emphysema', trap: 'Asthma me alveoli damage', right: 'Asthma = bronchi/bronchioles **inflammation** + wheezing. Emphysema = **alveolar walls damaged**, smoking. (NEET 2016-I me options me respiratory acidosis/alkalosis bhi the — chronic smoking disorder = emphysema.)', c: '251,146,60' },
      { t: 'Table 17.1 ke numbers swap', trap: 'Deoxy blood pO₂ 95 / oxy blood pCO₂ 45', right: 'Deoxy blood: pO₂ **40**, pCO₂ **45**. Oxy blood: pO₂ **95**, pCO₂ **40**. Alveoli 104/40. Tissues 40/45. Atmosphere 159/0.3.', c: '244,63,94' },
      { t: 'Unused O₂ in venous blood (PYQ 2011)', trap: 'Bekaar hai / pCO₂ 75 karti hai', right: 'Venous blood me bachi O₂ **muscular exercise me reserve** ki tarah kaam aati hai.', c: '245,158,11' },
      { t: 'Altitude ke baad adaptation (PYQ 2012)', trap: 'Plains se aaye log hamesha sick ya unfit', right: 'Kuch mahine baad **RBC count ↑** aur Hb ka O₂ binding affinity **lower** (O₂ easily release) — NEET 2012 answer. (NCERT text me detail nahi, PYQ ka fact hai.)', c: '34,197,94' },
      { t: 'Foetal Hb (PYQ 2009)', trap: 'Adult jaisa hi affinity', right: 'Foetal Hb ka O₂ affinity **higher** — mother se O₂ kheenchne ke liye. (NCERT me nahi, par PYQ me aaya.)', c: '56,189,248' }
    ],

    /* -------------------------------------------------------------- PYQ */
    pyq: {
      source: 'Source: BYJU\'S NEET page "Questions on Breathing and Exchange of Gases" (10 verified questions, 2006–2017). Recent years (2018–2026) ke PYQs apne Allen module / NTA paper se yahan add karte jana.',
      list: [
        { id: 'p1', y: 'NEET 2017', q: 'Lungs air-filled sacs (alveoli) se bane hain. Ye forceful expiration ke baad bhi collapse nahi hote, kyunki', o: ['expiratory reserve volume', 'inspiratory reserve volume', 'residual volume', 'tidal volume'], a: 2, why: 'Forcible expiration ke baad bhi lungs me **residual volume (1100–1200 mL)** bachi rehti hai, isliye alveoli collapse nahi hote.', tag: 'Lung volumes' },
        { id: 'p2', y: 'NEET-II 2016', q: 'Lungs breaths ke beech collapse nahi hote aur kuch air hamesha lungs me rehti hai jo kabhi expel nahi hoti, kyunki', o: ['positive intrapleural pressure hai', 'negative intrapleural pressure lung walls ko kheenchta hai', 'lungs me negative pressure hai', 'lungs ka pressure atmospheric se zyada hai'], a: 1, why: 'Intrapleural pressure **negative** hota hai → lung walls ko bahar kheenchta hai, lungs collapse nahi hote.', tag: 'Lung mechanics' },
        { id: 'p3', y: 'NEET-I 2016', q: 'Cigarette smoking se mainly hone wale chronic respiratory disorder ka naam', o: ['Respiratory alkalosis', 'Respiratory acidosis', 'Asthma', 'Emphysema'], a: 3, why: '**Emphysema**: alveolar walls damage, respiratory surface ↓; major cause cigarette smoking (NCERT 17.6).', tag: 'Disorders' },
        { id: 'p4', y: 'NEET 2014', q: 'Blood dwara absorb ki gayi CO₂ ka approx 70% lungs tak kaise transport hota hai?', o: ['carbamino haemoglobin ke roop me', 'RBC se bind hokar', 'dissolved gas molecules ke roop me', 'bicarbonate ions ke roop me'], a: 3, why: 'Nearly **70% CO₂ = bicarbonate** (carbonic anhydrase ki help se).', tag: 'CO₂ transport' },
        { id: 'p5', y: 'NEET 2012', q: 'Plains se aaye log jo 6 mahine pehle Rohtang pass ke paas rehne lage, unme', o: ['football jaise games ke liye physically fit nahi', 'RBCs zyada aur Hb ka O₂ binding affinity kam', 'usual RBC count par Hb ka affinity bahut high', 'altitude sickness (nausea, fatigue) hoti hai'], a: 1, why: 'Acclimatisation: **RBC count ↑** aur Hb me lower O₂ affinity (tissues ko O₂ easily mile). (Extra-NCERT PYQ fact.)', tag: 'O₂ transport' },
        { id: 'p6', y: 'NEET 2011', q: 'Tissues ke O₂ uptake ke baad bhi human blood me bahut saari O₂ unused rehti hai. Ye O₂', o: ['epithelial tissues ko aur O₂ release karne me help karti hai', 'oxyhaemoglobin saturation 96% rakhne ke liye kaafi hai', 'blood ka pCO₂ 75 mm Hg kar deti hai', 'muscular exercise ke time reserve ki tarah kaam karti hai'], a: 3, why: 'Venous blood me bachi O₂ **reserve** hai jo exercise me use hoti hai.', tag: 'O₂ transport' },
        { id: 'p7', y: 'NEET Mains 2011', q: 'Body tissues se blood me release hui CO₂ ka bulk kis roop me hota hai?', o: ['RBCs me carbamino-haemoglobin', '70% carbamino-Hb aur 30% bicarbonate', 'blood plasma me free CO₂', 'blood plasma aur RBCs me bicarbonate'], a: 3, why: 'Bulk (~70%) CO₂ = **bicarbonate** (plasma + RBC). Carbamino-Hb sirf 20–25%.', tag: 'CO₂ transport' },
        { id: 'p8', y: 'NEET 2010', q: 'Humans me RBCs ke baare me kaunsa sahi hai?', o: ['sirf ~80% O₂ transport, baaki 20% plasma me dissolved', '99.5% O₂ transport karte hain', 'about 20–25% CO₂ carry karte hain', 'CO₂ bilkul carry nahi karte'], a: 2, why: 'RBC → ~97% O₂ aur **20–25% CO₂** (carbamino-Hb). Baaki options galat numbers/galat statement.', tag: 'CO₂ transport' },
        { id: 'p9', y: 'NEET 2009', q: 'Human foetus ke haemoglobin ka', o: ['O₂ affinity adult jaisa hi', 'adult se kam O₂ affinity', 'adult se zyada O₂ affinity', 'sirf 2 protein subunits (4 ke bajay)'], a: 2, why: 'Foetal Hb ki O₂ affinity **zyada** hoti hai (ODC left shift) — mother ke blood se O₂ lene ke liye.', tag: 'O₂ transport' },
        { id: 'p10', y: 'AIPMT 2006', q: 'Incorrect statement chuno', o: ['Birds me non-respiratory air sacs respiration ki efficiency badhate hain', 'Mammals me lungs ki residual air efficiency thodi kam karti hai', 'Fishes ke gills me counter-current flow efficient respiration karwata hai', 'Insects me circulating body fluids O₂ ko tissues tak pahunchate hain'], a: 3, why: 'Insects me O₂ **tracheal tubes** se seedha tissues tak jaati hai, body fluid se nahi. (Option A, C NCERT 11 ke bahar ke facts.)', tag: 'Comparative' }
      ],
      analysis: [
        { tag: 'Transport of gases (O₂ + CO₂)', n: 6, c: '244,63,94', note: '2014, 2012, 2011, 2011 Mains, 2010, 2009 — bulk of CO₂ = bicarbonate, RBC 20–25% CO₂, O₂ reserve, foetal Hb, altitude.' },
        { tag: 'Lung volumes / mechanics', n: 2, c: '45,212,191', note: '2017 (residual volume), 2016-II (negative intrapleural pressure).' },
        { tag: 'Disorders', n: 1, c: '245,158,11', note: '2016-I (emphysema = smoking).' },
        { tag: 'Comparative respiration', n: 1, c: '139,92,246', note: '2006 (insect tracheal tubes, birds air sacs, fish gills counter-current).' }
      ],
      patterns: [
        'In 10 verified PYQs me **6/10 transport of gases** se — numbers (70%, 20–25%, 97%) yaad hone chahiye.',
        'Zyada Qs **direct NCERT line** se; "incorrect statement / sahi statement" type common.',
        'Kuch Qs NCERT ke thoda bahar (foetal Hb, altitude, counter-current) — ye bonus facts Traps tab me diye hain.',
        'Mere pattern guess (NEET 2027 ke liye): assertion-reason, statement-based, match-the-column (volume ↔ value), Fig 17.3 / ODC diagram-based labelling aa sakti hai.'
      ],
      note: 'Coaching sites ka estimate: chapter se har saal ~2–4 Qs (official NTA data nahi). Is liye sirf NCERT + PYQ dono dobara karo.'
    },

    /* ------------------------------------------------------------ RAPID */
    rapid: {
      numbers: [
        ['TV', '≈ 500 mL'], ['TV / minute', '6000–8000 mL'], ['IRV', '2500–3000 mL'], ['ERV', '1000–1100 mL'], ['RV', '1100–1200 mL'],
        ['Breathing rate', '12–16 /min'], ['Trachea divides', '5th thoracic vertebra'], ['pO₂ atm / alveoli', '159 / 104'], ['pCO₂ atm / alveoli', '0.3 / 40'],
        ['Deoxy blood pO₂/pCO₂', '40 / 45'], ['Oxy blood pO₂/pCO₂', '95 / 40'], ['Tissues pO₂/pCO₂', '40 / 45'], ['CO₂ solubility', '20–25× O₂'],
        ['Diffusion membrane', '3 layers, < 1 mm'], ['O₂ transport', '97% RBC · 3% plasma'], ['CO₂ transport', '70 · 20–25 · 7 (%)'], ['O₂ per Hb', '4 molecules'],
        ['O₂ delivered', '≈ 5 mL / 100 mL blood'], ['CO₂ delivered', '≈ 4 mL / 100 mL blood']
      ],
      formulas: [
        'IC = TV + IRV', 'EC = TV + ERV', 'FRC = ERV + RV', 'VC = ERV + TV + IRV', 'TLC = VC + RV = RV + ERV + TV + IRV',
        'CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺ (carbonic anhydrase)'
      ],
      mnemonics: [
        'Path of air: Nana Ne Pyaaz Liya, Tel Bhi Barabar Tha Accha = Nostril, Nasal chamber, Pharynx, Larynx, Trachea, Bronchi, Bronchioles, Terminal bronchioles, Alveoli.',
        'CO₂ 7-20-70: 7 plasma · 20–25 Hb · 70 bicarbonate.',
        'Inspiration: Diaphragm DOWN · Ribs UP · Pressure DOWN.',
        'Capacity trick: R (Residual) wali capacity (FRC, TLC) lungs me hamesha; VC, IC, EC bahar nikal sakte hain.',
        'Respiration steps: Ventilation → Diffusion → Transport → Diffusion → Utilisation.'
      ],
      oneliners: [
        'Breathing = atmosphere ki O₂ + cells ki CO₂ ka exchange.',
        'Larynx = sound box; epiglottis glottis ko dhakta hai.',
        'Conducting part = nostrils → terminal bronchioles; exchange part = alveoli + ducts.',
        'Lungs double-layered pleura se dhaka; pleural fluid friction kam karta hai.',
        'Thoracic chamber anatomically air-tight; pulmonary volume seedha change nahi kar sakte.',
        'Inspiration = intra-pulmonary pressure < atmospheric.',
        'Spirometer = respiratory volumes measure karta hai.',
        'Diffusion primary site = alveoli (aur blood ↔ tissues).',
        'Diffusion factors: pressure gradient, solubility, membrane thickness.',
        'Diffusion membrane = squamous epithelium + capillary endothelium + basement substance.',
        'Hb = iron-containing red pigment; max 4 O₂; oxyhaemoglobin.',
        'ODC sigmoid; pCO₂, H⁺, temperature O₂ binding ko affect karte hain.',
        'Carbonic anhydrase RBC me zyada, plasma me minute quantity.',
        'Rhythm centre medulla; pneumotaxic centre pons; chemosensitive area CO₂/H⁺ sensitive.',
        'Role of O₂ in respiratory regulation insignificant.',
        'Asthma: wheezing, bronchi/bronchioles inflammation.',
        'Emphysema: alveolar walls damage, smoking.',
        'Occupational disorders: dust → fibrosis; masks.'
      ]
    },

    /* ------------------------------------------------------------- QUIZ */
    quiz: [
      { id: 'q1', q: 'Normal respiration me ek breath ka tidal volume approx kitna hota hai?', o: ['250 mL', '500 mL', '1000 mL', '1500 mL'], a: 1, why: 'TV ≈ 500 mL; 12–16 breaths/min × 500 = 6000–8000 mL/min.', tag: 'Volumes' },
      { id: 'q2', q: 'Vital capacity = ?', o: ['TV + IRV', 'TV + ERV', 'ERV + TV + IRV', 'ERV + RV'], a: 2, why: 'VC = ERV + TV + IRV (RV exclude).', tag: 'Volumes' },
      { id: 'q3', q: 'Functional residual capacity (FRC) = ?', o: ['TV + ERV', 'ERV + RV', 'TV + IRV', 'IRV + ERV'], a: 1, why: 'FRC = ERV + RV = normal expiration ke baad lungs me bachi air.', tag: 'Volumes' },
      { id: 'q4', q: 'Kaunsa pair GALAT hai?', o: ['TV – 500 mL', 'IRV – 1000–1100 mL', 'ERV – 1000–1100 mL', 'RV – 1100–1200 mL'], a: 1, why: 'IRV = 2500–3000 mL; ERV = 1000–1100 mL.', tag: 'Volumes' },
      { id: 'q5', q: 'Agar TV 500, IRV 3000, ERV 1100, RV 1200 mL ho, to Inspiratory Capacity kitni hogi?', o: ['4600 mL', '3500 mL', '1600 mL', '2300 mL'], a: 1, why: 'IC = TV + IRV = 500 + 3000 = 3500 mL.', tag: 'Volumes' },
      { id: 'q6', q: 'Upar ke same values (TV 500, IRV 3000, ERV 1100, RV 1200) me Total Lung Capacity?', o: ['4600 mL', '3500 mL', '5800 mL', '6800 mL'], a: 2, why: 'VC = 4600; TLC = VC + RV = 5800 mL.', tag: 'Volumes' },
      { id: 'q7', q: 'Inspiration ke time', o: ['Diaphragm contract + external intercostals contract', 'Diaphragm relax + external intercostals contract', 'Diaphragm contract + internal intercostals contract', 'Dono relax'], a: 0, why: 'Dono contract hote hain → thoracic volume ↑.', tag: 'Mechanism' },
      { id: 'q8', q: 'Inspiration tab hota hai jab', o: ['intra-pulmonary pressure > atmospheric', 'intra-pulmonary pressure = atmospheric', 'intra-pulmonary pressure < atmospheric', 'diaphragm dome upar jaaye'], a: 2, why: 'Negative pressure in lungs → air andar.', tag: 'Mechanism' },
      { id: 'q9', q: 'Diaphragm thoracic volume ko kis axis me badhata hai?', o: ['Dorso-ventral', 'Antero-posterior', 'Lateral', 'Transverse'], a: 1, why: 'Diaphragm = antero-posterior; external intercostals = dorso-ventral.', tag: 'Mechanism' },
      { id: 'q10', q: 'Trachea kis level par right aur left primary bronchi me baat jaati hai?', o: ['3rd thoracic vertebra', '4th thoracic vertebra', '5th thoracic vertebra', '7th thoracic vertebra'], a: 2, why: 'NCERT: 5th thoracic vertebra.', tag: 'Anatomy' },
      { id: 'q11', q: 'Conducting part kahan tak hota hai?', o: ['Alveoli tak', 'Terminal bronchioles tak', 'Tertiary bronchi tak', 'Larynx tak'], a: 1, why: 'External nostrils se terminal bronchioles tak = conducting.', tag: 'Anatomy' },
      { id: 'q12', q: 'Pleural fluid ka kaam?', o: ['Gas exchange', 'Lung surface par friction kam karna', 'Air humidify karna', 'Blood clot rokna'], a: 1, why: 'Double-layered pleura ke beech pleural fluid friction kam karta hai.', tag: 'Anatomy' },
      { id: 'q13', q: 'Kaunsa diffusion membrane ka hissa NAHI hai?', o: ['Alveoli ka squamous epithelium', 'Alveolar capillaries ka endothelium', 'Beech ka basement substance', 'Bronchioles ka cuboidal epithelium'], a: 3, why: 'Teen layers: squamous epithelium + endothelium + basement substance.', tag: 'Exchange' },
      { id: 'q14', q: 'Alveolar air ka pO₂ aur pCO₂ (mm Hg)?', o: ['159 aur 0.3', '104 aur 40', '40 aur 45', '95 aur 40'], a: 1, why: 'Table 17.1: alveoli pO₂ 104, pCO₂ 40.', tag: 'Exchange' },
      { id: 'q15', q: 'Tissues me pO₂ aur pCO₂ (mm Hg)?', o: ['40 aur 45', '95 aur 40', '104 aur 40', '159 aur 0.3'], a: 0, why: 'Tissues: pO₂ 40, pCO₂ 45.', tag: 'Exchange' },
      { id: 'q16', q: 'CO₂ kam gradient ke bawajood easily diffuse kyun hoti hai?', o: ['Kyunki CO₂ halki hai', 'Kyunki CO₂ ki solubility O₂ se 20–25 guna zyada hai', 'Kyunki membrane CO₂ ke liye alag hai', 'Kyunki pCO₂ gradient bahut bada hai'], a: 1, why: 'Solubility 20–25× → per unit pressure difference zyada CO₂ diffuse.', tag: 'Exchange' },
      { id: 'q17', q: 'O₂ ka approx kitna % RBCs me transport hota hai?', o: ['70%', '80%', '97%', '99.5%'], a: 2, why: '97% RBC, 3% plasma me dissolved.', tag: 'Transport' },
      { id: 'q18', q: 'CO₂ ka sabse bada hissa kis form me transport hota hai?', o: ['Carbamino-haemoglobin', 'Bicarbonate', 'Dissolved plasma', 'Oxyhaemoglobin'], a: 1, why: '~70% bicarbonate.', tag: 'Transport' },
      { id: 'q19', q: 'Ek haemoglobin molecule max kitne O₂ molecules le sakta hai?', o: ['Two', 'Three', 'Four', 'Six'], a: 2, why: 'NCERT: maximum four molecules of O₂.', tag: 'Transport' },
      { id: 'q20', q: 'Kis condition me oxyhaemoglobin se O₂ dissociate hoti hai?', o: ['High pO₂, low pCO₂', 'Low pO₂, high pCO₂, high H⁺, higher temperature', 'High pO₂, low H⁺', 'Low pCO₂, lower temperature'], a: 1, why: 'Tissues ki conditions dissociation ke liye favourable.', tag: 'Transport' },
      { id: 'q21', q: '100 mL deoxygenated blood approx kitni CO₂ alveoli ko deta hai?', o: ['2 mL', '4 mL', '5 mL', '7 mL'], a: 1, why: '~4 mL CO₂. (100 mL oxygenated blood ~5 mL O₂ deta hai.)', tag: 'Transport' },
      { id: 'q22', q: 'Carbonic anhydrase kahan bahut high concentration me hota hai?', o: ['Plasma', 'RBCs', 'Lymph', 'Alveolar epithelium'], a: 1, why: 'RBCs me high; plasma me minute quantity.', tag: 'Transport' },
      { id: 'q23', q: 'Pneumotaxic centre kahan hai?', o: ['Medulla', 'Pons', 'Cerebellum', 'Hypothalamus'], a: 1, why: 'Pons me; rhythm centre medulla me.', tag: 'Regulation' },
      { id: 'q24', q: 'Respiratory regulation me kiska role insignificant hai?', o: ['CO₂', 'H⁺', 'O₂', 'Dono CO₂ aur H⁺'], a: 2, why: 'O₂ ka role quite insignificant.', tag: 'Regulation' },
      { id: 'q25', q: 'Insects me respiratory organ?', o: ['Gills', 'Lungs', 'Tracheal tubes', 'Moist cuticle'], a: 2, why: 'Insects = tracheal tubes; earthworm = moist cuticle.', tag: 'Organs' },
      { id: 'q26', q: 'Assertion (A): Emphysema me respiratory surface kam ho jaati hai. Reason (R): Emphysema me alveolar walls damage hoti hain.', o: ['A aur R dono sahi, R sahi explanation hai', 'A aur R dono sahi, R sahi explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], a: 0, why: 'Alveolar walls damage → surface ↓. R, A ko explain karta hai.', tag: 'Disorders' },
      { id: 'q27', q: 'Assertion (A): CO₂ kam pressure difference par bhi diffuse ho jaati hai. Reason (R): CO₂ ki solubility O₂ se 20–25 guna zyada hai.', o: ['A aur R dono sahi, R sahi explanation nahi', 'A sahi, R galat', 'A aur R dono sahi, R sahi explanation hai', 'A galat, R sahi'], a: 2, why: 'High solubility hi wajah hai.', tag: 'Exchange' },
      { id: 'q28', q: 'Statement I: ODC sigmoid hota hai. Statement II: Alveoli me high pO₂ aur low pCO₂ oxyhaemoglobin banne ke liye favourable hain.', o: ['Dono sahi', 'Sirf I sahi', 'Sirf II sahi', 'Dono galat'], a: 0, why: 'Dono NCERT statements sahi.', tag: 'Transport' },
      { id: 'q29', q: 'Grinding / stone-breaking industries ke workers me long dust exposure se kya hota hai?', o: ['Emphysema only', 'Asthma only', 'Inflammation → fibrosis', 'Pleural effusion'], a: 2, why: 'Fibrosis (fibrous tissue proliferation) → serious lung damage.', tag: 'Disorders' },
      { id: 'q30', q: 'Respiration ke steps ka sahi order?', o: ['Diffusion → Ventilation → Transport → Diffusion → Utilisation', 'Ventilation → Diffusion → Transport → Diffusion → Utilisation', 'Ventilation → Transport → Diffusion → Diffusion → Utilisation', 'Utilisation → Transport → Diffusion → Ventilation → Diffusion'], a: 1, why: 'Breathing → alveolar diffusion → transport → tissue diffusion → utilisation.', tag: 'Basics' }
    ],

    /* ------------------------------------------------------- NCERT Q&A */
    ncertQs: [
      { q: '1. Vital capacity define karo. Iska significance?', a: 'Vital Capacity = forced expiration ke baad max air jo andar le sakte hain (ya forced inspiration ke baad max bahar). = **ERV + TV + IRV**. Significance: spirometer se measure hoti hai aur pulmonary functions ke **clinical assessment/diagnosis** me kaam aati hai.' },
      { q: '2. Normal breathing ke baad lungs me bachi air ka volume?', a: '**Functional Residual Capacity (FRC) = ERV + RV** (≈ 1000–1100 + 1100–1200 mL).' },
      { q: '3. Gas diffusion sirf alveolar region me hi kyun, baaki respiratory system me nahi?', a: 'Alveoli bahut patle (one-celled), vascularised bag-like hain aur diffusion membrane (squamous epithelium + capillary endothelium + basement substance) 1 mm se bhi patli. Baaki parts conducting hain — sirf transport, clean, humidify, warm karte hain; wahan exchange wali patli vascular surface nahi hai.' },
      { q: '4. CO₂ ke major transport mechanisms samjhao.', a: '(1) **~70% bicarbonate**: carbonic anhydrase se CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺ (tissue me aage, alveoli me ulta). (2) **~20–25% carbamino-haemoglobin** (RBC me Hb se). (3) **~7% plasma me dissolved**.' },
      { q: '5. Atmospheric air vs alveolar air me pO₂ aur pCO₂?', a: 'Atmospheric air: pO₂ 159 (zyada), pCO₂ 0.3 (kam). Alveolar air: pO₂ 104, pCO₂ 40. Sahi option = **(ii) pO₂ higher, pCO₂ lesser**.' },
      { q: '6. Normal conditions me inspiration process samjhao.', a: 'Diaphragm contract → thoracic volume ↑ (antero-posterior). External intercostals contract → ribs + sternum upar → volume ↑ (dorso-ventral). Pulmonary volume ↑ → intra-pulmonary pressure < atmospheric → air lungs me aati hai.' },
      { q: '7. Respiration kaise regulate hota hai?', a: 'Medulla ka **respiratory rhythm centre** primary; pons ka **pneumotaxic centre** rhythm ko moderate (inspiration duration kam). **Chemosensitive area** CO₂ & H⁺ sense karta hai; **aortic arch + carotid artery receptors** bhi signal dete hain. O₂ ka role insignificant.' },
      { q: '8. O₂ transport par pCO₂ ka effect?', a: 'High pCO₂ (saath me high H⁺, higher temp) → Hb se O₂ **dissociate** hoti hai (tissues me). Low pCO₂ (alveoli) → O₂ bind hoti hai → oxyhaemoglobin. [Extra: isi ko Bohr effect kehte hain.]' },
      { q: '9. Pahaad par chadhte aadmi ki respiration ko kya hota hai?', a: 'Altitude par atmospheric pO₂ kam hota hai → tissues ko kam O₂ (hypoxia, altitude sickness). Body breathing rate ↑ karke aur baad me RBC ↑ karke adjust karti hai. [Detail NCERT text ke bahar ka hai.]' },
      { q: '10. Insect me gaseous exchange ki site?', a: '**Tracheal tubes** (network of tubes) jo atmospheric air ko body ke andar tissues tak le jaate hain.' },
      { q: '11. Oxygen dissociation curve define karo. Sigmoidal kyun?', a: '% saturation of Hb with O₂ vs pO₂ ka graph = ODC. Sigmoid kyunki Hb ke 4 O₂-binding sites hain: ek O₂ bind hone par baaki ki affinity badhti hai (cooperative binding). [Reason NCERT ke bahar ka concept hai.]' },
      { q: '12. Hypoxia kya hai?', a: 'Tissues tak O₂ supply ki kami. Types (extra info): hypoxic (low pO₂, e.g. altitude), anaemic (kam Hb), stagnant (kam blood flow), histotoxic (cells O₂ use nahi kar paate, e.g. cyanide).' },
      { q: '13. Distinguish: (a) IRV vs ERV (b) IC vs EC (c) VC vs TLC', a: '(a) IRV = forcible inspiration se extra (2500–3000 mL); ERV = forcible expiration se extra (1000–1100 mL). (b) IC = TV + IRV; EC = TV + ERV. (c) VC = ERV + TV + IRV; TLC = VC + RV.' },
      { q: '14. Tidal volume kya hai? Healthy human ka 1 ghante ka TV?', a: 'TV = normal respiration me andar/bahar jaane wali air ≈ 500 mL. 500 mL × 12–16 /min = 6000–8000 mL/min → ×60 = **360–480 L per hour** (approx).' }
    ]
  };

  window.NCERT_CHAPTERS.push(CH);
})();
