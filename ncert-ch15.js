/* IGRIS - NCERT Lab : Biology Class 11 · Chapter 15 - Body Fluids and Circulation
 * Data only. Engine: ncert.js. Figures: ncert-img-15.js (embedded base64, cropped from NCERT PDF for personal study).
 * NEET year-marks in pyq.marked are taken from Rohan's own annotated PDF (pages 1-4).
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var CH = {
    id: 'bio-11-15',
    subject: 'Biology',
    cls: 'XI',
    no: 15,
    unit: 'Human Physiology',
    title: 'Body Fluids and Circulation',
    emoji: '🫀',
    c: '244,63,94',
    lead: 'Blood, lymph aur heart — shareer ka transport system. Do hisse: (1) Blood: plasma, RBC/WBC/platelets, blood groups, clotting, lymph. (2) Heart: structure, cardiac cycle, ECG, double circulation, regulation, disorders. Numbers + table + flow = scoring chapter.',
    weight: 'Coaching sites ke hisab se 2–4 Qs/saal (kuch sites isse zyada bolti hain) — official NTA data nahi. Tumhare PDF ke NEET marks me blood wala hissa sabse zyada tested hai.',

    steps: [
      {
        id: 's1', c: '244,63,94', emoji: '🚚', t: 'Step 1 · Transport kyun chahiye? (Big picture)',
        body: [
          'Har cell ko **nutrients, O₂** chahiye aur **waste/harmful substances** continuously hatane padte hain.',
          '**Sponges + coelenterates** apne surroundings ka **water** body cavities me circulate karte hain.',
          'Complex organisms **special fluids** use karte hain: **Blood** = sabse common body fluid; **Lymph** bhi kuch substances transport karti hai.',
          'Is chapter me: blood + lymph ki composition/properties, aur blood **circulation** ka mechanism.'
        ],
        key: ['Blood = main fluid', 'Lymph = helper fluid'],
        trick: 'Chhote animals = bahar ka paani andar ghumao. Bade animals = apna khud ka fluid (blood) pump karo.',
        alert: 'Sponges/coelenterates me "blood" nahi hota — wo surrounding water circulate karte hain.'
      },
      {
        id: 's2', c: '245,158,11', emoji: '🧬', t: 'Step 2 · Blood = special connective tissue (55% + 45%)',
        body: [
          'Blood = **special connective tissue**: **fluid matrix (plasma)** + **formed elements**.',
          '**Plasma ≈ 55%** of blood; **formed elements ≈ 45%** (erythrocytes, leucocytes, platelets).',
          'Connective tissue kyun? Matrix (plasma) + cells hain, aur ye body ke alag-alag parts ko **connect** karke substances le jaata hai [NCERT Ex. 4 ka idea].'
        ],
        key: ['Plasma 55%', 'Formed elements 45%'],
        trick: '55 + 45 = 100. Plasma bada hissa, cells chhota hissa.',
        alert: 'Formed elements = RBC + WBC + platelets (kul 45%), sirf RBC nahi.'
      },
      {
        id: 's3', c: '56,189,248', emoji: '💧', t: 'Step 3 · Plasma — composition aur proteins',
        body: [
          '**Straw coloured, viscous fluid**; blood ka ~55%.',
          '**90–92% water**, **proteins 6–8%**. Major proteins: **fibrinogen, globulins, albumins**.',
          '**Fibrinogen** → **clotting/coagulation**. **Globulins** → **defence** mechanisms. **Albumins** → **osmotic balance**.',
          'Minerals (small amounts): **Na⁺, Ca⁺⁺, Mg⁺⁺, HCO₃⁻, Cl⁻**. Glucose, amino acids, lipids bhi hamesha transit me hote hain.',
          '**Clotting factors** plasma me **inactive form** me present hote hain.',
          '**Plasma − clotting factors = Serum**.'
        ],
        key: ['90–92% water', '6–8% proteins', 'Fibrinogen: clotting', 'Globulin: defence', 'Albumin: osmotic balance'],
        trick: 'F-G-A = Fibrinogen (Flow stops: clot), Globulin (Guard: defence), Albumin (Aqua balance: osmotic).',
        alert: 'Serum = plasma **bina clotting factors** (NEET-II 2016: serum blood se clotting factors me different). Fibrinogen = clotting wala protein (NEET 2018, 2011).'
      },
      {
        id: 's4', c: '244,63,94', emoji: '🔴', t: 'Step 4 · Erythrocytes (RBC)',
        fig: 'f1',
        body: [
          'Blood ke cells me **sabse abundant**. Healthy adult man me **5 to 5.5 million per mm³**.',
          'Adults me **red bone marrow** me banti hain.',
          '**Most mammals me nucleus nahi** (anucleate) aur **biconcave** shape — saari internal space O₂ transport ke liye available.',
          '**Haemoglobin** = red coloured, **iron-containing complex protein**; **12–16 g per 100 mL** blood. Respiratory gases transport.',
          '**Average lifespan 120 days**; phir **spleen** me destroy ("graveyard of RBCs").',
          '[Extra] RBC production kidney ke hormone **erythropoietin** se stimulate hota hai (NCERT text me nahi).'
        ],
        key: ['5–5.5 million/mm³', '12–16 g Hb/100 mL', '120 days', 'Spleen = graveyard'],
        trick: 'RBC: 5 million, 12–16 Hb, 120 days — "5-12-120".',
        alert: 'NEET 2017 PYQ: enucleated RBC ka best reason = saari internal space O₂ transport ke liye (sirf III). NEET 2022: spleen/120 days.'
      },
      {
        id: 's5', c: '34,197,94', emoji: '🛡️', t: 'Step 5 · Leucocytes (WBC) — types aur %',
        body: [
          '**Colourless** (Hb nahi), **nucleated**, count **6000–8000 mm⁻³**, generally **short lived**.',
          '**Granulocytes:** neutrophils, eosinophils, basophils. **Agranulocytes:** lymphocytes, monocytes.',
          '**Neutrophils 60–65%** (sabse zyada) · **Lymphocytes 20–25%** · **Monocytes 6–8%** · **Eosinophils 2–3%** · **Basophils 0.5–1%** (sabse kam).',
          '**Neutrophils + monocytes** = **phagocytic** (foreign organisms ko destroy).',
          '**Basophils** = **histamine, serotonin, heparin** secrete; **inflammatory reactions**.',
          '**Eosinophils** = infections resist + **allergic reactions** se associated.',
          '**Lymphocytes** = **B** aur **T** forms; dono **immune responses** ke liye.'
        ],
        key: ['Neutrophil 60–65%', 'Lymphocyte 20–25%', 'Monocyte 6–8%', 'Eosinophil 2–3%', 'Basophil 0.5–1%'],
        trick: 'Abundance order: "Never Let Monkeys Eat Bananas" = Neutrophil > Lymphocyte > Monocyte > Eosinophil > Basophil.',
        alert: 'NEET 2023/2022 yahin se. Granulocyte = Neutrophil, Eosinophil, Basophil. Agranulocyte = Lymphocyte, Monocyte.'
      },
      {
        id: 's6', c: '139,92,246', emoji: '🩹', t: 'Step 6 · Platelets (Thrombocytes)',
        body: [
          '**Cell fragments** — **megakaryocytes** (bone marrow ke special cells) se bante hain.',
          'Normal count: **1.5 lakh – 3.5 lakh per mm³** (NCERT me 1,500,00–3,500,00 likha hai).',
          'Platelets bahut substances release karte hain, jo **coagulation/clotting** me kaam aate hain.',
          'Count kam hone par **clotting disorders** → **excessive blood loss**.'
        ],
        key: ['Cell fragments', 'From megakaryocytes', '1.5–3.5 lakh/mm³'],
        trick: 'Platelet = "Plug" banane wale fragments — poora cell nahi, tukda.',
        alert: 'NEET-II 2016: clotting disorder + excessive blood loss → **thrombocytes** (platelets) ki kami.'
      },
      {
        id: 's7', c: '236,72,153', emoji: '🅰️', t: 'Step 7 · ABO blood groups',
        body: [
          'ABO grouping = RBC ki surface par **antigens A aur B** ki presence/absence par based.',
          'Plasma me **natural antibodies** hote hain (anti-A, anti-B).',
          '**Group A**: antigen A, antibody **anti-B**, donor **A, O**.',
          '**Group B**: antigen B, antibody **anti-A**, donor **B, O**.',
          '**Group AB**: antigens A+B, antibody **nil**, donor **AB, A, B, O** → **universal recipient**.',
          '**Group O**: antigen **nil**, antibodies **anti-A + anti-B**, donor **O** → **universal donor** (sabko de sakta hai).',
          'Mismatch transfusion me **clumping** (RBC destruction) ka khatra.'
        ],
        key: ['O = universal donor', 'AB = universal recipient', 'Antigen on RBC', 'Antibody in plasma'],
        trick: 'Antigen aur antibody kabhi same type ke nahi hote (A antigen ke saath anti-B). O me antigen nahi → kisi ko bhi diya ja sakta hai; AB me antibody nahi → sabse le sakta hai.',
        alert: 'NEET 2014: AB universal recipient kyunki **RBC par A, B antigens hain par plasma me antibodies nahi**. NEET 2012: unknown group patient ko emergency me **O**.'
      },
      {
        id: 's8', c: '244,63,94', emoji: '🤰', t: 'Step 8 · Rh grouping + Erythroblastosis foetalis',
        body: [
          '**Rh antigen** (Rhesus monkey jaisa) ~**80%** humans ki RBC par → **Rh⁺ve**; absent → **Rh⁻ve**.',
          'Rh⁻ve ko Rh⁺ve blood mile to **specific antibodies** banti hain → transfusion me Rh bhi match karo.',
          '**Special case:** **Rh⁻ve mother + Rh⁺ve foetus**.',
          '**Pehli pregnancy:** foetal Rh antigens mother ke blood se **placenta** ki wajah se alag rehte hain.',
          '**Delivery ke time** foetus ka thoda Rh⁺ve blood mother me aa sakta hai → mother **anti-Rh antibodies** banane lagti hai.',
          '**Agli pregnancy:** Rh antibodies **foetus ke blood me leak** → **foetal RBCs destroy** → severe **anaemia + jaundice** ya fatal → **erythroblastosis foetalis**.',
          '**Prevention:** pehle child ki delivery ke **turant baad mother ko anti-Rh antibodies** dena.'
        ],
        key: ['Rh+ ≈ 80%', 'Rh− mother + Rh+ foetus', 'Erythroblastosis foetalis', 'Anti-Rh after 1st delivery'],
        trick: 'Pehla bachcha safe, doosra risky (mother ne antibodies ban li hoti hain). Roka jaata hai delivery ke baad anti-Rh se.',
        alert: 'Rh+ mother ya Rh− foetus me ye problem nahi hoti. Sirf **Rh⁻ve mother + Rh⁺ve foetus**.'
      },
      {
        id: 's9', c: '245,158,11', emoji: '🩸', t: 'Step 9 · Coagulation (clotting) of blood',
        body: [
          'Injury/trauma par blood **clot** banata hai → **excessive blood loss rokta hai**.',
          'Clot = **fibrin threads** ka network jisme **dead + damaged formed elements** phans jaate hain (dark reddish-brown scum).',
          '**Fibrinogen (inactive) → Fibrin** — enzyme **thrombin** se.',
          '**Prothrombin (inactive) → Thrombin** — enzyme complex **thrombokinase** se.',
          'Thrombokinase **cascade process** (linked enzymic reactions) se banta hai; plasma ke factors inactive state me.',
          '**Injury** par **platelets** factors release karte hain; **injured tissues** ke factors bhi coagulation initiate kar sakte hain.',
          '**Ca²⁺ ions** clotting me bahut important.'
        ],
        key: ['Fibrinogen → fibrin (thrombin)', 'Prothrombin → thrombin (thrombokinase)', 'Ca²⁺ needed'],
        trick: 'Dono "inactive → active" pairs: Pro-thrombin → Thrombin; Fibrino-gen → Fibrin. Thrombin dusre pair ka enzyme hai.',
        alert: 'NEET 2022: clot = fibrin threads. NEET 2021: fibrinogen → fibrin by thrombin. Platelets khud thrombin nahi banate — factors release karte hain.'
      },
      {
        id: 's10', c: '34,197,94', emoji: '🌿', t: 'Step 10 · Lymph (Tissue fluid)',
        body: [
          'Capillaries se **water + chhote water-soluble substances** tissue spaces me nikalte hain; **bade proteins + most formed elements** blood vessels me rehte hain.',
          'Ye bahar nikla fluid = **interstitial fluid / tissue fluid**; mineral distribution **plasma jaisa**. Blood ↔ cells ka exchange isi fluid se hota hai.',
          '**Lymphatic system** (vessels ka network) isse collect karke **major veins** me drain karta hai. Lymphatic system ka fluid = **lymph**.',
          'Lymph = **colourless**, **specialised lymphocytes** (immune responses). Carrier of **nutrients, hormones**.',
          '**Fats** intestinal villi ke **lacteals** se lymph ke through absorb hote hain.'
        ],
        key: ['Tissue fluid → lymph', 'Colourless', 'Lymphocytes', 'Lacteals: fats'],
        trick: 'Lymph = blood minus RBC, minus most proteins. Wapas veins me drain.',
        alert: 'Lymph me RBC nahi (formed elements mostly bahar rehte hain). Fats = lymph (lacteals) se; amino acids/glucose = blood se.'
      },
      {
        id: 's11', c: '56,189,248', emoji: '🐟', t: 'Step 11 · Open vs Closed circulation + heart ka evolution',
        body: [
          '**Open circulatory system** = **arthropods + molluscs**: heart se blood large vessels → **sinuses** (open spaces/body cavities).',
          '**Closed circulatory system** = **annelids + chordates**: blood hamesha **closed vessels** me; **flow zyada precisely regulated** (advantage).',
          '**Fishes:** **2-chambered** (1 atrium + 1 ventricle); heart **deoxygenated blood** pump karta hai → gills me oxygenate → body → heart (**single circulation**).',
          '**Amphibians + reptiles (crocodile ko chhodkar):** **3-chambered** (2 atria + 1 ventricle); ventricle me blood **mix** → **incomplete double circulation**.',
          '**Crocodiles, birds, mammals:** **4-chambered** (2 atria + 2 ventricles); **no mixing** → **double circulation**.'
        ],
        key: ['Open: arthropods, molluscs', 'Fish: 2 chambers', 'Frog/reptile: 3', 'Crocodile, birds, mammals: 4'],
        trick: '2 → 3 → 4: Fish, Frog, Four-wale (croc, birds, mammals). Crocodile reptile hokar bhi 4-chambered!',
        alert: 'Crocodile = reptile par **4-chambered**. Fish heart me deoxygenated blood hota hai (oxygenated nahi).'
      },
      {
        id: 's12', c: '244,63,94', emoji: '❤️', t: 'Step 12 · Human heart — structure',
        fig: 'f2',
        body: [
          'Human circulatory (blood vascular) system = **muscular chambered heart + closed branching vessels + blood**.',
          'Heart **mesodermally derived**; **thoracic cavity** me, dono lungs ke beech, **slightly tilted to the left**; size **clenched fist** jitna.',
          '**Pericardium** = double-walled membranous bag + **pericardial fluid**.',
          '**4 chambers**: 2 chhote upar **atria**, 2 bade neeche **ventricles**. **Ventricle walls atria se kaafi thick**.',
          '**Inter-atrial septum** (thin, muscular), **inter-ventricular septum** (thick-walled), **atrio-ventricular septum** (thick fibrous tissue) — har septum me opening.',
          '**Right AV opening = tricuspid valve** (3 cusps). **Left AV opening = bicuspid/mitral valve**.',
          '**Ventricles se pulmonary artery aur aorta** ke openings par **semilunar valves**.',
          'Valves **blood ko ek hi direction** me jaane dete hain (atria → ventricles → pulmonary artery/aorta); backflow rokte hain.'
        ],
        key: ['Tricuspid: right', 'Bicuspid/mitral: left', 'Semilunar: artery openings', 'Pericardium'],
        trick: 'LAB RAT: Left Atrium–Bicuspid; Right Atrium–Tricuspid.',
        alert: 'Sino-atrial node, AV node, bundle of His, Purkinje fibres (Fig 15.2 labels) yaad karo. Wall thickness: ventricle > atrium.'
      },
      {
        id: 's13', c: '139,92,246', emoji: '⚡', t: 'Step 13 · Nodal tissue — heart ka electrical system',
        body: [
          'Poora heart **cardiac muscle** ka; **nodal tissue** = specialised cardiac musculature.',
          '**SAN (sino-atrial node)** = **right upper corner of right atrium**.',
          '**AVN (atrio-ventricular node)** = **lower left corner of right atrium**, AV septum ke paas.',
          '**AV bundle** AVN se nikalta hai → AV septa se hokar **inter-ventricular septum ke top** par aata hai → **right + left bundle** me baat jaata hai.',
          'Ye branches ventricles me **Purkinje fibres** ban jaati hain.',
          'Nodal tissue **autoexcitable** (bina external stimulus action potential). **SAN sabse zyada: 70–75/min** → **pacemaker**. Heart rate avg **72/min**.',
          '[Extra] AVN ~40–60/min aur Purkinje ~15–40/min (approx; NCERT sirf kehta hai ki rate alag-alag parts me vary karta hai).'
        ],
        key: ['SAN = pacemaker', '70–75/min', 'AVN → AV bundle → His → Purkinje'],
        trick: 'Conduction order: SAN → AVN → AV bundle → Bundle of His (right/left) → Purkinje fibres.',
        alert: 'Dono nodes **right atrium** me hain (SAN upper-right corner, AVN lower-left corner of right atrium). Left atrium me koi node nahi.'
      },
      {
        id: 's14', c: '245,158,11', emoji: '🔁', t: 'Step 14 · Cardiac cycle — step by step',
        body: [
          '**Start:** sab 4 chambers **relaxed = joint diastole**. Tricuspid + bicuspid **open**; blood **pulmonary veins + vena cava** → atria → ventricles. **Semilunar closed**.',
          '**SAN** action potential → dono atria **simultaneous contract = atrial systole** → ventricles me flow **~30% badhta** hai.',
          'Impulse **AVN → AV bundle → bundle of His** → poori ventricular musculature → **ventricular systole**; atria me **diastole**.',
          'Ventricular pressure ↑ → **tricuspid + bicuspid close** (backflow se) → pressure aur ↑ → **semilunar valves khulte** → blood **pulmonary artery (right) + aorta (left)** me.',
          'Ventricles relax (**ventricular diastole**) → pressure ↓ → **semilunar close**.',
          'Pressure aur girne par atria ka blood **tricuspid/bicuspid push open** karta hai → ventricles me → phir **joint diastole**. SAN naya impulse deta hai → cycle repeat.',
          '[Extra — NCERT me nahi] Standard timing: atrial systole ~0.1 s, ventricular systole ~0.3 s, joint diastole ~0.4 s (total 0.8 s).'
        ],
        key: ['Joint diastole', 'Atrial systole +30%', 'AV valves close then semilunar open'],
        trick: 'Pehle atria, phir ventricles. Valves pressure ke hisaab se: ventricle pressure ↑ → AV band, semilunar khule.',
        alert: 'Atrial systole ke time semilunar valves **closed** hote hain. Ventricular systole ke saath atria **diastole** me hote hain.'
      },
      {
        id: 's15', c: '34,197,94', emoji: '🔊', t: 'Step 15 · Cardiac output + heart sounds',
        body: [
          'Heart **72 beats/min** → **72 cycles/min** → ek cycle = **0.8 s**.',
          '**Stroke volume** = ek cycle me **har ventricle** dwara pump ki gayi blood ≈ **70 mL**.',
          '**Cardiac output = stroke volume × heart rate** = har ventricle ka **per minute** output ≈ **5000 mL = 5 L**.',
          'Body SV aur HR dono badal sakti hai → CO badal jaata hai (**athlete ka CO zyada**).',
          '**1st sound (lub)** = **tricuspid + bicuspid valves** band hone se. **2nd sound (dub)** = **semilunar valves** band hone se. Clinical diagnosis me use.'
        ],
        key: ['SV 70 mL', 'CO 5 L/min', 'Cycle 0.8 s', 'Lub = AV close', 'Dub = semilunar close'],
        trick: 'Calc: 70 × 72 = 5040 mL ≈ 5 L. Cycle time = 60 ÷ 72 ≈ 0.8 s.',
        alert: 'NEET 2015: second sound (dub) = semilunar valves close hone par. Lub AV valves ka hai, semilunar ka nahi.'
      },
      {
        id: 's16', c: '236,72,153', emoji: '📈', t: 'Step 16 · ECG (Electrocardiograph)',
        fig: 'f3',
        body: [
          '**ECG** = cardiac cycle me heart ki **electrical activity** ka graph. Machine = **electrocardiograph**.',
          '**Standard ECG** = **3 leads**: **dono wrists + left ankle**. Detail ke liye chest par multiple leads.',
          '**P-wave** = **atria ka depolarisation** (excitation) → dono atria ka contraction.',
          '**QRS complex** = **ventricles ka depolarisation** → ventricular contraction shuru (**Q ke thodi der baad**, systole ki shuruaat).',
          '**T-wave** = ventricles ka **repolarisation** (excited → normal). **T ka end = systole ka end**.',
          '**QRS complexes gino** → **heart rate**. Shape me deviation = abnormality/disease → clinical importance.'
        ],
        key: ['P: atrial depolarisation', 'QRS: ventricular depolarisation', 'T: ventricular repolarisation'],
        trick: 'P = Pehle atria, QRS = Quick ventricles (Q-R-S), T = Thanda (repolarise).',
        alert: 'T-wave ka end systole ka end hai. P-wave atria contract karwati hai (P wave khud contraction nahi, uska cause).'
      },
      {
        id: 's17', c: '56,189,248', emoji: '🔄', t: 'Step 17 · Blood vessels + Double circulation',
        fig: 'f4',
        body: [
          'Artery aur vein me **3 layers**: **tunica intima** (squamous endothelium), **tunica media** (smooth muscle + elastic fibres), **tunica externa** (fibrous connective tissue + collagen). **Veins me tunica media patli**.',
          '**Pulmonary circulation:** right ventricle → **pulmonary artery** (deoxygenated) → lungs → **pulmonary veins** (oxygenated) → **left atrium**.',
          '**Systemic circulation:** left ventricle → **aorta** (oxygenated) → arteries → arterioles → capillaries → tissues → venules → veins → **vena cava** → **right atrium**. Nutrients, O₂ deta hai; CO₂ + harmful substances le jaata hai.',
          '**Hepatic portal system:** **hepatic portal vein** blood ko **intestine se liver** tak le jaati hai, phir systemic circulation me.',
          '**Coronary system:** sirf **cardiac muscle** ko blood supply (heart ki apni vessels).',
          '**Double circulation** = do alag pathways (pulmonary + systemic); oxy/deoxy blood **mix nahi** hota.'
        ],
        key: ['3 layers', 'Pulmonary + systemic', 'Hepatic portal: intestine → liver', 'Coronary system'],
        trick: 'Pulmonary artery = Ulta: artery hokar deoxygenated; pulmonary vein = oxygenated.',
        alert: 'Pulmonary artery deoxygenated, pulmonary vein oxygenated. Hepatic portal vein ek vein jo capillary se liver ke capillary tak jaati hai (heart tak nahi).'
      },
      {
        id: 's18', c: '139,92,246', emoji: '🧠', t: 'Step 18 · Regulation of cardiac activity',
        body: [
          'Heart **myogenic** = normal activity **intrinsically auto-regulated** by nodal tissue (muscle khud initiate karta hai).',
          '**Medulla oblongata** ka special neural centre **ANS** ke through cardiac function **moderate** karta hai.',
          '**Sympathetic** nerves: **heart rate ↑, ventricular contraction strength ↑ → cardiac output ↑**.',
          '**Parasympathetic** signals: **heart rate ↓, conduction speed of action potential ↓ → cardiac output ↓**.',
          '**Adrenal medullary hormones** (adrenaline etc.): **cardiac output ↑**.'
        ],
        key: ['Myogenic', 'Medulla oblongata → ANS', 'Sympathetic ↑', 'Parasympathetic ↓'],
        trick: 'Sympathetic = Speed up (fight/flight). Parasympathetic = Pause/slow (rest & digest).',
        alert: 'NEET 2014: parasympathetic = heart rate aur cardiac output **dono kam**. Heart **neurogenic nahi**, myogenic hai.'
      },
      {
        id: 's19', c: '244,63,94', emoji: '⚠️', t: 'Step 19 · Disorders of circulatory system',
        body: [
          '**Hypertension:** BP normal (**120/80**) se zyada; **120 = systolic** (pumping), **80 = diastolic** (resting) mm Hg. Baar-baar check par **140/90 ya zyada** = hypertension. Heart diseases + brain/kidney damage.',
          '**Coronary Artery Disease (CAD) = atherosclerosis:** heart muscle ko blood dene wali vessels; **calcium, fat, cholesterol, fibrous tissue** ke deposits se **lumen narrow**.',
          '**Angina (angina pectoris):** **acute chest pain**; heart muscle ko **kaafi O₂ nahi** milta; middle-aged/elderly me zyada; blood flow affect karne wali conditions se.',
          '**Heart failure:** heart **effectively pump nahi** karta (body ki zaroorat ke hisaab se); **congestive heart failure** (lungs congestion).',
          'Heart failure ≠ **cardiac arrest** (heart beat band) ≠ **heart attack** (muscle ko inadequate blood supply se sudden damage).'
        ],
        key: ['120/80 normal', '≥140/90 hypertension', 'CAD = atherosclerosis', 'Angina = chest pain'],
        trick: 'Failure = Fail to pump. Arrest = Stop beating. Attack = Muscle damage (blood supply kam).',
        alert: 'Ye teeno (failure, arrest, attack) NCERT me alag batayi gayi hain — options me mix karte hain.'
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/fig15-1.jpg', t: 'Fig 15.1 · Formed elements of blood', cap: 'RBC, platelets, eosinophil, basophil, neutrophil, monocyte, T lymphocyte, B lymphocyte.', c: '244,63,94' },
      { id: 'f2', src: 'ncert/fig15-2.jpg', t: 'Fig 15.2 · Section of human heart', cap: 'Labels: vena cava, SAN, right atrium, AVN, chordae tendinae, right ventricle, aorta, pulmonary artery/veins, left atrium, bundle of His, left ventricle, interventricular septum, apex.', c: '244,63,94' },
      { id: 'f3', src: 'ncert/fig15-3.jpg', t: 'Fig 15.3 · Standard ECG', cap: 'P, Q, R, S, T waves. P = atrial depolarisation, QRS = ventricular depolarisation, T = ventricular repolarisation.', c: '236,72,153' },
      { id: 'f4', src: 'ncert/fig15-4.jpg', t: 'Fig 15.4 · Schematic plan of blood circulation', cap: 'Heart (RA, RV, LA, LV), pulmonary artery/vein, lungs, dorsal aorta, vena cava, body parts, capillary; artery vs vein cross-sections.', c: '56,189,248' }
    ],

    flows: [
      { id: 'w1', t: 'Blood clotting cascade', c: '245,158,11', nodes: [
        ['Injury / trauma', 'Platelets + injured tissue factors release karte hain'],
        ['Enzyme complex THROMBOKINASE banta hai', 'Cascade (linked enzymic reactions) + Ca²⁺'],
        ['Prothrombin (inactive) → THROMBIN (active)', ''],
        ['Fibrinogen (inactive) → FIBRIN threads', 'Enzyme: thrombin'],
        ['Fibrin network + trapped dead/damaged formed elements', 'CLOT (coagulum)']
      ] },
      { id: 'w2', t: 'Rh incompatibility — timeline', c: '236,72,153', nodes: [
        ['Rh⁻ve mother + Rh⁺ve foetus', ''],
        ['1st pregnancy', 'Placenta bloods ko alag rakhta hai → antigen exposure nahi'],
        ['Delivery ke time thoda foetal Rh⁺ve blood mother me', 'Mother anti-Rh antibodies banane lagti hai'],
        ['Next pregnancy: antibodies foetus me leak', 'Foetal RBCs destroy'],
        ['Erythroblastosis foetalis', 'Severe anaemia + jaundice, kabhi fatal'],
        ['Prevention', 'Pehli delivery ke turant baad mother ko anti-Rh antibodies']
      ] },
      { id: 'w3', t: 'Pulmonary circulation (heart → lungs → heart)', c: '56,189,248', nodes: [
        ['Right atrium → tricuspid valve → Right ventricle', 'Deoxygenated blood'],
        ['Semilunar valve → Pulmonary artery', 'Deoxygenated blood lungs ki taraf'],
        ['Lungs: oxygenation', ''],
        ['Pulmonary veins → Left atrium', 'Oxygenated blood']
      ] },
      { id: 'w4', t: 'Systemic circulation (heart → body → heart)', c: '244,63,94', nodes: [
        ['Left atrium → bicuspid (mitral) valve → Left ventricle', ''],
        ['Semilunar valve → Aorta', 'Oxygenated blood'],
        ['Arteries → arterioles → capillaries', 'Tissues ko nutrients + O₂'],
        ['Venules → veins → vena cava', 'Deoxygenated blood, CO₂ + waste'],
        ['Right atrium', 'Cycle complete']
      ] },
      { id: 'w5', t: 'Impulse conduction in heart', c: '139,92,246', nodes: [
        ['SAN (right atrium upper corner)', 'Pacemaker, 70–75 /min'],
        ['Both atria contract (atrial systole)', ''],
        ['AVN (lower left of right atrium)', ''],
        ['AV bundle → Bundle of His (right + left bundle)', 'Inter-ventricular septum ke top par'],
        ['Purkinje fibres', 'Ventricular musculature me minute fibres'],
        ['Ventricular systole', 'Atria diastole me']
      ] },
      { id: 'w6', t: 'Cardiac cycle (one beat, 0.8 s)', c: '245,158,11', nodes: [
        ['Joint diastole', 'AV valves open, semilunar closed; blood atria → ventricles'],
        ['SAN impulse → Atrial systole', 'Ventricular filling +30%'],
        ['AVN → AV bundle → His → Ventricular systole', 'Atria relax'],
        ['Ventricular pressure ↑: AV valves close', 'LUB (1st sound)'],
        ['Semilunar valves open', 'Blood → pulmonary artery (R) + aorta (L)'],
        ['Ventricular diastole: semilunar valves close', 'DUB (2nd sound)'],
        ['Pressure ↓: AV valves open', 'Back to joint diastole, SAN fires again']
      ] },
      { id: 'w7', t: 'Lymph formation + return', c: '34,197,94', nodes: [
        ['Blood capillary in tissue', 'Water + small soluble substances bahar'],
        ['Interstitial / tissue fluid', 'Larger proteins + most formed elements andar rehte hain'],
        ['Lymphatic vessels collect', 'Ye fluid = LYMPH'],
        ['Drains into major veins', 'Wapas blood me']
      ] },
      { id: 'w8', t: 'Cardiac regulation', c: '139,92,246', nodes: [
        ['Heart intrinsic: nodal tissue (myogenic)', 'Basic rhythm khud'],
        ['Medulla oblongata neural centre → ANS', 'Moderation'],
        ['Sympathetic: rate ↑, contraction strength ↑', 'Cardiac output ↑'],
        ['Parasympathetic: rate ↓, conduction speed ↓', 'Cardiac output ↓'],
        ['Adrenal medullary hormones', 'Cardiac output ↑']
      ] },
      { id: 'w9', t: 'Heart evolution in vertebrates', c: '56,189,248', nodes: [
        ['Fishes: 2 chambers (1 atrium + 1 ventricle)', 'Deoxygenated blood pump → gills; SINGLE circulation'],
        ['Amphibians + reptiles (except crocodile): 3 chambers (2 atria + 1 ventricle)', 'Mixed blood; INCOMPLETE double circulation'],
        ['Crocodiles, birds, mammals: 4 chambers (2 atria + 2 ventricles)', 'No mixing; DOUBLE circulation']
      ] }
    ]
  };

  window.__NC15 = CH;
})();

(function () {
  'use strict';
  var CH = window.__NC15;

  CH.tables = [
    { id: 't1', t: 'Plasma — composition aur proteins', c: '56,189,248',
      head: ['Component', 'Detail', 'Role'],
      rows: [
        ['Water', '90–92% of plasma', 'Medium'],
        ['Proteins', '6–8% of plasma', 'Fibrinogen, globulins, albumins'],
        ['Fibrinogen', 'Plasma protein', 'Clotting / coagulation'],
        ['Globulins', 'Plasma protein', 'Defence mechanisms'],
        ['Albumins', 'Plasma protein', 'Osmotic balance'],
        ['Minerals', 'Na⁺, Ca⁺⁺, Mg⁺⁺, HCO₃⁻, Cl⁻ (small amounts)', 'Ionic balance etc.'],
        ['Glucose, amino acids, lipids', 'Always in transit', 'Nutrients'],
        ['Clotting factors', 'Inactive form in plasma', 'Coagulation; plasma − factors = serum']
      ] },
    { id: 't2', t: 'Formed elements — ek nazar me', c: '244,63,94',
      head: ['Cell', 'Count', 'Origin / lifespan', 'Key points'],
      rows: [
        ['RBC (erythrocyte)', '5–5.5 million /mm³ (adult man)', 'Red bone marrow; life 120 days; destroyed in spleen', 'Biconcave, no nucleus (most mammals), Hb 12–16 g/100 mL, gas transport'],
        ['WBC (leucocyte)', '6000–8000 /mm³', 'Generally short lived', 'Colourless, nucleated; granulocytes + agranulocytes; defence'],
        ['Platelets (thrombocytes)', '1.5–3.5 lakh /mm³', 'From megakaryocytes (bone marrow)', 'Cell fragments; clotting']
      ] },
    { id: 't3', t: 'WBC types — %, function', c: '34,197,94',
      head: ['WBC', 'Type', '% of WBC', 'Function'],
      rows: [
        ['Neutrophils', 'Granulocyte', '60–65% (most)', 'Phagocytic — foreign organisms destroy'],
        ['Lymphocytes', 'Agranulocyte', '20–25%', 'B + T forms; immune responses'],
        ['Monocytes', 'Agranulocyte', '6–8%', 'Phagocytic'],
        ['Eosinophils', 'Granulocyte', '2–3%', 'Resist infections; allergic reactions'],
        ['Basophils', 'Granulocyte', '0.5–1% (least)', 'Histamine, serotonin, heparin; inflammatory reactions']
      ],
      note: 'Order: Neutrophil > Lymphocyte > Monocyte > Eosinophil > Basophil ("Never Let Monkeys Eat Bananas").' },
    { id: 't4', t: 'Table 15.1 · Blood groups + donor compatibility', c: '236,72,153',
      head: ['Blood group', 'Antigens on RBC', 'Antibodies in plasma', 'Donor group'],
      rows: [
        ['A', 'A', 'anti-B', 'A, O'],
        ['B', 'B', 'anti-A', 'B, O'],
        ['AB', 'A, B', 'nil', 'AB, A, B, O'],
        ['O', 'nil', 'anti-A, B', 'O']
      ],
      note: 'O = universal donor (no antigen). AB = universal recipient (no antibody).' },
    { id: 't5', t: 'Kaun kisko de sakta hai? (donor view)', c: '245,158,11',
      head: ['Donor', 'Can give to'],
      rows: [
        ['O', 'O, A, B, AB (all)'],
        ['A', 'A, AB'],
        ['B', 'B, AB'],
        ['AB', 'AB only']
      ],
      note: 'Table 15.1 se ulta padh ke nikala hai (recipient list → donor list).' },
    { id: 't6', t: 'Blood vs Lymph (NCERT Ex. 5, 7a)', c: '34,197,94',
      head: ['Feature', 'Blood', 'Lymph'],
      rows: [
        ['Colour', 'Red (RBC me Hb)', 'Colourless'],
        ['RBC', 'Present', 'Absent (formed elements mostly blood me rehte hain)'],
        ['Proteins', 'More (plasma proteins)', 'Less / larger proteins nahi nikalte'],
        ['WBC', 'All types', 'Specialised lymphocytes'],
        ['Flow', 'Heart ke through closed vessels', 'Lymphatic system se major veins me drain'],
        ['Role', 'O₂, CO₂, nutrients, hormones, defence, clotting', 'Nutrients, hormones carrier; immune responses; fat absorption (lacteals)']
      ],
      note: 'NCERT summary: lymph blood jaisa hi hai, bas protein content aur formed elements me alag.' },
    { id: 't7', t: 'Open vs Closed circulation (NCERT Ex. 7b)', c: '56,189,248',
      head: ['Point', 'Open', 'Closed'],
      rows: [
        ['Present in', 'Arthropods, molluscs', 'Annelids, chordates'],
        ['Blood flow', 'Heart → large vessels → open spaces (sinuses)', 'Hamesha closed network of vessels'],
        ['Regulation of flow', 'Less precise', 'More precisely regulated (advantage)']
      ] },
    { id: 't8', t: 'Vertebrate hearts', c: '139,92,246',
      head: ['Animal', 'Chambers', 'Circulation'],
      rows: [
        ['Fishes', '2 (1 atrium + 1 ventricle)', 'Single; deoxygenated blood pump'],
        ['Amphibians', '3 (2 atria + 1 ventricle)', 'Incomplete double; mixed blood'],
        ['Reptiles (except crocodile)', '3 (2 atria + 1 ventricle)', 'Incomplete double; mixed blood'],
        ['Crocodiles', '4 (2 atria + 2 ventricles)', 'Double'],
        ['Birds', '4', 'Double (no mixing)'],
        ['Mammals', '4', 'Double (no mixing)']
      ] },
    { id: 't9', t: 'Heart ke valves aur septa', c: '244,63,94',
      head: ['Structure', 'Location', 'Note'],
      rows: [
        ['Tricuspid valve', 'Right atrium ↔ right ventricle', '3 muscular flaps/cusps'],
        ['Bicuspid (mitral) valve', 'Left atrium ↔ left ventricle', '2 cusps'],
        ['Semilunar valves', 'Right ventricle → pulmonary artery; left ventricle → aorta', 'Backflow roken'],
        ['Inter-atrial septum', 'Right ↔ left atria', 'Thin, muscular'],
        ['Inter-ventricular septum', 'Left ↔ right ventricles', 'Thick-walled'],
        ['Atrio-ventricular septum', 'Same-side atrium ↔ ventricle', 'Thick fibrous tissue; openings valves se guarded']
      ] },
    { id: 't10', t: 'Nodal tissue + conduction', c: '245,158,11',
      head: ['Part', 'Location', 'Role'],
      rows: [
        ['SAN', 'Right upper corner of right atrium', 'Pacemaker; 70–75 action potentials/min'],
        ['AVN', 'Lower left corner of right atrium, near AV septum', 'Impulse ventricles ki taraf conduct'],
        ['AV bundle', 'AVN se → AV septa → top of inter-ventricular septum', 'Right + left bundle me divide'],
        ['Bundle of His', 'Ventricular septum', 'Impulse poori ventricular musculature me'],
        ['Purkinje fibres', 'Ventricular walls me minute fibres', 'Ventricular contraction']
      ] },
    { id: 't11', t: 'Systole vs Diastole (NCERT Ex. 7c)', c: '34,197,94',
      head: ['Point', 'Systole', 'Diastole'],
      rows: [
        ['Meaning', 'Contraction of chambers', 'Relaxation of chambers'],
        ['Blood flow', 'Atria → ventricles (atrial systole); ventricles → pulmonary artery/aorta (ventricular systole)', 'Chambers me blood bharta hai (veins → atria → ventricles)'],
        ['Ventricular pressure', 'Increases', 'Falls'],
        ['Valves', 'AV close, semilunar open (ventricular systole)', 'Semilunar close, AV open'],
        ['Sound', 'Lub (AV closure)', 'Dub (semilunar closure)']
      ] },
    { id: 't12', t: 'Cardiac numbers', c: '56,189,248',
      head: ['Quantity', 'Value'],
      rows: [
        ['Heart rate', '70–75 /min (avg 72)'],
        ['Cardiac cycle duration', '0.8 s'],
        ['Stroke volume', '≈ 70 mL per ventricle per beat'],
        ['Cardiac output', '≈ 5000 mL = 5 L /min (SV × HR)'],
        ['Atrial systole adds', '≈ 30% to ventricular filling'],
        ['Normal BP', '120/80 mm Hg'],
        ['Hypertension', '≥ 140/90 (repeated checks)']
      ] },
    { id: 't13', t: 'ECG waves (NCERT Ex. 7d)', c: '236,72,153',
      head: ['Wave', 'Represents', 'Result'],
      rows: [
        ['P-wave', 'Atrial depolarisation (excitation)', 'Atria contract'],
        ['QRS complex', 'Ventricular depolarisation', 'Ventricular contraction starts (systole begins shortly after Q)'],
        ['T-wave', 'Ventricular repolarisation (excited → normal)', 'End of T = end of systole']
      ],
      note: 'QRS count in a time period = heart rate. Standard ECG = 3 leads (both wrists + left ankle).' },
    { id: 't14', t: 'Artery vs Vein vs Capillary [Extra]', c: '244,63,94',
      head: ['Feature', 'Artery', 'Vein', 'Capillary'],
      rows: [
        ['Layers', 'Intima + thick media + externa', 'Intima + thin media + externa (NCERT)', 'Single endothelial layer [extra]'],
        ['Direction', 'Away from heart', 'Towards heart', 'Artery ↔ vein link; exchange site'],
        ['Blood (usual)', 'Oxygenated (pulmonary artery: deoxy)', 'Deoxygenated (pulmonary vein: oxy)', 'Exchange of gases/nutrients']
      ],
      note: '[Extra] Veins me valves aur low pressure; arteries me high pressure — NCERT text me nahi, par NEET me aata hai.' },
    { id: 't15', t: 'Cardiac regulation', c: '139,92,246',
      head: ['Agent', 'Heart rate', 'Strength / conduction', 'Cardiac output'],
      rows: [
        ['Sympathetic nerves (ANS)', '↑', 'Ventricular contraction strength ↑', '↑'],
        ['Parasympathetic nerves (ANS)', '↓', 'Speed of conduction ↓', '↓'],
        ['Adrenal medullary hormones', '—', '—', '↑']
      ],
      note: 'Neural centre = medulla oblongata. Heart = myogenic.' },
    { id: 't16', t: 'Disorders', c: '245,158,11',
      head: ['Disorder', 'Cause / site', 'Key point'],
      rows: [
        ['Hypertension', 'BP > normal 120/80', '140/90 or higher = hypertension; heart/brain/kidney damage'],
        ['CAD (atherosclerosis)', 'Calcium, fat, cholesterol, fibrous tissue deposits', 'Lumen of coronary arteries narrow'],
        ['Angina pectoris', 'Heart muscle ko kam O₂', 'Acute chest pain; middle-aged/elderly'],
        ['Heart failure (congestive)', 'Heart effectively pump nahi karta', 'Lungs congestion; ≠ cardiac arrest ≠ heart attack']
      ] }
  ];

  CH.traps = [
    { t: 'Serum vs plasma', trap: 'Serum = plasma bina proteins', right: 'Serum = plasma **bina clotting factors**. NEET-II 2016: serum blood se clotting factors me alag.', c: '244,63,94' },
    { t: 'Fibrinogen vs fibrin vs thrombin', trap: 'Thrombin fibrinogen banata hai / platelets thrombin dete hain', right: '**Fibrinogen → fibrin** (enzyme thrombin). **Prothrombin → thrombin** (thrombokinase). Platelets sirf factors release karte hain.', c: '245,158,11' },
    { t: 'Plasma ke proteins ke kaam', trap: 'Albumin = defence / globulin = osmotic', right: 'Fibrinogen = clotting, **Globulin = defence**, **Albumin = osmotic balance**.', c: '34,197,94' },
    { t: 'Formed elements %', trap: 'Formed elements 55%', right: 'Plasma **55%**, formed elements **45%**.', c: '56,189,248' },
    { t: 'RBC numbers', trap: '4–5 lakh/mm³ ya 6000–8000', right: 'RBC **5–5.5 million/mm³**, WBC 6000–8000, platelets 1.5–3.5 lakh. Hb **12–16 g/100 mL**; life **120 days**; spleen.', c: '139,92,246' },
    { t: 'RBC nucleus', trap: 'Sabhi animals ke RBC anucleate', right: 'NCERT: **most mammals** me RBC anucleate. (NEET 2017: reason = saari internal space O₂ transport ke liye.)', c: '236,72,153' },
    { t: 'WBC abundance', trap: 'Lymphocytes sabse zyada', right: '**Neutrophils 60–65%** (most), **basophils 0.5–1%** (least). Lymphocytes 20–25%, monocytes 6–8%, eosinophils 2–3%.', c: '244,63,94' },
    { t: 'Granulocyte vs agranulocyte', trap: 'Monocytes granulocyte hain', right: 'Granulocytes = neutrophil, eosinophil, basophil. **Agranulocytes = lymphocytes + monocytes**.', c: '245,158,11' },
    { t: 'Phagocytic cells', trap: 'Eosinophils / basophils phagocytic', right: '**Neutrophils + monocytes** phagocytic. Basophils: histamine/serotonin/heparin. Eosinophils: allergic reactions.', c: '34,197,94' },
    { t: 'Platelets = cells?', trap: 'Platelets full cells hain', right: 'Platelets = **cell fragments** from **megakaryocytes**. Kami → clotting disorder (NEET-II 2016: thrombocytes).', c: '56,189,248' },
    { t: 'AB aur O ka confusion', trap: 'O universal recipient / AB universal donor', right: '**O = universal donor** (RBC par antigen nahi). **AB = universal recipient** (plasma me antibody nahi). NEET 2014 reason: A,B antigens on RBC, no antibodies.', c: '139,92,246' },
    { t: 'Antigen kahan, antibody kahan', trap: 'A, B antigens plasma me hote hain', right: 'Antigens = **RBC surface par**. Antibodies = **plasma me**. (NEET 2014 option A galat: "antigens in the plasma".)', c: '236,72,153' },
    { t: 'Rh incompatibility', trap: 'Rh⁺ve mother + Rh⁻ve foetus me problem', right: 'Sirf **Rh⁻ve mother + Rh⁺ve foetus**; usually **agli pregnancy** me; prevention = anti-Rh delivery ke turant baad.', c: '244,63,94' },
    { t: 'Rh%', trap: '~50% / ~90%', right: 'Rh⁺ve ≈ **80%** humans.', c: '245,158,11' },
    { t: 'Lymph vs blood', trap: 'Lymph me RBC hote hain / lymph red hai', right: 'Lymph **colourless**, RBC nahi, specialised lymphocytes; fats **lacteals** se.', c: '34,197,94' },
    { t: 'Open circulation kinme', trap: 'Annelids bhi open', right: 'Open = **arthropods + molluscs**. Closed = **annelids + chordates**.', c: '56,189,248' },
    { t: 'Crocodile ka heart', trap: 'Sabhi reptiles 3-chambered', right: 'Reptiles me **crocodile 4-chambered**. Amphibians + baaki reptiles 3-chambered.', c: '139,92,246' },
    { t: 'Fish heart', trap: 'Fish ka heart oxygenated blood pump karta hai', right: 'Fish heart **deoxygenated** blood pump karta hai → gills → body (single circulation).', c: '236,72,153' },
    { t: 'Valves: left/right', trap: 'Tricuspid left side me', right: '**Tricuspid = right**, **bicuspid/mitral = left**. Semilunar = pulmonary artery + aorta ke opening par.', c: '244,63,94' },
    { t: 'Nodes ki location', trap: 'AVN / SAN left atrium me', right: '**SAN = right upper corner of right atrium**. **AVN = lower left corner of right atrium**.', c: '245,158,11' },
    { t: 'Pacemaker numbers', trap: 'Heart rate 60–65 / SAN 72–80', right: 'SAN **70–75/min**; avg heart rate **72/min**; cycle **0.8 s**.', c: '34,197,94' },
    { t: 'Cardiac output', trap: 'CO = SV + HR / CO = 70 L', right: '**CO = SV × HR** ≈ 70 mL × 72 ≈ **5 L/min** (har ventricle).', c: '56,189,248' },
    { t: 'Heart sounds', trap: 'Lub = semilunar close', right: '**Lub** = tricuspid + bicuspid close. **Dub** = semilunar close (NEET 2015).', c: '139,92,246' },
    { t: 'Atrial systole ke time kaunse valves', trap: 'Semilunar valves open', right: 'Atrial systole me **AV valves open, semilunar closed**.', c: '236,72,153' },
    { t: 'ECG waves', trap: 'T-wave atria ka repolarisation / QRS atria', right: 'P = atrial depolarisation, **QRS = ventricular depolarisation**, **T = ventricular repolarisation**. Standard ECG = **3 leads**.', c: '244,63,94' },
    { t: 'Pulmonary vessels', trap: 'Pulmonary artery oxygenated', right: '**Pulmonary artery = deoxygenated**, pulmonary vein = oxygenated.', c: '245,158,11' },
    { t: 'Vessel layers', trap: 'Veins me tunica media thick', right: '**Tunica media veins me patli** hoti hai. Layers: intima, media, externa.', c: '34,197,94' },
    { t: 'Hepatic portal vein', trap: 'Liver → heart', right: 'Hepatic portal vein = **intestine → liver**. (Liver se heart tak hepatic vein [extra].)', c: '56,189,248' },
    { t: 'Neural control', trap: 'Parasympathetic heart rate badhata hai', right: 'Sympathetic ↑ rate + strength + CO. **Parasympathetic ↓ rate, conduction speed, CO** (NEET 2014). Adrenal medullary hormones ↑ CO.', c: '139,92,246' },
    { t: 'Myogenic', trap: 'Heart neurogenic', right: 'Heart **myogenic**: nodal tissue autoexcitable; nerves sirf moderate karte hain (medulla oblongata → ANS).', c: '236,72,153' },
    { t: 'Heart failure / arrest / attack', trap: 'Teeno same', right: 'Failure = effective pumping nahi (lungs congestion). **Arrest = heart stops beating**. **Attack = muscle sudden damage (inadequate blood supply)**.', c: '244,63,94' },
    { t: 'BP numbers', trap: 'Normal 140/90', right: 'Normal **120/80**; **140/90 ya zyada** = hypertension. 120 = systolic, 80 = diastolic.', c: '245,158,11' }
  ];

  CH.pyq = {
    source: 'Source: BYJU\'S NEET page "Questions on Body Fluids and Circulation" (10 questions, 2011–2017, answer key ke saath). Options Hinglish me paraphrase kiye hain, matlab same. Recent years (2018–2026) ke PYQs apne module / NTA paper se add karte jana.',
    marked: [
      { y: 'NEET 2018', line: 'Fibrinogens clotting/coagulation ke liye needed (globulins defence, albumins osmotic balance).', where: 'Plasma · p.194' },
      { y: 'NEET 2016, 2015', line: 'Coagulation factors plasma me inactive form me; plasma − clotting factors = serum.', where: 'Plasma · p.194' },
      { y: 'NEET 2015', line: 'Healthy adult man me RBC 5 to 5.5 million per mm³.', where: 'RBC · p.194' },
      { y: 'NEET 2017', line: 'RBC most mammals me nucleus-less, biconcave; haemoglobin = iron-containing complex protein.', where: 'RBC · p.194' },
      { y: 'NEET 2022', line: 'RBC lifespan 120 days; spleen = graveyard of RBCs.', where: 'RBC · p.194' },
      { y: 'NEET 2023, 2022', line: 'WBC: granulocytes vs agranulocytes; neutrophils most (60–65%), basophils least (0.5–1%); phagocytic cells; basophil histamine.', where: 'WBC · p.194' },
      { y: 'NEET 2020', line: 'Lymphocytes 20–25%; B aur T forms; immune responses.', where: 'WBC · p.195' },
      { y: 'NEET 2016', line: 'Platelets kam → clotting disorders → excessive blood loss.', where: 'Platelets · p.195' },
      { y: 'NEET 2022', line: 'Clot = fibrin threads ka network, dead/damaged formed elements trapped.', where: 'Coagulation · p.196' },
      { y: 'NEET 2021', line: 'Fibrinogen → fibrin (enzyme thrombin); thrombin prothrombin se.', where: 'Coagulation · p.196' }
    ],
    list: [
      { id: 'p1', y: 'NEET 2017', q: 'Adult human RBCs enucleated hote hain. Iska most appropriate explanation: I. They are somatic cells II. They do not need to reproduce III. Saari internal space O₂ transport ke liye available hai IV. They do not metabolize', o: 'I, II aur IV|III aur IV|Sirf III|Sirf I'.split('|'), a: 2, why: 'Enucleation se zyada Hb fit hota hai → **saari internal space O₂ transport** ke liye. Baaki statements explanation nahi hain.', tag: 'RBC' },
      { id: 'p2', y: 'NEET-II 2016', q: 'Kaun si blood cells ki sankhya kam hone se clotting disorder aur excessive blood loss hota hai?', o: ['Thrombocytes', 'Erythrocytes', 'Neutrophils', 'Leucocytes'], a: 0, why: '**Thrombocytes (platelets)** clotting me involved hain; kami → excessive blood loss (NCERT p.195).', tag: 'Platelets' },
      { id: 'p3', y: 'NEET-II 2016', q: 'Serum blood se kisme alag hai (kisse khali hai)?', o: ['antibodies', 'clotting factors', 'albumins', 'globulins'], a: 1, why: 'Serum = plasma **bina clotting factors**.', tag: 'Plasma' },
      { id: 'p4', y: 'NEET-I 2016', q: 'Pulmonary artery me blood pressure', o: ['carotid se zyada', 'aorta ke same', 'venae cavae se kam', 'pulmonary vein se zyada'], a: 3, why: 'Answer key (BYJU\'S): **pulmonary vein se zyada** (arterial pressure venous se zyada hota hai). Ye NCERT ke bahar ka concept hai.', tag: 'Circulation' },
      { id: 'p5', y: 'NEET-I 2016', q: 'Mammals me kaun si blood vessel typically sabse zyada urea carry karegi?', o: ['Dorsal aorta', 'Renal vein', 'Hepatic portal vein', 'Hepatic vein'], a: 3, why: 'Answer key: **hepatic vein** (liver me urea banta hai). Extra-NCERT question.', tag: 'Circulation' },
      { id: 'p6', y: 'NEET 2015', q: 'Doctors stethoscope se cardiac cycle ki sounds sunte hain. Dusri sound (second sound) kab sunayi deti hai?', o: ['Ventricles se vessels me blood jaane ke baad semilunar valves close hone par', 'AV valves open hone par', 'Atria se blood aane par ventricular walls vibrate hone par', 'AV node ko SA node se signal milne par'], a: 0, why: '**Dub** = semilunar valves close (NCERT p.200).', tag: 'Heart sounds' },
      { id: 'p7', y: 'NEET 2014', q: 'AB blood group wala person universal recipient kyun hai?', o: ['Plasma me A aur B antigens, koi antibody nahi', 'Plasma me A aur B antibodies', 'RBC par koi antigen nahi aur plasma me koi antibody nahi', 'RBC par A aur B antigens, plasma me koi antibody nahi'], a: 3, why: 'AB: **RBC par A+B antigens**, plasma me antibodies **nil** (Table 15.1).', tag: 'Blood groups' },
      { id: 'p8', y: 'NEET 2014', q: 'Parasympathetic neural signals heart ko kaise affect karte hain?', o: ['Heart rate aur cardiac output dono badhte hain', 'Heart rate aur cardiac output dono ghat te hain', 'Heart rate badhta hai, cardiac output unaffected', 'Heart rate ghat ta hai par cardiac output badhta hai'], a: 1, why: 'Parasympathetic: **heart rate ↓, conduction speed ↓, cardiac output ↓** (NCERT p.202).', tag: 'Regulation' },
      { id: 'p9', y: 'NEET 2012', q: 'Road accident patient ka blood group unknown hai aur turant transfusion chahiye. Doctor friend khoon deta hai. Donor ka group?', o: ['AB', 'O', 'A', 'B'], a: 1, why: '**O = universal donor** (RBC par antigen nahi).', tag: 'Blood groups' },
      { id: 'p10', y: 'NEET 2011', q: 'Plasma ka kaun sa protein blood coagulation me involved hai?', o: ['Fibrinogen', 'Serum amylase', 'Globulin', 'Albumin'], a: 0, why: '**Fibrinogen** → fibrin (clot).', tag: 'Plasma' }
    ],
    analysis: [
      { tag: 'Blood: plasma + cells (clotting, platelets, RBC)', n: 4, c: '244,63,94', note: '2011 fibrinogen, 2016-II serum, 2016-II platelets, 2017 RBC enucleation.' },
      { tag: 'Blood groups', n: 2, c: '236,72,153', note: '2014 universal recipient, 2012 emergency donor (O).' },
      { tag: 'Circulation / vessels', n: 2, c: '56,189,248', note: '2016-I pulmonary artery pressure, 2016-I urea vessel (extra-NCERT).' },
      { tag: 'Heart sounds', n: 1, c: '245,158,11', note: '2015 second sound = semilunar valves.' },
      { tag: 'Cardiac regulation', n: 1, c: '139,92,246', note: '2014 parasympathetic effect.' }
    ],
    patterns: [
      'Verified 10 me se **6 blood ke hisse** (plasma/cells/groups) se; tumhare PDF ke saare 10 NEET marks bhi pehle 4 pages (blood part) me hain.',
      'Questions mostly **direct NCERT line** par: numbers (120 days, 5–5.5 million, 60–65%), antigen/antibody table, clotting enzymes.',
      'Heart part se: heart sounds, ECG, parasympathetic/sympathetic, cardiac output — formula + one-liners.',
      'Kuch Qs NCERT ke bahar (BP in vessels, urea vessel) — ye extra-knowledge hai, Traps/Tables me [Extra] mark kiye hain.',
      'Mere pattern guess (NEET 2027): assertion-reason, statement-based, match-the-column (Ex. 3 jaisa), ECG/heart diagram labelling, cardiac output calculation aa sakte hain.'
    ],
    note: 'Coaching sites ka estimate 2–4 Qs/saal (kuch ise zyada bolte hain) — official NTA data nahi. Isliye NCERT + PYQ dono dobara karo.'
  };

  CH.rapid = {
    numbers: [
      ['Plasma / formed', '55% / 45%'], ['Plasma water', '90–92%'], ['Plasma proteins', '6–8%'], ['RBC count', '5–5.5 million/mm³'],
      ['Hb', '12–16 g/100 mL'], ['RBC life', '120 days'], ['WBC count', '6000–8000/mm³'], ['Neutrophil', '60–65%'],
      ['Lymphocyte', '20–25%'], ['Monocyte', '6–8%'], ['Eosinophil', '2–3%'], ['Basophil', '0.5–1%'],
      ['Platelets', '1.5–3.5 lakh/mm³'], ['Rh⁺ve', '≈ 80%'], ['Heart rate', '72/min (SAN 70–75)'], ['Cardiac cycle', '0.8 s'],
      ['Stroke volume', '≈ 70 mL'], ['Cardiac output', '≈ 5 L/min'], ['Atrial systole adds', '≈ 30% filling'], ['Normal BP', '120/80'], ['Hypertension', '≥ 140/90']
    ],
    formulas: [
      'Cardiac output = Stroke volume × Heart rate',
      'CO ≈ 70 mL × 72 = 5040 mL ≈ 5 L/min',
      'Cycle time = 60 ÷ heart rate ≈ 0.8 s',
      'Heart rate (ECG) = number of QRS complexes per minute',
      'Serum = plasma − clotting factors',
      'Prothrombin → Thrombin (thrombokinase); Fibrinogen → Fibrin (thrombin)'
    ],
    mnemonics: [
      'WBC order: Never Let Monkeys Eat Bananas = Neutrophil > Lymphocyte > Monocyte > Eosinophil > Basophil.',
      'LAB RAT: Left Atrium–Bicuspid; Right Atrium–Tricuspid.',
      'Conduction: SAN → AVN → AV bundle → Bundle of His → Purkinje fibres.',
      'Blood groups: O = no antigen (universal DONOR); AB = no antibody (universal RECIPIENT).',
      'Rh: Rh⁻ mother + Rh⁺ baby; 1st safe, 2nd risky; anti-Rh after 1st delivery.',
      'Heart sounds: Lub = AV valves close; Dub = semilunar valves close.',
      'ECG: P = Pehle atria; QRS = Quick ventricles; T = Thanda (repolarise).',
      'Chambers: Fish 2, Frog/reptile 3, Four = crocodile + birds + mammals.'
    ],
    oneliners: [
      'Blood = special connective tissue: plasma + formed elements.',
      'Plasma straw coloured, viscous; serum = plasma minus clotting factors.',
      'Fibrinogen = clotting, globulins = defence, albumins = osmotic balance.',
      'RBC = most abundant, biconcave, anucleate (most mammals), Hb inside.',
      'RBC destroyed in spleen; formed in red bone marrow (adults).',
      'Neutrophils + monocytes phagocytic; basophils secrete histamine, serotonin, heparin.',
      'Platelets = cell fragments from megakaryocytes.',
      'ABO = antigens A, B on RBC; antibodies in plasma.',
      'Rh antigen similar to Rhesus monkey; ~80% Rh⁺ve.',
      'Erythroblastosis foetalis: Rh⁻ mother with Rh⁺ foetus (2nd pregnancy).',
      'Fibrin threads trap formed elements → clot; Ca²⁺ essential.',
      'Interstitial fluid same minerals as plasma; lymphatic system returns it to veins.',
      'Fats absorbed via lacteals (lymph).',
      'Open circulation: arthropods, molluscs. Closed: annelids, chordates.',
      'Heart mesodermal, left-tilted, pericardium double-walled.',
      'Tricuspid right; bicuspid/mitral left; semilunar at pulmonary artery + aorta.',
      'SAN = pacemaker (right upper corner of right atrium).',
      'AVN lower left corner of right atrium.',
      'Cardiac cycle starts from joint diastole; SAN → atrial systole → ventricular systole.',
      'Lub = AV close; dub = semilunar close.',
      'ECG: P atrial depolarisation; QRS ventricular depolarisation; T ventricular repolarisation.',
      'Artery/vein: intima, media, externa; media thin in veins.',
      'Pulmonary circulation: RV → pulmonary artery → lungs → pulmonary vein → LA.',
      'Systemic circulation: LV → aorta → body → vena cava → RA.',
      'Hepatic portal vein: intestine → liver; coronary system for heart muscle.',
      'Heart myogenic; sympathetic ↑, parasympathetic ↓.',
      'Hypertension ≥ 140/90; CAD = atherosclerosis; angina = chest pain; heart failure ≠ arrest ≠ attack.'
    ]
  };

  function Q(id, q, o, a, why, tag) { return { id: id, q: q, o: o, a: a, why: why, tag: tag }; }
  CH.quiz = [
    Q('q1', 'Blood me plasma approx kitne % hota hai?', ['45%', '55%', '65%', '90%'], 1, 'Plasma ≈ 55%, formed elements ≈ 45%.', 'Blood'),
    Q('q2', 'Plasma protein aur uska kaam: sahi pair?', ['Fibrinogen – defence', 'Globulin – osmotic balance', 'Albumin – osmotic balance', 'Globulin – clotting'], 2, 'Fibrinogen = clotting, globulin = defence, albumin = osmotic balance.', 'Plasma'),
    Q('q3', 'Serum = ?', ['Plasma − proteins', 'Plasma − clotting factors', 'Blood − RBC', 'Plasma − minerals'], 1, 'Plasma without clotting factors = serum.', 'Plasma'),
    Q('q4', 'Blood ke cells me sabse abundant?', ['Neutrophils', 'Platelets', 'RBC', 'Lymphocytes'], 2, 'RBC sabse abundant hain.', 'RBC'),
    Q('q5', 'Healthy adult man ke RBC count (per mm³)?', ['1.5–3.5 lakh', '5–5.5 million', '6000–8000', '50–55 million'], 1, '5–5.5 million RBC per mm³.', 'RBC'),
    Q('q6', 'RBC ki average lifespan aur destruction site?', ['120 days, spleen', '12 days, liver', '120 days, kidney', '20 days, spleen'], 0, '120 days; spleen = graveyard of RBCs.', 'RBC'),
    Q('q7', 'Adults me RBC kahan banti hain?', ['Spleen', 'Liver', 'Red bone marrow', 'Thymus'], 2, 'Adults me red bone marrow.', 'RBC'),
    Q('q8', 'WBC me sabse zyada aur sabse kam %?', ['Neutrophils; basophils', 'Lymphocytes; eosinophils', 'Monocytes; basophils', 'Neutrophils; monocytes'], 0, 'Neutrophils 60–65% (most), basophils 0.5–1% (least).', 'WBC'),
    Q('q9', 'Agranulocyte kaun hai?', ['Neutrophil', 'Eosinophil', 'Basophil', 'Monocyte'], 3, 'Agranulocytes = lymphocytes + monocytes.', 'WBC'),
    Q('q10', 'Phagocytic WBC?', ['Neutrophils aur monocytes', 'Basophils aur eosinophils', 'Lymphocytes aur basophils', 'Sirf lymphocytes'], 0, 'Neutrophils + monocytes phagocytic.', 'WBC'),
    Q('q11', 'Histamine, serotonin aur heparin kaun secrete karta hai?', ['Eosinophils', 'Basophils', 'Monocytes', 'Neutrophils'], 1, 'Basophils; inflammatory reactions me involved.', 'WBC'),
    Q('q12', 'Platelets kisse bante hain?', ['Megakaryocytes', 'Monocytes', 'Erythroblasts', 'Lymphocytes'], 0, 'Megakaryocytes (bone marrow) ke fragments.', 'Platelets'),
    Q('q13', 'Normal platelet count?', ['5–5.5 million/mm³', '1.5–3.5 lakh/mm³', '6000–8000/mm³', '15–35 thousand/mm³'], 1, '1.5–3.5 lakh /mm³.', 'Platelets'),
    Q('q14', 'Universal donor group?', ['AB', 'A', 'O', 'B'], 2, 'O: RBC par antigen nahi.', 'Blood groups'),
    Q('q15', 'AB group wale ke pass hain:', ['RBC par A, B antigens; plasma me antibodies nahi', 'RBC par antigen nahi; plasma me anti-A, B', 'Plasma me A, B antigens', 'RBC par A antigen; plasma me anti-B'], 0, 'AB: antigens A,B on RBC; antibodies nil.', 'Blood groups'),
    Q('q16', 'Group A ke plasma me antibody?', ['anti-A', 'anti-B', 'anti-A aur anti-B', 'nil'], 1, 'A group: anti-B.', 'Blood groups'),
    Q('q17', 'Group B ko blood kaun de sakte hain?', ['B, AB', 'B, O', 'A, B', 'Sirf O'], 1, 'Table 15.1: B ke liye donor B, O.', 'Blood groups'),
    Q('q18', 'Rh⁺ve log approx kitne % hote hain?', ['20%', '50%', '80%', '95%'], 2, '≈ 80%.', 'Rh'),
    Q('q19', 'Erythroblastosis foetalis kab hota hai?', ['Rh⁺ve mother + Rh⁻ve foetus', 'Rh⁻ve mother + Rh⁺ve foetus (agli pregnancy)', 'Dono Rh⁻ve', 'Dono Rh⁺ve'], 1, 'Rh⁻ve mother me antibodies ban jaati hain; agli pregnancy me foetal RBC destroy.', 'Rh'),
    Q('q20', 'Erythroblastosis foetalis ki prevention?', ['Foetus ko transfusion', 'Mother ko anti-Rh antibodies pehli delivery ke turant baad', 'Mother ko Rh antigen', 'Pregnancy rokna'], 1, 'Anti-Rh antibodies delivery ke turant baad.', 'Rh'),
    Q('q21', 'Fibrinogen → fibrin kis enzyme se?', ['Thrombokinase', 'Thrombin', 'Prothrombin', 'Heparin'], 1, 'Thrombin.', 'Clotting'),
    Q('q22', 'Prothrombin → thrombin ke liye kya chahiye?', ['Thrombokinase (enzyme complex)', 'Fibrin', 'Albumin', 'Serum'], 0, 'Thrombokinase (cascade) + Ca²⁺.', 'Clotting'),
    Q('q23', 'Clotting me bahut important ion?', ['Na⁺', 'K⁺', 'Ca²⁺', 'Cl⁻'], 2, 'Ca²⁺ ions.', 'Clotting'),
    Q('q24', 'Lymph ke baare me sahi?', ['Red coloured, RBC rich', 'Colourless, specialised lymphocytes present', 'Proteins plasma se zyada', 'Heart se pump hoti hai'], 1, 'Lymph colourless hai aur lymphocytes (immune) hote hain.', 'Lymph'),
    Q('q25', 'Fats absorb hote hain:', ['Blood capillaries se', 'Lacteals (lymph) se', 'Stomach me', 'Liver me'], 1, 'Intestinal villi ke lacteals.', 'Lymph'),
    Q('q26', 'Open circulatory system kinme?', ['Annelids', 'Chordates', 'Arthropods aur molluscs', 'Fishes'], 2, 'Arthropods + molluscs.', 'Circulation'),
    Q('q27', 'Inme se kiska heart 4-chambered hai?', ['Frog', 'Lizard', 'Crocodile', 'Fish'], 2, 'Crocodiles, birds, mammals = 4-chambered.', 'Circulation'),
    Q('q28', 'Tricuspid valve kahan?', ['Left atrium–left ventricle', 'Right atrium–right ventricle', 'Right ventricle–pulmonary artery', 'Left ventricle–aorta'], 1, 'Right AV opening me tricuspid.', 'Heart'),
    Q('q29', 'SAN ki location?', ['Left atrium ka upper corner', 'Right atrium ka upper right corner', 'Right atrium ka lower left corner', 'Inter-ventricular septum'], 1, 'SAN = right upper corner of right atrium; AVN = lower left corner of right atrium.', 'Heart'),
    Q('q30', 'SAN kitne action potentials/min generate karta hai?', ['30–40', '70–75', '100–120', '15–20'], 1, '70–75 /min → pacemaker.', 'Heart'),
    Q('q31', 'Conduction ka sahi order?', ['AVN → SAN → His → Purkinje', 'SAN → AVN → AV bundle → His → Purkinje', 'SAN → Purkinje → AVN', 'AV bundle → SAN → AVN'], 1, 'SAN → AVN → AV bundle → bundle of His → Purkinje fibres.', 'Heart'),
    Q('q32', 'Heart rate 72/min ho to ek cardiac cycle ka time?', ['0.5 s', '0.8 s', '1.2 s', '0.3 s'], 1, '60 ÷ 72 ≈ 0.8 s.', 'Cardiac cycle'),
    Q('q33', 'Stroke volume 70 mL aur heart rate 72/min ho to cardiac output approx?', ['≈ 500 mL', '≈ 5 L', '≈ 50 L', '≈ 140 mL'], 1, '70 × 72 = 5040 mL ≈ 5 L/min.', 'Cardiac cycle'),
    Q('q34', 'First heart sound (lub) kab?', ['Semilunar valves close', 'Tricuspid + bicuspid valves close', 'SAN fire kare', 'Atria relax ho'], 1, 'Lub = AV valves closure.', 'Cardiac cycle'),
    Q('q35', 'Atrial systole se ventricles ka filling approx kitna badhta hai?', ['10%', '30%', '60%', '90%'], 1, '≈ 30%.', 'Cardiac cycle'),
    Q('q36', 'P-wave represents:', ['Ventricular repolarisation', 'Atrial depolarisation', 'Ventricular depolarisation', 'End of systole'], 1, 'P = atrial depolarisation.', 'ECG'),
    Q('q37', 'T-wave ka end kya mark karta hai?', ['Start of systole', 'End of ventricular systole', 'Atrial contraction', 'Heart beat count'], 1, 'T = ventricular repolarisation; end = end of systole.', 'ECG'),
    Q('q38', 'ECG se heart rate kaise nikalte hain?', ['P waves ka size', 'QRS complexes gin kar', 'T wave ki height', 'Leads ka number'], 1, 'Number of QRS complexes per minute.', 'ECG'),
    Q('q39', 'Pulmonary artery carry karti hai:', ['Oxygenated blood to lungs', 'Deoxygenated blood to lungs', 'Oxygenated blood to body', 'Deoxygenated blood to heart'], 1, 'Right ventricle → pulmonary artery → lungs (deoxygenated).', 'Vessels'),
    Q('q40', 'Tunica media kis vessel me comparatively patli hoti hai?', ['Arteries', 'Veins', 'Aorta', 'Capillary me hoti hi nahi'], 1, 'Veins me tunica media patli.', 'Vessels'),
    Q('q41', 'Hepatic portal vein carry karti hai:', ['Liver → heart', 'Intestine → liver', 'Heart → liver', 'Liver → intestine'], 1, 'Intestine se liver tak.', 'Vessels'),
    Q('q42', 'Parasympathetic signals ka effect?', ['Heart rate ↑, CO ↑', 'Heart rate ↓, conduction speed ↓, CO ↓', 'Sirf strength ↑', 'Koi effect nahi'], 1, 'Parasympathetic: rate, conduction speed, CO ↓.', 'Regulation'),
    Q('q43', 'Heart ko myogenic kyun kehte hain?', ['Neural centre se control', 'Nodal tissue autoexcitable; khud rhythm banata hai', 'Hormones se control', 'Blood pressure se control'], 1, 'Auto-regulated by nodal tissue.', 'Regulation'),
    Q('q44', 'Hypertension ki reading (repeated checks)?', ['100/60', '120/80', '140/90 ya zyada', '90/60'], 2, '≥ 140/90.', 'Disorders'),
    Q('q45', 'Atherosclerosis (CAD) ka cause?', ['Vitamin deficiency', 'Calcium, fat, cholesterol, fibrous tissue deposits', 'Valve infection', 'Low RBC'], 1, 'Coronary arteries ka lumen narrow.', 'Disorders'),
    Q('q46', 'Assertion (A): AB group universal recipient hai. Reason (R): AB ke plasma me anti-A aur anti-B antibodies nahi hote.', ['A aur R dono sahi, R sahi explanation hai', 'A aur R dono sahi, R sahi explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 0, 'Antibodies nil → kisi ke antigen par attack nahi.', 'Blood groups'),
    Q('q47', 'Assertion (A): Rh incompatibility pehli pregnancy me aam taur par problem nahi karti. Reason (R): Placenta mother aur foetus ke blood ko alag rakhta hai.', ['A aur R dono sahi, R sahi explanation hai', 'A aur R dono sahi, R sahi explanation nahi', 'A sahi, R galat', 'A galat, R sahi'], 0, 'Exposure delivery ke time hota hai.', 'Rh'),
    Q('q48', 'Statement I: Heart failure aur cardiac arrest same hain. Statement II: Heart failure me heart body ki zaroorat ke hisaab se effectively pump nahi karta.', ['Dono sahi', 'Sirf I sahi', 'Sirf II sahi', 'Dono galat'], 2, 'Heart failure ≠ cardiac arrest (heart beat stop).', 'Disorders'),
    Q('q49', 'Kaun sa match GALAT hai?', ['Eosinophils – resist infections', 'Platelets – coagulation', 'AB group – universal donor', 'Systole – contraction of heart'], 2, 'AB = universal recipient; O = universal donor.', 'Match')
  ];

  CH.ncertQs = [
    { q: '1. Formed elements ke components aur ek major function?', a: '**RBC**: O₂/CO₂ transport (haemoglobin). **WBC**: defence — neutrophils/monocytes phagocytosis, lymphocytes immune responses, eosinophils infection/allergy, basophils inflammation. **Platelets**: blood clotting.' },
    { q: '2. Plasma proteins ka importance?', a: '**Fibrinogen** — clotting. **Globulins** — defence (immune). **Albumins** — osmotic balance. [Extra: transport of substances bhi].' },
    { q: '3. Match Column I with II', a: '(a) Eosinophils – (iii) Resist infections · (b) RBC – (v) Gas transport · (c) AB group – (ii) Universal recipient · (d) Platelets – (i) Coagulation · (e) Systole – (iv) Contraction of heart.' },
    { q: '4. Blood ko connective tissue kyun?', a: 'Isme **fluid matrix (plasma)** aur cells (formed elements) hain, mesoderm-derived; ye different body parts ko **connect** karke substances transport karta hai — isliye **special connective tissue**.' },
    { q: '5. Lymph aur blood me difference?', a: 'Lymph **colourless**, RBC nahi, proteins kam, specialised lymphocytes; blood red (Hb), RBC+WBC+platelets, plasma proteins zyada. Lymph tissue fluid se bani, lymphatic system se veins me drain hoti hai.' },
    { q: '6. Double circulation kya hai? Significance?', a: 'Blood heart se **do alag pathways** me jaata hai: **pulmonary** (RV → lungs → LA) aur **systemic** (LV → body → RA). Oxygenated + deoxygenated blood **mix nahi** hote → tissues ko efficient O₂ supply [extra: high pressure/active metabolism].' },
    { q: '7. Differences: (a) Blood vs Lymph (b) Open vs Closed (c) Systole vs Diastole (d) P-wave vs T-wave', a: '(a) Tables tab: Blood vs Lymph. (b) Open: arthropods/molluscs, blood sinuses me; Closed: annelids/chordates, vessels me, better regulated. (c) Systole = contraction, blood pump out; Diastole = relaxation, chambers fill. (d) P = atrial depolarisation → atrial contraction; T = ventricular repolarisation, end of T = end of systole.' },
    { q: '8. Vertebrates me heart ka evolutionary change?', a: '**Fishes**: 2 chambers, single circulation. **Amphibians + reptiles (except crocodile)**: 3 chambers (2 atria, 1 ventricle), incomplete double circulation. **Crocodiles, birds, mammals**: 4 chambers, double circulation (no mixing).' },
    { q: '9. Heart ko myogenic kyun?', a: 'Heart ki activity **nodal tissue** (specialised cardiac muscle) se **auto-regulated** hai — contraction muscle khud initiate karta hai, nerves sirf moderate karte hain.' },
    { q: '10. SAN pacemaker kyun?', a: 'SAN sabse zyada action potentials (**70–75/min**) generate karta hai; ye heart ki **rhythmic contractile activity** initiate + maintain karta hai.' },
    { q: '11. AVN aur AV bundle ki significance?', a: 'AVN SAN se aaya impulse receive karke **AV bundle → bundle of His → Purkinje fibres** ke through poori ventricular musculature me pahunchata hai → **ventricular systole**. [Extra: AVN me small delay atria ko ventricles bharne deta hai].' },
    { q: '12. Cardiac cycle aur cardiac output define karo.', a: '**Cardiac cycle** = heart ke sequential events (atria + ventricles ka systole + diastole) jo cyclically repeat hote hain; 72/min → 0.8 s. **Cardiac output** = har ventricle dwara **per minute** pump ki gayi blood = **stroke volume (70 mL) × heart rate** ≈ **5 L**.' },
    { q: '13. Heart sounds samjhao.', a: '**Lub (1st)** = tricuspid + bicuspid valves close hone par (ventricular systole ki shuruaat). **Dub (2nd)** = semilunar valves close hone par. Clinical diagnostic significance.' },
    { q: '14. Standard ECG draw karo aur segments samjhao.', a: 'Fig 15.3 (Diagrams tab). **P-wave** = atrial depolarisation → atrial contraction. **QRS complex** = ventricular depolarisation → ventricular contraction shuru. **T-wave** = ventricular repolarisation; T ka end = systole ka end. 3 leads (2 wrists + left ankle); QRS count = heart rate.' }
  ];

  window.NCERT_CHAPTERS.push(CH);
  try { delete window.__NC15; } catch (_) { window.__NC15 = null; }
})();
