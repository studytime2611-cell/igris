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
        body: [          "Body ke har living cell ko nutrients, oxygen aur doosre essential substances chahiye. Saath hi metabolism se banne wale CO₂ aur waste products ko continuously remove karna hota hai. Sirf diffusion se ye kaam bade, multicellular organisms mein efficiently nahi ho sakta, kyunki bahut si cells environment se door hoti hain.",
          "Simple animals jaise **sponges aur coelenterates** surroundings ka water body cavities mein circulate karte hain. Is water ke through cells substances ka exchange kar leti hain.",
          "Complex animals apne body ke andar specialised transport fluids use karte hain. Humans mein **blood** main transport fluid hai; **lymph** tissue fluid se related doosra fluid hai jo selected substances aur immune cells ke transport mein help karta hai.",
          "Is chapter ka flow samjho: pehle blood ki composition (plasma + formed elements), phir lymph/tissue fluid, phir heart aur vessels ke through circulation, cardiac regulation aur common circulatory disorders."
        ],
        key: ['Blood = main fluid', 'Lymph = helper fluid'],
        trick: 'Chhote animals = bahar ka paani andar ghumao. Bade animals = apna khud ka fluid (blood) pump karo.',
        alert: 'Sponges/coelenterates me "blood" nahi hota — wo surrounding water circulate karte hain.'
      },
      {
        id: 's2', c: '245,158,11', emoji: '🧬', t: 'Step 2 · Blood = special connective tissue (55% + 45%)',
        body: [          "**Blood ek special connective tissue** hai. Jaise connective tissues mein cells ek matrix mein embedded hoti hain, waise blood mein formed elements ek fluid matrix—**plasma**—mein suspended rehte hain.",
          "Blood ke do broad components: **Plasma ≈ 55%** aur **formed elements ≈ 45%**. Formed elements mein erythrocytes (RBC), leucocytes (WBC) aur platelets aate hain.",
          "Isse connective tissue isliye kehte hain kyunki blood body ke alag-alag organs/tissues ke beech substances transport karke unke functions ko connect karta hai. Plasma matrix hai; RBC, WBC aur platelets cellular/formed components hain.",
          "Proportion ko yaad rakhne ka simple way: 55 + 45 = 100. Lekin formed elements ka 45% sirf RBC nahi—isme WBC aur platelets bhi included hain."
        ],
        key: ['Plasma 55%', 'Formed elements 45%'],
        trick: '55 + 45 = 100. Plasma bada hissa, cells chhota hissa.',
        alert: 'Formed elements = RBC + WBC + platelets (kul 45%), sirf RBC nahi.'
      },
      {
        id: 's3', c: '56,189,248', emoji: '💧', t: 'Step 3 · Plasma — composition aur proteins',
        body: [          "**Plasma** blood ka straw-coloured, viscous fluid hai aur total blood volume ka lagbhag 55% banata hai. Is plasma ka **90–92% water** hota hai; proteins lagbhag **6–8%** hote hain. Baaki dissolved substances mein salts, nutrients, hormones aur waste products aa sakte hain.",
          "Plasma ke three major proteins ke functions alag hain: **fibrinogen** blood clotting mein, **globulins** defence mechanisms mein, aur **albumins** osmotic balance maintain karne mein help karte hain. Osmotic balance plasma proteins ke through fluid ko blood vessels mein retain karne se related hai.",
          "Plasma mein Na⁺, Ca²⁺, Mg²⁺, bicarbonate aur chloride jaise minerals small amounts mein hote hain. Glucose, amino acids aur lipids bhi transport mein rehte hain—plasma in substances ko tissues tak pahunchane ka medium hai.",
          "Clotting factors plasma mein normally inactive forms mein present rehte hain. Clot banne ke baad agar plasma se clotting factors remove kar diye jaayen, toh jo fluid bachta hai use **serum** kehte hain. Isliye serum = plasma without clotting factors."
        ],
        key: ['90–92% water', '6–8% proteins', 'Fibrinogen: clotting', 'Globulin: defence', 'Albumin: osmotic balance'],
        trick: 'F-G-A = Fibrinogen (Flow stops: clot), Globulin (Guard: defence), Albumin (Aqua balance: osmotic).',
        alert: 'Serum = plasma **bina clotting factors** (NEET-II 2016: serum blood se clotting factors me different). Fibrinogen = clotting wala protein (NEET 2018, 2011).'
      },
      {
        id: 's4', c: '244,63,94', emoji: '🔴', t: 'Step 4 · Erythrocytes (RBC)',
        fig: 'f1',
        body: [          "**Erythrocytes (RBCs)** blood ke sabse abundant formed elements hain. Healthy adult man mein average count lagbhag **5–5.5 million RBC per mm³ blood** hota hai. Adults mein ye red bone marrow mein banti hain.",
          "Most mammals ke mature RBCs **anucleate** hote hain, yaani nucleus absent hota hai. Inka **biconcave disc** shape surface area badhata hai aur gas exchange/transport ke liye useful hota hai. Nucleus na hone se internal space ka bada hissa haemoglobin ke liye available hota hai.",
          "RBC ke andar **haemoglobin** hota hai—red-coloured, iron-containing complex protein. Ye respiratory gases, especially oxygen, ko bind karke transport karta hai. NCERT healthy individual mein haemoglobin **12–16 g per 100 mL blood** batata hai.",
          "RBC ka average life span lagbhag **120 days** hai. Old RBCs spleen mein destroy hoti hain, isliye spleen ko RBCs ka **graveyard** kaha jaata hai.",
          "[Extra] Kidney se release hone wala erythropoietin hormone red bone marrow mein RBC production stimulate karta hai; ye standard physiology connection hai, lekin uploaded NCERT chapter ke main text ka focus nahi."
        ],
        key: ['5–5.5 million/mm³', '12–16 g Hb/100 mL', '120 days', 'Spleen = graveyard'],
        trick: 'RBC: 5 million, 12–16 Hb, 120 days — "5-12-120".',
        alert: 'NEET 2017 PYQ: enucleated RBC ka best reason = saari internal space O₂ transport ke liye (sirf III). NEET 2022: spleen/120 days.'
      },
      {
        id: 's5', c: '34,197,94', emoji: '🛡️', t: 'Step 5 · Leucocytes (WBC) — types aur %',
        body: [          "**Leucocytes/WBCs** haemoglobin absent hone ki wajah se colourless hoti hain. Ye nucleated hoti hain aur blood mein RBCs se kaafi kam number mein hoti hain—average **6,000–8,000 per mm³ blood**. Generally inka life span short hota hai.",
          "WBCs ko granules ke basis par do groups mein baantte hain: **granulocytes** = neutrophils, eosinophils, basophils; **agranulocytes** = lymphocytes aur monocytes. Ye classification cell ke cytoplasm mein visible granules par based hai.",
          "Total WBCs mein neutrophils sabse zyada (**60–65%**) aur basophils sabse kam (**0.5–1%**) hote hain. Lymphocytes 20–25%, monocytes 6–8% aur eosinophils 2–3% hote hain.",
          "**Neutrophils aur monocytes phagocytic** hote hain—foreign organisms/particles ko engulf karke destroy karte hain. **Basophils** histamine, serotonin aur heparin jaise substances release karte hain aur inflammatory reactions mein involved hote hain.",
          "**Eosinophils** infections resist karne mein help karte hain aur allergic reactions se associated hain. **Lymphocytes** B aur T types mein hote hain; dono body ke immune responses ke liye important hain."
        ],
        key: ['Neutrophil 60–65%', 'Lymphocyte 20–25%', 'Monocyte 6–8%', 'Eosinophil 2–3%', 'Basophil 0.5–1%'],
        trick: 'Abundance order: "Never Let Monkeys Eat Bananas" = Neutrophil > Lymphocyte > Monocyte > Eosinophil > Basophil.',
        alert: 'NEET 2023/2022 yahin se. Granulocyte = Neutrophil, Eosinophil, Basophil. Agranulocyte = Lymphocyte, Monocyte.'
      },
      {
        id: 's6', c: '139,92,246', emoji: '🩹', t: 'Step 6 · Platelets (Thrombocytes)',
        body: [          "**Platelets (thrombocytes)** complete cells nahi, balki cell fragments hote hain. Ye bone marrow ke large specialised cells **megakaryocytes** se form hote hain.",
          "NCERT normal platelet count lagbhag **1.5 lakh–3.5 lakh per mm³ blood** batata hai. Count ko range ke roop mein yaad rakho, ek exact fixed number nahi.",
          "Platelets injury ke baad multiple substances release karte hain jo blood coagulation/clotting process ko support karte hain. Clot damaged vessel ko seal karne mein help karta hai, jisse blood loss limit hota hai.",
          "Platelet count bahut kam ho jaaye toh clotting disturb ho sakti hai aur injury ke baad excessive blood loss ka risk badh sakta hai."
        ],
        key: ['Cell fragments', 'From megakaryocytes', '1.5–3.5 lakh/mm³'],
        trick: 'Platelet = "Plug" banane wale fragments — poora cell nahi, tukda.',
        alert: 'NEET-II 2016: clotting disorder + excessive blood loss → **thrombocytes** (platelets) ki kami.'
      },
      {
        id: 's7', c: '236,72,153', emoji: '🅰️', t: 'Step 7 · ABO blood groups',
        body: [          "Human blood groups mein widely used do systems **ABO** aur **Rh** hain. ABO grouping RBC surface par A aur B antigens ki presence/absence par based hoti hai; plasma mein corresponding natural antibodies hoti hain.",
          "**Antigen RBC ki surface par** hota hai; **antibody plasma mein**. Transfusion se pehle donor RBCs aur recipient plasma ke beech compatibility check karna zaroori hai. Incompatible blood mein antigen–antibody reaction se RBC clumping (agglutination) aur destruction ho sakti hai.",
          "Group **A**: RBC par A antigen, plasma mein anti-B; donor compatibility A aur O. Group **B**: B antigen, anti-A; donor B aur O. Group **AB**: A+B antigens, anti-A/anti-B antibodies absent; donor AB, A, B, O se receive kar sakta hai. Group **O**: A/B antigens absent, plasma mein anti-A aur anti-B; RBC donation compatibility O tak.",
          "AB ko **universal recipient** aur O ko **universal donor** kaha jaata hai—ye standard ABO red-cell compatibility ka simplified description hai. Real transfusion mein Rh type aur cross-matching bhi check ki jaati hai.",
          "Table-based questions ke liye har group ko do columns mein socho: RBC par kaunsa antigen? Plasma mein kaunsi antibody? Donor compatibility isi relationship se derive hoti hai."
        ],
        key: ['O = universal donor', 'AB = universal recipient', 'Antigen on RBC', 'Antibody in plasma'],
        trick: 'Antigen aur antibody kabhi same type ke nahi hote (A antigen ke saath anti-B). O me antigen nahi → kisi ko bhi diya ja sakta hai; AB me antibody nahi → sabse le sakta hai.',
        alert: 'NEET 2014: AB universal recipient kyunki **RBC par A, B antigens hain par plasma me antibodies nahi**. NEET 2012: unknown group patient ko emergency me **O**.'
      },
      {
        id: 's8', c: '244,63,94', emoji: '🤰', t: 'Step 8 · Rh grouping + Erythroblastosis foetalis',
        body: [          "ABO ke alawa RBC surface par **Rh antigen** bhi check kiya jaata hai. NCERT ke according, nearly **80% humans** ki RBCs par Rh antigen hota hai; ye individuals Rh-positive (Rh⁺) hote hain. Antigen absent ho toh Rh-negative (Rh⁻) kehte hain.",
          "Rh⁻ person ko Rh⁺ blood expose ho, toh anti-Rh antibodies develop ho sakti hain. Isliye transfusion compatibility mein ABO ke saath Rh type bhi important hai.",
          "Pregnancy mein special case tab hota hai jab **mother Rh⁻** ho aur foetus **Rh⁺** ho. Placenta aam taur par dono bloods ko directly mix nahi hone deta, lekin delivery ke waqt kuch foetal RBCs mother ke circulation mein enter kar sakti hain.",
          "Pehle exposure ke baad mother sensitise ho kar anti-Rh antibodies bana sakti hai. Subsequent Rh⁺ pregnancy mein ye antibodies placenta cross karke foetal RBCs ko destroy kar sakti hain. Isse **erythroblastosis foetalis** ho sakta hai, jisme foetus/newborn mein severe anaemia aur jaundice develop ho sakte hain.",
          "Prevention ke liye Rh⁻ mother ko first Rh⁺ delivery ke turant baad anti-Rh immunoglobulin diya jaata hai, taaki foetal RBCs ke against maternal immune response establish na ho."
        ],
        key: ['Rh+ ≈ 80%', 'Rh− mother + Rh+ foetus', 'Erythroblastosis foetalis', 'Anti-Rh after 1st delivery'],
        trick: 'Pehla bachcha safe, doosra risky (mother ne antibodies ban li hoti hain). Roka jaata hai delivery ke baad anti-Rh se.',
        alert: 'Rh+ mother ya Rh− foetus me ye problem nahi hoti. Sirf **Rh⁻ve mother + Rh⁺ve foetus**.'
      },
      {
        id: 's9', c: '245,158,11', emoji: '🩸', t: 'Step 9 · Coagulation (clotting) of blood',
        body: [          "Blood clotting/coagulation injury ke baad blood ko liquid state se gel-like clot mein convert karne ka process hai. Iska function damaged blood vessel se **excessive blood loss ko rokna** hai.",
          "Clot ka structural network **fibrin threads** se banta hai. Is mesh mein blood ke formed elements, including damaged/dead elements, trap ho jaate hain; isi se stable clot/coagulum form hota hai.",
          "Plasma mein **fibrinogen** soluble aur inactive protein ke roop mein hota hai. Active enzyme **thrombin**, fibrinogen ko insoluble **fibrin** threads mein convert karta hai.",
          "Thrombin khud **prothrombin** se banta hai. Clotting cascade mein enzyme complex **thrombokinase** aur Ca²⁺ ions important role play karte hain. Isliye sequence yaad rakho: prothrombin → thrombin; fibrinogen → fibrin.",
          "Injury ke response mein platelets aur damaged tissues clotting factors release/provide karte hain. Ye linked enzymatic reactions ki cascade activate karte hain, jisse thrombin formation aur fibrin clot ka process proceed hota hai."
        ],
        key: ['Fibrinogen → fibrin (thrombin)', 'Prothrombin → thrombin (thrombokinase)', 'Ca²⁺ needed'],
        trick: 'Dono "inactive → active" pairs: Pro-thrombin → Thrombin; Fibrino-gen → Fibrin. Thrombin dusre pair ka enzyme hai.',
        alert: 'NEET 2022: clot = fibrin threads. NEET 2021: fibrinogen → fibrin by thrombin. Platelets khud thrombin nahi banate — factors release karte hain.'
      },
      {
        id: 's10', c: '34,197,94', emoji: '🌿', t: 'Step 10 · Lymph (Tissue fluid)',
        body: [          "Capillaries mein blood pressure ki wajah se plasma ka kuch fluid aur small dissolved substances vessel wall se bahar tissue spaces mein filter hote hain. Bade plasma proteins aur most formed elements normally blood vessels ke andar hi rehte hain.",
          "Tissues ke beech maujood is fluid ko **interstitial fluid/tissue fluid** kehte hain. Iska mineral composition plasma ke similar hota hai. Blood aur body cells ke beech nutrients, gases aur wastes ka exchange isi fluid environment ke through hota hai.",
          "Tissue fluid ka kuch hissa blood capillaries mein wapas enter kar jaata hai; remaining excess fluid lymphatic capillaries collect karti hain. Lymphatic vessels is fluid ko aage carry karke large veins ke paas blood circulation mein return karti hain. Lymphatic system mein flow karne par tissue fluid ko **lymph** kaha jaata hai.",
          "Lymph colourless hoti hai aur specialised lymphocytes carry karti hai, jo immune responses mein role play karte hain. Ye nutrients aur hormones jaise substances ke transport mein bhi help karti hai.",
          "Small intestine ke villi mein specialised lymph capillaries **lacteals** kehlati hain. Dietary fats in lacteals mein absorb hokar lymph ke through circulation tak pahunchte hain."
        ],
        key: ['Tissue fluid → lymph', 'Colourless', 'Lymphocytes', 'Lacteals: fats'],
        trick: 'Lymph = blood minus RBC, minus most proteins. Wapas veins me drain.',
        alert: 'Lymph me RBC nahi (formed elements mostly bahar rehte hain). Fats = lymph (lacteals) se; amino acids/glucose = blood se.'
      },
      {
        id: 's11', c: '56,189,248', emoji: '🐟', t: 'Step 11 · Open vs Closed circulation + heart ka evolution',
        body: [          "Circulatory systems do broad types ke hote hain. **Open circulation** mein blood/haemolymph vessels se nikal kar sinuses ya body cavities mein flow karta hai; arthropods aur most molluscs examples hain.",
          "**Closed circulation** mein blood hamesha vessels ke andar rehta hai. Annelids aur chordates mein ye system hota hai. Closed vessels ke through flow ko comparatively precise regulate kiya ja sakta hai.",
          "Vertebrates ke heart structure mein broad evolutionary pattern dikhta hai. **Fishes** ka heart two-chambered hota hai—one atrium, one ventricle. Heart deoxygenated blood ko gills tak pump karta hai; gills blood ko oxygenate karti hain aur phir blood body tak jaata hai. Ek complete circuit mein blood heart se ek baar pass karta hai: **single circulation**.",
          "**Amphibians aur most reptiles** mein heart three-chambered (two atria + one ventricle) hota hai. Ventricle mein oxygenated aur deoxygenated blood ka partial mixing possible hai; is arrangement ko incomplete double circulation ke context mein padhte hain.",
          "**Crocodiles, birds aur mammals** mein four-chambered heart (two atria + two ventricles) hota hai. Right aur left sides separate rehti hain, isliye oxygenated aur deoxygenated blood normally mix nahi hote. Crocodile reptile hote hue bhi four-chambered heart wala important exception hai."
        ],
        key: ['Open: arthropods, molluscs', 'Fish: 2 chambers', 'Frog/reptile: 3', 'Crocodile, birds, mammals: 4'],
        trick: '2 → 3 → 4: Fish, Frog, Four-wale (croc, birds, mammals). Crocodile reptile hokar bhi 4-chambered!',
        alert: 'Crocodile = reptile par **4-chambered**. Fish heart me deoxygenated blood hota hai (oxygenated nahi).'
      },
      {
        id: 's12', c: '244,63,94', emoji: '❤️', t: 'Step 12 · Human heart — structure',
        fig: 'f2',
        body: [          "Human blood vascular system mein **muscular four-chambered heart, blood aur branching blood vessels** shamil hain. Heart mesodermally derived hai aur thoracic cavity mein dono lungs ke beech, slightly left side ki taraf located hota hai. Iska size roughly clenched fist ke barabar hota hai.",
          "Heart ek double-walled membranous sac **pericardium** se surrounded hota hai. Iske beech ka pericardial fluid friction reduce karta hai, taaki repeated contraction-relaxation ke dauraan heart smoothly move kar sake.",
          "Heart ke upper two chambers **atria** hain aur lower two chambers **ventricles**. Atria blood receive karte hain; ventricles blood ko heart se bahar pump karte hain. Ventricular walls atrial walls se thicker hoti hain, kyunki ventricles ko blood ko pulmonary artery/aorta mein pump karne ke liye higher pressure generate karna padta hai.",
          "Right aur left sides ko septa separate karte hain: inter-atrial septum, inter-ventricular septum aur atrio-ventricular region. Right atrium se right ventricle ke opening par **tricuspid valve**; left atrium se left ventricle ke opening par **bicuspid/mitral valve** hota hai.",
          "Right ventricle aur pulmonary artery ke beech, aur left ventricle aur aorta ke beech **semilunar valves** hote hain. Ye valves pressure changes ke saath open/close hote hain aur blood ko one-way direction mein flow karne dete hain—backflow prevent karte hain.",
          "Flow direction ko map karo: body → vena cava → right atrium → right ventricle → pulmonary artery → lungs; lungs → pulmonary veins → left atrium → left ventricle → aorta → body."
        ],
        key: ['Tricuspid: right', 'Bicuspid/mitral: left', 'Semilunar: artery openings', 'Pericardium'],
        trick: 'LAB RAT: Left Atrium–Bicuspid; Right Atrium–Tricuspid.',
        alert: 'Sino-atrial node, AV node, bundle of His, Purkinje fibres (Fig 15.2 labels) yaad karo. Wall thickness: ventricle > atrium.'
      },
      {
        id: 's13', c: '139,92,246', emoji: '⚡', t: 'Step 13 · Nodal tissue — heart ka electrical system',
        body: [          "Heart cardiac muscle se bana hai. Is muscle ka kuch specialised part **nodal tissue** kehlata hai; ye spontaneously electrical impulses generate kar sakta hai, jisse heart ki rhythmic activity initiate hoti hai.",
          "**SAN (sino-atrial node)** right atrium ke upper region/right upper corner mein located hota hai. **AVN (atrio-ventricular node)** right atrium ke lower-left region mein, atrio-ventricular septum ke paas hota hai.",
          "SAN se generate hua impulse atrial musculature mein spread hota hai aur atria contract karte hain. Impulse AVN tak aata hai; wahan se **AV bundle** ke through interventricular septum ke upper part tak travel karta hai.",
          "AV bundle right aur left bundle branches mein divide hota hai; ye ventricular walls mein fine **Purkinje fibres** banati hain. In fibres ke through impulse ventricles ke myocardium tak rapidly pahunchta hai, coordinated ventricular contraction hoti hai.",
          "Nodal tissue autoexcitable hota hai. SAN sabse zyada impulses—lagbhag **70–75 per minute**—generate karta hai, isliye heart ka natural **pacemaker** hai. Normal resting heart rate ka common average ~72/min diya jaata hai."
        ],
        key: ['SAN = pacemaker', '70–75/min', 'AVN → AV bundle → His → Purkinje'],
        trick: 'Conduction order: SAN → AVN → AV bundle → Bundle of His (right/left) → Purkinje fibres.',
        alert: 'Dono nodes **right atrium** me hain (SAN upper-right corner, AVN lower-left corner of right atrium). Left atrium me koi node nahi.'
      },
      {
        id: 's14', c: '245,158,11', emoji: '🔁', t: 'Step 14 · Cardiac cycle — step by step',
        body: [          "Ek complete heartbeat ke dauraan atria aur ventricles contract (systole) aur relax (diastole) karte hain. In sequential events ko **cardiac cycle** kehte hain. 72 beats/min ke example mein ek cycle lagbhag 0.8 second ka hota hai.",
          "**Joint diastole:** shuruaat mein atria aur ventricles relaxed hote hain. Body se vena cava aur lungs se pulmonary veins blood ko atria mein laati hain; open AV valves ke through blood ventricles mein bhi flow karta hai. Semilunar valves closed rehte hain.",
          "SAN impulse generate karta hai, dono atria contract karte hain—ye **atrial systole** hai. Is contraction se remaining blood ventricles mein push hota hai; NCERT ke typical description mein ventricular filling lagbhag 30% aur badhti hai.",
          "Impulse AVN aur conducting system se ventricles tak pahunchta hai. Ventricular systole mein ventricular pressure rise hota hai, pehle tricuspid/bicuspid AV valves close hote hain. Pressure aur badhne par semilunar valves open hote hain aur right ventricle blood pulmonary artery mein, left ventricle blood aorta mein eject karta hai.",
          "Ventricles relax hote hain—**ventricular diastole**. Ventricular pressure girta hai aur semilunar valves close hote hain, jisse arteries ka blood ventricles mein wapas nahi aata. Jab ventricular pressure atrial pressure se kam ho jaata hai, AV valves phir open hote hain aur filling restart hoti hai.",
          "Cycle phir joint diastole par aata hai aur next SAN impulse se repeat hota hai. Valve opening/closing pressure difference ki wajah se hoti hai; valves actively pump nahi karte. [Extra] Approx timing: atrial systole 0.1 s, ventricular systole 0.3 s, joint diastole 0.4 s."
        ],
        key: ['Joint diastole', 'Atrial systole +30%', 'AV valves close then semilunar open'],
        trick: 'Pehle atria, phir ventricles. Valves pressure ke hisaab se: ventricle pressure ↑ → AV band, semilunar khule.',
        alert: 'Atrial systole ke time semilunar valves **closed** hote hain. Ventricular systole ke saath atria **diastole** me hote hain.'
      },
      {
        id: 's15', c: '34,197,94', emoji: '🔊', t: 'Step 15 · Cardiac output + heart sounds',
        body: [          "**Stroke volume (SV)** ek ventricular contraction/cardiac cycle mein har ventricle se pump hone wali blood quantity hai. NCERT ka typical resting value lagbhag **70 mL** hai.",
          "**Heart rate (HR)** per minute heartbeats ki count hai. Agar HR 72 beats/min aur SV 70 mL/beat ho, toh cardiac output = SV × HR = 70 × 72 = 5040 mL/min, ya roughly **5 L/min**.",
          "**Cardiac output (CO)** ka matlab har ventricle ek minute mein kitna blood pump karta hai. Exercise ya demand badhne par heart rate aur stroke volume dono change ho sakte hain, isliye cardiac output bhi badal sakta hai.",
          "Heart sounds valves ke closure se arise hote hain. **First sound 'lub'** ventricular systole ke start par tricuspid aur bicuspid/mitral valves close hone se; **second sound 'dub'** ventricular diastole ki shuruaat par semilunar valves close hone se sunai deta hai.",
          "Calculation mein units check karo: mL/beat × beats/min = mL/min. Sounds mein 'lub' ko AV valves aur 'dub' ko semilunar valves se map karo."
        ],
        key: ['SV 70 mL', 'CO 5 L/min', 'Cycle 0.8 s', 'Lub = AV close', 'Dub = semilunar close'],
        trick: 'Calc: 70 × 72 = 5040 mL ≈ 5 L. Cycle time = 60 ÷ 72 ≈ 0.8 s.',
        alert: 'NEET 2015: second sound (dub) = semilunar valves close hone par. Lub AV valves ka hai, semilunar ka nahi.'
      },
      {
        id: 's16', c: '236,72,153', emoji: '📈', t: 'Step 16 · ECG (Electrocardiograph)',
        fig: 'f3',
        body: [          "**ECG (electrocardiogram)** cardiac cycle ke dauraan heart ki electrical activity ka graphical record hai; machine ko electrocardiograph kehte hain. Electrical changes cardiac muscle ke depolarisation aur repolarisation ko reflect karte hain.",
          "Standard ECG description mein three limb leads ka reference diya jaata hai—dono wrists aur left ankle par electrodes. Clinical practice mein detailed recordings ke liye chest leads bhi use hoti hain.",
          "**P-wave** atria ke depolarisation ko represent karti hai. Is electrical activation ke baad atrial muscle contraction (atrial systole) hoti hai.",
          "**QRS complex** ventricular depolarisation represent karta hai; iske baad ventricular contraction/systole begin hoti hai. Atrial repolarisation bhi isi time ke aas-paas hoti hai, lekin QRS ke large signal mein hidden rehti hai. [Extra]",
          "**T-wave** ventricular repolarisation represent karti hai—ventricles electrical resting state ki taraf return karte hain. NCERT ke according T-wave ke end par ventricular systole ka end mark hota hai.",
          "ECG mein QRS complexes ko count karke heart rate estimate kiya ja sakta hai. Wave shape, timing ya intervals mein abnormal changes heart function ke assessment mein clinically useful hote hain."
        ],
        key: ['P: atrial depolarisation', 'QRS: ventricular depolarisation', 'T: ventricular repolarisation'],
        trick: 'P = Pehle atria, QRS = Quick ventricles (Q-R-S), T = Thanda (repolarise).',
        alert: 'T-wave ka end systole ka end hai. P-wave atria contract karwati hai (P wave khud contraction nahi, uska cause).'
      },
      {
        id: 's17', c: '56,189,248', emoji: '🔄', t: 'Step 17 · Blood vessels + Double circulation',
        fig: 'f4',
        body: [          "Arteries aur veins ki walls generally three tunics/layers se bani hoti hain: **tunica intima** (inner endothelial lining), **tunica media** (smooth muscle + elastic fibres), aur **tunica externa** (outer fibrous connective tissue). Veins mein tunica media arteries ke comparison mein thinner hoti hai.",
          "**Pulmonary circulation** right ventricle se start hoti hai: deoxygenated blood pulmonary artery ke through lungs jaata hai, gas exchange ke baad oxygenated blood pulmonary veins se left atrium mein return hota hai.",
          "**Systemic circulation** left ventricle se start hoti hai: oxygenated blood aorta se body tissues tak jaata hai; capillaries par exchange ke baad deoxygenated blood veins aur vena cava ke through right atrium mein return hota hai.",
          "**Double circulation** ka matlab ek complete round mein blood heart se do baar pass karta hai—ek baar pulmonary route mein aur ek baar systemic route mein. Four-chambered human heart mein pulmonary aur systemic pathways separate hain, isliye oxygenated aur deoxygenated blood mix nahi hote.",
          "Do aur specialised pathways: **hepatic portal system** intestine se nutrient-rich blood liver tak hepatic portal vein se laata hai; **coronary circulation** heart muscle (myocardium) ko blood supply karti hai.",
          "Direction ke basis par artery = heart se blood away; vein = heart ki taraf. Oxygenation se define mat karo: pulmonary artery deoxygenated aur pulmonary vein oxygenated blood carry karti hai."
        ],
        key: ['3 layers', 'Pulmonary + systemic', 'Hepatic portal: intestine → liver', 'Coronary system'],
        trick: 'Pulmonary artery = Ulta: artery hokar deoxygenated; pulmonary vein = oxygenated.',
        alert: 'Pulmonary artery deoxygenated, pulmonary vein oxygenated. Hepatic portal vein ek vein jo capillary se liver ke capillary tak jaati hai (heart tak nahi).'
      },
      {
        id: 's18', c: '139,92,246', emoji: '🧠', t: 'Step 18 · Regulation of cardiac activity',
        body: [          "Human heart **myogenic** hai—normal heartbeat initiate karne wala impulse heart ke nodal tissue mein originate hota hai. Nerves heart ko har beat ka direct command dene ke bajay activity ko modify/moderate karte hain.",
          "Medulla oblongata mein cardiac control centre autonomic nervous system (ANS) ke through heart activity regulate karta hai. Is control se body ki changing oxygen/nutrient demand ke hisaab se heart rate aur pumping adjust hoti hai.",
          "**Sympathetic stimulation** heart rate aur ventricular contraction ki strength badhata hai; result mein cardiac output increase hota hai. Ye response exercise/stress mein useful hai.",
          "**Parasympathetic stimulation** heart rate ko slow karta hai aur impulse conduction speed ko reduce karta hai; cardiac output kam ho sakta hai. Ye resting state mein heart activity ko lower rakhta hai.",
          "Adrenal medulla se release adrenaline/noradrenaline jaise hormones bhi heart activity ko stimulate karke cardiac output increase kar sakte hain."
        ],
        key: ['Myogenic', 'Medulla oblongata → ANS', 'Sympathetic ↑', 'Parasympathetic ↓'],
        trick: 'Sympathetic = Speed up (fight/flight). Parasympathetic = Pause/slow (rest & digest).',
        alert: 'NEET 2014: parasympathetic = heart rate aur cardiac output **dono kam**. Heart **neurogenic nahi**, myogenic hai.'
      },
      {
        id: 's19', c: '244,63,94', emoji: '⚠️', t: 'Step 19 · Disorders of circulatory system',
        body: [          "**Hypertension** ka matlab blood pressure persistently high rehna hai. Normal reference value commonly 120/80 mm Hg di jaati hai—120 systolic pressure (ventricular contraction) aur 80 diastolic pressure (ventricular relaxation) ko represent karta hai. NCERT chapter mein repeated measurement par 140/90 mm Hg ya usse zyada ko hypertension bataya gaya hai.",
          "Long-term hypertension heart aur blood vessels par extra load daal sakta hai aur heart, brain, kidney jaise organs ko damage ka risk badha sakta hai.",
          "**Coronary Artery Disease (CAD)/atherosclerosis:** coronary arteries heart muscle ko blood supply karti hain. Inki walls/lumen mein calcium, fat, cholesterol aur fibrous tissue ke deposits se lumen narrow ho sakta hai; heart muscle tak blood supply reduce hoti hai.",
          "**Angina pectoris** chest pain/discomfort hai jo heart muscle ko insufficient oxygen-rich blood milne par ho sakta hai. Ye especially exertion ke waqt noticeable ho sakta hai.",
          "Teen terms ko alag rakho: **heart failure** = heart body ki demand ke hisaab se effectively pump nahi kar paata; **cardiac arrest** = heart ki effective pumping suddenly stop ho jaati hai; **heart attack** = coronary blood supply obstruct hone se heart muscle ko damage hota hai. Ye related ho sakte hain, lekin synonyms nahi hain."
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

  CH.link = {
  "intro": "Body Fluids and Circulation ko transport ka ek integrated system samjho: blood vessels se tissue fluid banta hai, lymph uska excess return karti hai, heart flow ko pump karta hai aur nervous/hormonal signals heart activity adjust karte hain. Ye chapter cell biology, digestion, immunity aur neural control se directly connected hai.",
  "map": [
    [
      "Plasma as fluid matrix; RBC/WBC/platelets as formed elements",
      "Class XI · Ch 8 — Cell: The Unit of Life",
      "Blood connective tissue ke cell-like formed elements aur matrix ka real biological example hai."
    ],
    [
      "Plasma proteins, enzymes, haemoglobin, ions",
      "Class XI · Ch 9 — Biomolecules",
      "Proteins ke structure/function aur ions ka physiological role yahan apply hota hai."
    ],
    [
      "Villi, lacteals, fat absorption",
      "Class XI · Ch 16 — Digestion and Absorption",
      "Dietary lipids lacteals/lymph se transport hote hain; water-soluble nutrients blood capillaries mein."
    ],
    [
      "Lymphocytes, antibodies, inflammation",
      "Class XII · Ch 8 — Human Health and Disease",
      "WBC functions aur immune responses ko immunity chapter detail mein expand karta hai."
    ],
    [
      "SAN, AVN, autonomic regulation",
      "Class XI · Ch 18 — Neural Control and Coordination",
      "Autonomic nervous system heart rate aur conduction ko regulate karta hai."
    ],
    [
      "Adrenaline and cardiac output",
      "Class XI · Ch 19 — Chemical Coordination and Integration",
      "Adrenal medulla ke hormones heart activity ko stimulate kar sakte hain."
    ],
    [
      "G₀, cell division, RBC/platelet formation",
      "Class XI · Ch 10 — Cell Cycle and Cell Division",
      "Cell renewal, non-dividing heart cells aur megakaryocyte polyploidy cell-cycle concepts se link hote hain."
    ],
    [
      "Double circulation and gas transport",
      "Class XI · Ch 17 — Breathing and Exchange of Gases",
      "Lungs mein oxygenation aur systemic tissues mein gas exchange circulation par depend karta hai."
    ]
  ],
  "cards": [
    {
      "emoji": "🔬",
      "c": "56,189,248",
      "t": "Cell biology → blood as connective tissue",
      "links": [
        "Blood ka **plasma** extracellular fluid matrix ki tarah kaam karta hai; RBC, WBC aur platelets formed elements hain.",
        "Red bone marrow ke precursor cells division/differentiation se blood cells banate hain. Mature mammalian RBC nucleus lose kar deti hai, isliye mature RBC divide nahi karti.",
        "Platelets megakaryocytes ke fragments hain. Megakaryocyte ka polyploid/endomitotic behaviour cell-cycle chapter ka useful cross-link hai. [Extra]"
      ],
      "miss": "RBC, WBC aur platelets ko ek jaisi complete nucleated cells mat samjho—mature mammalian RBC anucleate aur platelets cell fragments hain.",
      "think": {
        "q": "Blood ko connective tissue kehne ka structural reason kya hai?",
        "a": "Blood mein fluid matrix plasma aur formed elements present hote hain; connective tissue ki tarah ye body regions ke beech substances transport karta hai."
      }
    },
    {
      "emoji": "⚗️",
      "c": "34,197,94",
      "t": "Biomolecules → plasma proteins and haemoglobin",
      "links": [
        "**Fibrinogen** plasma protein clotting ke liye precursor provide karta hai; thrombin ise fibrin mein convert karta hai.",
        "**Globulins** primarily defence mechanisms mein aur **albumins** osmotic balance maintain karne mein help karte hain.",
        "**Haemoglobin** iron-containing protein hai jo respiratory gases, mainly oxygen, transport karta hai.",
        "Na⁺, Ca²⁺, Mg²⁺, HCO₃⁻ aur Cl⁻ jaise ions plasma mein dissolved rehte hain; Ca²⁺ clotting cascade ke liye bhi important hai."
      ],
      "miss": "Fibrinogen, globulins aur albumins teeno plasma proteins hain, lekin functions alag-alag: clotting, defence, osmotic balance.",
      "think": {
        "q": "Plasma se clotting factors remove kar dein toh kya bachega?",
        "a": "Serum. Isliye serum ko plasma without clotting factors ke roop mein define karte hain."
      }
    },
    {
      "emoji": "🥗",
      "c": "245,158,11",
      "t": "Digestion → lacteals and fat transport",
      "links": [
        "Small intestine villi mein blood capillaries aur lymph capillaries (lacteals) dono hote hain.",
        "Glucose aur amino acids jaise water-soluble products blood capillaries mein absorb hote hain.",
        "Dietary fats enterocytes mein process hone ke baad chylomicron particles ke roop mein lacteals mein enter karte hain; lymph unhe blood circulation tak le jaati hai. [Extra detail]"
      ],
      "miss": "Sab absorbed nutrients same route se nahi jaate—fats ka major route lacteal/lymph hai; glucose aur amino acids blood capillaries mein enter karte hain.",
      "think": {
        "q": "Intestinal villus mein fat absorption ko blood capillary ke bajay lacteal se kyun link karte hain?",
        "a": "Dietary lipids chylomicron particles ke roop mein lymphatic lacteal mein enter karte hain; baad mein lymph unhe venous blood mein return karti hai."
      }
    },
    {
      "emoji": "🛡️",
      "c": "236,72,153",
      "t": "Immunity → WBC and lymphocytes",
      "links": [
        "Neutrophils aur monocytes phagocytosis karke foreign organisms/particles ko engulf karte hain.",
        "B aur T lymphocytes adaptive immune responses mein involved hote hain; B cells antibodies aur T cells cell-mediated immunity se linked hain. [Extra detail]",
        "Basophils histamine, serotonin aur heparin release karke inflammatory reactions mein role play karte hain; eosinophils infection resistance aur allergic reactions se associated hain."
      ],
      "miss": "WBCs ka ek hi function nahi hota. Har subtype ka role alag hai; especially granulocyte/agranulocyte classification ko function ke saath map karo.",
      "think": {
        "q": "B aur T lymphocytes dono kis broad function ke liye important hain?",
        "a": "Body ke immune responses. Unke specific mechanisms Human Health and Disease ke immunity section mein expand hote hain."
      }
    },
    {
      "emoji": "🧠",
      "c": "139,92,246",
      "t": "Neural control → heart ka impulse pathway",
      "links": [
        "Heart ka natural impulse SAN se start hota hai, AVN tak aata hai, phir AV bundle, bundle branches aur Purkinje fibres ke through ventricles tak pahunchta hai.",
        "Medulla oblongata ka cardiovascular control centre autonomic nerves ke through heart activity moderate karta hai.",
        "Sympathetic stimulation heart rate/contractility badhata hai; parasympathetic stimulation heart rate aur conduction speed reduce karta hai."
      ],
      "miss": "Heart **myogenic** hai: heartbeat initiate karne ke liye normal condition mein external nerve impulse ki zaroorat nahi. ANS activity ko modify karta hai.",
      "think": {
        "q": "SAN ko pacemaker kyun kehte hain?",
        "a": "SAN spontaneous action potentials sabse fast rate (around 70–75/min) generate karta hai aur normal heartbeat rhythm set karta hai."
      }
    },
    {
      "emoji": "🧪",
      "c": "245,158,11",
      "t": "Chemical coordination → adrenaline and cardiac output",
      "links": [
        "Adrenal medulla adrenaline/noradrenaline release karti hai; ye sympathetic-like effects ke through heart activity aur cardiac output increase kar sakte hain.",
        "Exercise/stress mein body tissues ki O₂/nutrient demand badhti hai. Heart rate aur stroke volume increase karke cardiac output adjust karta hai."
      ],
      "miss": "Neural aur hormonal regulation alag pathways hain, lekin dono heart performance ko coordinate karte hain.",
      "think": {
        "q": "Adrenaline release hone par cardiac output generally kis direction mein change hota hai?",
        "a": "Increase. Adrenal medullary hormones heart rate/contractile activity stimulate karte hain."
      }
    },
    {
      "emoji": "🫁",
      "c": "56,189,248",
      "t": "Breathing → pulmonary and systemic circulation",
      "links": [
        "Pulmonary circulation deoxygenated blood ko right ventricle se lungs tak le jaati hai; gas exchange ke baad pulmonary veins oxygenated blood ko left atrium mein return karti hain.",
        "Systemic circulation left ventricle se oxygenated blood body tissues tak deliver karti hai; capillaries par O₂/CO₂ exchange hota hai.",
        "Pulmonary artery deoxygenated blood aur pulmonary vein oxygenated blood carry karti hain—artery/vein ka naam direction se decide hota hai, oxygen content se nahi."
      ],
      "miss": "Artery = heart se away; vein = heart ki taraf. Isliye pulmonary artery ek important exception jaisi lagti hai, lekin naming rule follow karti hai.",
      "think": {
        "q": "Pulmonary artery mein blood deoxygenated hone ke baad bhi woh artery kyun hai?",
        "a": "Kyunki woh blood ko heart (right ventricle) se away lungs ki taraf le jaati hai. Vessel ka naam direction ke basis par hai."
      }
    },
    {
      "emoji": "🧬",
      "c": "34,197,94",
      "t": "Cell Cycle → tissue renewal and G₀",
      "links": [
        "Blood-forming cells red bone marrow mein divide/differentiate hoke RBCs, WBCs aur platelets ke precursors banate hain.",
        "Mature mammalian RBC anucleate hoti hai aur divide nahi karti; old cells remove hoti hain aur new cells continuously produce hoti hain.",
        "Heart muscle cells ka proliferation limited hota hai; G₀/quiescent state ka idea cardiac tissue mein useful hai."
      ],
      "miss": "G₀ ka matlab cell dead nahi. Quiescent cells metabolically active reh sakti hain, lekin proliferate nahi karti.",
      "think": {
        "q": "Blood ke kaunse formed element fragments hote hain aur kis cell se aate hain?",
        "a": "Platelets; ye bone marrow ke megakaryocytes se produce/release hote hain."
      }
    }
  ],
  "missed": [
    {
      "t": "Plasma vs serum",
      "body": "Plasma mein clotting factors hote hain; serum plasma se clotting factors remove hone ke baad bacha fluid hai."
    },
    {
      "t": "Antigen vs antibody",
      "body": "ABO antigen RBC surface par hota hai; natural antibodies plasma mein hoti hain. Donor-recipient compatibility isi interaction par depend karti hai."
    },
    {
      "t": "Artery vs vein",
      "body": "Artery blood ko heart se away le jaati hai; vein blood ko heart ki taraf laati hai. Oxygenation se classification decide nahi hoti."
    },
    {
      "t": "Blood vs lymph route",
      "body": "Tissue fluid ka excess lymphatic vessels collect karke major veins mein return karti hain; intestinal fats lacteals se lymph mein enter karte hain."
    },
    {
      "t": "Heart sounds",
      "body": "Lub = AV valves (tricuspid + bicuspid) close; Dub = semilunar valves close."
    }
  ]
};

  window.NCERT_CHAPTERS.push(CH);
  try { delete window.__NC15; } catch (_) { window.__NC15 = null; }
})();
