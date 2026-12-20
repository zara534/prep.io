import { DefinitionItem, LessonSection } from './types';

export interface LessonEnrichment {
  extraMinutes?: number;
  definitions?: DefinitionItem[];
  sections: LessonSection[];
  examTraps?: string[];
}

export const CHEM_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '1-1-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Laboratory Apparatus, SI Units & Significant Figures',
        paragraphs: [
          'Paper 3 practical chemistry and JAMB objective questions frequently test SI units, glassware precision, and hazard symbols. Never measure a fixed titration volume with a beaker or measuring cylinder—only a Pipette (±0.05 cm³) or Burette (±0.05 cm³) gives analytical accuracy.',
        ],
        equation: '1 dm³ = 1 L = 1,000 cm³ = 1,000 mL   |   K = °C + 273   |   Density (ρ) = Mass (g) / Volume (cm³)',
        table: {
          headers: ['Apparatus / Quantity', 'Exact Use / SI Unit', 'Precision / Safety Note'],
          rows: [
            ['Burette & Pipette', 'Titration delivery (variable vs. fixed 25.0 cm³)', 'Read lower meniscus for colourless liquids; upper meniscus for dark KMnO₄.'],
            ['Volumetric Flask', 'Preparing exact standard solutions (e.g. 250 cm³)', 'Make up to etched calibration mark at eye level.'],
            ['Conical Flask', 'Holds analyte solution during titration', 'Swirl safely without splashing droplets out.'],
            ['SI Base Units', 'Mass (kg), Temp (K), Amount (mol), Volume (m³)', 'Always convert cm³ ÷ 1,000 → dm³ in molarity formulas!'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Unit & Density Problem',
          body: 'Problem: A metallic cube of mass 54.0 g displaces 20.0 cm³ of water at 27 °C. Find its density in g/cm³ and its temperature in Kelvin.\nStep 1 (Density): ρ = m ÷ V = 54.0 g ÷ 20.0 cm³ = 2.70 g/cm³ (Aluminium!).\nStep 2 (Kelvin): T = °C + 273 = 27 + 273 = 300 K.',
        },
      },
      {
        title: '5. Common Laboratory Hazard Symbols & First Aid',
        paragraphs: [
          'Follow strict safety discipline inside the lab: ALWAYS add concentrated acid SLOWLY to water (never water to acid—exothermic splashing!), waft gas odours gently with your hand instead of inhaling directly over the test tube, and store alkali metals (Na, K) immersed under paraffin oil to block moisture and oxygen.',
        ],
        bullets: [
          {
            label: 'Corrosive (Conc. H₂SO₄, NaOH)',
            detail: 'Destroys skin and clothing; rinse affected skin immediately under running cold water for 15 minutes.',
          },
          {
            label: 'Flammable (Ethanol, Hexane, H₂)',
            detail: 'Keep far away from Bunsen flames; use a water bath or electric mantle when heating organic solvents.',
          },
          {
            label: 'Oxidizing (KMnO₄, HNO₃, H₂O₂)',
            detail: 'Intensifies fires by supplying oxygen even without open air.',
          },
        ],
      },
    ],
  },
  '1-1-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Laws of Chemical Combination & Conservation Worked Problems',
        paragraphs: [
          'Modern chemistry rests on four quantitative laws governing how matter combines: Conservation of Mass (Lavoisier), Definite Proportions (Proust), Multiple Proportions (Dalton), and Reciprocal Proportions (Richter).',
        ],
        equation: 'Total Mass of Reactants = Total Mass of Products   |   Mass Ratio in Pure Compound = Constant',
        bullets: [
          {
            label: 'Law of Conservation of Mass',
            detail: 'Matter is neither created nor destroyed in a chemical reaction (inside a sealed container). When wood burns openly, gas escapes—so mass only looks lower if you forget to weigh CO₂ and H₂O vapour!',
          },
          {
            label: 'Law of Multiple Proportions',
            detail: 'When Carbon combines with Oxygen to form CO (12 g C : 16 g O) and CO₂ (12 g C : 32 g O), the oxygen masses combining with fixed 12 g C form a simple whole-number ratio 16 : 32 = 1 : 2.',
          },
        ],
        callout: {
          kind: 'example',
          title: 'Worked Conservation & Definite Proportions Check',
          body: 'Problem: 24.0 g of Carbon burns completely in Oxygen to produce 88.0 g of CO₂. (a) What mass of O₂ reacted? (b) If 6.0 g of Carbon burns completely, what mass of CO₂ forms?\nStep 1: Mass of O₂ = Mass of CO₂ − Mass of C = 88.0 − 24.0 = 64.0 g.\nStep 2: By Definite Proportions, ratio C : CO₂ = 24 : 88 = 3 : 11. So 6.0 g C yields (11 ÷ 3) × 6.0 = 22.0 g CO₂.',
        },
      },
    ],
  },
  '1-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Graham’s Law of Diffusion & Kinetic Heating Curve Calculations',
        paragraphs: [
          'At constant temperature and pressure, lighter gas particles move faster and diffuse more rapidly than heavier ones. Thomas Graham quantified this inverse square-root relationship using Relative Molecular Mass (Mr) or Vapour Density (d).',
        ],
        equation: 'R₁ / R₂ = √(M₂ / M₁) = √(d₂ / d₁)   |   t₂ / t₁ = √(M₂ / M₁)',
        callout: {
          kind: 'example',
          title: 'Worked Gas Diffusion Calculation (WAEC Favourite!)',
          body: 'Problem: 100 cm³ of Oxygen (O₂, Mr = 32) takes 40 seconds to diffuse through a porous plug. How long will 100 cm³ of Hydrogen (H₂, Mr = 2) take under identical conditions?\nGiven: t₁ (O₂) = 40 s, M₁ = 32, M₂ (H₂) = 2.\nFormula: t₂ / t₁ = √(M₂ / M₁)  →  t₂ / 40 = √(2 / 32) = √(1/16) = 1/4.\nSolve: t₂ = 40 × (1/4) = 10 seconds! (Hydrogen is 4× faster because √(32/2) = 4.)',
        },
        bullets: [
          {
            label: 'Classic NH₃ + HCl Tube Experiment',
            detail: 'Cotton soaked in conc. NH₃ (Mr = 17) and conc. HCl (Mr = 36.5) placed at opposite ends of a dry glass tube form a white ring of NH₄Cl CLOSER to the HCl end, because lighter NH₃ diffuses faster!',
          },
          {
            label: 'Latent Heat Plateaus on Heating Curves',
            detail: 'During melting (0 °C) and boiling (100 °C), temperature stays flat because heat energy breaks intermolecular forces (potential energy rises) instead of raising average kinetic energy.',
          },
        ],
      },
    ],
  },
  '1-1-3': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Concentration & Composition of Liquid Mixtures',
        paragraphs: [
          'True solutions are uniform down to molecular scale (<1 nm), Colloids scatter light beams (Tyndall Effect, 1–1000 nm, e.g. milk, smoke, starch paste), and Suspensions settle visibly upon standing (>1000 nm, e.g. chalk in water, muddy river water).',
        ],
        equation: '% by Mass (w/w) = (Mass of solute / Total mass of solution) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked Mixture Percentage Problem',
          body: 'Problem: 15.0 g of common salt (NaCl) is dissolved completely in 135.0 g of pure water. Calculate the percentage by mass of NaCl in the brine.\nStep 1 (Total solution mass): 15.0 + 135.0 = 150.0 g (don’t forget to add solute + solvent!).\nStep 2 (% w/w): (15.0 ÷ 150.0) × 100% = 10.0%.',
        },
      },
    ],
  },
  '1-1-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Step-by-Step Chromatography (Rf) & Multi-Step Separation',
        paragraphs: [
          'In paper chromatography, each dye travels a unique distance determined by its solubility in the mobile solvent versus its attraction to the stationary paper. Rf values are ALWAYS strictly less than 1.0 (0 < Rf < 1).',
        ],
        equation: 'Rf = Distance moved by dye spot ÷ Distance moved by solvent front',
        callout: {
          kind: 'example',
          title: 'Worked Rf Calculation & Sand-Salt-Iron Mixture',
          body: 'Rf Problem: A blue ink spot moves 4.2 cm from the pencil baseline while the ethanol solvent front rises 7.0 cm. Rf = 4.2 ÷ 7.0 = 0.60 (no units!).\nComplex Mixture (Iron filings + Iodine + Sand + NaCl): (1) Magnet pulls out Iron → (2) Gentle heating sublimes Iodine onto cool funnel → (3) Add water & filter to separate insoluble Sand → (4) Evaporate filtrate to recover dry NaCl crystals!',
        },
        bullets: [
          {
            label: 'Why Pencil Baseline?',
            detail: 'Draw chromatography starting lines strictly in graphite PENCIL—never ballpoint ink, which dissolves and smears into false extra spots!',
          },
          {
            label: 'Fractional vs. Simple Distillation',
            detail: 'Simple distillation needs a boiling-point gap ≥ 25–30 °C (e.g. water + salt); Fractional distillation uses a glass-bead fractionating column to separate close miscible liquids like ethanol (78 °C) and water (100 °C).',
          },
        ],
      },
    ],
  },
  '1-1-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Isotope Relative Atomic Mass (Ar) & Quantum Subshells',
        paragraphs: [
          'Relative Atomic Mass (Ar) is the weighted average mass of all naturally occurring isotopes of an element relative to 1/12 of a Carbon-12 atom. Beyond simple 2-8-8 shells, SS1–SS3 students should also recognise s, p, d subshells (s holds 2 e⁻, p holds 6 e⁻, d holds 10 e⁻) following Aufbau order: 1s 2s 2p 3s 3p 4s 3d.',
        ],
        equation: 'Ar = Σ(Isotopic Mass × % Abundance) ÷ 100   |   Max electrons in shell n = 2n²',
        callout: {
          kind: 'example',
          title: 'Worked Isotope Ar Calculation (Chlorine = 35.5)',
          body: 'Problem: Natural Chlorine consists of 75% ³⁵Cl and 25% ³⁷Cl. Calculate its relative atomic mass (Ar).\nFormula: Ar = [(35 × 75) + (37 × 25)] ÷ 100\nStep 1: 35 × 75 = 2,625; 37 × 25 = 925.\nStep 2: (2,625 + 925) ÷ 100 = 3,550 ÷ 100 = 35.5!\nBonus (Subshell config): Ca (Z = 20) = 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² (note 4s fills before 3d!).',
        },
        bullets: [
          {
            label: 'Counting Protons, Neutrons & Electrons in Ions',
            detail: 'For ²³₁₁Na⁺: protons = 11, neutrons = 23 − 11 = 12, electrons = 11 − 1 = 10. For ³⁵₁₇Cl⁻: protons = 17, neutrons = 18, electrons = 17 + 1 = 18!',
          },
          {
            label: 'Why 4s Fills Before 3d',
            detail: '4s lies slightly lower in energy than 3d when empty; yet during ionization, transition metals lose 4s electrons FIRST (e.g. Fe = [Ar] 3d⁶ 4s² → Fe²⁺ = [Ar] 3d⁶).',
          },
        ],
      },
    ],
  },
  '1-1-6': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Oxidation Number & Valency Deduction Practice',
        paragraphs: [
          'Students often confuse Latin symbols with modern names and struggle to find the Roman-numeral oxidation number inside IUPAC names like tetraoxosulphate(VI) or potassium heptaoxodichromate(VI). Master both rules right here:',
        ],
        equation: 'Sum of oxidation numbers in neutral molecule = 0   |   Sum in polyatomic ion = Charge of ion',
        callout: {
          kind: 'example',
          title: 'Worked IUPAC Roman Numeral Calculations',
          body: '1) Sulphur in H₂SO₄: 2(+1) + S + 4(−2) = 0  →  2 + S − 8 = 0  →  S = +6 → Tetraoxosulphate(VI) acid!\n2) Chromium in K₂Cr₂O₇: 2(+1) + 2Cr + 7(−2) = 0  →  2Cr − 12 = 0  →  Cr = +6 → Potassium heptaoxodichromate(VI)!\n3) Nitrogen in NO₃⁻: N + 3(−2) = −1  →  N = +5 → Trioxonitrate(V) ion!',
        },
      },
    ],
  },
  '1-1-7': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Combustion Analysis & Water-of-Crystallisation Formula Calculation',
        paragraphs: [
          'Advanced WAEC/JAMB questions determine the formula of a hydrated salt (CuSO₄·xH₂O) or an organic compound from mass loss upon strong heating. Treat anhydrous salt mass and lost water mass just like two elements!',
        ],
        equation: 'x = (moles of H₂O lost) ÷ (moles of anhydrous salt remaining)',
        callout: {
          kind: 'example',
          title: 'Worked Hydrated Salt Calculation (Finding x in Na₂CO₃·xH₂O)',
          body: 'Problem: 5.72 g of hydrated Na₂CO₃·xH₂O is heated gently to constant mass, leaving 2.12 g of dry anhydrous Na₂CO₃. Find x. (Na = 23, C = 12, O = 16, H = 1).\nStep 1 (Water lost): 5.72 − 2.12 = 3.60 g H₂O.\nStep 2 (Moles): n(Na₂CO₃) = 2.12 ÷ 106 = 0.02 mol; n(H₂O) = 3.60 ÷ 18 = 0.20 mol.\nStep 3 (Ratio): x = 0.20 ÷ 0.02 = 10 → Formula = Na₂CO₃·10H₂O!',
        },
      },
    ],
  },
  '1-1-8': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Net Ionic Equations & Mole-Mass Stoichiometry',
        paragraphs: [
          'To write a clean net ionic equation: (1) Balance the full formula equation; (2) Split ALL soluble aqueous (aq) ionic compounds into separate ions—keep solids (s), liquids (l), and gases (g) intact!; (3) Cancel identical spectator ions appearing unchanged on both sides.',
        ],
        equation: 'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)   (Net ionic equation after cancelling Na⁺ and NO₃⁻)',
        callout: {
          kind: 'example',
          title: 'Worked Stoichiometry & Limiting Reagent Problem',
          body: 'Problem: Calculate the mass of MgO formed when 4.8 g of Mg burns with 6.4 g of O₂. (2Mg + O₂ → 2MgO; Mg = 24, O = 16).\nStep 1 (Moles): n(Mg) = 4.8 ÷ 24 = 0.20 mol; n(O₂) = 6.4 ÷ 32 = 0.20 mol.\nStep 2 (Limiting Reagent): Equation ratio is 2 Mg : 1 O₂. To react all 0.20 mol Mg needs only 0.10 mol O₂! So Mg is LIMITING (O₂ is in excess by 0.10 mol).\nStep 3 (Product mass): n(MgO) = n(Mg) = 0.20 mol → Mass = 0.20 × (24 + 16) = 8.0 g MgO!',
        },
      },
    ],
  },
  '1-1-9': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Complete Mole Triangle Worked Problems (STP, Avogadro, Yield & Purity)',
        paragraphs: [
          'Every Chemistry calculation across SS1–SS3 connects back to four mole bridges: Mass ↔ Moles, Particles ↔ Moles, Gas Volume at STP ↔ Moles (22.4 dm³), and Solution Volume/Molarity ↔ Moles.',
        ],
        equation: 'n = m/M = N/Nₐ = V_stp/22.4 = C × V_dm³   |   % Yield = (Actual / Theoretical) × 100%   |   % Purity = (Pure mass / Sample mass) × 100%',
        callout: {
          kind: 'example',
          title: '3-in-1 Worked Mole Calculation (Molecules, STP Volume & % Yield)',
          body: '1) Molecules in 8.8 g CO₂ (Mr = 44): n = 8.8 ÷ 44 = 0.20 mol → N = 0.20 × 6.02 × 10²³ = 1.204 × 10²³ molecules!\n2) Volume of 0.25 mol O₂ at STP: V = 0.25 × 22.4 = 5.6 dm³ (5,600 cm³)!\n3) % Yield: CaCO₃ → CaO + CO₂. If theoretical CaO = 5.6 g but lab collects 4.48 g: % Yield = (4.48 ÷ 5.6) × 100% = 80.0%!',
        },
        bullets: [
          {
            label: 'Molarity (mol/dm³) vs. Mass Concentration (g/dm³)',
            detail: 'Always bridge the two with Molar Mass: Mass Conc. (g/dm³) = Molar Conc. (mol/dm³) × Molar Mass (g/mol). E.g. 0.5 mol/dm³ NaOH (Mr = 40) = 20 g/dm³!',
          },
          {
            label: 'Counting Atoms vs. Molecules',
            detail: '1 mol of H₂O contains 6.02 × 10²³ molecules, which equals 3 × 6.02 × 10²³ = 1.806 × 10²⁴ total ATOMS (2 H + 1 O per molecule)!',
          },
        ],
      },
    ],
  },
  '1-1-10': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Step-by-Step Worked Gas Law Problems (General, Ideal & Dalton)',
        paragraphs: [
          'Always convert Celsius to Kelvin (T = °C + 273) BEFORE plugging into ANY gas law equation—dividing by °C is the #1 guaranteed zero-mark trap in WAEC!',
        ],
        equation: 'P₁V₁/T₁ = P₂V₂/T₂   |   PV = nRT (R = 0.082 atm·dm³/mol·K = 8.314 J/mol·K)   |   P_total = P₁ + P₂ + …',
        callout: {
          kind: 'example',
          title: 'Worked General Gas Equation & Ideal Gas Problems',
          body: 'Problem A (Combined Law): 200 cm³ of N₂ at 27 °C and 760 mmHg is heated to 127 °C at 800 mmHg. Find V₂.\nStep 1 (Kelvin): T₁ = 300 K; T₂ = 400 K.\nStep 2 (Solve): V₂ = (P₁V₁T₂) ÷ (P₂T₁) = (760 × 200 × 400) ÷ (800 × 300) = 253.3 cm³!\nProblem B (Ideal Gas): Find pressure of 0.5 mol O₂ in 4.1 dm³ at 27 °C (300 K; R = 0.082).\nP = nRT ÷ V = (0.5 × 0.082 × 300) ÷ 4.1 = 12.3 ÷ 4.1 = 3.0 atm!',
        },
        bullets: [
          {
            label: 'Dalton’s Law Over Water (Aqueous Tension!)',
            detail: 'When collecting gas over water, subtract saturated vapour pressure of water: P_dry gas = P_total − P_water vapour.',
          },
          {
            label: 'Standard Temperature & Pressure (STP)',
            detail: 'Standard T = 0 °C = 273 K; Standard P = 1 atm = 760 mmHg = 101.3 kPa. At STP, 1 mol of any ideal gas occupies 22.4 dm³.',
          },
        ],
      },
    ],
  },
  '1-1-11': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Block Classification & Predicting Group/Period From Atomic Number',
        paragraphs: [
          'Given ANY atomic number Z (1–20), you can instantly pinpoint its Period (number of occupied shells) and Group (number of valence electrons in the outer shell) without memorizing a chart!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Group, Period & Compound Formula Prediction',
          body: 'Element X has Z = 12 (2, 8, 2): 3 shells → Period 3; 2 valence e⁻ → Group II (metal, forms X²⁺). Element Y has Z = 17 (2, 8, 7): 3 shells → Period 3; 7 valence e⁻ → Group VII (non-metal, forms Y⁻). Formula of compound = XY₂ (MgCl₂, ionic solid!).',
        },
      },
    ],
  },
  '1-1-12': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Explaining Anomalies & Acid-Base Nature of Period 3 Oxides',
        paragraphs: [
          'Period 3 oxides vividly demonstrate how bonding shifts from giant ionic metallic lattices (Na₂O, MgO) to amphoteric (Al₂O₃), giant covalent (SiO₂), and finally simple covalent acidic molecules (P₄O₁₀, SO₂, Cl₂O₇)!',
        ],
        table: {
          headers: ['Period 3 Oxide', 'Bonding Type', 'Acid / Base Nature with Water or Reagent'],
          rows: [
            ['Na₂O, MgO', 'Ionic', 'Basic oxides → turn red litmus blue (form NaOH, Mg(OH)₂).'],
            ['Al₂O₃', 'Ionic + Covalent', 'AMPHOTERIC oxide → reacts with BOTH acids (HCl) and alkalis (NaOH)!'],
            ['SiO₂', 'Giant Covalent', 'Weakly acidic (insoluble in water; reacts with hot conc. NaOH).'],
            ['P₄O₁₀, SO₂, SO₃', 'Simple Covalent', 'Acidic oxides → dissolve in water to form H₃PO₄, H₂SO₃, H₂SO₄!'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Why First Ionization Energy Dips at B and O',
          body: 'Moving across Period 2, IE generally rises — EXCEPT Be → B (2p¹ electron is easier to remove than full stable 2s²) and N → O (paired electrons in 2p⁴ repel each other slightly, making removal easier than half-filled stable 2p³!).',
        },
      },
    ],
  },
};
