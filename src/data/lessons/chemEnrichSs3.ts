import { LessonEnrichment } from './chemEnrichSs1';

export const CHEM_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '1-3-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Step-by-Step IUPAC Naming & Structural Isomerism Practice',
        paragraphs: [
          'Always apply the 4-step IUPAC naming sequence: (1) Find the LONGEST continuous carbon chain containing the principal functional group; (2) Number from the end giving the functional group / double bond / substituent the LOWEST possible number; (3) Name substituents alphabetically (bromo before chloro before methyl); (4) Join with hyphens between numbers/words and commas between numbers.',
        ],
        callout: {
          kind: 'example',
          title: 'Worked IUPAC Naming & Isomer Counting',
          body: 'Example 1: CH₃–CH(CH₃)–CH=CH₂ → Number from the RIGHT (double bond at C-1, methyl at C-3!) → 3-methylbut-1-ene (NOT 2-methylbut-3-ene!).\nExample 2: CH₃–CH(Cl)–CH₂–CH₃ → 2-chlorobutane (contains a chiral C-2 atom → exhibits optical isomerism!).\nIsomers of C₄H₁₀: 2 (butane, 2-methylpropane). Isomers of C₅H₁₂: 3 (pentane, 2-methylbutane, 2,2-dimethylpropane).',
        },
      },
    ],
  },
  '1-3-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Eudiometry & Hydrocarbon Combustion Formula Calculations',
        paragraphs: [
          'Gay-Lussac’s Law lets you deduce the exact formula of any gaseous hydrocarbon from the volumes of O₂ used and CO₂ formed when sparked!',
        ],
        equation: 'CₓHᵧ(g) + (x + y/4)O₂(g) → xCO₂(g) + (y/2)H₂O(l)',
        callout: {
          kind: 'example',
          title: 'Worked Hydrocarbon Combustion Problem (JAMB Classic!)',
          body: 'Problem: 20 cm³ of gaseous hydrocarbon CₓHᵧ burned completely in 100 cm³ O₂, producing 60 cm³ CO₂ and 60 cm³ steam (all at same T & P). Find its formula.\nStep 1 (Ratio by volume ÷ 20): 1 CₓHᵧ + 3 CO₂ + 3 H₂O (liquid? Here steam = 3 mol!).\nStep 2 (Count C and H): x = 3; y/2 = 3 ⇒ y = 6 → Formula = C₃H₆ (Propene)!',
        },
      },
    ],
  },
  '1-3-2': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Lab Preparation of Methane & Free-Radical Substitution Chain',
        paragraphs: [
          'Methane (CH₄) is prepared in the lab by heating anhydrous sodium ethanoate with soda-lime (NaOH + CaO; CaO prevents NaOH from fusing/attacking glass!). Under UV sunlight, alkanes undergo photochemical SUBSTITUTION with halogens.',
        ],
        equation: 'CH₃COONa(s) + NaOH(s) —CaO/Δ→ CH₄(g) + Na₂CO₃(s)   |   CH₄ + Cl₂ —UV→ CH₃Cl + HCl',
        callout: {
          kind: 'example',
          title: 'Worked Percentage Yield of Alkane Halogenation',
          body: 'Note the 3 radical steps: Initiation (Cl₂ —UV→ 2Cl•), Propagation (Cl• + CH₄ → CH₃• + HCl; CH₃• + Cl₂ → CH₃Cl + Cl•), Termination (two radicals combine). Alkanes do NOT decolourize Br₂ water in the dark!',
        },
      },
    ],
  },
  '1-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Lab Prep of Ethene, Markovnikov’s Rule & Unsaturation Tests',
        paragraphs: [
          'Ethene (C₂H₄) is prepared by dehydrating ethanol with excess conc. H₂SO₄ at 170–180 °C (note: at 140 °C with excess ethanol, you get ethoxyethane/ether instead!). In unsymmetrical alkenes (like propene), H adds to the C with MORE H atoms (Markovnikov’s Rule!).',
        ],
        equation: 'C₂H₅OH —conc. H₂SO₄ / 170 °C→ C₂H₄ + H₂O   |   CH₃–CH=CH₂ + HBr → CH₃–CHBr–CH₃ (major)',
        callout: {
          kind: 'example',
          title: 'Diagnostic Tests Separating Alkenes from Alkanes',
          body: '1) Bromine water (orange-brown) → DECOLOURIZED rapidly in the dark (forms dibromoalkane).\n2) Cold dilute acidified KMnO₄ (purple) → DECOLOURIZED (forms diol).\n(Alkanes give NO reaction with either reagent in the dark!)',
        },
      },
    ],
  },
  '1-3-4': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Lab Prep of Ethyne & Distinguishing Terminal Alkynes',
        paragraphs: [
          'Ethyne (C₂H₂, acetylene) is made by dripping cold water onto calcium dicarbide (CaC₂) — NEVER heat! It burns in oxygen (oxy-acetylene torch, >3,000 °C) for welding steel.',
        ],
        equation: 'CaC₂(s) + 2H₂O(l) → Ca(OH)₂(aq) + C₂H₂(g)   |   C₂H₂ + 2H₂ —Ni/Δ→ C₂H₆',
        callout: {
          kind: 'example',
          title: 'Terminal Alkyne Test (Distinguishing Ethyne from Ethene!)',
          body: 'Ethene decolourizes Br₂ water AND KMnO₄ just like Ethyne. How do you tell them apart? Bubble into ammoniacal CuCl or ammoniacal AgNO₃ (Tollens’): Ethyne forms a BRICK-RED precipitate (Cu₂C₂) or WHITE precipitate (Ag₂C₂) — Ethene gives NO precipitate!',
        },
      },
    ],
  },
  '1-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Classification (1°, 2°, 3°), Oxidation Ladder & Lucas/Ester Tests',
        paragraphs: [
          'The number of carbon groups attached to the carbon holding –OH dictates what oxidation with hot acidified K₂Cr₂O₇ (orange → green!) produces:',
        ],
        table: {
          headers: ['Alcohol Class', 'Example', 'Oxidation Product (K₂Cr₂O₇/H⁺)'],
          rows: [
            ['Primary (1°)', 'Ethanol (CH₃CH₂OH)', 'First Aldehyde (Ethanal), then Carboxylic Acid (Ethanoic acid)!'],
            ['Secondary (2°)', 'Propan-2-ol', 'Ketone (Propanone) — resists further oxidation!'],
            ['Tertiary (3°)', '2-methylpropan-2-ol', 'NO reaction (orange K₂Cr₂O₇ stays orange!)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Fermentation Ethanol Mass Calculation',
          body: 'Reaction: C₆H₁₂O₆ (Mr = 180) —yeast/zymase→ 2C₂H₅OH (Mr = 46) + 2CO₂.\nProblem: How many grams of ethanol form theoretically from 90 g of glucose?\nStep 1: n(glucose) = 90 ÷ 180 = 0.50 mol.\nStep 2: 1 : 2 ratio → n(ethanol) = 1.0 mol → Mass = 1.0 × 46 = 46.0 g ethanol!',
        },
      },
    ],
  },
  '1-3-6': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Reactions of Carboxylic Acids & Diagnostic Carbonate Test',
        paragraphs: [
          'Carboxylic acids (–COOH) are weak organic acids that turn blue litmus red, react with active metals (H₂↑), neutralize alkalis (salt + water), AND release brisk CO₂ effervescence with Na₂CO₃ / NaHCO₃—the classic test separating –COOH acids from weaker alcohols and phenols!',
        ],
        equation: '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑   |   CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O',
        callout: {
          kind: 'example',
          title: 'Why Ethanoic Acid Boils Higher Than Ethanol',
          body: 'Two carboxylic acid molecules pair up via TWO intermolecular hydrogen bonds (forming a cyclic DIMER), doubling effective molecular weight during boiling!',
        },
      },
    ],
  },
  '1-3-7': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Naming Esters, Acid vs. Alkaline Hydrolysis (Saponification)',
        paragraphs: [
          'To name ANY ester (R¹–COO–R²): name the ALCOHOL part FIRST ending in "-yl" (R²), then the ACID part ending in "-oate" (R¹–COO)! E.g., CH₃COOC₂H₅ (from ethanoic acid + ethanol) = Ethyl ethanoate!',
        ],
        equation: 'Fat/Oil + 3NaOH —heat→ Glycerol (Propan-1,2,3-triol) + 3 RCOONa (Soap!)',
        callout: {
          kind: 'example',
          title: 'Worked Soap vs. Detergent Comparison',
          body: 'Soaps (RCOONa) are biodegradable yet form insoluble SCUM (Ca/Mg salts) with hard water! Synthetic Detergents (alkylbenzenesulphonates) lather cleanly even in HARD water because their Ca²⁺/Mg²⁺ salts stay soluble!',
        },
      },
    ],
  },
  '1-3-8': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Identifying Monomers, Repeat Units & Natural Macromolecules',
        paragraphs: [
          'Addition polymers form with zero by-product from unsaturated alkenes (polyethene, PVC, Teflon, polystyrene). Condensation polymers join bifunctional monomers while eliminating small molecules like H₂O or HCl (nylon-6,6, Terylene/PET, proteins, starch).',
        ],
        table: {
          headers: ['Polymer', 'Type & Monomer(s)', 'Key Exam Property / Link'],
          rows: [
            ['PVC (Polyvinyl chloride)', 'Addition · Chloroethene (CH₂=CHCl)', 'Pipes, wire insulation (thermoplastic)'],
            ['Nylon-6,6', 'Condensation · Diamine + Dicarboxylic acid', 'AMIDE linkage (–CONH–), synthetic fibre'],
            ['Terylene / PET', 'Condensation · Diol + Dicarboxylic acid', 'ESTER linkage (–COO–), clothing & bottles'],
            ['Protein / Starch', 'Natural Condensation · Amino acids / Glucose', 'Peptide (amide) vs. Glycosidic (ether) link'],
          ],
        },
      },
    ],
  },
  '1-3-9': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Cracking, Reforming, Octane Rating & Nigerian Petroleum Fractions',
        paragraphs: [
          'Thermal/Catalytic Cracking breaks large low-demand heavy alkanes (e.g., C₁₂H₂₆) into smaller high-demand petrol alkanes + valuable alkenes for plastics! Reforming converts straight-chain alkanes into branched/aromatic hydrocarbons to BOOST octane number and stop engine knocking.',
        ],
        equation: 'C₁₂H₂₆ —catalyst / 500 °C→ C₈H₁₈ (octane) + C₄H₈ (butene)   |   Octane Scale: Heptane = 0, Iso-octane = 100',
        callout: {
          kind: 'example',
          title: 'Worked Octane Number Check',
          body: 'A fuel mixture containing 92% iso-octane (2,2,4-trimethylpentane) and 8% n-heptane has an Octane Rating of 92 (RON 92)! Adding ethanol or branched ethers replaces banned toxic tetraethyllead (Pb(C₂H₅)₄).',
        },
      },
    ],
  },
  '1-3-10': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Alloys Master Table & Corrosion Prevention Chemistry',
        paragraphs: [
          'An alloy is a solid metallic mixture stronger and more corrosion-resistant than its pure base metal because differently sized foreign atoms disrupt smooth layer sliding!',
        ],
        table: {
          headers: ['Alloy', 'Exact Composition', 'Key Engineering Use'],
          rows: [
            ['Steel', 'Iron (Fe) + Carbon (C, ~0.1–1.5%)', 'Bridges, buildings, car bodies'],
            ['Brass', 'Copper (Cu) + Zinc (Zn)', 'Musical instruments, padlocks, valves'],
            ['Bronze', 'Copper (Cu) + Tin (Sn)', 'Statues, bells, ship propellers'],
            ['Solder', 'Tin (Sn) + Lead (Pb)', 'Electrical circuit joints (low m.p.!)'],
            ['Duralumin', 'Aluminium (Al) + Cu + Mg + Mn', 'Aircraft fuselages (strong & light!)'],
          ],
        },
      },
    ],
  },
  '1-3-11': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Complete Blast Furnace (Iron) & Hall–Héroult (Aluminium) Equations',
        paragraphs: [
          'Match metal extraction method strictly to the Reactivity Series: K, Na, Ca, Mg, Al → Electrolysis of molten ore (too reactive for carbon!). Zn, Fe, Sn, Pb → Reduction with Carbon/CO in a furnace. Cu, Ag, Au → Mild roasting or found free (native)!',
        ],
        equation: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂   |   CaO + SiO₂ → CaSiO₃ (slag)   |   Al³⁺ + 3e⁻ → Al (Hall–Héroult)',
        callout: {
          kind: 'example',
          title: 'Why Cryolite (Na₃AlF₆) Is Added in Aluminium Extraction',
          body: 'Pure Al₂O₃ (bauxite) melts at ~2,050 °C (enormously expensive!). Adding molten Cryolite drops the melting point to ~950 °C and raises electrical conductivity. Also note graphite anodes burn away slowly as CO₂ (C + O₂ → CO₂) and must be replaced periodically!',
        },
      },
    ],
  },
  '1-3-12': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Complete WAEC Paper 3 Cation, Anion & Flame-Test Master Sheet',
        paragraphs: [
          'These exact precipitate colours and excess-reagent behaviours win maximum marks in Paper 3 practicals and Paper 1/2 analysis questions:',
        ],
        table: {
          headers: ['Ion', 'With NaOH(aq) (dropwise → excess)', 'With NH₃(aq) (dropwise → excess)', 'Flame / Extra Test'],
          rows: [
            ['Cu²⁺', 'Blue ppt → insoluble', 'Blue ppt → DEEP BLUE solution!', 'Blue-green flame'],
            ['Fe²⁺', 'Dirty green ppt → insoluble', 'Dirty green ppt → insoluble', 'Turns brown on standing (Fe³⁺)'],
            ['Fe³⁺', 'Reddish-brown ppt → insoluble', 'Reddish-brown ppt → insoluble', 'Blood-red with KSCN'],
            ['Zn²⁺', 'White ppt → SOLUBLE in excess!', 'White ppt → SOLUBLE in excess!', 'Yellow hot / white cold oxide'],
            ['Al³⁺ / Pb²⁺', 'White ppt → SOLUBLE in excess!', 'White ppt → insoluble', 'Pb²⁺ gives bright YELLOW ppt with KI!'],
            ['Ca²⁺', 'White ppt → insoluble', 'No ppt / faint', 'Brick-red flame'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Anion Confirmatory Tests (Cl⁻, Br⁻, I⁻, SO₄²⁻, NO₃⁻, CO₃²⁻)',
          body: '• Halides (+ dil. HNO₃ + AgNO₃): Cl⁻ = White ppt (soluble in NH₃) · Br⁻ = Cream ppt · I⁻ = Yellow ppt (insoluble in NH₃)!\n• SO₄²⁻ (+ dil. HCl + BaCl₂): White ppt (BaSO₄) insoluble in excess acid!\n• NO₃⁻ (Brown Ring Test): Fresh FeSO₄ + conc. H₂SO₄ down tube wall → BROWN ring!\n• CO₃²⁻ (+ dil. acid): Effervescence; CO₂ turns limewater milky!',
        },
      },
    ],
  },
  '1-3-13': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Complete WAEC Paper 3 Volumetric Titration Worked Calculation',
        paragraphs: [
          'Every acid-base titration practical follows one exact chain: Average Concordant Titres → Find Molarity with CaVa/CbVb = na/nb → Convert to g/dm³ (× Mr) → Compute % Purity or Water of Crystallization (x)! Always discard the ROUGH titre when averaging concordant values (within ±0.20 cm³).',
        ],
        equation: '(Cₐ × Vₐ) / (C_b × V_b) = nₐ / n_b   |   Conc (g/dm³) = C (mol/dm³) × Molar Mass (g/mol)',
        callout: {
          kind: 'example',
          title: 'Full Multi-Part Titration Walkthrough (WAEC Style!)',
          body: 'Given: A = 0.050 mol/dm³ H₂SO₄; B = impure NaOH (25.0 cm³ pipette). Burette readings give concordant titres: 24.90 cm³, 25.00 cm³, 25.10 cm³ (Rough = 25.80 cm³ → discard!).\nEquation: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O  (nₐ = 1, n_b = 2).\n1) Average Vₐ = (24.90 + 25.00 + 25.10) ÷ 3 = 25.00 cm³.\n2) C_b = (Cₐ × Vₐ × n_b) ÷ (V_b × nₐ) = (0.050 × 25.00 × 2) ÷ (25.0 × 1) = 0.100 mol/dm³ NaOH!\n3) Mass conc. = 0.100 × 40 = 4.00 g/dm³ pure NaOH!\n4) If 5.00 g impure sample was dissolved in 1 dm³: % Purity = (4.00 ÷ 5.00) × 100% = 80.0%!',
        },
        bullets: [
          {
            label: 'Choosing the Exact Titration Indicator',
            detail: 'Strong Acid + Strong Base → Methyl orange OR Phenolphthalein · Strong Acid + Weak Base (e.g. HCl + NH₃/Na₂CO₃) → Methyl Orange (pH 3.1–4.4) · Weak Acid + Strong Base (e.g. CH₃COOH + NaOH) → Phenolphthalein (pH 8.3–10.0)!',
          },
        ],
      },
    ],
  },
  '1-3-14': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Master Summary Table of Core Industrial Chemistry Processes',
        paragraphs: [
          'Exam questions regularly mix up catalysts, temperatures, and raw materials across Nigeria’s and the world’s key chemical industries. Review all six in one glance:',
        ],
        table: {
          headers: ['Industrial Process', 'Product & Raw Materials', 'Catalyst & Conditions'],
          rows: [
            ['Haber Process', 'NH₃ from N₂ (air) + H₂ (natural gas)', 'Finely divided Iron (Fe) · 450 °C · 200 atm'],
            ['Contact Process', 'H₂SO₄ from S/pyrites + O₂ + H₂O', 'Vanadium(V) oxide (V₂O₅) · 450 °C · 1–2 atm'],
            ['Ostwald Process', 'HNO₃ from NH₃ + O₂ + H₂O', 'Platinum-Rhodium gauze · 850–900 °C'],
            ['Solvay Process', 'Na₂CO₃ from NaCl brine + NH₃ + CaCO₃', 'No catalyst; CO₂ recycling saves cost'],
            ['Frasch Process', 'Pure Sulphur from underground beds', 'Superheated water (170 °C) + compressed air'],
            ['Downs / Hall–Héroult', 'Na (molten NaCl) / Al (bauxite + cryolite)', 'Direct current electrolysis (~600 °C / ~950 °C)'],
          ],
        },
      },
    ],
  },
};
