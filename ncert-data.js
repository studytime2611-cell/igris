/* =====================================================================
   IGRIS NCERT Biology Revision Data (window.NCERT_DATA)
   Add new chapters inside the array below — UI updates automatically!
   ===================================================================== */
window.NCERT_DATA = [
  {
    id: 'bio-living-world',
    subject: 'Biology',
    classLevel: 'Class 11',
    unit: 'Diversity in the Living World',
    title: 'The Living World',
    pyqWeight: '1–2 Q/yr',
    readTime: '12 min',
    subtitle: 'Full step-by-step NCERT concept breakdown, taxonomic hierarchy flowchart, comparison tables, NEET traps & PYQ focus.',
    concepts: [
      {
        title: '1. Defining vs Non-Defining Properties of Living',
        badge: 'CONCEPT CORE',
        color: 'nc-cyan',
        steps: [
          { h: 'Growth (Non-defining)', t: 'Increase in mass and increase in number of individuals are twin characteristics. Mountains/boulders also grow by accumulation of material externally, so growth alone is NOT a defining property.' },
          { h: 'Reproduction (Non-defining)', t: 'Mules, sterile worker bees, and infertile human couples do NOT reproduce — yet they are living.' },
          { h: 'Metabolism (Defining)', t: 'Sum total of all chemical reactions in the body. No non-living object exhibits metabolism. Isolated metabolic reactions in vitro are living reactions, not living things.' },
          { h: 'Cellular Organisation (Defining)', t: 'Defining feature of all life forms without exception.' },
          { h: 'Consciousness (Defining)', t: 'Ability to sense environment and respond to stimuli. Humans are the ONLY organism aware of themselves (self-consciousness).' }
        ]
      },
      {
        title: '2. Binomial Nomenclature Rules (ICBN / ICZN)',
        badge: 'HIGH YIELD',
        color: 'nc-emerald',
        steps: [
          { h: 'Language & Script', t: 'Biological names are generally in Latin and written in italics (printed) or separately underlined (handwritten).' },
          { h: 'Genus + Specific Epithet', t: 'First word = Genus (starts with Capital letter). Second word = specific epithet (starts with small letter). Example: Mangifera indica.' },
          { h: 'Author Citation', t: 'Name of the author appears after specific epithet in abbreviated form: Mangifera indica Linn.' },
          { h: 'Full Forms', t: 'ICBN = International Code for Botanical Nomenclature. ICZN = International Code of Zoological Nomenclature.' }
        ]
      },
      {
        title: '3. Taxonomic Categories & Hierarchy',
        badge: 'STEP-BY-STEP',
        color: 'nc-cyan',
        steps: [
          { h: 'Ascending Order', t: 'Species → Genus → Family → Order → Class → Phylum (animals) / Division (plants) → Kingdom.' },
          { h: 'Common Characters Rule', t: 'As we go higher from Species to Kingdom, the number of common characteristics DECREASES (and complexity of determining relationships increases).' },
          { h: 'Mnemonic', t: 'Keep Pots Clean Or Family Gets Sick (Kingdom → Phylum → Class → Order → Family → Genus → Species).' }
        ]
      }
    ],
    flowcharts: [
      {
        title: 'Taxonomic Hierarchy (Specific → Broad)',
        nodes: [
          { label: 'Species (Lowest / Basic Unit)', sub: 'Maximum common characters • e.g., indica, leo, sapiens' },
          { label: 'Genus', sub: 'Group of related species • e.g., Panthera (leo, tigris, pardus)' },
          { label: 'Family', sub: 'Related genera • Plants: vegetative + reproductive features • e.g., Solanaceae, Felidae' },
          { label: 'Order', sub: 'Assemblage of families • e.g., Polymoniales, Carnivora' },
          { label: 'Class', sub: 'Related orders • e.g., Mammalia, Dicotyledonae' },
          { label: 'Phylum (Animals) / Division (Plants)', sub: 'Related classes • e.g., Chordata, Angiospermae' },
          { label: 'Kingdom (Highest Category)', sub: 'Minimum common characters • e.g., Animalia, Plantae' }
        ]
      }
    ],
    tables: [
      {
        title: 'NCERT Table 1.1 — Organisms with Taxonomic Categories',
        headers: ['Common Name', 'Biological Name', 'Genus', 'Family', 'Order', 'Class', 'Phylum / Division'],
        rows: [
          ['Man', 'Homo sapiens', 'Homo', 'Hominidae', 'Primata', 'Mammalia', 'Chordata'],
          ['Housefly', 'Musca domestica', 'Musca', 'Muscidae', 'Diptera', 'Insecta', 'Arthropoda'],
          ['Mango', 'Mangifera indica', 'Mangifera', 'Anacardiaceae', 'Sapindales', 'Dicotyledonae', 'Angiospermae'],
          ['Wheat', 'Triticum aestivum', 'Triticum', 'Poaceae', 'Poales', 'Monocotyledonae', 'Angiospermae']
        ]
      },
      {
        title: 'Quick Comparison — Defining vs Non-Defining Features',
        headers: ['Feature', 'Defining?', 'NCERT Reason / Exception'],
        rows: [
          ['Growth', 'No', 'Non-living things also grow by external accumulation'],
          ['Reproduction', 'No', 'Mules, sterile worker bees, infertile couples'],
          ['Metabolism', 'Yes', 'Universal; in vitro reaction is living reaction, not living thing'],
          ['Cellular Organisation', 'Yes', 'Present in all living organisms without exception'],
          ['Consciousness', 'Yes', 'Photoperiod affects reproduction in seasonal breeders']
        ]
      }
    ],
    traps: [
      { wrong: 'Growth and reproduction are defining properties of living organisms.', right: 'Trap! Only Metabolism, Cellular Organisation & Consciousness are defining.' },
      { wrong: 'In vitro metabolic reactions are living organisms.', right: 'No! They are living REACTIONS, NOT living things.' },
      { wrong: 'As we move from Species to Kingdom, similarity increases.', right: 'Opposite! Common characters DECREASE as we go higher.' },
      { wrong: 'Plants use "Phylum" in taxonomic hierarchy.', right: 'Animals use Phylum; Plants use Division.' },
      { wrong: 'Polymoniales is grouped mainly on vegetative characters.', right: 'Trap! Order Polymoniales (Convolvulaceae, Solanaceae) is based on FLORAL characters.' }
    ],
    pyqs: [
      { yr: 'NEET 2022', q: 'Which of the following is NOT correct for taxonomic categories?', a: 'Kingdom has the maximum common characters (False — Species has maximum).' },
      { yr: 'NEET 2021', q: 'Housefly classification: Musca domestica belongs to which family & order?', a: 'Family: Muscidae | Order: Diptera | Class: Insecta | Phylum: Arthropoda.' },
      { yr: 'NEET 2019', q: 'Select the correctly written scientific name of Mango.', a: 'Mangifera indica Linn. (Genus capital, epithet small, italics/underlined, author abbreviated).' },
      { yr: 'NEET 2016', q: 'Nomenclature is governed by certain universal rules. Which one is contrary?', a: 'Biological names can be written in any language (False — Latin origin).' }
    ]
  },
  {
  "id": "bio-breathing-exchange-gases",
  "subject": "Biology",
  "classLevel": "Class 11",
  "unit": "Human Physiology",
  "title": "Breathing and Exchange of Gases",
  "pyqWeight": "1–2 Q/yr",
  "readTime": "35–45 min",
  "subtitle": "NCERT-aligned detailed chapter guide: respiratory organs, human airway, breathing mechanics, volumes, gas exchange, transport, regulation and disorders. Concepts are arranged by topic—not copied line-by-line.",
  "concepts": [
    {
      "title": "1. Introduction — Breathing, Respiration & the sequence of events",
      "badge": "NCERT 17 • CORE",
      "color": "nc-cyan",
      "steps": [
        {
          "h": "Why O₂ is continuously needed",
          "t": "Oxygen is used by organisms to indirectly break down nutrient molecules (such as glucose) and obtain energy for activities. Catabolic reactions also produce CO₂, which is harmful when it accumulates and must be removed."
        },
        {
          "h": "Breathing / pulmonary ventilation",
          "t": "Exchange of atmospheric air with CO₂-rich alveolar air: air is drawn in (inspiration) and released (expiration). NCERT commonly uses “breathing” for this ventilation process."
        },
        {
          "h": "Respiration — distinguish the broad process",
          "t": "Cellular respiration refers to cellular catabolic reactions that utilise O₂ and release CO₂ while deriving energy. Do not confuse physical ventilation with cellular oxidation."
        },
        {
          "h": "Five-step sequence",
          "t": "1) Pulmonary ventilation → 2) diffusion of O₂ and CO₂ across alveolar membrane → 3) transport of gases by blood → 4) diffusion between blood and tissues → 5) cellular utilisation of O₂ and release of CO₂."
        }
      ]
    },
    {
      "title": "2. Respiratory organs across animals (NCERT 17.1)",
      "badge": "COMPARISON • EXAMPLES",
      "color": "nc-emerald",
      "steps": [
        {
          "h": "Simple diffusion over body surface",
          "t": "Sponges, coelenterates and flatworms exchange O₂ and CO₂ across the entire body surface."
        },
        {
          "h": "Moist cuticle / skin — cutaneous respiration",
          "t": "Earthworms use their moist cuticle. Frogs (amphibians) can also respire through moist skin."
        },
        {
          "h": "Tracheal tubes",
          "t": "Insects have a network of tubes that transports atmospheric air within the body."
        },
        {
          "h": "Gills",
          "t": "Special vascularised gills are used by most aquatic arthropods and molluscs; fishes also use gills."
        },
        {
          "h": "Lungs",
          "t": "Vascularised lung structures are used by terrestrial forms; reptiles, birds and mammals respire through lungs. Mammals possess a well-developed respiratory system."
        }
      ]
    },
    {
      "title": "3. Human respiratory system — airway route & structures (17.1.1)",
      "badge": "PATH OF AIR • HIGH YIELD",
      "color": "nc-cyan",
      "steps": [
        {
          "h": "Air passage in correct order",
          "t": "External nostrils → nasal passage → nasal chamber → pharynx → larynx region / glottis → trachea → right & left primary bronchi → secondary bronchi → tertiary bronchi → bronchioles → terminal bronchioles → respiratory bronchioles → alveolar ducts → alveoli. NCERT describes the terminal bronchioles as ending in thin, irregular-walled, vascularised bag-like alveoli."
        },
        {
          "h": "Pharynx, larynx and epiglottis",
          "t": "Pharynx is a common passage for food and air. Larynx is a cartilaginous box for sound production (“sound box”). During swallowing, epiglottis covers the glottis to help prevent food from entering the larynx."
        },
        {
          "h": "Trachea and bronchial support",
          "t": "Trachea divides at the level of the 5th thoracic vertebra into right and left primary bronchi. Tracheae, primary/secondary/tertiary bronchi and initial bronchioles are supported by incomplete cartilaginous rings."
        },
        {
          "h": "Lungs, pleura and pleural fluid",
          "t": "Two lungs lie in the thoracic chamber and are covered by double-layered pleura. Outer pleural membrane is in close contact with thoracic lining; inner pleural membrane contacts lung surface. Pleural fluid between layers reduces friction on the lung surface."
        },
        {
          "h": "Conducting part vs exchange part",
          "t": "Conducting part: external nostrils up to terminal bronchioles. It transports air to alveoli, clears foreign particles, humidifies air and brings it to body temperature. Exchange/respiratory part: alveoli and their ducts; actual diffusion of O₂ and CO₂ occurs here."
        },
        {
          "h": "Thoracic chamber boundaries & why it matters",
          "t": "Thoracic chamber is anatomically airtight: vertebral column dorsally, sternum ventrally, ribs laterally, dome-shaped diaphragm below. Changes in thoracic cavity volume are reflected in pulmonary volume; we cannot directly alter pulmonary volume."
        }
      ]
    },
    {
      "title": "4. Mechanism of breathing — pressure-gradient logic (17.2)",
      "badge": "STEP-BY-STEP • MECHANISM",
      "color": "nc-amber",
      "steps": [
        {
          "h": "The governing rule",
          "t": "Air moves because a pressure gradient is created between atmosphere and lungs. Inspiration: intrapulmonary pressure becomes lower than atmospheric pressure. Expiration: intrapulmonary pressure becomes slightly higher than atmospheric pressure."
        },
        {
          "h": "Inspiration (active muscle contraction)",
          "t": "Diaphragm contracts and becomes flatter, increasing thoracic volume in the antero-posterior axis. External intercostal muscles contract, lifting ribs and sternum and increasing volume in the dorso-ventral axis. Thoracic and pulmonary volumes increase → intrapulmonary pressure falls below atmospheric → air enters lungs."
        },
        {
          "h": "Expiration (usual quiet expiration)",
          "t": "Diaphragm and intercostal muscles relax; diaphragm and sternum return toward normal positions. Thoracic volume and pulmonary volume decrease → intrapulmonary pressure rises above atmospheric → air is expelled."
        },
        {
          "h": "Forced breathing & breathing rate",
          "t": "Additional muscles in the abdomen can increase the strength of inspiration and expiration. Average healthy human breathing rate given by NCERT: 12–16 times/minute."
        },
        {
          "h": "Spirometer",
          "t": "A spirometer estimates volumes of air involved in breathing movements and is used for clinical assessment of pulmonary functions."
        }
      ]
    },
    {
      "title": "5. Respiratory volumes & capacities — formulas and meaning (17.2.1)",
      "badge": "NUMERICALS • MEMORISE",
      "color": "nc-violet",
      "steps": [
        {
          "h": "Tidal Volume (TV)",
          "t": "Air inspired or expired during normal respiration ≈ 500 mL. NCERT notes a healthy person can inspire/expire about 6,000–8,000 mL air per minute (minute ventilation range as stated in the text)."
        },
        {
          "h": "Inspiratory Reserve Volume (IRV)",
          "t": "Additional air that can be forcibly inspired after a normal inspiration; average ≈ 2,500–3,000 mL."
        },
        {
          "h": "Expiratory Reserve Volume (ERV)",
          "t": "Additional air that can be forcibly expired after a normal expiration; average ≈ 1,000–1,100 mL."
        },
        {
          "h": "Residual Volume (RV)",
          "t": "Air remaining in lungs even after forcible expiration; average ≈ 1,100–1,200 mL. It is not expelled by forced expiration."
        },
        {
          "h": "Inspiratory Capacity (IC)",
          "t": "Total air a person can inspire after a normal expiration. Formula: IC = TV + IRV."
        },
        {
          "h": "Expiratory Capacity (EC)",
          "t": "Total air a person can expire after a normal inspiration. Formula: EC = TV + ERV."
        },
        {
          "h": "Functional Residual Capacity (FRC)",
          "t": "Air remaining in lungs after a normal expiration. Formula: FRC = ERV + RV."
        },
        {
          "h": "Vital Capacity (VC)",
          "t": "Maximum air breathed in after a forced expiration, or maximum air breathed out after a forced inspiration. Formula: VC = IRV + TV + ERV."
        },
        {
          "h": "Total Lung Capacity (TLC)",
          "t": "Total air accommodated in lungs at the end of a forced inspiration. Formula: TLC = RV + ERV + TV + IRV = VC + RV."
        }
      ]
    },
    {
      "title": "6. Exchange of gases — partial pressures & diffusion membrane (17.3)",
      "badge": "GRADIENT • VALUES",
      "color": "nc-rose",
      "steps": [
        {
          "h": "Where exchange happens",
          "t": "Alveoli are primary sites of exchange; exchange also occurs between blood and tissues. O₂ and CO₂ move by simple diffusion, mainly according to partial-pressure gradients. Gas solubility and membrane thickness also influence diffusion rate."
        },
        {
          "h": "Partial pressure",
          "t": "Partial pressure is the pressure contributed by an individual gas in a gas mixture. Symbols: pO₂ and pCO₂. Direction of diffusion follows the respective partial-pressure gradient."
        },
        {
          "h": "NCERT values (mm Hg) — pO₂",
          "t": "Atmospheric air 159; alveoli 104; deoxygenated blood 40; oxygenated blood 95; tissues 40. Thus O₂ gradient: alveoli → deoxygenated blood, then oxygenated blood → tissues."
        },
        {
          "h": "NCERT values (mm Hg) — pCO₂",
          "t": "Atmospheric air 0.3; alveoli 40; deoxygenated blood 45; oxygenated blood 40; tissues 45. CO₂ gradient is opposite: tissues → blood → alveoli."
        },
        {
          "h": "Why CO₂ diffusion is effective",
          "t": "CO₂ is 20–25 times more soluble than O₂. So, per unit difference in partial pressure, substantially more CO₂ can diffuse through the membrane."
        },
        {
          "h": "Three layers of diffusion membrane",
          "t": "1) Thin squamous epithelium of alveoli; 2) endothelium of alveolar capillaries; 3) basement substance between them. The total membrane thickness is much less than a millimetre, favouring diffusion."
        }
      ]
    },
    {
      "title": "7. Transport of gases — O₂, haemoglobin & dissociation curve (17.4.1)",
      "badge": "OXYGEN TRANSPORT",
      "color": "nc-cyan",
      "steps": [
        {
          "h": "How O₂ travels in blood",
          "t": "About 97% of O₂ is transported by RBCs, while the remaining 3% is dissolved in plasma."
        },
        {
          "h": "Haemoglobin and oxyhaemoglobin",
          "t": "Haemoglobin is a red, iron-containing pigment in RBCs. O₂ binds reversibly to Hb to form oxyhaemoglobin. One Hb molecule can carry a maximum of four O₂ molecules."
        },
        {
          "h": "Factors influencing O₂–Hb binding",
          "t": "Binding primarily depends on pO₂. Other influencing factors: pCO₂, H⁺ concentration and temperature."
        },
        {
          "h": "Oxygen dissociation curve",
          "t": "Plot of percentage saturation of haemoglobin with O₂ against pO₂ gives a sigmoid (S-shaped) curve. It helps study effects of pCO₂, H⁺ and other factors on O₂ binding."
        },
        {
          "h": "Alveoli: loading conditions",
          "t": "High pO₂, low pCO₂, lower H⁺ concentration (less acidic) and lower temperature favour formation of oxyhaemoglobin."
        },
        {
          "h": "Tissues: unloading conditions",
          "t": "Low pO₂, high pCO₂, higher H⁺ concentration and higher temperature favour dissociation of O₂ from oxyhaemoglobin."
        },
        {
          "h": "O₂ delivered to tissues",
          "t": "Under normal physiological conditions, every 100 mL of oxygenated blood delivers around 5 mL O₂ to tissues."
        }
      ]
    },
    {
      "title": "8. Transport of CO₂ — bicarbonate, carbamino-Hb & reaction (17.4.2)",
      "badge": "CARBON DIOXIDE TRANSPORT",
      "color": "nc-emerald",
      "steps": [
        {
          "h": "Three transport forms",
          "t": "Approximately 70% as bicarbonate (HCO₃⁻); 20–25% bound to Hb as carbamino-haemoglobin; about 7% dissolved in plasma. NCERT describes bicarbonate formation mainly in RBCs."
        },
        {
          "h": "Carbonic anhydrase reaction",
          "t": "CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺. Carbonic anhydrase accelerates the reversible reaction; it is present at very high concentration in RBCs and in minute quantity in plasma."
        },
        {
          "h": "At tissues (CO₂ loading)",
          "t": "Catabolism makes pCO₂ high. CO₂ diffuses into blood/RBCs and is converted toward bicarbonate + H⁺; CO₂ binding to Hb is also favoured by high pCO₂ and low pO₂."
        },
        {
          "h": "At alveoli (CO₂ unloading)",
          "t": "Alveolar pCO₂ is low; the reaction proceeds in reverse, generating CO₂ and H₂O for release into alveoli. Carbamino-Hb also dissociates, delivering CO₂ to alveoli."
        },
        {
          "h": "Chloride shift (context for bicarbonate movement)",
          "t": "As bicarbonate formed in RBCs moves into plasma, chloride ions move into RBCs to maintain ionic balance (chloride shift). During reverse processing at lungs, the exchange reverses. Keep the direction associated with tissue CO₂ uptake vs alveolar release."
        },
        {
          "h": "CO₂ delivered to alveoli",
          "t": "Every 100 mL of deoxygenated blood delivers approximately 4 mL CO₂ to the alveoli."
        }
      ]
    },
    {
      "title": "9. Regulation of respiration (17.5)",
      "badge": "NEURAL CONTROL",
      "color": "nc-violet",
      "steps": [
        {
          "h": "Respiratory rhythm centre — medulla",
          "t": "A specialised centre in the medulla region of the brain is primarily responsible for generating/regulating respiratory rhythm."
        },
        {
          "h": "Pneumotaxic centre — pons",
          "t": "A centre in the pons can moderate the respiratory rhythm centre. Its neural signal can reduce the duration of inspiration and thereby alter respiratory rate."
        },
        {
          "h": "Chemosensitive area",
          "t": "Located adjacent to the rhythm centre; highly sensitive to CO₂ and H⁺. An increase activates it, and signals the rhythm centre to adjust breathing so these substances can be eliminated."
        },
        {
          "h": "Peripheral receptors",
          "t": "Receptors associated with the aortic arch and carotid artery also detect changes in CO₂ and H⁺ concentration and send signals to the rhythm centre."
        },
        {
          "h": "O₂ role — NCERT trap",
          "t": "NCERT states that the role of oxygen in regulation of respiratory rhythm is quite insignificant compared with CO₂/H⁺ sensing."
        }
      ]
    },
    {
      "title": "10. Disorders of respiratory system (17.6)",
      "badge": "NCERT DEFINITIONS",
      "color": "nc-amber",
      "steps": [
        {
          "h": "Asthma",
          "t": "Difficulty in breathing causing wheezing due to inflammation of bronchi and bronchioles."
        },
        {
          "h": "Emphysema",
          "t": "A chronic disorder in which alveolar walls are damaged, decreasing the respiratory surface. NCERT mentions cigarette smoking as one major cause."
        }
      ]
    }
  ],
  "flowcharts": [
    {
      "title": "Air pathway — conducting to exchange region",
      "nodes": [
        {
          "label": "External nostrils",
          "sub": "Entry"
        },
        {
          "label": "Nasal passage → nasal chamber",
          "sub": "Air travels; nasal chamber opens to pharynx"
        },
        {
          "label": "Pharynx → larynx / glottis",
          "sub": "Common food-air passage; epiglottis protects airway during swallowing"
        },
        {
          "label": "Trachea",
          "sub": "Divides at T5 into right and left primary bronchi"
        },
        {
          "label": "Primary → secondary → tertiary bronchi",
          "sub": "Branching airway tree"
        },
        {
          "label": "Bronchioles → terminal bronchioles",
          "sub": "End of conducting part"
        },
        {
          "label": "Respiratory bronchioles → alveolar ducts → alveoli",
          "sub": "Exchange part; diffusion occurs"
        }
      ]
    },
    {
      "title": "Inspiration vs expiration — causal chain",
      "nodes": [
        {
          "label": "Inspiration: diaphragm + external intercostals contract",
          "sub": "Diaphragm flattens; ribs/sternum lift"
        },
        {
          "label": "Thoracic volume increases",
          "sub": "Pulmonary volume increases too"
        },
        {
          "label": "Intrapulmonary pressure decreases",
          "sub": "Falls below atmospheric pressure"
        },
        {
          "label": "Air flows into lungs",
          "sub": "Inspiration"
        },
        {
          "label": "Expiration: muscles relax",
          "sub": "Thoracic/pulmonary volume decreases"
        },
        {
          "label": "Intrapulmonary pressure increases",
          "sub": "Rises slightly above atmospheric"
        },
        {
          "label": "Air flows out",
          "sub": "Expiration"
        }
      ]
    },
    {
      "title": "Gas exchange directions",
      "nodes": [
        {
          "label": "Alveoli (pO₂ high; pCO₂ lower than blood)",
          "sub": "O₂ 104; CO₂ 40 mm Hg"
        },
        {
          "label": "Pulmonary blood",
          "sub": "O₂ moves alveoli → blood; CO₂ blood → alveoli"
        },
        {
          "label": "Systemic blood",
          "sub": "Oxygenated blood O₂ 95; CO₂ 40 mm Hg"
        },
        {
          "label": "Tissues (pO₂ low; pCO₂ high)",
          "sub": "O₂ 40; CO₂ 45 mm Hg"
        }
      ]
    },
    {
      "title": "CO₂ carriage at tissue and lung",
      "nodes": [
        {
          "label": "Tissues: pCO₂ rises",
          "sub": "CO₂ diffuses into blood and RBCs"
        },
        {
          "label": "CO₂ + H₂O ⇌ H₂CO₃",
          "sub": "Carbonic anhydrase in RBCs"
        },
        {
          "label": "H₂CO₃ ⇌ HCO₃⁻ + H⁺",
          "sub": "Bicarbonate is the major transport form (~70%)"
        },
        {
          "label": "Blood carries CO₂ to lungs",
          "sub": "Carbamino-Hb ~20–25%; dissolved ~7%"
        },
        {
          "label": "Alveoli: low pCO₂",
          "sub": "Reaction reverses; CO₂ reforms"
        },
        {
          "label": "CO₂ diffuses into alveoli",
          "sub": "Released during expiration"
        }
      ]
    }
  ],
  "tables": [
    {
      "title": "Respiratory volumes — NCERT approximate values",
      "headers": [
        "Volume",
        "Meaning",
        "Approx. value"
      ],
      "rows": [
        [
          "TV",
          "Normal breath: inspired or expired",
          "500 mL"
        ],
        [
          "IRV",
          "Extra air forcibly inspired",
          "2,500–3,000 mL"
        ],
        [
          "ERV",
          "Extra air forcibly expired",
          "1,000–1,100 mL"
        ],
        [
          "RV",
          "Air left after forcible expiration",
          "1,100–1,200 mL"
        ]
      ]
    },
    {
      "title": "Pulmonary capacities — formulas",
      "headers": [
        "Capacity",
        "Definition",
        "Formula"
      ],
      "rows": [
        [
          "IC",
          "Air inspired after normal expiration",
          "TV + IRV"
        ],
        [
          "EC",
          "Air expired after normal inspiration",
          "TV + ERV"
        ],
        [
          "FRC",
          "Air left after normal expiration",
          "ERV + RV"
        ],
        [
          "VC",
          "Maximum air breathed in after forced expiration / out after forced inspiration",
          "IRV + TV + ERV"
        ],
        [
          "TLC",
          "Total air in lungs at end of forced inspiration",
          "RV + ERV + TV + IRV = VC + RV"
        ]
      ]
    },
    {
      "title": "Partial pressures of O₂ and CO₂ (mm Hg) — NCERT Table 17.1",
      "headers": [
        "Gas",
        "Atmospheric air",
        "Alveoli",
        "Deoxygenated blood",
        "Oxygenated blood",
        "Tissues"
      ],
      "rows": [
        [
          "O₂ (pO₂)",
          "159",
          "104",
          "40",
          "95",
          "40"
        ],
        [
          "CO₂ (pCO₂)",
          "0.3",
          "40",
          "45",
          "40",
          "45"
        ]
      ]
    },
    {
      "title": "Gas transport percentages",
      "headers": [
        "Gas / route",
        "Approx. proportion",
        "Transport detail"
      ],
      "rows": [
        [
          "O₂ by RBCs",
          "97%",
          "Mainly bound to haemoglobin"
        ],
        [
          "O₂ dissolved in plasma",
          "3%",
          "Dissolved form"
        ],
        [
          "CO₂ as bicarbonate",
          "~70%",
          "HCO₃⁻; mostly generated in RBCs"
        ],
        [
          "CO₂ as carbamino-Hb",
          "20–25%",
          "Bound to globin portion of Hb"
        ],
        [
          "CO₂ dissolved in plasma",
          "~7%",
          "Dissolved form"
        ]
      ]
    },
    {
      "title": "Alveoli loading vs tissue unloading — O₂-Hb",
      "headers": [
        "Factor",
        "Alveoli: O₂ binding favoured",
        "Tissues: O₂ release favoured"
      ],
      "rows": [
        [
          "pO₂",
          "High",
          "Low"
        ],
        [
          "pCO₂",
          "Low",
          "High"
        ],
        [
          "H⁺ concentration",
          "Lower",
          "Higher"
        ],
        [
          "Temperature",
          "Lower",
          "Higher"
        ],
        [
          "Hb outcome",
          "Oxyhaemoglobin forms",
          "O₂ dissociates"
        ]
      ]
    },
    {
      "title": "Respiratory system — structure and role",
      "headers": [
        "Part",
        "Key NCERT point / function"
      ],
      "rows": [
        [
          "Pharynx",
          "Common passage for food and air"
        ],
        [
          "Larynx",
          "Cartilaginous sound box"
        ],
        [
          "Epiglottis",
          "Covers glottis during swallowing"
        ],
        [
          "Trachea / bronchi / initial bronchioles",
          "Supported by incomplete cartilaginous rings"
        ],
        [
          "Pleural fluid",
          "Reduces friction on lung surface"
        ],
        [
          "Conducting part",
          "Nostrils to terminal bronchioles; transports, cleans, humidifies, warms air"
        ],
        [
          "Exchange part",
          "Alveoli and ducts; actual gas diffusion"
        ]
      ]
    }
  ],
  "traps": [
    {
      "wrong": "Inspiration occurs when intrapulmonary pressure is greater than atmospheric pressure.",
      "right": "Incorrect. Inspiration: intrapulmonary pressure falls below atmospheric pressure; expiration: it rises above."
    },
    {
      "wrong": "During inspiration, pulmonary volume decreases.",
      "right": "Thoracic volume rises → pulmonary volume rises → intrapulmonary pressure falls → air enters."
    },
    {
      "wrong": "Quiet expiration requires diaphragm contraction.",
      "right": "Quiet expiration follows relaxation of diaphragm and intercostal muscles; volume decreases and pressure rises."
    },
    {
      "wrong": "RV is included in vital capacity.",
      "right": "VC = IRV + TV + ERV. RV is excluded. TLC = VC + RV."
    },
    {
      "wrong": "FRC is the air remaining after forced expiration.",
      "right": "FRC is air remaining after normal expiration: ERV + RV. RV alone is after forcible expiration."
    },
    {
      "wrong": "Alveolar air pO₂ is 159 mm Hg.",
      "right": "159 mm Hg is atmospheric pO₂; alveolar pO₂ is 104 mm Hg (NCERT table)."
    },
    {
      "wrong": "CO₂ moves alveoli → tissues just like O₂.",
      "right": "CO₂ gradient is opposite: tissues (pCO₂ 45) → blood → alveoli (pCO₂ 40)."
    },
    {
      "wrong": "O₂ is transported mostly dissolved in plasma.",
      "right": "About 97% O₂ is carried by RBCs; only about 3% is dissolved in plasma."
    },
    {
      "wrong": "O₂-Hb binding is favoured in tissues by high CO₂ and high H⁺.",
      "right": "These conditions favour O₂ unloading. Alveoli loading is favoured by high pO₂, low pCO₂, lower H⁺ and lower temperature."
    },
    {
      "wrong": "Pneumotaxic centre is located in medulla.",
      "right": "Pneumotaxic centre is in pons; respiratory rhythm centre is in medulla."
    },
    {
      "wrong": "O₂ is the main regulator of respiratory rhythm according to NCERT.",
      "right": "NCERT says O₂ role is quite insignificant; CO₂ and H⁺ are sensed prominently."
    },
    {
      "wrong": "Asthma is caused by alveolar wall damage; emphysema is bronchiole inflammation.",
      "right": "Asthma: inflammation of bronchi/bronchioles with wheezing. Emphysema: alveolar wall damage and reduced respiratory surface."
    }
  ],
  "pyqs": [
    {
      "yr": "NEET 2024 (from supplied short-notes booklet)",
      "q": "Which conditions favour oxyhaemoglobin formation in alveoli?",
      "a": "High pO₂ and lower H⁺ concentration (option b in supplied booklet)."
    },
    {
      "yr": "NEET 2023 (from supplied short-notes booklet)",
      "q": "Vital capacity of lung is represented by which formula?",
      "a": "IRV + ERV + TV."
    },
    {
      "yr": "NEET 2022 (from supplied short-notes booklet)",
      "q": "Every 100 mL oxygenated blood delivers how much O₂ to tissues under normal physiological conditions?",
      "a": "Around 5 mL O₂."
    },
    {
      "yr": "NEET 2022 II (from supplied short-notes booklet)",
      "q": "Which brain region contains the pneumotaxic centre?",
      "a": "Pons; it can reduce duration of inspiration and alter respiratory rate."
    },
    {
      "yr": "NEET 2021 (from supplied short-notes booklet)",
      "q": "Select favourable conditions for oxyhaemoglobin formation at alveoli.",
      "a": "High pO₂, low pCO₂, lower H⁺ concentration and lower temperature."
    },
    {
      "yr": "NEET 2020 (from supplied short-notes booklet)",
      "q": "Which events occur during inspiration: diaphragm contraction, external intercostal contraction, pulmonary volume decrease, intrapulmonary pressure increase?",
      "a": "Diaphragm contraction and external intercostal muscle contraction (statements 1 and 2)."
    },
    {
      "yr": "NEET 2020 Covid (from supplied short-notes booklet)",
      "q": "Total lung capacity includes which volumes?",
      "a": "RV + ERV + TV + IRV."
    }
  ]
}
];
