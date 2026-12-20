import { TopicLesson } from './types';

export const CHEM_SS3_PART_1: TopicLesson[] = [
  {
    topicId: '1-3-0',
    readMinutes: 10,
    diagramId: 'functional-groups',
    definitions: [
      {
        term: 'Organic Chemistry',
        definition:
          'The branch of chemistry that studies the structure, properties, composition, reactions, and synthesis of carbon-containing compounds (excluding simple inorganic carbonates, carbides, CO, and CO₂).',
      },
      {
        term: 'Catenation',
        definition:
          'The unique ability of carbon atoms to form long straight chains, branched chains, and rings by covalent single, double, or triple bonds with other carbon atoms.',
      },
      {
        term: 'Homologous Series',
        definition:
          'A family of organic compounds having the same functional group and general molecular formula, in which successive members differ by a –CH₂– (mass 14) unit, show similar chemical reactions, and display a gradual trend in physical properties.',
      },
      {
        term: 'Functional Group',
        definition:
          'An atom, group of atoms, or multiple bond (e.g. –OH, –COOH, C=C, –COO–) within an organic molecule that determines its characteristic chemical reactions.',
      },
      {
        term: 'Structural Isomerism',
        definition:
          'The existence of two or more compounds having the SAME molecular formula but DIFFERENT structural arrangements of atoms (chain, positional, or functional group isomerism), resulting in different physical and sometimes chemical properties.',
      },
    ],
    bigIdea:
      'Carbon can link endlessly with itself (catenation) to build millions of molecules—from petrol and plastics to DNA and soap. Instead of memorising millions of compounds individually, chemists organise them by Homologous Series and Functional Groups!',
    sections: [
      {
        title: '1. Why Carbon Forms Millions of Compounds & Homologous Trends',
        paragraphs: [
          'Carbon forms over 10 million known molecules thanks to tetravalency (4 covalent bonds per atom), strong C–C catenation (347 kJ mol⁻¹), multiple bonding (single/double/triple), and isomerism. Stepping down any homologous series adds one –CH₂– (+14 g mol⁻¹) per member:',
        ],
        bullets: [
          {
            label: 'Physical Trend Down a Series',
            detail: 'Molar mass and Van der Waals attractions grow steadily → boiling point, melting point, viscosity, and density INCREASE smoothly, while volatility and water solubility (for alcohols/acids) DECREASE.',
          },
          {
            label: 'Shared Chemical Pattern & Empirical Link',
            detail: 'All members share one general formula and undergo similar functional-group reactions. All open-chain alkenes (C₂H₄, C₃H₆, C₄H₈) share empirical formula CH₂ and identical composition (85.7% C, 14.3% H)!',
          },
        ],
      },
      {
        title: '2. Step-by-Step IUPAC Naming Rules & Functional Groups',
        paragraphs: [
          'Explore the Functional Group Identifier above, then apply these 4 universal IUPAC steps to name any organic structure on exams:',
        ],
        bullets: [
          {
            label: 'Step 1 — Pick Longest Carbon Chain Containing Functional Group',
            detail: 'Roots: 1 meth-, 2 eth-, 3 prop-, 4 but-, 5 pent-, 6 hex-, 7 hept-, 8 oct-. Never assume bends shorten the chain—trace carefully!',
          },
          {
            label: 'Step 2 — Number from the End Giving Lowest Locant',
            detail: 'Start counting from whichever end sits closest to the principal functional group (–COOH > –OH > C=C > halo/alkyl branches) so position numbers stay minimal.',
          },
          {
            label: 'Step 3 — Attach Prefixes Alphabetically & Group Repeats',
            detail: 'Branches/halogens go in alphabetical order (bromo- before chloro- before ethyl- before methyl-) using di-, tri- for identical groups (e.g. 2,2-dimethylpropane; 1,2-dibromoethane).',
          },
        ],
        equation: 'Example: CH₃–CH(CH₃)–CH₂–CH₃  →  Longest chain = 4 (butane), methyl at C-2  =  2-methylbutane',
      },
      {
        title: '3. Structural & Geometric (Cis–Trans) Isomerism',
        paragraphs: [
          'Isomers have the SAME molecular formula yet DIFFERENT spatial structures and properties (notice methane, ethane, and propane have ZERO isomers—alkane branching begins at Butane C₄H₁₀!):',
        ],
        table: {
          headers: ['Isomerism Type', 'Definition', 'Classic WAEC Pair'],
          rows: [
            ['Chain Isomerism', 'Different branching of carbon skeleton', 'Butane vs 2-methylpropane (C₄H₁₀: 2 isomers); Pentane (C₅H₁₂: 3 isomers)'],
            ['Positional Isomerism', 'Same functional group at different carbon positions', 'Propan-1-ol vs Propan-2-ol; But-1-ene vs But-2-ene'],
            ['Functional Group Isomerism', 'Same molecular formula, DIFFERENT functional groups!', 'Ethanol (CH₃CH₂OH) vs Methoxymethane (CH₃OCH₃), both C₂H₆O; Propanoic acid vs Methyl ethanoate'],
            ['Geometric (Cis–Trans) Isomerism', 'Restricted C=C rotation with 2 different groups on each C', 'Cis-but-2-ene vs Trans-but-2-ene (NOT present in propene or but-1-ene!)'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Two Fast Organic Isomer & Naming Traps',
          body: '1) Always trace the LONGEST continuous chain: CH₃–CH₂–CH(CH₃)–CH₃ is 2-methylbutane (NOT 1-methylbutane or 3-methylbutane)!  2) Cis–trans isomerism requires TWO different atoms/groups attached to EACH carbon of the C=C double bond!',
        },
      },
    ],
    examTraps: [
      'Successive members of any homologous series differ by one –CH₂– unit (molar mass difference of 14 g mol⁻¹).',
      'Alkane isomerism begins at n = 4 (Butane has 2 isomers: n-butane and 2-methylpropane); Pentane (C₅H₁₂) has 3 isomers.',
      'Boiling point increases smoothly down a homologous series because larger molecules experience stronger intermolecular Van der Waals forces.',
    ],
    recap: [
      'Carbon forms millions of compounds via tetravalency, catenation, multiple bonds, and isomerism.',
      'Homologous series share general formula, functional group, chemical properties, and –CH₂– (14 mass units) step.',
      'IUPAC naming picks longest chain and numbers closest to principal functional group/branch.',
      'Isomers share molecular formula but differ in structure (chain, positional, functional group) or 3D cis/trans arrangement.',
    ],
    quiz: [
      {
        id: '1-3-0-q1',
        question: 'The ability of carbon atoms to link covalently with one another into long chains and rings is called',
        options: ['polymerisation', 'catenation', 'saponification', 'isomerisation'],
        correctIndex: 1,
        explanation: 'Carbon exhibits exceptional catenation due to the high bond strength of C–C single bonds.',
      },
      {
        id: '1-3-0-q2',
        question: 'Successive members of any homologous series always differ in formula and molar mass by',
        options: ['–CH₃ and 15 g mol⁻¹', '–CH₂– and 14 g mol⁻¹', '–OH and 17 g mol⁻¹', '–CH₄ and 16 g mol⁻¹'],
        correctIndex: 1,
        explanation: 'Each step up a homologous series adds one carbon (12) and two hydrogens (2), totalling –CH₂– (14).',
      },
      {
        id: '1-3-0-q3',
        question: 'Which pair of organic compounds illustrates FUNCTIONAL GROUP isomerism?',
        options: [
          'Butane and 2-methylpropane',
          'Ethanol (CH₃CH₂OH) and Methoxymethane (CH₃OCH₃)',
          'But-1-ene and But-2-ene',
          'Methane and Ethane',
        ],
        correctIndex: 1,
        explanation: 'Both share molecular formula C₂H₆O, yet one is an alcohol (–OH) and the other is an ether (–O–).',
      },
      {
        id: '1-3-0-q4',
        question: 'What is the IUPAC systematic name for the branched alkane  CH₃–CH(CH₃)–CH₂–CH₃?',
        options: ['2-methylbutane', '3-methylbutane', '1-methylbutane', 'Pentane'],
        correctIndex: 0,
        explanation: 'Longest continuous chain has 4 carbons (butane); numbering from the left places the methyl substituent at C-2.',
      },
      {
        id: '1-3-0-q5',
        question: 'How many structural isomers exist for Pentane (C₅H₁₂)?',
        options: ['1', '2', '3', '5'],
        correctIndex: 2,
        explanation: 'C₅H₁₂ forms 3 structural isomers: pentane, 2-methylbutane, and 2,2-dimethylpropane.',
      },
      {
        id: '1-3-0-q6',
        question: 'Why does the boiling point of alkanes rise steadily from methane (CH₄) to octane (C₈H₁₈)?',
        options: [
          'C–C covalent bonds become ionic',
          'Increasing molecular size and surface area strengthen intermolecular Van der Waals forces',
          'Octane forms strong hydrogen bonds',
          'Methane is a solid at room temperature',
        ],
        correctIndex: 1,
        explanation: 'Larger electron clouds induce stronger temporary-dipole Van der Waals attractions requiring more thermal energy to vaporise.',
      },
      {
        id: '1-3-0-q7',
        question: 'Which property is SHARED by ALL members of the alkene homologous series (C₂H₄, C₃H₆, C₄H₈, C₅H₁₀)?',
        options: [
          'Identical boiling point',
          'Identical empirical formula (CH₂) and same percentage composition of carbon & hydrogen',
          'Identical physical state at 25°C',
          'Identical density',
        ],
        correctIndex: 1,
        explanation: 'All alkenes follow CₙH₂ₙ, simplifying to the empirical ratio CH₂ (~85.7% C, ~14.3% H).',
      },
      {
        id: '1-3-0-q8',
        question: 'Which pair exhibits GEOMETRIC (cis–trans) isomerism?',
        options: ['Ethene', 'But-2-ene', 'Propane', 'Ethanol'],
        correctIndex: 1,
        explanation: 'But-2-ene (CH₃CH=CHCH₃) has restricted C=C rotation with different groups (H and CH₃) on each doubly bonded carbon.',
      },
    ],
  },
  {
    topicId: '1-3-1',
    readMinutes: 9,
    diagramId: 'functional-groups',
    definitions: [
      {
        term: 'Hydrocarbon',
        definition:
          'An organic compound composed EXCLUSIVELY of Carbon and Hydrogen atoms (e.g. CH₄, C₂H₄, C₂H₂, C₆H₆). Compounds containing O, N, or Cl (like ethanol or chloroform) are hydrocarbon derivatives, NOT hydrocarbons!',
      },
      {
        term: 'Saturated vs Unsaturated Hydrocarbon',
        definition:
          'A saturated hydrocarbon contains ONLY carbon–carbon single covalent bonds (alkanes, cycloalkanes); an unsaturated hydrocarbon contains at least one carbon–carbon double (C=C) or triple (C≡C) covalent bond (alkenes, alkynes).',
      },
      {
        term: 'Aliphatic vs Aromatic Hydrocarbon (Benzene)',
        definition:
          'Aliphatic hydrocarbons consist of open chains or non-aromatic rings (alkanes, alkenes, alkynes); Aromatic hydrocarbons contain one or more conjugated planar benzene rings (C₆H₆) stabilised by delocalised π-electrons.',
      },
    ],
    bigIdea:
      'Hydrocarbons contain ONLY Carbon and Hydrogen—yet arranging those two elements into single bonds (alkanes), double bonds (alkenes), triple bonds (alkynes), or delocalised rings (benzene) produces vastly different fuels and chemical reactivities!',
    sections: [
      {
        title: '1. Classification Map of Pure Hydrocarbons & Combustion Flames',
        paragraphs: [
          'Pure hydrocarbons contain ONLY Carbon and Hydrogen (never O, N, or halogens!). Notice how percentage of carbon controls flame sootiness: low-carbon Methane burns clean blue, whereas high-carbon Ethyne and Benzene (~92.3% C) burn with smoky luminous sooty flames!',
        ],
        table: {
          headers: ['Family', 'General Formula', 'Bonding & Reactivity Class', 'Key Representative'],
          rows: [
            ['Alkanes (Aliphatic, Saturated)', 'CₙH₂ₙ₊₂', 'Only C–C single bonds; unreactive, undergoes UV Substitution', 'Methane (CH₄), Butane (C₄H₁₀)'],
            ['Alkenes (Aliphatic, Unsaturated)', 'CₙH₂ₙ', 'At least one C=C double bond; Addition & Polymerisation', 'Ethene (C₂H₄), Propene (C₃H₆)'],
            ['Alkynes (Aliphatic, Unsaturated)', 'CₙH₂ₙ₋₂', 'At least one C≡C triple bond; 2-stage Addition & metal acetylides', 'Ethyne / Acetylene (C₂H₂)'],
            ['Cycloalkanes (Alicyclic)', 'CₙH₂ₙ (n ≥ 3)', 'Closed ring with single C–C bonds (saturated isomer of alkene!)', 'Cyclohexane (C₆H₁₂)'],
            ['Arenes / Aromatic', 'CₙH₂ₙ₋₆ (e.g. C₆H₆)', 'Flat hexagon with 6 delocalised π-electrons (resonance)', 'Benzene (C₆H₆), Methylbenzene'],
          ],
        },
      },
      {
        title: '2. Benzene’s Resonance Structure: Why All Six Bonds Are Identical',
        paragraphs: [
          'If Benzene (C₆H₆) truly had Kekulé’s three fixed C=C double bonds alternating with three C–C single bonds, it would decolourise bromine water rapidly and show alternating short/long bond lengths. Instead, experiments reveal three remarkable truths:',
        ],
        bullets: [
          {
            label: 'Identical Intermediate Bond Lengths (0.139 nm)',
            detail: 'All six carbon–carbon bonds have the EXACT same length halfway between a C–C single bond (0.154 nm) and C=C double bond (0.134 nm)—drawn as a hexagon with an inscribed circle!',
          },
          {
            label: 'Delocalised Aromatic π-Electron Cloud',
            detail: 'Six p-electrons spread evenly in continuous rings above and below the planar hexagon, lowering enthalpy by ~150 kJ mol⁻¹ (Resonance Stabilisation Energy!).',
          },
        ],
      },
      {
        title: '3. Characteristic Reactions of Benzene (Substitution Over Addition)',
        paragraphs: [
          'To preserve its ultra-stable aromatic ring, benzene strongly favours ELECTROPHILIC SUBSTITUTION (replacing an –H with another group) rather than breaking its delocalised π-ring by addition:',
        ],
        bullets: [
          {
            label: 'Nitration (Conc. HNO₃ + Conc. H₂SO₄ at 55°C)',
            detail: 'H₂SO₄ generates NO₂⁺ electrophile: C₆H₆ + HNO₃ → C₆H₅NO₂ (pale yellow oily Nitrobenzene) + H₂O.',
          },
          {
            label: 'Halogenation (Br₂ / Cl₂ with FeBr₃ or AlCl₃ Catalyst)',
            detail: 'Substitutes cleanly in the dark with catalyst: C₆H₆ + Br₂ —[FeBr₃]→ C₆H₅Br (bromobenzene) + HBr↑ (no catalyst + dark = no rapid Br₂ water fade!).',
          },
          {
            label: 'Sulphonation & Rare High-Pressure Addition',
            detail: 'Fuming H₂SO₄ gives benzenesulphonic acid (C₆H₅SO₃H). Only under brutal conditions (H₂ + Ni catalyst, 200°C, high pressure) does benzene force addition to Cyclohexane (C₆H₁₂)!',
          },
        ],
        equation: 'Nitration: C₆H₆ + HNO₃  ──[conc. H₂SO₄, 55°C]──▶  C₆H₅NO₂ (Nitrobenzene) + H₂O',
        callout: {
          kind: 'exam-trap',
          title: 'Two Hydrocarbon Classification Traps',
          body: '1) Ethanol (C₂H₅OH) and Chloroform (CHCl₃) are NOT hydrocarbons because they contain O or Cl!  2) Cyclohexane (C₆H₁₂) shares formula CₙH₂ₙ with hex-1-ene yet is a SATURATED hydrocarbon that does not fade bromine water!',
        },
      },
    ],
    examTraps: [
      'Hydrocarbons contain ONLY C and H atoms—compounds with O, Cl, or N are NOT hydrocarbons.',
      'Cyclohexane (C₆H₁₂) is a SATURATED cyclic hydrocarbon yet shares the general formula CₙH₂ₙ with open-chain alkenes!',
      'Benzene undergoes SUBSTITUTION (preserving its stable delocalised ring) rather than easy addition, and burns with a very smoky sooty flame.',
    ],
    recap: [
      'Hydrocarbons = compounds of C and H only: Saturated (single C–C) vs Unsaturated (C=C or C≡C).',
      'Benzene (C₆H₆) has a flat hexagonal ring with delocalised π-electrons, giving high stability and preference for substitution.',
      'Alkenes/alkynes rapidly decolourise bromine water & KMnO₄; alkanes & benzene do not.',
      'Higher C:H ratio (alkynes, benzene) produces smokier, sootier flames.',
    ],
    quiz: [
      {
        id: '1-3-1-q1',
        question: 'Which compound below is strictly classified as a HYDROCARBON?',
        options: ['Ethanol (C₂H₅OH)', 'Chloroform (CHCl₃)', 'Benzene (C₆H₆)', 'Ethanoic acid (CH₃COOH)'],
        correctIndex: 2,
        explanation: 'Benzene contains exclusively Carbon and Hydrogen atoms.',
      },
      {
        id: '1-3-1-q2',
        question: 'Why does Benzene (C₆H₆) resist rapid addition reactions with bromine water at room temperature, preferring substitution instead?',
        options: [
          'Benzene contains only ionic bonds',
          'Its six π-electrons are delocalised evenly around the planar hexagonal ring, conferring extra resonance stability',
          'Benzene has only 4 valence electrons total',
          'Bromine cannot touch liquids',
        ],
        correctIndex: 1,
        explanation: 'Addition would break the stable delocalised aromatic electron ring, so substitution is strongly favoured.',
      },
      {
        id: '1-3-1-q3',
        question: 'Which hydrocarbon formula represents an UNSATURATED open-chain compound?',
        options: ['C₃H₈', 'C₄H₁₀', 'C₃H₆', 'C₂H₆'],
        correctIndex: 2,
        explanation: 'C₃H₆ (propene) follows CₙH₂ₙ and contains a C=C double bond.',
      },
      {
        id: '1-3-1-q4',
        question: 'When benzene is warmed at ~55°C with a nitrating mixture of concentrated HNO₃ and concentrated H₂SO₄, what type of reaction occurs?',
        options: [
          'Complete combustion',
          'Electrophilic substitution forming nitrobenzene',
          'Polymerisation into polythene',
          'Saponification',
        ],
        correctIndex: 1,
        explanation: 'Conc. H₂SO₄ generates NO₂⁺ electrophile, substituting a hydrogen atom on the benzene ring to give C₆H₅NO₂.',
      },
      {
        id: '1-3-1-q5',
        question: 'Why does benzene burn in an open evaporating dish with a noticeably smokier, sootier flame than hexane (C₆H₁₄)?',
        options: [
          'Benzene contains water',
          'Benzene has a much higher percentage by mass of carbon (~92.3%), leading to incomplete combustion of unburnt carbon soot',
          'Hexane contains oxygen',
          'Benzene boils at 500°C',
        ],
        correctIndex: 1,
        explanation: 'High C:H ratio requires far more O₂ per gram of fuel, leaving glowing unburnt carbon soot particles.',
      },
      {
        id: '1-3-1-q6',
        question: 'Which structural property holds true for all six carbon–carbon bonds in a real benzene molecule?',
        options: [
          'Three short double bonds and three long single bonds',
          'All six C–C bonds have identical length intermediate between a single and a double bond',
          'All six bonds are ionic',
          'Two bonds are triple bonds',
        ],
        correctIndex: 1,
        explanation: 'Delocalisation makes every C–C bond in the hexagon completely equivalent (bond order ~1.5).',
      },
      {
        id: '1-3-1-q7',
        question: 'Which compound is a saturated cyclic isomer of hex-1-ene (C₆H₁₂)?',
        options: ['Benzene (C₆H₆)', 'Cyclohexane (C₆H₁₂)', 'Hexyne (C₆H₁₀)', 'Hexane (C₆H₁₄)'],
        correctIndex: 1,
        explanation: 'Cyclohexane closes into a ring, dropping 2 hydrogens to C₆H₁₂ while keeping all C–C bonds single.',
      },
      {
        id: '1-3-1-q8',
        question: 'Which general formula corresponds to open-chain alkynes with one triple bond?',
        options: ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙH₂ₙ₊₁OH'],
        correctIndex: 2,
        explanation: 'Alkynes follow CₙH₂ₙ₋₂ (starting at Ethyne, C₂H₂).',
      },
    ],
  },
  {
    topicId: '1-3-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Alkanes (Paraffins)',
        definition:
          'Saturated aliphatic hydrocarbons with the general formula CₙH₂ₙ₊₂ containing only carbon–carbon and carbon–hydrogen single covalent bonds (tetrahedral sp³, 109.5°). Historically called paraffins ("little affinity") due to their chemical inertness.',
      },
      {
        term: 'Free-Radical Substitution Reaction',
        definition:
          'The characteristic reaction of alkanes with halogens (e.g. Cl₂ or Br₂) initiated by ultraviolet (UV) light or sunlight, in which halogen atoms progressively replace hydrogen atoms one by one.',
      },
      {
        term: 'Complete vs Incomplete Combustion',
        definition:
          'Complete combustion in excess oxygen burns alkanes to CO₂ and H₂O with maximum heat; incomplete combustion in limited air forms poisonous CO and/or black carbon soot (C) alongside water.',
      },
    ],
    bigIdea:
      'Alkanes have strong, non-polar C–C and C–H single bonds with zero exposed double-bond electrons—so acids, alkalis, and KMnO₄ bounce right off them! Only burning in fire or UV-powered chlorine radical swaps wake them up.',
    sections: [
      {
        title: '1. Physical Trends, Tetrahedral Geometry & Natural Methane Sources',
        paragraphs: [
          'Every carbon in an alkane (CₙH₂ₙ₊₂) is sp³ tetrahedral (109.5°). Because C–C and C–H bonds are nearly non-polar and saturated, alkanes remain insoluble in water (float as oil/fuel layers), dissolve in non-polar solvents, and stay untouched by cold acids, alkalis, or KMnO₄:',
        ],
        bullets: [
          {
            label: 'State Progression at Room Temperature',
            detail: 'C₁–C₄ (Methane, Ethane, Propane, Butane) = GASES (natural gas & LPG cooking cylinders); C₅–C₁₇ = LIQUIDS (petrol, kerosene, diesel); C₁₈+ = WAXY SOLIDS (paraffin wax, Vaseline).',
          },
          {
            label: 'Natural Occurrence & Safety Note',
            detail: 'Methane is the primary component (~85–95%) of natural gas, anaerobic biogas/swamp gas from decaying organic waste, and hazardous "firedamp" explosive gas in coal mines.',
          },
        ],
      },
      {
        title: '2. Laboratory Preparation (Soda Lime Decarboxylation) & Combustion',
        paragraphs: [
          'Heat dry powdered anhydrous Sodium ethanoate (CH₃COONa) mixed with Soda Lime (solid NaOH + CaO) strongly in a hard glass test tube and collect Methane gas over water:',
        ],
        bullets: [
          {
            label: 'Why Use Soda Lime Instead of Pure NaOH?',
            detail: 'Pure NaOH is deliquescent (absorbs water) and melts to etch and crack hot glass tubes; adding quicklime CaO keeps the reactant mass dry, porous, and non-corrosive to glass.',
          },
          {
            label: 'Decarboxylation Step-Down Trick',
            detail: 'One carbon locks into Na₂CO₃! Heating Sodium ethanoate (2 C’s) produces Methane (1 C); heating Sodium propanoate (3 C’s) produces Ethane (2 C’s)!',
          },
          {
            label: 'Complete vs Incomplete Combustion',
            detail: 'Excess air: CH₄ + 2O₂ → CO₂ + 2H₂O (clean pale-blue non-luminous flame). Poorly ventilated stove: 2CH₄ + 3O₂ → 2CO(toxic!) + 4H₂O (+ black soot C).',
          },
        ],
        equation:
          'Lab Prep: CH₃COONa + NaOH —[CaO, Δ]→ Na₂CO₃ + CH₄↑   |   UV Chlorination: CH₄ + Cl₂ —[UV]→ CH₃Cl + HCl',
      },
      {
        title: '3. Free-Radical UV Substitution & Industrial Cracking',
        paragraphs: [
          'Under diffused UV/sunlight (direct bright sunlight triggers an explosion!), Cl₂ cleaves homolytically into Chlorine free radicals (Cl•) in three chain stages (Initiation → Propagation → Termination), swapping all four H atoms one at a time while releasing steamy acidic HCl gas at every step:',
        ],
        bullets: [
          {
            label: 'Stepwise Chlorination Cascade',
            detail: 'CH₄ → CH₃Cl (chloromethane) → CH₂Cl₂ (dichloromethane) → CHCl₃ (trichloromethane/chloroform anaesthetic) → CCl₄ (tetrachloromethane, dense non-polar fire extinguisher/solvent). Excess CH₄ favours CH₃Cl; excess Cl₂ drives through to CCl₄!',
          },
          {
            label: 'Thermal & Catalytic Cracking',
            detail: 'Breaks long heavy diesel alkanes over Al₂O₃/SiO₂ (~500°C) into extra petrol plus alkenes: e.g. C₁₂H₂₆ → C₈H₁₈ + 2C₂H₄.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Essential Alkane Traps',
          body: '1) Soda lime decarboxylation ALWAYS trims ONE carbon into Na₂CO₃ (sodium propanoate → ETHANE)!  2) Alkanes NEVER decolourise bromine water in the dark—UV light is mandatory for free-radical substitution!',
        },
      },
    ],
    examTraps: [
      'Alkanes react with Chlorine by SUBSTITUTION in UV light, liberating HCl gas alongside chloroalkanes — they do NOT decolourise bromine water in the dark!',
      'Notice the lab prep equation loses ONE carbon atom into Na₂CO₃: Sodium PROPANOATE (C₂H₅COONa) + Soda lime yields ETHANE (C₂H₆), while Sodium ETHANOATE yields METHANE (CH₄)!',
      'In methane + chlorine, complete substitution produces four chlorinated products (CH₃Cl, CH₂Cl₂, CHCl₃, CCl₄), all releasing HCl.',
    ],
    recap: [
      'Alkanes (CₙH₂ₙ₊₂) are saturated tetrahedral hydrocarbons; C₁–C₄ gases, C₅–C₁₇ liquids, C₁₈+ waxy solids.',
      'Lab prep: Heat anhydrous sodium ethanoate + soda lime (NaOH/CaO) → CH₄ + Na₂CO₃.',
      'Main reactions: clean combustion, UV halogenation (stepwise substitution producing HCl), and cracking.',
      'Inert to cold acids, alkalis, Br₂ water in dark, and acidified KMnO₄.',
    ],
    quiz: [
      {
        id: '1-3-2-q1',
        question: 'Which reagent pair is heated together in the laboratory to prepare Methane gas?',
        options: [
          'Calcium carbide and cold water',
          'Anhydrous sodium ethanoate and soda lime (NaOH/CaO)',
          'Ethanol and excess concentrated H₂SO₄ at 170°C',
          'Marble chips and dilute HCl',
        ],
        correctIndex: 1,
        explanation: 'CH₃COONa + NaOH(CaO) → Na₂CO₃ + CH₄↑ is the standard decarboxylation prep for methane.',
      },
      {
        id: '1-3-2-q2',
        question: 'Why does soda lime (NaOH + CaO) work better than pure sodium hydroxide pellets in the laboratory preparation of methane?',
        options: [
          'CaO turns methane into ethene',
          'CaO is non-deliquescent and stops molten NaOH from attacking and cracking hot glass',
          'Pure NaOH explodes with ethanoate',
          'CaO acts as a liquid solvent',
        ],
        correctIndex: 1,
        explanation: 'Adding CaO keeps the mixture dry, porous, and less corrosive to hot glass test tubes.',
      },
      {
        id: '1-3-2-q3',
        question: 'What type of reaction takes place when methane reacts with chlorine gas under diffused ultraviolet sunlight?',
        options: ['Addition', 'Free-radical substitution', 'Esterification', 'Neutralisation'],
        correctIndex: 1,
        explanation: 'Chlorine atoms replace hydrogen atoms stepwise (CH₄ → CH₃Cl → ... → CCl₄), evolving HCl at each step.',
      },
      {
        id: '1-3-2-q4',
        question: 'If anhydrous Sodium PROPANOATE (CH₃CH₂COONa) is heated with soda lime instead of sodium ethanoate, which alkane is produced?',
        options: ['Methane (CH₄)', 'Ethane (C₂H₆)', 'Propane (C₃H₈)', 'Butane (C₄H₁₀)'],
        correctIndex: 1,
        explanation: 'Decarboxylation removes the –COONa carbon into Na₂CO₃, leaving a 2-carbon chain: Ethane (C₂H₆).',
      },
      {
        id: '1-3-2-q5',
        question: 'Which physical state holds for the first four alkanes (Methane to Butane) at ordinary room temperature and pressure?',
        options: ['Waxy solids', 'Volatile liquids', 'Colourless gases', 'Ionic crystals'],
        correctIndex: 2,
        explanation: 'C₁–C₄ alkanes have low molar mass and weak Van der Waals forces, boiling well below room temperature.',
      },
      {
        id: '1-3-2-q6',
        question: 'What happens when methane gas is bubbled in the dark through reddish-brown bromine water?',
        options: [
          'Bromine water turns colourless instantly',
          'No visible decolourisation occurs because methane is saturated and needs UV light',
          'White precipitate falls out',
          'Solution catches bright flame',
        ],
        correctIndex: 1,
        explanation: 'Lacking C=C double bonds, alkanes do not undergo addition with bromine water in the dark.',
      },
      {
        id: '1-3-2-q7',
        question: 'What toxic gas is produced when butane in a poorly ventilated kitchen stove burns in INSUFFICIENT oxygen?',
        options: ['Sulphur(IV) oxide', 'Carbon(II) oxide (CO)', 'Ammonia', 'Hydrogen chloride'],
        correctIndex: 1,
        explanation: 'Incomplete hydrocarbon combustion yields poisonous carbon monoxide (CO) and soot.',
      },
      {
        id: '1-3-2-q8',
        question: 'Cracking one molecule of dodecane (C₁₂H₂₆) produces one molecule of octane (C₈H₁₈) and two molecules of which hydrocarbon?',
        options: ['Methane (CH₄)', 'Ethene (C₂H₄)', 'Ethane (C₂H₆)', 'Propene (C₃H₆)'],
        correctIndex: 1,
        explanation: 'C₁₂H₂₆ − C₈H₁₈ = C₄H₈, which splits cleanly into 2 × C₂H₄ (ethene).',
      },
    ],
  },
  {
    topicId: '1-3-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Alkenes (Olefins)',
        definition:
          'Unsaturated aliphatic hydrocarbons with general formula CₙH₂ₙ containing at least one carbon–carbon double covalent bond (C=C, trigonal planar sp², 120°), starting with Ethene (C₂H₄).',
      },
      {
        term: 'Addition Reaction',
        definition:
          'A chemical reaction characteristic of unsaturated compounds in which two or more atoms/groups add directly across a C=C double or C≡C triple bond, converting it into a saturated single-bonded product without losing any atoms.',
      },
      {
        term: 'Addition Polymerisation',
        definition:
          'The joining together of thousands of small unsaturated monomer molecules (such as ethene) under high pressure, heat, and catalyst to form one giant macromolecule polymer (such as polythene) with no small by-product eliminated.',
      },
    ],
    bigIdea:
      'Think of the C=C double bond in Ethene like a tightly coiled spring with extra π-electrons exposed on the outside! Whenever Br₂, H₂, HCl, H₂O, or KMnO₄ approaches, the double bond snaps open eagerly for ADDITION reactions.',
    sections: [
      {
        title: '1. Lab Preparation of Ethene & Dehydration Temperature Control',
        paragraphs: [
          'Ethene (C₂H₄) is made cleanly in school labs by dehydrating ethanol (removing H and OH as H₂O), with temperature strictly deciding the final molecule:',
        ],
        bullets: [
          {
            label: 'Method 1 — Excess Conc. H₂SO₄ at 170°C–180°C',
            detail: 'Intramolecular dehydration yields Ethene gas: CH₃CH₂OH → CH₂=CH₂ + H₂O. Wash evolved gas through NaOH(aq) bottle to scrub acidic SO₂ and CO₂ side-charring impurities before collecting Ethene over water!',
          },
          {
            label: 'Method 2 — Vapour over Alumina (Al₂O₃ at 350°C)',
            detail: 'Dry clean catalytic alternative avoiding corrosive acid foaming: ethanol vapour passes over heated Al₂O₃ granules → pure Ethene + steam.',
          },
          {
            label: 'The 140°C Excess-Ethanol Trap',
            detail: 'Cooler heating (~140°C) with ethanol in excess forces TWO ethanol molecules to condense intermolecularly into Ethoxyethane (diethyl ether, C₂H₅–O–C₂H₅) instead of ethene!',
          },
        ],
        equation: 'CH₃CH₂OH(l)  ──[excess conc. H₂SO₄, 170°C]──▶  CH₂=CH₂(g) + H₂O(l)',
      },
      {
        title: '2. Five Signature Addition Reactions & Markovnikov’s Rule',
        paragraphs: [
          'Exposed π-electrons in C=C open eagerly to bond two atoms across the double bond, turning planar sp² carbons (120°) into tetrahedral sp³ single bonds:',
        ],
        bullets: [
          {
            label: '1) Hydrogenation (H₂ / Ni, 180°C)',
            detail: 'C₂H₄ + H₂ → C₂H₆ (Ethane). Used industrially to harden liquid vegetable oils into solid margarine.',
          },
          {
            label: '2) Halogenation (Br₂ Water or Cl₂ in Dark)',
            detail: 'C₂H₄ + Br₂ → CH₂Br–CH₂Br (1,2-dibromoethane, colourless). Instantly decolourises reddish-brown bromine water even in the dark!',
          },
          {
            label: '3) Hydration & Oxidation (Baeyer’s KMnO₄)',
            detail: 'Steam + H₃PO₄ catalyst (300°C, 60 atm) manufactures Ethanol. Cold KMnO₄ turns purple → colourless (acidic) or brown MnO₂ (alkaline), producing Ethan-1,2-diol (glycol)!',
          },
          {
            label: '4) Hydrogen Halides & Markovnikov’s Rule',
            detail: 'Adding HBr to unsymmetrical propene (CH₃CH=CH₂): H⁺ bonds to the =CH₂ carbon already carrying MORE hydrogens ("the rich get richer"), giving 2-bromopropane (CH₃CHBrCH₃) major product!',
          },
          {
            label: '5) Addition Polymerisation',
            detail: 'High pressure + trace O₂/Ziegler–Natta catalyst turns n CH₂=CH₂ into long tough chains of Poly(ethene) / Polythene!',
          },
        ],
      },
      {
        title: '3. Flame Behaviour & Distinguishing Methane vs Ethene vs Ethyne',
        paragraphs: [
          'Because Ethene has a higher carbon % than Methane, it burns with a bright smoky luminous yellow flame in air. Keep all three simple hydrocarbon tests straight:',
        ],
        bullets: [
          {
            label: 'Methane (Alkane — Saturated)',
            detail: 'Clean pale-blue flame; FAILS to fade Br₂ water or cold KMnO₄ in the dark.',
          },
          {
            label: 'Ethene (Alkene — Double Bond)',
            detail: 'Smoky luminous flame; fades Br₂ water & KMnO₄ rapidly; gives NO precipitate with ammoniacal AgNO₃ or CuCl.',
          },
          {
            label: 'Ethyne (Terminal Alkyne — Triple Bond)',
            detail: 'Very sooty flame; fades Br₂ water & KMnO₄; PLUS forms yellow-white Ag₂C₂↓ or brick-red Cu₂C₂↓ precipitates!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'How to Tell Ethene Apart from Ethyne & Methane!',
          body: 'Bromine water and KMnO₄ turn colourless for BOTH Ethene and Ethyne! To tell Ethene apart from Ethyne cleanly, pass each into ammoniacal CuCl or ammoniacal AgNO₃—ONLY Ethyne produces a brick-red or yellowish-white precipitate!',
        },
      },
    ],
    examTraps: [
      'Dehydrating ethanol with excess conc. H₂SO₄ at 170°C yields ETHENE; at 140°C with excess ethanol it yields DIETHYL ETHER.',
      'Ethene burns with a BRIGHT LUMINOUS SMOKY flame (higher % carbon than methane), whereas methane burns with a faint clean blue flame.',
      'Bromine water (orange-brown → colourless) and cold KMnO₄ (purple → colourless) confirm C=C or C≡C unsaturation, NOT distinguishing alkenes from alkynes on their own!',
    ],
    recap: [
      'Alkenes (CₙH₂ₙ) contain a C=C double bond (sp², 120° planar).',
      'Lab prep of ethene: dehydration of ethanol by excess conc. H₂SO₄ at 170°C (or Al₂O₃ at 350°C).',
      'Characteristic reaction = Addition across C=C (with H₂, Br₂, HX, H₂O, and self-polymerisation to polythene).',
      'Unsaturation test: rapidly decolourises bromine water and cold acidified KMnO₄.',
    ],
    quiz: [
      {
        id: '1-3-3-q1',
        question: 'In the laboratory preparation of Ethene from Ethanol using concentrated H₂SO₄, what exact role does conc. H₂SO₄ play and at what temperature?',
        options: [
          'Oxidising agent at 25°C',
          'Dehydrating agent at ~170°C',
          'Reducing agent at 140°C',
          'Polymerisation catalyst at 0°C',
        ],
        correctIndex: 1,
        explanation: 'Conc. H₂SO₄ removes H and OH as H₂O from ethanol molecules at 170°C–180°C to yield ethene.',
      },
      {
        id: '1-3-3-q2',
        question: 'Which rapid visual test distinguishes Ethene gas from Ethane gas in the dark?',
        options: [
          'Bubbling each through limewater',
          'Bubbling each through reddish-brown bromine water (ethene decolourises it instantly; ethane shows no change)',
          'Testing with dry blue litmus paper',
          'Cooling to 0°C',
        ],
        correctIndex: 1,
        explanation: 'Bromine adds cleanly across ethene’s C=C bond forming colourless 1,2-dibromoethane.',
      },
      {
        id: '1-3-3-q3',
        question: 'What organic product forms when Ethene reacts with steam (H₂O) at 300°C and 60 atm over phosphoric(V) acid (H₃PO₄) catalyst?',
        options: ['Ethane', 'Ethanol', 'Ethanoic acid', 'Ethoxyethane'],
        correctIndex: 1,
        explanation: 'Catalytic hydration adds H and OH across the C=C bond to manufacture industrial ethanol.',
      },
      {
        id: '1-3-3-q4',
        question: 'What happens when ethene reacts with cold acidified potassium tetraoxomanganate(VII), KMnO₄?',
        options: [
          'Purple solution turns colourless, forming ethan-1,2-diol',
          'Solution turns bright green and precipitates carbon',
          'Ethene converts into methane',
          'White silver acetylide forms',
        ],
        correctIndex: 0,
        explanation: 'Mild oxidation across C=C reduces purple MnO₄⁻ to colourless Mn²⁺ while adding two –OH groups (glycol).',
      },
      {
        id: '1-3-3-q5',
        question: 'If ethanol is warmed with concentrated H₂SO₄ at 140°C with ethanol in excess instead of 170°C, what major organic product forms?',
        options: ['Ethene', 'Ethoxyethane (diethyl ether)', 'Methane', 'Chloroethane'],
        correctIndex: 1,
        explanation: 'At 140°C, intermolecular dehydration joins two ethanol molecules into C₂H₅–O–C₂H₅.',
      },
      {
        id: '1-3-3-q6',
        question: 'In industrial cracking, what does passing Ethene under high pressure and catalyst produce?',
        options: ['Poly(ethene) / Polythene', 'PVC', 'Terylene', 'Cellulose'],
        correctIndex: 0,
        explanation: 'Addition polymerisation joins thousands of C₂H₄ monomers into long poly(ethene) chains.',
      },
      {
        id: '1-3-3-q7',
        question: 'By Markovnikov’s rule, adding HBr to propene (CH₃–CH=CH₂) gives predominantly',
        options: ['1-bromopropane', '2-bromopropane', 'propane', '1,2-dibromopropane'],
        correctIndex: 1,
        explanation: 'H⁺ adds to the =CH₂ carbon (already bearing 2 H atoms), leaving Br⁻ to bond at the middle C-2 carbon.',
      },
      {
        id: '1-3-3-q8',
        question: 'During the lab prep of ethene from ethanol and conc. H₂SO₄, why is the evolving gas bubbled through NaOH(aq) before collection over water?',
        options: [
          'To add water vapour',
          'To scrub out acidic SO₂ and CO₂ gas impurities produced by side charring oxidation',
          'To convert ethene into ethyne',
          'To cool the gas below 0°C',
        ],
        correctIndex: 1,
        explanation: 'Hot conc. H₂SO₄ partially oxidises ethanol into SO₂ and CO₂, which alkaline NaOH absorbs cleanly.',
      },
    ],
  },
  {
    topicId: '1-3-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Alkynes',
        definition:
          'Highly unsaturated aliphatic hydrocarbons with general formula CₙH₂ₙ₋₂ containing at least one carbon–carbon triple covalent bond (C≡C, linear sp, 180°), exemplified by Ethyne / Acetylene (C₂H₂).',
      },
      {
        term: 'Terminal Alkyne Substitution',
        definition:
          'A special reaction of ethyne and alk-1-ynes (where a hydrogen is bonded directly to a sp-hybridised triply bonded carbon, ≡C–H) in which that slightly acidic hydrogen is replaced by Ag⁺ or Cu⁺ ions from ammoniacal silver nitrate or copper(I) chloride to form insoluble metal acetylides.',
      },
    ],
    bigIdea:
      'Ethyne (Acetylene) packs a triple C≡C bond into just two carbons—making it hot enough to slice thick steel plates in oxy-acetylene torches and uniquely reactive with silver and copper reagents to distinguish it cleanly from Ethene!',
    sections: [
      {
        title: '1. Room-Temperature Calcium Carbide Prep & Gas Scrubber',
        paragraphs: [
          'Unlike methane (needs strong heating) or ethene (needs 170°C), Ethyne (HC≡CH, linear sp, 180°) generates briskly at ordinary room temperature simply by dripping cold water onto lumps of Calcium dicarbide (CaC₂):',
        ],
        bullets: [
          {
            label: 'Lab Reaction & Safety',
            detail: 'CaC₂(s) + 2H₂O(l) → Ca(OH)₂(aq) + C₂H₂(g)↑. Placed over a layer of dry sand in the flask to absorb exothermic heat safely.',
          },
          {
            label: 'Purification Scrubbing',
            detail: 'Raw CaC₂ contains Ca₃P₂/CaS impurities releasing smelly PH₃ and H₂S; bubbling through acidified CuSO₄(aq) strips them cleanly before collecting pure sweetish ethyne over water.',
          },
        ],
        equation: 'CaC₂(s) + 2H₂O(l) → Ca(OH)₂(aq) + HC≡CH(g)↑   |   3 HC≡CH  ──[red-hot Fe tube]──▶  C₆H₆ (Benzene)',
      },
      {
        title: '2. Two-Stage Addition Reactions & Trimerisation to Benzene',
        paragraphs: [
          'Because a triple bond holds TWO reactive π-bonds, one mole of Ethyne adds up to TWO moles of H₂, Br₂, or HCl stepwise—passing through an alkene intermediate first:',
        ],
        bullets: [
          {
            label: 'Hydrogenation & Bromination (2 Moles Needed!)',
            detail: 'C₂H₂ + H₂ —[Ni]→ C₂H₄ (ethene) + H₂ → C₂H₆ (ethane). With Br₂: C₂H₂ + 2Br₂ → CHBr₂–CHBr₂ (1,1,2,2-tetrabromoethane, fading reddish-brown Br₂ water completely).',
          },
          {
            label: 'Addition of HCl → PVC Monomer',
            detail: 'HC≡CH + HCl —[HgCl₂ catalyst]→ CH₂=CHCl (chloroethene / vinyl chloride), which polymerises into tough PVC water pipes!',
          },
          {
            label: 'Cyclic Polymerisation to Aromatic Benzene',
            detail: 'Passing dry ethyne through a red-hot iron/quartz tube (~500°C) joins three ethyne rings cleanly: 3 HC≡CH → C₆H₆ (Benzene)!',
          },
        ],
      },
      {
        title: '3. Terminal ≡C–H Acetylide Tests & Oxy-Acetylene Welding',
        paragraphs: [
          'Only ethyne and alk-1-ynes have a hydrogen atom bonded directly to a triply bonded sp carbon (≡C–H), making that proton slightly acidic enough to swap for Ag⁺ or Cu⁺ ions:',
        ],
        bullets: [
          {
            label: 'Confirmatory Precipitation Distinction from Ethene',
            detail: 'Ammoniacal Copper(I) chloride [Cu(NH₃)₂Cl] → BRICK-RED ppt (Cu₂C₂↓). Ammoniacal Silver nitrate [Ag(NH₃)₂NO₃] → YELLOWISH-WHITE ppt (Ag₂C₂↓, shock-explosive when dry!). Ethene gives ZERO precipitate!',
          },
          {
            label: 'Sooty Air Burn vs 3,000°C Oxy-Acetylene Torch',
            detail: 'In air, ~92.3% carbon makes ethyne burn with dense black soot. Fed with pure O₂ in welding blowpipes (2C₂H₂ + 5O₂ → 4CO₂ + 2H₂O), combustion reaches >3,000°C to slice and weld steel!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Terminal ≡C–H Requirement Trap!',
          body: 'Only ETHYNE (HC≡CH) and terminal alk-1-ynes (like But-1-yne, CH₃CH₂C≡CH) form precipitates with ammoniacal CuCl or AgNO₃! Internal alkynes like But-2-yne (CH₃C≡CCH₃) lack a ≡C–H hydrogen and give NO precipitate!',
        },
      },
    ],
    examTraps: [
      'Both Ethene and Ethyne decolourise Br₂ water and KMnO₄; ONLY terminal alkynes like Ethyne give brick-red Cu₂C₂↓ with ammoniacal CuCl or pale-yellow Ag₂C₂↓ with ammoniacal AgNO₃!',
      'Dry copper(I) acetylide and silver acetylide are shock-sensitive explosives—keep them wet and destroy carefully with dilute acid.',
      'Heating ethyne in a red-hot iron tube cyclises 3 molecules directly into aromatic BENZENE (C₆H₆)!',
    ],
    recap: [
      'Alkynes (CₙH₂ₙ₋₂) contain a linear C≡C triple bond (sp, 180°).',
      'Lab prep: CaC₂(s) + 2H₂O(l) → Ca(OH)₂ + C₂H₂↑ (at room temperature!).',
      'Two-stage addition: 1 mol C₂H₂ absorbs up to 2 mol H₂, Br₂, or HCl; 3 mol C₂H₂ polymerises to Benzene.',
      'Confirmatory distinction from ethene: brick-red ppt with ammoniacal CuCl; yellow-white ppt with ammoniacal AgNO₃.',
    ],
    quiz: [
      {
        id: '1-3-4-q1',
        question: 'How is Ethyne (acetylene) gas conveniently prepared at room temperature in the laboratory?',
        options: [
          'Heating sodium ethanoate with soda lime',
          'Adding cold water dropwise onto calcium dicarbide (CaC₂)',
          'Heating ethanol with excess conc. H₂SO₄ at 170°C',
          'Reacting zinc with dilute hydrochloric acid',
        ],
        correctIndex: 1,
        explanation: 'CaC₂(s) + 2H₂O(l) → Ca(OH)₂(aq) + C₂H₂(g)↑ proceeds rapidly at room temperature.',
      },
      {
        id: '1-3-4-q2',
        question: 'Which reagent distinguishes ETHYNE gas cleanly from ETHENE gas?',
        options: [
          'Bromine water in the dark',
          'Ammoniacal copper(I) chloride solution (gives a brick-red precipitate ONLY with ethyne)',
          'Cold acidified KMnO₄',
          'Moist blue litmus paper',
        ],
        correctIndex: 1,
        explanation: 'Both ethene and ethyne decolourise Br₂ water and KMnO₄, whereas only terminal alkynes react with Cu(NH₃)₂⁺ or Ag(NH₃)₂⁺.',
      },
      {
        id: '1-3-4-q3',
        question: 'How many moles of bromine (Br₂) can react completely by addition with ONE mole of Ethyne (C₂H₂)?',
        options: ['1 mole', '2 moles', '3 moles', '4 moles'],
        correctIndex: 1,
        explanation: 'Breaking a triple bond down to a single bond requires 2 moles of Br₂, forming 1,1,2,2-tetrabromoethane (CHBr₂CHBr₂).',
      },
      {
        id: '1-3-4-q4',
        question: 'Passing dry ethyne gas through a red-hot iron/quartz tube polymerises three molecules of C₂H₂ directly into',
        options: ['polythene', 'benzene (C₆H₆)', 'hexane', 'ethanol'],
        correctIndex: 1,
        explanation: 'Cyclic trimerisation: 3 HC≡CH → C₆H₆.',
      },
      {
        id: '1-3-4-q5',
        question: 'What is the geometric shape and H–C≡C bond angle in an Ethyne (HC≡CH) molecule?',
        options: [
          'Tetrahedral, 109.5°',
          'Trigonal planar, 120°',
          'Linear, 180°',
          'Bent, 104.5°',
        ],
        correctIndex: 2,
        explanation: 'sp-hybridised carbons in ethyne arrange all four atoms in a straight line (180°).',
      },
      {
        id: '1-3-4-q6',
        question: 'Which compound will NOT form a precipitate with ammoniacal silver trioxonitrate(V) despite having a triple bond?',
        options: ['Ethyne (HC≡CH)', 'Propyne (CH₃C≡CH)', 'But-2-yne (CH₃C≡CCH₃)', 'But-1-yne (CH₃CH₂C≡CH)'],
        correctIndex: 2,
        explanation: 'But-2-yne is an internal alkyne lacking an acidic terminal ≡C–H hydrogen atom.',
      },
      {
        id: '1-3-4-q7',
        question: 'Why does Ethyne burn in open air with a heavily smoking, luminous soot flame yet burn with a blazing clean ~3,000°C flame in an oxy-acetylene welding torch?',
        options: [
          'Air turns ethyne into methane',
          'Pure oxygen supply ensures complete combustion of ethyne’s high carbon content (~92.3% C)',
          'Nitrogen catalyses soot production only in torches',
          'Welding torches use liquid water',
        ],
        correctIndex: 1,
        explanation: 'In pure O₂, complete combustion (2C₂H₂ + 5O₂ → 4CO₂ + 2H₂O) releases intense heat without unburnt soot.',
      },
      {
        id: '1-3-4-q8',
        question: 'Addition of ONE mole of HCl to one mole of Ethyne produces chloroethene (vinyl chloride), which polymerises into',
        options: ['Polythene', 'Polyvinyl chloride (PVC)', 'Terylene', 'Nylon-6,6'],
        correctIndex: 1,
        explanation: 'CH₂=CHCl monomers undergo addition polymerisation to yield rigid PVC pipes and insulation.',
      },
    ],
  },
  {
    topicId: '1-3-5',
    readMinutes: 11,
    definitions: [
      {
        term: 'Alkanols (Alcohols)',
        definition:
          'Organic hydroxy compounds with general formula CₙH₂ₙ₊₁OH (R–OH), containing the hydroxyl (–OH) functional group attached to a saturated sp³ carbon atom.',
      },
      {
        term: 'Primary, Secondary & Tertiary Alkanols',
        definition:
          'Classified by how many alkyl groups attach to the carbon bearing –OH: Primary (1°, RCH₂OH, e.g. ethanol); Secondary (2°, R₂CHOH, e.g. propan-2-ol); Tertiary (3°, R₃COH, e.g. 2-methylpropan-2-ol).',
      },
      {
        term: 'Fermentation',
        definition:
          'An anaerobic biochemical process in which yeast enzymes (zymase) convert simple sugars such as glucose into ethanol and carbon(IV) oxide at ~25–37°C: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑.',
      },
    ],
    bigIdea:
      'Swap one H on Ethane for an –OH group and Ethanol instantly jumps from an insoluble gas (−89°C) to a water-miscible liquid (+78°C)! Why? Intermolecular Hydrogen Bonding—and how the –OH carbon sits decides what Ethanol oxidises into!',
    sections: [
      {
        title: '1. Preparing Ethanol (Fermentation vs Hydration) & Absolute Alcohol',
        paragraphs: [
          'Ethanol (C₂H₅OH) is produced industrially either biologically from farm starch/sugar or chemically from crude-oil ethene:',
        ],
        bullets: [
          {
            label: 'Anaerobic Fermentation (Batch, Renewable)',
            detail: 'Starch (cassava/maize) is hydrolysed by malt diastase → maltose → glucose (or sucrose by invertase), then yeast ZYMASE ferments glucose anaerobically at 30–37°C: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑. Stop oxygen entry or Acetobacter bacteria sour it into vinegar!',
          },
          {
            label: 'Concentrating to Absolute Ethanol',
            detail: 'Yeast dies around ~14–15% alcohol; fractional distillation yields 95.6% rectified spirit (azeotrope), which is refluxed over Quicklime (CaO) and redistilled to obtain 100% anhydrous "absolute" ethanol!',
          },
          {
            label: 'Direct Ethene Hydration (Continuous)',
            detail: 'CH₂=CH₂(g) + H₂O(g) —[H₃PO₄ catalyst, 300°C, 60 atm]→ CH₃CH₂OH(l) (high purity, zero CO₂ wasted).',
          },
        ],
        equation:
          'C₆H₁₂O₆  ──[Yeast zymase, 35°C]──▶  2C₂H₅OH + 2CO₂↑   |   C₁₂H₂₂O₁₁ + H₂O  ──[Invertase]──▶  2 C₆H₁₂O₆',
      },
      {
        title: '2. Hydrogen Bonding, Physical Trends & Classic Alkanol Reactions',
        paragraphs: [
          'Because –OH hydrogen-bonds strongly between molecules and with H₂O, ethanol boils at +78°C (vs −24°C for its isomer methoxymethane CH₃OCH₃!) and mixes completely with water (solubility drops in long-chain butanol/pentanol). Key reactions:',
        ],
        bullets: [
          {
            label: 'With Sodium Metal & Esterification',
            detail: '2C₂H₅OH + 2Na → 2C₂H₅O⁻Na⁺ (sodium ethoxide) + H₂↑ (gentler than Na + water). With alkanoic acid + conc. H₂SO₄ → sweet fruity Ester + water!',
          },
          {
            label: 'Dehydration & Iodoform Test',
            detail: 'Excess conc. H₂SO₄ at 170°C → Ethene (140°C → diethyl ether). Warming ethanol (or any CH₃CH(OH)– alcohol) with I₂ + NaOH produces a bright yellow antiseptic precipitate of Iodoform (CHI₃↓)!',
          },
        ],
      },
      {
        title: '3. Distinguishing 1°, 2° & 3° Alcohols (Oxidation & Lucas Test)',
        paragraphs: [
          'Warming with acidified K₂Cr₂O₇ (orange → GREEN) AND testing with Lucas Reagent (anhydrous ZnCl₂ in conc. HCl) separate all three alcohol classes cleanly:',
        ],
        table: {
          headers: ['Alcohol Class', 'Carbon with –OH', 'Acidified K₂Cr₂O₇ Product', 'Lucas Reagent (ZnCl₂/HCl)'],
          rows: [
            ['Primary (1°) e.g. Ethanol', '–CH₂OH (2 H’s)', 'Alkanal (distil) → Alkanoic acid (reflux); Orange → Green', 'No cold turbidity (stays clear)'],
            ['Secondary (2°) e.g. Propan-2-ol', '–CHOH– (1 H)', 'Alkanone (Ketone) only; Orange → Green', 'Turns cloudy within ~5 minutes'],
            ['Tertiary (3°) e.g. 2-methylpropan-2-ol', '–C(OH)– (0 H’s)', 'NO reaction — stays ORANGE!', 'Turns cloudy IMMEDIATELY!'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Alcohols Are Neutral (NOT Alkalis!) Despite Having –OH!',
          body: 'Never confuse covalent –OH in Ethanol (C₂H₅OH) with ionic OH⁻ in NaOH! Pure aqueous ethanol is pH 7 neutral (zero effect on litmus), fails to fizz with Na₂CO₃, and does not conduct electricity!',
        },
      },
    ],
    examTraps: [
      'Aqueous ethanol is NEUTRAL to litmus (it does NOT ionise to release OH⁻ like NaOH!).',
      '1° alcohol oxidises → aldehyde (alkanal) → carboxylic acid (alkanoic acid); 2° alcohol → ketone (alkanone); 3° alcohol does NOT oxidise with acidified K₂Cr₂O₇.',
      'During yeast fermentation, ethanol concentration stops naturally around ~14–15% because higher alcohol kills the yeast cells (zymase denatures).',
    ],
    recap: [
      'Alkanols (CₙH₂ₙ₊₁OH) hydrogen-bond with themselves and water (high b.p., water-miscible for C₁–C₃).',
      'Prepared by yeast fermentation (zymase, ~35°C, anaerobic) or catalytic hydration of ethene (H₃PO₄, 300°C).',
      'React with Na (gives H₂), conc. H₂SO₄ at 170°C (dehydration → alkene), carboxylic acids (esterification).',
      'Lucas test (ZnCl₂/conc. HCl) & K₂Cr₂O₇ oxidation distinguish 1°, 2°, and 3° alcohols.',
    ],
    quiz: [
      {
        id: '1-3-5-q1',
        question: 'Which enzyme complex inside yeast directly converts glucose into ethanol and carbon(IV) oxide during fermentation?',
        options: ['Diastase', 'Maltase', 'Zymase', 'Pepsin'],
        correctIndex: 2,
        explanation: 'Yeast secretes zymase to ferment glucose anaerobically: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.',
      },
      {
        id: '1-3-5-q2',
        question: 'Why does an aqueous solution of pure Ethanol fail to turn red litmus paper blue despite containing an –OH group?',
        options: [
          'Ethanol is a strong acid',
          'Ethanol is covalent and does not ionise in water to produce free hydroxide (OH⁻) ions',
          'Ethanol destroys litmus dye immediately',
          'Ethanol contains no hydrogen',
        ],
        correctIndex: 1,
        explanation: 'Unlike ionic metal hydroxides (NaOH), the C–O–H bond in alcohols stays covalent in water (neutral pH 7).',
      },
      {
        id: '1-3-5-q3',
        question: 'Which alcohol class FAILS to turn warm orange acidified potassium heptaoxodichromate(VI) (K₂Cr₂O₇) green?',
        options: [
          'Primary alcohol (propan-1-ol)',
          'Secondary alcohol (propan-2-ol)',
          'Tertiary alcohol (2-methylpropan-2-ol)',
          'Methanol',
        ],
        correctIndex: 2,
        explanation: 'Tertiary carbons carrying –OH lack an attached hydrogen atom needed to form a C=O double bond without breaking C–C bonds.',
      },
      {
        id: '1-3-5-q4',
        question: 'When Ethanol is heated under REFLUX with excess acidified K₂Cr₂O₇, what is the final organic product and observed colour change?',
        options: [
          'Ethene; solution turns purple',
          'Ethanoic acid; solution changes from orange to green',
          'Propanone; solution turns blue',
          'Ethyl ethanoate; no colour change',
        ],
        correctIndex: 1,
        explanation: 'Refluxing oxidises primary ethanol first to ethanal and completely through to ethanoic acid (CH₃COOH) while Cr₂O₇²⁻ reduces to green Cr³⁺.',
      },
      {
        id: '1-3-5-q5',
        question: 'Why does ethanol (b.p. 78°C) boil much higher than its functional isomer methoxymethane (CH₃OCH₃, b.p. −24°C)?',
        options: [
          'Ethanol has greater molar mass',
          'Ethanol molecules form strong intermolecular hydrogen bonds via their –OH group, whereas CH₃OCH₃ cannot',
          'Methoxymethane is ionic',
          'Ethanol contains a double bond',
        ],
        correctIndex: 1,
        explanation: 'Hydrogen attached directly to oxygen (–OH) allows extensive hydrogen bonding between ethanol molecules.',
      },
      {
        id: '1-3-5-q6',
        question: 'What gas bubbles out gently when a clean piece of sodium metal is dropped into anhydrous ethanol?',
        options: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Methane'],
        correctIndex: 2,
        explanation: '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂(g)↑.',
      },
      {
        id: '1-3-5-q7',
        question: 'Why must fermentation vats be kept sealed from excessive atmospheric air (anaerobic) and held around 30–37°C?',
        options: [
          'Oxygen turns ethanol into petrol',
          'Excess oxygen allows Acetobacter to oxidise ethanol into sour vinegar (ethanoic acid), and excessive heat denatures yeast enzymes',
          'Yeast multiplies fastest at 90°C',
          'Air freezes glucose',
        ],
        correctIndex: 1,
        explanation: 'Anaerobic conditions ensure ethanol production rather than vinegar souring, and mild warmth keeps zymase active.',
      },
      {
        id: '1-3-5-q8',
        question: 'How can 95.6% rectified spirit ethanol (an azeotrope) be converted to 100% pure anhydrous ("absolute") ethanol in the laboratory?',
        options: [
          'Simple boiling alone',
          'Refluxing with Calcium oxide (quicklime) followed by redistillation',
          'Adding sodium chloride',
          'Freezing at 0°C',
        ],
        correctIndex: 1,
        explanation: 'Quicklime (CaO) reacts chemically with the remaining 4.4% water to form non-volatile Ca(OH)₂, allowing dry ethanol to distil over.',
      },
    ],
  },
  {
    topicId: '1-3-6',
    readMinutes: 10,
    diagramId: 'functional-groups',
    definitions: [
      {
        term: 'Carboxylic Acids (Alkanoic Acids)',
        definition:
          'Weak organic acids with general formula CₙH₂ₙ₊₁COOH (R–COOH) containing the carboxyl functional group (–COOH), combining a carbonyl (C=O) and hydroxyl (–OH) on the same carbon.',
      },
      {
        term: 'Acidity of Alkanoic Acids',
        definition:
          'Monobasic weak acidity arising from partial ionisation of the –COOH proton in water (RCOOH ⇌ RCOO⁻ + H⁺), stabilised by resonance delocalisation across both oxygen atoms of the carboxylate ion (RCOO⁻).',
      },
      {
        term: 'Saponification & Fatty Acids',
        definition:
          'Long-chain carboxylic acids (such as palmitic C₁₅H₃₁COOH and stearic C₁₇H₃₅COOH acids) occur as glyceryl esters in fats/oils; boiling them with NaOH/KOH produces soap salts (saponification).',
      },
    ],
    bigIdea:
      'Vinegar (Ethanoic acid) gets its sharp sour bite from the –COOH carboxyl group—capable of hydrogen-bonded dimers that boost boiling points above alcohols, AND fizzing CO₂ out of baking soda (NaHCO₃)!',
    sections: [
      {
        title: '1. IUPAC Naming, Preparation & Hydrogen-Bonded Dimers',
        paragraphs: [
          'Always count the carboxyl carbon itself as C-1 when naming alkanoic acids: HCOOH = Methanoic acid (1 C); CH₃COOH = Ethanoic acid (2 C); CH₃CH₂COOH = Propanoic acid (3 C); CH₃CH₂CH₂COOH = Butanoic acid (4 C)!',
        ],
        bullets: [
          {
            label: 'Lab Oxidation & Vinegar Fermentation',
            detail: 'Reflux ethanol with excess acidified K₂Cr₂O₇/KMnO₄: CH₃CH₂OH + 2[O] → CH₃COOH + H₂O. Or expose palm wine/ethanol to air + Acetobacter bacteria (C₂H₅OH + O₂ → CH₃COOH + H₂O).',
          },
          {
            label: 'Glacial Freeze & Cyclic Dimers',
            detail: 'Pure anhydrous CH₃COOH freezes at 16.6°C into ice-like crystals ("Glacial Ethanoic Acid") and boils at 118°C—far above propan-1-ol (97°C, same Mr = 60!) because pairs of RCOOH molecules lock via TWO hydrogen bonds into DIMERS!',
          },
        ],
        equation:
          'CH₃CH₂OH + 2[O]  ──[K₂Cr₂O₇ / H⁺, reflux]──▶  CH₃COOH + H₂O   |   CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑',
      },
      {
        title: '2. Weak Acidity & Five Characteristic Chemical Reactions',
        paragraphs: [
          'Alkanoic acids turn blue litmus red and ionise partially in water (~1%: CH₃COOH ⇌ CH₃COO⁻ + H⁺) because the carboxylate anion (–COO⁻) shares negative charge across two oxygens:',
        ],
        bullets: [
          {
            label: '1) Reactive Metals (Mg, Zn, Na) & 2) Alkalis (NaOH)',
            detail: 'Mg + 2CH₃COOH → (CH₃COO)₂Mg + H₂↑. Neutralisation: CH₃COOH + NaOH → CH₃COONa + H₂O.',
          },
          {
            label: '3) Carbonates / NaHCO₃ (Diagnostic Test vs Alcohols!)',
            detail: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑ (brisk effervescence turning limewater milky—alcohols do NOT fizz with NaHCO₃!).',
          },
          {
            label: '4) Esterification & 5) PCl₅ / SOCl₂ Chlorination',
            detail: 'With ethanol + conc. H₂SO₄ → sweet Ethyl ethanoate! With PCl₅ → Ethanoyl chloride (CH₃COCl) + POCl₃ + steamy HCl fumes (shows presence of –OH inside –COOH)! Also reduces back to Ethanol with strong LiAlH₄!',
          },
        ],
      },
      {
        title: '3. Special Carboxylic Acids: Methanoic, Oxalic & Fatty Acids',
        paragraphs: [
          'Not all –COOH acids behave identically—remember these high-yield exam stars:',
        ],
        table: {
          headers: ['Carboxylic Acid', 'Formula', 'Unique Chemical Feature & Everyday Occurrence'],
          rows: [
            ['Methanoic (Formic)', 'HCOOH', 'Monobasic; ant/bee stings; uniquely REDUCES KMnO₄ & Tollens’ (built-in H–C=O unit) and dehydrates with conc. H₂SO₄ → CO↑ + H₂O!'],
            ['Ethanoic (Acetic)', 'CH₃COOH', 'Monobasic (ONLY 1 acidic H out of 4!); vinegar (~4–6%), solvent, rayon/plastic feedstock'],
            ['Ethanedioic (Oxalic)', 'HOOC–COOH', 'DIBASIC (2 replaceable H⁺!); bleaching rust stains; dehydrates with conc. H₂SO₄ → CO + CO₂ + H₂O'],
            ['Stearic / Oleic', 'C₁₇H₃₅COOH / C₁₇H₃₃COOH', 'Long-chain fatty acids in animal fats (saturated) and vegetable oils (unsaturated) used to make soaps'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Two Essential Carboxylic Acid Traps',
          body: '1) Methanoic acid (HCOOH) is the ONLY simple alkanoic acid that ALSO reduces KMnO₄ and ammoniacal AgNO₃!  2) Ethanoic acid (CH₃COOH) has basicity = 1, whereas Ethanedioic acid (HOOC–COOH) is DIBASIC (basicity = 2)!',
        },
      },
    ],
    examTraps: [
      'Pure anhydrous ethanoic acid is called "glacial acetic acid" because it solidifies into ice-like crystals around 16.6°C on cool days.',
      'Carboxylic acids effervesce with NaHCO₃ releasing CO₂ (turning limewater milky), cleanly distinguishing them from alcohols (no reaction with NaHCO₃).',
      'Always include the carboxyl carbon atom when counting IUPAC chain length: CH₃CH₂COOH has 3 carbons = Propanoic acid (NOT ethanoic acid!).',
    ],
    recap: [
      'Carboxylic acids (R–COOH) are weak monobasic acids prepared by reflux oxidation of 1° alcohols.',
      'Higher boiling points than alcohols due to paired hydrogen-bonded dimers; glacial CH₃COOH freezes at 16.6°C.',
      'Fizz CO₂ from Na₂CO₃/NaHCO₃, neutralise alkalis, liberate H₂ with Mg/Zn, and form esters with alcohols.',
      'Common examples: Methanoic (ant stings), Ethanoic (vinegar), Citric, Lactic, Stearic/Oleic (fats/soaps).',
    ],
    quiz: [
      {
        id: '1-3-6-q1',
        question: 'What simple chemical reagent distinguishes Ethanoic acid cleanly from Ethanol in a single test tube?',
        options: [
          'Sodium metal',
          'Aqueous sodium hydrogentrioxocarbonate(IV) (NaHCO₃) — gives brisk CO₂ effervescence ONLY with ethanoic acid',
          'Bromine water',
          'Concentrated sulphuric acid',
        ],
        correctIndex: 1,
        explanation: 'Both ethanol and ethanoic acid react with sodium metal to release H₂, whereas only acidic CH₃COOH releases CO₂ from NaHCO₃.',
      },
      {
        id: '1-3-6-q2',
        question: 'Why is pure anhydrous ethanoic acid commonly called "glacial ethanoic acid"?',
        options: [
          'It originates from Arctic glaciers',
          'It freezes into clear ice-like crystals slightly below room temperature (16.6°C)',
          'It boils at 0°C',
          'It turns limewater permanently icy',
        ],
        correctIndex: 1,
        explanation: 'Glacial refers to its glass/ice-like solid appearance around 16.6°C.',
      },
      {
        id: '1-3-6-q3',
        question: 'What is the IUPAC name of the carboxylic acid having formula CH₃CH₂CH₂COOH?',
        options: ['Propanoic acid', 'Butanoic acid', 'Pentanoic acid', '2-methylpropanoic acid'],
        correctIndex: 1,
        explanation: 'Counting the carbonyl carbon (C-1) plus three chain carbons gives 4 carbons total: Butanoic acid.',
      },
      {
        id: '1-3-6-q4',
        question: 'Why does ethanoic acid (Mr = 60, b.p. 118°C) boil significantly higher than propan-1-ol (Mr = 60, b.p. 97°C) despite having the exact same molar mass?',
        options: [
          'Ethanoic acid is ionic in liquid form',
          'Two ethanoic acid molecules pair tightly via dual intermolecular hydrogen bonds (dimerisation)',
          'Propan-1-ol lacks oxygen',
          'Ethanoic acid contains a triple bond',
        ],
        correctIndex: 1,
        explanation: 'Strong cyclic hydrogen-bonded dimers effectively double molecular attraction, elevating the boiling point.',
      },
      {
        id: '1-3-6-q5',
        question: 'Leaving a bottle of palm wine or beer open to the air causes it to taste sour like vinegar because',
        options: [
          'water evaporates completely',
          'aerobic Acetobacter bacteria oxidise ethanol into ethanoic acid',
          'ethanol polymerises into polythene',
          'yeast turns ethanol back into starch',
        ],
        correctIndex: 1,
        explanation: 'Atmospheric oxygen oxidises ethanol enzymatically: C₂H₅OH + O₂ → CH₃COOH + H₂O.',
      },
      {
        id: '1-3-6-q6',
        question: 'Which alkanoic acid is naturally injected by red ants when they bite and uniquely acts as a reducing agent warming with KMnO₄?',
        options: ['Ethanoic acid', 'Methanoic acid (HCOOH)', 'Butanoic acid', 'Benzoic acid'],
        correctIndex: 1,
        explanation: 'Methanoic (formic) acid has an oxidisable H–C=O aldehyde-like moiety, making it both acidic and reducing.',
      },
      {
        id: '1-3-6-q7',
        question: 'How many replaceable acidic hydrogen ions (basicity) are present per molecule of Ethanoic acid (CH₃COOH) vs Ethanedioic acid (HOOC–COOH)?',
        options: ['4 and 2', '1 and 2', '3 and 1', '2 and 2'],
        correctIndex: 1,
        explanation: 'Only protons attached to –COOH oxygens are acidic: CH₃COOH has 1 carboxyl group (monobasic), while HOOC–COOH has 2 (dibasic).',
      },
      {
        id: '1-3-6-q8',
        question: 'Which gas is produced when magnesium ribbon is dropped into dilute ethanoic acid?',
        options: ['Carbon dioxide', 'Hydrogen gas', 'Methane', 'Oxygen'],
        correctIndex: 1,
        explanation: 'Mg + 2CH₃COOH → (CH₃COO)₂Mg + H₂(g)↑.',
      },
    ],
  },
  {
    topicId: '1-3-7',
    readMinutes: 10,
    definitions: [
      {
        term: 'Esters (Alkanoates)',
        definition:
          'Organic compounds with general formula RCOOR′ containing the ester linkage (–COO–), formed by the condensation reaction between an alkanoic acid and an alkanol, famous for pleasant fruity aromas.',
      },
      {
        term: 'Esterification',
        definition:
          'The reversible, acid-catalysed condensation reaction between a carboxylic acid and an alcohol in the presence of concentrated H₂SO₄ under reflux to form an ester and water: RCOOH + R′OH ⇌ RCOOR′ + H₂O.',
      },
      {
        term: 'Saponification (Alkaline Hydrolysis of Esters / Fats)',
        definition:
          'The irreversible hydrolysis of an ester (or natural fat/oil triglyceride) by boiling with aqueous strong alkali (NaOH or KOH) to yield a carboxylic acid sodium/potassium salt (SOAP) and an alcohol (or glycerol).',
      },
    ],
    bigIdea:
      'Mix sharp-smelling vinegar (Ethanoic acid) with Ethanol and a few drops of conc. H₂SO₄, warm gently, and out floats the sweet pineapple/pear scent of Ethyl Ethanoate! Flip the reaction with hot NaOH on palm oil, and you manufacture bar soap!',
    sections: [
      {
        title: '1. Naming Esters, Esterification & Dual Role of Conc. H₂SO₄',
        paragraphs: [
          'Esters carry a sweet fruity smell (used in artificial pineapple/banana/orange flavourings and perfumes). Split R–COO–R′ carefully to name ANY ester:',
        ],
        bullets: [
          {
            label: 'Naming Rule: Alcohol (-yl) FIRST, Acid (-anoate) SECOND',
            detail: 'The –R′ attached to single-bonded oxygen comes from the ALCOHOL (-yl); the R–COO– carbonyl part comes from the ACID (-anoate). Thus Ethanoic acid + Propanol → Propyl ethanoate (CH₃COOC₃H₇)! Propanoic acid + Ethanol → Ethyl propanoate (CH₃CH₂COOC₂H₅)!',
          },
          {
            label: 'Dual Job of Conc. H₂SO₄ & Isotopic Bond Break',
            detail: 'Conc. H₂SO₄ acts BOTH as an acid CATALYST (speeding approach to equilibrium) AND a DEHYDRATING AGENT (absorbing H₂O so Le Chatelier shifts yield right!). Isotopic ¹⁸O proves the –OH of water comes from the CARBOXYLIC ACID, and –H comes from the alcohol!',
          },
        ],
        equation:
          'Esterification: CH₃COOH + C₂H₅OH  ⇌[conc. H₂SO₄, Δ]  CH₃COOC₂H₅ (Ethyl ethanoate) + H₂O',
      },
      {
        title: '2. Acid vs Alkaline Hydrolysis (Saponification) & Salting Out',
        paragraphs: [
          'Splitting an ester back apart works oppositely in acid versus alkali:',
        ],
        bullets: [
          {
            label: 'Acid Hydrolysis (Dilute HCl, Reflux) — REVERSIBLE',
            detail: 'RCOOR′ + H₂O ⇌ RCOOH + R′OH. Stops in partial equilibrium mixture because acid and alcohol can recombine.',
          },
          {
            label: 'Alkaline Hydrolysis / Saponification (Hot NaOH) — IRREVERSIBLE',
            detail: 'RCOOR′ + NaOH → RCOO⁻Na⁺ + R′OH. Goes 100% to completion because alkali locks the acid as a salt! Boiling palm oil (glycerol tristearate) with NaOH makes HARD bar soap; boiling with KOH makes SOFT liquid/black soap!',
          },
          {
            label: 'Salting Out Soap Curd',
            detail: 'Adding saturated brine (NaCl) reduces soap solubility via common-ion Na⁺ effect, forcing pure soap curd to float for skimming while Glycerol stays dissolved below.',
          },
        ],
        equation:
          'Saponification: Fat/Oil (Glycerol tristearate) + 3NaOH  ──[boil]──▶  3 C₁₇H₃₅COONa (Soap) + Glycerol',
      },
      {
        title: '3. Fats vs Oils, Micelle Cleaning & Soap vs Detergents',
        paragraphs: [
          'Compare natural fats/oils and everyday cleaning agents:',
        ],
        bullets: [
          {
            label: 'Animal Fats vs Vegetable Oils',
            detail: 'Fats (beef tallow, butter) are solids rich in SATURATED fatty-acid chains; Oils (palm/groundnut oil) are liquids containing UNSATURATED C=C chains (decolourise Br₂ water and turn into margarine on H₂/Ni hydrogenation!).',
          },
          {
            label: 'How Soap Cleans (Micelles) vs Detergents in Hard Water',
            detail: 'Soap ion C₁₇H₃₅COO⁻ uses its non-polar hydrocarbon tail to dissolve in grease and ionic –COO⁻ head to face water, emulsifying dirt away. Unlike soap (forms Ca²⁺ scum), synthetic alkylbenzenesulphonate detergents lather cleanly even in hard or acidic water!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Classic Ester & Soap Traps',
          body: '1) Propyl ethanoate comes from PROPANOL + ETHANOIC ACID (never reverse the two!).  2) NaOH yields HARD soap, KOH yields SOFT soap, and brine (NaCl) "salts out" soap curd cleanly from glycerol!',
        },
      },
    ],
    examTraps: [
      'Naming rule: Alcohol-derived alkyl part comes FIRST (-yl), acid-derived part SECOND (-anoate): CH₃COOC₃H₇ = Propyl ethanoate.',
      'Conc. H₂SO₄ in esterification acts both as a CATALYST and a DEHYDRATING AGENT shifting equilibrium toward the ester.',
      'In soapmaking, NaOH makes HARD soap, KOH makes SOFT soap, and adding NaCl ("salting out") precipitates solid soap cleanly out of the glycerol mixture.',
    ],
    recap: [
      'Esters (RCOOR′) are sweet fruity liquids formed reversibly from alkanoic acid + alkanol (+ conc. H₂SO₄).',
      'Alkaline hydrolysis (saponification) is irreversible and produces soap salts + glycerol from fats/oils.',
      'NaOH → hard bar soap; KOH → soft soap; NaCl "salts out" soap curd.',
      'Soap anions clean via hydrophobic hydrocarbon tails (in grease) + hydrophilic –COO⁻ heads (in water).',
    ],
    quiz: [
      {
        id: '1-3-7-q1',
        question: 'What is the IUPAC name of the sweet-smelling ester formed by reacting Propanoic acid with Ethanol?',
        options: ['Propyl ethanoate', 'Ethyl propanoate', 'Methyl propanoate', 'Ethyl ethanoate'],
        correctIndex: 1,
        explanation: 'The alcohol (ethanol) supplies the first "ethyl" part and propanoic acid supplies the "propanoate" part.',
      },
      {
        id: '1-3-7-q2',
        question: 'What TWO roles does concentrated H₂SO₄ serve during laboratory esterification?',
        options: [
          'Oxidising agent and bleaching agent',
          'Catalyst and dehydrating agent (removing water to shift equilibrium toward the ester)',
          'Reducing agent and alkali',
          'Indicator and solvent only',
        ],
        correctIndex: 1,
        explanation: 'Conc. H₂SO₄ speeds up the reversible reaction and absorbs formed water to push Le Chatelier equilibrium forward.',
      },
      {
        id: '1-3-7-q3',
        question: 'Boiling palm oil with concentrated sodium hydroxide solution (saponification) yields soap and which trihydric alcohol by-product?',
        options: ['Ethanol', 'Methanol', 'Propane-1,2,3-triol (Glycerol)', 'Propan-2-ol'],
        correctIndex: 2,
        explanation: 'Natural fats and vegetable oils are triesters of glycerol (propane-1,2,3-triol) with long-chain fatty acids.',
      },
      {
        id: '1-3-7-q4',
        question: 'Why is concentrated sodium chloride solution (brine) added at the end of boiling oil with NaOH during soap making?',
        options: [
          'To bleach the glycerol black',
          'To "salt out" (precipitate) the soap curd so it floats cleanly for separation',
          'To turn hard soap into liquid detergent',
          'To neutralise remaining salt',
        ],
        correctIndex: 1,
        explanation: 'Common-ion excess Na⁺ reduces soap solubility in the mixture, forcing soap to solidify and float above the glycerol brine.',
      },
      {
        id: '1-3-7-q5',
        question: 'Why does alkaline hydrolysis (using NaOH) proceed to 100% completion whereas acid-catalysed hydrolysis of an ester remains reversible?',
        options: [
          'Acid destroys the ester',
          'NaOH reacts irreversibly with the liberated carboxylic acid to form a stable carboxylate salt (RCOO⁻Na⁺)',
          'Water cannot dissolve NaOH',
          'Esters only boil in acid',
        ],
        correctIndex: 1,
        explanation: 'Converting the acid product immediately into a non-reactive salt prevents reverse re-esterification.',
      },
      {
        id: '1-3-7-q6',
        question: 'Which reagent distinguishes a vegetable oil (e.g. groundnut oil) from a saturated animal fat (e.g. beef tallow) chemically?',
        options: [
          'Boiling with NaOH',
          'Shaking with Bromine water (liquid oils contain C=C bonds and decolourise bromine water)',
          'Adding distilled water',
          'Measuring with pH paper',
        ],
        correctIndex: 1,
        explanation: 'Liquid vegetable oils have unsaturated C=C fatty acid chains, whereas hard animal fats are largely saturated.',
      },
      {
        id: '1-3-7-q7',
        question: 'Which alkali produces softer, more water-soluble liquid or traditional black soap rather than firm hard bar soap?',
        options: ['Calcium hydroxide', 'Potassium hydroxide (KOH)', 'Magnesium hydroxide', 'Sodium chloride'],
        correctIndex: 1,
        explanation: 'Potassium salts of fatty acids pack less tightly than sodium salts, producing soft/liquid soaps.',
      },
      {
        id: '1-3-7-q8',
        question: 'In the cleaning action of a soap molecule (CH₃(CH₂)₁₆COO⁻Na⁺), which part dissolves directly inside greasy oil stains on cloth?',
        options: [
          'The ionic –COO⁻ head',
          'The non-polar hydrophobic hydrocarbon tail',
          'The Na⁺ counter-ion',
          'Water molecules alone',
        ],
        correctIndex: 1,
        explanation: 'Like dissolves like: the non-polar hydrocarbon chain embeds in non-polar grease droplets while ionic –COO⁻ faces water.',
      },
    ],
  },
];
