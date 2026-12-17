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
  }
];
