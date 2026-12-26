/* IGRIS - NCERT Lab : Biology Class 11 · Chapter 6 - Anatomy of Flowering Plants
 * Data + widgets. Engine: ncert.js (v3: 🔗 Link & Think + 🎬 3D & Animation + 📜 NCERT Lines tabs).
 * Figures: ncert-img-6.js (embedded base64, cropped from the NCERT PDF "Anatomy of Flowering Plants" for personal study) + own SVG diagrams (secondary growth).
 * Text base: NCERT Biology XI (Reprint 2022-23), sections 6.1–6.4. [Extra] = NCERT text ke bahar ka point (exam me useful).
 * NOTE: tumhari annotated PDF sirf p.84–94 (6.4.1.1 tak) thi. Secondary growth ke baaki sections (6.4.1.2 → 6.4.3) NCERT ke hisaab se likhe hain — NCERT se ek baar line-by-line match kar lena.
 * NOTE: 🟢 = tumhari PDF me green highlight (PYQ me aayi line), 🟡 = yellow highlight (important line).
 */
(function () {
  'use strict';
  window.NCERT_CHAPTERS = window.NCERT_CHAPTERS || [];

  var SVG = {"f9": "<svg viewBox=\"0 0 760 260\" width=\"100%\" role=\"img\" aria-label=\"Secondary growth stages in dicot stem\"><text x=\"95\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">\u2460 Primary (young stem)</text><path d=\"M187,140 A92,92 0 1 1 3,140 A92,92 0 1 1 187,140 Z\" fill=\"#16a34a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M183,140 A88,88 0 1 1 7,140 A88,88 0 1 1 183,140 Z\" fill=\"#86efac\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M143,140 A48,48 0 1 1 47,140 A48,48 0 1 1 143,140 Z\" fill=\"#fde68a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><polygon points=\"142.0,134.0 142.0,146.0 154.1,144.2 154.1,135.8\" fill=\"#ef4444\"/><polygon points=\"154.1,135.8 154.1,144.2 164.0,146.0 164.0,134.0\" fill=\"#60a5fa\"/><polygon points=\"136.6,162.8 129.5,172.5 140.3,178.1 145.3,171.3\" fill=\"#ef4444\"/><polygon points=\"145.3,171.3 140.3,178.1 147.3,185.4 154.3,175.7\" fill=\"#60a5fa\"/><polygon points=\"115.2,182.8 103.8,186.6 109.3,197.5 117.3,194.9\" fill=\"#ef4444\"/><polygon points=\"117.3,194.9 109.3,197.5 110.6,207.5 122.0,203.8\" fill=\"#60a5fa\"/><polygon points=\"86.2,186.6 74.8,182.8 72.7,194.9 80.7,197.5\" fill=\"#ef4444\"/><polygon points=\"80.7,197.5 72.7,194.9 68.0,203.8 79.4,207.5\" fill=\"#60a5fa\"/><polygon points=\"60.5,172.5 53.4,162.8 44.7,171.3 49.7,178.1\" fill=\"#ef4444\"/><polygon points=\"49.7,178.1 44.7,171.3 35.7,175.7 42.7,185.4\" fill=\"#60a5fa\"/><polygon points=\"48.0,146.0 48.0,134.0 35.9,135.8 35.9,144.2\" fill=\"#ef4444\"/><polygon points=\"35.9,144.2 35.9,135.8 26.0,134.0 26.0,146.0\" fill=\"#60a5fa\"/><polygon points=\"53.4,117.2 60.5,107.5 49.7,101.9 44.7,108.7\" fill=\"#ef4444\"/><polygon points=\"44.7,108.7 49.7,101.9 42.7,94.6 35.7,104.3\" fill=\"#60a5fa\"/><polygon points=\"74.8,97.2 86.2,93.4 80.7,82.5 72.7,85.1\" fill=\"#ef4444\"/><polygon points=\"72.7,85.1 80.7,82.5 79.4,72.5 68.0,76.2\" fill=\"#60a5fa\"/><polygon points=\"103.8,93.4 115.2,97.2 117.3,85.1 109.3,82.5\" fill=\"#ef4444\"/><polygon points=\"109.3,82.5 117.3,85.1 122.0,76.2 110.6,72.5\" fill=\"#60a5fa\"/><polygon points=\"129.5,107.5 136.6,117.2 145.3,108.7 140.3,101.9\" fill=\"#ef4444\"/><polygon points=\"140.3,101.9 145.3,108.7 154.3,104.3 147.3,94.6\" fill=\"#60a5fa\"/><text x=\"285\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">\u2461 Intrafascicular cambium</text><path d=\"M377,140 A92,92 0 1 1 193,140 A92,92 0 1 1 377,140 Z\" fill=\"#16a34a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M373,140 A88,88 0 1 1 197,140 A88,88 0 1 1 373,140 Z\" fill=\"#86efac\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M333,140 A48,48 0 1 1 237,140 A48,48 0 1 1 333,140 Z\" fill=\"#fde68a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><polygon points=\"332.0,134.0 332.0,146.0 344.1,144.2 344.1,135.8\" fill=\"#ef4444\"/><polygon points=\"344.1,135.8 344.1,144.2 354.0,146.0 354.0,134.0\" fill=\"#60a5fa\"/><path d=\"M346.1,133.6 A61.4,61.4 0 0 1 346.1,146.4 L343.7,146.2 A59.0,59.0 0 0 0 343.7,133.8 Z\" fill=\"#ec4899\"/><polygon points=\"326.6,162.8 319.5,172.5 330.3,178.1 335.3,171.3\" fill=\"#ef4444\"/><polygon points=\"335.3,171.3 330.3,178.1 337.3,185.4 344.3,175.7\" fill=\"#60a5fa\"/><path d=\"M338.2,170.7 A61.4,61.4 0 0 1 330.6,181.1 L328.8,179.5 A59.0,59.0 0 0 0 336.1,169.5 Z\" fill=\"#ec4899\"/><polygon points=\"305.2,182.8 293.8,186.6 299.3,197.5 307.3,194.9\" fill=\"#ef4444\"/><polygon points=\"307.3,194.9 299.3,197.5 300.6,207.5 312.0,203.8\" fill=\"#60a5fa\"/><path d=\"M310.0,196.1 A61.4,61.4 0 0 1 297.8,200.1 L297.3,197.7 A59.0,59.0 0 0 0 309.0,193.9 Z\" fill=\"#ec4899\"/><polygon points=\"276.2,186.6 264.8,182.8 262.7,194.9 270.7,197.5\" fill=\"#ef4444\"/><polygon points=\"270.7,197.5 262.7,194.9 258.0,203.8 269.4,207.5\" fill=\"#60a5fa\"/><path d=\"M272.2,200.1 A61.4,61.4 0 0 1 260.0,196.1 L261.0,193.9 A59.0,59.0 0 0 0 272.7,197.7 Z\" fill=\"#ec4899\"/><polygon points=\"250.5,172.5 243.4,162.8 234.7,171.3 239.7,178.1\" fill=\"#ef4444\"/><polygon points=\"239.7,178.1 234.7,171.3 225.7,175.7 232.7,185.4\" fill=\"#60a5fa\"/><path d=\"M239.4,181.1 A61.4,61.4 0 0 1 231.8,170.7 L233.9,169.5 A59.0,59.0 0 0 0 241.2,179.5 Z\" fill=\"#ec4899\"/><polygon points=\"238.0,146.0 238.0,134.0 225.9,135.8 225.9,144.2\" fill=\"#ef4444\"/><polygon points=\"225.9,144.2 225.9,135.8 216.0,134.0 216.0,146.0\" fill=\"#60a5fa\"/><path d=\"M223.9,146.4 A61.4,61.4 0 0 1 223.9,133.6 L226.3,133.8 A59.0,59.0 0 0 0 226.3,146.2 Z\" fill=\"#ec4899\"/><polygon points=\"243.4,117.2 250.5,107.5 239.7,101.9 234.7,108.7\" fill=\"#ef4444\"/><polygon points=\"234.7,108.7 239.7,101.9 232.7,94.6 225.7,104.3\" fill=\"#60a5fa\"/><path d=\"M231.8,109.3 A61.4,61.4 0 0 1 239.4,98.9 L241.2,100.5 A59.0,59.0 0 0 0 233.9,110.5 Z\" fill=\"#ec4899\"/><polygon points=\"264.8,97.2 276.2,93.4 270.7,82.5 262.7,85.1\" fill=\"#ef4444\"/><polygon points=\"262.7,85.1 270.7,82.5 269.4,72.5 258.0,76.2\" fill=\"#60a5fa\"/><path d=\"M260.0,83.9 A61.4,61.4 0 0 1 272.2,79.9 L272.7,82.3 A59.0,59.0 0 0 0 261.0,86.1 Z\" fill=\"#ec4899\"/><polygon points=\"293.8,93.4 305.2,97.2 307.3,85.1 299.3,82.5\" fill=\"#ef4444\"/><polygon points=\"299.3,82.5 307.3,85.1 312.0,76.2 300.6,72.5\" fill=\"#60a5fa\"/><path d=\"M297.8,79.9 A61.4,61.4 0 0 1 310.0,83.9 L309.0,86.1 A59.0,59.0 0 0 0 297.3,82.3 Z\" fill=\"#ec4899\"/><polygon points=\"319.5,107.5 326.6,117.2 335.3,108.7 330.3,101.9\" fill=\"#ef4444\"/><polygon points=\"330.3,101.9 335.3,108.7 344.3,104.3 337.3,94.6\" fill=\"#60a5fa\"/><path d=\"M330.6,98.9 A61.4,61.4 0 0 1 338.2,109.3 L336.1,110.5 A59.0,59.0 0 0 0 328.8,100.5 Z\" fill=\"#ec4899\"/><text x=\"475\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">\u2462 + Interfascicular = ring</text><path d=\"M567,140 A92,92 0 1 1 383,140 A92,92 0 1 1 567,140 Z\" fill=\"#16a34a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M563,140 A88,88 0 1 1 387,140 A88,88 0 1 1 563,140 Z\" fill=\"#86efac\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M523,140 A48,48 0 1 1 427,140 A48,48 0 1 1 523,140 Z\" fill=\"#fde68a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><polygon points=\"522.0,134.0 522.0,146.0 534.1,144.2 534.1,135.8\" fill=\"#ef4444\"/><polygon points=\"534.1,135.8 534.1,144.2 544.0,146.0 544.0,134.0\" fill=\"#60a5fa\"/><polygon points=\"516.6,162.8 509.5,172.5 520.3,178.1 525.3,171.3\" fill=\"#ef4444\"/><polygon points=\"525.3,171.3 520.3,178.1 527.3,185.4 534.3,175.7\" fill=\"#60a5fa\"/><polygon points=\"495.2,182.8 483.8,186.6 489.3,197.5 497.3,194.9\" fill=\"#ef4444\"/><polygon points=\"497.3,194.9 489.3,197.5 490.6,207.5 502.0,203.8\" fill=\"#60a5fa\"/><polygon points=\"466.2,186.6 454.8,182.8 452.7,194.9 460.7,197.5\" fill=\"#ef4444\"/><polygon points=\"460.7,197.5 452.7,194.9 448.0,203.8 459.4,207.5\" fill=\"#60a5fa\"/><polygon points=\"440.5,172.5 433.4,162.8 424.7,171.3 429.7,178.1\" fill=\"#ef4444\"/><polygon points=\"429.7,178.1 424.7,171.3 415.7,175.7 422.7,185.4\" fill=\"#60a5fa\"/><polygon points=\"428.0,146.0 428.0,134.0 415.9,135.8 415.9,144.2\" fill=\"#ef4444\"/><polygon points=\"415.9,144.2 415.9,135.8 406.0,134.0 406.0,146.0\" fill=\"#60a5fa\"/><polygon points=\"433.4,117.2 440.5,107.5 429.7,101.9 424.7,108.7\" fill=\"#ef4444\"/><polygon points=\"424.7,108.7 429.7,101.9 422.7,94.6 415.7,104.3\" fill=\"#60a5fa\"/><polygon points=\"454.8,97.2 466.2,93.4 460.7,82.5 452.7,85.1\" fill=\"#ef4444\"/><polygon points=\"452.7,85.1 460.7,82.5 459.4,72.5 448.0,76.2\" fill=\"#60a5fa\"/><polygon points=\"483.8,93.4 495.2,97.2 497.3,85.1 489.3,82.5\" fill=\"#ef4444\"/><polygon points=\"489.3,82.5 497.3,85.1 502.0,76.2 490.6,72.5\" fill=\"#60a5fa\"/><polygon points=\"509.5,107.5 516.6,117.2 525.3,108.7 520.3,101.9\" fill=\"#ef4444\"/><polygon points=\"520.3,101.9 525.3,108.7 534.3,104.3 527.3,94.6\" fill=\"#60a5fa\"/><path d=\"M537.0,140.0 A62,62 0 1 1 537.0,139.9 L533.5,139.9 A58.5,58.5 0 1 0 533.5,140.0 Z\" fill=\"#ec4899\" fill-rule=\"evenodd\"/><text x=\"665\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">\u2463 Cambium active: wood + bast</text><path d=\"M757,140 A92,92 0 1 1 573,140 A92,92 0 1 1 757,140 Z\" fill=\"#16a34a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M753,140 A88,88 0 1 1 577,140 A88,88 0 1 1 753,140 Z\" fill=\"#86efac\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M709,140 A44,44 0 1 1 621,140 A44,44 0 1 1 709,140 Z\" fill=\"#fde68a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M721,140 A56,56 0 1 1 609,140 A56,56 0 1 1 721,140 Z M709,140 A44,44 0 1 0 621,140 A44,44 0 1 0 709,140 Z\" fill=\"#ef4444\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M741,140 A76,76 0 1 1 589,140 A76,76 0 1 1 741,140 Z M721,140 A56,56 0 1 0 609,140 A56,56 0 1 0 721,140 Z\" fill=\"#f97316\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M744,140 A79,79 0 1 1 586,140 A79,79 0 1 1 744,140 Z M741,140 A76,76 0 1 0 589,140 A76,76 0 1 0 741,140 Z\" fill=\"#ec4899\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M749,140 A84,84 0 1 1 581,140 A84,84 0 1 1 749,140 Z M744,140 A79,79 0 1 0 586,140 A79,79 0 1 0 744,140 Z\" fill=\"#60a5fa\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M753,140 A88,88 0 1 1 577,140 A88,88 0 1 1 753,140 Z M749,140 A84,84 0 1 0 581,140 A84,84 0 1 0 749,140 Z\" fill=\"#1e3a8a\" fill-opacity=\"0.6\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M761,140 A96,96 0 1 1 569,140 A96,96 0 1 1 761,140 Z M753,140 A88,88 0 1 0 577,140 A88,88 0 1 0 753,140 Z\" fill=\"#86efac\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M764,140 A99,99 0 1 1 566,140 A99,99 0 1 1 764,140 Z M761,140 A96,96 0 1 0 569,140 A96,96 0 1 0 761,140 Z\" fill=\"#16a34a\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><rect x=\"12\" y=\"244\" width=\"10\" height=\"10\" fill=\"#fde68a\"/><text x=\"26\" y=\"253\" text-anchor=\"start\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Pith</text><rect x=\"70\" y=\"244\" width=\"10\" height=\"10\" fill=\"#ef4444\"/><text x=\"84\" y=\"253\" text-anchor=\"start\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Primary xylem</text><rect x=\"182\" y=\"244\" width=\"10\" height=\"10\" fill=\"#f97316\"/><text x=\"196\" y=\"253\" text-anchor=\"start\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Secondary xylem</text><rect x=\"306\" y=\"244\" width=\"10\" height=\"10\" fill=\"#ec4899\"/><text x=\"320\" y=\"253\" text-anchor=\"start\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Cambium</text><rect x=\"382\" y=\"244\" width=\"10\" height=\"10\" fill=\"#60a5fa\"/><text x=\"396\" y=\"253\" text-anchor=\"start\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Phloem</text><rect x=\"452\" y=\"244\" width=\"10\" height=\"10\" fill=\"#86efac\"/><text x=\"466\" y=\"253\" text-anchor=\"start\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Cortex</text><text x=\"285\" y=\"248\" text-anchor=\"start\" font-size=\"9\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\"></text></svg>", "f10": "<svg viewBox=\"0 0 720 430\" width=\"100%\" role=\"img\" aria-label=\"T.S. of old woody stem\"><path d=\"M405,215 A200,200 0 1 1 5,215 A200,200 0 1 1 405,215 Z\" fill=\"#78350f\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M391,215 A186,186 0 1 1 19,215 A186,186 0 1 1 391,215 Z\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M381,215 A176,176 0 1 1 29,215 A176,176 0 1 1 381,215 Z\" fill=\"#fb923c\" fill-opacity=\"0.0\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M377,215 A172,172 0 1 1 33,215 A172,172 0 1 1 377,215 Z\" fill=\"#bfdbfe\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M365,215 A160,160 0 1 1 45,215 A160,160 0 1 1 365,215 Z\" fill=\"#ec4899\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M363,215 A158,158 0 1 1 47,215 A158,158 0 1 1 363,215 Z\" fill=\"#fcd34d\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M303,215 A98,98 0 1 1 107,215 A98,98 0 1 1 303,215 Z\" fill=\"#7c2d12\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M245,215 A40,40 0 1 1 165,215 A40,40 0 1 1 245,215 Z M240,215 A35,35 0 1 0 170,215 A35,35 0 1 0 240,215 Z\" fill=\"#9a3412\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M259,215 A54,54 0 1 1 151,215 A54,54 0 1 1 259,215 Z M254,215 A49,49 0 1 0 156,215 A49,49 0 1 0 254,215 Z\" fill=\"#9a3412\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M273,215 A68,68 0 1 1 137,215 A68,68 0 1 1 273,215 Z M268,215 A63,63 0 1 0 142,215 A63,63 0 1 0 268,215 Z\" fill=\"#9a3412\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M287,215 A82,82 0 1 1 123,215 A82,82 0 1 1 287,215 Z M282,215 A77,77 0 1 0 128,215 A77,77 0 1 0 282,215 Z\" fill=\"#9a3412\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M301,215 A96,96 0 1 1 109,215 A96,96 0 1 1 301,215 Z M296,215 A91,91 0 1 0 114,215 A91,91 0 1 0 296,215 Z\" fill=\"#9a3412\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M315,215 A110,110 0 1 1 95,215 A110,110 0 1 1 315,215 Z M310,215 A105,105 0 1 0 100,215 A105,105 0 1 0 310,215 Z\" fill=\"#9a3412\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M329,215 A124,124 0 1 1 81,215 A124,124 0 1 1 329,215 Z M324,215 A119,119 0 1 0 86,215 A119,119 0 1 0 324,215 Z\" fill=\"#fbbf24\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M343,215 A138,138 0 1 1 67,215 A138,138 0 1 1 343,215 Z M338,215 A133,133 0 1 0 72,215 A133,133 0 1 0 338,215 Z\" fill=\"#fbbf24\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M357,215 A152,152 0 1 1 53,215 A152,152 0 1 1 357,215 Z M352,215 A147,147 0 1 0 58,215 A147,147 0 1 0 352,215 Z\" fill=\"#fbbf24\" fill-opacity=\"0.55\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M231,215 A26,26 0 1 1 179,215 A26,26 0 1 1 231,215 Z\" fill=\"#fde68a\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M236,215 A31,31 0 1 1 174,215 A31,31 0 1 1 236,215 Z M231,215 A26,26 0 1 0 179,215 A26,26 0 1 0 231,215 Z\" fill=\"#ef4444\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><line x1=\"236.0\" y1=\"215.0\" x2=\"375.0\" y2=\"215.0\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"231.8467875173176\" y1=\"230.5\" x2=\"352.2243186433546\" y2=\"300.0\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"220.5\" y1=\"241.8467875173176\" x2=\"290.0\" y2=\"362.22431864335454\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"205.0\" y1=\"246.0\" x2=\"205.0\" y2=\"385.0\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"189.5\" y1=\"241.8467875173176\" x2=\"120.00000000000004\" y2=\"362.2243186433546\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"178.1532124826824\" y1=\"230.5\" x2=\"57.77568135664541\" y2=\"300.0\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"174.0\" y1=\"215.0\" x2=\"35.0\" y2=\"215.00000000000003\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"178.1532124826824\" y1=\"199.5\" x2=\"57.775681356645435\" y2=\"130.0\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"189.5\" y1=\"188.15321248268242\" x2=\"119.99999999999993\" y2=\"67.77568135664546\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"205.0\" y1=\"184.0\" x2=\"204.99999999999997\" y2=\"45.0\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"220.5\" y1=\"188.1532124826824\" x2=\"290.0\" y2=\"67.77568135664544\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"231.84678751731758\" y1=\"199.5\" x2=\"352.22431864335454\" y2=\"129.99999999999994\" stroke=\"#ffffff\" stroke-width=\"1\" stroke-opacity=\"0.45\"/><line x1=\"205\" y1=\"215\" x2=\"434\" y2=\"37\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"205\" cy=\"215\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"40\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Pith (centre)</text><line x1=\"233\" y1=\"215\" x2=\"434\" y2=\"69\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"233\" cy=\"215\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"72\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Primary xylem (intact)</text><line x1=\"265\" y1=\"195\" x2=\"434\" y2=\"107\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"265\" cy=\"195\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"110\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Heartwood \u2014 dark, dead, supports</text><line x1=\"333\" y1=\"175\" x2=\"434\" y2=\"147\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"333\" cy=\"175\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"150\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Sapwood \u2014 light, conducts</text><line x1=\"365\" y1=\"207\" x2=\"434\" y2=\"187\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"365\" cy=\"207\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"190\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Vascular cambium</text><line x1=\"372\" y1=\"219\" x2=\"434\" y2=\"223\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"372\" cy=\"219\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"226\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Secondary phloem (bast)</text><line x1=\"385\" y1=\"223\" x2=\"434\" y2=\"259\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"385\" cy=\"223\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"262\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Secondary cortex (phelloderm)</text><line x1=\"398\" y1=\"229\" x2=\"434\" y2=\"295\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"398\" cy=\"229\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"298\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Cork (phellem) + bark</text><line x1=\"325\" y1=\"295\" x2=\"434\" y2=\"331\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"325\" cy=\"295\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"334\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Secondary medullary ray</text><line x1=\"289\" y1=\"281\" x2=\"434\" y2=\"367\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><circle cx=\"289\" cy=\"281\" r=\"2.5\" fill=\"currentColor\" fill-opacity=\"0.9\" stroke=\"none\"/><text x=\"440\" y=\"370\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Annual ring = spring + autumn wood</text></svg>", "f11": "<svg viewBox=\"0 0 780 330\" width=\"100%\" role=\"img\" aria-label=\"Periderm and lenticel\"><rect x=\"40.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"55.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"70.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"85.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"100.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"115.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"130.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"145.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"160.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"175.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"190.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"205.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"220.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"250.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"265.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"280.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"295.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"310.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"325.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"340.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"355.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"370.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"385.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"400.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"415.0\" y=\"20\" width=\"15.0\" height=\"22\" fill=\"#78350f\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"55.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"70.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"85.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"100.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"115.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"130.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"145.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"160.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"175.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"190.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"205.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"220.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"250.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"265.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"280.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"295.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"310.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"325.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"340.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"355.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"370.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"385.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"400.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"415.0\" y=\"42\" width=\"15.0\" height=\"22\" fill=\"#a16207\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"55.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"70.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"85.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"100.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"115.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"130.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"145.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"160.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"175.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"190.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"205.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"220.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"250.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"265.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"280.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"295.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"310.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"325.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"340.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"355.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"370.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"385.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"400.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"415.0\" y=\"64\" width=\"15.0\" height=\"22\" fill=\"#ca8a04\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"55.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"70.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"85.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"100.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"115.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"130.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"145.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"160.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"175.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"190.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"205.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"220.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"250.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"265.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"280.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"295.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"310.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"325.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"340.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"355.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"370.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"385.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"400.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"415.0\" y=\"88\" width=\"15.0\" height=\"14\" fill=\"#f43f5e\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"57.7\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"75.5\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"93.2\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"110.9\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"128.6\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"146.4\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"164.1\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"181.8\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"199.5\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"217.3\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"252.7\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"270.5\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"288.2\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"305.9\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"323.6\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"341.4\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"359.1\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"376.8\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"394.5\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"412.3\" y=\"104\" width=\"17.7\" height=\"22\" fill=\"#34d399\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"57.7\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"75.5\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"93.2\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"110.9\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"128.6\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"146.4\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"164.1\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"181.8\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"199.5\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"217.3\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"252.7\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"270.5\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"288.2\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"305.9\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"323.6\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"341.4\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"359.1\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"376.8\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"394.5\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"412.3\" y=\"126\" width=\"17.7\" height=\"22\" fill=\"#6ee7b7\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"64.4\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"88.8\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"113.1\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"137.5\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"161.9\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"186.2\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"210.6\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"259.4\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"283.8\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"308.1\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"332.5\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"356.9\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"381.2\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"405.6\" y=\"152\" width=\"24.4\" height=\"26\" fill=\"#bfdbfe\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"64.4\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"88.8\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"113.1\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"137.5\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"161.9\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"186.2\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"210.6\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"259.4\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"283.8\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"308.1\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"332.5\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"356.9\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"381.2\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"405.6\" y=\"180\" width=\"24.4\" height=\"26\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"53.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"66.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"79.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"92.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"105.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"118.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"131.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"144.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"157.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"170.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"183.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"196.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"209.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"222.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"248.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"261.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"274.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"287.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"300.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"313.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"326.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"339.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"352.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"365.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"378.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"391.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"404.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"417.0\" y=\"210\" width=\"13.0\" height=\"10\" fill=\"#ec4899\" fill-opacity=\"0.95\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"67.9\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"95.7\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"123.6\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"151.4\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"179.3\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"207.1\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"262.9\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"290.7\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"318.6\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"346.4\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"374.3\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"402.1\" y=\"222\" width=\"27.9\" height=\"30\" fill=\"#fdba74\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"40.0\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"67.9\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"95.7\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"123.6\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"151.4\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"179.3\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"207.1\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"235.0\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"262.9\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"290.7\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"318.6\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"346.4\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"374.3\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><rect x=\"402.1\" y=\"254\" width=\"27.9\" height=\"30\" fill=\"#fb923c\" fill-opacity=\"0.9\" stroke=\"#00000033\"/><path d=\"M255,20 C255,10 300,10 300,20 L318,86 L237,86 Z\" fill=\"#fef08a\" stroke=\"#ca8a0a\"/><circle cx=\"262\" cy=\"28\" r=\"5\" fill=\"#fde047\" fill-opacity=\"1\" stroke=\"#a16207\"/><circle cx=\"275\" cy=\"28\" r=\"5\" fill=\"#fde047\" fill-opacity=\"1\" stroke=\"#a16207\"/><circle cx=\"288\" cy=\"28\" r=\"5\" fill=\"#fde047\" fill-opacity=\"1\" stroke=\"#a16207\"/><circle cx=\"301\" cy=\"28\" r=\"5\" fill=\"#fde047\" fill-opacity=\"1\" stroke=\"#a16207\"/><circle cx=\"262\" cy=\"46\" r=\"5\" fill=\"#fde047\" fill-opacity=\"1\" stroke=\"#a16207\"/><circle cx=\"275\" cy=\"46\" r=\"5\" fill=\"#fde047\" fill-opacity=\"1\" stroke=\"#a16207\"/><circle cx=\"288\" cy=\"46\" r=\"5\" fill=\"#fde047\" fill-opacity=\"1\" stroke=\"#a16207\"/><circle cx=\"301\" cy=\"46\" r=\"5\" fill=\"#fde047\" fill-opacity=\"1\" stroke=\"#a16207\"/><line x1=\"430\" y1=\"31\" x2=\"470\" y2=\"31\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><text x=\"476\" y=\"35\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Cork (phellem): dead, suberised, water-proof</text><line x1=\"430\" y1=\"98\" x2=\"470\" y2=\"98\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><text x=\"476\" y=\"102\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Cork cambium = Phellogen</text><line x1=\"430\" y1=\"126\" x2=\"470\" y2=\"126\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><text x=\"476\" y=\"130\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Secondary cortex = Phelloderm</text><line x1=\"430\" y1=\"192\" x2=\"470\" y2=\"192\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><text x=\"476\" y=\"196\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Secondary phloem (bast)</text><line x1=\"430\" y1=\"215\" x2=\"470\" y2=\"215\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><text x=\"476\" y=\"219\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Vascular cambium</text><line x1=\"430\" y1=\"266\" x2=\"470\" y2=\"266\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><text x=\"476\" y=\"270\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Secondary xylem (wood)</text><line x1=\"300\" y1=\"40\" x2=\"470\" y2=\"52\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.5\"/><text x=\"476\" y=\"56\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Lenticel \u2014 loose parenchyma,</text><text x=\"476\" y=\"70\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">gas exchange (breaks epidermis/cork)</text><path d=\"M20,20 L20,86\" stroke=\"#c2410c\" stroke-width=\"3\"/><text transform=\"rotate(-90 14 58)\" x=\"14\" y=\"58\" text-anchor=\"start\" font-size=\"10\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">PERIDERM</text><path d=\"M30,88 L30,126\" stroke=\"#10b981\" stroke-width=\"3\"/><text x=\"18\" y=\"300\" text-anchor=\"start\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Periderm = phellem + phellogen + phelloderm \u00b7  Bark = everything outside vascular cambium</text></svg>", "f12": "<svg viewBox=\"0 0 760 250\" width=\"100%\" role=\"img\" aria-label=\"Secondary growth in dicot root\"><text x=\"120\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">\u2460 Primary (diarch\u2013tetrarch)</text><path d=\"M218,135 A98,98 0 1 1 22,135 A98,98 0 1 1 218,135 Z\" fill=\"#16a34a\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M212,135 A92,92 0 1 1 28,135 A92,92 0 1 1 212,135 Z\" fill=\"#86efac\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M168,135 A48,48 0 1 1 72,135 A48,48 0 1 1 168,135 Z\" fill=\"#fde68a\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M164,135 A44,44 0 1 1 76,135 A44,44 0 1 1 164,135 Z\" fill=\"#c7d2fe\" fill-opacity=\"0.8\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M156.9,125.8 A38,38 0 0 1 156.9,144.2 L120.0,135.0 A0,0 0 0 0 120.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M129.2,171.9 A38,38 0 0 1 110.8,171.9 L120.0,135.0 A0,0 0 0 0 120.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M83.1,144.2 A38,38 0 0 1 83.1,125.8 L120.0,135.0 A0,0 0 0 0 120.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M110.8,98.1 A38,38 0 0 1 129.2,98.1 L120.0,135.0 A0,0 0 0 0 120.0,135.0 Z\" fill=\"#ef4444\"/><circle cx=\"141.21320343559643\" cy=\"156.21320343559643\" r=\"7\" fill=\"#60a5fa\" fill-opacity=\"1\" stroke=\"none\"/><circle cx=\"98.78679656440357\" cy=\"156.21320343559643\" r=\"7\" fill=\"#60a5fa\" fill-opacity=\"1\" stroke=\"none\"/><circle cx=\"98.78679656440357\" cy=\"113.78679656440357\" r=\"7\" fill=\"#60a5fa\" fill-opacity=\"1\" stroke=\"none\"/><circle cx=\"141.21320343559643\" cy=\"113.78679656440357\" r=\"7\" fill=\"#60a5fa\" fill-opacity=\"1\" stroke=\"none\"/><text x=\"380\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">\u2461 Cambium: below phloem + pericycle</text><path d=\"M478,135 A98,98 0 1 1 282,135 A98,98 0 1 1 478,135 Z\" fill=\"#16a34a\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M472,135 A92,92 0 1 1 288,135 A92,92 0 1 1 472,135 Z\" fill=\"#86efac\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M428,135 A48,48 0 1 1 332,135 A48,48 0 1 1 428,135 Z\" fill=\"#fde68a\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M424,135 A44,44 0 1 1 336,135 A44,44 0 1 1 424,135 Z\" fill=\"#c7d2fe\" fill-opacity=\"0.8\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><polyline points=\"417.0,135.0 416.6,138.8 415.3,142.5 413.2,145.8 410.5,148.6 407.3,150.8 403.8,152.3 400.2,153.2 398.2,155.2 397.3,158.8 395.8,162.3 393.6,165.5 390.8,168.2 387.5,170.3 383.8,171.6 380.0,172.0 376.2,171.6 372.5,170.3 369.2,168.2 366.4,165.5 364.2,162.3 362.7,158.8 361.8,155.2 359.8,153.2 356.2,152.3 352.7,150.8 349.5,148.6 346.8,145.8 344.7,142.5 343.4,138.8 343.0,135.0 343.4,131.2 344.7,127.5 346.8,124.2 349.5,121.4 352.7,119.2 356.2,117.7 359.8,116.8 361.8,114.8 362.7,111.2 364.2,107.7 366.4,104.5 369.2,101.8 372.5,99.7 376.2,98.4 380.0,98.0 383.8,98.4 387.5,99.7 390.8,101.8 393.6,104.5 395.8,107.7 397.3,111.2 398.2,114.8 400.2,116.8 403.8,117.7 407.3,119.2 410.5,121.4 413.2,124.2 415.3,127.5 416.6,131.2 417.0,135.0\" fill=\"none\" stroke=\"#ec4899\" stroke-width=\"3.5\"/><path d=\"M399.6,130.8 A20,20 0 0 1 399.6,139.2 L380.0,135.0 A0,0 0 0 0 380.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M384.2,154.6 A20,20 0 0 1 375.8,154.6 L380.0,135.0 A0,0 0 0 0 380.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M360.4,139.2 A20,20 0 0 1 360.4,130.8 L380.0,135.0 A0,0 0 0 0 380.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M375.8,115.4 A20,20 0 0 1 384.2,115.4 L380.0,135.0 A0,0 0 0 0 380.0,135.0 Z\" fill=\"#ef4444\"/><circle cx=\"405.4558441227157\" cy=\"160.45584412271572\" r=\"6\" fill=\"#60a5fa\" fill-opacity=\"1\" stroke=\"none\"/><circle cx=\"354.5441558772843\" cy=\"160.45584412271572\" r=\"6\" fill=\"#60a5fa\" fill-opacity=\"1\" stroke=\"none\"/><circle cx=\"354.5441558772843\" cy=\"109.54415587728428\" r=\"6\" fill=\"#60a5fa\" fill-opacity=\"1\" stroke=\"none\"/><circle cx=\"405.4558441227157\" cy=\"109.54415587728428\" r=\"6\" fill=\"#60a5fa\" fill-opacity=\"1\" stroke=\"none\"/><text x=\"640\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">\u2462 Wavy \u2192 circular ring, wood</text><path d=\"M738,135 A98,98 0 1 1 542,135 A98,98 0 1 1 738,135 Z\" fill=\"#16a34a\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M732,135 A92,92 0 1 1 548,135 A92,92 0 1 1 732,135 Z\" fill=\"#86efac\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M688,135 A48,48 0 1 1 592,135 A48,48 0 1 1 688,135 Z\" fill=\"#fde68a\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M684,135 A44,44 0 1 1 596,135 A44,44 0 1 1 684,135 Z\" fill=\"#c7d2fe\" fill-opacity=\"0.8\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M660,135 A20,20 0 1 1 620,135 A20,20 0 1 1 660,135 Z\" fill=\"#fde68a\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M653.6,131.6 A14,14 0 0 1 653.6,138.4 L640.0,135.0 A0,0 0 0 0 640.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M643.4,148.6 A14,14 0 0 1 636.6,148.6 L640.0,135.0 A0,0 0 0 0 640.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M626.4,138.4 A14,14 0 0 1 626.4,131.6 L640.0,135.0 A0,0 0 0 0 640.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M636.6,121.4 A14,14 0 0 1 643.4,121.4 L640.0,135.0 A0,0 0 0 0 640.0,135.0 Z\" fill=\"#ef4444\"/><path d=\"M678,135 A38,38 0 1 1 602,135 A38,38 0 1 1 678,135 Z M660,135 A20,20 0 1 0 620,135 A20,20 0 1 0 660,135 Z\" fill=\"#f97316\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M681,135 A41,41 0 1 1 599,135 A41,41 0 1 1 681,135 Z M678,135 A38,38 0 1 0 602,135 A38,38 0 1 0 678,135 Z\" fill=\"#ec4899\" fill-opacity=\"1\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><path d=\"M687,135 A47,47 0 1 1 593,135 A47,47 0 1 1 687,135 Z M681,135 A41,41 0 1 0 599,135 A41,41 0 1 0 681,135 Z\" fill=\"#60a5fa\" fill-opacity=\"0.95\" stroke=\"none\" stroke-width=\"0\" fill-rule=\"evenodd\"/><text x=\"380\" y=\"240\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"normal\" fill=\"currentColor\" font-family=\"system-ui,sans-serif\">Dicot root cambium = completely secondary (phloem ke neeche + pericycle protoxylem ke upar)</text></svg>"};

  var CH = {
    id: 'bio-11-6',
    subject: 'Biology',
    cls: 'XI',
    no: 6,
    unit: 'Structural Organisation in Plants & Animals',
    title: 'Anatomy of Flowering Plants',
    emoji: '🌿',
    c: '34,197,94',
    imgFile: 'ncert-img-6.js',
    lead: 'Cell → tissue → tissue system → organ. Is chapter ka pura flow: **meristem (growth) → permanent tissue (simple + complex) → 3 tissue systems → root/stem/leaf ki T.S. (dicot vs monocot) → secondary growth (cambium, wood, bark)**. Ek line ka mantra: **“Kaunsa tissue, kaunsi jagah, kaunsa kaam”** — har section me yehi teen sawal poochho.',
    weight: 'PW blueprint (2020–2026): 19 sawal — **Medium 13, Easy 3, Hard 3**. Sabse zyada: **Secondary growth (Vascular cambium 3 + Dicot stem 3 + Cork cambium 1)**, **Epidermal system 3**, **Vascular system 3**. NEET 2025: 1 (monocot stem NOT-correct), NEET 2026: 2 (bulliform cells + match: conjunctive tissue/Casparian/subsidiary/starch sheath).',

    steps: [
      {
        id: 's1', c: '34,197,94', emoji: '🗺️', t: 'Step 1 · Chapter ka big picture — anatomy kya hai, kyun padhte hain',
        link: 'l1',
        body: [
          '**Anatomy** = internal structure ki study. Morphology = bahar ka roop; anatomy = andar ka — cells, tissues aur unka arrangement.',
          'Hierarchy yaad rakho: **Cell (basic unit) → Tissue → Organ**. NCERT: “Plants have cells as the basic unit, cells are organised into tissues and in turn the tissues are organised into organs.” (Beech me **tissue system** ek alag level hai — Step 8 se.)',
          'Alag-alag organs (root, stem, leaf) ka **internal structure alag** hota hai — kyunki function alag hai (anchorage + absorption / support + conduction / photosynthesis).',
          'Angiosperms ke andar bhi **monocot aur dicot anatomically alag** hote hain — NEET ke sabse zyada sawal isi comparison se aate hain.',
          'Internal structure **adaptations** bhi dikhata hai — jaise grasses ke **bulliform cells** (water stress me leaf curl), ya woody plants ka **secondary growth**.',
          'Chapter 4 parts me: **6.1 Tissues** · **6.2 Tissue system** · **6.3 Dicot/Monocot root-stem-leaf** · **6.4 Secondary growth**.',
          '[Extra] Anatomy ka use: wood identification, plant evolution (primitive vs advanced characters), forensic botany, drug-plant adulteration check, timber industry.'
        ],
        key: ['Cell → Tissue → Organ', 'Anatomy = internal structure', 'Monocot ≠ Dicot (anatomy)', '4 sections: 6.1–6.4'],
        trick: 'Chapter ko ek **sawal** se jodo: “Is TS me kya dikh raha hai — tissue kaunsa, kahan, aur dicot ya monocot?” Pura chapter isi ka jawab hai.',
        alert: 'Anatomy (internal) aur Morphology (external — Chapter 5) ko mix mat karo. Root hair = epidermis ka part (anatomy), par root ka tap/fibrous type = morphology.',
        cyu: [
          { q: 'Tissue system aur tissue me kya farak hai?', a: '**Tissue** = cells ke type (parenchyma, xylem…) ke hisaab se; **tissue system** = location/structure ke hisaab se (epidermal, ground, vascular). Ek tissue system me kai tissues ho sakte hain.' },
          { q: 'Anatomy ki study monocot-dicot me kyun zaroori hai?', a: 'Dono me **vascular bundle ka arrangement/type, pith, secondary growth, leaf structure** alag hai — isi se TS dekh kar plant/organ pehchana jata hai.' }
        ]
      },
      {
        id: 's2', c: '56,189,248', emoji: '🧩', t: 'Step 2 · Tissue — definition aur 2 main groups',
        body: [
          'NCERT: “A tissue is a group of cells having a **common origin** and usually performing a **common function**.”',
          'Plant kai tarah ke tissues se bana hai. Sabko **do groups** me baantte hain: **meristematic** aur **permanent**.',
          'Basis: naye bane cells **divide kar sakte hain ya nahi**. Divide karne wale = meristematic; divide karna band kar de = permanent.',
          'Meristematic → growth karta hai; permanent → specialised kaam (support, storage, transport, protection).',
          'Permanent tissues ko aage do me baanto: **Simple** (ek type ke cells) aur **Complex** (kai type ke cells jo ek unit ki tarah kaam karte hain).',
          'Pura classification neeche flow-chart me (Diagrams tab) — pehle ise ek baar draw karke dekho.'
        ],
        key: ['Tissue = common origin + common function', 'Meristematic vs Permanent', 'Basis = division ability'],
        trick: '**M**eristem = **M**ultiply (divide). **P**ermanent = **P**ause (division band, kaam shuru).',
        alert: '“Permanent” ka matlab hamesha non-dividing nahi — NCERT me likha hai “do **not generally** divide”. Kuch permanent cells dobara meristematic ho sakte hain (jaise interfascicular cambium — Step 17).',
        cyu: [
          { q: 'Meristematic aur permanent tissue ka basis kya hai?', a: 'Cells **divide karne ki capability** — capable = meristematic; nahi = permanent.' }
        ]
      },
      {
        id: 's3', c: '34,197,94', emoji: '🌱', t: 'Step 3 · Meristematic tissues — apical, intercalary, lateral',
        fig: 'f1', viz: true,
        body: [
          'Growth plants me **sab jagah nahi**, sirf specialised **active cell division wale regions** me hota hai — inhe **meristems** kehte hain (Gk. *meristos* = divided).',
          '**Apical meristem** — roots aur shoots ke **tips** par; **primary tissues** banata hai. Root apical meristem root ke **tip** par; shoot apical meristem stem axis ke **distant-most region** me.',
          '**Axillary bud** — leaves ke bante waqt aur stem ke lamba hote waqt shoot apical meristem ke kuch cells **“left behind”** reh jaate hain → patte ke **axil** me bud → ye **branch ya flower** bana sakti hai.',
          '**Intercalary meristem** — **mature tissues ke beech** ka meristem; **grasses** me; chare ke baad **herbivores dwara kate hue part ko regenerate** karta hai.',
          '**Primary meristems = apical + intercalary** — kyunki ye plant ki zindagi me **jaldi (early) dikhte hain** aur **primary plant body** banate hain.',
          '**Secondary / lateral meristem** — mature regions of roots & shoots me, **woody axis** wale plants me, **primary meristem ke baad** dikhta hai. **Cylindrical** hota hai. Examples: **fascicular vascular cambium, interfascicular cambium, cork cambium**. Kaam: **secondary tissues** banana.',
          'Apical meristem ke alag-alag regions primary plant body ke **dermal, ground aur vascular tissues** banate hain. [Extra] Inke naam: **protoderm → epidermis**, **ground meristem → ground tissue**, **procambium → vascular tissue**.',
          '[Extra] Root apical meristem ke aage **root cap** hota hai jo meristem ko protect karta hai (Fig 6.1 me “initials of root cap”). Shoot apex me **leaf primordium** (Fig 6.1b) dikhta hai.'
        ],
        key: ['Apical → primary tissues', 'Intercalary → grasses', 'Lateral → secondary tissues', 'Axillary bud = left-behind cells'],
        trick: '**A**pical + **I**ntercalary = **P**rimary (“**AIP**”). **L**ateral = **S**econdary (cambium wale). Lateral = “**cylinder**”, Apical = “**tip**”.',
        alert: 'Assertion–Reason me aata hai: “Both apical and intercalary meristems are primary meristems — kyunki ye life me jaldi aate hain.” Ye sahi hai (tumhari PDF me green). Aur **axillary buds apical meristem ke cells se bante hain**, par ye lateral meristem nahi hain — “lateral meristem” me sirf **fascicular cambium, interfascicular cambium, cork cambium** aate hain.',
        neet: 'List-type PYQ: “axillary bud, fascicular vascular cambium, interfascicular cambium, cork cambium, intercalary meristem — kaunse lateral meristem?” → **fascicular, interfascicular, cork cambium**. Ye line tumhari PDF me green marked hai.',
        cyu: [
          { q: 'Grass ko charne ke baad dobara kaun sa meristem lamba karta hai?', a: '**Intercalary meristem** (mature tissues ke beech, grasses me).' },
          { q: 'Lateral meristems ke 3 examples likho. Ye kya banate hain?', a: '**Fascicular vascular cambium, interfascicular cambium, cork cambium.** Ye **secondary tissues** banate hain (girth badhta hai).' },
          { q: 'Axillary bud kaise banti hai?', a: 'Shoot apical meristem ke kuch cells **“left behind”** reh jaate hain jab leaves ban rahe hote hain aur stem elongate hota hai; ye **leaf ke axil** me hoti hai aur **branch/flower** bana sakti hai.' }
        ]
      },
      {
        id: 's4', c: '245,158,11', emoji: '🧫', t: 'Step 4 · Permanent tissues — simple tissue (1): Parenchyma',
        fig: 'f2', viz: true,
        body: [
          'Meristems ke cells divide hone ke baad **structurally aur functionally specialised** ho jaate hain aur **divide karna band** kar dete hain → ye **permanent (mature) cells** = **permanent tissues**.',
          '**Simple tissue** = **sirf ek type ke cells** (sab cells structure aur function me similar). Teen simple tissues: **parenchyma, collenchyma, sclerenchyma** (Fig 6.2).',
          '**Complex tissue** = kai type ke cells jo ek **unit ki tarah** kaam karte hain → **xylem aur phloem**.',
          '**Parenchyma** — organs ka **major component** (jyadatar bulk isi ka). Cells generally **isodiametric** (har direction me barabar). Shape: spherical, oval, round, polygonal ya elongated.',
          'Wall: **patli, cellulose** ki. Arrangement: **closely packed** ya **chhote intercellular spaces** ke saath. (Collenchyma me intercellular space **nahi** — tulna ke liye yaad rakho.)',
          'Functions (NCERT): **photosynthesis, storage, secretion**. [Extra] Chloroplast wale = **chlorenchyma**; hawa wale bade spaces = **aerenchyma** (hydrophytes); **transfer cells**, **tannin/resin cells** bhi parenchyma ke special forms.',
          'Parenchyma ground tissue me **cortex, pericycle, pith, medullary rays** me milta hai (primary stems & roots) — Step 9 me dobara aayega.'
        ],
        key: ['Parenchyma = bulk', 'Thin cellulose wall', 'Photosynthesis · storage · secretion', 'Isodiametric'],
        trick: '**P**arenchyma = **P**ura organ ka bulk, **P**atli wall, **P**hotosynthesis/storage. Living + thin = “**kaam wala**”.',
        alert: 'Parenchyma ke walls **lignified nahi** hote. Aur parenchyma ke cells **living** hote hain — NEET me “kaunse permanent cell dead hote hain?” me parenchyma/collenchyma galat options hote hain.',
        cyu: [
          { q: 'Parenchyma ke 3 functions batao (NCERT).', a: '**Photosynthesis, storage, secretion.**' },
          { q: 'Simple aur complex tissue me kya farak?', a: 'Simple = **ek hi type ke cells** (parenchyma/collenchyma/sclerenchyma); complex = **kai type ke cells** saath kaam karte hain (**xylem, phloem**).' }
        ]
      },
      {
        id: 's5', c: '244,63,94', emoji: '🪢', t: 'Step 5 · Simple tissues (2): Collenchyma aur Sclerenchyma',
        fig: 'f2', viz: true,
        body: [
          '**Collenchyma** — **epidermis ke neeche** layers me (jyadatar **dicot** plants me). Ya to **homogeneous layer** ya **patches** me.',
          'Cells **corners par bahut thickened** — deposition: **cellulose, hemicellulose aur pectin**. Shape oval/spherical/polygonal; **chloroplast** hota hai → food banata hai (assimilate). **Intercellular spaces absent.**',
          'Kaam: **growing parts ko mechanical support** — **young stem** aur **petiole of leaf**. (Ye flexible support hai — isliye young organs me.)',
          '**Sclerenchyma** — **lambe, narrow cells**, **thick aur lignified walls**, **few or numerous pits**. Cells **usually dead, protoplast nahi**. Kaam: **mechanical support to organs**.',
          'Do types (form, structure, origin, development ke basis par): **fibres** aur **sclereids**.',
          '**Fibres** — thick-walled, elongated, **pointed** cells, **groups** me, plant ke alag-alag parts me. **Sclereids** — **spherical, oval ya cylindrical**, highly thickened dead cells, **bahut narrow lumen**.',
          'Sclereids kahan: **fruit walls of nuts; pulp of guava, pear, sapota (gritty texture); seed coats of legumes; leaves of tea**. [Extra] Isi ko **stone cells** bhi kehte hain.',
          'Comparison yaad rakho: Collenchyma = **living, corners thick (cellulose/pectin), flexible**; Sclerenchyma = **dead, uniformly thick lignin, rigid**.'
        ],
        key: ['Collenchyma: corners thick, living', 'Sclerenchyma: lignified, dead', 'Fibres vs Sclereids', 'Nuts, guava, pear, sapota, tea'],
        trick: '**C**ollenchyma = **C**orner thick + **C**hloroplast + **C**ellulose/pectin. **S**clerenchyma = **S**tiff + **S**tone + **S**cleroids=**S**tone cells.',
        alert: 'NEET 2024 (Re): “nuts ke fruit walls aur pear pulp me kaun sa simple tissue?” → **Sclereids** (fibres nahi). Collenchyma me **lignin nahi** hota; sclerenchyma me **lignin** hota hai.',
        neet: 'NEET 2021 match: “Dead cells with highly thickened walls and narrow lumen” = **Sclereids**; “all cells similar in structure & function” = **simple tissue**; “cells with active division” = **meristematic**.',
        cyu: [
          { q: 'Collenchyma ki wall me kya deposit hota hai aur kahan?', a: '**Cellulose, hemicellulose, pectin** — cells ke **corners** par.' },
          { q: 'Guava aur pear ke gritty pulp me kaun si cells hain?', a: '**Sclereids** (sclerenchyma ka type).' },
          { q: 'Kaun sa simple tissue young stem aur petiole ko support deta hai?', a: '**Collenchyma.**' }
        ]
      },
      {
        id: 's6', c: '56,189,248', emoji: '💧', t: 'Step 6 · Complex tissue (1): Xylem — elements, protoxylem/metaxylem, endarch/exarch',
        fig: 'f3', viz: true,
        body: [
          'Xylem = **water aur minerals ka conduction** (**roots se stem aur leaves** tak) + **mechanical strength**.',
          'Xylem ke **4 elements**: **tracheids, vessels, xylem fibres, xylem parenchyma**. (Yaad: **T-V-F-P**.)',
          '**Tracheids** — elongated/tube-like, **thick lignified walls, tapering ends**, **dead, no protoplasm**; wall ki inner layer me thickenings alag-alag form ke. **Flowering plants me tracheids + vessels = main water-conducting elements.**',
          '**Vessel** — lambi **cylindrical tube** jo kai cells (**vessel members**) se bani; har member ki wall lignified, **bada central cavity**; **protoplasm absent**. Members **perforations** ke through jude. **Vessels ki presence = angiosperms ka characteristic feature**; **gymnosperms me vessels nahi** hote.',
          '**Xylem fibres** — **bahut thick walls, lumen almost band** (obliterated); **septate ya aseptate**. Kaam: support.',
          '**Xylem parenchyma** — **only living cells of xylem**, thin cellulose walls; **starch/fat aur tannins** store karte hain. **Radial conduction of water = ray parenchymatous cells** se.',
          '**Primary xylem** = **protoxylem** (pehle bana) + **metaxylem** (baad me bana).',
          '**Stem me**: protoxylem **centre (pith) ki taraf**, metaxylem **periphery** ki taraf → **ENDARCH**. **Root me**: protoxylem **periphery** ki taraf, metaxylem **centre** ki taraf → **EXARCH**.',
          '[Extra] Dikhne me: protoxylem ke vessels **chhote/narrow**, metaxylem ke **bade**. Leaf me bhi bundle ka xylem **adaxial** side par hota hai (Fig 6.8).'
        ],
        key: ['T-V-F-P (4 elements)', 'Only living = xylem parenchyma', 'Stem: endarch · Root: exarch', 'Vessels absent in gymnosperms'],
        trick: '**S**tem = **E**ndarch (“**S**tem **E**nd = andar protoxylem”). **R**oot = **E**xarch (“**R**oot **E**x = bahar protoxylem”). “**Pro**to = **pro**fessional first” (pehle banta hai).',
        alert: 'AIPMT 2014: purane dicot stem aur dicot root me farak karne ke liye **protoxylem ki position** use hoti hai (stem: endarch, root: exarch) — secondary xylem ya phloem nahi (dono me hote hain). NEET 2023 (Manipur): “polyarch, radial, exarch xylem” = **monocot root**.',
        neet: 'AIPMT 2006: vessel elements aur sieve tube elements me common feature = **enucleate condition**.',
        cyu: [
          { q: 'Xylem ka kaun sa element living hai?', a: '**Xylem parenchyma** (baaki tracheids, vessels, fibres dead).' },
          { q: 'Endarch aur exarch me protoxylem kahan hota hai?', a: '**Endarch (stem)** — protoxylem **pith/centre** ki taraf. **Exarch (root)** — protoxylem **periphery** ki taraf.' },
          { q: 'Gymnosperms ke xylem me kya missing hai?', a: '**Vessels.**' }
        ]
      },
      {
        id: 's7', c: '236,72,153', emoji: '🍬', t: 'Step 7 · Complex tissue (2): Phloem — elements, enucleate sieve tubes, companion cells',
        fig: 'f3',
        body: [
          'Phloem = **food materials ka transport** (**usually leaves se baaki parts** tak).',
          'Angiosperms me phloem ke **4 elements**: **sieve tube elements, companion cells, phloem parenchyma, phloem fibres**. (Yaad: **S-C-P-F**.)',
          '**Sieve tube elements** — lambi tube-like cells, **longitudinally arranged**, **companion cells ke saath associated**. End walls me sieve-jaisi perforations → **sieve plates**. Mature sieve element me **peripheral cytoplasm + bada vacuole** par **nucleus nahi** (enucleate).',
          'Sieve tubes ke functions **companion cell ke nucleus** se control hote hain. Sieve tube aur companion cells **pit fields** se jude (common longitudinal wall me).',
          '**Companion cells** — specialised **parenchymatous** cells, sieve tube elements se closely associated. Kaam: sieve tubes me **pressure gradient maintain** karna.',
          '**Phloem parenchyma** — elongated, tapering cylindrical cells; **dense cytoplasm + nucleus**; cellulose wall me **pits** (plasmodesmatal connections). Store: **resins, latex, mucilage**. **Most monocots me absent.**',
          '**Phloem fibres (bast fibres)** — **sclerenchymatous**; primary phloem me aam taur par **absent**, **secondary phloem me present**; lambe, unbranched, **needle-like pointed apices**, thick wall; mature par **dead**. **Jute, flax, hemp** ke fibres commercially use hote hain.',
          '**Protophloem** = pehle bana primary phloem (**narrow sieve tubes**); **metaphloem** = baad ka (**bigger sieve tubes**).',
          '**Gymnosperms**: phloem me **albuminous cells + sieve cells**; **sieve tubes aur companion cells nahi**.'
        ],
        key: ['S-C-P-F (4 elements)', 'Sieve tube: enucleate', 'Companion cell: nucleus control', 'Gymno: sieve cells + albuminous cells'],
        trick: '“**S**ieve tube **S**o **E**mpty (no nucleus), **C**ompanion **C**ontrols”. Gymnosperm = **A**lbuminous + **S**ieve **cells** (“**A**ap **S**ab”).',
        alert: 'Phloem fibres **sirf secondary phloem** me — primary phloem me nahi. Aur phloem ke elements me **sirf phloem fibres dead** hote hain; sieve tubes **living** hain (par enucleate).',
        cyu: [
          { q: 'Sieve tube element ke functions kaun control karta hai?', a: '**Companion cell ka nucleus.**' },
          { q: 'Phloem fibres kis kaam aate hain (commercial)?', a: '**Jute, flax, hemp** ke fibres ke roop me.' },
          { q: 'Gymnosperm phloem ka angiosperm se farak?', a: 'Gymnosperm me **albuminous cells + sieve cells**; **sieve tubes aur companion cells nahi.**' }
        ]
      },
      {
        id: 's8', c: '34,197,94', emoji: '🛡️', t: 'Step 8 · Tissue system (6.2): Epidermal tissue system — epidermis, cuticle, stomata, hairs',
        fig: 'f4', viz: true,
        body: [
          'Ab **location ke hisaab** se dekho (pehle cell type ke hisaab se dekha tha). **Teen tissue systems**: **epidermal**, **ground (fundamental)**, **vascular (conducting)**.',
          '**Epidermal tissue system** = plant body ka **outermost covering** → **epidermal cells + stomata + epidermal appendages (trichomes aur hairs)**.',
          '**Epidermis** = primary plant body ki outermost layer; **elongated, compactly arranged cells** ka **continuous layer**; usually **single-layered**. Cells **parenchymatous**, thoda cytoplasm wall ke saath, **bada vacuole**.',
          '**Cuticle** — epidermis ke bahar **waxy thick layer** jo **water loss rokti hai**. **Roots me cuticle absent** (high-yield).',
          '**Stomata** — **leaves ki epidermis** me; **transpiration aur gaseous exchange** regulate. Har stoma = **do bean-shaped guard cells** jo **stomatal pore** ko ghere. **Grasses me guard cells dumb-bell shaped.**',
          'Guard cell ki **outer wall (pore se door) patli**, **inner wall (pore ki taraf) bahut thick**. Guard cells me **chloroplasts** hote hain; opening-closing regulate karte hain.',
          '**Subsidiary cells** — guard cells ke aas-paas kuch epidermal cells jo shape/size me **specialised** ho jaate hain. **Stomatal apparatus** = **stomatal aperture + guard cells + surrounding subsidiary cells** (Fig 6.4).',
          '**Root hairs** — epidermal cells ke **unicellular** elongations; **water + minerals absorb**. **Stem par epidermal hairs = trichomes** — usually **multicellular**; **branched/unbranched, soft/stiff, secretory bhi**; **transpiration se water loss kam**.'
        ],
        key: ['Epidermal = cells + stomata + appendages', 'Cuticle absent in roots', 'Grass: dumb-bell guard cells', 'Stomatal apparatus = aperture + guard + subsidiary'],
        trick: 'Root = **hair** (unicellular, **absorb**). Stem = **trichome** (multicellular, **prevent loss**). “**R**oot **U**nicellular, **S**hoot **M**ulticellular”.',
        alert: 'Stomata sirf “guard cells” nahi — **stomatal apparatus me subsidiary cells + aperture bhi** aate hain (NEET 2016, 2026). Aur trichomes ≠ root hairs; trichome **multicellular**, root hair **unicellular**.',
        neet: 'NEET 2018: grass leaf ke stomata = **dumb-bell shaped**. NEET 2016: guard cells ko ghere specialised epidermal cells = **subsidiary cells**. NEET 2024 (figure): thin outer + highly thick inner wall = **guard cells**.',
        cyu: [
          { q: 'Stomatal apparatus me kya-kya aata hai?', a: '**Stomatal aperture (pore) + guard cells + surrounding subsidiary cells.**' },
          { q: 'Guard cell ki kaun si wall thick hoti hai?', a: '**Inner wall** (stomatal pore ki taraf) **highly thickened**; outer wall patli.' },
          { q: 'Root ki epidermis par cuticle hoti hai?', a: '**Nahi** — roots me cuticle absent.' }
        ]
      },

      {
        id: 's9', c: '245,158,11', emoji: '🧱', t: 'Step 9 · Ground tissue system — cortex, pith, mesophyll',
        body: [
          'NCERT: “All tissues except epidermis and vascular bundles constitute the ground tissue.” Matlab **ground = baaki sab**.',
          'Isme **simple tissues** aate hain: **parenchyma, collenchyma, sclerenchyma**.',
          '**Primary stems aur roots** me **parenchymatous cells** usually **cortex, pericycle, pith aur medullary rays** me milte hain.',
          '**Leaves me** ground tissue = **thin-walled chloroplast-yukt cells** = **mesophyll** (photosynthesis).',
          'Dicot stem me ground tissue **differentiated** (hypodermis, cortex, endodermis, pericycle, pith, medullary rays) hota hai; **monocot stem me undifferentiated** — ek hi bada parenchymatous ground tissue jisme bundles bikhre hote hain.',
          '[Extra] **Stele** = endodermis ke **andar** ka sab (pericycle + vascular bundles + pith) — ye vascular + kuch ground tissue ka combination hai (Step 11).'
        ],
        key: ['Ground = except epidermis & vascular bundles', 'Leaf ground tissue = mesophyll', 'Parenchyma in cortex/pericycle/pith/rays'],
        trick: '“**G**round = **G**ap bhar do” — epidermis aur bundles ke beech ka **sab kuch**.',
        alert: 'Pericycle aur medullary rays **ground tissue** ka part hain, vascular bundle ka nahi — match-the-column me yahi confuse karta hai.',
        cyu: [
          { q: 'Ground tissue me kya shamil nahi?', a: '**Epidermis aur vascular bundles.**' },
          { q: 'Leaf ke ground tissue ka naam?', a: '**Mesophyll.**' }
        ]
      },
      {
        id: 's10', c: '56,189,248', emoji: '🚛', t: 'Step 10 · Vascular tissue system — radial, conjoint, open, closed',
        fig: 'f5', viz: true, link: 'l1',
        body: [
          'Vascular system = **complex tissues: phloem + xylem**. Dono saath me **vascular bundles** banate hain.',
          'Bundles ko **do alag basis** par classify karte hain: (1) **xylem-phloem ka arrangement** → **radial ya conjoint**; (2) **cambium ki presence** → **open ya closed**.',
          '**Dicot stem**: xylem aur phloem ke **beech cambium** → secondary xylem + phloem ban sakte hain → **open vascular bundle**.',
          '**Monocot**: bundles me **cambium nahi** → secondary tissue nahi → **closed**.',
          '**Radial**: xylem aur phloem **alag-alag radii par alternately** — **roots** me (Fig 6.5a).',
          '**Conjoint**: xylem + phloem **same radius** par saath; **stems aur leaves** me common. Usually **phloem xylem ke bahar ki taraf** (outer side) hota hai.',
          'Matlab: **Root = radial (cambium usually absent initially, polyarch/diarch)**; **Dicot stem = conjoint + open**; **Monocot stem = conjoint + closed**; **Leaf = conjoint (closed)**.',
          '[Extra] **Collateral** = phloem sirf ek taraf; **bicollateral** = phloem do taraf (Cucurbita) — NCERT me nahi, par kabhi-kabhi poocha jata hai.'
        ],
        key: ['Radial → roots', 'Conjoint → stems & leaves', 'Open = cambium (dicot stem)', 'Closed = no cambium (monocot)'],
        trick: '“**R**adial = **R**oot”. “**C**onjoint = **C**aule (stem) + **C**ommon in leaf”. “**O**pen = **O**ne can **o**utgrow (secondary growth)”.',
        alert: 'Statement-type sawal (NEET 2022 me aaya): “Roots me xylem-phloem alternate radii par; conjoint closed me cambium nahi; open me cambium xylem-phloem ke beech; dicot stem me endarch protoxylem” — **ye sab NCERT-correct** hain. AIPMT 2011: bundle “open” isliye kyunki **secondary xylem & phloem bana sakte hain**.',
        neet: 'AIPMT 2009: barley stem ke bundles = **closed, scattered, conjoint**.',
        cyu: [
          { q: 'Open vascular bundle open kyun kehlata hai?', a: 'Kyunki **cambium** hai, jisse **secondary xylem aur phloem** ban sakte hain.' },
          { q: 'Radial bundle kahan milta hai?', a: '**Roots** me (xylem-phloem alag radii par alternately).' },
          { q: 'Monocot ke bundles closed kyun?', a: '**Cambium absent** → secondary tissues nahi bante.' }
        ]
      },
      {
        id: 's11', c: '34,197,94', emoji: '🌻', t: 'Step 11 · Dicot root (6.3.1) — sunflower root ki T.S., layer-by-layer',
        fig: 'f6', viz: true,
        body: [
          'NCERT mature zone ki **transverse section** (T.S.) study karne ko kehta hai. Dicot root ka example: **sunflower root** (Fig 6.6a).',
          'Bahar se andar ka order (yaad rakho): **Epiblema → Cortex → Endodermis → Pericycle → Vascular bundles (conjunctive tissue ke saath) → Pith**.',
          '**Epiblema** (outermost): kai cells **unicellular root hairs** ke roop me bahar nikalte hain.',
          '**Cortex**: **kai layers thin-walled parenchyma**, **intercellular spaces ke saath**.',
          '**Endodermis** (cortex ki innermost layer): **single layer, barrel-shaped cells, intercellular spaces nahi**. **Tangential + radial walls par suberin** (water-impermeable waxy) = **Casparian strips**.',
          '**Pericycle**: endodermis ke thik **andar**, **kuch layers thick-walled parenchymatous cells**. **Lateral roots aur secondary growth me vascular cambium ka initiation** yahin se.',
          '**Vascular bundles**: usually **2–4 xylem aur phloem patches** (diarch–tetrarch); **radial**, **exarch**. **Conjunctive tissue** = xylem aur phloem ke beech ke **parenchymatous cells**. Baad me **cambium ring** xylem-phloem ke beech banti hai.',
          '**Pith**: **small/inconspicuous**. **Stele** = **endodermis ke andar sab**: pericycle + vascular bundles + pith.'
        ],
        key: ['Epiblema → Cortex → Endodermis → Pericycle → Stele', 'Casparian strip = suberin (endodermis)', '2–4 xylem patches', 'Pith small'],
        trick: '“**E**k **C**hhota **E**ndodermis **P**eeche **P**ith” → **E**piblema, **C**ortex, **E**ndodermis, **P**ericycle, **P**ith. Lateral root = **P**ericycle se (“**P**ericycle = **P**arent of lateral roots”).',
        alert: 'Casparian strips **endodermis ki radial + tangential walls** par — cortex ya stem me nahi (PW booklet bhi yehi bolta hai). NEET 2026: Casparian strips = **suberin deposition**; **starch sheath** = endodermal cells rich in starch — dono endodermis se hain par **root vs stem**: Casparian = root, starch sheath = stem.',
        neet: 'NEET 2026 match: **Conjunctive tissue = tissue between xylem & phloem** (III), **Casparian strips = endodermal cells with suberin deposition** (IV). NEET 2016: cortex = **epidermis aur stele ke beech**. AIPMT 2007: **passage cells** = endodermis me, cortex se pericycle tak rapid water transport.',
        cyu: [
          { q: 'Casparian strips kis cell layer me aur kis material ki?', a: '**Endodermis** (root) — **suberin** (waxy, water-impermeable); tangential + radial walls par.' },
          { q: 'Dicot root me lateral root kahan se nikalti hai?', a: '**Pericycle** se.' },
          { q: 'Stele me kya-kya aata hai?', a: '**Pericycle + vascular bundles + pith** (endodermis ke andar ka sab).' }
        ]
      },
      {
        id: 's12', c: '16,185,129', emoji: '🌾', t: 'Step 12 · Monocot root (6.3.2) — dicot se kya alag',
        fig: 'f6', viz: true,
        body: [
          'Monocot root ki anatomy **dicot root se kai matters me milti-julti**: epidermis, cortex, endodermis, pericycle, vascular bundles aur pith — **sab present**.',
          'Pehla farak: **xylem bundles ki sankhya** — dicot me **2–4 (diarch–tetrarch)**; monocot me **6 se zyada (polyarch)**.',
          'Doosra: **Pith large aur well developed** (dicot me small/inconspicuous).',
          'Teesra: **Monocot roots secondary growth nahi dikhati** (dicot roots dikhati hain).',
          'Dono me **exarch + radial** arrangement; dono me **endodermis me Casparian strips**; dono me **epiblema par unicellular root hairs**.',
          '[Extra] PW booklet me **conjunctive tissue**: dicot = parenchyma, monocot = **sclerenchymatous** (NCERT me ye detail nahi, par NEET me aa sakta hai). NCERT me **pericycle ka farak nahi** diya — booklet ka “monocot pericycle sirf lateral root deta hai” NCERT line nahi hai.',
          'Comparison table (Tables tab) me **Dicot vs Monocot root** ek jagah rakha hai.'
        ],
        key: ['Polyarch (>6) in monocot', 'Large pith in monocot', 'No secondary growth', 'Radial + exarch in both'],
        trick: '“**M**onocot = **M**any xylem (**M**ore than 6), **M**assive pith, **M**issing cambium”. “**D**icot = **D**i/tri/tetra-arch, **D**ot-pith, **D**evelops cambium”.',
        alert: 'NEET 2023 (Manipur): TS me **polyarch, radial, exarch xylem, endodermis, pericycle** → **monocot root**. AIPMT 2012: dicot ke muqable monocot root me **many xylem bundles**. AIPMT 2015 (cancelled): monocot root ki key feature = **vasculature without cambium**.',
        neet: 'AIPMT 2012: “As compared to a dicot root, a monocot root has many xylem bundles” — option me “thicker periderm/more secondary xylem/inconspicuous annual rings” sab galat (monocot me secondary growth nahi).',
        cyu: [
          { q: 'Monocot root me xylem arms kitne?', a: '**6 se zyada — polyarch.**' },
          { q: 'Kaun sa root secondary growth karta hai?', a: '**Dicot root**; monocot root nahi.' }
        ]
      },
      {
        id: 's13', c: '244,63,94', emoji: '🌳', t: 'Step 13 · Dicot stem (6.3.3) — young stem ki T.S. (Fig 6.7a)',
        fig: 'f7', viz: true,
        body: [
          '**Epidermis** — stem ki outermost protective layer; **thin cuticle**; **trichomes** aur **few stomata** ho sakte hain.',
          '**Cortex** (epidermis aur pericycle ke beech multiple layers) = **3 sub-zones**: **hypodermis → general cortex → endodermis**.',
          '**Hypodermis** — **kuch layers collenchyma** (epidermis ke neeche) → **young stem ko mechanical strength**. **Cortical layers** — **rounded, thin-walled parenchyma, conspicuous intercellular spaces**.',
          '**Endodermis** — cortex ki innermost layer; cells **starch grains se bhare** → **starch sheath**.',
          '**Pericycle** — endodermis ke **andar** aur **phloem ke upar**; **semi-lunar patches of sclerenchyma** ke roop me.',
          '**Medullary rays** — vascular bundles ke beech **radially placed parenchyma** ki kuch layers.',
          '**Vascular bundles** — **bahut saare, ek RING me** (“ring arrangement = dicot stem ka characteristic”). Har bundle **conjoint, open, endarch protoxylem**.',
          '**Pith** — central portion; **rounded parenchyma, large intercellular spaces**.',
          'Order (bahar → andar): **Epidermis → Hypodermis (collenchyma) → Cortex (parenchyma) → Endodermis (starch sheath) → Pericycle → Medullary rays/Vascular bundles → Pith**.'
        ],
        key: ['Ring of bundles', 'Conjoint · open · endarch', 'Hypodermis = collenchyma', 'Endodermis = starch sheath', 'Medullary rays present'],
        trick: '“**E**k **H**ero **C**ortex **E**ndo **P**ericycle **V**ascular **P**ith” → Epidermis, Hypodermis, Cortex, Endodermis, Pericycle, Vascular, Pith. **Dicot = “D” = Doughnut ring**.',
        alert: 'Dicot stem me **hypodermis = collenchyma** (flexible); monocot stem me **sclerenchyma**. Starch sheath = **stem ki endodermis**; Casparian strip = **root ki endodermis**. **Bundle sheath dicot stem me nahi hoti** — monocot stem me hoti hai.',
        neet: 'AIPMT 2011: dicot stem ka bundle = **conjoint, open, endarch**. NEET 2023 (Manipur): secondary growth wale stem me pith se cortex ki taraf order = **primary xylem → secondary xylem → secondary phloem → primary phloem**.',
        cyu: [
          { q: 'Dicot stem ke bundle ka type?', a: '**Conjoint, open, endarch protoxylem; ring me arranged.**' },
          { q: 'Stem ka starch sheath kya hai?', a: '**Endodermis** (starch grains wali innermost cortex layer).' },
          { q: 'Pericycle dicot stem me kis form me?', a: '**Phloem ke upar semi-lunar sclerenchymatous patches.**' }
        ]
      },
      {
        id: 's14', c: '245,158,11', emoji: '🎋', t: 'Step 14 · Monocot stem (6.3.4) — Fig 6.7b',
        fig: 'f7', viz: true,
        body: [
          'Monocot stem me **sclerenchymatous hypodermis**.',
          '**Bahut saare scattered vascular bundles**, har ek **sclerenchymatous bundle sheath** se ghera.',
          '**Bada, conspicuous parenchymatous ground tissue** (cortex/pith me differentiate nahi).',
          'Vascular bundles **conjoint aur closed** (cambium nahi → secondary growth nahi).',
          '**Peripheral bundles chhote**, **central bundles bade**.',
          '**Phloem parenchyma absent**; bundle ke andar **water-containing cavities** present (protoxylem lysis se bani — [Extra]).',
          'Dicot se comparison: ring ↔ scattered; open ↔ closed; collenchyma hypodermis ↔ sclerenchyma; medullary rays/pith present ↔ absent/undifferentiated; bundle sheath absent ↔ present.',
          '[Extra] Grasses, maize, sugarcane, bamboo, palms — monocot stem examples (**barley stem = closed, scattered, conjoint** — AIPMT 2009).'
        ],
        key: ['Scattered bundles', 'Conjoint + closed', 'Sclerenchymatous hypodermis & sheath', 'No phloem parenchyma', 'Water cavities'],
        trick: '“**M**onocot = **M**any scattered, **M**aintained by sclerenchyma, **M**issing phloem parenchyma”.',
        alert: 'NEET 2025: “Monocot stem ke baare me **NOT correct** statement?” → **Hypodermis parenchymatous** (galat — sclerenchymatous). Baaki (conjoint-closed, scattered, phloem parenchyma absent) sahi. Same pattern bar-bar aata hai: statement me **ek hi word badal diya jata hai**.',
        neet: 'PW booklet (NEET 2020 tag): “Scattered bundles + no phloem parenchyma + conjoint closed with sheath” = **monocot stem**.',
        cyu: [
          { q: 'Monocot stem me hypodermis kis tissue ki?', a: '**Sclerenchyma.**' },
          { q: 'Monocot bundle ke andar kya special cavity hoti hai?', a: '**Water-containing cavities.**' },
          { q: 'Phloem parenchyma kahan absent?', a: '**Monocot stem (aur most monocots).**' }
        ]
      },
      {
        id: 's15', c: '34,197,94', emoji: '🍃', t: 'Step 15 · Dorsiventral (dicot) leaf (6.3.5) — Fig 6.8a',
        fig: 'f8', viz: true,
        body: [
          'Leaf ki vertical section (lamina) me **3 main parts**: **epidermis, mesophyll, vascular system**.',
          '**Epidermis** — dono surfaces par: **adaxial (upper)** aur **abaxial (lower)**; **conspicuous cuticle**.',
          '**Stomata** — **abaxial epidermis par zyada**; adaxial par **kam ya bilkul nahi** (NEET 2024 trap: “adaxial me zyada” — galat).',
          '**Mesophyll** — upper aur lower epidermis ke beech; **chloroplast + photosynthesis**; **parenchyma** se bana; **do types**: **palisade** aur **spongy parenchyma**.',
          '**Palisade parenchyma** — **adaxially placed**, **elongated cells**, **vertically + parallel** arranged.',
          '**Spongy parenchyma** — **oval/round, loosely arranged**, palisade ke **neeche** se lower epidermis tak; **bade spaces aur air cavities**.',
          '**Vascular system** — veins aur midrib me bundles; **size = vein ke size** ke hisaab; **reticulate venation** me veins ki thickness vary karti hai; bundles **thick-walled bundle sheath cells** se ghere.',
          '**Fig 6.8(a)** me khud dhundo: **xylem adaxial** (upper) side, **phloem abaxial** (lower) side me hota hai.'
        ],
        key: ['Palisade (adaxial) + Spongy (abaxial)', 'More stomata abaxial', 'Reticulate venation', 'Bundle sheath present'],
        trick: '“**P**alisade = **P**arallel, **P**ehle (upper)”; “**S**pongy = **S**tomata ke paas, **S**pace wala (lower)”.',
        alert: 'NEET 2024 statement: “Dicot leaf me adaxial epidermis par **abaxial se zyada** stomata” = **galat**; “palisade elongated, vertical aur parallel” = **sahi** → answer “I false, II true”.',
        neet: 'AIPMT-type: “Dorsiventral leaf me palisade parenchyma kahan?” → **adaxial** epidermis ke neeche.',
        cyu: [
          { q: 'Dicot leaf ke mesophyll ke 2 types?', a: '**Palisade parenchyma (adaxial)** aur **spongy parenchyma (abaxial)**.' },
          { q: 'Dicot leaf me stomata zyada kahan?', a: '**Abaxial (lower) epidermis** par.' }
        ]
      },
      {
        id: 's16', c: '168,85,247', emoji: '🌾', t: 'Step 16 · Isobilateral (monocot) leaf (6.3.6) aur bulliform cells',
        fig: 'f8', viz: true,
        body: [
          'Isobilateral leaf ki anatomy dorsiventral leaf se **kai tarah milti-julti**; sirf kuch characteristic farak.',
          '**Stomata dono surfaces par** (adaxial + abaxial).',
          '**Mesophyll palisade + spongy me differentiate nahi** — ek jaisa mesophyll.',
          '**Bulliform cells** (grasses): **adaxial epidermis ke kuch cells jo veins ke saath** **bade, khali (empty), colourless** ho jaate hain.',
          'Jab ye cells **paani absorb** karke **turgid** hote hain → leaf surface **exposed/khuli** rehti hai. **Water stress** me ye **flaccid** ho jaate hain → leaf **andar ki taraf curl** hoti hai → **water loss kam**.',
          '**Parallel venation** ka asar: vascular bundles ka size **lagbhag ek jaisa** (sirf main veins ko chhodkar).',
          '[Extra] Bulliform cells ko **motor cells** bhi kehte hain; leaf ke curl hone se **transpiring surface** ghat jaati hai.'
        ],
        key: ['Stomata both surfaces', 'No palisade/spongy', 'Bulliform = adaxial, along veins', 'Flaccid → leaf curls in'],
        trick: '“**B**ulliform = **B**ada **B**alloon (turgid → khuli), **B**uddhu (flaccid → band)”.',
        alert: 'NEET 2026: “Bulliform cells ka main function?” → **water stress me water loss minimise** (not transport / photosynthesis / fungal spores). NEET 2019: grass leaves curl in dry weather = **flaccidity of bulliform cells** (tylose, stomata closure, spongy shrinkage galat). NEET 2020: “large empty colourless adaxial epidermis cells along veins” = **bulliform cells**.',
        neet: 'Teen saal (2019, 2020, 2026) me bulliform cells — **pakki line**. Green marked in your PDF.',
        cyu: [
          { q: 'Bulliform cells kahan hote hain?', a: '**Grasses ki adaxial epidermis** me, **veins ke saath**.' },
          { q: 'Water stress me kya hota hai?', a: 'Bulliform cells **flaccid** → leaf **inwards curl** → water loss kam.' },
          { q: 'Isobilateral leaf me mesophyll?', a: '**Palisade/spongy me differentiated nahi.**' }
        ]
      },

      {
        id: 's17', c: '244,63,94', emoji: '🌳', t: 'Step 17 · Secondary growth (6.4) — vascular cambium aur cambial ring ka banna',
        fig: 'f9', viz: true, link: 'l2',
        body: [
          '**Primary growth** = roots aur stems ka **length me badhna** — **apical meristem** se. **Secondary growth** = zyadatar **dicots** me **girth (motai) badhna**.',
          'Secondary growth me **do lateral meristems** shamil: **vascular cambium** aur **cork cambium**. (Dono lateral → cylindrical.)',
          '**Vascular cambium** = wo meristematic layer jo **vascular tissues — xylem aur phloem — cut off** karti hai. **Young stem me patches** me, xylem aur phloem ke **beech single layer** ke roop me; baad me **complete ring**.',
          '**Cambial ring ka formation (6.4.1.1):** dicot stem me **primary xylem aur primary phloem ke beech** ke cambium cells = **intrafascicular cambium** (bundle ke andar).',
          'Is intrafascicular cambium ke **adjoining medullary ray ke cells meristematic ban jaate hain** → **interfascicular cambium** (bundles ke beech). Dono jud kar **continuous cambium ring**.',
          'Matlab: **fascicular/intrafascicular** = primary meristem (procambium se) — **interfascicular** = **secondary** (permanent cells wapas divide karne lage — dedifferentiation [Extra]).',
          'Dicot **stem me cambial ring = intra + inter**; dicot **root me** cambium **completely secondary** (Step 22).',
          'Monocots me cambium hi nahi hota → **secondary growth nahi** (NCERT Exercise: “Does secondary growth occur in monocots? — No”).'
        ],
        key: ['Intrafascicular (in bundle) + Interfascicular (rays) = ring', 'Girth ↑ = secondary growth', '2 lateral meristems', 'Monocots: no secondary growth'],
        trick: '“**I**ntra = **I**n bundle (primary xylem-phloem ke beech)”, “**I**nter = **I**dhar-udhar (bundles ke beech, rays se)”.',
        alert: 'NEET Re-2022: “Interfascicular cambium present between: **two vascular bundles**” (xylem-phloem ke beech nahi — wo intrafascicular hai). Interfascicular cambium **medullary ray parenchyma** se banta hai.',
        neet: 'List-type PYQ: “fascicular cambium, interfascicular cambium, cork cambium” = lateral meristems. Interfascicular cambium **secondary** hai (permanent cells se).',
        cyu: [
          { q: 'Interfascicular cambium kahan aur kis se banta hai?', a: '**Do vascular bundles ke beech**, **medullary ray ke parenchyma cells** jo meristematic ho jaate hain.' },
          { q: 'Primary vs secondary growth?', a: 'Primary = **length** (apical meristem). Secondary = **girth** (lateral meristems: vascular cambium + cork cambium).' }
        ]
      },
      {
        id: 's18', c: '244,63,94', emoji: '🪵', t: 'Step 18 · Activity of the cambial ring — secondary xylem, secondary phloem, rays',
        fig: 'f10', viz: true,
        body: [
          'Cambial ring **active** hoti hai aur **dono taraf** naye cells cut off karti hai — **andar (pith ki taraf)** aur **bahar (periphery ki taraf)**.',
          '**Pith ki taraf** wale cells → **secondary xylem**. **Periphery ki taraf** wale cells → **secondary phloem**.',
          'Cambium **inner side par zyada active** hoti hai → **secondary xylem > secondary phloem** (aur jaldi hi **compact mass** — wood).',
          'Isi wajah se cambial ring **bahar ki taraf khisakti** jaati hai (xylem andar jama hota hai).',
          '**Primary aur secondary phloem gradually crushed** ho jaate hain (xylem ke continuous jamne se). **Primary xylem** lekin **lagbhag intact** rehta hai, **centre ke paas**.',
          'Kuch jagah cambium **narrow band of parenchyma** banata hai jo **radially** secondary xylem aur secondary phloem se guzarta hai → **secondary medullary rays**.',
          'Pith → cortex ka **order** (NEET 2023 Manipur!): **Pith → Primary xylem → Secondary xylem → Cambium → Secondary phloem → Primary phloem (crushed) → Cortex**.',
          '[Extra] Cambium me do type ke initials: **fusiform initials** (vertical elements — vessels, tracheids, fibres, sieve tubes) aur **ray initials** (horizontal rays).'
        ],
        key: ['Inside = secondary xylem', 'Outside = secondary phloem', 'Xylem > phloem', 'Primary phloem crushed; primary xylem intact', 'Secondary medullary rays'],
        trick: '“**X**ylem **I**n, **P**hloem **O**ut” — **X**ylem **I**ndar (pith ki taraf), **P**hloem **O**utside. **Wood = secondary xylem**, **Bast = secondary phloem** [Extra].',
        alert: 'NEET 2023 (Manipur): pith se cortex tak order = **A (primary xylem), B (secondary xylem), D (secondary phloem), C (primary phloem)**. Aur NEET 2017: vascular cambium normally gives rise to **secondary xylem** (periderm/phelloderm nahi — wo cork cambium se).',
        neet: 'AIPMT 2015: woody dicot stem me outer → inner: **Phellem → Secondary cortex → Secondary phloem → Wood (secondary xylem)** (4, 1, 3, 2).',
        cyu: [
          { q: 'Primary xylem kahan rehta hai secondary growth ke baad?', a: '**Centre ke paas, lagbhag intact** (pith ke saath).' },
          { q: 'Secondary xylem zyada kyun banta hai?', a: 'Cambium **inner side par zyada active** hoti hai.' },
          { q: 'Secondary medullary rays kya hain?', a: 'Cambium se bani **parenchyma ki narrow bands** jo secondary xylem + phloem me **radially** guzarti hain.' }
        ]
      },
      {
        id: 's19', c: '245,158,11', emoji: '⭕', t: 'Step 19 · Spring wood & autumn wood — annual ring',
        fig: 'f10', viz: true,
        body: [
          '**Spring season** (favourable): cambium **bahut active**, **bahut saare xylary elements** — **vessels wide cavities** wale. Is wood ko **spring wood / early wood** kehte hain.',
          '**Winter** (unfavourable): cambium **kam active**, **kam xylary elements**, **narrow vessels** → **autumn wood / late wood**.',
          '**Spring wood**: **lighter colour, lower density**. **Autumn wood**: **darker, higher density**.',
          'Dono wood **alternate concentric rings** me dikhte hain → **ek annual ring = spring wood + autumn wood**. Cut stem ke annual rings ki ginti se **tree ki age** ka andaza (**dendrochronology** [Extra]).',
          'Ring dikhne ka reason: **late wood ki high density** (visible boundary).',
          '[Extra] Tropical (barish-sukha mausam wale) climate me bhi growth rings bante hain; **bilkul constant climate** me rings spasht nahi hote.',
          '[Extra] **Diffuse porous** wood (vessels sab jagah barabar) vs **ring porous** wood (spring me bade vessels ki ring) — AIPMT 1989.'
        ],
        key: ['Spring/early wood = wide vessels, light, low density', 'Autumn/late wood = narrow vessels, dark, dense', '1 annual ring = early + late wood'],
        trick: '“**S**pring = **S**pacious vessels, **S**ofter-light. **A**utumn = **A**bhi tight, **A**ndhera (dark)”.',
        alert: 'NEET 2023 Assertion: “Late wood has fewer xylary elements with narrow vessels.” Reason: “Cambium is less active in winters.” → **dono sahi aur R explains A**. Yahan **“ring = ek poora saal (early + late)”**, sirf late wood nahi.',
        neet: 'NEET 2023: Assertion–Reason on late wood — green marked line. Annual ring count = tree ki **age** (NCERT).',
        cyu: [
          { q: 'Autumn wood me vessels kaise hote hain?', a: '**Narrow**, kam xylary elements; wood **dark aur dense**.' },
          { q: 'Annual ring kya hai?', a: '**Spring wood + autumn wood** ke alternate concentric rings ka ek set.' }
        ]
      },
      {
        id: 's20', c: '120,53,15', emoji: '🪨', t: 'Step 20 · Heartwood aur Sapwood',
        fig: 'f10', viz: true,
        body: [
          '**Old trees** me secondary xylem ka **bada hissa dark brown** hota hai — **central/innermost layers** me **organic compounds** ke jama hone se: **tannins, resins, oils, gums, aromatic substances, essential oils**.',
          'Ye substances wood ko **hard, durable** aur **microorganisms/insects ke attack se resistant** bana dete hain.',
          'Is region me **dead elements** hote hain, **highly lignified walls** → **HEARTWOOD**. Heartwood **water conduct nahi** karta; **mechanical support** deta hai.',
          'Secondary xylem ka **peripheral region** = **lighter colour** → **SAPWOOD**. **Root se leaf tak water aur minerals ki conduction** karta hai.',
          'Isliye: **Heartwood = centre, dark, dead, non-conducting, support**. **Sapwood = outer, light, conducting**.',
          '[Extra] Heartwood me **tyloses** (vessels ke andar parenchyma ki balloon-jaisi outgrowths) vessels ko block kar dete hain.',
          '[Extra] Gymnosperms ko “**softwood**” kehte hain (vessels nahi, tracheids) aur dicots ko “**hardwood**”.'
        ],
        key: ['Heartwood: dark, dead, no conduction, support', 'Sapwood: light, outer, conducts', 'Tannins, resins, oils, gums…'],
        trick: '**H**eart = **H**ard + **H**idden (centre) + **H**opeless (no conduction). **S**ap = **S**ap (paani) conduction.',
        alert: 'NEET 2020 (Ph 1): “Sapwood is the **innermost** secondary xylem and is lighter in colour” = **incorrect** (sapwood **outer** hota hai; innermost = heartwood). AIPMT 2010: heartwood = **dead, non-conducting elements**.',
        neet: 'NEET 2020 (Phase 1) — “Identify the incorrect statement” heartwood/sapwood (answer: sapwood innermost wali line).',
        cyu: [
          { q: 'Heartwood paani conduct kyun nahi karta?', a: 'Elements **dead aur highly lignified**, tannin/resin se bhare.' },
          { q: 'Sapwood kahan hota hai?', a: 'Secondary xylem ka **peripheral** (cambium ke paas) region — **lighter colour**.' }
        ]
      },
      {
        id: 's21', c: '168,85,247', emoji: '🧱', t: 'Step 21 · Cork cambium (phellogen), periderm, bark, lenticels (6.4.2)',
        fig: 'f11', viz: true,
        body: [
          'Vascular cambium se girth badhta hai to **outer cortical aur epidermal layers toot jaati hain** — unhe replace karne ko **naye protective cell layers** chahiye.',
          'Isliye **cork cambium = phellogen** develop hoti hai, **usually cortex region me**. Ye **couple of layers thick**, **narrow, thin-walled, nearly rectangular cells** ki.',
          'Phellogen **dono taraf** cells cut off karti hai: **outer cells → cork (phellem)**; **inner cells → secondary cortex (phelloderm)**.',
          '**Cork** — **suberin deposition** se **water-impermeable**. **Secondary cortex** — **parenchymatous**.',
          '**Phellogen + phellem + phelloderm = PERIDERM.** [Extra] Periderm = protective tissue; Phelloderm = “skin ke andar”.',
          'Cork cambium ki activity se phellogen ke **bahar ki layers par pressure** bana → wo **toot kar slough off**.',
          '**Bark** = **non-technical term** — **vascular cambium ke bahar ke saare tissues** (secondary phloem **included**). **Early/soft bark** (season ki shuruaat me) aur **late/hard bark**.',
          '**Lenticels** — kuch jagah phellogen **cork ki jagah closely arranged parenchymatous cells** bahar ki taraf banati hai → ye **epidermis ko tod** dete hain → **lens-shaped openings = lenticels**. Kaam: **bahar ke atmosphere aur stem ke internal tissue ke beech gas exchange**. Zyadatar **woody trees** me.'
        ],
        key: ['Phellogen → Phellem (out) + Phelloderm (in)', 'Periderm = 3 layers', 'Cork: suberin', 'Bark = everything outside vascular cambium', 'Lenticel = gas exchange'],
        trick: '“**P**hellem = **P**rotection (outer, cork)”. “**P**helloderm = **P**arenchyma (inner, secondary cortex)”. Periderm = Phellogen + Phellem + Phelloderm.',
        alert: 'Trap: “Cork cambium cork banata hai” — adhoora; wo **cork + secondary cortex** dono banata hai (NCERT Exercise). Bark me **secondary phloem bhi** aata hai (AIPMT 2011: cork cambium + cork + secondary cortex = **periderm**).',
        neet: 'NEET 2013: lenticels = **gaseous exchange**. NEET 2023: Lenticels lens-shaped openings, bark = periderm + secondary phloem — statement type.',
        cyu: [
          { q: 'Phellogen kahan banti hai aur kya banati hai?', a: 'Usually **cortex** me; bahar **phellem (cork)**, andar **phelloderm (secondary cortex)**.' },
          { q: 'Lenticel ka kaam?', a: 'Stem ke internal tissue aur bahar ke beech **gas exchange**.' },
          { q: 'Periderm kya hai?', a: '**Phellogen + phellem + phelloderm.**' }
        ]
      },
      {
        id: 's22', c: '16,185,129', emoji: '🌱', t: 'Step 22 · Secondary growth in roots (6.4.3) + secondary growth ka final comparison',
        fig: 'f12', viz: true,
        body: [
          '**Dicot root** me **vascular cambium completely secondary in origin** hoti hai (stem ki tarah primary part nahi).',
          'Origin: **phloem bundles ke thik neeche ka tissue** + **pericycle ka ek portion (protoxylem ke upar)** → **complete aur continuous wavy ring**, jo baad me **circular** ho jaati hai.',
          'Aage ki events **dicot stem jaisi hi**: secondary xylem andar, secondary phloem bahar; **cork cambium** (pericycle/cortex se) → periderm.',
          '**Monocot** (root + stem) me secondary growth **nahi**. **Gymnosperms** me **hota hai** [Extra].',
          'Comparison (stem vs root): Stem: **intrafascicular (primary) + interfascicular (secondary)**; Root: **cambium puri tarah secondary**, **wavy ring**.',
          '[Extra] Secondary growth ki **significance**: (i) plant ko mechanical strength (wood), (ii) transport capacity ↑ (more xylem/phloem), (iii) protection (bark), (iv) timber, fuel, paper.'
        ],
        key: ['Root cambium: completely secondary', 'Wavy ring → circular', 'Below phloem + pericycle above protoxylem', 'Monocots: no secondary growth'],
        trick: 'Root cambium = “**P**hloem ke neeche + **P**ericycle protoxylem ke upar” (**P-P**).',
        alert: 'NEET 2019 (Odisha): “In dicot root vascular cambium originates from: **tissue located below the phloem bundles and a portion of pericycle tissue above protoxylem**” (cortex ya intrastelar parenchyma nahi).',
        neet: 'Practice (A–R style): “Monocots lack cambium; Monocots show secondary growth” → A true, R false.',
        cyu: [
          { q: 'Dicot root ka cambium kahan se aata hai?', a: 'Phloem ke neeche ke tissue + **pericycle (protoxylem ke upar)** se, **wavy ring**.' },
          { q: 'Kya monocots me secondary growth hoti hai?', a: '**Nahi.**' }
        ]
      },
      {
        id: 's23', c: '56,189,248', emoji: '🎯', t: 'Step 23 · Kisi bhi T.S. ko 5 second me pehchano — decision tree',
        link: 'l1', viz: true,
        body: [
          '**Sawal 1 — Radial ya conjoint?** Radial (xylem-phloem alag radii) → **Root**. Conjoint → **Stem ya Leaf**.',
          '**Root me** (Q2): xylem arms **2–4 + pith small** → **Dicot root**. **>6 (polyarch) + large pith** → **Monocot root**. Endodermis + Casparian strips + epiblema root hair = root ke hi pehchaan.',
          '**Stem me** (Q2): bundles **ring me, open, endarch, medullary rays, hypodermis collenchyma, pith** → **Dicot stem**. **Scattered, closed, bundle sheath, sclerenchymatous hypodermis, no phloem parenchyma** → **Monocot stem**.',
          '**Leaf me** (Q2): **palisade + spongy** → **Dorsiventral (dicot)**; **undifferentiated mesophyll + bulliform cells + stomata both sides** → **Isobilateral (monocot)**.',
          '**Secondary growth dikha?** Annual rings, cambium ring, periderm/lenticels → **dicot woody stem/root**. Monocot me kabhi nahi.',
          '“Identify the section” game (Animation tab) me ye decision tree khud practice karo — NEET 2020, 2023, 2025 jaise sawal isi se bante hain.'
        ],
        key: ['Radial → root', '>6 xylem → monocot root', 'Ring + open → dicot stem', 'Scattered + closed → monocot stem', 'Palisade/spongy → dicot leaf'],
        trick: '**R**adial → **R**oot. **S**cattered → **S**ingle-seed (monocot). **B**ulliform → **B**lade (grass).',
        alert: 'Ek clue par mat chalo — **do clues cross-check** karo. “Conjoint + closed” = monocot stem **ya** leaf bundle (leaf me bhi closed); isliye ring/scattered bhi dekho.',
        cyu: [
          { q: 'Radial + polyarch + large pith + exarch?', a: '**Monocot root.**' },
          { q: 'Conjoint + open + ring + endarch + medullary rays?', a: '**Dicot stem.**' }
        ]
      },
      {
        id: 's24', c: '34,197,94', emoji: '🏁', t: 'Step 24 · 6-minute final revision — poore chapter ka flow',
        body: [
          '**Tissue**: meristematic (apical/intercalary = primary; lateral = secondary) → permanent (simple: parenchyma/collenchyma/sclerenchyma; complex: xylem/phloem).',
          '**Xylem**: T-V-F-P; protoxylem/metaxylem; **endarch (stem) / exarch (root)**; vessels = angiosperm feature. **Phloem**: S-C-P-F; sieve tube **enucleate**; gymnosperm = sieve cells + albuminous cells.',
          '**Tissue systems**: epidermal (epidermis, stomata, trichomes/hairs) · ground (all except epidermis & bundles; mesophyll in leaf) · vascular (xylem + phloem).',
          '**Bundles**: radial (root) · conjoint (stem, leaf) · open (dicot stem, cambium) · closed (monocot).',
          '**Root**: epiblema → cortex → endodermis (Casparian, suberin) → pericycle → bundles → pith. Dicot 2–4 xylem, small pith, secondary growth; monocot >6, large pith, none.',
          '**Stem**: dicot = ring, open, endarch, collenchyma hypodermis, starch sheath, medullary rays; monocot = scattered, closed, sheath, sclerenchyma hypodermis, no phloem parenchyma, water cavities.',
          '**Leaf**: dorsiventral = palisade (adaxial) + spongy, more stomata abaxial; isobilateral = no differentiation, stomata both sides, bulliform cells.',
          '**Secondary growth**: intrafascicular + interfascicular → cambial ring → inner xylem (more) / outer phloem; spring vs autumn wood → annual ring; heartwood/sapwood; phellogen → phellem + phelloderm = periderm; bark; lenticels; dicot root cambium (wavy ring).'
        ],
        key: ['Tissue → system → organ → secondary growth', '5 numbers: 4 xylem elements, 4 phloem elements, 3 tissue systems, 2–4 vs >6 xylem arms, 2 lateral meristems'],
        trick: 'Chapter = “**M-P-S-V-R-S-L-G**”: Meristem, Permanent, Systems, Vascular bundle, Root, Stem, Leaf, Growth (secondary).',
        alert: 'Revision ke time **PYQ tab + NCERT Lines tab + Traps tab** teen baar padho — NEET me ek hi line ka **words-change** karke aata hai (2025, 2026 dono me).',
        cyu: [
          { q: 'Chapter ke 3 tissue systems?', a: '**Epidermal, ground (fundamental), vascular (conducting).**' }
        ]
      }
    ],

    figs: [
      { id: 'f1', src: 'ncert/b11c6-fig6-1.jpg', t: 'Fig 6.1 · Apical meristem — (a) Root (b) Shoot', cap: 'Root apical meristem root cap ke andar tip par; initials of root cap / central cylinder / cortex / protoderm. Shoot apex me leaf primordium, axillary bud aur differentiating vascular tissue.', c: '34,197,94' },
      { id: 'f2', src: 'ncert/b11c6-fig6-2.jpg', t: 'Fig 6.2 · Simple tissues — parenchyma, collenchyma, sclerenchyma', cap: '(a) Parenchyma: thin wall, intercellular space. (b) Collenchyma: corners thickened, no intercellular space. (c) Sclerenchyma: fibre (lambi, pointed) aur sclereid (gol, pits, narrow lumen).', c: '245,158,11' },
      { id: 'f3', src: 'ncert/b11c6-fig6-3.jpg', t: 'Fig 6.3 · (a) Xylem (tracheid, vessels) (b) Phloem', cap: 'Xylem: tracheid (tapering ends) aur vessel (perforated members). Phloem: sieve tube element (sieve pore), companion cell, phloem parenchyma.', c: '56,189,248' },
      { id: 'f4', src: 'ncert/b11c6-fig6-4.jpg', t: 'Fig 6.4 · Stomata — (a) bean-shaped (b) dumb-bell shaped guard cells', cap: 'Epidermal cells, subsidiary cells, guard cells (chloroplast), stomatal pore. (a) dicot/most plants; (b) grasses (monocot).', c: '34,197,94' },
      { id: 'f5', src: 'ncert/b11c6-fig6-5.jpg', t: 'Fig 6.5 · Vascular bundles — (a) radial (b) conjoint closed (c) conjoint open', cap: 'Radial: xylem aur phloem alag radii (root). Conjoint closed: phloem + xylem, cambium nahi. Conjoint open: phloem, cambium, xylem.', c: '56,189,248' },
      { id: 'f6', src: 'ncert/b11c6-fig6-6.jpg', t: 'Fig 6.6 · T.S. — (a) Dicot root (primary) (b) Monocot root', cap: 'Dicot: 2–4 xylem arms (yahan 4), pith chhota. Monocot: polyarch (>6), pith bada. Dono me root hair, epidermis, cortex, endodermis, pericycle.', c: '34,197,94' },
      { id: 'f7', src: 'ncert/b11c6-fig6-7.jpg', t: 'Fig 6.7 · T.S. of stem — (a) Dicot (b) Monocot', cap: 'Dicot: bundles ring me, hypodermis, endodermis, pericycle, medullary rays, pith. Monocot: bundles scattered, ground tissue undifferentiated, sclerenchymatous hypodermis.', c: '244,63,94' },
      { id: 'f8', src: 'ncert/b11c6-fig6-8.jpg', t: 'Fig 6.8 · T.S. of leaf — (a) Dicot (b) Monocot', cap: '(a) Palisade + spongy mesophyll, bundle sheath, stoma abaxial par. (b) Mesophyll undifferentiated, sub-stomatal cavity, stoma, bundle sheath ke saath vascular bundle.', c: '16,185,129' },
      { id: 'f9', svg: SVG.f9, t: 'Secondary growth ke 4 stages (own diagram — dicot stem T.S.)', cap: '① Primary structure → ② intrafascicular cambium (bundle ke andar) → ③ interfascicular cambium (rays se) = complete ring → ④ cambium active: andar secondary xylem (zyada), bahar secondary phloem, primary phloem crushed.', c: '244,63,94' },
      { id: 'f10', svg: SVG.f10, t: 'Old woody stem ki T.S. (own diagram) — heartwood, sapwood, annual rings, bark', cap: 'Pith → primary xylem → heartwood (dark, dead) → sapwood (light, conducting) → cambium → secondary phloem → secondary cortex → cork. Light/dark alternate bands = spring/autumn wood = annual rings.', c: '120,53,15' },
      { id: 'f11', svg: SVG.f11, t: 'Periderm aur lenticel (own diagram)', cap: 'Phellogen → bahar phellem (cork, suberin) + andar phelloderm (secondary cortex). Periderm = teeno. Lenticel = loose parenchyma jo epidermis/cork tod kar gas exchange deta hai.', c: '168,85,247' },
      { id: 'f12', svg: SVG.f12, t: 'Dicot root me secondary growth (own diagram)', cap: 'Cambium phloem ke neeche + pericycle (protoxylem ke upar) se → wavy ring → circular ring; baad ki events stem jaisi.', c: '16,185,129' }
    ],

    flows: [
      { id: 'w1', t: 'Plant tissues ka classification', c: '34,197,94', nodes: [
        ['TISSUE (common origin + common function)', 'Basis: cells divide karte hain ya nahi'],
        ['MERISTEMATIC → Apical · Intercalary (primary) · Lateral (secondary)', 'Growth: length / regenerate / girth'],
        ['PERMANENT → division band, specialised', 'Simple (1 cell type) · Complex (many cell types)'],
        ['SIMPLE: Parenchyma · Collenchyma · Sclerenchyma', 'Living-thin / living-corner thick / dead-lignified'],
        ['COMPLEX: Xylem (water) · Phloem (food)', 'T-V-F-P  |  S-C-P-F']
      ] },
      { id: 'w2', t: 'Dicot root T.S. — bahar se andar', c: '16,185,129', nodes: [
        ['Epiblema (unicellular root hairs)', 'Outermost layer'],
        ['Cortex (parenchyma, intercellular spaces)', 'Several layers thin-walled'],
        ['Endodermis (barrel cells, Casparian strips = suberin)', 'Innermost cortical layer · no intercellular space'],
        ['Pericycle (thick-walled parenchyma)', 'Lateral roots + vascular cambium initiation'],
        ['Vascular bundles: 2–4 xylem & phloem patches, conjunctive tissue', 'Radial · exarch'],
        ['Pith (small / inconspicuous)', 'Pericycle + bundles + pith = STELE']
      ] },
      { id: 'w3', t: 'Dicot stem T.S. — bahar se andar', c: '244,63,94', nodes: [
        ['Epidermis (cuticle, trichomes, few stomata)', ''],
        ['Hypodermis — collenchyma', 'Cortex ka outer sub-zone'],
        ['General cortex — parenchyma (conspicuous intercellular spaces)', ''],
        ['Endodermis — starch sheath', 'Innermost cortex'],
        ['Pericycle — semilunar sclerenchyma patches above phloem', ''],
        ['Vascular bundles in a RING (conjoint · open · endarch) + medullary rays', ''],
        ['Pith — rounded parenchyma, large intercellular spaces', '']
      ] },
      { id: 'w4', t: 'Secondary growth in dicot stem — poora flow', c: '168,85,247', nodes: [
        ['Intrafascicular cambium (xylem-phloem ke beech)', 'Primary meristem'],
        ['Medullary-ray cells meristematic → interfascicular cambium', 'Dono mil kar complete cambial ring'],
        ['Cambial ring active: andar secondary xylem, bahar secondary phloem', 'Andar zyada → xylem > phloem'],
        ['Primary + secondary phloem crushed; primary xylem intact; secondary rays', 'Spring wood / autumn wood → annual rings'],
        ['Girth ↑ → epidermis + cortex tootte hain → cork cambium (phellogen) in cortex', ''],
        ['Phellogen → phellem (out) + phelloderm (in) = PERIDERM', 'Cork: suberin, water-proof'],
        ['Bark (all outside vascular cambium) · lenticels (gas exchange)', 'Old xylem → heartwood; outer → sapwood']
      ] },
      { id: 'w5', t: 'T.S. pehchanne ka decision tree', c: '56,189,248', nodes: [
        ['Radial bundles? → ROOT; Conjoint → Stem / Leaf', ''],
        ['Root: 2–4 xylem, small pith → DICOT ROOT; >6 xylem, large pith → MONOCOT ROOT', ''],
        ['Stem: bundles ring + open + medullary rays → DICOT STEM; scattered + closed + sheath → MONOCOT STEM', ''],
        ['Leaf: palisade + spongy, stomata mostly abaxial → DORSIVENTRAL (dicot)', ''],
        ['Leaf: no palisade/spongy, bulliform cells, stomata both sides → ISOBILATERAL (monocot)', ''],
        ['Annual rings / cambium ring / periderm → secondary growth (dicot only)', '']
      ] },
      { id: 'w6', t: 'Secondary growth ke baad pith → cortex order', c: '245,158,11', nodes: [
        ['Pith', ''], ['Primary xylem (intact, centre ke paas)', ''], ['Secondary xylem (wood): heartwood → sapwood', 'Spring + autumn wood'],
        ['Vascular cambium', ''], ['Secondary phloem', ''], ['Primary phloem (crushed)', ''], ['Secondary cortex (phelloderm) → Phellogen → Cork (phellem)', '']
      ] }
    ],

    tables: [
      { id: 't1', t: 'Simple tissues — Parenchyma vs Collenchyma vs Sclerenchyma', c: '245,158,11', head: ['Feature', 'Parenchyma', 'Collenchyma', 'Sclerenchyma'], rows: [
        ['Cell wall', 'Thin, **cellulose**', '**Corners thick** (cellulose + hemicellulose + pectin)', '**Thick, lignified**, pits'],
        ['Living / dead', 'Living', 'Living (chloroplast ho sakta hai)', '**Usually dead**, no protoplast'],
        ['Intercellular space', 'Small spaces ya closely packed', '**Absent**', 'Narrow lumen'],
        ['Location', 'Cortex, pericycle, pith, medullary rays, mesophyll', 'Below epidermis (**dicots**), young stem, petiole', 'Fruit wall of nuts, guava/pear pulp, seed coat of legumes, tea leaf, fibres'],
        ['Function', 'Photosynthesis · storage · secretion', '**Flexible** support to growing parts', '**Rigid** mechanical support'],
        ['Types', '[Extra] chlorenchyma, aerenchyma', '—', 'Fibres, sclereids']
      ], note: 'Sirf **sclerenchyma** lignified aur dead; sirf **collenchyma** me corners par pectin; sirf **parenchyma** me thin cellulose wall + major bulk.' },
      { id: 't2', t: 'Xylem vs Phloem — elements', c: '56,189,248', head: ['Feature', 'Xylem', 'Phloem'], rows: [
        ['Function', 'Water + minerals (root → shoot) + support', 'Food (usually leaves → other parts)'],
        ['Elements', '**Tracheids, vessels, xylem fibres, xylem parenchyma**', '**Sieve tube elements, companion cells, phloem parenchyma, phloem fibres**'],
        ['Living cells', '**Only xylem parenchyma**', 'Sieve tubes (enucleate), companion cells, phloem parenchyma'],
        ['Dead cells', 'Tracheids, vessels, fibres', '**Phloem fibres (bast)**'],
        ['Primary types', 'Protoxylem (first) · metaxylem (later)', 'Protophloem (narrow sieve tubes) · metaphloem (bigger)'],
        ['Gymnosperms', '**No vessels** (tracheids)', '**Sieve cells + albuminous cells**; no sieve tubes/companion cells'],
        ['Monocots', '—', '**Phloem parenchyma absent** (most monocots)']
      ] },
      { id: 't3', t: 'Dicot root vs Monocot root', c: '34,197,94', head: ['Feature', 'Dicot root', 'Monocot root'], rows: [
        ['Xylem bundles', '**2–4** (diarch to tetrarch)', '**>6 (polyarch)**'],
        ['Pith', 'Small / inconspicuous', '**Large, well developed**'],
        ['Secondary growth', '**Yes** (cambium ring)', '**No**'],
        ['Epiblema/root hair, cortex, endodermis, pericycle', 'Present', 'Present'],
        ['Vascular bundle', 'Radial, exarch', 'Radial, exarch'],
        ['Conjunctive tissue [Extra]', 'Parenchyma', 'Sclerenchyma']
      ], note: 'NCERT: “anatomy of monocot root is similar to dicot root in many respects”. Farak = bundle count, pith, secondary growth.' },
      { id: 't4', t: 'Dicot stem vs Monocot stem', c: '244,63,94', head: ['Feature', 'Dicot stem', 'Monocot stem'], rows: [
        ['Vascular bundles', '**Ring** me, kam number', '**Scattered**, bahut'],
        ['Bundle type', '**Conjoint, open**, endarch protoxylem', '**Conjoint, closed**'],
        ['Hypodermis', '**Collenchyma**', '**Sclerenchyma**'],
        ['Ground tissue', 'Differentiated (cortex, endodermis = starch sheath, pericycle, pith)', '**Large, undifferentiated parenchyma**'],
        ['Pericycle', 'Semilunar sclerenchyma patches', 'Absent / not distinct'],
        ['Medullary rays', 'Present', 'Absent'],
        ['Bundle sheath', 'Absent', '**Sclerenchymatous sheath** present'],
        ['Phloem parenchyma', 'Present', '**Absent**'],
        ['Water cavities', 'Absent', '**Present** in bundles'],
        ['Peripheral vs central bundles', '—', 'Peripheral **smaller**, central larger'],
        ['Secondary growth', 'Yes', 'No']
      ] },
      { id: 't5', t: 'Dorsiventral (dicot) leaf vs Isobilateral (monocot) leaf', c: '16,185,129', head: ['Feature', 'Dorsiventral', 'Isobilateral'], rows: [
        ['Mesophyll', '**Palisade (adaxial) + spongy (abaxial)**', '**Undifferentiated**'],
        ['Stomata', '**Mostly abaxial**; adaxial kam/absent', '**Both surfaces**'],
        ['Bulliform cells', 'Absent', '**Present** (adaxial, along veins)'],
        ['Venation', 'Reticulate; veins vary in thickness', 'Parallel; bundles near-similar size'],
        ['Bundle sheath', 'Thick-walled sheath around bundles', 'Present (bundle sheath)'],
        ['Example', 'Sunflower, pea', 'Grasses, maize, wheat']
      ] },
      { id: 't6', t: 'Vascular bundle types', c: '56,189,248', head: ['Type', 'Arrangement', 'Cambium', 'Where'], rows: [
        ['Radial', 'Xylem & phloem alternate radii', '— (usually absent initially)', '**Roots**'],
        ['Conjoint open', 'Same radius: phloem outside, cambium, xylem', '**Present**', '**Dicot stem**'],
        ['Conjoint closed', 'Same radius: phloem + xylem', '**Absent**', '**Monocot stem**, leaves'],
        ['Bicollateral [Extra]', 'Phloem on both sides', 'Present', 'Cucurbita']
      ] },
      { id: 't7', t: 'Primary vs Secondary growth · Meristems', c: '168,85,247', head: ['Point', 'Primary', 'Secondary'], rows: [
        ['Increase in', '**Length**', '**Girth**'],
        ['Meristem', 'Apical (+ intercalary)', 'Lateral: vascular cambium, cork cambium'],
        ['Tissues formed', 'Primary tissues (dermal, ground, vascular)', 'Secondary xylem/phloem, periderm'],
        ['Occurs in', 'All plants', '**Dicots** (and gymnosperms); **not monocots**'],
        ['Timing', 'Early in life', 'Later, in mature regions']
      ] },
      { id: 't8', t: 'Spring wood vs Autumn wood · Heartwood vs Sapwood', c: '120,53,15', head: ['Feature', 'Spring / Early', 'Autumn / Late', 'Heartwood', 'Sapwood'], rows: [
        ['Season / region', 'Favourable', 'Unfavourable (winter)', 'Innermost secondary xylem', 'Peripheral secondary xylem'],
        ['Vessels', '**Wide cavities, many**', '**Narrow, fewer**', 'Dead, lignified', 'Living parenchyma + conducting vessels'],
        ['Colour', 'Lighter', 'Darker', '**Dark brown** (tannins, resins, oils, gums)', '**Lighter**'],
        ['Density', 'Low', 'High', 'Hard, durable', 'Softer'],
        ['Function', '—', '—', '**Support only**', '**Conducts** water & minerals']
      ] },
      { id: 't9', t: 'Epidermal outgrowths aur guard cells', c: '34,197,94', head: ['Point', 'Root hair', 'Trichome', 'Bean guard cell', 'Dumb-bell guard cell'], rows: [
        ['Cells', '**Unicellular**', 'Usually **multicellular**', '2, kidney-shaped', '2, dumb-bell'],
        ['Where', 'Epiblema (root)', 'Stem/shoot epidermis', 'Dicots, most plants', '**Grasses (monocots)**'],
        ['Function', 'Absorb water + minerals', 'Reduce transpiration; may be secretory', 'Open/close stoma', 'Open/close stoma'],
        ['Walls', '—', '—', 'Outer thin, inner thick', 'Outer thin, inner thick']
      ] },
      { id: 't10', t: 'Vascular cambium vs Cork cambium', c: '244,63,94', head: ['Point', 'Vascular cambium', 'Cork cambium (phellogen)'], rows: [
        ['Location', 'Between xylem & phloem; becomes a ring', 'Usually in **cortex** (outside vascular cambium)'],
        ['Forms (inside)', '**Secondary xylem**', '**Phelloderm** (secondary cortex)'],
        ['Forms (outside)', '**Secondary phloem**', '**Phellem** (cork)'],
        ['Product together', 'Wood + bast', '**Periderm**'],
        ['Cell type', 'Fusiform + ray initials [Extra]', 'Narrow, thin-walled, rectangular'],
        ['Role', 'Girth ↑', 'Protective layer replacement']
      ] }
    ],

    traps: [
      { t: 'Apical + Intercalary = primary', trap: 'Intercalary meristem secondary meristem hai (kyunki baad me aata hai).', right: '**Apical aur intercalary dono primary meristems** hain (early life, primary body). **Lateral = secondary.**', c: '34,197,94' },
      { t: 'Axillary bud ≠ lateral meristem', trap: 'Axillary bud lateral meristem hai.', right: 'Axillary bud = **shoot apical meristem ke “left behind” cells**. Lateral meristems = **fascicular + interfascicular cambium + cork cambium**.', c: '34,197,94' },
      { t: 'Sclereids — nuts aur pear', trap: 'Pear ke gritty pulp me fibres hote hain.', right: '**Sclereids** (NEET 2024 Re). Fibres = lambi pointed cells (jute, flax, hemp me).', c: '245,158,11' },
      { t: 'Collenchyma me lignin', trap: 'Collenchyma thick-walled hai isliye lignified hai.', right: 'Collenchyma = **cellulose + hemicellulose + pectin** at corners, **living**. **Lignified + dead = sclerenchyma.**', c: '245,158,11' },
      { t: 'Gymnosperm xylem/phloem', trap: 'Gymnosperms me sieve tubes aur vessels dono hote hain.', right: 'Gymnosperm: **vessels absent** (xylem); **sieve cells + albuminous cells** (phloem), **no sieve tubes/companion cells**.', c: '56,189,248' },
      { t: 'Endarch vs exarch', trap: 'Root me protoxylem pith ki taraf hota hai.', right: 'Root = **exarch** (protoxylem **periphery**), Stem = **endarch** (protoxylem **pith ki taraf**).', c: '56,189,248' },
      { t: 'Cuticle in roots', trap: 'Root epidermis par cuticle hoti hai.', right: '**Cuticle absent in roots**. Root hairs = unicellular; trichomes = stem par, multicellular.', c: '34,197,94' },
      { t: 'Stomatal apparatus', trap: 'Stomatal apparatus = sirf guard cells.', right: '**Aperture + guard cells + subsidiary cells.**', c: '34,197,94' },
      { t: 'Casparian strip vs starch sheath', trap: 'Dono endodermis ke same layer hain, same function.', right: 'Casparian = **root endodermis**, **suberin**; starch sheath = **stem endodermis**, **starch grains**.', c: '16,185,129' },
      { t: 'Pericycle ka position', trap: 'Pericycle cortex me hoti hai.', right: 'Pericycle = **endodermis ke andar** (stele ka part); root me lateral roots + cambium ka initiation.', c: '16,185,129' },
      { t: 'Radial ≠ conjoint', trap: 'Roots me conjoint bundles hote hain.', right: 'Roots = **radial** (xylem-phloem alag radii par); stems/leaves = conjoint.', c: '56,189,248' },
      { t: 'Open vs closed', trap: 'Monocot stem me bundles open hote hain kyunki growth hoti hai.', right: 'Monocot = **closed** (no cambium). Dicot stem = **open**.', c: '56,189,248' },
      { t: 'Monocot stem — hypodermis', trap: 'Monocot stem ki hypodermis parenchymatous (NEET 2025).', right: '**Sclerenchymatous.** Dicot me collenchymatous.', c: '244,63,94' },
      { t: 'Dicot leaf stomata', trap: 'Adaxial epidermis par abaxial se zyada stomata (NEET 2024).', right: '**Abaxial par zyada**; adaxial par kam/absent. Palisade elongated, vertical, parallel — **sahi**.', c: '16,185,129' },
      { t: 'Bulliform cells ka function', trap: 'Bulliform cells water transport / photosynthesis karte hain (NEET 2026).', right: 'Water stress me flaccid ho kar leaf ko **curl** karte hain → **water loss minimise**.', c: '16,185,129' },
      { t: 'Interfascicular cambium', trap: 'Interfascicular cambium primary meristem hai / xylem-phloem ke beech hai.', right: '**Do bundles ke beech**, **medullary-ray cells** se bana secondary meristem. Xylem-phloem ke beech = **intrafascicular**.', c: '168,85,247' },
      { t: 'Cambium inner side', trap: 'Cambium dono taraf barabar cells cut off karta hai.', right: '**Inner side zyada active** → secondary xylem > secondary phloem.', c: '168,85,247' },
      { t: 'Sapwood innermost?', trap: 'Sapwood innermost secondary xylem hai (NEET 2020).', right: 'Innermost = **heartwood**; **sapwood = peripheral**, lighter, conducting.', c: '120,53,15' },
      { t: 'Cork cambium sirf cork?', trap: 'Cork cambium sirf cork banata hai.', right: '**Cork (phellem, bahar) + secondary cortex (phelloderm, andar)** dono.', c: '168,85,247' },
      { t: 'Bark ka matlab', trap: 'Bark = sirf cork.', right: 'Bark = **vascular cambium ke bahar ke saare tissues**, secondary phloem included.', c: '168,85,247' },
      { t: 'Monocot secondary growth', trap: 'Monocots me bhi thodi secondary growth hoti hai.', right: 'NCERT: **monocot roots/stems secondary growth nahi dikhate.**', c: '16,185,129' },
      { t: 'Root cambium origin', trap: 'Dicot root ka cambium primary hota hai.', right: '**Completely secondary** — phloem ke neeche tissue + pericycle (protoxylem ke upar), wavy ring.', c: '16,185,129' },
      { t: 'Annual ring', trap: 'Ek annual ring = late wood.', right: '**Ring = early + late wood** ka ek set; ring ki gintee = age.', c: '245,158,11' }
    ],

    rapid: {
      numbers: [
        ['Xylem elements', '4 (T-V-F-P)'], ['Phloem elements', '4 (S-C-P-F)'], ['Tissue systems', '3'], ['Simple tissues', '3'], ['Complex tissues', '2'],
        ['Dicot root xylem arms', '2–4'], ['Monocot root xylem arms', '>6 (polyarch)'], ['Cortex sub-zones (dicot stem)', '3'],
        ['Lateral meristems', '2 (vascular cambium, cork cambium)'], ['Layers of periderm', '3 (phellem, phellogen, phelloderm)'],
        ['Guard cells per stoma', '2'], ['Sclerenchyma types', '2 (fibres, sclereids)'], ['Primary xylem types', '2 (proto, meta)'],
        ['Chapter figures (NCERT)', '6.1 – 6.13'], ['Dicot leaf mesophyll types', '2 (palisade, spongy)'],
        ['NEET weightage', '~2–4 Q / year · 19 Q in 2020–26'], ['Bast fibres', 'jute · flax · hemp']
      ],
      formulas: [
        'Cell → Tissue → (Tissue system) → Organ.',
        'Stele = pericycle + vascular bundles + pith (endodermis ke andar).',
        'Periderm = phellogen + phellem (out) + phelloderm (in).',
        'Annual ring = spring wood + autumn wood; ring count ≈ age.',
        'Secondary xylem > secondary phloem (cambium inner side par zyada active).',
        'Pith → cortex (old stem): pith · primary xylem · secondary xylem · cambium · secondary phloem · primary phloem · cortex.'
      ],
      mnemonics: [
        '**Xylem T-V-F-P**: **T**racheids, **V**essels, **F**ibres, **P**arenchyma (sirf parenchyma living).',
        '**Phloem S-C-P-F**: **S**ieve tube, **C**ompanion, **P**arenchyma, **F**ibres (sirf fibres dead).',
        '**Endarch = Stem** (E-S), **Exarch = Root** (E-R)… “**End**arch = **end** of the stem (andar)”.',
        '**Dicot stem**: “Ek **H**ero **C**ortex **E**ndo **P**ericycle **V**ascular **P**ith”.',
        '**Lateral meristem** = **F**ascicular + **I**nterfascicular + **C**ork cambium (**FIC**).',
        '**Periderm** = **P**hellem(out) + **P**hellogen + **P**helloderm(in) — “**PPP**, **o**ut–mid–**i**n”.',
        '**Monocot (M)**: Many xylem, Massive pith, Missing cambium, Maintained scattered bundles.',
        '**Grass leaf**: Dumb-bell guard cells, Bulliform cells, no palisade.'
      ],
      oneliners: [
        'Meristem = active division region; permanent tissue = specialised, non-dividing.',
        'Apical meristem root/shoot tip par; intercalary grasses me; lateral = cylindrical, secondary tissues.',
        'Parenchyma thin cellulose wall — bulk, photosynthesis, storage, secretion.',
        'Collenchyma corners thickened (cellulose, hemicellulose, pectin) — support to young stem, petiole.',
        'Sclerenchyma lignified, dead — fibres (jute-type) aur sclereids (nuts, guava, pear, sapota, tea leaf).',
        'Xylem water + minerals; vessels = angiosperm feature; gymnosperms vessel-free.',
        'Phloem food; sieve tube enucleate, companion cell controls; phloem fibres = bast.',
        'Epidermal system = epidermis + stomata + trichomes/hairs; cuticle absent in roots.',
        'Ground tissue = all except epidermis & vascular bundles; mesophyll in leaf.',
        'Radial = root; conjoint = stem/leaf; open = cambium; closed = none.',
        'Root: epiblema, cortex, endodermis (Casparian), pericycle, bundles, pith — monocot polyarch + large pith + no secondary growth.',
        'Dicot stem: ring of conjoint open endarch bundles, collenchymatous hypodermis, starch sheath, medullary rays.',
        'Monocot stem: scattered conjoint closed bundles with sclerenchymatous sheath, no phloem parenchyma, water cavities.',
        'Dorsiventral leaf: palisade + spongy; isobilateral: undifferentiated mesophyll + bulliform cells.',
        'Secondary growth: cambial ring → wood + bast; cork cambium → periderm; heartwood/sapwood; lenticels gas exchange.'
      ]
    },

    quiz: (function () {
      var Q = [
        /* ---- Meristems ---- */
        ['Plants me growth kin regions me restricted hai?', ['Sab cells me', 'Specialised active-division regions (meristems) me', 'Sirf leaves me', 'Sirf xylem me'], 1, 'NCERT 6.1.1.', 'Meristem'],
        ['“Meristos” (Gk.) ka matlab?', ['Growth', 'Divided', 'Hard', 'Tube'], 1, 'Meristos = divided.', 'Meristem'],
        ['Apical meristems kya banate hain?', ['Secondary tissues', 'Primary tissues', 'Cork', 'Heartwood'], 1, 'Root/shoot tip → primary tissues.', 'Meristem'],
        ['Intercalary meristem kahan milta hai?', ['Dicot stem', 'Grasses', 'Root cap', 'Cork'], 1, 'Grasses; herbivores se kate part regenerate.', 'Meristem'],
        ['Kaun SA primary meristem NAHI hai?', ['Root apical meristem', 'Intercalary meristem', 'Cork cambium', 'Shoot apical meristem'], 2, 'Cork cambium lateral = secondary.', 'Meristem'],
        ['Lateral meristem ka example nahi:', ['Fascicular cambium', 'Interfascicular cambium', 'Cork cambium', 'Intercalary meristem'], 3, 'Intercalary primary hai.', 'Meristem'],
        ['Axillary bud banti hai:', ['Cork cambium se', 'Shoot apical meristem ke left-behind cells se', 'Root cap se', 'Phloem se'], 1, 'NCERT: cells “left behind”.', 'Meristem'],
        ['Apical meristem ke regions produce karte hain:', ['Sirf xylem', 'Dermal, ground, vascular tissues', 'Sirf epidermis', 'Cork'], 1, 'Primary plant body ke 3 tissue systems.', 'Meristem'],
        ['Lateral meristem ki shape:', ['Spherical', 'Cylindrical', 'Flat', 'Conical'], 1, 'NCERT: cylindrical meristems.', 'Meristem'],
        ['Permanent tissue cells:', ['Hamesha divide karte', 'Generally divide nahi karte', 'Sirf roots me', 'Sirf wood me'], 1, '“Do not generally divide further.”', 'Meristem'],
        /* ---- Simple tissues ---- */
        ['Organs ka major component jo bulk banata hai:', ['Collenchyma', 'Sclerenchyma', 'Parenchyma', 'Xylem'], 2, 'Parenchyma.', 'Simple tissue'],
        ['Collenchyma kahan paya jata hai?', ['Root cortex ke andar', 'Dicot epidermis ke neeche', 'Pith ke andar sab jagah', 'Phloem ke andar'], 1, 'Layers below epidermis, dicots.', 'Simple tissue'],
        ['Collenchyma ke corners par kya deposit hota hai?', ['Lignin + suberin', 'Cellulose, hemicellulose, pectin', 'Cutin', 'Starch'], 1, 'NCERT 6.1.2.1.', 'Simple tissue'],
        ['Sclerenchyma cells usually:', ['Living, thin-walled', 'Dead, lignified, no protoplast', 'Photosynthetic', 'Secretory'], 1, 'Lignified dead cells.', 'Simple tissue'],
        ['Pear ke pulp ki gritty texture kis se?', ['Fibres', 'Sclereids', 'Collenchyma', 'Parenchyma'], 1, 'NEET 2024 Re — sclereids.', 'Simple tissue'],
        ['Fibres ki visheshta:', ['Spherical, thin wall', 'Thick-walled, elongated, pointed', 'Corners thick, living', 'Chloroplast-yukt'], 1, 'NCERT.', 'Simple tissue'],
        ['Young stem aur petiole ko mechanical support:', ['Sclerenchyma', 'Collenchyma', 'Xylem fibres', 'Sclereids'], 1, 'Collenchyma (growing parts).', 'Simple tissue'],
        ['Parenchyma ki wall:', ['Thick lignified', 'Thin cellulose', 'Corner thick', 'Suberised'], 1, 'Thin, cellulose.', 'Simple tissue'],
        ['Sclereids in all except:', ['Fruit wall of nuts', 'Seed coat of legumes', 'Tea leaves', 'Petiole ka young support tissue'], 3, 'Petiole ke growing parts = collenchyma.', 'Simple tissue'],
        ['“Generally isodiametric” cells:', ['Parenchyma', 'Fibres', 'Tracheids', 'Sieve tubes'], 0, 'Parenchyma.', 'Simple tissue'],
        /* ---- Xylem & phloem ---- */
        ['Xylem ke 4 elements kaun se hain?', ['Tracheids, vessels, fibres, parenchyma', 'Sieve tubes, companion cells, fibres, parenchyma', 'Tracheids, sieve cells, vessels, rays', 'Vessels, tracheids, albuminous cells, fibres'], 0, 'T-V-F-P.', 'Xylem'],
        ['Xylem ka only living element:', ['Tracheid', 'Vessel', 'Xylem fibre', 'Xylem parenchyma'], 3, 'Xylem parenchyma.', 'Xylem'],
        ['Angiosperms ka characteristic xylem element:', ['Tracheids', 'Vessels', 'Sieve cells', 'Albuminous cells'], 1, 'Vessels; gymnosperms me nahi.', 'Xylem'],
        ['Water ka radial conduction:', ['Vessels', 'Tracheids', 'Ray parenchyma', 'Sieve tubes'], 2, 'Ray parenchymatous cells.', 'Xylem'],
        ['Stem me protoxylem kis taraf?', ['Periphery', 'Pith/centre ki taraf', 'Cambium me', 'Endodermis me'], 1, 'Endarch.', 'Xylem'],
        ['Roots me primary xylem ka arrangement:', ['Endarch', 'Exarch', 'Mesarch', 'Radial open'], 1, 'Protoxylem periphery → exarch.', 'Xylem'],
        ['Mature sieve tube element me kya nahi hota?', ['Vacuole', 'Peripheral cytoplasm', 'Nucleus', 'Plasma membrane'], 2, 'Enucleate.', 'Phloem'],
        ['Sieve tubes ke functions kaun control karta hai?', ['Phloem fibres', 'Companion cell nucleus', 'Phloem parenchyma', 'Albuminous cells'], 1, 'Companion cells.', 'Phloem'],
        ['Jute, flax, hemp kis se milte hain?', ['Xylem fibres', 'Phloem (bast) fibres', 'Sclereids', 'Collenchyma'], 1, 'Phloem fibres.', 'Phloem'],
        ['Gymnosperm phloem:', ['Sieve tubes + companion cells', 'Sieve cells + albuminous cells', 'Sirf parenchyma', 'Vessels'], 1, 'NCERT 6.1.2.2.', 'Phloem'],
        ['Phloem parenchyma absent hota hai:', ['Most dicots me', 'Most monocots me', 'Gymnosperm me', 'Roots me'], 1, 'NCERT.', 'Phloem'],
        ['Companion cells kis me madad karte hain?', ['Water absorb', 'Sieve tubes me pressure gradient maintain', 'Cork banana', 'Lignification'], 1, 'Pressure gradient.', 'Phloem'],
        ['Protophloem me:', ['Narrow sieve tubes', 'Bade sieve tubes', 'Vessels', 'Fibres'], 0, 'Meta me bade.', 'Phloem'],
        ['Phloem ka dead element:', ['Sieve tube', 'Companion cell', 'Phloem parenchyma', 'Phloem fibre'], 3, 'Fibres.', 'Phloem'],
        /* ---- Epidermal ---- */
        ['Epidermal tissue system me nahi aata:', ['Stomata', 'Trichomes', 'Cortex', 'Epidermal cells'], 2, 'Cortex = ground tissue.', 'Epidermal'],
        ['Cuticle kahan absent?', ['Stem', 'Leaf', 'Root', 'Fruit'], 2, 'NCERT: cuticle absent in roots.', 'Epidermal'],
        ['Grasses ke guard cells:', ['Bean-shaped', 'Dumb-bell shaped', 'Rectangular', 'Barrel'], 1, 'NEET 2018.', 'Epidermal'],
        ['Guard cell ki kaun si wall thick?', ['Outer', 'Inner (pore ki taraf)', 'Dono thin', 'Dono thick'], 1, 'Inner highly thickened.', 'Epidermal'],
        ['Stomatal apparatus me kya nahi?', ['Aperture', 'Guard cells', 'Subsidiary cells', 'Palisade cells'], 3, 'Palisade mesophyll ka hissa.', 'Epidermal'],
        ['Subsidiary cells:', ['Guard cells ke andar', 'Guard cells ke paas specialised epidermal cells', 'Mesophyll', 'Hypodermis'], 1, 'NEET 2016/2026.', 'Epidermal'],
        ['Root hairs:', ['Multicellular', 'Unicellular epidermal elongations', 'Cortex ke cells', 'Pericycle se'], 1, 'Unicellular.', 'Epidermal'],
        ['Stem ke epidermal hairs:', ['Root hairs', 'Trichomes (usually multicellular)', 'Stomata', 'Bulliform'], 1, 'Trichomes.', 'Epidermal'],
        ['Epidermal cells hote hain:', ['Sclerenchymatous', 'Parenchymatous with large vacuole', 'Collenchymatous', 'Dead'], 1, 'NCERT.', 'Epidermal'],
        ['Stomata regulate karte hain:', ['Conduction', 'Transpiration & gaseous exchange', 'Cork', 'Growth'], 1, 'NCERT.', 'Epidermal'],
        /* ---- Ground / vascular ---- */
        ['Ground tissue me nahi:', ['Cortex', 'Pith', 'Vascular bundles', 'Mesophyll'], 2, 'Ground = except epidermis + bundles.', 'Tissue system'],
        ['Leaf ka ground tissue:', ['Cortex', 'Mesophyll', 'Pith', 'Hypodermis'], 1, 'Mesophyll.', 'Tissue system'],
        ['Radial vascular bundles kahan?', ['Stems', 'Roots', 'Leaves', 'Petiole'], 1, 'Roots.', 'Vascular'],
        ['Conjoint bundles common:', ['Roots', 'Stems and leaves', 'Only pith', 'Only cortex'], 1, 'NCERT.', 'Vascular'],
        ['Open vascular bundle open kyun?', ['Phloem absent', 'Cambium present → secondary tissues', 'Xylem exposed', 'Sheath absent'], 1, 'AIPMT 2011.', 'Vascular'],
        ['Conjoint bundle me phloem usually:', ['Xylem ke andar', 'Xylem ki outer side', 'Alag radius', 'Cambium ke andar'], 1, 'Outer side.', 'Vascular'],
        ['Monocot bundles closed kyunki:', ['Cambium absent', 'Phloem absent', 'Xylem absent', 'Sheath absent'], 0, 'No cambium.', 'Vascular'],
        ['Tissue systems kitne?', ['2', '3', '4', '5'], 1, 'Epidermal, ground, vascular.', 'Tissue system'],
        /* ---- Root ---- */
        ['Root ki outermost layer:', ['Epidermis (stem jaisi)', 'Epiblema', 'Endodermis', 'Hypodermis'], 1, 'Epiblema (NCERT).', 'Root'],
        ['Casparian strips kis ke bane?', ['Lignin', 'Suberin', 'Cutin', 'Pectin'], 1, 'Suberin (NEET 2026).', 'Root'],
        ['Lateral roots kahan se?', ['Cortex', 'Endodermis', 'Pericycle', 'Pith'], 2, 'Pericycle.', 'Root'],
        ['Dicot root me xylem patches:', ['2–4', '6+', '1', '10+'], 0, 'Diarch–tetrarch.', 'Root'],
        ['Polyarch xylem:', ['Dicot root', 'Monocot root', 'Dicot stem', 'Monocot leaf'], 1, 'NEET 2023 Manipur.', 'Root'],
        ['Conjunctive tissue:', ['Endodermis ke cells', 'Xylem-phloem ke beech parenchyma', 'Cork', 'Pith ke cells'], 1, 'NEET 2026.', 'Root'],
        ['Stele me shamil:', ['Epidermis + cortex', 'Pericycle + bundles + pith', 'Endodermis + cortex', 'Epiblema + pith'], 1, 'Endodermis ke andar.', 'Root'],
        ['Monocot root ka feature:', ['Secondary growth', 'Small pith', 'Large pith', 'Open bundles'], 2, 'Large pith.', 'Root'],
        ['Endodermis ke cells:', ['Barrel-shaped, intercellular spaces nahi', 'Elongated, spaces', 'Collenchymatous', 'Dead'], 0, 'NCERT.', 'Root'],
        /* ---- Stem ---- */
        ['Dicot stem ka bundle:', ['Radial, closed', 'Conjoint, open, endarch', 'Conjoint, closed, exarch', 'Radial, open'], 1, 'AIPMT 2011.', 'Stem'],
        ['Dicot stem ki hypodermis:', ['Collenchyma', 'Sclerenchyma', 'Parenchyma', 'Cork'], 0, 'Collenchymatous.', 'Stem'],
        ['Starch sheath:', ['Root endodermis', 'Stem endodermis', 'Pericycle', 'Pith'], 1, 'NEET 2026.', 'Stem'],
        ['Dicot stem ka pericycle:', ['Single layer', 'Semi-lunar sclerenchyma patches above phloem', 'Collenchyma ring', 'Parenchyma ring'], 1, 'NCERT.', 'Stem'],
        ['Medullary rays:', ['Dicot stem me bundles ke beech parenchyma', 'Monocot me prominent', 'Xylem elements', 'Cork'], 0, 'Radially placed parenchyma.', 'Stem'],
        ['Monocot stem hypodermis:', ['Collenchyma', 'Sclerenchyma', 'Parenchyma', 'Chlorenchyma'], 1, 'NEET 2025.', 'Stem'],
        ['Phloem parenchyma absent:', ['Dicot stem', 'Monocot stem', 'Dicot root', 'Leaf'], 1, 'Monocot stem.', 'Stem'],
        ['Water-containing cavities:', ['Dicot bundles', 'Monocot bundles', 'Roots', 'Leaves only'], 1, 'Monocot stem bundles.', 'Stem'],
        ['Monocot stem me peripheral bundles:', ['Bade', 'Chhote', 'Absent', 'Open'], 1, 'Peripheral smaller.', 'Stem'],
        ['Ring arrangement of bundles:', ['Monocot stem', 'Dicot stem', 'Monocot root', 'Dicot root'], 1, 'Characteristic of dicot stem.', 'Stem'],
        /* ---- Leaf ---- */
        ['Palisade parenchyma:', ['Abaxial, loose', 'Adaxial, elongated, vertical', 'Both sides', 'Absent'], 1, 'Dorsiventral leaf.', 'Leaf'],
        ['Dicot leaf me stomata zyada:', ['Adaxial', 'Abaxial', 'Dono barabar', 'Midrib'], 1, 'Abaxial.', 'Leaf'],
        ['Isobilateral leaf ki mesophyll:', ['Palisade + spongy', 'Not differentiated', 'Only palisade', 'Only spongy'], 1, 'NCERT.', 'Leaf'],
        ['Bulliform cells kahan?', ['Dicot abaxial', 'Grass adaxial epidermis along veins', 'Root', 'Stem'], 1, 'NEET 2020.', 'Leaf'],
        ['Flaccid bulliform cells ka effect:', ['Leaf curls inward', 'Leaf opens', 'Stomata open', 'Palisade grows'], 0, 'NEET 2019.', 'Leaf'],
        ['Monocot leaf bundles size:', ['Bahut vary', 'Near-similar', 'Absent', 'Sab bade'], 1, 'Parallel venation.', 'Leaf'],
        ['Spongy parenchyma:', ['Vertical tight', 'Round/oval, loosely arranged, air cavities', 'Epidermal', 'Dead'], 1, 'NCERT.', 'Leaf'],
        ['Leaf bundles ghere hain:', ['Hypodermis se', 'Bundle sheath se', 'Cork se', 'Starch sheath se'], 1, 'Thick-walled bundle sheath.', 'Leaf'],
        /* ---- Secondary growth ---- */
        ['Secondary growth ka matlab:', ['Length ↑', 'Girth ↑', 'Leaf area ↑', 'Root hair ↑'], 1, 'Girth.', 'Secondary growth'],
        ['Interfascicular cambium banta hai:', ['Xylem-phloem ke beech', 'Medullary ray cells se, bundles ke beech', 'Cortex se', 'Pith se'], 1, 'Re-NEET 2022.', 'Secondary growth'],
        ['Vascular cambium ring ki activity me:', ['Dono taraf barabar', 'Andar zyada → xylem > phloem', 'Bahar zyada', 'Sirf bahar'], 1, 'NCERT.', 'Secondary growth'],
        ['Cambium cells pith ki taraf kya banate hain?', ['Secondary phloem', 'Secondary xylem', 'Cork', 'Phelloderm'], 1, 'NEET 2017.', 'Secondary growth'],
        ['Primary xylem secondary growth ke baad:', ['Crushed', 'Lagbhag intact, centre ke paas', 'Pith ban jata', 'Cork'], 1, 'NCERT.', 'Secondary growth'],
        ['Primary phloem ka kya hota hai?', ['Wood banta', 'Crushed', 'Cambium', 'Heartwood'], 1, 'Gradually crushed.', 'Secondary growth'],
        ['Secondary medullary rays:', ['Parenchyma bands radially', 'Xylem', 'Fibres', 'Cork'], 0, 'Cambium ki radial parenchyma bands.', 'Secondary growth'],
        ['Spring wood:', ['Narrow vessels, dark', 'Wide vessels, lighter, low density', 'Dead', 'Sirf phloem'], 1, 'NCERT.', 'Wood & bark'],
        ['Annual ring =', ['Sirf late wood', 'Early + late wood', 'Sirf bark', 'Phloem'], 1, 'NCERT.', 'Wood & bark'],
        ['Heartwood:', ['Light, conducts', 'Dark, dead, support only', 'Living', 'Phellogen'], 1, 'NCERT.', 'Wood & bark'],
        ['Sapwood:', ['Innermost', 'Peripheral, lighter, conducts water', 'Dead', 'Cork'], 1, 'NEET 2020 trap.', 'Wood & bark'],
        ['Phellogen andar kya banati hai?', ['Phellem', 'Phelloderm', 'Phloem', 'Xylem'], 1, 'Secondary cortex.', 'Wood & bark'],
        ['Periderm =', ['Phellem + phellogen + phelloderm', 'Cork + wood', 'Bark + xylem', 'Phloem + xylem'], 0, 'AIPMT 2011.', 'Wood & bark'],
        ['Cork water-proof kyun?', ['Cellulose', 'Suberin deposition', 'Lignin', 'Pectin'], 1, 'NCERT.', 'Wood & bark'],
        ['Lenticels:', ['Water absorb', 'Gas exchange', 'Photosynthesis', 'Food store'], 1, 'NEET 2013.', 'Wood & bark'],
        ['Bark:', ['Sirf cork', 'Vascular cambium ke bahar ke sab tissues', 'Xylem', 'Pith'], 1, 'NCERT: non-technical term.', 'Wood & bark'],
        ['Dicot root ka vascular cambium:', ['Primary + secondary', 'Completely secondary', 'Absent', 'Primary only'], 1, 'NCERT 6.4.3.', 'Secondary growth'],
        ['Monocots me secondary growth:', ['Hoti hai', 'Nahi hoti', 'Sirf roots me', 'Sirf stem me'], 1, 'No cambium.', 'Secondary growth'],
        /* ---- Identify ---- */
        ['TS: scattered, conjoint, closed bundles with sclerenchymatous sheath; no phloem parenchyma →', ['Dicot stem', 'Dicot root', 'Monocot stem', 'Monocot root'], 2, 'NEET 2020.', 'Identify'],
        ['TS: polyarch xylem, radial, exarch, large pith →', ['Monocot root', 'Dicot root', 'Dicot stem', 'Monocot stem'], 0, 'NEET 2023 Manipur.', 'Identify'],
        ['TS: ring of bundles, collenchymatous hypodermis, medullary rays →', ['Monocot stem', 'Dicot stem', 'Monocot root', 'Dicot leaf'], 1, 'Dicot stem.', 'Identify'],
        ['Leaf TS: bulliform cells, stomata both sides, undifferentiated mesophyll →', ['Dicot', 'Monocot', 'Gymnosperm', 'Hydrophyte'], 1, 'Isobilateral.', 'Identify']
      ];
      return Q.map(function (r, i) { return { id: 'q' + (i + 1), q: r[0], o: r[1], a: r[2], why: r[3], tag: r[4] }; });
    })(),

    ncertQs: [
      { q: '1. (NCERT, purane edition) Meristematic tissues ki location aur function batao.', a: '**Apical meristem** — root/shoot tip → length growth, primary tissues. **Intercalary meristem** — mature tissues ke beech (grasses) → length, regeneration. **Lateral meristem** (vascular cambium, cork cambium) — mature regions of roots/shoots → **girth**, secondary tissues.' },
      { q: '2. Cork cambium sirf cork banata hai — kya aap sehmat hain? Explain.', a: '**Nahi.** Cork cambium (phellogen) **dono taraf** cells cut off karti hai: bahar **cork (phellem)**, andar **secondary cortex (phelloderm)**. Teeno milkar **periderm**.' },
      { q: '3. Woody angiosperm stem me secondary growth ki process schematic diagram ke saath samjhao. Kya monocots me hoti hai?', a: '**Steps:** (i) intrafascicular cambium + interfascicular (medullary ray) = **cambial ring** (Fig f9, step 17). (ii) Ring andar **secondary xylem** (zyada), bahar **secondary phloem**; primary phloem crushed; primary xylem intact; secondary rays. (iii) Spring/autumn wood → annual ring; heartwood/sapwood. (iv) Girth ↑ → epidermis/cortex toote → **phellogen** → periderm; lenticels. **Monocots me secondary growth nahi** (cambium absent).' },
      { q: '4. Draw karo / difference batao: (a) Monocot root vs Dicot root (b) Monocot stem vs Dicot stem.', a: 'Tables tab ke **t3** aur **t4** dekho: root — xylem 2–4 vs >6, pith small vs large, secondary growth yes vs no. Stem — ring/open/collenchyma/medullary rays vs scattered/closed/sclerenchyma/no phloem parenchyma.' },
      { q: '5. School garden ke young stem ki T.S. se kaise pata karoge ki monocot hai ya dicot?', a: '**Dicot**: bundles **ring** me, conjoint **open** (cambium strip), ground tissue differentiated (hypodermis collenchyma, cortex, endodermis, pericycle, pith), **medullary rays**. **Monocot**: bundles **scattered**, conjoint **closed**, sclerenchymatous **bundle sheath**, ground tissue **undifferentiated**, phloem parenchyma absent.' },
      { q: '6. TS: (a) bundles conjoint, scattered, sclerenchymatous sheath se ghere (b) phloem parenchyma absent. Ye kya hai?', a: '**Monocot stem.**' },
      { q: '7. Xylem aur phloem ko complex tissues kyun kehte hain?', a: 'Dono **kai type ke cells** (xylem: tracheids, vessels, fibres, parenchyma; phloem: sieve tubes, companion cells, parenchyma, fibres) ke bane hain jo **ek unit ki tarah** kaam karte hain.' },
      { q: '8. Stomatal apparatus kya hai? Stoma ka labelled structure samjhao.', a: '**Stomatal apparatus = stomatal aperture + 2 guard cells + surrounding subsidiary cells.** Guard cells bean-shaped (grasses me dumb-bell), outer wall thin, inner thick, chloroplast. (Fig f4)' },
      { q: '9. Flowering plants ke 3 basic tissue systems aur unke tissues.', a: '**Epidermal**: epidermis, stomata, trichomes/hairs. **Ground**: parenchyma, collenchyma, sclerenchyma (mesophyll leaf me). **Vascular**: xylem, phloem (cambium [Extra]).' },
      { q: '10. Plant anatomy ki study hamare liye kaise useful hai?', a: 'Plant ke internal structure ko samjhne me (growth, transport, adaptation), **timber/wood identification**, **medicinal plant identification/adulteration**, **fibres (jute, flax, hemp)**, taxonomy aur evolution (primitive/advanced anatomical characters).' }
    ],

    link: {
      intro: 'NEET me marks wahan katte hain jahan **Anatomy ka concept kisi doosre chapter se judta hai** — transport, growth, photosynthesis, cell wall. Neeche har card me 🔗 link, ⚠️ “yahan miss hota hai” aur 🤔 “socho” (tap karke answer).',
      map: [
        ['Morphology of Flowering Plants (Ch 5)', 'Tap vs fibrous root, venation, leaf types, modifications', 'Bahar ka roop ↔ andar ka structure: reticulate venation ↔ dorsiventral leaf, parallel ↔ isobilateral.'],
        ['Plant Growth & Development (Ch 13)', 'Meristems, primary/secondary growth, differentiation, dedifferentiation, growth rings', 'Interfascicular cambium = dedifferentiation; open form of growth; annual rings.'],
        ['Transport in Plants (Ch 11)', 'Xylem/phloem transport, apoplast-symplast, Casparian strip, stomata, transpiration', 'Anatomy = pipes; Transport = flow.'],
        ['Photosynthesis (Ch 13/14)', 'Mesophyll, palisade chloroplasts, C₄ Kranz anatomy, stomata', 'Leaf anatomy photosynthesis ka site; bundle sheath (C₄).'],
        ['Cell: Unit of Life · Biomolecules', 'Cell wall (cellulose, lignin, pectin, suberin), plasmodesmata, enucleate sieve tubes', 'Tissue = cell wall chemistry se pehchana jata hai.'],
        ['Plant Kingdom', 'Gymnosperm: no vessels, sieve cells; pteridophyte vascular', 'Vascular tissue evolution.'],
        ['Ecology / Economic botany', 'Xerophyte & hydrophyte adaptations, timber, cork, fibres', 'Anatomy ke adaptations real life use.']
      ],
      cards: [
        { id: 'l1', t: 'Ch 6 ↔ Morphology of Flowering Plants — bahar ka roop andar ke structure se', emoji: '🌿', c: '34,197,94', with: 'Morphology of Flowering Plants',
          links: [
            '**Tap root / dicot** aur **fibrous root / monocot** (Ch 5) — anatomy me dicot root: diarch–tetrarch, secondary growth; monocot root: polyarch, large pith.',
            '**Reticulate venation = dicot leaf** (vein thickness vary, bundle size vary); **parallel venation = monocot leaf** (bundles near-similar size) — Ch 5 ka chunk Ch 6 me TS ban jata hai.',
            '**Axillary bud** (Ch 5 morphology) = anatomy me **left-behind shoot apical meristem cells** (Step 3).',
            '**Root zones** (Ch 5): root cap, meristematic zone, elongation zone, **maturation zone** — jahan **root hairs** aate hain; NCERT T.S. **mature zone** ki leti hai (6.3).',
            '**Leaf ka phyllotaxy / venation** = bahar; mesophyll, stomata = andar.'],
          miss: 'Students “monocot = fibrous root = polyarch” aur “dicot = tap root = 2–4 arms” jodte to hain, par **leaf me ulta** soch lete hain — dicot leaf = **dorsiventral = reticulate**.',
          think: { q: 'Parallel venation ka anatomical asar kya hai?', a: 'Vascular bundles ka size **near-similar** (sirf main veins alag) — NCERT 6.3.6.' } },
        { id: 'l2', t: 'Ch 6 ↔ Plant Growth & Development — meristem se growth tak', emoji: '🌱', c: '244,63,94', with: 'Plant Growth and Development',
          links: [
            '**Growth** = meristem. **Open form of growth** — plants me growth lagatar (meristems hamesha active).',
            '**Differentiation → dedifferentiation → redifferentiation**: interfascicular cambium (**permanent medullary-ray cells → meristematic**) = **dedifferentiation**; cork cambium bhi isi tarah.',
            '**Growth phases**: meristematic (apical), elongation, maturation — roots ke zone se milta.',
            '**Annual rings** = seasonal variation me cambium ki activity (spring/autumn) — growth rate vs environment.',
            '**Plant growth regulators** (auxin/cytokinin/gibberellin) cambium aur cell division ko influence karte hain (Extra link).'],
          miss: 'Students “interfascicular cambium primary hai” likh dete hain. Wo **secondary** — permanent cells ka **dedifferentiation** se.',
          think: { q: 'Cork cambium kaise banta hai (Ch 13 se)?', a: 'Cortex ke **parenchyma (permanent) cells dedifferentiate** hokar phellogen banate hain.' } },
        { id: 'l3', t: 'Ch 6 ↔ Transport in Plants — anatomy hi plumbing hai', emoji: '💧', c: '56,189,248', with: 'Transport in Plants',
          links: [
            '**Xylem** = water + minerals (vessels/tracheids dead, lignified) — Ch 11 me **cohesion–tension, transpiration pull**.',
            '**Phloem** = **sieve tubes** (food), **companion cells** — Ch 11 me **pressure-flow (mass flow)**.',
            '**Casparian strips** (endodermis) = **apoplast block** → water **symplast** me → selective absorption, root pressure.',
            '**Stomata/guard cells** = transpiration + gas exchange; **subsidiary cells**, **bulliform cells** = water stress adaptation.',
            '**Root hairs** = bulk absorption surface; **trichomes** = transpiration kam.',
            '**Girdling** (bark ring removal) = phloem cut → roots starve (PW HOTS).'],
          miss: 'Casparian strip ko “xylem me paani rokta hai” bol dete hain — actually **endodermis me apoplastic path rokta hai**, paani cell ke through (symplast) jata hai.',
          think: { q: 'Girdling se tree kyun mar jata hai jabki xylem intact hai?', a: 'Bark (secondary phloem) kat jaata hai → **food translocation roots tak band** → roots starve.' } },
        { id: 'l4', t: 'Ch 6 ↔ Photosynthesis — leaf anatomy ka reason', emoji: '🍃', c: '16,185,129', with: 'Photosynthesis in Higher Plants',
          links: [
            '**Palisade parenchyma** (tightly packed, chloroplast-rich, upper) = **light capture**; **spongy** (air spaces) = **CO₂ diffusion**.',
            '**Stomata abaxial** = CO₂ entry + water loss kam (direct sunlight se bachaav).',
            '**C₄ plants (Kranz anatomy)** — **large bundle sheath cells** with chloroplasts around vascular bundles (NEET 2022 Q) — Ch 6 ke “bundle sheath” se jodo.',
            '**Mesophyll** (ground tissue) = photosynthesis site.',
            '**Chlorenchyma** = chloroplast wala parenchyma (collenchyma me bhi chloroplast).'],
          miss: 'Bundle sheath = C₄ ka “special” feature samajh lete hain. Dicot leaf me bundle sheath **normal anatomy** me hoti hai; C₄ me **bade chloroplast** wali hoti hai.',
          think: { q: 'Isobilateral leaf me photosynthetic tissue kaun?', a: '**Sare mesophyll cells** (palisade/spongy me alag nahi).' } },
        { id: 'l5', t: 'Ch 6 ↔ Cell wall & Biomolecules — wall hi tissue ka identity', emoji: '🔬', c: '168,85,247', with: 'Cell: The Unit of Life · Biomolecules',
          links: [
            '**Cellulose** (parenchyma), **cellulose + hemicellulose + pectin** (collenchyma corners), **lignin** (sclerenchyma, xylem), **suberin** (cork, Casparian strip), **cutin/wax** (cuticle).',
            '**Plasmodesmata** — phloem parenchyma pits; **sieve plates**.',
            '**Meristem** = **mitosis** (Cell Cycle chapter); **totipotency** — plant cells me dedifferentiation.',
            '**Sieve tube enucleate** — nucleus ki absence, companion cell control.',
            '**Vacuole, chloroplast** — guard cell / collenchyma cell ke organelles.'],
          miss: 'Cork me **suberin**, cuticle me **cutin** — dono ek hi nahi. Aur lignin **xylem/sclerenchyma** me, suberin **Casparian/cork** me.',
          think: { q: 'Collenchyma aur sclerenchyma ki wall me sabse bada chemical farak?', a: 'Collenchyma = **pectin + hemicellulose + cellulose (no lignin)**; sclerenchyma = **lignified**.' } },
        { id: 'l6', t: 'Ch 6 ↔ Plant Kingdom — gymnosperm vs angiosperm vascular tissue', emoji: '🌲', c: '120,53,15', with: 'Plant Kingdom',
          links: [
            '**Gymnosperm xylem** = tracheids (no vessels) → **soft wood**.',
            '**Gymnosperm phloem** = sieve cells + albuminous cells (no sieve tubes/companion cells).',
            '**Pteridophytes** = first vascular plants (xylem + phloem).',
            '**Secondary growth** gymnosperms me hota hai; **monocots** me nahi.'],
          miss: 'Gymnosperms ko “non-vascular” samajh lena galat — wo **vascular** hain, bas vessels/sieve tubes absent.',
          think: { q: 'Soft wood spermatophytes (gymnosperm) kyun kehlate?', a: '**Vessels nahi** (sirf tracheids).' } }
      ],
      missed: [
        { t: 'Tissue vs tissue system', body: 'Tissue = cell type ke hisaab (parenchyma, xylem); tissue system = location (epidermal/ground/vascular). Ek system me kai tissues.' },
        { t: 'Endarch vs exarch', body: 'Stem = endarch (protoxylem andar/pith); Root = exarch (protoxylem bahar). Dono **primary xylem** ke liye.' },
        { t: 'Intrafascicular vs interfascicular', body: 'Intra = bundle ke andar (primary); Inter = bundles ke beech medullary ray se (secondary).' },
        { t: 'Casparian vs starch sheath', body: 'Dono endodermis ke names; root = Casparian (suberin); stem = starch sheath (starch grains).' },
        { t: 'Radial vs conjoint vs open/closed', body: 'Do alag classification — arrangement (radial/conjoint) aur cambium (open/closed).' },
        { t: 'Phellem vs phelloderm', body: 'Phellem = cork (bahar, dead); phelloderm = secondary cortex (andar, parenchyma).' },
        { t: 'Bark ≠ cork', body: 'Bark = cambium ke bahar ke sab (periderm + secondary phloem + crushed primary phloem + cortex remnants).' },
        { t: 'Heartwood/sapwood vs spring/autumn wood', body: 'Pehla = **age/position** (centre vs outer); doosra = **season** (alternate rings).' }
      ]
    },

    pyq: (function () {
      var T = {
        M: 'Meristems & tissue basics', P: 'Simple & complex tissues', E: 'Epidermal system & stomata', V: 'Vascular bundles',
        R: 'Root anatomy', S: 'Stem anatomy', L: 'Leaf anatomy', G: 'Secondary growth & cambium', W: 'Wood, bark & lenticels'
      };
      var COL = { M: '34,197,94', P: '245,158,11', E: '56,189,248', V: '168,85,247', R: '16,185,129', S: '244,63,94', L: '34,197,94', G: '236,72,153', W: '120,53,15' };
      var AR = ['Both A and R are true and R is the correct explanation of A', 'Both A and R are true but R is NOT the correct explanation of A', 'A is true but R is false', 'A is false but R is true'];
      var R = [
        /* ---------- NEET 2026 (3 May — cancelled) ---------- */
        ['NEET 2026 (3 May, cancelled)', 'The main function of bulliform cells in grasses is:', ['to make the leaf impermeable to fungal spores.', 'to transport water.', 'to perform photosynthesis.', 'to minimize water loss during water stress.'], 3, 'Bulliform cells = **large, empty, colourless adaxial epidermal cells** (veins ke saath). Water stress me **flaccid → leaf andar ki taraf curl → water loss kam**. (NCERT 6.3.6, 🟢 green-marked)', 'L'],
        ['NEET 2026 (3 May, cancelled)', 'Match List-I with List-II. A. Conjunctive tissue · B. Casparian strips · C. Subsidiary cells · D. Starch sheath — I. Specialised cells in the vicinity of guard cells · II. Endodermal cells rich in starch · III. Tissue between xylem and phloem · IV. Endodermal cells with suberin deposition', ['A-IV, B-III, C-I, D-II', 'A-III, B-IV, C-II, D-I', 'A-III, B-IV, C-I, D-II', 'A-IV, B-III, C-II, D-I'], 2, '**Conjunctive tissue = xylem-phloem ke beech parenchyma (III)**; **Casparian strips = endodermis me suberin (IV)**; **subsidiary cells = guard cells ke paas specialised epidermal cells (I)**; **starch sheath = starch-rich endodermis (II)**.', 'R'],
        /* ---------- NEET 2025 ---------- */
        ['NEET 2025', 'Find the statement that is NOT correct with regard to the structure of monocot stem.', ['Vascular bundles are conjoint and closed.', 'Phloem parenchyma is absent.', 'Hypodermis is parenchymatous.', 'Vascular bundles are scattered.'], 2, 'Monocot stem ki hypodermis **sclerenchymatous** hoti hai (dicot me collenchymatous) — “parenchymatous” galat. Baaki teeno NCERT-correct.', 'S'],
        /* ---------- NEET 2024 ---------- */
        ['NEET 2024 (Re-exam)', 'Which of the following simple tissues are commonly found in the fruit walls of nuts and pulp of pear?', ['Sclereids', 'Fibres', 'Parenchyma', 'Collenchyma'], 0, '**Sclereids** — nuts ke fruit walls, guava/pear/sapota pulp, legume seed coat, tea leaves. (NCERT 6.1.2.1, 🟢)', 'P'],
        ['NEET 2024', 'In the given stomatal apparatus figure, which component has thin outer walls and highly thickened inner walls? (figure-based; text version)', ['Subsidiary cells', 'Guard cells', 'Epidermal cells', 'Stomatal aperture'], 1, '**Guard cells** — outer wall (pore se door) patli, inner wall (pore ki taraf) bahut thick.', 'E'],
        /* ---------- NEET 2023 ---------- */
        ['NEET 2023', 'Assertion (A): Late wood has fewer xylary elements with narrow vessels. Reason (R): Cambium is less active in winters.', AR, 0, 'Winter me cambium kam active → **kam, narrow vessels = late/autumn wood**. R sahi explanation.', 'W'],
        ['NEET 2023 (Manipur)', 'The transverse section of a plant part showed polyarch, radial and exarch xylem, with endodermis and pericycle. The plant part is identified as:', ['Monocot root', 'Dicot root', 'Dicot stem', 'Monocot stem'], 0, 'Polyarch + radial + exarch + endodermis/pericycle = **root**; polyarch (>6) = **monocot**.', 'R'],
        ['NEET 2023 (Manipur)', 'Consider the following tissues in the stelar region of a stem showing secondary growth: (A) Primary xylem (B) Secondary xylem (C) Primary phloem (D) Secondary phloem. Arrange these in the correct sequence of their position from pith towards cortex.', ['(A), (B), (D), (C)', '(B), (A), (C), (D)', '(A), (B), (C), (D)', '(B), (A), (D), (C)'], 0, 'Pith → **primary xylem → secondary xylem → (cambium) → secondary phloem → primary phloem (crushed)** → cortex.', 'G'],
        ['NEET 2023 (PW booklet tag)', 'In monocot root, the vascular bundles are:', ['Radial and polyarch', 'Conjoint and polyarch', 'Conjoint and closed', 'Radial and diarch'], 0, 'Roots me bundles **radial**; monocot me **polyarch** (>6).', 'R'],
        /* ---------- NEET 2022 ---------- */
        ['NEET 2022 (Phase 2)', 'Interfascicular cambium is present between: (options partly paraphrased)', ['Xylem and phloem of the same bundle', 'Epidermis and cortex', 'Pith and primary xylem', 'Two vascular bundles'], 3, 'Interfascicular cambium = **do bundles ke beech**, medullary-ray cells se. Xylem-phloem ke beech = **intrafascicular**.', 'G'],
        /* ---------- NEET 2021 ---------- */
        ['NEET 2021', 'Match List I with List II. (a) Cells with active cell division capacity (b) Tissue having all cells similar in structure and function (c) Tissue having different types of cells (d) Dead cells with highly thickened walls and narrow lumen — (i) Vascular tissue (ii) Meristematic tissue (iii) Sclereids (iv) Simple tissue (options order from memory)', ['(a)-(iv), (b)-(iii), (c)-(ii), (d)-(i)', '(a)-(ii), (b)-(iv), (c)-(i), (d)-(iii)', '(a)-(iii), (b)-(ii), (c)-(iv), (d)-(i)', '(a)-(i), (b)-(iii), (c)-(iv), (d)-(ii)'], 1, '(a) meristematic; (b) simple tissue; (c) complex = vascular tissue; (d) sclereids.', 'P'],
        /* ---------- NEET 2020 ---------- */
        ['NEET 2020 (Phase 2)', 'Large, empty, colourless cells of the adaxial epidermis along the veins of grasses are: (options partly paraphrased)', ['Guard cells', 'Subsidiary cells', 'Bulliform cells', 'Trichomes'], 2, '**Bulliform (motor) cells** — NCERT 6.3.6.', 'L'],
        ['NEET 2020 (Phase 1)', 'Identify the incorrect statement. (heartwood/sapwood)', ['Heartwood does not conduct water but gives mechanical support.', 'Sapwood is involved in the conduction of water and minerals from root to leaf.', 'Sapwood is the innermost secondary xylem and is lighter in colour.', 'Due to deposition of tannins, resins, oils etc., heartwood is dark in colour.'], 2, 'Innermost secondary xylem = **heartwood**; **sapwood peripheral** hota hai.', 'W'],
        /* ---------- 2019 – 2016 ---------- */
        ['NEET 2019', 'Grass leaves curl inward during very dry weather. Select the most appropriate reason.', ['Tylosis in vessels', 'Closure of stomata', 'Flaccidity of bulliform cells', 'Shrinkage of air spaces in spongy mesophyll'], 2, 'Water stress → **bulliform cells flaccid → leaf curl**.', 'L'],
        ['NEET 2019 (Odisha)', 'In the dicot root, the vascular cambium originates from: (options partly paraphrased)', ['Tissue located below the phloem bundles and a portion of pericycle tissue above protoxylem', 'Cortical region', 'Parenchyma between endodermis and pericycle', 'Intrastelar parenchyma'], 0, 'NCERT 6.4.3: **phloem ke neeche tissue + pericycle (protoxylem ke upar)** → wavy ring.', 'G'],
        ['NEET 2018', 'Stomata in grass leaf are:', ['Dumb-bell shaped', 'Kidney shaped', 'Rectangular', 'Barrel shaped'], 0, 'Grasses me guard cells **dumb-bell shaped**.', 'E'],
        ['NEET 2017', 'The vascular cambium normally gives rise to:', ['Primary phloem', 'Secondary xylem', 'Periderm', 'Phelloderm'], 1, 'Vascular cambium → **secondary xylem (andar) + secondary phloem (bahar)**; periderm/phelloderm = cork cambium.', 'G'],
        ['NEET 2016 (Phase 1)', 'Specialised epidermal cells surrounding the guard cells are called:', ['Subsidiary cells', 'Bulliform cells', 'Lenticels', 'Complementary cells'], 0, 'NCERT 6.2.1.', 'E'],
        ['NEET 2016 (Phase 2)', 'Cortex is the region found between:', ['Epidermis and stele', 'Pericycle and endodermis', 'Endodermis and pith', 'Endodermis and vascular bundle'], 0, 'Cortex = **epidermis aur pericycle/stele** ke beech.', 'R'],
        /* ---------- AIPMT / NEET 2015 – 2006 ---------- */
        ['AIPMT 2015', 'In a woody dicot stem the components 1 Secondary cortex, 2 Wood, 3 Secondary phloem, 4 Phellem are arranged (outer → inner) as: (options order from memory)', ['3, 4, 2, 1', '2, 3, 1, 4', '4, 1, 3, 2', '4, 3, 1, 2'], 2, 'Outer → inner: **phellem → (phellogen) → secondary cortex → secondary phloem → (cambium) → wood**.', 'G'],
        ['AIPMT 2015 (cancelled paper)', 'A major characteristic of the monocot root is the presence of:', ['Open vascular bundles', 'Scattered vascular bundles', 'Vasculature without cambium', 'Cambium sandwiched between phloem and xylem'], 2, 'Monocot root me **cambium absent** → secondary growth nahi.', 'R'],
        ['AIPMT 2014', 'You are given a fairly old piece of dicot stem and a dicot root. Which anatomical structure will you use to distinguish between the two?', ['Secondary xylem', 'Secondary phloem', 'Protoxylem', 'Cortical cells'], 2, '**Protoxylem**: stem = endarch, root = exarch. Secondary tissues dono me hote hain.', 'S'],
        ['NEET 2013', 'Lenticels are involved in:', ['Transpiration', 'Gaseous exchange', 'Food transport', 'Photosynthesis'], 1, 'Lens-shaped openings → **gas exchange**.', 'W'],
        ['NEET 2013 (Karnataka)', 'Meristematic tissue responsible for increase in girth of tree trunk is: (options partly paraphrased)', ['Phellogen', 'Intercalary meristem', 'Apical meristem', 'Lateral meristem'], 3, 'Girth = **lateral meristems** (vascular cambium + cork cambium).', 'M'],
        ['AIPMT 2012', 'As compared to a dicot root, a monocot root has:', ['Relatively thicker periderm', 'Much more abundant secondary xylem', 'Many xylem bundles', 'Inconspicuous annual rings'], 2, 'Monocot root: **polyarch (>6)**; secondary growth nahi.', 'R'],
        ['AIPMT 2011', 'Some vascular bundles are described as open because these:', ['Are not surrounded by pericycle', 'Are surrounded by pericycle but no endodermis', 'Are capable of producing secondary xylem and phloem', 'Possess conjunctive tissue between xylem and phloem'], 2, 'Cambium → **secondary xylem + phloem** ban sakte hain.', 'V'],
        ['AIPMT 2011', 'The cork cambium, cork and secondary cortex are collectively called:', ['Phelloderm', 'Phellogen', 'Periderm', 'Phellem'], 2, '**Periderm** = phellogen + phellem + phelloderm.', 'W'],
        ['AIPMT 2010', 'Heartwood differs from sapwood in:', ['Presence of rays and fibres', 'Absence of vessels and parenchyma', 'Having dead and non-conducting elements', 'Being susceptible to pests and pathogens'], 2, 'Heartwood = **dead, lignified, non-conducting**, tannin/resin se resistant.', 'W'],
        ['AIPMT 2010', 'Transport of food material in higher plants takes place through:', ['Companion cells', 'Transfusion tissue', 'Tracheids', 'Sieve elements'], 3, 'Phloem ke **sieve elements**.', 'P'],
        ['AIPMT 2009', 'In barley stem vascular bundles are:', ['Closed, scattered and conjoint', 'Open and in a ring', 'Closed and radial', 'Open, scattered and conjoint'], 0, 'Barley = monocot stem.', 'S'],
        ['AIPMT 2008', 'Vascular tissues in flowering plants develop from:', ['Phellogen', 'Plumule', 'Radicle', 'Procambium'], 3, 'Apical meristem region **procambium** → vascular tissue (primary).', 'M'],
        ['AIPMT 2007', 'Passage cells are thin-walled cells found in:', ['Phloem elements that serve as entry points for substances for transport to other plant parts', 'Testa of seeds to enable emergence of growing embryonic axis during seed germination', 'Central region of style through which the pollen tube grows towards the ovary', 'Endodermis of roots facilitating rapid transport of water from cortex to pericycle'], 3, 'Root endodermis me **passage cells** (Casparian strip ke beech).', 'R'],
        ['AIPMT 2006', 'A common structural feature of vessel elements and sieve tube elements is:', ['Enucleate condition', 'Thick secondary walls', 'Pores on lateral walls', 'Presence of P-protein'], 0, 'Mature vessel elements aur sieve tube elements dono **enucleate**.', 'P'],
        /* ---------- PW Brush-up booklet pattern (tagged by booklet as NEET 2024) ---------- */
        ['NEET 2024 (PW booklet tag)', 'Statement I: In a dicotyledonous leaf, the adaxial epidermis generally bears more stomata than the abaxial epidermis. Statement II: In a dicotyledonous leaf, the adaxially placed palisade parenchyma is made up of elongated cells, arranged vertically and parallel to each other.', ['Both Statement I & II are true', 'Both Statement I & II are false', 'Statement I is true, but Statement II is false', 'Statement I is false, but Statement II is true'], 3, '**Abaxial par zyada stomata** → I galat. Palisade elongated, vertical, parallel → II sahi.', 'L']
      ];
      var list = R.map(function (r, i) { return { id: 'p' + (i + 1), y: r[0], q: r[1], o: r[2], a: r[3], why: r[4], tag: T[r[5]], c: COL[r[5]] }; });
      var cnt = {};
      list.forEach(function (x) { cnt[x.tag] = (cnt[x.tag] || 0) + 1; });
      var analysis = Object.keys(T).map(function (k) { return { tag: T[k], n: cnt[T[k]] || 0, c: COL[k], note: '' }; }).sort(function (a, b) { return b.n - a.n; });
      var NOTES = {
        'Meristems & tissue basics': 'Apical/intercalary = primary; lateral = secondary; procambium → vascular tissue; girth = lateral meristem.',
        'Simple & complex tissues': 'Sclereids (nuts/pear), match-the-list (meristematic/simple/complex), sieve elements, enucleate.',
        'Epidermal system & stomata': 'Dumb-bell guard cells, subsidiary cells, thick inner wall, stomatal apparatus.',
        'Vascular bundles': 'Open = secondary tissue ability; radial/conjoint; closed monocot.',
        'Root anatomy': 'Polyarch monocot root, Casparian/suberin, conjunctive tissue, cortex location, passage cells.',
        'Stem anatomy': 'Monocot stem “NOT correct” type, protoxylem (endarch), closed-scattered-conjoint.',
        'Leaf anatomy': 'Bulliform cells (3 baar: 2019, 2020, 2026), stomata distribution, palisade.',
        'Secondary growth & cambium': 'Interfascicular cambium, order pith → cortex, root cambium origin, vascular cambium products.',
        'Wood, bark & lenticels': 'Heartwood/sapwood, late wood A–R, lenticels, periderm.'
      };
      analysis.forEach(function (a) { a.note = NOTES[a.tag] || ''; });
      return {
        listLabel: 'verified PYQ set (' + list.length + ' Qs)',
        source: 'Sources: (1) ExamSIDE “Anatomy of Flowering Plants” chapter list (**NEET 2026: 2 Qs, NEET 2025: 1 Q, NEET 2024 (Re): 1 Q verified**), (2) PW Botany chapter-wise blueprint screenshot (19 Qs across 2020–2026: 2020·2, 2021·4, 2022·4, 2023·3, 2024·3, 2025·1, 2026·2; Re-NEET 2026: 0), (3) PW Brush-Up booklet PYQ section, (4) NEET 2016–2023 purane sawal ExamSIDE/NEETprep/Selfstudys listings se cross-check. **NEET 2026 (3 May) ka paper cancel hua tha; Re-NEET 21 June 2026 me is chapter se 0 Q** — isliye tag “NEET 2026 (3 May, cancelled)”.',
        marked: [],
        list: list,
        analysis: analysis,
        patterns: [
          '**Har saal 1–4 sawal** (2025: 1, 2026: 2) — par har sawal NCERT line ka **word-change** hota hai.',
          '**“Which is NOT correct” statement type** (NEET 2025 monocot stem, NEET 2020 heartwood): ek keyword badal diya jata hai (parenchymatous ↔ sclerenchymatous, innermost ↔ peripheral).',
          '**Match-the-list on endodermis/epidermis terms** (NEET 2026: conjunctive tissue, Casparian, subsidiary, starch sheath) — terms ki location + function pakki karo.',
          '**Bulliform cells** 2019, 2020, 2026 — teen baar. **Subsidiary cells** 2016, 2026. **Sclereids** 2021, 2024.',
          '**Secondary growth** (blueprint ke hisaab se sabse zyada 7 Q): interfascicular cambium, order pith → cortex, root cambium origin, heartwood, annual ring A–R.',
          '**Figure-based** (guard cells, T.S. identify) — Fig 6.4–6.8 ko labelled draw karo.'
        ],
        note: 'Kuch purane sawal (2016–2023) ke options memory/secondary sources se likhe hain (jahan “paraphrased/from memory” likha hai) — NTA ke official paper se ek baar match kar lena. Answers NCERT-consistent hain. NEET 2024 ka figure-based sawal text version me diya hai.'
      };
    })(),

    lines: {
      intro: 'NCERT ki wo **exact lines** jo PYQ me aayi ya important hain. 🟢 green = tumhari PDF me green-highlight (PYQ-wali line), 🟡 yellow = important highlight, ⚪ = important par highlight nahi, 🔴 = secondary growth (PDF ke bahar, NCERT se). Line yaad ho jaye to ✅ dabao; search se koi bhi keyword ki line turant mil jayegi.',
      groups: [
 {
  "t": "Anatomy — intro & tissue (p.84)",
  "c": "34,197,94",
  "items": [
   {
    "k": "L1",
    "nc": "Similarly, if we were to study the internal structure, one also finds several similarities as well as differences.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L3",
    "nc": "Study of internal structure of plants is called anatomy.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L4",
    "nc": "Plants have cells as the basic unit, cells are organised into tissues and in turn the tissues are organised into organs.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L5",
    "nc": "Different organs in a plant show differences in their internal structure.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L6",
    "nc": "Within angiosperms, the monocots and dicots are also seen to be anatomically different.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L8",
    "nc": "A tissue is a group of cells having a common origin and usually performing a common function.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L10",
    "nc": "Tissues are classified into two main groups, namely, meristematic and permanent tissues based on whether the cells being formed are capable of dividing or not.",
    "tag": "y",
    "yr": [],
    "why": ""
   }
  ]
 },
 {
  "t": "Meristems (6.1.1)",
  "c": "34,197,94",
  "items": [
   {
    "k": "L11",
    "nc": "Growth in plants is largely restricted to specialised regions of active cell division called meristems (Gk.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L14",
    "nc": "The meristems which occur at the tips of roots and shoots and produce primary tissues are called apical meristems (Figure 6.1).",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L15",
    "nc": "Root apical meristem occupies the tip of a root while the shoot apical meristem occupies the distant most region of the stem axis.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L16",
    "nc": "During the formation of leaves and elongation of stem, some cells ‘left behind’ from shoot apical meristem, constitute the axillary bud.",
    "tag": "g",
    "yr": [],
    "why": "Axillary bud = left-behind cells; branch ya flower banti hai."
   },
   {
    "k": "L17",
    "nc": "Such buds are present in the axils of leaves and are capable of forming a branch or a flower.",
    "tag": "g",
    "yr": [],
    "why": ""
   },
   {
    "k": "L18",
    "nc": "The meristem which occurs between mature tissues is known as intercalary meristem.",
    "tag": "g",
    "yr": [],
    "why": "Intercalary → grasses → regeneration after grazing."
   },
   {
    "k": "L19",
    "nc": "They occur in grasses and regenerate parts removed by the grazing herbivores.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L20",
    "nc": "Both apical meristems and intercalary meristems are primary meristems because they appear early in life of a plant and contribute to the formation of the primary plant body.",
    "tag": "g",
    "yr": [
     "PYQ — A–R type"
    ],
    "why": "Assertion–Reason ki jaan: apical + intercalary = primary."
   },
   {
    "k": "L21",
    "nc": "The meristem that occurs in the mature regions of roots and shoots of many plants, particularly those that produce woody axis and appear later than primary meristem is called the secondary or lateral meristem.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L22",
    "nc": "They are cylindrical meristems.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L23",
    "nc": "Fascicular vascular cambium, interfascicular cambium and cork-cambium are examples of lateral meristems.",
    "tag": "g",
    "yr": [
     "PYQ — list type"
    ],
    "why": "Lateral meristem list (NEET 2023): fascicular + interfascicular + cork cambium. Axillary bud/intercalary list me nahi."
   },
   {
    "k": "L24",
    "nc": "These are responsible for producing the secondary tissues.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L25",
    "nc": "Following divisions of cells in both primary and as well as secondary meristems, the newly formed cells become structurally and functionally specialised and lose the ability to divide.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L26",
    "nc": "Such cells are termed permanent or mature cells and constitute the permanent tissues.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L27",
    "nc": "During the formation of the primary plant body, specific regions of the apical meristem produce dermal tissues, ground tissues and vascular tissues.",
    "tag": "y",
    "yr": [],
    "why": ""
   }
  ]
 },
 {
  "t": "Permanent & simple tissues (6.1.2)",
  "c": "245,158,11",
  "items": [
   {
    "k": "L28",
    "nc": "The cells of the permanent tissues do not generally divide further.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L29",
    "nc": "Permanent tissues having all cells similar in structure and function are called simple tissues.",
    "tag": "y",
    "yr": [
     "NEET 2021 (match)"
    ],
    "why": ""
   },
   {
    "k": "L30",
    "nc": "Permanent tissues having many different types of cells are called complex tissues.",
    "tag": "y",
    "yr": [
     "NEET 2021 (match)"
    ],
    "why": ""
   },
   {
    "k": "L31",
    "nc": "A simple tissue is made of only one type of cells.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L33",
    "nc": "Parenchyma forms the major component within organs.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L35",
    "nc": "They may be spherical, oval, round, polygonal or elongated in shape.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L36",
    "nc": "Their walls are thin and made up of cellulose.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L37",
    "nc": "They may either be closely packed or have small intercellular spaces.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L38",
    "nc": "The parenchyma performs various functions like photosynthesis, storage, secretion.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L39",
    "nc": "The collenchyma occurs in layers below the epidermis in most of the dicotyledonous plants.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L40",
    "nc": "It is found either as a homogeneous layer or in patches.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L41",
    "nc": "It consists of cells which are much thickened at the corners due to a deposition of cellulose, hemicellulose and pectin.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L42",
    "nc": "Collenchymatous cells may be oval, spherical or polygonal and often contain chloroplasts.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L43",
    "nc": "These cells assimilate food when they contain chloroplasts.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L44",
    "nc": "Intercellular spaces are absent.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L45",
    "nc": "They provide mechanical support to the growing parts of the plant such as young stem and petiole of a leaf.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L46",
    "nc": "Sclerenchyma consists of long, narrow cells with thick and lignified cell walls having a few or numerous pits.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L47",
    "nc": "They are usually dead and without protoplasts.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L48",
    "nc": "On the basis of variation in form, structure, origin and development, sclerenchyma may be either fibres or sclereids.",
    "tag": "g",
    "yr": [],
    "why": "Sclerenchyma ke 2 types: fibres, sclereids."
   },
   {
    "k": "L49",
    "nc": "The fibres are thick-walled, elongated and pointed cells, generally occuring in groups, in various parts of the plant.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L50",
    "nc": "The sclereids are spherical, oval or cylindrical, highly thickened dead cells with very narrow cavities (lumen).",
    "tag": "y",
    "yr": [
     "NEET 2021 (match)"
    ],
    "why": ""
   },
   {
    "k": "L51",
    "nc": "These are commonly found in the fruit walls of nuts; pulp of fruits like guava, pear and sapota; seed coats of legumes and leaves of tea.",
    "tag": "g",
    "yr": [
     "NEET 2024 (Re)"
    ],
    "why": "Sclereids ke 6 places yaad rakho: nuts, guava, pear, sapota, legume seed coat, tea leaf."
   },
   {
    "k": "L52",
    "nc": "Sclerenchyma provides mechanical support to organs.",
    "tag": "y",
    "yr": [],
    "why": ""
   }
  ]
 },
 {
  "t": "Complex tissues — Xylem (6.1.2.2)",
  "c": "56,189,248",
  "items": [
   {
    "k": "L54",
    "nc": "Xylem and phloem constitute the complex tissues in plants (Figure 6.3).",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L55",
    "nc": "Xylem functions as a conducting tissue for water and minerals from roots to the stem and leaves.",
    "tag": "g",
    "yr": [],
    "why": "Xylem function + support dono."
   },
   {
    "k": "L56",
    "nc": "It also provides mechanical strength to the plant parts.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L57",
    "nc": "It is composed of four different kinds of elements, namely, tracheids, vessels, xylem fibres and xylem parenchyma.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L58",
    "nc": "Gymnosperms lack vessels in their xylem.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L59",
    "nc": "Tracheids are elongated or tube like cells with thick and lignified walls and tapering ends.",
    "tag": "g",
    "yr": [],
    "why": "Tracheid: tapering ends, dead, lignified."
   },
   {
    "k": "L60",
    "nc": "These are dead and are without protoplasm.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L61",
    "nc": "The inner layers of the cell walls have thickenings which vary in form.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L62",
    "nc": "In flowering plants, tracheids and vessels are the main water transporting elements.",
    "tag": "y",
    "yr": [
     "Angiosperm xylem"
    ],
    "why": ""
   },
   {
    "k": "L63",
    "nc": "Vessel is a long cylindrical tube-like structure made up of many cells called vessel members, each with lignified walls and a large central cavity.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L64",
    "nc": "The vessel cells are also devoid of protoplasm.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L65",
    "nc": "Vessel members are interconnected through perforations in their common walls.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L66",
    "nc": "The presence of vessels is a characteristic feature of angiosperms.",
    "tag": "n",
    "yr": [
     "Angiosperm feature"
    ],
    "why": "Vessels = angiosperm feature; gymnosperm me nahi."
   },
   {
    "k": "L67",
    "nc": "Xylem fibres have highly thickened walls and obliterated central lumens.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L68",
    "nc": "These may either be septate or aseptate.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L69",
    "nc": "Xylem parenchyma cells are living and thin-walled, and their cell walls are made up of cellulose.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L70",
    "nc": "They store food materials in the form of starch or fat, and other substances like tannins.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L71",
    "nc": "The radial conduction of water takes place by the ray parenchymatous cells.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L72",
    "nc": "Primary xylem is of two types – protoxylem and metaxylem.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L73",
    "nc": "The first formed primary xylem elements are called protoxylem and the later formed primary xylem is called metaxylem.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L74",
    "nc": "In stems, the protoxylem lies towards the centre (pith) and the metaxylem lies towards the periphery of the organ.",
    "tag": "y",
    "yr": [
     "AIPMT 2014",
     "NEET 2023 Manipur"
    ],
    "why": "Endarch = stem (protoxylem pith ki taraf)."
   },
   {
    "k": "L75",
    "nc": "This type of primary xylem is called endarch.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L76",
    "nc": "In roots, the protoxylem lies towards periphery and metaxylem lies towards the centre.",
    "tag": "y",
    "yr": [
     "AIPMT 2014",
     "NEET 2023 Manipur"
    ],
    "why": "Exarch = root (protoxylem periphery)."
   },
   {
    "k": "L77",
    "nc": "Such arrangement of primary xylem is called exarch.",
    "tag": "n",
    "yr": [],
    "why": ""
   }
  ]
 },
 {
  "t": "Phloem (6.1.2.2)",
  "c": "236,72,153",
  "items": [
   {
    "k": "L78",
    "nc": "Phloem transports food materials, usually from leaves to other parts of the plant.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L79",
    "nc": "Phloem in angiosperms is composed of sieve tube elements, companion cells, phloem parenchyma and phloem fibres.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L80",
    "nc": "Gymnosperms have albuminous cells and sieve cells.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L81",
    "nc": "They lack sieve tubes and companion cells.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L82",
    "nc": "Sieve tube elements are also long, tube-like structures, arranged longitudinally and are associated with the companion cells.",
    "tag": "g",
    "yr": [],
    "why": "Sieve tube + companion cell pair."
   },
   {
    "k": "L83",
    "nc": "Their end walls are perforated in a sieve-like manner to form the sieve plates.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L84",
    "nc": "A mature sieve element possesses a peripheral cytoplasm and a large vacuole but lacks a nucleus.",
    "tag": "n",
    "yr": [
     "AIPMT 2006"
    ],
    "why": "Enucleate sieve element."
   },
   {
    "k": "L85",
    "nc": "The functions of sieve tubes are controlled by the nucleus of companion cells.",
    "tag": "n",
    "yr": [
     "Companion cell control"
    ],
    "why": ""
   },
   {
    "k": "L86",
    "nc": "The companion cells are specialised parenchymatous cells, which are closely associated with sieve tube elements.",
    "tag": "g",
    "yr": [],
    "why": "Companion cell parenchymatous hai."
   },
   {
    "k": "L87",
    "nc": "The sieve tube elements and companion cells are connected by pit fields present between their common longitudinal walls.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L88",
    "nc": "The companion cells help in maintaining the pressure gradient in the sieve tubes.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L89",
    "nc": "Phloem parenchyma is made up of elongated, tapering cylindrical cells which have dense cytoplasm and nucleus.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L90",
    "nc": "The cell wall is composed of cellulose and has pits through which plasmodesmatal connections exist between the cells.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L91",
    "nc": "The phloem parenchyma stores food material and other substances like resins, latex and mucilage.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L92",
    "nc": "Phloem parenchyma is absent in most of the monocotyledons.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L93",
    "nc": "Phloem fibres (bast fibres) are made up of sclerenchymatous cells.",
    "tag": "g",
    "yr": [],
    "why": "Phloem fibres = bast fibres = sclerenchyma."
   },
   {
    "k": "L94",
    "nc": "These are generally absent in the primary phloem but are found in the secondary phloem.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L95",
    "nc": "These are much elongated, unbranched and have pointed, needle like apices.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L96",
    "nc": "The cell wall of phloem fibres is quite thick.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L97",
    "nc": "At maturity, these fibres lose their protoplasm and become dead.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L98",
    "nc": "Phloem fibres of jute, flax and hemp are used commercially.",
    "tag": "g",
    "yr": [
     "Jute-flax-hemp"
    ],
    "why": "Commercial use: jute, flax, hemp."
   },
   {
    "k": "L99",
    "nc": "The first formed primary phloem consists of narrow sieve tubes and is referred to as protophloem and the later formed phloem has bigger sieve tubes and is referred to as metaphloem.",
    "tag": "y",
    "yr": [],
    "why": ""
   }
  ]
 },
 {
  "t": "Tissue system — Epidermal (6.2.1)",
  "c": "34,197,94",
  "items": [
   {
    "k": "L103",
    "nc": "On the basis of their structure and location, there are three types of tissue systems.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L104",
    "nc": "These are the epidermal tissue system, the ground or fundamental tissue system and the vascular or conducting tissue system.",
    "tag": "y",
    "yr": [
     "Direct MCQ"
    ],
    "why": "3 tissue systems — direct NEET MCQ."
   },
   {
    "k": "L105",
    "nc": "The epidermal tissue system forms the outer-most covering of the whole plant body and comprises epidermal cells, stomata and the epidermal appendages – the trichomes and hairs.",
    "tag": "y",
    "yr": [],
    "why": "Epidermal system = epidermal cells + stomata + appendages (trichomes, hairs)."
   },
   {
    "k": "L107",
    "nc": "The epidermis is the outermost layer of the primary plant body. It is made up of elongated, compactly arranged cells, which form a continuous layer.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "LH",
    "nc": "The cells of epidermis bear a number of hairs.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L108",
    "nc": "The root hairs are unicellular elongations of the epidermal cells and help absorb water and minerals from the soil.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L109",
    "nc": "On the stem the epidermal hairs are called trichomes.",
    "tag": "n",
    "yr": [],
    "why": "Trichomes ≠ root hairs: stem par, multicellular."
   },
   {
    "k": "L110",
    "nc": "The trichomes in the shoot system are usually multicellular.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L111",
    "nc": "They may be branched or unbranched and soft or stiff.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L112",
    "nc": "They may even be secretory.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L113",
    "nc": "The trichomes help in preventing water loss due to transpiration.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L119",
    "nc": "Epidermis is usually single-layered.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L120",
    "nc": "Epidermal cells are parenchymatous with a small amount of cytoplasm lining the cell wall and a large vacuole.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L121",
    "nc": "The outside of the epidermis is often covered with a waxy thick layer called the cuticle which prevents the loss of water.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L122",
    "nc": "Cuticle is absent in roots.",
    "tag": "y",
    "yr": [
     "Root cuticle trap"
    ],
    "why": "Cuticle roots me nahi."
   },
   {
    "k": "L123",
    "nc": "Stomata are structures present in the epidermis of leaves.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L124",
    "nc": "Stomata regulate the process of transpiration and gaseous exchange.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L125",
    "nc": "Each stoma is composed of two bean-shaped cells known as guard cells which enclose stomatal pore.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L126",
    "nc": "In grasses, the guard cells are dumb-bell shaped.",
    "tag": "g",
    "yr": [
     "NEET 2018"
    ],
    "why": "Grass = dumb-bell guard cells."
   },
   {
    "k": "L127",
    "nc": "The outer walls of guard cells (away from the stomatal pore) are thin and the inner walls (towards the stomatal pore) are highly thickened.",
    "tag": "n",
    "yr": [],
    "why": "Thin outer / thick inner wall — figure-based Q."
   },
   {
    "k": "L128",
    "nc": "The guard cells possess chloroplasts and regulate the opening and closing of stomata.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L129",
    "nc": "Sometimes, a few epidermal cells, in the vicinity of the guard cells become specialised in their shape and size and are known as subsidiary cells.",
    "tag": "g",
    "yr": [
     "NEET 2016",
     "NEET 2026"
    ],
    "why": "Subsidiary cells ki definition (2 baar aaya)."
   },
   {
    "k": "L130",
    "nc": "The stomatal aperture, guard cells and the surrounding subsidiary cells are together called stomatal apparatus (Figure 6.4).",
    "tag": "n",
    "yr": [],
    "why": "Stomatal apparatus = 3 cheezein."
   }
  ]
 },
 {
  "t": "Ground tissue system (6.2.2)",
  "c": "245,158,11",
  "items": [
   {
    "k": "L114",
    "nc": "All tissues except epidermis and vascular bundles constitute the ground tissue.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L115",
    "nc": "It consists of simple tissues such as parenchyma, collenchyma and sclerenchyma.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L116",
    "nc": "Parenchymatous cells are usually present in cortex, pericycle, pith and medullary rays, in the primary stems and roots.",
    "tag": "g",
    "yr": [],
    "why": "Ground tissue ke parenchyma ke 4 locations."
   },
   {
    "k": "L117",
    "nc": "In leaves, the ground tissue consists of thin-walled chloroplast containing cells and is called mesophyll.",
    "tag": "n",
    "yr": [],
    "why": ""
   }
  ]
 },
 {
  "t": "Vascular tissue system (6.2.3)",
  "c": "56,189,248",
  "items": [
   {
    "k": "L132",
    "nc": "In dicotyledonous stems, cambium is present between phloem and xylem.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L133",
    "nc": "Such vascular bundles because of the presence of cambium possess the ability to form secondary xylem and phloem tissues, and hence are called open vascular bundles.",
    "tag": "g",
    "yr": [
     "AIPMT 2011"
    ],
    "why": "Open = cambium = secondary tissue ability."
   },
   {
    "k": "L134",
    "nc": "In the monocotyledons, the vascular bundles have no cambium present in them.",
    "tag": "g",
    "yr": [],
    "why": ""
   },
   {
    "k": "L135",
    "nc": "Hence, since they do not form secondary tissues they are referred to as closed.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L136",
    "nc": "When xylem and phloem within a vascular bundle are arranged in an alternate manner along the different radii, the arrangement is called radial such as in roots.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L137",
    "nc": "In conjoint type of vascular bundles, the xylem and phloem are jointly situated along the same radius of vascular bundles.",
    "tag": "g",
    "yr": [],
    "why": "Conjoint = same radius."
   },
   {
    "k": "L138",
    "nc": "Such vascular bundles are common in stems and leaves.",
    "tag": "g",
    "yr": [],
    "why": "Conjoint — stems + leaves."
   },
   {
    "k": "L139",
    "nc": "The conjoint vascular bundles usually have the phloem located only on the outer side of xylem.",
    "tag": "n",
    "yr": [],
    "why": "Phloem outer side par."
   }
  ]
 },
 {
  "t": "Dicot root (6.3.1)",
  "c": "16,185,129",
  "items": [
   {
    "k": "L143",
    "nc": "Many of the cells of epiblema protrude in the form of unicellular root hairs.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L144",
    "nc": "The cortex consists of several layers of thin-walled parenchyma cells with intercellular spaces.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L145",
    "nc": "The innermost layer of the cortex is called endodermis.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L146",
    "nc": "It comprises a single layer of barrel-shaped cells without any intercellular spaces.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L147",
    "nc": "The tangential as well as radial walls of the endodermal cells have a deposition of water-impermeable, waxy material suberin in the form of casparian strips.",
    "tag": "g",
    "yr": [
     "NEET 2026"
    ],
    "why": "Casparian strip = suberin, tangential + radial walls."
   },
   {
    "k": "L148",
    "nc": "Next to endodermis lies a few layers of thick-walled parenchyomatous cells referred to as pericycle.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L149",
    "nc": "Initiation of lateral roots and vascular cambium during the secondary growth takes place in these cells.",
    "tag": "g",
    "yr": [
     "NEET 2019 Odisha link"
    ],
    "why": "Pericycle: lateral roots + vascular cambium."
   },
   {
    "k": "L150",
    "nc": "The pith is small or inconspicuous.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L151",
    "nc": "The parenchymatous cells which lie between the xylem and the phloem are called conjuctive tissue.",
    "tag": "g",
    "yr": [
     "NEET 2026"
    ],
    "why": "Conjunctive tissue = xylem-phloem ke beech parenchyma."
   },
   {
    "k": "L152",
    "nc": "There are usually two to four xylem and phloem patches.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L153",
    "nc": "Later, a cambium ring develops between the xylem and phloem.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L154",
    "nc": "All tissues on the innerside of the endodermis such as pericycle, vascular bundles and pith constitute the stele.",
    "tag": "n",
    "yr": [],
    "why": "Stele = andar ka sab."
   }
  ]
 },
 {
  "t": "Monocot root (6.3.2)",
  "c": "16,185,129",
  "items": [
   {
    "k": "L155",
    "nc": "The anatomy of the monocot root is similar to the dicot root in many respects (Figure 6.6 b).",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L156",
    "nc": "It has epidermis, cortex, endodermis, pericycle, vascular bundles and pith.",
    "tag": "g",
    "yr": [],
    "why": ""
   },
   {
    "k": "L157",
    "nc": "As compared to the dicot root which have fewer xylem bundles, there are usually more than six (polyarch) xylem bundles in the monocot root.",
    "tag": "n",
    "yr": [
     "NEET 2023 Manipur",
     "AIPMT 2012"
    ],
    "why": "Polyarch monocot root."
   },
   {
    "k": "L158",
    "nc": "Pith is large and well developed.",
    "tag": "g",
    "yr": [],
    "why": ""
   },
   {
    "k": "L159",
    "nc": "Monocotyledonous roots do not undergo any secondary growth.",
    "tag": "y",
    "yr": [],
    "why": ""
   }
  ]
 },
 {
  "t": "Dicot stem (6.3.3)",
  "c": "244,63,94",
  "items": [
   {
    "k": "L161",
    "nc": "Covered with a thin layer of cuticle, it may bear trichomes and a few stomata.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L162",
    "nc": "The cells arranged in multiple layers between epidermis and pericycle constitute the cortex.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L163",
    "nc": "It consists of three sub-zones.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L164",
    "nc": "The outer hypodermis, consists of a few layers of collenchymatous cells just below the epidermis, which provide mechanical strength to the young stem.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L165",
    "nc": "Cortical layers below hypodermis consist of rounded thin walled parenchymatous cells with conspicuous intercellular spaces.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L166",
    "nc": "The innermost layer of the cortex is called the endodermis.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L167",
    "nc": "The cells of the endodermis are rich in starch grains and the layer is also referred to as the starch sheath.",
    "tag": "n",
    "yr": [
     "NEET 2026"
    ],
    "why": "Starch sheath = stem endodermis."
   },
   {
    "k": "L168",
    "nc": "Pericycle is present on the inner side of the endodermis and above the phloem in the form of semi-lunar patches of sclerenchyma.",
    "tag": "n",
    "yr": [],
    "why": "Pericycle position + semilunar sclerenchyma."
   },
   {
    "k": "L169",
    "nc": "In between the vascular bundles there are a few layers of radially placed parenchymatous cells, which constitute medullary rays.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L170",
    "nc": "A large number of vascular bundles are arranged in a ring ; the ‘ring’ arrangement of vascular bundles is a characteristic of dicot stem.",
    "tag": "y",
    "yr": [],
    "why": "Ring arrangement = dicot stem."
   },
   {
    "k": "L171",
    "nc": "Each vascular bundle is conjoint, open, and with endarch protoxylem.",
    "tag": "y",
    "yr": [
     "AIPMT 2011"
    ],
    "why": "Conjoint + open + endarch."
   },
   {
    "k": "L172",
    "nc": "A large number of rounded, parenchymatous cells with large intercellular spaces which occupy the central portion of the stem constitute the pith.",
    "tag": "n",
    "yr": [],
    "why": ""
   }
  ]
 },
 {
  "t": "Monocot stem (6.3.4)",
  "c": "245,158,11",
  "items": [
   {
    "k": "L173",
    "nc": "The monocot stem has a sclerenchymatous hypodermis, a large number of scattered vascular bundles, each surrounded by a sclerenchymatous bundle sheath, and a large, conspicuous parenchymatous ground tissue (Figure 6.7b).",
    "tag": "n",
    "yr": [
     "NEET 2025"
    ],
    "why": "Monocot stem 3 key features."
   },
   {
    "k": "L174",
    "nc": "Vascular bundles are conjoint and closed.",
    "tag": "y",
    "yr": [
     "AIPMT 2009",
     "NEET 2025"
    ],
    "why": "Closed bundle."
   },
   {
    "k": "L175",
    "nc": "Peripheral vascular bundles are generally smaller than the centrally located ones.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L176",
    "nc": "The phloem parenchyma is absent, and water-containing cavities are present within the vascular bundles.",
    "tag": "y",
    "yr": [
     "NEET 2025",
     "PW booklet 2020 tag"
    ],
    "why": "Phloem parenchyma absent + water cavities."
   }
  ]
 },
 {
  "t": "Dorsiventral leaf (6.3.5)",
  "c": "34,197,94",
  "items": [
   {
    "k": "L178",
    "nc": "The epidermis which covers both the upper surface (adaxial epidermis) and lower surface (abaxial epidermis) of the leaf has a conspicuous cuticle.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L179",
    "nc": "The abaxial epidermis generally bears more stomata than the adaxial epidermis.",
    "tag": "y",
    "yr": [
     "NEET 2024"
    ],
    "why": "Abaxial par zyada stomata."
   },
   {
    "k": "L180",
    "nc": "The latter may even lack stomata.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L181",
    "nc": "The tissue between the upper and the lower epidermis is called the mesophyll.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L182",
    "nc": "Mesophyll, which possesses chloroplasts and carry out photosynthesis, is made up of parenchyma.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L183",
    "nc": "It has two types of cells – the palisade parenchyma and the spongy parenchyma.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L184",
    "nc": "The adaxially placed palisade parenchyma is made up of elongated cells, which are arranged vertically and parallel to each other.",
    "tag": "n",
    "yr": [
     "NEET 2024"
    ],
    "why": "Palisade: adaxial, elongated, vertical, parallel."
   },
   {
    "k": "L185",
    "nc": "The oval or round and loosely arranged spongy parenchyma is situated below the palisade cells and extends to the lower epidermis.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L186",
    "nc": "There are numerous large spaces and air cavities between these cells.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L187",
    "nc": "Vascular system includes vascular bundles, which can be seen in the veins and the midrib.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L188",
    "nc": "The size of the vascular bundles are dependent on the size of the veins.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L189",
    "nc": "The veins vary in thickness in the reticulate venation of the dicot leaves.",
    "tag": "y",
    "yr": [],
    "why": ""
   },
   {
    "k": "L190",
    "nc": "The vascular bundles are surrounded by a layer of thick walled bundle sheath cells.",
    "tag": "g",
    "yr": [],
    "why": "Bundle sheath cells (dicot leaf)."
   }
  ]
 },
 {
  "t": "Isobilateral leaf (6.3.6) + bulliform",
  "c": "168,85,247",
  "items": [
   {
    "k": "L192",
    "nc": "The anatomy of isobilateral leaf is similar to that of the dorsiventral leaf in many ways.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L194",
    "nc": "In an isobilateral leaf, the stomata are present on both the surfaces of the epidermis; and the mesophyll is not differentiated into palisade and spongy parenchyma (Figure 6.8 b).",
    "tag": "y",
    "yr": [],
    "why": "Isobilateral: stomata dono sides, mesophyll undifferentiated."
   },
   {
    "k": "L195",
    "nc": "In grasses, certain adaxial epidermal cells along the veins modify themselves into large, empty, colourless cells.",
    "tag": "g",
    "yr": [
     "NEET 2020"
    ],
    "why": "Bulliform cells ki definition."
   },
   {
    "k": "L196",
    "nc": "These are called bulliform cells.",
    "tag": "g",
    "yr": [
     "NEET 2020",
     "NEET 2026"
    ],
    "why": ""
   },
   {
    "k": "L197",
    "nc": "When the bulliform cells in the leaves have absorbed water and are turgid, the leaf surface is exposed.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L198",
    "nc": "When they are flaccid due to water stress, they make the leaves curl inwards to minimise water loss.",
    "tag": "g",
    "yr": [
     "NEET 2019",
     "NEET 2026"
    ],
    "why": "Flaccid → leaf curls inward."
   },
   {
    "k": "L199",
    "nc": "The parallel venation in monocot leaves is reflected in the near similar sizes of vascular bundles (except in main veins) as seen in vertical sections of the leaves.",
    "tag": "y",
    "yr": [],
    "why": "Parallel venation → similar bundle sizes."
   }
  ]
 },
 {
  "t": "Secondary growth (6.4) — start",
  "c": "236,72,153",
  "items": [
   {
    "k": "L200",
    "nc": "The growth of the roots and stems in length with the help of apical meristem is called the primary growth.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L201",
    "nc": "Apart from primary growth most dicotyledonous plants exhibit an increase in girth.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L202",
    "nc": "This increase is called the secondary growth.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L203",
    "nc": "The tissues involved in secondary growth are the two lateral meristems: vascular cambium and cork cambium.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L204",
    "nc": "The meristematic layer that is responsible for cutting off vascular tissues – xylem and pholem – is called vascular cambium.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L205",
    "nc": "In the young stem it is present in patches as a single layer between the xylem and phloem.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L206",
    "nc": "Later it forms a complete ring.",
    "tag": "n",
    "yr": [],
    "why": ""
   },
   {
    "k": "L207",
    "nc": "In dicot stems, the cells of cambium present between primary xylem and primary phloem is the intrafascicular cambium.",
    "tag": "n",
    "yr": [],
    "why": "Intrafascicular = xylem-phloem ke beech."
   }
  ]
 },
 {
  "t": "Secondary growth (6.4.1.1 → 6.4.3) — NCERT lines (PDF me nahi the)",
  "c": "244,63,94",
  "note": "Tumhari annotated PDF 6.4.1.1 tak thi; ye lines NCERT ke hisaab se likhi hain — ek baar apni NCERT copy se match kar lena.",
  "items": [
   {
    "k": "X1",
    "nc": "The cells of medullary rays, adjoining these intrafascicular cambium become meristematic and form the interfascicular cambium.",
    "tag": "x",
    "yr": [
     "NEET 2022 (Ph 2)"
    ],
    "why": "Interfascicular = do bundles ke beech, medullary-ray cells se."
   },
   {
    "k": "X2",
    "nc": "Thus, a continuous ring of cambium is formed.",
    "tag": "x",
    "yr": [],
    "why": "Intra + inter = complete cambial ring."
   },
   {
    "k": "X3",
    "nc": "The cambial ring becomes active and begins to cut off new cells, both towards the inner and the outer sides.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X4",
    "nc": "The cells cut off towards pith, mature into secondary xylem and the cells cut off towards periphery mature into secondary phloem.",
    "tag": "x",
    "yr": [
     "NEET 2017"
    ],
    "why": "Andar secondary xylem, bahar secondary phloem."
   },
   {
    "k": "X5",
    "nc": "The cambium is generally more active on the inner side than on the outer.",
    "tag": "x",
    "yr": [],
    "why": "Isliye xylem > phloem."
   },
   {
    "k": "X6",
    "nc": "As a result, the amount of secondary xylem produced is more than secondary phloem and soon forms a compact mass.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X7",
    "nc": "The primary and secondary phloems get gradually crushed due to the continued formation and accumulation of secondary xylem.",
    "tag": "x",
    "yr": [
     "NEET 2023 Manipur"
    ],
    "why": "Primary phloem crushed (order wale sawal me last)."
   },
   {
    "k": "X8",
    "nc": "The primary xylem however remains more or less intact, in or around the centre.",
    "tag": "x",
    "yr": [
     "NEET 2023 Manipur"
    ],
    "why": "Primary xylem centre ke paas intact."
   },
   {
    "k": "X9",
    "nc": "At some places, the cambium forms a narrow band of parenchyma, which passes through the secondary xylem and the secondary phloem in the radial directions. These are the secondary medullary rays.",
    "tag": "x",
    "yr": [],
    "why": "Secondary medullary rays."
   },
   {
    "k": "X10",
    "nc": "In the spring season, cambium is very active and produces a large number of xylary elements having vessels with wide cavities. The wood formed during this season is called spring wood or early wood.",
    "tag": "x",
    "yr": [
     "NEET 2023 (A–R)"
    ],
    "why": "Spring = wide vessels, many elements."
   },
   {
    "k": "X11",
    "nc": "In winter, the cambium is less active and forms fewer xylary elements that have narrow vessels, and this wood is called autumn wood or late wood.",
    "tag": "x",
    "yr": [
     "NEET 2023 (A–R)"
    ],
    "why": "Late wood = fewer, narrow vessels (Assertion)."
   },
   {
    "k": "X12",
    "nc": "The spring wood is lighter in colour and has a lower density whereas the autumn wood is darker and has a higher density.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X13",
    "nc": "The two kinds of woods that appear as alternate concentric rings, constitute an annual ring.",
    "tag": "x",
    "yr": [],
    "why": "Annual ring = spring + autumn wood."
   },
   {
    "k": "X14",
    "nc": "Annual rings seen in a cut stem give an estimate of the age of the tree.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X15",
    "nc": "In old trees, the greater part of secondary xylem is dark brown due to deposition of organic compounds like tannins, resins, oils, gums, aromatic substances and essential oils in the central or innermost layers of the stem.",
    "tag": "x",
    "yr": [
     "NEET 2020 (Ph 1)"
    ],
    "why": "Heartwood = central/innermost."
   },
   {
    "k": "X16",
    "nc": "These substances make it hard, durable and resistant to the attacks of microorganisms and insects.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X17",
    "nc": "This region comprises dead elements with highly lignified walls and is called heartwood.",
    "tag": "x",
    "yr": [
     "AIPMT 2010"
    ],
    "why": "Dead, lignified."
   },
   {
    "k": "X18",
    "nc": "The heartwood does not conduct water but it gives mechanical support to the stem.",
    "tag": "x",
    "yr": [
     "NEET 2020 (Ph 1)"
    ],
    "why": ""
   },
   {
    "k": "X19",
    "nc": "The peripheral region of the secondary xylem, is lighter in colour and is known as the sapwood.",
    "tag": "x",
    "yr": [
     "NEET 2020 (Ph 1)"
    ],
    "why": "Sapwood = peripheral (innermost nahi!)."
   },
   {
    "k": "X20",
    "nc": "It is involved in the conduction of water and minerals from root to leaf.",
    "tag": "x",
    "yr": [
     "NEET 2020 (Ph 1)"
    ],
    "why": ""
   },
   {
    "k": "X21",
    "nc": "As the stem continues to increase in girth due to the activity of vascular cambium, the outer cortical and epidermal layers get broken and need to be replaced to provide new protective cell layers.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X22",
    "nc": "Hence, sooner or later, another meristematic tissue called cork cambium or phellogen develops, usually in the cortex region.",
    "tag": "x",
    "yr": [],
    "why": "Phellogen usually in cortex."
   },
   {
    "k": "X23",
    "nc": "Phellogen is a couple of layers thick. It is made of narrow, thin-walled and nearly rectangular cells.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X24",
    "nc": "Phellogen cuts off cells on both sides. The outer cells differentiate into cork or phellem while the inner cells differentiate into secondary cortex or phelloderm.",
    "tag": "x",
    "yr": [],
    "why": "Cork + secondary cortex (NCERT Exercise)."
   },
   {
    "k": "X25",
    "nc": "The cork is impervious to water due to suberin deposition in the cell wall. The secondary cortex is parenchymatous.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X26",
    "nc": "Phellogen, phellem and phelloderm are collectively known as periderm.",
    "tag": "x",
    "yr": [
     "AIPMT 2011"
    ],
    "why": "Periderm = 3 layers."
   },
   {
    "k": "X27",
    "nc": "Bark is a non-technical term that refers to all tissues exterior to the vascular cambium, therefore including secondary phloem.",
    "tag": "x",
    "yr": [
     "NEET 2023 (statement)"
    ],
    "why": "Bark = cambium ke bahar ka sab."
   },
   {
    "k": "X28",
    "nc": "Bark that is formed early in the season is called early or soft bark, and late in the season is called hard bark.",
    "tag": "x",
    "yr": [
     "NEET 2023 (statement)"
    ],
    "why": "Early = soft; late = hard bark."
   },
   {
    "k": "X29",
    "nc": "At certain regions, the phellogen cuts off closely arranged parenchymatous cells on the outer side instead of cork cells. These parenchymatous cells soon rupture the epidermis, forming lens-shaped openings called lenticels.",
    "tag": "x",
    "yr": [],
    "why": ""
   },
   {
    "k": "X30",
    "nc": "Lenticels permit the exchange of gases between the outer atmosphere and the internal tissue of the stem. These occur in most woody trees.",
    "tag": "x",
    "yr": [
     "NEET 2013"
    ],
    "why": "Lenticels = gas exchange."
   },
   {
    "k": "X31",
    "nc": "Vascular cambium in the dicot root is completely secondary in origin. It originates from the tissue located just below the phloem bundles, a portion of pericycle tissue, above the protoxylem forming a complete and continuous wavy ring, which later becomes circular.",
    "tag": "x",
    "yr": [
     "NEET 2019 (Odisha)"
    ],
    "why": "Root cambium: completely secondary; wavy → circular."
   },
   {
    "k": "X32",
    "nc": "Further events are similar to those already described above for a dicotyledon stem.",
    "tag": "x",
    "yr": [],
    "why": ""
   }
  ]
 }
]
    },

    _end: 1
  };

  /* ===================================================================================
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

  /* ============================ Chapter-6 widgets ============================ */
  var TXT = '#e2e8f0', MUT = '#94a3b8';
  function info(host) { var d = VZ.h('div', 'margin-top:8px;padding:10px 12px;border-radius:10px;background:rgba(var(--c),.10);border:1px solid rgba(var(--c),.35);font-size:13px;line-height:1.7'); host.appendChild(d); return d; }
  function fmt(s) { return String(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function polyPath(ctx, pts) { ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- 1. Clickable meristem map ---------- */
  function mountMeristem(host) {
    var S = {
      shoot: { n: 'Shoot apical meristem', ty: 'Primary · apical', loc: 'Stem axis ka distant-most tip (leaf primordia ke saath)', mk: 'Primary tissues → stem **length ↑**; dermal + ground + vascular tissue', pt: 'Axillary bud isi ke “left-behind” cells se.' },
      axil: { n: 'Axillary bud', ty: 'Shoot apical meristem ke left-behind cells', loc: 'Leaf ke axil me', mk: '**Branch ya flower** bana sakti hai', pt: 'NCERT: “left behind from shoot apical meristem” (🟢).' },
      inter: { n: 'Intercalary meristem', ty: 'Primary', loc: 'Mature tissues ke beech — **grasses** ke nodes/leaf base', mk: 'Chare gaye part ko **regenerate**; length ↑', pt: 'Apical + intercalary = primary meristems (NEET 2023 A–R).' },
      cam: { n: 'Vascular cambium (fascicular + interfascicular)', ty: 'Secondary / lateral', loc: 'Xylem aur phloem ke beech; cylindrical ring', mk: 'Andar **secondary xylem**, bahar **secondary phloem** → **girth ↑**', pt: 'Lateral meristem list me: fascicular, interfascicular, cork cambium.' },
      cork: { n: 'Cork cambium (phellogen)', ty: 'Secondary / lateral', loc: 'Usually cortex region (vascular cambium ke bahar)', mk: 'Bahar **phellem (cork)**, andar **phelloderm** → **periderm**', pt: 'Cork cambium sirf cork nahi — secondary cortex bhi.' },
      root: { n: 'Root apical meristem', ty: 'Primary · apical', loc: 'Root ke tip par, root cap ke andar', mk: 'Root ke primary tissues; **root cap** ki initials bhi', pt: 'Fig 6.1a: initials of central cylinder, cortex, root cap, protoderm.' }
    };
    var svg = '<svg viewBox="0 0 340 304" width="100%" style="max-width:420px;display:block;margin:0 auto;background:#0b1020;border-radius:12px;border:1px solid rgba(var(--c),.45)" font-family="system-ui,sans-serif">' +
      '<rect x="0" y="218" width="150" height="86" fill="#3b2a1a" opacity=".55"/><line x1="0" y1="218" x2="150" y2="218" stroke="#a16207" stroke-width="2"/>' +
      '<path d="M80 218 V68" stroke="#22c55e" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M80 150 C55 140 40 130 28 112 C52 112 70 124 80 140 Z" fill="#16a34a"/><path d="M80 120 C105 110 122 100 134 84 C110 86 92 98 80 112 Z" fill="#16a34a"/>' +
      '<path d="M80 218 C80 250 80 270 80 292 M80 238 C60 250 50 262 44 272 M80 246 C100 256 108 266 112 276" stroke="#e8c999" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M72 292 Q80 304 88 292 Z" fill="#a16207"/>' +
      '<g transform="translate(250 92)"><circle r="62" fill="#16a34a" opacity=".9"/><circle r="56" fill="#86efac"/><circle r="38" fill="#c7d2fe"/><circle r="22" fill="#fde68a"/>' +
      '<circle r="38" fill="none" stroke="#ec4899" stroke-width="3"/><circle r="54" fill="none" stroke="#f43f5e" stroke-width="2.4" stroke-dasharray="4 3"/>' +
      '<text y="80" text-anchor="middle" font-size="10" fill="#94a3b8">T.S. of woody stem</text></g>' +
      '<g stroke="#4ade80" stroke-width="3" fill="none"><path d="M250 270 V190"/><path d="M250 200 C262 186 276 182 290 184"/><path d="M250 230 C236 218 224 214 212 214"/></g><circle cx="250" cy="226" r="5" fill="#fde68a" stroke="#22c55e"/>' +
      '<text x="250" y="294" text-anchor="middle" font-size="10" fill="#94a3b8">grass (node)</text>';
    var spots = { shoot: [80, 62], axil: [96, 118], inter: [250, 226], cam: [250, 54], cork: [250, 38], root: [80, 296] };
    Object.keys(spots).forEach(function (k) { svg += '<circle class="ms" data-k="' + k + '" cx="' + spots[k][0] + '" cy="' + spots[k][1] + '" r="8" fill="#f59e0b" fill-opacity=".35" stroke="#f59e0b" stroke-width="2" style="cursor:pointer"/>'; });
    svg += '</svg>';
    var wrap = VZ.h('div', ''); wrap.innerHTML = svg; host.appendChild(wrap);
    var box = info(host); box.innerHTML = 'Pe tap karo: 🟠 dots = alag-alag meristems. Right me woody stem ki T.S. (pink = vascular cambium, dotted = cork cambium).';
    Array.prototype.forEach.call(wrap.querySelectorAll('.ms'), function (c) {
      c.addEventListener('click', function () {
        Array.prototype.forEach.call(wrap.querySelectorAll('.ms'), function (x) { x.setAttribute('fill-opacity', '.35'); x.setAttribute('r', '8'); });
        c.setAttribute('fill-opacity', '.9'); c.setAttribute('r', '10');
        var d = S[c.getAttribute('data-k')];
        box.innerHTML = '<b>' + d.n + '</b> · <span style="color:var(--muted)">' + d.ty + '</span><br>📍 ' + fmt(d.loc) + '<br>🏭 ' + fmt(d.mk) + '<br>🎯 ' + fmt(d.pt);
      });
    });
  }

  /* ---------- 2. Cell lab (tissue explorer + mystery cell) ---------- */
  var TIS = {
    par: { n: 'Parenchyma', liv: 'Living', wall: 'Thin, cellulose', lum: 'Large vacuole', sp: 'Small intercellular spaces / closely packed', loc: 'Cortex, pericycle, pith, medullary rays, mesophyll', fn: 'Photosynthesis, storage, secretion' },
    col: { n: 'Collenchyma', liv: 'Living (chloroplast ho sakta hai)', wall: 'Corners thick: cellulose + hemicellulose + pectin', lum: 'Wide', sp: 'Absent', loc: 'Below epidermis (dicots), young stem, petiole', fn: 'Flexible mechanical support to growing parts' },
    fib: { n: 'Sclerenchyma — fibre', liv: 'Dead', wall: 'Thick, lignified, few pits', lum: 'Narrow', sp: '—', loc: 'Groups in various plant parts; xylem/phloem fibres', fn: 'Mechanical (rigid) support' },
    scl: { n: 'Sclerenchyma — sclereid', liv: 'Dead', wall: 'Highly thickened, lignified, pits', lum: 'Very narrow', sp: '—', loc: 'Fruit walls of nuts; guava, pear, sapota pulp; legume seed coat; tea leaf', fn: 'Hardness / gritty texture' },
    tra: { n: 'Tracheid (xylem)', liv: 'Dead, no protoplasm', wall: 'Thick, lignified, tapering ends', lum: 'Narrow tube', sp: '—', loc: 'Xylem of all vascular plants', fn: 'Water conduction + support' },
    ves: { n: 'Vessel (xylem)', liv: 'Dead, no protoplasm', wall: 'Lignified; members joined by perforations', lum: 'Large central cavity', sp: '—', loc: 'Xylem of angiosperms (absent in gymnosperms)', fn: 'Main water conduction' },
    sie: { n: 'Sieve tube + companion cell (phloem)', liv: 'Living (sieve tube enucleate)', wall: 'Sieve plates at end walls', lum: 'Peripheral cytoplasm + large vacuole', sp: '—', loc: 'Phloem of angiosperms', fn: 'Food transport; companion cell nucleus controls it' }
  };
  function mountCells(host) {
    var cv = VZ.canvas(host, 380, 220), ctx = cv.ctx, cur = 'par', box;
    function draw(k) {
      ctx.clearRect(0, 0, 380, 220); ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 380, 220);
      var i, j, x, y;
      if (k === 'par') {
        for (i = 0; i < 5; i++) for (j = 0; j < 3; j++) { x = 50 + i * 70 + (j % 2) * 20; y = 45 + j * 62; ctx.fillStyle = '#86efac'; ctx.strokeStyle = '#166534'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 27, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#dcfce7'; ctx.beginPath(); ctx.arc(x, y, 15, 0, 7); ctx.fill(); }
        ctx.fillStyle = '#0b1020'; [[85, 65], [155, 65], [225, 65], [120, 125], [190, 125], [260, 125]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, 7); ctx.fill(); });
        ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('● chhote intercellular spaces', 12, 212);
      } else if (k === 'col') {
        for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) {
          x = 70 + i * 78 + (j % 2) * 38; y = 48 + j * 62;
          var P = [[x - 34, y], [x - 17, y - 30], [x + 17, y - 30], [x + 34, y], [x + 17, y + 30], [x - 17, y + 30]];
          polyPath(ctx, P); ctx.fillStyle = '#d9f99d'; ctx.fill(); ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 2; ctx.stroke();
          P.forEach(function (p) { ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(p[0], p[1], 5.5, 0, 7); ctx.fill(); });
          ctx.fillStyle = '#65a30d'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
        }
        ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('🟠 corners thickened · no intercellular space', 12, 212);
      } else if (k === 'fib') {
        for (i = 0; i < 4; i++) {
          x = 70 + i * 80; ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.moveTo(x, 20); ctx.bezierCurveTo(x + 24, 60, x + 24, 160, x, 200); ctx.bezierCurveTo(x - 24, 160, x - 24, 60, x, 20); ctx.fill();
          ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 40); ctx.lineTo(x, 180); ctx.stroke();
        }
        ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('lambi, pointed, thick wall, narrow lumen (yellow line)', 12, 214);
      } else if (k === 'scl') {
        [[100, 110], [260, 110]].forEach(function (c) {
          ctx.fillStyle = '#92400e'; ctx.beginPath(); ctx.arc(c[0], c[1], 70, 0, 7); ctx.fill();
          ctx.strokeStyle = '#fcd34d'; ctx.lineWidth = 2; for (var a = 0; a < 14; a++) { ctx.beginPath(); ctx.moveTo(c[0] + 8 * Math.cos(a / 14 * 6.283), c[1] + 8 * Math.sin(a / 14 * 6.283)); ctx.lineTo(c[0] + 66 * Math.cos(a / 14 * 6.283), c[1] + 66 * Math.sin(a / 14 * 6.283)); ctx.stroke(); }
          ctx.fillStyle = '#fef3c7'; ctx.beginPath(); ctx.arc(c[0], c[1], 7, 0, 7); ctx.fill();
        });
        ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('radial pits + tiny lumen · guava/pear gritty cells', 12, 214);
      } else if (k === 'tra') {
        for (i = 0; i < 3; i++) {
          x = 90 + i * 100; ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.moveTo(x, 14); ctx.bezierCurveTo(x + 26, 50, x + 26, 170, x, 206); ctx.bezierCurveTo(x - 26, 170, x - 26, 50, x, 14); ctx.fill();
          ctx.strokeStyle = '#0c4a6e'; ctx.lineWidth = 1.5; for (j = 0; j < 7; j++) { ctx.beginPath(); ctx.ellipse(x, 40 + j * 24, 6, 4, 0, 0, 7); ctx.stroke(); }
        }
        ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('tapering ends · thick lignified wall · pits', 12, 216);
      } else if (k === 'ves') {
        [110, 250].forEach(function (x0) {
          for (j = 0; j < 3; j++) { y = 16 + j * 66; ctx.fillStyle = '#0ea5e9'; ctx.fillRect(x0 - 34, y, 68, 62); ctx.fillStyle = '#082f49'; ctx.fillRect(x0 - 22, y + 4, 44, 54); ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 - 14, y + 62); ctx.lineTo(x0 + 14, y + 62); ctx.stroke(); }
        });
        ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('vessel members + perforations (bright) · large central cavity', 12, 216);
      } else if (k === 'sie') {
        x = 150; ctx.fillStyle = '#f9a8d4'; ctx.fillRect(x - 32, 14, 64, 196); ctx.fillStyle = '#fbcfe8'; ctx.fillRect(x - 22, 18, 44, 188);
        for (j = 0; j < 3; j++) { y = 14 + j * 66; ctx.strokeStyle = '#be185d'; ctx.lineWidth = 3; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(x - 32, y); ctx.lineTo(x + 32, y); ctx.stroke(); ctx.setLineDash([]); }
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(x + 40, 14, 34, 196); ctx.fillStyle = '#f59e0b'; for (j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(x + 57, 48 + j * 66, 7, 0, 7); ctx.fill(); }
        ctx.fillStyle = TXT; ctx.font = '11px sans-serif'; ctx.fillText('sieve plates', 18, 70); ctx.fillText('(dotted) — NO', 18, 86); ctx.fillText('nucleus', 18, 102); ctx.fillText('companion cell', x + 82, 100); ctx.fillText('+ nucleus (dots)', x + 82, 116);
        ctx.fillStyle = MUT; ctx.fillText('pit fields connect sieve tube ↔ companion cell', 12, 216);
      }
    }
    var tools = VZ.row();
    Object.keys(TIS).forEach(function (k) { tools.appendChild(VZ.btn(TIS[k].n.split(' —')[0].split(' (')[0].split(' +')[0], function () { cur = k; show(); })); });
    host.appendChild(tools);
    box = info(host);
    function show() {
      draw(cur); var d = TIS[cur];
      box.innerHTML = '<b>' + d.n + '</b><br>🧬 ' + d.liv + ' · 🧱 ' + d.wall + '<br>🕳️ Lumen: ' + d.lum + ' · Spaces: ' + d.sp + '<br>📍 ' + d.loc + '<br>🏭 ' + d.fn;
    }
    show();
    /* mystery cell */
    var mq = VZ.h('div', 'margin-top:12px;padding:10px 12px;border-radius:10px;border:1px dashed rgba(var(--c),.5)');
    host.appendChild(mq);
    var ans = null;
    function mystery() {
      var ks = Object.keys(TIS); ans = ks[VZ.rnd(ks.length)]; var d = TIS[ans];
      var clues = [['Living/dead', d.liv], ['Wall', d.wall], ['Location', d.loc], ['Function', d.fn]];
      clues.sort(function () { return Math.random() - 0.5; });
      mq.innerHTML = '<b>🕵️ Mystery cell</b> — clues se pehchano:<br>' + clues.slice(0, 3).map(function (c) { return '• <i>' + c[0] + ':</i> ' + c[1]; }).join('<br>') + '<br>';
      var r = VZ.row(); var res = VZ.h('div', 'margin-top:6px;font-weight:700');
      ks.forEach(function (k) { r.appendChild(VZ.btn(TIS[k].n.split(' —')[0].split(' (')[0].split(' +')[0], function () { res.innerHTML = k === ans ? '✅ Sahi! ' + TIS[k].n : '❌ Nahi — sahi: ' + TIS[ans].n; cur = ans; show(); })); });
      r.appendChild(VZ.btn('🔄 Next', mystery, '245,158,11'));
      mq.appendChild(r); mq.appendChild(res);
    }
    mystery();
  }

  /* ---------- 3. Endarch vs Exarch ---------- */
  function mountEndExo(host) {
    var cv = VZ.canvas(host, 380, 300), ctx = cv.ctx, mode = 'stem', t = 1;
    var row = VZ.row();
    row.appendChild(VZ.btn('🌿 Stem (endarch)', function () { mode = 'stem'; upd(); }));
    row.appendChild(VZ.btn('🌱 Root (exarch)', function () { mode = 'root'; upd(); }));
    row.appendChild(VZ.lab('  Time → xylem banta hua:'));
    row.appendChild(VZ.slider(0, 1, 0.01, 1, function (v) { t = v; draw(); }));
    host.appendChild(row);
    var box = info(host);
    function upd() { box.innerHTML = mode === 'stem' ? '**Stem — ENDARCH**: protoxylem (pehle bana, chhote vessels) **pith/centre ki taraf**; metaxylem (baad me, bade) **periphery** ki taraf. Phloem bahar.' : '**Root — EXARCH**: protoxylem **periphery** par; metaxylem **centre** ki taraf. Xylem aur phloem alag radii par (radial).'; box.innerHTML = fmt(box.innerHTML); draw(); }
    function draw() {
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 380, 300);
      var cx = 190, cy = 160, R = 120, i;
      ctx.fillStyle = mode === 'stem' ? '#86efac' : '#bbf7d0'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(cx, cy, mode === 'stem' ? 34 : 14, 0, 7); ctx.fill();
      ctx.fillStyle = TXT; ctx.font = '700 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(mode === 'stem' ? 'PITH' : 'pith', cx, cy + 4);
      var ang = -Math.PI / 2, n = 6;
      var r0 = mode === 'stem' ? 42 : 16, r1 = mode === 'stem' ? 100 : 92;
      for (i = 0; i < n; i++) {
        var rr = mode === 'stem' ? r0 + (r1 - r0) * i / (n - 1) : r1 - (r1 - r0) * i / (n - 1);
        var size = 4 + i * 1.8, vis = clamp((t * (n + 0.5) - i), 0, 1);
        if (vis <= 0) continue;
        var vx = cx + rr * Math.cos(ang), vy = cy + rr * Math.sin(ang);
        ctx.globalAlpha = vis; ctx.fillStyle = i < 2 ? '#ef4444' : '#f97316'; ctx.beginPath(); ctx.arc(vx, vy, size, 0, 7); ctx.fill();
        ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 1; ctx.stroke(); ctx.globalAlpha = 1;
      }
      ctx.fillStyle = '#60a5fa'; var pr = mode === 'stem' ? r1 + 16 : 56; var pa = mode === 'stem' ? ang : ang + 0.75;
      ctx.beginPath(); ctx.ellipse(cx + pr * Math.cos(pa), cy + pr * Math.sin(pa), 14, 9, pa, 0, 7); ctx.fill();
      ctx.fillStyle = TXT; ctx.font = '11px sans-serif'; ctx.textAlign = 'left';
      var p0 = [cx + r0 * Math.cos(ang), cy + r0 * Math.sin(ang)], p5 = [cx + r1 * Math.cos(ang), cy + r1 * Math.sin(ang)];
      var protoP = mode === 'stem' ? p0 : p5, metaP = mode === 'stem' ? p5 : p0;
      ctx.fillStyle = '#fecaca'; ctx.fillText('protoxylem (small, pehle)', protoP[0] + 24, protoP[1] + (mode === 'stem' ? 16 : -6));
      ctx.fillStyle = '#fdba74'; ctx.fillText('metaxylem (bade, baad me)', metaP[0] + 24, metaP[1] + (mode === 'stem' ? 8 : 18));
      ctx.fillStyle = '#93c5fd'; ctx.textAlign = 'right'; ctx.fillText('phloem', cx + pr * Math.cos(pa) - 20, cy + pr * Math.sin(pa) + 4); ctx.textAlign = 'left';
      ctx.fillStyle = '#fbbf24'; ctx.font = '700 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(mode === 'stem' ? 'Maturation: centre → bahar (centrifugal)' : 'Maturation: bahar → centre (centripetal)', cx, 288);
      ctx.textAlign = 'left';
    }
    upd();
  }

  /* ---------- 4. Stomata (bean vs dumb-bell) with turgor ---------- */
  function mountStoma(host) {
    var cv = VZ.canvas(host, 380, 250), ctx = cv.ctx, kind = 'bean', turg = 0.8, dots = [], t0 = 0;
    var row = VZ.row();
    row.appendChild(VZ.btn('🫘 Bean-shaped (dicot)', function () { kind = 'bean'; }));
    row.appendChild(VZ.btn('🏋️ Dumb-bell (grass)', function () { kind = 'dumb'; }));
    row.appendChild(VZ.lab('  Turgor:'));
    row.appendChild(VZ.slider(0, 1, 0.01, 0.8, function (v) { turg = v; }));
    host.appendChild(row);
    var box = info(host);
    function profile(u, tt) {
      var yi = tt * 15 * (1 - u * u), th;
      if (kind === 'bean') th = 17 * (1 - 0.6 * u * u) + tt * 4;
      else { var e = clamp((Math.abs(u) - 0.45) / 0.35, 0, 1); th = 7 + 15 * e * e * (3 - 2 * e); yi = tt * 7 * (1 - clamp((Math.abs(u) - 0.55) / 0.45, 0, 1)); }
      return [yi, yi + th];
    }
    function cell(sign, tt) {
      var L = 82, N = 40, i, outer = [], inner = [], cx = 190, cy = 130;
      for (i = 0; i <= N; i++) { var u = -1 + 2 * i / N, p = profile(u, tt); outer.push([cx + u * L, cy + sign * p[1]]); inner.push([cx + u * L, cy + sign * p[0]]); }
      var pts = outer.concat(inner.slice().reverse());
      polyPath(ctx, pts); ctx.fillStyle = '#4ade80'; ctx.fill(); ctx.strokeStyle = '#166534'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath(); inner.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = '#92400e'; ctx.lineWidth = 5; ctx.stroke();
      ctx.beginPath(); outer.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#15803d'; for (i = 0; i < 7; i++) { var uu = -0.6 + i * 0.2, pp = profile(uu, tt); ctx.beginPath(); ctx.arc(cx + uu * L, cy + sign * (pp[0] + pp[1]) / 2, 2.2, 0, 7); ctx.fill(); }
    }
    VZ.loop(host, function (ts) {
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 380, 250);
      ctx.fillStyle = '#365314'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(40, 60, 300, 140, 26) : ctx.rect(40, 60, 300, 140); ctx.fill();
      ctx.fillStyle = '#a3e635'; ctx.globalAlpha = .55; ctx.fillRect(40, 60, 300, 140); ctx.globalAlpha = 1;
      cell(-1, turg); cell(1, turg);
      ctx.fillStyle = TXT; ctx.font = '11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('subsidiary cell', 76, 82); ctx.fillText('subsidiary cell', 304, 188);
      ctx.fillStyle = '#fca5a5'; ctx.fillText('stomatal pore ▸', 62, 134); ctx.fillStyle = '#fde68a'; ctx.fillText('◂ thick inner wall (brown)', 316, 134); ctx.fillStyle = '#bbf7d0'; ctx.fillText('thin outer wall', 190, 62);
      if (!t0) t0 = ts;
      if (Math.random() < turg * 0.25) dots.push({ x: 190 + (Math.random() - .5) * 20 * turg, y: 132, v: 0.7 + Math.random() });
      dots.forEach(function (d) { d.y -= d.v; d.x += Math.sin(d.y / 8) * 0.3; ctx.fillStyle = 'rgba(147,197,253,' + clamp((d.y - 20) / 100, 0, 1) + ')'; ctx.beginPath(); ctx.arc(d.x, d.y, 2.3, 0, 7); ctx.fill(); });
      dots = dots.filter(function (d) { return d.y > 18; });
      ctx.textAlign = 'left'; ctx.fillStyle = MUT; ctx.fillText('💧 vapour/gas = transpiration & gas exchange', 12, 238);
      box.innerHTML = (turg > 0.55 ? '**Turgid** guard cells → pore **khula**' : turg < 0.2 ? '**Flaccid** guard cells → pore **band**' : 'Partial opening') + ' · ' + (kind === 'bean' ? '2 **bean-shaped** guard cells (dicot)' : '2 **dumb-bell** guard cells (grasses)') + '. Inner wall thick (brown), outer thin — isliye turgid hone par cell bahar ki taraf curve hota hai. [Extra: K⁺ andar → paani andar → turgid]';
      box.innerHTML = fmt(box.innerHTML);
    });
  }

  /* ---------- 5. 3-D vascular bundles ---------- */
  function mountBundle3D(host) {
    var cv = VZ.canvas(host, 380, 300), ctx = cv.ctx, kind = 'radial', yaw = 0.7, pitch = 0.8, drag = false, lx = 0, ly = 0, K = 112;
    var row = VZ.row(); host.appendChild(row);
    [['radial', 'Radial (root)'], ['open', 'Conjoint open (dicot stem)'], ['closed', 'Conjoint closed (monocot stem)']].forEach(function (o) { row.appendChild(VZ.btn(o[1], function () { kind = o[0]; upd(); })); });
    var box = info(host);
    var INF = {
      radial: '**Radial**: xylem aur phloem **alag-alag radii** par **alternate**. Roots me. Yahan 4 xylem arms (tetrarch), exarch.',
      open: '**Conjoint open**: **phloem (bahar) – cambium – xylem (andar)** same radius. **Cambium** ke karan secondary xylem/phloem ban sakte hain. Dicot stem; endarch protoxylem.',
      closed: '**Conjoint closed**: phloem + xylem same radius, **cambium nahi**, **sclerenchymatous bundle sheath**. Monocot stem. Secondary growth nahi.'
    };
    function upd() { box.innerHTML = fmt(INF[kind]); }
    cv.cv.addEventListener('pointerdown', function (e) { drag = true; lx = e.clientX; ly = e.clientY; try { cv.cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.cv.addEventListener('pointermove', function (e) { if (!drag) return; yaw += (e.clientX - lx) * 0.01; pitch = clamp(pitch + (e.clientY - ly) * 0.008, 0.3, 1.45); lx = e.clientX; ly = e.clientY; });
    cv.cv.addEventListener('pointerup', function () { drag = false; });
    function P(x, y, z) { var c = Math.cos(yaw), s = Math.sin(yaw), X = x * c - z * s, Z = x * s + z * c; return [190 + K * X, 165 + K * Math.sin(pitch) * Z - K * Math.cos(pitch) * y, Z]; }
    function prism(pts, y0, y1, col) {
      var n = pts.length, sides = [], i;
      for (i = 0; i < n; i++) { var a = pts[i], b = pts[(i + 1) % n]; sides.push({ z: P((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2)[2], q: [P(a[0], y0, a[1]), P(b[0], y0, b[1]), P(b[0], y1, b[1]), P(a[0], y1, a[1])] }); }
      sides.sort(function (u, v) { return u.z - v.z; });
      sides.forEach(function (sd, k) { polyPath(ctx, sd.q); ctx.fillStyle = V3.shade(col, 0.6 + 0.25 * (k / n)); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 0.8; ctx.stroke(); });
      polyPath(ctx, pts.map(function (q) { return P(q[0], y1, q[1]); })); ctx.fillStyle = V3.shade(col, 1.1); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.stroke();
    }
    function circ(cx, cz, r, n) { var o = [], i; for (i = 0; i < n; i++) o.push([cx + r * Math.cos(i / n * 6.2832), cz + r * Math.sin(i / n * 6.2832)]); return o; }
    function tag(x, y, z, t, col) { var p = P(x, y, z); ctx.fillStyle = col; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(t, p[0], p[1]); ctx.textAlign = 'left'; }
    VZ.loop(host, function () {
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 380, 300); if (!drag) yaw += 0.004;
      var H = 0.8, i;
      if (kind === 'radial') {
        prism(circ(0, 0, 1.05, 40), 0, H, '#94a3b8');
        for (i = 0; i < 4; i++) { var a = i * Math.PI / 2; prism([[0, 0], [0.9 * Math.cos(a - 0.3), 0.9 * Math.sin(a - 0.3)], [0.95 * Math.cos(a), 0.95 * Math.sin(a)], [0.9 * Math.cos(a + 0.3), 0.9 * Math.sin(a + 0.3)]], 0, H + 0.05, '#ef4444'); }
        for (i = 0; i < 4; i++) { var b = Math.PI / 4 + i * Math.PI / 2; prism(circ(0.74 * Math.cos(b), 0.74 * Math.sin(b), 0.2, 12), 0, H + 0.05, '#3b82f6'); }
        tag(0, H + 0.45, 0, 'XYLEM (4 arms) + PHLOEM alternate', '#fde68a');
      } else {
        if (kind === 'closed') prism(circ(0, 0.05, 0.98, 36), 0, H - 0.02, '#b45309');
        prism([[-0.55, -0.1], [-0.38, -0.58], [0.38, -0.58], [0.55, -0.1], [0.5, 0.1], [-0.5, 0.1]], 0, H, '#ef4444');
        if (kind === 'open') prism([[-0.52, 0.1], [0.52, 0.1], [0.5, 0.2], [-0.5, 0.2]], 0, H + 0.04, '#ec4899');
        prism([[-0.5, kind === 'open' ? 0.2 : 0.1], [0.5, kind === 'open' ? 0.2 : 0.1], [0.46, 0.45], [0.2, 0.64], [-0.2, 0.64], [-0.46, 0.45]], 0, H + 0.04, '#3b82f6');
        tag(0, H + 0.4, 0.55, 'PHLOEM (outer)', '#bfdbfe'); tag(0, H + 0.4, -0.35, 'XYLEM (inner)', '#fecaca');
        if (kind === 'open') tag(0, H + 0.4, 0.15, 'CAMBIUM', '#fbcfe8');
        if (kind === 'closed') tag(0, H + 0.4, 1.05, 'sclerenchyma sheath', '#fde68a');
      }
      ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('drag = rotate / tilt', 10, 292);
    });
    upd();
  }

  /* ---------- 6. Organ explorer — T.S. layers (root/stem × dicot/monocot) ---------- */
  function mountOrgan(host) {
    var cv = VZ.canvas(host, 380, 330), ctx = cv.ctx;
    var st = { organ: 'root', typ: 'dicot', tilt: 1.05, sel: 0, arms: 4, rot: 0.4 };
    var L = {
      'root-dicot': [
        ['Epiblema', 1.0, '#f9a8d4', 'Outermost layer; kai cells **unicellular root hairs** banate hain. Cuticle nahi.'],
        ['Cortex', 0.93, '#bbf7d0', 'Kai layers **thin-walled parenchyma**, intercellular spaces ke saath.'],
        ['Endodermis', 0.52, '#16a34a', '**Single layer, barrel-shaped, no intercellular space**; radial + tangential walls par **suberin = Casparian strips**.'],
        ['Pericycle', 0.47, '#fef08a', 'Endodermis ke andar, thick-walled parenchyma: **lateral roots** + **vascular cambium** ka initiation.'],
        ['Stele (bundles + pith)', 0.43, '#c7d2fe', '**2–4 xylem & phloem patches** (radial, exarch); conjunctive tissue; **pith small**. Stele = pericycle + bundles + pith.']
      ],
      'root-monocot': [
        ['Epiblema', 1.0, '#f9a8d4', 'Root hairs, unicellular.'],
        ['Cortex', 0.93, '#bbf7d0', 'Parenchyma with intercellular spaces.'],
        ['Endodermis', 0.54, '#16a34a', 'Casparian strips (suberin).'],
        ['Pericycle', 0.5, '#fef08a', 'Endodermis ke andar; lateral roots.'],
        ['Stele (bundles + pith)', 0.46, '#c7d2fe', '**>6 xylem patches (polyarch)**; **large, well-developed pith**; secondary growth nahi.']
      ],
      'stem-dicot': [
        ['Epidermis', 1.0, '#15803d', 'Outermost; thin cuticle; trichomes + few stomata.'],
        ['Hypodermis', 0.95, '#2dd4bf', '**Collenchyma** (few layers) — young stem ko strength.'],
        ['Cortex', 0.88, '#bbf7d0', 'Rounded thin-walled **parenchyma** with conspicuous intercellular spaces.'],
        ['Endodermis', 0.68, '#fde68a', 'Starch grains se bhari = **starch sheath**.'],
        ['Pericycle', 0.64, '#f9a8d4', '**Semi-lunar sclerenchyma patches** above phloem.'],
        ['Vascular ring + pith', 0.6, '#d9f99d', '**Ring of bundles** (conjoint, open, endarch); **medullary rays**; **large pith** (parenchyma).']
      ],
      'stem-monocot': [
        ['Epidermis', 1.0, '#15803d', 'Cuticle; may have stomata.'],
        ['Hypodermis', 0.94, '#a16207', '**Sclerenchymatous** hypodermis.'],
        ['Ground tissue + bundles', 0.9, '#bbf7d0', '**Undifferentiated parenchymatous ground tissue**; **scattered conjoint closed bundles** with sclerenchymatous sheath; peripheral bundles smaller; no phloem parenchyma; water cavities.']
      ]
    };
    var row = VZ.row(); host.appendChild(row);
    var bRoot = VZ.btn('🌱 Root', function () { st.organ = 'root'; st.arms = st.typ === 'dicot' ? 4 : 8; sync(); });
    var bStem = VZ.btn('🌿 Stem', function () { st.organ = 'stem'; sync(); });
    var bDi = VZ.btn('Dicot', function () { st.typ = 'dicot'; st.arms = 4; sync(); });
    var bMo = VZ.btn('Monocot', function () { st.typ = 'monocot'; st.arms = 8; sync(); });
    [bRoot, bStem, bDi, bMo].forEach(function (b) { row.appendChild(b); });
    var r2 = VZ.row(); host.appendChild(r2);
    r2.appendChild(VZ.lab('Layer:')); var sl = VZ.slider(0, 4, 1, 0, function (v) { st.sel = v; upd(); }); r2.appendChild(sl);
    r2.appendChild(VZ.lab('Tilt:')); r2.appendChild(VZ.slider(0.45, 1.45, 0.01, st.tilt, function (v) { st.tilt = v; }));
    var r3 = VZ.row(); host.appendChild(r3); var armsLab = VZ.lab(''); r3.appendChild(armsLab);
    var armsSl = VZ.slider(2, 10, 1, 4, function (v) { st.arms = v; upd(); }); r3.appendChild(armsSl);
    var box = info(host);
    function layers() { return L[st.organ + '-' + st.typ]; }
    function sync() { sl.max = layers().length - 1; if (st.sel > layers().length - 1) st.sel = 0; sl.value = st.sel; armsSl.style.display = armsLab.style.display = st.organ === 'root' ? '' : 'none'; armsSl.min = st.typ === 'dicot' ? 2 : 6; armsSl.max = st.typ === 'dicot' ? 4 : 10; armsSl.value = st.arms; upd(); }
    function upd() {
      var d = layers()[st.sel]; var n = st.arms;
      armsLab.textContent = 'Xylem arms: ' + n + (st.organ === 'root' ? (n === 2 ? ' (diarch)' : n === 3 ? ' (triarch)' : n === 4 ? ' (tetrarch)' : n > 6 ? ' (polyarch)' : '') : '');
      box.innerHTML = '<b>' + (st.typ === 'dicot' ? 'Dicot ' : 'Monocot ') + st.organ + ' · layer ' + (st.sel + 1) + ': ' + d[0] + '</b><br>' + fmt(d[3]);
    }
    var cx = 190, topY = 150, RX = 128;
    var drag = false, lx = 0;
    cv.cv.addEventListener('pointerdown', function (e) { drag = true; lx = e.clientX; try { cv.cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.cv.addEventListener('pointermove', function (e) { if (drag) { st.rot += (e.clientX - lx) * 0.012; lx = e.clientX; } });
    cv.cv.addEventListener('pointerup', function () { drag = false; });
    function PT(x, z) { var c = Math.cos(st.rot), s = Math.sin(st.rot); return [cx + RX * (x * c - z * s), ty + RX * Math.sin(st.tilt) * (x * s + z * c)]; }
    var ty = topY;
    function disc(r, fill, stroke, lw) { ctx.beginPath(); ctx.ellipse(cx, ty, RX * r, RX * r * Math.sin(st.tilt), 0, 0, 7); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); } }
    function dot(x, z, rr, col, ln) { var p = PT(x, z); ctx.beginPath(); ctx.ellipse(p[0], p[1], RX * rr, RX * rr * Math.sin(st.tilt), 0, 0, 7); ctx.fillStyle = col; ctx.fill(); if (ln) { ctx.strokeStyle = ln; ctx.lineWidth = 1; ctx.stroke(); } }
    function wedge(a, r0, r1, w, col) { var P = [[r0 * Math.cos(a - w), r0 * Math.sin(a - w)], [r1 * Math.cos(a - w * 0.45), r1 * Math.sin(a - w * 0.45)], [r1 * Math.cos(a + w * 0.45), r1 * Math.sin(a + w * 0.45)], [r0 * Math.cos(a + w), r0 * Math.sin(a + w)]].map(function (q) { return PT(q[0], q[1]); }); polyPath(ctx, P); ctx.fillStyle = col; ctx.fill(); }
    VZ.loop(host, function () {
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 380, 330);
      var ls = layers(), H = 60 * Math.cos(st.tilt); ty = topY - H / 2 + 20;
      var outer = ls[0][2], i, a;
      ctx.fillStyle = V3.shade(outer, 0.6); ctx.beginPath(); ctx.ellipse(cx, ty + H, RX, RX * Math.sin(st.tilt), 0, 0, Math.PI); ctx.lineTo(cx - RX, ty); ctx.ellipse(cx, ty, RX, RX * Math.sin(st.tilt), 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
      ls.forEach(function (l, k) { disc(l[1], l[2], k === st.sel ? '#ffffff' : '#00000044', k === st.sel ? 3 : 1); });
      if (st.organ === 'root') {
        var dic = st.typ === 'dicot', n = st.arms, r0 = dic ? 0.02 : 0.2;
        if (!dic) disc(0.18, '#fde68a', '#a16207', 1);
        for (i = 0; i < n; i++) {
          a = i * 6.2832 / n + 0.2; wedge(a, r0, 0.38, dic ? 0.22 : 0.12, '#ef4444');
          var tp = PT(0.37 * Math.cos(a), 0.37 * Math.sin(a)), ip = PT((r0 + 0.1) * Math.cos(a), (r0 + 0.1) * Math.sin(a));
          ctx.fillStyle = '#fecaca'; ctx.beginPath(); ctx.arc(tp[0], tp[1], 2.6, 0, 7); ctx.fill();
          ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.arc(ip[0], ip[1], 4.2, 0, 7); ctx.fill();
          var b = a + 3.1416 / n; dot(0.33 * Math.cos(b), 0.33 * Math.sin(b), dic ? 0.07 : 0.045, '#60a5fa');
        }
        for (i = 0; i < 16; i++) { a = i / 16 * 6.2832; var p1 = PT(Math.cos(a), Math.sin(a)), p2 = PT(1.13 * Math.cos(a), 1.13 * Math.sin(a)); ctx.strokeStyle = '#fbcfe8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); }
        for (i = 0; i < 22; i++) { a = i / 22 * 6.2832; var q = PT(0.52 * Math.cos(a), 0.52 * Math.sin(a)); ctx.fillStyle = '#052e16'; ctx.fillRect(q[0] - 1.5, q[1] - 1.5, 3, 3); }
      } else if (st.typ === 'dicot') {
        disc(0.3, '#fef3c7', '#a16207', 1);
        for (i = 0; i < 12; i++) {
          a = i * 6.2832 / 12; var ca = Math.cos(a), sa = Math.sin(a);
          dot(0.5 * ca, 0.5 * sa, 0.05, '#ef4444'); dot(0.4 * ca, 0.4 * sa, 0.028, '#fecaca');
          dot(0.555 * ca, 0.555 * sa, 0.026, '#ec4899'); dot(0.585 * ca, 0.585 * sa, 0.045, '#60a5fa');
          var pp = PT(0.645 * ca, 0.645 * sa); ctx.fillStyle = '#9d174d'; ctx.fillRect(pp[0] - 3, pp[1] - 1.5, 6, 3);
        }
      } else {
        for (i = 0; i < 34; i++) {
          var rr = 0.84 * Math.sqrt((i + 0.5) / 34), aa = i * 2.39996, sz = 0.03 + 0.03 * (1 - rr);
          var x = rr * Math.cos(aa), z = rr * Math.sin(aa);
          dot(x, z, sz + 0.014, '#b45309'); dot(x, z - sz * 0.1, sz * 0.5, '#ef4444'); dot(x, z + sz * 0.6, sz * 0.45, '#60a5fa');
        }
      }
      ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('drag = rotate · slider = layer chuno', 10, 322);
      ctx.fillStyle = TXT; ctx.font = '700 12px sans-serif'; ctx.fillText((st.typ === 'dicot' ? 'DICOT ' : 'MONOCOT ') + st.organ.toUpperCase() + ' (T.S.)', 10, 20);
    });
    sync();
  }

  /* ---------- 7. Leaf T.S. + bulliform cells (water stress) ---------- */
  function mountLeaf(host) {
    var cv = VZ.canvas(host, 380, 270), ctx = cv.ctx, kind = 'mono', stress = 0.0;
    var row = VZ.row(); host.appendChild(row);
    row.appendChild(VZ.btn('🍃 Dorsiventral (dicot)', function () { kind = 'dicot'; }));
    row.appendChild(VZ.btn('🌾 Isobilateral (grass)', function () { kind = 'mono'; }));
    var r2 = VZ.row(); host.appendChild(r2); r2.appendChild(VZ.lab('Water stress:')); r2.appendChild(VZ.slider(0, 1, 0.01, 0, function (v) { stress = v; }));
    var box = info(host);
    function M(x, y, kk) { if (kk < 1e-5) return [190 + x, 175 - y]; var R = 1 / kk, th = kk * x; return [190 + (R - y) * Math.sin(th), 175 - (R - (R - y) * Math.cos(th))]; }
    function quad(x0, y0, x1, y1, kk, fill, stroke) { var pts = [], i, N = 8; for (i = 0; i <= N; i++) pts.push(M(x0 + (x1 - x0) * i / N, y0, kk)); for (i = N; i >= 0; i--) pts.push(M(x0 + (x1 - x0) * i / N, y1, kk)); polyPath(ctx, pts); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.8; ctx.stroke(); } }
    function blob(x, y, r, kk, fill, stroke) { var p = M(x, y, kk); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.8; ctx.stroke(); } }
    function bundle(x, kk, r) { blob(x, 30, r, kk, '#34d399', '#065f46'); blob(x, 30 + r * 0.35, r * 0.42, kk, '#ef4444'); blob(x, 30 - r * 0.4, r * 0.38, kk, '#60a5fa'); }
    function stoma(x, y, kk, open) { var g = 2 + 3.5 * open; blob(x - g, y, 3.4, kk, '#166534'); blob(x + g, y, 3.4, kk, '#166534'); }
    VZ.loop(host, function () {
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 380, 270);
      var kk = kind === 'mono' ? 0.0105 * stress : 0, i, x;
      quad(-150, 0, 150, 6, kk, '#f9a8d4', '#9d174d'); quad(-150, 54, 150, 60, kk, '#f9a8d4', '#9d174d');
      quad(-150, -2, 150, 0, kk, '#fde68a'); quad(-150, 60, 150, 62, kk, '#fde68a');
      if (kind === 'dicot') {
        for (x = -148; x < 148; x += 9) quad(x, 32, x + 8, 54, kk, '#4ade80', '#166534');
        for (x = -144; x < 148; x += 17) { blob(x, 14, 6.5, kk, '#bbf7d0', '#166534'); blob(x + 8, 24, 6.5, kk, '#bbf7d0', '#166534'); }
        bundle(0, kk, 15); stoma(-84, 3, kk, 1 - stress); stoma(62, 3, kk, 1 - stress);
      } else {
        for (x = -144; x < 148; x += 14) for (var y = 12; y < 52; y += 13) blob(x + (y % 2) * 7, y, 6, kk, '#d9f99d', '#4d7c0f');
        [-100, 0, 100].forEach(function (bx) { bundle(bx, kk, 14); var h = 5 + 13 * (1 - 0.9 * stress); [-13, 0, 13].forEach(function (o) { quad(bx + o - 6, 60 - h, bx + o + 6, 60, kk, '#e0f2fe', '#0369a1'); }); });
        stoma(-60, 3, kk, 1 - stress); stoma(55, 3, kk, 1 - stress); stoma(-130, 57, kk, 1 - stress); stoma(35, 57, kk, 1 - stress);
      }
      var lab = function (t, y, c) { ctx.fillStyle = c || TXT; ctx.font = '11px sans-serif'; ctx.fillText(t, 8, y); };
      lab(kind === 'dicot' ? 'DORSIVENTRAL (dicot) leaf' : 'ISOBILATERAL (monocot / grass) leaf', 18, '#fbbf24');
      lab('adaxial = upper (palisade side)', 40, MUT); lab('abaxial = lower', 255, MUT);
      if (kind === 'dicot') { lab('palisade (vertical, adaxial)', 58, '#86efac'); lab('spongy (round, loose, air cavities)', 76, '#bbf7d0'); lab('more stomata abaxial', 238, '#86efac'); }
      else { lab('bulliform cells (adaxial, along veins)', 58, '#7dd3fc'); lab('no palisade/spongy · stomata both sides', 76, '#d9f99d'); }
      box.innerHTML = fmt(kind === 'mono' ? (stress < 0.25 ? 'Paani kaafi: bulliform cells **turgid** → leaf **khuli**, transpiration chalu.' : stress < 0.7 ? 'Stress badh raha hai: bulliform cells **sikud rahe** → leaf curl hone lagi.' : '**Water stress**: bulliform cells **flaccid** → leaf **andar ki taraf curl** → exposed surface kam → **water loss minimum**. (NEET 2019, 2020, 2026)') : 'Dicot leaf me **bulliform cells nahi** — curl nahi hota. Stress me stomata band hote hain [Extra]. Mesophyll = **palisade (adaxial) + spongy (abaxial)**; bundle **bundle sheath** se ghera.');
    });
  }

  /* ---------- 8. Secondary growth stage animator ---------- */
  function mountSecGrow(host) {
    var cv = VZ.canvas(host, 460, 340), ctx = cv.ctx, stage = 1, yrs = 3;
    var NAMES = ['① Primary structure', '② Intrafascicular cambium', '③ Complete cambial ring', '④ Cambium active', '⑤ Cork cambium → periderm', '⑥ Old tree: heartwood/sapwood'];
    var row = VZ.row(); host.appendChild(row);
    NAMES.forEach(function (n, i) { row.appendChild(VZ.btn(n, function () { stage = i + 1; if (stage >= 4 && yrs < 2) yrs = 3; sl.value = yrs; upd(); })); });
    var r2 = VZ.row(); host.appendChild(r2); r2.appendChild(VZ.lab('Saal (years):')); var sl = VZ.slider(1, 10, 1, 3, function (v) { yrs = v; upd(); }); r2.appendChild(sl);
    var box = info(host);
    function ring(cx, cy, r0, r1, col, op) { if (r1 <= r0) return; ctx.globalAlpha = op == null ? 1 : op; ctx.beginPath(); ctx.arc(cx, cy, r1, 0, 7); ctx.arc(cx, cy, Math.max(0, r0), 0, 7, true); ctx.fillStyle = col; ctx.fill('evenodd'); ctx.globalAlpha = 1; }
    function lbl(t, rmid, idx, cx, cy) { var y = 26 + idx * 24; ctx.strokeStyle = 'rgba(226,232,240,.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx + rmid * 0.7, cy - rmid * 0.7); ctx.lineTo(318, y - 4); ctx.stroke(); ctx.fillStyle = TXT; ctx.font = '11px sans-serif'; ctx.fillText(t, 322, y); }
    function upd() {
      var T = ['Young dicot stem: bundles **ring** me; har bundle me **phloem (bahar), xylem (andar)**; cambium abhi nahi.',
        'Har bundle me xylem-phloem ke beech **intrafascicular cambium** (primary meristem).',
        'Medullary-ray cells meristematic → **interfascicular cambium**; dono mil kar **continuous cambial ring**.',
        yrs + ' saal: cambium **andar zyada** active → **secondary xylem > secondary phloem**; **primary phloem crushed**; primary xylem centre ke paas intact. Har saal = **spring (light, wide vessels) + autumn (dark, narrow)** = ek **annual ring**.',
        'Girth badhne se epidermis + cortex tootte hain → cortex me **cork cambium (phellogen)** → bahar **phellem (cork)**, andar **phelloderm**; **lenticel** = gas exchange. Ye teeno = **periderm**; cambium ke bahar sab = **bark**.',
        'Purane rings (centre) → **heartwood**: dark, dead, tannin/resin, **sirf support**. Bahar ke rings → **sapwood**: light, **water conduct**.'];
      box.innerHTML = fmt(T[stage - 1]);
    }
    function draw() {
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 460, 340);
      var cx = 150, cy = 170, i, a;
      ctx.fillStyle = '#fbbf24'; ctx.font = '700 12px sans-serif'; ctx.fillText(NAMES[stage - 1], 8, 16);
      if (stage <= 3) {
        ring(cx, cy, 0, 128, '#16a34a'); ring(cx, cy, 0, 124, '#86efac'); ring(cx, cy, 0, 62, '#fde68a');
        for (i = 0; i < 12; i++) {
          a = i / 12 * 6.2832; var c = Math.cos(a), s = Math.sin(a);
          ctx.save(); ctx.translate(cx + 74 * c, cy + 74 * s); ctx.rotate(a);
          ctx.fillStyle = '#ef4444'; ctx.fillRect(-9, -9, 15, 18); ctx.fillStyle = '#60a5fa'; ctx.fillRect(8, -9, 15, 18);
          if (stage === 2) { ctx.fillStyle = '#ec4899'; ctx.fillRect(6, -9, 3, 18); }
          ctx.restore();
        }
        if (stage === 3) { ring(cx, cy, 79, 82.5, '#ec4899'); }
        if (stage === 2) lbl('intrafascicular cambium', 82, 3, cx, cy);
        if (stage === 3) { lbl('interfascicular cambium', 82, 3, cx, cy); lbl('complete cambial ring', 82, 4, cx, cy); }
        lbl('epidermis', 126, 0, cx, cy); lbl('cortex', 100, 1, cx, cy); lbl('phloem / xylem', 82, 2, cx, cy); lbl('pith', 40, 5, cx, cy);
      } else {
        var rp = 22, rpx = rp + 7, rc = rpx + yrs * 9, sp = 4 + yrs * 1.6, cr = stage >= 5 ? 9 : 20;
        var cork = stage >= 5 ? 5 + yrs * 0.6 : 0, pd = stage >= 5 ? 5 : 0, pg = stage >= 5 ? 2.5 : 0;
        var total = rc + sp + 3 + cr + pd + pg + cork + (stage >= 5 ? 0 : 4);
        var k = Math.min(1, 140 / total), R = function (v) { return v * k; };
        var rPh = rc + sp, rCr = rPh + 3, rCx = rCr + cr, r = rCx;
        if (stage >= 5) {
          var rPd = rCx + pd, rPg = rPd + pg, rCk = rPg + cork;
          ring(cx, cy, 0, R(rCk), '#78350f'); ring(cx, cy, 0, R(rPg), '#f43f5e'); ring(cx, cy, 0, R(rPd), '#34d399'); r = rCx;
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(cx + R(rPg) * 0.86, cy - R(rPg) * 0.5); ctx.lineTo(cx + R(rCk + 2) * 0.86 + 2, cy - R(rCk + 2) * 0.5 - 3); ctx.lineTo(cx + R(rCk + 2) * 0.86 + 7, cy - R(rCk + 2) * 0.5 + 6); ctx.lineTo(cx + R(rPg) * 0.86 + 3, cy - R(rPg) * 0.5 + 6); ctx.fill();
        } else { ring(cx, cy, 0, R(rCx + 4), '#16a34a'); }
        ring(cx, cy, 0, R(rCx), '#86efac'); ring(cx, cy, 0, R(rCr), '#1e3a8a'); ring(cx, cy, 0, R(rPh), '#60a5fa'); ring(cx, cy, 0, R(rc), '#ec4899');
        ring(cx, cy, 0, R(rc - 1.5), '#fdba74');
        var heart = stage === 6 ? Math.max(0, yrs - 3) : 0;
        for (i = yrs - 1; i >= 0; i--) {
          var a0 = rpx + i * 9, hw = i < heart;
          ring(cx, cy, 0, R(a0 + 9), hw ? '#7c2d12' : '#c2410c'); ring(cx, cy, 0, R(a0 + 6), hw ? '#9a3412' : '#fed7aa');
        }
        ring(cx, cy, 0, R(rpx), '#ef4444'); ring(cx, cy, 0, R(rp), '#fde68a');
        for (i = 0; i < 12; i++) { a = i / 12 * 6.2832; ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx + R(rpx) * Math.cos(a), cy + R(rpx) * Math.sin(a)); ctx.lineTo(cx + R(rc) * Math.cos(a), cy + R(rc) * Math.sin(a)); ctx.stroke(); }
        var n = 0;
        if (stage >= 5) { lbl('phellem (cork)', R(rCx + pd + pg + cork / 2) * 0.99, n++, cx, cy); lbl('phellogen', R(rCx + pd + pg / 2), n++, cx, cy); lbl('phelloderm', R(rCx + pd / 2), n++, cx, cy); lbl('lenticel', R(rCx + pd + pg + 1), n++, cx, cy); }
        else lbl('epidermis', R(rCx + 3), n++, cx, cy);
        lbl('cortex', R(rCr + cr / 2), n++, cx, cy); lbl('primary phloem (crushed)', R(rPh + 1.5), n++, cx, cy); lbl('secondary phloem', R(rc + sp / 2), n++, cx, cy); lbl('vascular cambium', R(rc), n++, cx, cy);
        lbl(stage === 6 && heart > 0 ? 'sapwood (light)' : 'secondary xylem', R(rc - 4), n++, cx, cy);
        if (stage === 6 && heart > 0) lbl('heartwood (dark)', R(rpx + heart * 4.5), n++, cx, cy);
        lbl('primary xylem', R(rpx - 3), n++, cx, cy); lbl('pith', R(rp / 2), n++, cx, cy);
        ctx.fillStyle = MUT; ctx.font = '11px sans-serif'; ctx.fillText('annual rings: ' + yrs, 8, 330);
      }
    }
    VZ.loop(host, draw); upd();
  }

  /* ---------- 9. 3-D log: annual rings, heartwood/sapwood, bark ---------- */
  function mountLog(host) {
    var cv = VZ.canvas(host, 380, 320), ctx = cv.ctx, age = 8, tilt = 0.85, heart = true;
    var row = VZ.row(); host.appendChild(row);
    row.appendChild(VZ.lab('Age:')); row.appendChild(VZ.slider(2, 14, 1, 8, function (v) { age = v; upd(); }));
    row.appendChild(VZ.lab('Tilt:')); row.appendChild(VZ.slider(0.4, 1.35, 0.01, tilt, function (v) { tilt = v; }));
    row.appendChild(VZ.btn('Heartwood on/off', function () { heart = !heart; upd(); }));
    var box = info(host);
    function upd() { box.innerHTML = fmt('Rings ginne par **' + age + ' annual rings = ' + age + ' saal** (har ring = **spring wood (light, wide vessels) + autumn wood (dark, narrow vessels)**). ' + (heart ? '**Heartwood** (dark, dead, support) centre me; **sapwood** (light, conducts) bahar.' : 'Heartwood hata diya — ab sab **secondary xylem** ek jaisa dikh raha hai.') + ' Bahar: cambium → secondary phloem → cork/bark.'); }
    VZ.loop(host, function () {
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 380, 320);
      var cx = 150, R = 118, sy = Math.sin(tilt), Hh = 120 * Math.cos(tilt) + 14, ty = 110 + (1 - sy) * 20;
      var g = ctx.createLinearGradient(cx - R, 0, cx + R, 0); g.addColorStop(0, '#431407'); g.addColorStop(0.35, '#92400e'); g.addColorStop(1, '#3f1d0b');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, ty + Hh, R, R * sy, 0, 0, Math.PI); ctx.lineTo(cx - R, ty); ctx.ellipse(cx, ty, R, R * sy, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1.5; for (var i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 21, ty + 10 * sy); ctx.lineTo(cx + i * 21 + (i % 2) * 4, ty + Hh + 10 * sy); ctx.stroke(); }
      function disc(r, col) { ctx.beginPath(); ctx.ellipse(cx, ty, r, r * sy, 0, 0, 7); ctx.fillStyle = col; ctx.fill(); }
      disc(R, '#78350f'); disc(R - 7, '#e0f2fe'); disc(R - 12, '#ec4899'); disc(R - 14, '#fdba74');
      var r0 = 7, W = (R - 14 - r0) / age, k, hc = Math.floor(age * 0.55);
      for (k = age; k >= 1; k--) {
        var ro = r0 + k * W, h = heart && k <= hc;
        disc(ro, h ? '#7c2d12' : '#d97706'); disc(ro - W * 0.38, h ? '#9a3412' : '#fde68a');
      }
      disc(r0, '#fef3c7');
      ctx.strokeStyle = 'rgba(255,255,255,.18)'; for (k = 0; k < 14; k++) { var a = k / 14 * 6.2832; ctx.beginPath(); ctx.moveTo(cx + r0 * Math.cos(a), ty + r0 * Math.sin(a) * sy); ctx.lineTo(cx + (R - 15) * Math.cos(a), ty + (R - 15) * Math.sin(a) * sy); ctx.stroke(); }
      ctx.fillStyle = TXT; ctx.font = '11px sans-serif';
      var labs = [['cork / bark', R - 2, '#fdba74'], ['sec. phloem', R - 9, '#bfdbfe'], ['cambium', R - 13, '#fbcfe8'], [heart ? 'sapwood' : 'sec. xylem', (R - 14 + r0 + hc * W) / 2 + 22, '#fde68a']];
      if (heart) labs.push(['heartwood', r0 + hc * W / 2, '#fca5a5']);
      labs.forEach(function (l, i2) { var ang = -0.95 + i2 * 0.0, px = cx + l[1] * Math.cos(ang), py = ty + l[1] * Math.sin(ang) * sy, lx = 300, ly = 26 + i2 * 22; ctx.strokeStyle = 'rgba(226,232,240,.5)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lx - 4, ly - 4); ctx.stroke(); ctx.fillStyle = l[2]; ctx.beginPath(); ctx.arc(px, py, 2.5, 0, 7); ctx.fill(); ctx.font = '11px sans-serif'; ctx.fillText(l[0], lx, ly); });
      ctx.fillStyle = MUT; ctx.fillText('ring count = age: ' + age, 8, 308);
    });
    upd();
  }

  /* ---------- 10. Identify-the-section game ---------- */
  function mountIdentify(host) {
    var DB = {
      'Dicot root': ['Radial bundles with exarch xylem', '2–4 xylem patches (diarch–tetrarch)', 'Pith small / inconspicuous', 'Epiblema with unicellular root hairs', 'Endodermis with Casparian strips (suberin)', 'Pericycle gives lateral roots + vascular cambium', 'Conjunctive tissue between xylem and phloem', 'Cambium ring develops later (secondary growth)'],
      'Monocot root': ['Radial bundles with exarch xylem', 'More than 6 xylem patches (polyarch)', 'Large, well-developed pith', 'Endodermis with Casparian strips', 'Epiblema with root hairs', 'No secondary growth (no cambium)'],
      'Dicot stem': ['Vascular bundles in a ring', 'Conjoint, open, endarch protoxylem', 'Hypodermis of collenchyma', 'Endodermis = starch sheath', 'Pericycle: semi-lunar sclerenchyma above phloem', 'Medullary rays between bundles', 'Large central pith with intercellular spaces', 'Cortex with 3 sub-zones'],
      'Monocot stem': ['Scattered vascular bundles', 'Conjoint, closed bundles', 'Sclerenchymatous bundle sheath round each bundle', 'Sclerenchymatous hypodermis', 'Phloem parenchyma absent', 'Water-containing cavities in bundles', 'Ground tissue undifferentiated, conspicuous', 'Peripheral bundles smaller than central ones'],
      'Dorsiventral (dicot) leaf': ['Palisade + spongy parenchyma present', 'Palisade is adaxial, vertically elongated', 'More stomata on abaxial epidermis', 'Reticulate venation; bundle size varies with vein', 'Bundles ghere hain thick-walled bundle sheath se', 'Adaxial epidermis may lack stomata'],
      'Isobilateral (monocot) leaf': ['Stomata on both surfaces', 'Mesophyll NOT differentiated into palisade/spongy', 'Bulliform cells on adaxial epidermis along veins', 'Parallel venation; bundles near-similar in size', 'Leaf curls inward under water stress'],
      'Woody dicot stem (secondary growth)': ['Alternate spring + autumn wood = annual rings', 'Complete vascular cambium ring', 'Secondary xylem more than secondary phloem', 'Primary phloem crushed; primary xylem near centre', 'Periderm + lenticels on outside', 'Dark heartwood and light sapwood']
    };
    var names = Object.keys(DB), cur, score = 0, tot = 0, streak = 0, done;
    var q = VZ.h('div', 'padding:10px 12px;border-radius:10px;background:rgba(var(--c),.10);border:1px solid rgba(var(--c),.35);font-size:13px;line-height:1.75');
    var opts = VZ.row(), res = VZ.h('div', 'margin-top:6px;font-weight:700;font-size:13px;line-height:1.7'), sc = VZ.lab('');
    host.appendChild(q); host.appendChild(opts); host.appendChild(res); host.appendChild(sc);
    function next() {
      done = false; cur = names[VZ.rnd(names.length)]; var cl = DB[cur].slice().sort(function () { return Math.random() - 0.5; }).slice(0, 3);
      q.innerHTML = '<b>🔍 T.S. ke clues:</b><br>' + cl.map(function (c) { return '• ' + c; }).join('<br>'); res.innerHTML = '';
      opts.innerHTML = ''; names.forEach(function (n) { opts.appendChild(VZ.btn(n, function () { pick(n); })); });
      var nb = VZ.btn('➡️ Next', next, '245,158,11'); opts.appendChild(nb); upd();
    }
    function pick(n) {
      if (done) return; done = true; tot++;
      if (n === cur) { score++; streak++; res.innerHTML = '✅ Sahi — <b>' + cur + '</b>'; } else { streak = 0; res.innerHTML = '❌ Sahi answer: <b>' + cur + '</b>'; }
      res.innerHTML += '<div style="font-weight:400;font-size:12px;color:var(--muted);margin-top:4px">Saare features: ' + DB[cur].join(' · ') + '</div>'; upd();
    }
    function upd() { sc.textContent = 'Score ' + score + '/' + tot + ' · streak ' + streak; }
    next();
  }

  /* ---------- 11. Casparian strip — water pathway ---------- */
  function mountCasparian(host) {
    var cv = VZ.canvas(host, 380, 250), ctx = cv.ctx, on = true, ps = [], got = 0, sel = 0, tick = 0;
    var row = VZ.row(); host.appendChild(row);
    var b = VZ.btn('Casparian strip: ON', function () { on = !on; b.textContent = 'Casparian strip: ' + (on ? 'ON' : 'OFF'); ps = []; got = 0; sel = 0; }); row.appendChild(b);
    var box = info(host);
    var cols = [30, 82, 134, 186, 238, 290], names = ['epiblema', 'cortex', 'cortex', 'cortex', 'endodermis', 'peri/xylem'], W = 50, ROW = 42, y0 = 44, EC = 238;
    VZ.loop(host, function () {
      ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, 380, 250); tick++;
      var r, c;
      for (c = 0; c < 6; c++) for (r = 0; r < 4; r++) {
        ctx.fillStyle = c === 4 ? '#bbf7d0' : c === 5 ? '#fef9c3' : '#dcfce7'; ctx.strokeStyle = '#166534'; ctx.lineWidth = 2; ctx.fillRect(cols[c] + 2, y0 + r * ROW + 2, W - 4, ROW - 4); ctx.strokeRect(cols[c] + 2, y0 + r * ROW + 2, W - 4, ROW - 4);
        if (c === 4 && on) { ctx.fillStyle = '#7c2d12'; ctx.fillRect(cols[4] - 1, y0 + r * ROW - 2, 6, ROW + 4); }
      }
      ctx.fillStyle = TXT; ctx.font = '10px sans-serif'; ctx.textAlign = 'center'; for (c = 0; c < 6; c++) ctx.fillText(names[c], cols[c] + W / 2, 34); ctx.textAlign = 'left';
      ctx.fillStyle = '#7c2d12'; if (on) ctx.fillText('■ Casparian strip (suberin) — apoplast block', 10, 232);
      if (tick % 14 === 0 && ps.length < 26) { var kk = 1 + VZ.rnd(3); ps.push({ x: 8, k: kk, y: y0 + ROW * kk, m: 'apo', f: 0 }); }
      ps.forEach(function (p) {
        if (p.m === 'apo') {
          p.x += 1.6;
          if (on && p.x >= cols[4] - 3) { p.m = 'sym'; p.f = 14; p.y = y0 + ROW * p.k + ROW / 2; sel++; }
        } else p.x += 1.5;
        if (p.x > cols[5] + W) { p.dead = true; got++; }
        ctx.fillStyle = p.m === 'apo' ? '#38bdf8' : '#22c55e'; ctx.beginPath(); ctx.arc(p.x, p.y, 3.4, 0, 7); ctx.fill();
        if (p.f > 0) { p.f--; ctx.strokeStyle = '#f87171'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 3.4 + (14 - p.f), 0, 7); ctx.stroke(); }
      });
      ps = ps.filter(function (p) { return !p.dead; });
      ctx.fillStyle = '#38bdf8'; ctx.fillText('● apoplast (cell wall path)', 10, 18); ctx.fillStyle = '#22c55e'; ctx.fillText('● symplast (cytoplasm path)', 170, 18);
      box.innerHTML = fmt(on ? 'Casparian strip **ON**: apoplast (blue) endodermis par **ruk jata** hai (suberin = water-impermeable) → paani **cell ke andar (symplast, green)** se guzarta hai → **selective** entry xylem me. Selective count: ' + sel : 'Casparian strip **OFF**: paani cell walls se seedha xylem tak — **koi filter nahi**. (Isliye NCERT: endodermis ki **tangential + radial walls** par suberin.)');
    });
  }

  var VIZ_META = [
    { id: 'meristem', t: 'Meristem map — kaun sa meristem kahan?', c: '34,197,94', desc: 'Plant ke 🟠 dots tap karo: shoot/root apical, axillary bud, intercalary (grass), vascular cambium, cork cambium. Primary vs secondary + kya banata hai.', mount: mountMeristem },
    { id: 'cells', t: 'Cell lab — parenchyma → sieve tube + Mystery cell', c: '245,158,11', desc: '7 tissues ka cell-level drawing (wall, lumen, living/dead). Neeche “Mystery cell” me clues se tissue pehchano.', mount: mountCells },
    { id: 'endexo', t: 'Endarch vs Exarch — protoxylem kahan?', c: '56,189,248', desc: 'Stem/Root toggle + time slider: protoxylem (pehle) vs metaxylem (baad me) ki position aur maturation ki direction.', mount: mountEndExo },
    { id: 'stoma', t: 'Stomata — bean vs dumb-bell guard cells, turgor', c: '34,197,94', desc: 'Turgor slider se pore khulta/band hota hai; thick inner wall, thin outer wall; grass me dumb-bell.', mount: mountStoma },
    { id: 'bundle3d', t: '3-D vascular bundles — radial · conjoint open · conjoint closed', c: '168,85,247', desc: 'Drag karke rotate karo: radial (root), open (cambium, dicot stem), closed (sheath, monocot stem).', mount: mountBundle3D },
    { id: 'organ', t: '3-D T.S. explorer — root / stem × dicot / monocot', c: '16,185,129', desc: 'Layer slider se epiblema/cortex/endodermis/pericycle/stele (ya stem ke layers) chuno; xylem arms badlo (diarch → polyarch). Drag = rotate.', mount: mountOrgan },
    { id: 'leaf', t: 'Leaf T.S. — dorsiventral vs isobilateral + bulliform cells', c: '34,197,94', desc: 'Water-stress slider: grass leaf me bulliform cells flaccid → leaf andar curl. Dicot me palisade + spongy.', mount: mountLeaf },
    { id: 'secgrow', t: 'Secondary growth animator — cambial ring se bark tak', c: '244,63,94', desc: '6 stages: primary → intrafascicular → complete ring → wood/bast (years slider) → periderm + lenticel → heartwood/sapwood.', mount: mountSecGrow },
    { id: 'log3d', t: '3-D log — annual rings, heartwood, sapwood, bark', c: '180,83,9', desc: 'Age slider se rings ki ginti; heartwood on/off; tilt se 3-D look.', mount: mountLog },
    { id: 'identify', t: 'Identify the section — NEET game', c: '236,72,153', desc: '3 clues se T.S. pehchano (dicot/monocot × root/stem/leaf + secondary growth). Streak banao.', mount: mountIdentify },
    { id: 'casparian', t: 'Casparian strip — apoplast vs symplast', c: '56,189,248', desc: 'Strip ON/OFF karke dekho: endodermis par apoplast block, paani symplast se selectively xylem me.', mount: mountCasparian }
  ];
  CH.viz = VIZ_META;

  window.NCERT_CHAPTERS.push(CH);
})();
