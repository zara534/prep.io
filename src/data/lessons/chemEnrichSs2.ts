import { LessonEnrichment } from './chemEnrichSs1';

export const CHEM_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '1-2-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. VSEPR Molecular Shapes, Bond Angles & Hybridization',
        paragraphs: [
          'Lone pairs repel bonding pairs MORE strongly than bonding pairs repel each other (LP–LP > LP–BP > BP–BP). That single rule predicts every WAEC/JAMB molecular shape and bond angle!',
        ],
        table: {
          headers: ['Molecule', 'Bond Pairs / Lone Pairs', 'Shape & Bond Angle', 'Polarity / Hybridization'],
          rows: [
            ['BeCl₂ / CO₂', '2 BP, 0 LP', 'Linear · 180°', 'Non-polar · sp'],
            ['BF₃', '3 BP, 0 LP', 'Trigonal planar · 120°', 'Non-polar · sp²'],
            ['CH₄ (Methane)', '4 BP, 0 LP', 'Tetrahedral · 109.5°', 'Non-polar · sp³'],
            ['NH₃ (Ammonia)', '3 BP, 1 LP', 'Trigonal pyramidal · 107°', 'Polar (H-bonding!) · sp³'],
            ['H₂O (Water)', '2 BP, 2 LP', 'Bent / V-shaped · 104.5°', 'Strongly polar (H-bonding!) · sp³'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Why Water Boils at 100 °C While H₂S Is a Gas (−60 °C)',
          body: 'Oxygen is far more electronegative than Sulphur, forming strong intermolecular HYDROGEN BONDS (O–H···O) between H₂O molecules. H₂S only has weak dipole–dipole forces, so H₂O needs vastly more heat to boil!',
        },
      },
    ],
  },
  '1-2-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Balancing Redox Equations & Calculating Electron Transfer',
        paragraphs: [
          'Use the ion-electron half-equation method in acidic medium: (1) Balance main atoms; (2) Balance O with H₂O; (3) Balance H with H⁺; (4) Balance charges with e⁻; (5) Equalize electrons and add both halves!',
        ],
        equation: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O   |   Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O',
        callout: {
          kind: 'example',
          title: 'Worked Redox Titration Calculation (KMnO₄ + Fe²⁺)',
          body: 'Problem: 20.0 cm³ of 0.02 mol/dm³ KMnO₄ reacts completely with 25.0 cm³ of FeSO₄ in dilute H₂SO₄. Find the molarity of Fe²⁺.\nBalanced ionic ratio: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O  (ratio 1 : 5!).\nStep 1: n(MnO₄⁻) = C × V = 0.02 × (20.0/1000) = 0.0004 mol.\nStep 2: n(Fe²⁺) = 5 × 0.0004 = 0.0020 mol.\nStep 3: [Fe²⁺] = 0.0020 ÷ (25.0/1000) = 0.08 mol/dm³!',
        },
      },
    ],
  },
  '1-2-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Acid Dilution & Basicity Stoichiometry Worked Problems',
        paragraphs: [
          'When adding distilled water to dilute an acid, the NUMBER OF MOLES of solute stays strictly constant (n₁ = n₂), giving the Dilution Equation C₁V₁ = C₂V₂. Also match acid basicity carefully (H₂SO₄ is dibasic → supplies 2 H⁺ per molecule!).',
        ],
        equation: 'C₁V₁ = C₂V₂   |   n(H⁺) = Basicity × C_acid × V_acid',
        callout: {
          kind: 'example',
          title: 'Worked Acid Dilution & Gas-Evolution Problem',
          body: 'Problem A (Dilution): What volume of water must be added to 50 cm³ of 2.0 mol/dm³ HCl to make 0.5 mol/dm³ HCl?\nStep 1: V₂ = C₁V₁ ÷ C₂ = (2.0 × 50) ÷ 0.5 = 200 cm³ (final TOTAL volume!).\nStep 2 (Water added!): V_water = V₂ − V₁ = 200 − 50 = 150 cm³! (Never answer 200 cm³!)\nProblem B (Zn + HCl): 6.5 g Zn (Ar = 65) in excess HCl yields 0.1 mol H₂ = 0.1 × 22.4 = 2.24 dm³ H₂ at STP.',
        },
      },
    ],
  },
  '1-2-3': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Preparation of Standard NaOH & Neutralization Stoichiometry',
        paragraphs: [
          'Solid NaOH pellets are deliquescent (absorb atmospheric moisture and CO₂), so NaOH is NEVER a primary standard—its exact molarity must always be standardized against a primary standard acid (like anhydrous Na₂CO₃ or oxalic acid).',
        ],
        equation: 'Mass needed (g) = Molarity (mol/dm³) × Volume (dm³) × Molar Mass (g/mol)',
        callout: {
          kind: 'example',
          title: 'Worked Standard Alkali Preparation Problem',
          body: 'Problem: Calculate the mass of KOH (Mr = 56) needed to prepare 250 cm³ of 0.40 mol/dm³ KOH solution.\nStep 1 (Volume in dm³): 250 ÷ 1,000 = 0.250 dm³.\nStep 2 (Mass): m = C × V × Mr = 0.40 × 0.250 × 56 = 5.60 g KOH!',
        },
      },
    ],
  },
  '1-2-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Salt Solubility Rules & Choosing the Exact Prep Method',
        paragraphs: [
          'Picking the right salt preparation method in WAEC Paper 2 depends 100% on solubility rules ("SPON" — Sodium, Potassium, Ammonium, and ALL Nitrates are ALWAYS soluble!):',
        ],
        table: {
          headers: ['Salt Type to Prepare', 'Best Laboratory Method', 'Textbook Example'],
          rows: [
            ['Soluble Na⁺, K⁺, NH₄⁺ salts', 'Titration (acid + alkali, then evaporate)', 'HCl + NaOH → NaCl + H₂O'],
            ['Other soluble salts (Mg, Zn, Fe, Cu)', 'Excess insoluble base/metal/carbonate + acid → filter → crystallize', 'CuO + H₂SO₄ → CuSO₄ + H₂O'],
            ['INSOLUBLE salts (AgCl, BaSO₄, PbSO₄, CaCO₃)', 'Double Decomposition (Precipitation) → filter, wash, dry', 'BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ + 2NaCl(aq)'],
            ['Anhydrous volatile chlorides (AlCl₃, FeCl₃)', 'Direct Combination (dry Cl₂ over heated metal)', '2Fe + 3Cl₂ → 2FeCl₃'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Precipitate Mass Calculation',
          body: 'Problem: Excess AgNO₃ is added to 50 cm³ of 0.20 mol/dm³ NaCl. Find the mass of white AgCl precipitated (Ag = 108, Cl = 35.5).\nStep 1: n(NaCl) = 0.20 × (50/1000) = 0.010 mol.\nStep 2: 1 : 1 ratio → n(AgCl) = 0.010 mol.\nStep 3: Mr(AgCl) = 143.5 → Mass = 0.010 × 143.5 = 1.435 g AgCl!',
        },
      },
    ],
  },
  '1-2-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked pH, pOH, Dibasic Acid & Strong Alkali Calculations',
        paragraphs: [
          'At 25 °C (298 K), the ionic product of pure water is Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol²/dm⁶, which guarantees pH + pOH = 14 for EVERY aqueous solution!',
        ],
        equation: 'pH = −log₁₀[H⁺]   |   pOH = −log₁₀[OH⁻]   |   pH + pOH = 14   |   [H⁺] = 10⁻ᵖᴴ',
        callout: {
          kind: 'example',
          title: '3 Classic JAMB pH Calculations Solved Step-by-Step',
          body: '1) 0.005 mol/dm³ H₂SO₄ (DIBASIC!): [H⁺] = 2 × 0.005 = 0.01 = 10⁻² mol/dm³ → pH = 2!\n2) 0.001 mol/dm³ NaOH (Alkali!): [OH⁻] = 10⁻³ → pOH = 3 → pH = 14 − 3 = 11!\n3) Diluting pH 2 acid by 100× (10²): [H⁺] drops by 100× from 10⁻² to 10⁻⁴ → pH RISES by 2 units to pH 4! (Each 10× dilution moves pH 1 unit closer to 7.)',
        },
      },
    ],
  },
  '1-2-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Step-by-Step Solubility Cooling & Crystallization Calculations',
        paragraphs: [
          'Always scale the solubility value (usually quoted per 100 g water or per 1,000 cm³/1 dm³ solution) to the ACTUAL mass or volume of solvent given in the exam question!',
        ],
        equation: 'Solubility (mol/dm³) = (Mass dissolved in g ÷ Mr) ÷ (Volume of solvent in dm³)',
        callout: {
          kind: 'example',
          title: 'Worked Cooling-Precipitation Problem (WAEC Paper 2 Classic)',
          body: 'Problem: At 80 °C, solubility of KNO₃ is 160 g/100 g H₂O; at 20 °C it drops to 30 g/100 g H₂O. What mass of KNO₃ crystals forms when a saturated solution containing 50 g of water cools from 80 °C to 20 °C?\nStep 1 (Per 100 g H₂O): Crystals = 160 − 30 = 130 g.\nStep 2 (Scale to 50 g H₂O): (50 ÷ 100) × 130 = 65.0 g KNO₃ crystals!',
        },
      },
    ],
  },
  '1-2-7': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Complete Faraday’s First & Second Laws Worked Calculations',
        paragraphs: [
          'Every electrolysis calculation in WAEC and JAMB boils down to finding total electrical charge Q = I × t (with time ALWAYS in SECONDS!), dividing by the Faraday constant (1 F = 96,500 C/mol e⁻) to get moles of electrons, and matching the ion’s charge (n e⁻)!',
        ],
        equation: 'Q = I × t (s)   |   m = (M × I × t) ÷ (n × 96,500)   |   1 F = 96,500 C/mol e⁻   |   m₁/E₁ = m₂/E₂',
        callout: {
          kind: 'example',
          title: 'Worked Faraday’s 1st & 2nd Law Calculations',
          body: '1st Law Problem: A current of 2.0 A flows for 1930 seconds through CuSO₄(aq). Find mass of Cu deposited (Cu = 64; Cu²⁺ + 2e⁻ → Cu, so n = 2).\nStep 1: Q = I × t = 2.0 × 1930 = 3,860 C.\nStep 2: Moles e⁻ = 3,860 ÷ 96,500 = 0.040 mol e⁻.\nStep 3: Moles Cu = 0.040 ÷ 2 = 0.020 mol → Mass = 0.020 × 64 = 1.28 g Cu!\n2nd Law Problem (Series Cells): If 0.04 mol e⁻ passes through AgNO₃ (Ag⁺, n=1) in series, moles Ag = 0.04 mol → 0.04 × 108 = 4.32 g Ag!',
        },
        bullets: [
          {
            label: 'Preferential Discharge Rule (Concentrated vs. Dilute Brine)',
            detail: 'Dilute NaCl(aq) gives H₂ (cathode) and O₂ (anode); Concentrated NaCl(aq) gives H₂ (cathode) and Cl₂ (anode) because Cl⁻ concentration overwhelms OH⁻!',
          },
          {
            label: 'Using Inert vs. Active Copper Electrodes',
            detail: 'Electrolysis of CuSO₄(aq) using platinum/carbon anodes discharges O₂ and fades the blue colour; using COPPER anodes dissolves the anode (Cu → Cu²⁺ + 2e⁻), keeping the blue Cu²⁺ concentration constant (used in refining blister copper!).',
          },
        ],
      },
    ],
  },
  '1-2-8': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Calculating Standard Cell EMF (E°cell) & Predicting Feasibility',
        paragraphs: [
          'A galvanic (voltaic) cell produces spontaneous electricity whenever E°cell is POSITIVE (> 0 V). In the Daniell cell (Zn|Zn²⁺||Cu²⁺|Cu), Zn is oxidized at the negative ANODE, and Cu²⁺ is reduced at the positive CATHODE.',
        ],
        equation: 'E°cell = E°(Cathode / Reduction) − E°(Anode / Oxidation)',
        callout: {
          kind: 'example',
          title: 'Worked Cell Potential Calculation (Zn–Cu Daniell Cell)',
          body: 'Given: Zn²⁺ + 2e⁻ → Zn (E° = −0.76 V); Cu²⁺ + 2e⁻ → Cu (E° = +0.34 V).\nStep 1: More positive value (+0.34 V) is Cathode (Cu); more negative (−0.76 V) is Anode (Zn).\nStep 2: E°cell = +0.34 − (−0.76) = +1.10 V! (Positive ⇒ spontaneous reaction!)\nSalt Bridge Role: KNO₃/KCl agar completes the internal circuit and maintains electrical neutrality by supplying counter-ions without mixing the half-cells.',
        },
      },
    ],
  },
  '1-2-9': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Average Rate, Initial Rate & Rate-Law Order Calculations',
        paragraphs: [
          'In experiments measuring gas evolved or mass lost, Rate = Change in quantity ÷ Time taken. In kinetics rate laws (Rate = k[A]ˣ[B]ʸ), doubling a first-order reactant doubles rate, while doubling a second-order reactant quadruples rate (2² = 4)!',
        ],
        equation: 'Average Rate = Δ[Product]/Δt = −Δ[Reactant]/Δt   |   Rate = k[A]ˣ[B]ʸ   |   Overall Order = x + y',
        callout: {
          kind: 'example',
          title: 'Worked Rate Calculation & Reaction Order Check',
          body: 'Problem A: Marble chips release 60 cm³ CO₂ in 30 s, then 100 cm³ total by 60 s. Initial 0–30 s rate = 60 ÷ 30 = 2.0 cm³/s; 30–60 s rate = (100−60) ÷ 30 = 1.33 cm³/s (slows as reactant drops!).\nProblem B: If Rate = k[X][Y]², doubling [X] and doubling [Y] multiplies rate by 2¹ × 2² = 8×!',
        },
      },
    ],
  },
  '1-2-10': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Writing Kc / Kp Expressions & Worked Equilibrium Calculation',
        paragraphs: [
          'NEVER include pure solids (s) or pure liquids (l) inside Kc or Kp expressions—only gases (g) and aqueous solutes (aq)! A large Kc (>> 1) means products dominate; a small Kc (<< 1) means reactants dominate.',
        ],
        equation: 'aA + bB ⇌ cC + dD   ⇒   Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)',
        callout: {
          kind: 'example',
          title: 'Worked Equilibrium Constant (Kc) Calculation',
          body: 'Reaction: N₂(g) + 3H₂(g) ⇌ 2NH₃(g). At equilibrium in a 1 dm³ vessel: [N₂] = 0.5 mol/dm³, [H₂] = 1.0 mol/dm³, [NH₃] = 2.0 mol/dm³.\nStep 1: Kc = [NH₃]² ÷ ([N₂][H₂]³).\nStep 2: Kc = (2.0)² ÷ (0.5 × 1.0³) = 4.0 ÷ 0.5 = 8.0 dm⁶/mol²!',
        },
      },
    ],
  },
  '1-2-11': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Calorimetry (mcΔT), Hess’s Law, Bond Energy & Gibbs Free Energy',
        paragraphs: [
          'Four thermochemistry equations cover virtually 100% of WAEC/JAMB energy-change calculations: Calorimetry, Bond Energies, Hess’s Law cycles, and Gibbs Free Energy (spontaneity test: ΔG < 0 means spontaneous!).',
        ],
        equation: 'q = mcΔT   |   ΔH = −q / n   |   ΔH_rxn = Σ(Bonds Broken) − Σ(Bonds Formed)   |   ΔG = ΔH − TΔS',
        callout: {
          kind: 'example',
          title: 'Worked Calorimetry & Gibbs Spontaneity Problems',
          body: 'Calorimetry: 50 cm³ of 1.0 mol/dm³ HCl reacts with 50 cm³ of 1.0 mol/dm³ NaOH (total mass = 100 g, c = 4.2 J/g·K), raising temperature by 6.8 °C.\nStep 1: q = 100 × 4.2 × 6.8 = 2,856 J = 2.856 kJ.\nStep 2: n(H₂O) = 1.0 × 0.050 = 0.050 mol → ΔH_neut = −2.856 ÷ 0.050 = −57.1 kJ/mol!\nGibbs Energy: If ΔH = +40 kJ/mol and ΔS = +0.10 kJ/mol·K at 500 K: ΔG = 40 − (500 × 0.10) = −10 kJ/mol (< 0 ⇒ Spontaneous at 500 K!).',
        },
      },
    ],
  },
  '1-2-12': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Water Hardness Removal Equations & Municipal Purification Steps',
        paragraphs: [
          'Remember temporary hardness is caused strictly by soluble Ca(HCO₃)₂ or Mg(HCO₃)₂ (removed by boiling or slaked lime), while permanent hardness comes from CaSO₄, MgSO₄, CaCl₂, or MgCl₂ (requires washing soda Na₂CO₃, ion-exchange resin, or distillation).',
        ],
        equation: 'Ca(HCO₃)₂(aq) —heat→ CaCO₃(s)↓ + H₂O(l) + CO₂(g)   |   CaSO₄(aq) + Na₂CO₃(aq) → CaCO₃(s)↓ + Na₂SO₄(aq)',
        bullets: [
          {
            label: '6 Stages of Municipal Water Treatment',
            detail: 'Screening → Coagulation/Flocculation (Alum, KAl(SO₄)₂) → Sedimentation → Sand Filtration → Disinfection/Chlorination (Cl₂ kills microbes) → Fluoridation & pH adjustment (lime).',
          },
          {
            label: 'Chemical Test for Pure Water',
            detail: 'Turns white anhydrous CuSO₄ BLUE (and blue anhydrous CoCl₂ PINK). Purity confirmed strictly by Boiling Point = 100 °C and Freezing Point = 0 °C at 1 atm!',
          },
        ],
      },
    ],
  },
  '1-2-13': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Laboratory Preparation, Drying & Confirmatory Test of Hydrogen',
        paragraphs: [
          'Always prepare dry Hydrogen using dilute HCl or H₂SO₄ on granulated Zinc (traces of CuSO₄ catalyst speed the reaction!). Never use HNO₃ (oxidizing acid gives NO₂/NO instead of H₂!) and never use Na/K (explosive!).',
        ],
        equation: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)   |   Industrial Bosch: CO + H₂O —Fe₂O₃/450 °C→ CO₂ + H₂',
        callout: {
          kind: 'example',
          title: 'Collection, Drying & Lab Test Summary',
          body: 'Collection: Over water (insoluble) OR upward delivery / downward displacement of air (14.4× lighter than air!).\nDrying Agent: Anhydrous CaCl₂ or Conc. H₂SO₄.\nConfirmatory Test: Burns in air with a pale-blue flame and gives a loud "POP" sound with a lighted splint.',
        },
      },
    ],
  },
  '1-2-14': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Complete Preparation, Oxides Classification & Ozone Notes',
        paragraphs: [
          'Oxygen is prepared in the lab either by catalytic decomposition of H₂O₂ (no heat needed!) or by heating KClO₃ with MnO₂ catalyst. Industrially, oxygen comes from fractional distillation of liquid air (−183 °C).',
        ],
        equation: '2H₂O₂(aq) —MnO₂→ 2H₂O(l) + O₂(g)   |   2KClO₃(s) —MnO₂/Δ→ 2KCl(s) + 3O₂(g)',
        bullets: [
          {
            label: 'Four Classes of Oxides',
            detail: 'Basic (CaO, MgO, Na₂O) · Acidic (CO₂, SO₂, NO₂) · Amphoteric (ZnO, Al₂O₃, PbO — react with both acid & alkali!) · Neutral (CO, NO, N₂O — no effect on litmus!).',
          },
          {
            label: 'Confirmatory Test',
            detail: 'Relights a glowing wooden splint (same as N₂O—distinguish by smell: O₂ is odourless and gives brown fumes with NO; N₂O smells sweet!).',
          },
        ],
      },
    ],
  },
  '1-2-15': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Ammonia, Haber Process & Nitric Acid (Ostwald) Master Sheet',
        paragraphs: [
          'Ammonia (NH₃) is the ONLY common alkaline gas—turning moist red litmus BLUE! Dry it strictly with quicklime (CaO), NEVER conc. H₂SO₄ or fused CaCl₂ (which react chemically with NH₃!).',
        ],
        equation: 'N₂ + 3H₂ ⇌ 2NH₃  (ΔH = −92 kJ/mol; Fe catalyst, 450 °C, 200 atm)   |   2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃',
        bullets: [
          {
            label: 'Collection & Fountain Experiment',
            detail: 'Collected by upward delivery (lighter than air). Extremely soluble in water (demonstrated by the dramatic Ammonia Fountain Experiment!).',
          },
          {
            label: 'Confirmatory Test for NH₃',
            detail: 'Gives dense WHITE fumes of NH₄Cl when brought near a glass rod dipped in conc. HCl; turns moist red litmus blue.',
          },
        ],
      },
    ],
  },
  '1-2-16': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Lab Prep of Cl₂ & HCl, Bleaching Action & Displacement Trends',
        paragraphs: [
          'Chlorine is prepared by heating MnO₂ with conc. HCl (or cold KMnO₄ + conc. HCl). It is a greenish-yellow, poisonous gas denser than air, collected by downward delivery and dried with conc. H₂SO₄.',
        ],
        equation: 'MnO₂ + 4HCl → MnCl₂ + 2H₂O + Cl₂   |   Cl₂ + H₂O ⇌ HCl + HOCl (bleaching via oxidation!)',
        bullets: [
          {
            label: 'Why Dry Cl₂ Does NOT Bleach',
            detail: 'Bleaching action requires moisture to form oxochlorate(I) acid (HOCl), which releases nascent oxygen [O] to permanently oxidize coloured dyes (contrast with SO₂, which bleaches by reversible reduction!).',
          },
          {
            label: 'Confirmatory Test for Cl₂',
            detail: 'Turns damp blue litmus paper red then bleaches it white; turns moist starch-iodide paper blue-black.',
          },
        ],
      },
    ],
  },
  '1-2-17': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Contact Process (H₂SO₄), SO₂ Lab Tests & Dilution Safety',
        paragraphs: [
          'Industrial tetraoxosulphate(VI) acid (H₂SO₄) is made via the Contact Process. Never dissolve SO₃ directly in water (creates an uncontrollable acidic mist)—absorb it into 98% conc. H₂SO₄ to form OLEUM (H₂S₂O₇), then dilute safely!',
        ],
        equation: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g) (V₂O₅, 450 °C, 1–2 atm)   |   SO₃ + H₂SO₄ → H₂S₂O₇ (Oleum)',
        bullets: [
          {
            label: 'Confirmatory Test for SO₂',
            detail: 'Decolourizes acidified purple KMnO₄ AND turns acidified orange K₂Cr₂O₇ GREEN (confirming strong reducing action!).',
          },
          {
            label: 'Four Industrial Roles of H₂SO₄',
            detail: '1) Dehy­drating agent (chars sugar C₁₂H₂₂O₁₁ → black 12C + 11H₂O); 2) Drying agent (NOT for NH₃ or H₂S!); 3) Fertilizer manufacture ((NH₄)₂SO₄, superphosphate); 4) Lead-acid car battery electrolyte.',
          },
        ],
      },
    ],
  },
  '1-2-18': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. CO₂ vs. CO, Solvay Process (Na₂CO₃) & Allotrope Comparison',
        paragraphs: [
          'Contrast harmless greenhouse gas CO₂ (acidic, extinguishes fires, turns limewater milky!) with silent killer CO (neutral, burns blue, binds irreversibly to blood haemoglobin forming carboxyhaemoglobin!).',
        ],
        equation: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂   |   Ca(OH)₂ + CO₂ → CaCO₃↓ (milky) + H₂O —excess CO₂→ Ca(HCO₃)₂ (clear!)',
        bullets: [
          {
            label: 'Diamond vs. Graphite (Bonding Explains Properties!)',
            detail: 'Diamond: tetrahedral sp³, 4 strong bonds/C → hardest natural solid, electrical insulator. Graphite: hexagonal layers sp², 3 bonds/C + 1 delocalized π e⁻ → slippery lubricant & conducts electricity!',
          },
          {
            label: 'Solvay Process Key Raw Materials',
            detail: 'Brine (NaCl), Ammonia (NH₃), and Limestone (CaCO₃) → yields NaHCO₃ precipitate, heated to produce washing soda Na₂CO₃!',
          },
        ],
      },
    ],
  },
};
