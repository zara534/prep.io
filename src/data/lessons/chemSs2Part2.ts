import { TopicLesson } from './types';

export const CHEM_SS2_PART_2: TopicLesson[] = [
  {
    topicId: '1-2-7',
    readMinutes: 11,
    diagramId: 'electrolysis-cell',
    definitions: [
      {
        term: 'Electrolysis',
        definition:
          'The chemical decomposition of an electrolyte (a molten or aqueous ionic compound) brought about by the passage of direct electric current (DC) through it.',
      },
      {
        term: 'Electrolyte vs Non-Electrolyte',
        definition:
          'An electrolyte is a compound that conducts electricity in molten or aqueous state via mobile ions and undergoes decomposition (strong electrolytes ionise completely: NaCl, H₂SO₄, NaOH; weak electrolytes ionise partially: CH₃COOH, NH₃(aq), pure H₂O); a non-electrolyte contains only neutral molecules and does not conduct (sugar, ethanol, kerosene).',
      },
      {
        term: 'Cathode vs Anode',
        definition:
          'In an electrolytic cell, the CATHODE is the negative electrode where cations migrate and Reduction (electron gain) occurs; the ANODE is the positive electrode where anions migrate and Oxidation (electron loss) occurs.',
      },
      {
        term: 'Faraday’s First & Second Laws of Electrolysis',
        definition:
          'First Law: The mass (m) of a substance liberated or dissolved at an electrode is directly proportional to the quantity of electricity (Q = I × t) passed (m ∝ Q). Second Law: When the same quantity of electricity passes through different electrolytes, the masses liberated are proportional to their chemical equivalents (Molar mass ÷ ion charge).',
      },
    ],
    bigIdea:
      'Electrolysis uses DC electrical energy to force non-spontaneous chemical changes. Remember two golden anchors: OIL RIG still holds (Anode = Oxidation, Cathode = Reduction — AN OX, RED CAT!), and when ions compete in water, three factors decide who gets discharged first.',
    sections: [
      {
        title: '1. Three Rules for Selective Discharge of Competing Ions',
        paragraphs: [
          'Use the Electrolytic Cell Switcher above to test all four WAEC setups! In aqueous solutions, water supplies trace H⁺ and OH⁻ ions alongside the dissolved salt ions. Three rules decide which ion discharges first:',
        ],
        bullets: [
          {
            label: '1) Position in the Electrochemical Series (Top Rule)',
            detail: 'Ions LOWER in the discharge ladder require less electrical energy and discharge preferentially! Cations easiest to discharge: Au⁺ > Ag⁺ > Cu²⁺ > H⁺ > Pb²⁺ > Zn²⁺ > Mg²⁺ > Na⁺ > K⁺ (so Na⁺, K⁺, Ca²⁺ NEVER discharge in water!). Anions easiest: OH⁻ > I⁻ > Br⁻ > Cl⁻ > NO₃⁻ > SO₄²⁻.',
          },
          {
            label: '2) Concentration of the Ion',
            detail: 'High concentration lets halide ions (Cl⁻, Br⁻, I⁻) beat OH⁻! Dilute NaCl evolves O₂ at the anode (OH⁻ wins), whereas Concentrated NaCl (Brine) evolves Cl₂! Note: concentrated SO₄²⁻ and NO₃⁻ NEVER beat OH⁻!',
          },
          {
            label: '3) Nature of the Electrode (Inert vs Active)',
            detail: 'Carbon (graphite) and Platinum are inert spectators. Active Copper anodes in CuSO₄(aq) dissolve directly (Cu → Cu²⁺ + 2e⁻) rather than letting OH⁻ or SO₄²⁻ discharge!',
          },
        ],
        table: {
          headers: ['Electrolyte & Electrodes', 'Cathode Product (−)', 'Anode Product (+) & Solution Change'],
          rows: [
            ['Molten PbBr₂ or Molten NaCl (Carbon)', 'Pb(l) or Na(l) silvery metal', 'Br₂(g) brown fumes or Cl₂(g)'],
            ['Conc. NaCl(aq) Brine (Carbon)', 'H₂(g) (H⁺ beats Na⁺)', 'Cl₂(g) (high [Cl⁻] beats OH⁻); solution turns NaOH(aq) alkaline!'],
            ['Dilute H₂SO₄ (Platinum)', '2 vols H₂(g)', '1 vol O₂(g) (OH⁻ beats SO₄²⁻); acid gets more concentrated!'],
            ['CuSO₄(aq) with Copper electrodes', 'Pure pink Cu plated', 'Active Cu anode dissolves (Cu → Cu²⁺ + 2e⁻); blue colour stays CONSTANT!'],
          ],
        },
      },
      {
        title: '2. Worked Faraday’s 1st & 2nd Law Calculations',
        paragraphs: [
          'Remember 1 mole of electrons carries 1 Faraday = 96,500 Coulombs (C). Always link Q = I × t to balanced electrode half-equations:',
        ],
        bullets: [
          {
            label: 'Faraday 1st Law Worked Example',
            detail: 'Pass 2.0 A for 965 s through CuSO₄(aq) (Cu = 63.5, 1F = 96,500 C). Charge Q = 2.0 × 965 = 1,930 C ⇒ F passed = 1,930 ÷ 96,500 = 0.020 F. Since Cu²⁺ + 2e⁻ → Cu needs 2F per mol, moles Cu = 0.020 ÷ 2 = 0.010 mol ⇒ mass = 0.010 × 63.5 = 0.635 g!',
          },
          {
            label: 'Faraday 2nd Law (Cells Connected in Series)',
            detail: 'Same Q deposits 10.8 g Ag (Ag = 108) and some Cu (Cu = 64) in series. Moles Ag = 10.8 ÷ 108 = 0.10 mol (0.10 F since Ag⁺ is univalent). Same 0.10 F deposits 0.10 ÷ 2 = 0.05 mol Cu (Cu²⁺ divalent) ⇒ mass Cu = 0.05 × 64 = 3.2 g!',
          },
        ],
        equation: 'Q = I × t (Coulombs)   |   1 Faraday (F) = 96,500 C mol⁻¹   |   m = (Q × M) / (n × 96,500)',
      },
      {
        title: '3. Industrial Applications: Extraction, Electroplating & Refining',
        paragraphs: [
          'Electrolysis powers three huge industrial processes that chemical reduction with carbon cannot perform:',
        ],
        bullets: [
          {
            label: 'Extraction of Reactive Metals',
            detail: 'Very reactive metals above zinc (Na from molten NaCl + CaCl₂ in Downs Cell; Al from molten Al₂O₃ in cryolite via Hall–Héroult cell) require electrolytic reduction.',
          },
          {
            label: 'Electroplating (Anti-Corrosion & Decoration)',
            detail: 'Make the clean object to be coated the CATHODE (−), a bar of the plating metal (Ag, Au, Cr, Ni) the ANODE (+), and a salt of that plating metal the electrolyte, using steady low DC current for smooth adhesion.',
          },
          {
            label: 'Electro-Refining Blister Copper',
            detail: 'Impure copper slab = ANODE (dissolves), pure thin copper sheet = CATHODE (99.99% pure Cu deposits), CuSO₄(aq) = electrolyte. Precious unreactive impurities (Ag, Au, Pt) sink intact as valuable anode mud!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Essential Electrolysis Mnemonics',
          body: 'AN OX & RED CAT: Anode = Oxidation (always!), Cathode = Reduction (always!). And in Electroplating or Copper Refining, the pure product or object you want COATED MUST always be the CATHODE!',
        },
      },
    ],
    examTraps: [
      'Aqueous NaCl gives H₂ at cathode and Cl₂ (if brine) or O₂ (if dilute) at anode — NEVER sodium metal! Sodium only deposits from MOLTEN NaCl.',
      'When electrolysing CuSO₄(aq) with Copper electrodes, the blue colour stays constant because every Cu atom oxidised at the anode replaces one Cu²⁺ reduced at the cathode.',
      '1 mole of univalent metal (Ag⁺, Na⁺) needs 1 Faraday (96,500 C); 1 mole of divalent metal (Cu²⁺, Mg²⁺) needs 2 Faradays (193,000 C); 1 mole of Al³⁺ needs 3 Faradays!',
    ],
    recap: [
      'Cations migrate to negative Cathode (reduction); Anions migrate to positive Anode (oxidation).',
      'Selective discharge depends on electrochemical series position, concentration, and electrode activity.',
      'Faraday’s Laws: Q = I × t; m = (I × t × M) ÷ (n × 96,500).',
      'Electroplating puts the target object at the CATHODE and the coating metal at the ANODE.',
    ],
    quiz: [
      {
        id: '1-2-7-q1',
        question: 'During the electrolysis of concentrated aqueous sodium chloride (brine) using inert carbon electrodes, what are the products at the cathode and anode respectively?',
        options: [
          'Sodium and Chlorine',
          'Hydrogen and Chlorine',
          'Hydrogen and Oxygen',
          'Sodium and Oxygen',
        ],
        correctIndex: 1,
        explanation: 'At the cathode, H⁺ discharges preferentially over Na⁺ to give H₂; at the anode, high [Cl⁻] causes Cl⁻ to discharge over OH⁻ giving Cl₂.',
      },
      {
        id: '1-2-7-q2',
        question: 'A current of 5.0 A passes through molten aluminium oxide for 1,930 seconds. What mass of aluminium is deposited at the cathode? (Al = 27, 1 F = 96,500 C)',
        options: ['0.90 g', '2.70 g', '5.40 g', '8.10 g'],
        correctIndex: 0,
        explanation: 'Q = 5.0 × 1,930 = 9,650 C = 0.10 F. Since Al³⁺ + 3e⁻ → Al requires 3 F per mole, moles Al = 0.10 ÷ 3; mass = (0.10/3) × 27 = 0.90 g.',
      },
      {
        id: '1-2-7-q3',
        question: 'What happens to the blue colour and mass of the anode when aqueous CuSO₄ is electrolysed using PURE COPPER electrodes?',
        options: [
          'Blue colour fades rapidly and anode gains mass',
          'Blue colour remains unchanged and the copper anode dissolves (loses mass)',
          'Oxygen bubbles at the anode',
          'Solution becomes strongly acidic H₂SO₄',
        ],
        correctIndex: 1,
        explanation: 'Active Cu anode oxidises (Cu → Cu²⁺ + 2e⁻) at the exact rate Cu²⁺ deposits on the cathode, keeping [Cu²⁺] constant.',
      },
      {
        id: '1-2-7-q4',
        question: 'To electroplate an iron spoon cleanly with metallic silver using AgNO₃(aq), how must the spoon and silver bar be connected?',
        options: [
          'Iron spoon as anode; silver bar as cathode',
          'Iron spoon as cathode; silver bar as anode',
          'Both as anodes',
          'Use alternating current (AC)',
        ],
        correctIndex: 1,
        explanation: 'Ag⁺ ions migrate to and reduce onto the negative cathode (the spoon), while the silver anode replenishes Ag⁺.',
      },
      {
        id: '1-2-7-q5',
        question: 'When the same quantity of electricity passes in series through AgNO₃(aq) and CuSO₄(aq), depositing 10.8 g of Silver (Ag = 108), what mass of Copper (Cu = 64) deposits simultaneously?',
        options: ['3.2 g', '6.4 g', '12.8 g', '32.0 g'],
        correctIndex: 0,
        explanation: '10.8 g Ag = 0.10 mol Ag = 0.10 F passed. Since Cu²⁺ takes 2 F per mole, moles Cu = 0.10 ÷ 2 = 0.05 mol; mass = 0.05 × 64 = 3.2 g.',
      },
      {
        id: '1-2-7-q6',
        question: 'Which substance below is a NON-ELECTROLYTE that conducts zero electric current whether solid, molten, or dissolved in water?',
        options: ['Molten PbBr₂', 'Aqueous KNO₃', 'Aqueous sucrose (sugar)', 'Dilute CH₃COOH'],
        correctIndex: 2,
        explanation: 'Sucrose dissolves as neutral covalent molecules with no mobile ions.',
      },
      {
        id: '1-2-7-q7',
        question: 'During electrolysis of dilute tetraoxosulphate(VI) acid (acidified water) using platinum electrodes, what volume ratio of Hydrogen to Oxygen gases is collected?',
        options: ['1 : 1', '2 : 1 (H₂ : O₂)', '1 : 2 (H₂ : O₂)', '4 : 1'],
        correctIndex: 1,
        explanation: '4H⁺ + 4e⁻ → 2H₂ at cathode while 4OH⁻ → 2H₂O + O₂ + 4e⁻ at anode, giving 2 volumes H₂ to 1 volume O₂.',
      },
      {
        id: '1-2-7-q8',
        question: 'Which anion in dilute aqueous solution is MOST difficult to discharge at an inert anode?',
        options: ['OH⁻', 'I⁻', 'Cl⁻', 'SO₄²⁻'],
        correctIndex: 3,
        explanation: 'SO₄²⁻ and NO₃⁻ sit at the very top of the anion discharge list and never discharge from aqueous solution.',
      },
    ],
  },
  {
    topicId: '1-2-8',
    readMinutes: 9,
    definitions: [
      {
        term: 'Electrochemical (Galvanic / Voltaic) Cell',
        definition:
          'A device that converts chemical energy from a spontaneous redox reaction directly into electrical energy via separated oxidation and reduction half-cells (e.g. Daniell cell, dry Leclanché cell, lead-acid accumulator).',
      },
      {
        term: 'Standard Electrode Potential (E°)',
        definition:
          'The potential difference measured in volts between a half-cell (under 1 mol dm⁻³ ion concentration, 298 K, 1 atm gas pressure) and the Standard Hydrogen Electrode (SHE), assigned E° = 0.00 V.',
      },
      {
        term: 'Salt Bridge',
        definition:
          'An inverted U-tube containing an inert aqueous electrolyte (such as KNO₃ or KCl gel) connecting two half-cells to complete the electrical circuit and maintain electrical neutrality by allowing ion migration without bulk mixing.',
      },
      {
        term: 'Primary vs Secondary Cell',
        definition:
          'A primary cell uses an irreversible redox reaction and cannot be recharged once exhausted (e.g. Leclanché zinc-carbon dry cell); a secondary cell uses a reversible reaction and can be recharged repeatedly by external DC current (e.g. lead-acid car battery, lithium-ion).',
      },
    ],
    bigIdea:
      'Electrolysis forces electricity IN to break compounds apart; an Electrochemical Cell turns that exact principle upside down—letting a spontaneous metal displacement push electrons OUT through a wire to power your torch or car!',
    sections: [
      {
        title: '1. Electrolytic vs Galvanic Cells, Salt Bridge & E°cell Calculations',
        paragraphs: [
          'In the Daniell Cell, Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s), more electropositive Zinc (E° = −0.76 V) releases electrons spontaneously as the negative ANODE (Zn → Zn²⁺ + 2e⁻). Electrons stream externally to Copper (+0.34 V), the positive CATHODE (Cu²⁺ + 2e⁻ → Cu). Thus E°cell = E°(cathode) − E°(anode) = +0.34 − (−0.76) = +1.10 V (spontaneous since E°cell > 0!).',
        ],
        table: {
          headers: ['Feature', 'Electrolytic Cell', 'Electrochemical (Galvanic) Cell'],
          rows: [
            ['Energy conversion', 'Electrical → Chemical (non-spontaneous)', 'Chemical → Electrical (spontaneous)'],
            ['Anode polarity & process', 'POSITIVE (+) · Oxidation occurs here', 'NEGATIVE (−) · Oxidation occurs here'],
            ['Cathode polarity & process', 'NEGATIVE (−) · Reduction occurs here', 'POSITIVE (+) · Reduction occurs here'],
            ['Electron flow', 'Driven by external battery (+ to − via circuit)', 'Spontaneous from Anode (more −ve E°) → Cathode'],
            ['Salt bridge (KNO₃/KCl)', 'Not needed (single cell)', 'Essential: conducts IONS to balance half-cell charges'],
          ],
        },
        equation: 'Cell Notation: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)   |   E°cell = E°(right/cathode) − E°(left/anode)',
      },
      {
        title: '2. Commercial Batteries: Leclanché Dry Cell, Lead-Acid & Fuel Cells',
        paragraphs: [
          'Real-world cells package those exact redox half-reactions into portable primary, rechargeable secondary, or continuous-feed fuel devices:',
        ],
        bullets: [
          {
            label: 'Leclanché Dry Cell (1.5 V Primary)',
            detail: 'Anode (−): Zinc can (Zn → Zn²⁺ + 2e⁻). Electrolyte: Moist NH₄Cl/ZnCl₂ paste. Cathode (+): Carbon rod packed in MnO₂ + graphite. MnO₂ serves as DEPOLARISER, oxidising H₂ gas back to H₂O so insulating bubbles do not kill voltage.',
          },
          {
            label: 'Lead-Acid Accumulator (Secondary Car Battery)',
            detail: 'Pb anode (−) and PbO₂ cathode (+) in ~38% H₂SO₄. Discharge: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄(s) + 2H₂O (both plates coat with white PbSO₄ and acid specific gravity drops). Applying reverse DC recharges both back!',
          },
          {
            label: 'Hydrogen–Oxygen Fuel Cell (Spacecraft & Clean Vehicles)',
            detail: 'Continuously feeds H₂ fuel (anode) and O₂ oxidant (cathode) over porous platinum electrodes: overall 2H₂(g) + O₂(g) → 2H₂O(l). High efficiency (~60–70%) and emits ZERO pollutants—only drinkable pure water!',
          },
        ],
      },
      {
        title: '3. Electrochemical Corrosion (Iron Rusting) & Protection Methods',
        paragraphs: [
          'Iron rusting (hydrated iron(III) oxide, Fe₂O₃·xH₂O) is a tiny unwanted electrochemical cell formed whenever BOTH liquid water AND oxygen contact iron (greatly accelerated by dissolved road salt NaCl or acid rain):',
        ],
        bullets: [
          {
            label: 'Electrochemical Mechanism',
            detail: 'Anodic spot: Fe(s) → Fe²⁺(aq) + 2e⁻. Cathodic spot: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Ions combine and oxidise into flaky reddish-brown rust that flakes off, exposing fresh iron below.',
          },
          {
            label: 'Barrier & Alloy Protection',
            detail: 'Painting, greasing/oiling, electroplating with chromium, or alloying iron with chromium/nickel (stainless steel forms a self-healing passive Cr₂O₃ shield).',
          },
          {
            label: 'Galvanising vs Tin-Plating (Sacrificial Protection)',
            detail: 'Zinc-galvanised iron still stays protected even if deeply scratched because more reactive Zn oxidises sacrificially in place of Fe! Scratched tin-plated iron (tins of food) rusts FASTER because Fe is more reactive than Sn! Ship hulls and buried pipes bolt Magnesium or Zinc sacrificial blocks directly onto steel.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Sign Polarity Flip vs Unchanging Half-Reactions!',
          body: 'In BOTH electrolytic AND galvanic cells, Oxidation ALWAYS occurs at the ANODE and Reduction ALWAYS occurs at the CATHODE! Only the +/− sign swaps: Galvanic Anode is (−) because it pushes out electrons spontaneously; Electrolytic Anode is (+) because the external battery pulls electrons out!',
        },
      },
    ],
    examTraps: [
      'A wider gap in Standard Electrode Potentials (E°) between two half-cells yields a LARGER cell voltage (EMF).',
      'In a Galvanic cell, electrons flow externally from the MORE NEGATIVE E° metal (anode) to the MORE POSITIVE E° metal (cathode), while the salt bridge conducts IONS (never electrons!).',
      'Galvanised iron (Zn-coated) still resists rusting even when scratched because Zinc is more electropositive than Iron (sacrificial anode), whereas scratched tin-plated iron (Sn-coated) rusts FASTER because Iron is more reactive than Tin!',
    ],
    recap: [
      'Galvanic cells convert spontaneous redox energy to electricity; E°cell = E°(cathode) − E°(anode) > 0.',
      'Anode = Oxidation (negative in galvanic cell); Cathode = Reduction (positive in galvanic cell).',
      'Salt bridge (KNO₃/KCl) allows ion flow to preserve electrical neutrality.',
      'Primary (Leclanché dry cell) vs Secondary (Lead-acid rechargeable battery); MnO₂ acts as depolariser in dry cells.',
    ],
    quiz: [
      {
        id: '1-2-8-q1',
        question: 'Given E°(Zn²⁺/Zn) = −0.76 V and E°(Ag⁺/Ag) = +0.80 V, what is the standard EMF (E°cell) of the spontaneous cell Zn(s) | Zn²⁺(aq) || Ag⁺(aq) | Ag(s)?',
        options: ['+0.04 V', '+1.56 V', '−1.56 V', '+0.76 V'],
        correctIndex: 1,
        explanation: 'E°cell = E°(cathode) − E°(anode) = +0.80 − (−0.76) = +1.56 V.',
      },
      {
        id: '1-2-8-q2',
        question: 'What is the main function of the salt bridge (containing KNO₃) in a Daniell electrochemical cell?',
        options: [
          'To conduct electrons between the two beakers',
          'To complete the internal circuit and maintain electrical neutrality via ion migration without mixing solutions',
          'To oxidise copper metal',
          'To supply hydrogen gas',
        ],
        correctIndex: 1,
        explanation: 'Anions and cations move into/out of the salt bridge to balance charge build-up in each half-cell.',
      },
      {
        id: '1-2-8-q3',
        question: 'In a Leclanché dry cell, what role does powdered Manganese(IV) oxide (MnO₂) play around the carbon rod?',
        options: [
          'As the negative anode',
          'As a depolariser to oxidise hydrogen gas bubbles into water so voltage stays steady',
          'To dissolve the zinc casing',
          'As a salt bridge',
        ],
        correctIndex: 1,
        explanation: 'Without MnO₂, insulating H₂ gas coats the carbon rod (polarisation) and collapses cell voltage.',
      },
      {
        id: '1-2-8-q4',
        question: 'Why does zinc-galvanised iron roof sheeting continue resisting rust even after getting scratched, whereas tin-plated iron rusts rapidly when scratched?',
        options: [
          'Tin dissolves spontaneously in rainwater',
          'Zinc is more reactive (more negative E°) than iron and acts as a sacrificial anode, whereas iron is more reactive than tin',
          'Zinc is a non-metal',
          'Tin attracts oxygen faster than zinc',
        ],
        correctIndex: 1,
        explanation: 'Once exposed together to moisture, Zn oxidises in preference to Fe (cathodic protection), whereas Fe oxidises in preference to Sn.',
      },
      {
        id: '1-2-8-q5',
        question: 'During the discharge of a Lead-Acid car accumulator, what chemical change occurs to the sulphuric(VI) acid electrolyte?',
        options: [
          'Acid concentration rises rapidly',
          'Sulphuric acid is consumed forming PbSO₄ and water, so electrolyte density drops',
          'Hydrogen chloride forms instead',
          'Acid stays completely unchanged',
        ],
        correctIndex: 1,
        explanation: 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O lowers acid concentration and specific gravity during discharge.',
      },
      {
        id: '1-2-8-q6',
        question: 'In any electrochemical (galvanic) cell, electrons flow through the external metallic wire from',
        options: [
          'cathode to anode',
          'the more electropositive anode (more negative E°) to the cathode (more positive E°)',
          'salt bridge to anode',
          'positive terminal to negative terminal',
        ],
        correctIndex: 1,
        explanation: 'Oxidation releases electrons at the negative anode; those electrons travel through the external circuit to the positive cathode.',
      },
      {
        id: '1-2-8-q7',
        question: 'Which potential value is assigned by international convention to the Standard Hydrogen Electrode (SHE) at 298 K and 1 atm?',
        options: ['+1.00 V', '0.00 V', '−1.00 V', '+0.34 V'],
        correctIndex: 1,
        explanation: 'The SHE serves as the universal reference electrode with E° defined as exactly 0.00 V.',
      },
      {
        id: '1-2-8-q8',
        question: 'Which condition is essential for iron to rust appreciably?',
        options: [
          'Dry oxygen gas alone',
          'Air-free boiled distilled water alone',
          'Both oxygen (air) and liquid water/moisture present together',
          'Liquid nitrogen',
        ],
        correctIndex: 2,
        explanation: 'Iron needs both O₂ and H₂O (accelerated further by dissolved salts/acids) to undergo electrochemical rusting.',
      },
    ],
  },
  {
    topicId: '1-2-9',
    readMinutes: 10,
    diagramId: 'enthalpy-profile',
    definitions: [
      {
        term: 'Rate of Chemical Reaction',
        definition:
          'The change in concentration (or mass/volume) of a reactant consumed or product formed per unit time: Rate = Δ[Product] / Δt = −Δ[Reactant] / Δt.',
      },
      {
        term: 'Collision Theory',
        definition:
          'States that for a chemical reaction to occur, reactant particles must collide with one another, possess kinetic energy equal to or greater than the Activation Energy (Ea), and collide with proper spatial orientation ("effective collisions").',
      },
      {
        term: 'Activation Energy (Ea)',
        definition:
          'The minimum energy barrier that colliding reactant molecules must overcome before breaking existing bonds and forming the activated complex leading to products.',
      },
      {
        term: 'Catalyst',
        definition:
          'A substance that alters (normally speeds up) the rate of a chemical reaction without itself undergoing permanent chemical change, by providing an alternative reaction pathway with a LOWER activation energy (Ea).',
      },
    ],
    bigIdea:
      'Why does powdered marble fizz wildly in hot acid while a single solid marble chip bubbles gently in cold acid? Collision Theory explains every rate speed-up in one sentence: increase the frequency OR energy of EFFECTIVE collisions!',
    sections: [
      {
        title: '1. Collision Theory, Activation Energy & Boltzmann Distribution',
        paragraphs: [
          'Not every molecular bounce produces products—most collisions simply bounce apart unchanged! Only EFFECTIVE COLLISIONS overcome the Activation Energy (Ea) hill with proper geometry (toggle "Show Catalyst" on the Reaction Profile simulator above to watch Ea shrink!).',
        ],
        bullets: [
          {
            label: 'Boltzmann Energy Curve & Temperature',
            detail: 'At any temperature, gas/solution molecules span a spread of kinetic energies (Maxwell–Boltzmann distribution), with only the shaded tail beyond Ea able to react. Heating by just 10°C shifts the curve right so MANY MORE particles exceed Ea—roughly DOUBLING reaction rate!',
          },
          {
            label: 'How Catalysts Work Microscopically',
            detail: 'A catalyst (e.g. MnO₂ in H₂O₂, Fe in Haber, V₂O₅ in Contact, enzymes in cells) introduces an intermediate step with lower Ea, increasing the effective fraction without shifting ΔH or equilibrium yield.',
          },
        ],
      },
      {
        title: '2. Five Factors Controlling Reaction Rate',
        paragraphs: [
          'Exams regularly ask how each variable alters both initial collision speed and total final gas volume:',
        ],
        table: {
          headers: ['Factor Increased', 'Collision Theory Mechanism', 'Effect on Final Product Amount'],
          rows: [
            ['Reactant concentration / gas pressure', 'More reactant molecules packed per dm³ → higher collision frequency', 'Increases ONLY if that reactant was limiting'],
            ['Temperature', 'Fraction of molecules with E ≥ Ea jumps sharply + faster motion', 'Unchanged (hits plateau sooner!)'],
            ['Surface area (powder vs lumps)', 'Vastly more exposed solid atoms available for collisions (flour/coal dust explosions!)', 'Unchanged (same solid mass → same final gas volume)'],
            ['Positive Catalyst', 'Alternative pathway lowers Ea for forward & reverse equally', 'Unchanged (NEVER boosts equilibrium yield!)'],
            ['Light (Photochemical reactions)', 'UV/light photons break Cl–Cl or trigger chlorophyll / AgBr exposure', 'Speeds free-radical steps (CH₄ + Cl₂, photography)'],
          ],
        },
        equation: 'Average Rate = Total Gas Volume Collected (cm³) / Time Taken (s)   |   Graph Gradient = Instantaneous Rate',
      },
      {
        title: '3. Measuring Rates & Interpreting Rate Graphs',
        paragraphs: [
          'Chemists track rates continuously by gas-syringe volume, electronic-balance mass loss (CO₂ escaping flask), colour fading, or disappearance of a mark:',
        ],
        bullets: [
          {
            label: 'Reading Volume-vs-Time Curves',
            detail: 'Curve gradient is STEEPEST at t = 0 (highest reactant concentration), flattens gradually as reactants get consumed, and turns completely HORIZONTAL once the limiting reactant finishes.',
          },
          {
            label: 'Disappearing-Cross Experiment (Na₂S₂O₃ + 2HCl)',
            detail: 'Produces fine yellow colloidal sulphur: Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl + H₂O + SO₂ + S(s)↓. Since time t to hide the black cross shrinks as rate rises, Relative Rate = 1 / t!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Famous Rate Curve & Catalyst Traps',
          body: '1) Using hotter acid or powdered marble makes the graph rise STEEPER and finish EARLIER, yet BOTH curves flatten at the EXACT SAME final height if reactant moles were equal!  2) A catalyst NEVER changes ΔH and NEVER increases equilibrium product yield!',
        },
      },
    ],
    examTraps: [
      'Temperature boosts rate mainly because the fraction of molecules exceeding Ea jumps dramatically (far more than the tiny rise in collision frequency).',
      'Adding MnO₂ catalyst to H₂O₂ speeds up O₂ evolution without changing the total volume of O₂ produced from a fixed H₂O₂ sample.',
      'In the sodium thiosulphate + HCl disappearing-cross experiment, Reaction Rate is inversely proportional to time (Rate = 1/t).',
    ],
    recap: [
      'Effective collisions require sufficient energy (≥ Ea) and correct spatial orientation.',
      'Increasing concentration, pressure (gases), temperature, surface area, catalyst, or light (photochemical) speeds up reactions.',
      'Catalysts lower Activation Energy Ea via an alternate pathway without changing ΔH or being consumed.',
      'Rate curve gradient = instantaneous rate; plateau height = total product fixed by limiting reactant.',
    ],
    quiz: [
      {
        id: '1-2-9-q1',
        question: 'Why does warming a reaction mixture by 10°C roughly double its reaction rate?',
        options: [
          'Activation energy drops by half',
          'A significantly larger fraction of colliding molecules now possess energy ≥ Activation Energy (Ea)',
          'Solid lumps turn into gases',
          'Reactants gain extra mass',
        ],
        correctIndex: 1,
        explanation: 'Temperature raises the Boltzmann energy distribution so far more molecules exceed Ea per collision.',
      },
      {
        id: '1-2-9-q2',
        question: 'How does adding Manganese(IV) oxide (MnO₂) accelerate the decomposition of Hydrogen peroxide (2H₂O₂ → 2H₂O + O₂)?',
        options: [
          'By raising ΔH of the reaction',
          'By providing an alternative pathway with a lower Activation Energy (Ea)',
          'By donating oxygen permanently until used up',
          'By doubling the mass of H₂O₂',
        ],
        correctIndex: 1,
        explanation: 'A catalyst lowers the Ea energy barrier and is regenerated unchanged at the end.',
      },
      {
        id: '1-2-9-q3',
        question: 'Two flasks hold equal volumes of 1.0 M HCl. Flask A gets 2.0 g marble LUMP (excess); Flask B gets 2.0 g powdered marble (excess). How do their CO₂-vs-time graphs compare?',
        options: [
          'Flask B starts steeper and finishes at double total CO₂ volume',
          'Flask B starts steeper and finishes earlier, at the EXACT same total CO₂ volume',
          'Flask A starts steeper than Flask B',
          'Both graphs look identical',
        ],
        correctIndex: 1,
        explanation: 'Powder increases surface area and initial rate, while equal moles of limiting HCl yield identical final CO₂ volume.',
      },
      {
        id: '1-2-9-q4',
        question: 'In a gas-collection rate graph (Volume of H₂ vs Time), when is the instantaneous rate of reaction greatest?',
        options: [
          'At the very start (t = 0) where the curve gradient is steepest',
          'Halfway through the reaction',
          'Where the curve turns completely horizontal',
          'After cooling to 0°C',
        ],
        correctIndex: 0,
        explanation: 'Reactant concentration—and thus collision frequency and curve slope—is highest at t = 0.',
      },
      {
        id: '1-2-9-q5',
        question: 'Which reaction is strongly accelerated by ultraviolet or bright sunlight (photochemical reaction)?',
        options: [
          'NaOH + HCl neutralisation',
          'Substitution reaction of Methane with Chlorine (CH₄ + Cl₂)',
          'Rusting of iron in oil',
          'Precipitation of BaSO₄',
        ],
        correctIndex: 1,
        explanation: 'UV photons cleave Cl–Cl bonds homolytically into reactive chlorine free radicals.',
      },
      {
        id: '1-2-9-q6',
        question: 'In the disappearing-cross experiment (Na₂S₂O₃ + 2HCl), what visible product obscures the black ink cross under the flask?',
        options: [
          'Blue Cu²⁺ precipitate',
          'Colloidal pale-yellow sulphur precipitate (S)',
          'White BaSO₄',
          'Carbon dioxide bubbles',
        ],
        correctIndex: 1,
        explanation: 'Precipitating fine yellow sulphur turns the mixture opaque; shorter time to hide the cross means faster rate.',
      },
      {
        id: '1-2-9-q7',
        question: 'Which energy change is ALTERED when a catalyst is added to a reversible reaction?',
        options: [
          'Enthalpy change (ΔH) only',
          'Activation energy (Ea) of both forward and reverse reactions equally',
          'Potential energy of products only',
          'Potential energy of reactants only',
        ],
        correctIndex: 1,
        explanation: 'A catalyst lowers the transition-state barrier equally from both sides while leaving ΔH unchanged.',
      },
      {
        id: '1-2-9-q8',
        question: 'Why does changing pressure dramatically affect the reaction rate of N₂(g) + 3H₂(g) → 2NH₃(g) while having almost zero effect on Mg(s) + 2HCl(aq)?',
        options: [
          'Solids and liquids are practically incompressible, whereas raising pressure compresses gases closer together',
          'Gases lack activation energy',
          'Pressure increases temperature of acids',
          'Mg dissolves only in vacuum',
        ],
        correctIndex: 0,
        explanation: 'Gas concentration rises directly with pressure, increasing gaseous collision frequency.',
      },
    ],
  },
  {
    topicId: '1-2-10',
    readMinutes: 10,
    definitions: [
      {
        term: 'Reversible Reaction',
        definition:
          'A chemical reaction capable of proceeding in BOTH forward and backward directions under suitable conditions, denoted by double half-arrows (⇌), e.g. N₂(g) + 3H₂(g) ⇌ 2NH₃(g).',
      },
      {
        term: 'Dynamic Chemical Equilibrium',
        definition:
          'The state in a CLOSED reversible system where the rate of the forward reaction equals the rate of the reverse reaction, so macroscopic concentrations of reactants and products remain constant even though both reactions continue microscopically.',
      },
      {
        term: 'Le Chatelier’s Principle',
        definition:
          'States that if an external constraint (change in concentration, pressure, or temperature) is applied to a system in dynamic equilibrium, the equilibrium position shifts in the direction that tends to counteract or annul the imposed change.',
      },
      {
        term: 'Equilibrium Constant (Kc)',
        definition:
          'For aA + bB ⇌ cC + dD, Kc = ([C]ᶜ[D]ᵈ) / ([A]ᵃ[B]ᵇ) at constant temperature; Kc depends ONLY on temperature (and excludes pure solids and pure liquids).',
      },
    ],
    bigIdea:
      'Think of dynamic equilibrium like walking DOWN an upward-moving escalator at the exact speed it rises—from afar you stay in place, yet both motions never stop! Push the system with heat, pressure, or concentration, and Le Chatelier pushes right back.',
    sections: [
      {
        title: '1. Dynamic Equilibrium & Writing Kc / Kp Expressions',
        paragraphs: [
          'Reversible reactions inside a sealed (closed) container reach dynamic equilibrium when opposing reaction rates balance identically, freezing macroscopic properties (colour, pressure, concentrations) while molecules keep converting both ways.',
        ],
        bullets: [
          {
            label: 'Homogeneous Gas Equilibrium (Haber)',
            detail: 'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), products go on top with stoichiometric powers: Kc = [NH₃]² / ([N₂][H₂]³). Large Kc (≫ 1) means products dominate; tiny Kc means reactants dominate.',
          },
          {
            label: 'Heterogeneous Equilibrium Rule',
            detail: 'Pure solids and pure liquids have constant density/activity and are OMITTED from Kc! For CaCO₃(s) ⇌ CaO(s) + CO₂(g), Kc = [CO₂] only (Kp = P_CO₂).',
          },
          {
            label: 'Worked Kc Calculation (ICE Method)',
            detail: '1.0 mol H₂ and 1.0 mol I₂ react in a 1 dm³ flask at 450°C: H₂ + I₂ ⇌ 2HI. At equilibrium, 1.6 mol HI is present. Since 2HI uses 1 H₂ + 1 I₂, 0.8 mol each reacted, leaving 0.2 mol H₂ and 0.2 mol I₂. Hence Kc = (1.6)² / (0.2 × 0.2) = 2.56 / 0.04 = 64!',
          },
        ],
        equation: 'Kc = ([C]ᶜ[D]ᵈ) / ([A]ᵃ[B]ᵇ)   |   Changed ONLY by Temperature!',
      },
      {
        title: '2. Le Chatelier’s Principle: Shifting Equilibria Predictably',
        paragraphs: [
          'When you disturb an equilibrium, the system pushes back in whichever direction partially cancels your stress—check all four levers on the exothermic Haber Process N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = −92 kJ mol⁻¹, 4 gas mol → 2 gas mol):',
        ],
        table: {
          headers: ['Constraint Applied', 'Direction Equilibrium Shifts', 'Effect on Kc & Haber Yield'],
          rows: [
            ['Add reactant or remove product (e.g. liquefy NH₃ out)', 'Shifts RIGHT (consumes extra N₂ or replaces removed NH₃)', 'Higher NH₃ yield; Kc UNCHANGED'],
            ['Increase Pressure (compress vessel)', 'Shifts to side with FEWER gas moles (4 → 2 = RIGHT!)', 'Higher NH₃ yield! (Zero shift if Δn = 0, e.g. H₂ + I₂ ⇌ 2HI)'],
            ['Increase Temperature (add heat)', 'Shifts ENDOTHERMICALLY (absorbs heat → LEFT for Haber)', 'NH₃ yield DROPS and Kc DECREASES!'],
            ['Add a Catalyst (e.g. Fe)', 'Raises forward & reverse rates equally → NO shift!', 'Equilibrium reached faster; yield & Kc UNCHANGED'],
          ],
        },
      },
      {
        title: '3. Colour-Shift Equilibria & Industrial Compromise Conditions',
        paragraphs: [
          'Factories never chase 100% theoretical yield if it takes decades at room temperature—they balance thermodynamics against kinetics:',
        ],
        bullets: [
          {
            label: 'NO₂ (Brown) ⇌ N₂O₄ (Colourless), ΔH = −58 kJ',
            detail: '2 mol brown NO₂ ⇌ 1 mol pale N₂O₄. Ice water shifts right → PALE; hot water shifts left → DARK BROWN; squeezing piston spikes darkness briefly then turns PALER (shifts right to 1 mol)!',
          },
          {
            label: 'Haber Process Compromise (NH₃)',
            detail: 'Uses 450°C (warm enough for fast Fe catalysis without ruining yield too badly), 200 atm (high pressure boosts both rate and yield safely), and continuous NH₃ liquefaction + recycling of unreacted N₂/H₂.',
          },
          {
            label: 'Contact Process Compromise (SO₃)',
            detail: '2SO₂ + O₂ ⇌ 2SO₃ (ΔH = −197 kJ). Uses V₂O₅ catalyst at 450°C and only 1–2 atm because equilibrium already reaches ~99.5% conversion without expensive high-pressure compressors!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Four Golden Equilibrium Traps',
          body: '1) At equilibrium, concentrations are CONSTANT—almost NEVER equal!  2) Equal gas moles (H₂ + I₂ ⇌ 2HI, N₂ + O₂ ⇌ 2NO) ignore pressure shifts!  3) A catalyst NEVER increases yield or Kc.  4) ONLY Temperature changes Kc!',
        },
      },
    ],
    examTraps: [
      'At dynamic equilibrium, forward and reverse RATES are equal, while reactant and product CONCENTRATIONS remain constant (not necessarily equal!).',
      'Adding a catalyst NEVER shifts equilibrium position and NEVER increases equilibrium yield—it only cuts the time needed to reach equilibrium.',
      'Only TEMPERATURE changes the numerical value of equilibrium constant Kc (increasing T lowers Kc for exothermic forward reactions and raises Kc for endothermic ones).',
    ],
    recap: [
      'Dynamic equilibrium: closed system where Rate(forward) = Rate(reverse) and concentrations stay steady.',
      'Le Chatelier: Raise P → fewer gas moles; Raise T → endothermic direction; Add reactant → forward shift.',
      'Equal gas moles on both sides (H₂ + I₂ ⇌ 2HI) → pressure changes cause NO shift.',
      'Only Temperature alters Kc; Haber uses 450°C, 200 atm, Fe catalyst as an economical compromise.',
    ],
    quiz: [
      {
        id: '1-2-10-q1',
        question: 'Which statement is ALWAYS true at dynamic chemical equilibrium inside a closed vessel?',
        options: [
          'Both forward and reverse reactions have completely stopped',
          'Concentration of reactants equals concentration of products',
          'The rate of the forward reaction equals the rate of the reverse reaction',
          'Adding a catalyst doubles the final yield of product',
        ],
        correctIndex: 2,
        explanation: 'Dynamic equilibrium means opposing reaction rates match, holding macroscopic concentrations constant.',
      },
      {
        id: '1-2-10-q2',
        question: 'Consider the Haber Process: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ mol⁻¹. Which pair of changes BOTH shift equilibrium to increase NH₃ yield?',
        options: [
          'Increasing temperature and decreasing pressure',
          'Decreasing temperature and increasing pressure',
          'Adding an iron catalyst and removing N₂',
          'Increasing pressure and adding NH₃',
        ],
        correctIndex: 1,
        explanation: 'Lower temperature favours the exothermic forward reaction, and higher pressure favours the side with fewer gas moles (4 → 2).',
      },
      {
        id: '1-2-10-q3',
        question: 'Why is 450°C used in the industrial Haber Process rather than room temperature (25°C) even though lower temperature gives a higher theoretical equilibrium % of NH₃?',
        options: [
          'Iron melts at 25°C',
          'At 25°C the reaction rate is far too slow to be economical even with a catalyst',
          'Hydrogen turns solid at 25°C',
          'High temperature raises Kc',
        ],
        correctIndex: 1,
        explanation: '450°C balances an acceptable kinetic reaction rate with a commercially viable equilibrium yield (rate vs yield compromise).',
      },
      {
        id: '1-2-10-q4',
        question: 'In which equilibrium does changing total gas pressure have NO effect on the equilibrium position?',
        options: [
          '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)',
          'H₂(g) + I₂(g) ⇌ 2HI(g)',
          'N₂O₄(g) ⇌ 2NO₂(g)',
          'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)',
        ],
        correctIndex: 1,
        explanation: 'H₂(g) + I₂(g) ⇌ 2HI(g) has 2 gas moles on the left and 2 gas moles on the right (Δn = 0).',
      },
      {
        id: '1-2-10-q5',
        question: 'What is the ONLY factor capable of changing the numerical value of the equilibrium constant (Kc) for a given reaction?',
        options: ['Pressure', 'Concentration', 'Temperature', 'Addition of a catalyst'],
        correctIndex: 2,
        explanation: 'Kc is strictly temperature-dependent; concentration, pressure, and catalysts leave Kc unchanged.',
      },
      {
        id: '1-2-10-q6',
        question: 'For the endothermic dissociation CaCO₃(s) ⇌ CaO(s) + CO₂(g), ΔH = +178 kJ, how do you write the equilibrium constant Kc?',
        options: [
          'Kc = [CaO][CO₂] / [CaCO₃]',
          'Kc = [CO₂]',
          'Kc = [CaCO₃] / [CO₂]',
          'Kc = 1 / [CO₂]',
        ],
        correctIndex: 1,
        explanation: 'Pure solids have constant concentration/activity (taken as 1) and are omitted from Kc expressions.',
      },
      {
        id: '1-2-10-q7',
        question: 'How does adding powdered Vanadium(V) oxide (V₂O₅) affect the Contact equilibrium 2SO₂(g) + O₂(g) ⇌ 2SO₃(g)?',
        options: [
          'Shifts equilibrium sharply right',
          'Reaches the same equilibrium position faster without changing final SO₃ yield',
          'Makes the reaction endothermic',
          'Consumes all oxygen permanently',
        ],
        correctIndex: 1,
        explanation: 'Catalysts accelerate forward and reverse reactions identically.',
      },
      {
        id: '1-2-10-q8',
        question: 'In the brown/colourless gas equilibrium 2NO₂(g, brown) ⇌ N₂O₄(g, colourless), ΔH = −58 kJ, immersing a sealed tube in ice water makes the gas',
        options: [
          'turn much darker brown',
          'turn paler as equilibrium shifts toward colourless exothermic N₂O₄',
          'explode immediately',
          'turn bright blue',
        ],
        correctIndex: 1,
        explanation: 'Cooling shifts an exothermic equilibrium forward to release heat, forming more pale N₂O₄.',
      },
    ],
  },
  {
    topicId: '1-2-11',
    readMinutes: 11,
    diagramId: 'enthalpy-profile',
    definitions: [
      {
        term: 'Exothermic vs Endothermic Reaction',
        definition:
          'An exothermic reaction releases heat energy to the surroundings, causing temperature to rise and enthalpy change ΔH to be NEGATIVE (ΔH < 0); an endothermic reaction absorbs heat from the surroundings, causing temperature to fall and ΔH to be POSITIVE (ΔH > 0).',
      },
      {
        term: 'Standard Enthalpy of Combustion (ΔH°c) & Neutralisation (ΔH°n)',
        definition:
          'ΔH°c is the enthalpy change when 1 mole of a substance burns completely in excess oxygen under standard conditions (always negative); ΔH°n is the enthalpy change when 1 mole of H₂O is formed by neutralising an acid with an alkali (~−57.3 kJ mol⁻¹ for strong acids + strong alkalis).',
      },
      {
        term: 'Hess’s Law of Constant Heat Summation',
        definition:
          'States that the total enthalpy change accompanying a chemical reaction is independent of the route or number of intermediate steps taken, provided initial and final conditions remain the same.',
      },
      {
        term: 'Entropy (ΔS) & Gibbs Free Energy (ΔG)',
        definition:
          'Entropy (S) measures the degree of randomness or disorder of particles in a system (S_gas ≫ S_liquid > S_solid); Gibbs free energy ΔG = ΔH − TΔS determines spontaneity: a process is thermodynamically SPONTANEOUS/FEASIBLE whenever ΔG < 0.',
      },
    ],
    bigIdea:
      'Every bond broken COSTS energy (endothermic), and every new bond formed RELEASES energy (exothermic)! Whether a reaction heats your beaker or chills it—and whether it runs spontaneously—depends on ΔH, Entropy (ΔS), and ΔG = ΔH − TΔS.',
    sections: [
      {
        title: '1. Energy Profiles & Worked Calorimetry (Q = mcΔT)',
        paragraphs: [
          'Explore both Exothermic and Endothermic curves in the Reaction Profile above! Notice ΔH = H(products) − H(reactants): combustion, neutralisation, and respiration drop to lower-energy products (−ΔH), whereas photosynthesis, CaCO₃ thermal decomposition, and dissolving NH₄NO₃ climb to higher-energy products (+ΔH).',
        ],
        bullets: [
          {
            label: 'Worked Calorimetry Problem (Neutralisation)',
            detail: '50 cm³ of 1.0 M HCl + 50 cm³ of 1.0 M NaOH (total mass m = 100 g, c = 4.2 J g⁻¹ K⁻¹) warms by ΔT = 6.8°C. Step 1: Heat Q = mcΔT = 100 × 4.2 × 6.8 = 2,856 J = 2.856 kJ. Step 2: Moles H₂O formed = (50 ÷ 1000) × 1.0 = 0.050 mol. Step 3: ΔH°n = −2.856 ÷ 0.050 = −57.1 kJ mol⁻¹!',
          },
          {
            label: 'Why Strong Acid + Strong Alkali Always Gives −57.3 kJ mol⁻¹',
            detail: 'HCl, HNO₃, NaOH, and KOH are 100% ionised already, so the sole reaction is H⁺ + OH⁻ → H₂O! Weak CH₃COOH + NaOH releases slightly less (~−55.2 kJ mol⁻¹) because heat is diverted to finish ionising CH₃COOH.',
          },
        ],
        equation: 'Q = m × c × ΔT   |   ΔH = −(Q / 1,000) ÷ moles reacted',
      },
      {
        title: '2. Worked Bond Enthalpies & Hess’s Law Cycle',
        paragraphs: [
          'When you cannot measure a reaction’s heat directly in a calorimeter (e.g. forming CO without over-burning to CO₂), Bond Energies or Hess’s Law give the exact answer indirectly:',
        ],
        bullets: [
          {
            label: 'Worked Bond Enthalpy (H₂ + Cl₂ → 2HCl)',
            detail: 'Given H–H = 436, Cl–Cl = 242, H–Cl = 431 kJ mol⁻¹. Bonds Broken (reactants, +) = 436 + 242 = +678 kJ. Bonds Formed (products, −) = 2 × 431 = 862 kJ. ΔH = Broken − Formed = 678 − 862 = −184 kJ mol⁻¹!',
          },
          {
            label: 'Worked Hess’s Law Using Combustion Data',
            detail: 'Find ΔH for C(s) + ½O₂(g) → CO(g), given ΔH°c[C] = −393.5 kJ and ΔH°c[CO] = −283.0 kJ. Reverse CO combustion (CO₂ → CO + ½O₂, +283.0 kJ) and add to C + O₂ → CO₂ (−393.5 kJ): ΔH = −393.5 − (−283.0) = −110.5 kJ mol⁻¹!',
          },
        ],
        equation: 'ΔH = Σ(Bonds Broken) − Σ(Bonds Formed)   |   ΔH°rxn = ΣΔH°f(products) − ΣΔH°f(reactants)',
      },
      {
        title: '3. Entropy (ΔS) & Predicting Feasibility with Gibbs Energy (ΔG)',
        paragraphs: [
          'Why does solid NH₄NO₃ dissolve spontaneously in water even though the beaker gets ice-cold (+ΔH)? Because Nature seeks BOTH lower energy (−ΔH) AND higher disorder (+ΔS), balanced by ΔG = ΔH − TΔS (convert ΔS from J to kJ by dividing by 1,000, and T to Kelvin = °C + 273!):',
        ],
        table: {
          headers: ['ΔH Sign', 'ΔS (Disorder) Sign', 'ΔG = ΔH − TΔS & Spontaneity'],
          rows: [
            ['−ve (Exothermic)', '+ve (More gas/disorder)', 'ALWAYS NEGATIVE → Spontaneous at ALL temperatures!'],
            ['+ve (Endothermic)', '−ve (Less disorder)', 'ALWAYS POSITIVE → Non-spontaneous at ALL temperatures!'],
            ['−ve (Exothermic)', '−ve (Less disorder)', 'Spontaneous ONLY at LOW temperatures (TΔS small)'],
            ['+ve (Endothermic)', '+ve (More disorder)', 'Spontaneous ONLY at HIGH temperatures (TΔS > ΔH, e.g. CaCO₃ decomposition)'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Sign Conventions & Unit Conversion Trap',
          body: 'In ΔG = ΔH − TΔS, ΔH is almost always given in kJ mol⁻¹ whereas ΔS is given in J K⁻¹ mol⁻¹! Divide ΔS by 1,000 BEFORE multiplying by Kelvin temperature T! Also remember Bond Enthalpy uses Broken − Formed (opposite order from Products − Reactants for ΔH°f!).',
        },
      },
    ],
    examTraps: [
      'Bond-energy formula is Bonds BROKEN minus Bonds FORMED (reactants minus products!), whereas Enthalpy of formation is Products minus Reactants!',
      'Neutralisation of HCl + NaOH gives ΔH = −57.3 kJ mol⁻¹, whereas weak acid CH₃COOH + NaOH gives a slightly smaller magnitude (~−55.2 kJ mol⁻¹) due to ionisation energy cost.',
      'Even an endothermic process (ΔH > 0, such as melting ice above 0°C or dissolving NH₄NO₃) can be spontaneous if +TΔS outweighs +ΔH so ΔG < 0!',
    ],
    recap: [
      'Exothermic (ΔH < 0, surroundings warm); Endothermic (ΔH > 0, surroundings cool).',
      'Q = mcΔT measures heat in calorimetry; divide by moles and attach negative sign if temperature rose.',
      'Hess’s Law: total ΔH depends only on initial and final states, independent of route.',
      'ΔG = ΔH − TΔS; reactions are feasible/spontaneous whenever ΔG < 0.',
    ],
    quiz: [
      {
        id: '1-2-11-q1',
        question: 'In an exothermic reaction, how do the enthalpy of products and sign of ΔH compare to reactants?',
        options: [
          'Products have higher energy than reactants and ΔH is positive',
          'Products have lower energy than reactants and ΔH is negative',
          'Products and reactants have identical energy and ΔH = 0',
          'Temperature of the beaker drops sharply',
        ],
        correctIndex: 1,
        explanation: 'Heat is released to the surroundings, leaving products at lower chemical enthalpy (ΔH < 0).',
      },
      {
        id: '1-2-11-q2',
        question: 'Why does neutralising any strong monobasic acid (HCl or HNO₃) with any strong alkali (NaOH or KOH) consistently release ~57.3 kJ mol⁻¹?',
        options: [
          'Spectator ions release identical heat',
          'Both electrolytes are already completely ionised, so the sole net reaction is H⁺(aq) + OH⁻(aq) → H₂O(l)',
          'Hydrogen gas burns during titration',
          'Water absorbs heat during formation',
        ],
        correctIndex: 1,
        explanation: 'All strong acid + strong alkali neutralisations share the identical net ionic step forming 1 mole of water.',
      },
      {
        id: '1-2-11-q3',
        question: 'For the endothermic reaction  CaCO₃(s) → CaO(s) + CO₂(g) where ΔH = +178 kJ mol⁻¹ and ΔS = +160 J K⁻¹ mol⁻¹, when is decomposition thermodynamically spontaneous?',
        options: [
          'At all temperatures',
          'Never spontaneous',
          'Only at sufficiently HIGH temperatures where TΔS exceeds ΔH (making ΔG < 0)',
          'Only below 0°C',
        ],
        correctIndex: 2,
        explanation: 'Since ΔH > 0 and ΔS > 0, ΔG = ΔH − TΔS turns negative only when temperature T is high enough (above ~1113 K).',
      },
      {
        id: '1-2-11-q4',
        question: 'Using bond enthalpies: H–H = 436, Cl–Cl = 242, H–Cl = 431 kJ mol⁻¹. Calculate ΔH for  H₂(g) + Cl₂(g) → 2HCl(g).',
        options: ['−184 kJ mol⁻¹', '+184 kJ mol⁻¹', '−247 kJ mol⁻¹', '+678 kJ mol⁻¹'],
        correctIndex: 0,
        explanation: 'Bonds broken = 436 + 242 = 678 kJ; Bonds formed = 2(431) = 862 kJ; ΔH = 678 − 862 = −184 kJ mol⁻¹.',
      },
      {
        id: '1-2-11-q5',
        question: 'Dissolving solid ammonium nitrate (NH₄NO₃) in water turns a beaker noticeably cold (ΔH > 0), yet occurs spontaneously at room temperature because',
        options: [
          'enthalpy change is negative',
          'a large positive entropy increase (ΔS > 0) makes TΔS > ΔH so ΔG < 0',
          'water boils at 25°C',
          'activation energy is negative',
        ],
        correctIndex: 1,
        explanation: 'Dispersing rigid crystal ions freely throughout water sharply raises entropy (disorder).',
      },
      {
        id: '1-2-11-q6',
        question: 'Which physical or chemical process has a NEGATIVE entropy change (ΔS < 0, decrease in disorder)?',
        options: [
          'Boiling liquid ethanol into vapour',
          '2H₂(g) + O₂(g) → 2H₂O(l)',
          'Subliming dry ice CO₂(s) → CO₂(g)',
          'CaCO₃(s) → CaO(s) + CO₂(g)',
        ],
        correctIndex: 1,
        explanation: 'Three moles of disordered gas condense into liquid water, greatly reducing molecular disorder.',
      },
      {
        id: '1-2-11-q7',
        question: 'Which principle states that the overall enthalpy change of a chemical reaction is identical regardless of intermediate steps taken?',
        options: ['Avogadro’s Law', 'Hess’s Law', 'Graham’s Law', 'Faraday’s Law'],
        correctIndex: 1,
        explanation: 'Hess’s Law reflects conservation of energy: enthalpy is a state function.',
      },
      {
        id: '1-2-11-q8',
        question: 'When 50 cm³ of 1.0 M HCl reacts with 50 cm³ of 1.0 M NaOH (total mass 100 g, c = 4.2 J g⁻¹ K⁻¹), temperature rises by 6.8°C. How much heat (Q) was evolved?',
        options: ['285.6 J', '2,856 J', '1,428 J', '28,560 J'],
        correctIndex: 1,
        explanation: 'Q = m × c × ΔT = 100 × 4.2 × 6.8 = 2,856 J (2.856 kJ for 0.05 mol ⇒ ΔH = −57.1 kJ mol⁻¹).',
      },
    ],
  },
  {
    topicId: '1-2-12',
    readMinutes: 10,
    definitions: [
      {
        term: 'Hardness of Water',
        definition:
          'A property of water caused by dissolved calcium (Ca²⁺) and magnesium (Mg²⁺) ions (or Fe²⁺), which react with soap anions to form insoluble scum instead of an easy lather.',
      },
      {
        term: 'Temporary Hardness vs Permanent Hardness',
        definition:
          'Temporary hardness is caused by dissolved Calcium or Magnesium hydrogentrioxocarbonate(IV) — Ca(HCO₃)₂ or Mg(HCO₃)₂ — and CAN be removed simply by BOILING; Permanent hardness is caused by dissolved CaSO₄, MgSO₄, CaCl₂, or MgCl₂ and CANNOT be removed by boiling.',
      },
      {
        term: 'Water of Crystallisation',
        definition:
          'A fixed stoichiometric number of water molecules chemically bound inside the crystal lattice of certain crystalline salts (e.g. CuSO₄·5H₂O, Na₂CO₃·10H₂O, FeSO₄·7H₂O).',
      },
      {
        term: 'Test for Pure Water',
        definition:
          'Chemical tests: turns white anhydrous CuSO₄ BLUE, and turns blue cobalt(II) chloride paper PINK; Physical purity test: sharp boiling point 100°C and freezing point 0°C at 1 atm.',
      },
    ],
    bigIdea:
      'Pure H₂O is the "universal solvent" thanks to its polar bent shape and hydrogen bonds—yet picking up Ca²⁺ and Mg²⁺ from limestone rocks turns soft rainwater into "hard water" that wastes soap and furs up kettles.',
    sections: [
      {
        title: '1. Structure, Anomalous Properties & Purity Tests of Water',
        paragraphs: [
          'Water’s bent geometry (104.5°) creates a permanent electric dipole (δ⁻O, δ⁺H) linking molecules by extensive intermolecular hydrogen bonds, giving H₂O remarkable anomalies vital to life on Earth:',
        ],
        bullets: [
          {
            label: 'High Boiling Point & High Specific Heat Capacity',
            detail: 'H₂O boils at 100°C (far higher than heavier H₂S) and absorbs huge thermal energy per °C (4.2 J g⁻¹ K⁻¹), stabilising oceans and body temperatures.',
          },
          {
            label: 'Anomalous Expansion of Ice',
            detail: 'Maximum density occurs at 4°C (1.00 g cm⁻³); on freezing at 0°C, open hexagonal H-bonded cages expand so ice floats on ponds, insulating aquatic life underneath.',
          },
          {
            label: 'Chemical Presence vs Physical Purity Tests',
            detail: 'Water Presence turns white anhydrous CuSO₄ BLUE and blue dry CoCl₂ paper PINK. Purity is proved ONLY by sharp physical constants: boiling point = 100°C and freezing point = 0°C at 1 atm!',
          },
        ],
      },
      {
        title: '2. Temporary vs Permanent Hardness & Removal Methods',
        paragraphs: [
          'Rainwater absorbs CO₂ forming H₂CO₃, which dissolves limestone rock into soluble Ca(HCO₃)₂ (Temporary Hardness). Passing over gypsum CaSO₄ dissolves CaSO₄/MgCl₂ (Permanent Hardness). Both Ca²⁺ and Mg²⁺ precipitate soap into sticky scum:',
        ],
        table: {
          headers: ['Removal Method', 'Temporary?', 'Permanent?', 'Chemical Principle / Equation'],
          rows: [
            ['Boiling', 'YES', 'NO', 'Ca(HCO₃)₂(aq) → CaCO₃(s)↓ + H₂O(l) + CO₂(g)↑ (kettle fur)'],
            ['Calculated Slaked Lime Ca(OH)₂ (Clark)', 'YES', 'NO', 'Ca(HCO₃)₂ + Ca(OH)₂ → 2CaCO₃(s)↓ + 2H₂O'],
            ['Washing Soda (Na₂CO₃)', 'YES', 'YES', 'Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s)↓ (precipitates Ca²⁺/Mg²⁺!)'],
            ['Ion-Exchange / Permutit (Na₂Z)', 'YES', 'YES', 'Swaps Ca²⁺/Mg²⁺ on water for harmless Na⁺ ions from resin'],
            ['Distillation', 'YES', 'YES', 'Vaporises and condenses pure H₂O leaving ALL dissolved salts behind'],
          ],
        },
        equation: 'Hardness Scum: 2 C₁₇H₃₅COO⁻Na⁺ (soap) + Ca²⁺(aq) → (C₁₇H₃₅COO)₂Ca(s)↓ + 2Na⁺(aq)',
      },
      {
        title: '3. Municipal Water Purification & Hardness Pros/Cons',
        paragraphs: [
          'River/reservoir water passes through five sequential treatment stages before reaching household taps:',
        ],
        bullets: [
          {
            label: '1) Screening & 2) Coagulation (Potash Alum)',
            detail: 'Metal grids block twigs; adding KAl(SO₄)₂·12H₂O causes suspended fine negative clay particles to clump (coagulate) into heavy flocs.',
          },
          {
            label: '3) Sedimentation & Sand-Bed Filtration',
            detail: 'Heavy mud settles in tanks, then water percolates through graded gravel/sand/charcoal beds removing remaining solids and odours.',
          },
          {
            label: '4) Chlorination & 5) pH Adjustment / Fluoridation',
            detail: 'Small controlled Cl₂(g) kills pathogenic bacteria; trace Ca(OH)₂ adjusts acidic pH (or NaF helps prevent tooth decay).',
          },
          {
            label: 'Hard Water Pros vs Cons + Detergents',
            detail: 'Pros: Ca²⁺ builds strong bones/teeth, lowers heart-disease risk, lines lead pipes against Pb poisoning, improves taste. Cons: wastes soap as scum, furs industrial boilers/kettles, spoils textile dyes. Soapless detergents stay soluble with Ca²⁺ so they lather cleanly in hard water!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Proving Water is PURE vs Just Detecting Water',
          body: 'Turning white anhydrous CuSO₄ BLUE or blue CoCl₂ paper PINK only detects that water is PRESENT (even salty seawater passes!). To verify PURE water, check sharp boiling point = 100°C and freezing point = 0°C at 1 atm!',
        },
      },
    ],
    examTraps: [
      'Boiling removes ONLY temporary hardness (Ca(HCO₃)₂ / Mg(HCO₃)₂), NEVER permanent hardness (CaSO₄ / MgCl₂)!',
      'Soapless detergents (alkylbenzenesulphonates) lather cleanly in BOTH soft AND hard water because their calcium/magnesium salts remain soluble (no scum!).',
      'In town water treatment: Alum = coagulation/sedimentation of suspended mud; Chlorine = disinfection (kills germs); Ca(OH)₂ = pH control.',
    ],
    recap: [
      'Water hardness comes from Ca²⁺ and Mg²⁺ ions precipitating soap as scum.',
      'Temporary = HCO₃⁻ (removed by boiling or Ca(OH)₂); Permanent = SO₄²⁻/Cl⁻ (removed by Na₂CO₃, ion-exchange, or distillation).',
      'Town treatment: Coagulation (Alum) → Sedimentation → Filtration → Chlorination → pH adjustment.',
      'Chemical water tests: anhydrous CuSO₄ (white → blue) & CoCl₂ paper (blue → pink); Purity test: sharp b.p. 100°C / f.p. 0°C.',
    ],
    quiz: [
      {
        id: '1-2-12-q1',
        question: 'Which dissolved compound is responsible for TEMPORARY hardness in natural spring water and can be removed simply by boiling?',
        options: [
          'Calcium tetraoxosulphate(VI) (CaSO₄)',
          'Calcium hydrogentrioxocarbonate(IV) (Ca(HCO₃)₂)',
          'Sodium chloride (NaCl)',
          'Magnesium chloride (MgCl₂)',
        ],
        correctIndex: 1,
        explanation: 'Heating converts soluble Ca(HCO₃)₂ into insoluble CaCO₃ scale, removing Ca²⁺ ions.',
      },
      {
        id: '1-2-12-q2',
        question: 'Which chemical added during municipal water purification causes fine clay particles to clump together and settle (coagulation)?',
        options: ['Chlorine gas', 'Potash alum (KAl(SO₄)₂)', 'Sodium fluoride', 'Ethanol'],
        correctIndex: 1,
        explanation: 'Al³⁺ ions in alum neutralise negative charges on colloidal clay particles, coagulating them into heavy flocs.',
      },
      {
        id: '1-2-12-q3',
        question: 'Why does washing soda (Na₂CO₃) soften BOTH temporary and permanent hard water?',
        options: [
          'It boils the water instantaneously',
          'CO₃²⁻ ions react with dissolved Ca²⁺ and Mg²⁺ ions to precipitate insoluble CaCO₃ and MgCO₃',
          'It turns soap into detergent',
          'It converts calcium into chlorine',
        ],
        correctIndex: 1,
        explanation: 'Precipitating Ca²⁺/Mg²⁺ as insoluble carbonates prevents them from wasting soap.',
      },
      {
        id: '1-2-12-q4',
        question: 'What is the definitive test to verify that a clear colourless liquid is PURE water rather than aqueous salt water?',
        options: [
          'It turns anhydrous CuSO₄ blue',
          'It turns blue CoCl₂ paper pink',
          'It boils sharply at 100°C and freezes sharply at 0°C at 1 atm',
          'It dissolves table salt',
        ],
        correctIndex: 2,
        explanation: 'Salt water also turns CuSO₄ blue, whereas only pure water boils sharply at 100°C and freezes at 0°C.',
      },
      {
        id: '1-2-12-q5',
        question: 'Why do synthetic soapless detergents lather well even in permanently hard borehole water?',
        options: [
          'They contain Na₂CO₃',
          'Their calcium and magnesium salts are water-soluble and form no scum',
          'They boil water automatically',
          'They destroy Ca²⁺ nuclei',
        ],
        correctIndex: 1,
        explanation: 'Sulphonate detergents do not precipitate with Ca²⁺ or Mg²⁺, avoiding scum formation.',
      },
      {
        id: '1-2-12-q6',
        question: 'During town water treatment, why is a controlled small amount of Chlorine gas bubbled through filtered water?',
        options: [
          'To soften permanent hardness',
          'To kill pathogenic bacteria and waterborne microorganisms',
          'To precipitate clay flocs',
          'To lower water density',
        ],
        correctIndex: 1,
        explanation: 'Chlorination disinfects water by destroying disease-causing microbes.',
      },
      {
        id: '1-2-12-q7',
        question: 'How does an ion-exchange (Permutit) softening column remove Ca²⁺ ions from hard water?',
        options: [
          'By freezing Ca²⁺ at the top',
          'By swapping Ca²⁺ and Mg²⁺ ions in water for harmless Na⁺ ions held on the resin',
          'By adding excess H₂SO₄',
          'By filtering out water molecules',
        ],
        correctIndex: 1,
        explanation: 'Hardness ions stick to the resin while Na⁺ (which forms no soap scum) enters the softened water.',
      },
      {
        id: '1-2-12-q8',
        question: 'Which is a genuine health/practical ADVANTAGE of drinking moderately hard water?',
        options: [
          'It coats kettle elements with thick insulating scale',
          'It supplies calcium ions needed for strong bones/teeth and prevents toxic lead dissolution in pipes',
          'It wastes double the amount of bar soap',
          'It destroys factory boilers',
        ],
        correctIndex: 1,
        explanation: 'Calcium strengthens bones and teeth and forms an insoluble protective carbonate lining inside old lead plumbing.',
      },
    ],
  },
];
