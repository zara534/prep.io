import { TopicLesson } from './types';

export const CHEM_SS1_PART_1: TopicLesson[] = [
  {
    topicId: '1-1-0',
    readMinutes: 8,
    diagramId: 'scientific-method',
    definitions: [
      {
        term: 'Chemistry',
        definition:
          'The branch of physical science that studies the composition, structure, properties, and transformations of matter, along with the energy changes accompanying chemical reactions.',
      },
      {
        term: 'Scientific Method',
        definition:
          'The systematic procedure of investigation involving observation, hypothesis formulation, controlled experimentation, data analysis, and theory/law formation.',
      },
      {
        term: 'Hypothesis vs Theory vs Scientific Law',
        definition:
          'A hypothesis is a tentative testable explanation for an observation; a theory is a broad explanation consistently supported by repeated experiments (e.g. Dalton’s atomic theory); a scientific law is a concise summary of an observed natural regularity (e.g. Law of Conservation of Mass).',
      },
      {
        term: 'Adverse Drug Effect & Chemical Hazard',
        definition:
          'Harmful consequences resulting from improper use, overdosing, or misuse of chemicals and pharmaceuticals (such as drug abuse, acid burns, toxic gas inhalation, or industrial pollution).',
      },
    ],
    bigIdea:
      'Everything around you—from petrol burning in a generator, garri fermenting, and soap lathering to iron rusting and paracetamol relieving headache—is Chemistry in action.',
    sections: [
      {
        title: '1. Major Branches of Chemistry',
        paragraphs: [
          'Modern Chemistry is organised into five core branches so scientists can study matter from tiny sub-atomic particles up to living tissues and industrial plants:',
        ],
        bullets: [
          {
            label: 'Organic Chemistry',
            detail: 'Studies carbon compounds (hydrocarbons, alcohols, plastics, fuels, pharmaceuticals)—excluding simple carbonates, carbides, and CO/CO₂.',
          },
          {
            label: 'Inorganic Chemistry',
            detail: 'Covers all other elements and minerals—metals, non-metals, acids, bases, salts, ores, and ceramics.',
          },
          {
            label: 'Physical Chemistry',
            detail: 'Applies physics and mathematics to explain reaction rates, energetics (ΔH), gas laws, chemical equilibrium, and electrochemistry.',
          },
          {
            label: 'Analytical Chemistry',
            detail: 'Identifies unknown ions/gases (qualitative analysis) and measures exact amounts or concentrations via titration (quantitative analysis).',
          },
          {
            label: 'Biochemistry & Industrial Chemistry',
            detail: 'Biochemistry examines enzymes, DNA, and metabolism inside living cells; Industrial Chemistry scales reactions into factories producing cement, soap, fertilisers, and glass.',
          },
        ],
        table: {
          headers: ['Industry / Field', 'Key Chemical Products', 'Role in Society'],
          rows: [
            ['Medicine & Pharmacy', 'Paracetamol, penicillin, oral rehydration salts (ORS), antiseptics', 'Curing infections, pain relief, sterilisation'],
            ['Agriculture', 'Ammonium nitrate, urea, superphosphate, insecticides', 'Boosting soil nutrients and protecting crops'],
            ['Manufacturing', 'Soaps, detergents, plastics (polythene, PVC), glass, textiles', 'Hygiene, packaging, clothing, housing'],
            ['Metallurgy & Energy', 'Steel, aluminium, petrol, diesel, LPG, dry cells', 'Transport, power generation, machinery'],
          ],
        },
      },
      {
        title: '2. Essential Laboratory Apparatus & Exact Uses',
        paragraphs: [
          'Knowing which glassware measures accurately—and which merely holds liquids roughly—is vital in WAEC Alternative-to-Practical and Practical exams:',
        ],
        bullets: [
          {
            label: 'Burette (50.00 cm³) & Pipette (20.0 / 25.0 cm³)',
            detail: 'Precision volumetric tools for titrations: a burette delivers variable accurate volumes to ±0.05 cm³ (read bottom of colourless meniscus at eye level); a pipette delivers one fixed exact volume.',
          },
          {
            label: 'Volumetric (Standard) Flask & Conical Flask',
            detail: 'A volumetric flask prepares a known molarity up to an etched ring mark; a conical flask holds reaction solutions safely during swirling without splashing.',
          },
          {
            label: 'Separating Funnel & Liebig Condenser',
            detail: 'Separating funnel drains immiscible liquid layers (oil + water); Liebig condenser cools hot vapour back to liquid during distillation (cold tap water ALWAYS enters at the bottom nozzle and exits at the top!).',
          },
          {
            label: 'Desiccator, Crucible & Kipp’s Apparatus',
            detail: 'A desiccator stores dry hygroscopic solids over drying silica gel/CaCl₂; a porcelain crucible withstands direct strong heat; Kipp’s apparatus generates gases (H₂, CO₂, H₂S) intermittently on tap.',
          },
        ],
      },
      {
        title: '3. Laboratory Safety, Hazard Symbols & Scientific Method',
        paragraphs: [
          'In the chemistry laboratory, accuracy and safety come first. Never add WATER directly into concentrated sulphuric(VI) acid — always pour ACID slowly into WATER while stirring ("Acid to Water, like a diver into water"), because dilution releases intense heat that can splatter boiling acid!',
          'Recognise standard hazard labels on reagent bottles: Corrosive (concentrated acids/alkalis like H₂SO₄, NaOH), Flammable (ethanol, petrol, ether — keep away from naked Bunsen flames and warm ONLY on a water bath), Oxidising (KMnO₄, conc. HNO₃ — intensifies fire), and Toxic (KCN, HgCl₂, CO).',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Scientific Method Order & Acid Dilution Rule',
          body: 'Hypothesis comes BEFORE experimentation (Observation → Hypothesis → Experiment → Conclusion). And when diluting conc. H₂SO₄, ALWAYS add acid slowly to water—never water to concentrated acid!',
        },
      },
    ],
    examTraps: [
      'A Scientific LAW describes WHAT consistently happens (e.g. PV = constant); a THEORY explains WHY it happens at the particle level.',
      'Never heat flammable liquids like ethanol over a direct Bunsen flame — use a hot water bath instead.',
      'Pour concentrated H₂SO₄ slowly into water with stirring; pouring water onto acid causes violent exothermic boiling and splattering.',
    ],
    recap: [
      'Chemistry studies matter’s composition, structure, properties, reactions, and associated energy changes.',
      'Branches: Organic, Inorganic, Physical, Analytical, and Biochemistry.',
      'Scientific method: Observation → Hypothesis → Controlled Experiment → Result → Theory/Law.',
      'Safety first: wear goggles, warm ethanol on a water bath, and add conc. acid to water (never the reverse).',
    ],
    quiz: [
      {
        id: '1-1-0-q1',
        question: 'Which statement best defines Chemistry as a physical science?',
        options: [
          'The study of rock strata and earthquakes only',
          'The study of the composition, properties, structure, and changes of matter and the energy involved',
          'The study of cellular heredity and ecosystems',
          'The study of planetary orbits alone',
        ],
        correctIndex: 1,
        explanation: 'Chemistry examines what matter is made of, how substances interact, and the energy changes during reactions.',
      },
      {
        id: '1-1-0-q2',
        question: 'Which sequence correctly represents the steps of the scientific method?',
        options: [
          'Conclusion → Hypothesis → Observation → Experiment',
          'Observation → Hypothesis → Experiment → Conclusion',
          'Theory → Observation → Experiment → Hypothesis',
          'Experiment → Law → Hypothesis → Observation',
        ],
        correctIndex: 1,
        explanation: 'Scientists observe a phenomenon, propose a testable hypothesis, test it experimentally, and draw conclusions.',
      },
      {
        id: '1-1-0-q3',
        question: 'When diluting concentrated tetraoxosulphate(VI) acid (H₂SO₄) in the laboratory, the safe procedure is to',
        options: [
          'pour water rapidly into concentrated acid',
          'add the concentrated acid slowly into cold water while stirring',
          'heat the acid before adding ice',
          'shake both in a sealed stoppered bottle',
        ],
        correctIndex: 1,
        explanation: 'Diluting conc. H₂SO₄ is strongly exothermic; adding acid to excess water lets water absorb the heat safely without acid splashing.',
      },
      {
        id: '1-1-0-q4',
        question: 'Which branch of chemistry focuses on identifying ions in a sample and determining exact concentrations by titration?',
        options: ['Organic chemistry', 'Analytical chemistry', 'Nuclear chemistry', 'Polymer chemistry'],
        correctIndex: 1,
        explanation: 'Analytical chemistry comprises qualitative analysis (what is present) and quantitative analysis (how much is present).',
      },
      {
        id: '1-1-0-q5',
        question: 'A reagent bottle containing concentrated sodium hydroxide pellets (NaOH) must carry which hazard warning?',
        options: ['Radioactive', 'Corrosive', 'Magnetic', 'Cryogenic'],
        correctIndex: 1,
        explanation: 'Strong alkalis and strong mineral acids destroy living tissue and carry the corrosive symbol.',
      },
      {
        id: '1-1-0-q6',
        question: 'What is the safest way to warm a boiling tube containing ethanol (a flammable solvent)?',
        options: [
          'Directly over a roaring blue Bunsen flame',
          'In a beaker of hot water (water bath) with flames turned off nearby',
          'Over glowing charcoal',
          'Inside a sealed metal can on a hotplate',
        ],
        correctIndex: 1,
        explanation: 'Ethanol vapour ignites easily near open flames; a hot water bath provides controlled flame-free heating.',
      },
      {
        id: '1-1-0-q7',
        question: 'Which statement distinguishes a scientific theory from a hypothesis?',
        options: [
          'A hypothesis is proven forever with zero testing',
          'A theory is a broad, well-substantiated explanation backed by extensive experimental evidence',
          'A theory is just an untested wild guess',
          'There is no difference between them',
        ],
        correctIndex: 1,
        explanation: 'A hypothesis is an initial testable prediction, whereas a theory has withstood wide experimental testing.',
      },
      {
        id: '1-1-0-q8',
        question: 'Which pair lists two adverse consequences of chemical misuse and drug abuse?',
        options: [
          'Fertiliser enrichment and crop yield',
          'Organ damage/addiction and water-body pollution',
          'Water purification and food preservation',
          'Vaccine immunisation and soap saponification',
        ],
        correctIndex: 1,
        explanation: 'Improper use of chemicals causes toxicity, addiction, organ failure, and environmental contamination.',
      },
    ],
  },
  {
    topicId: '1-1-1',
    readMinutes: 8,
    definitions: [
      {
        term: 'Matter',
        definition:
          'Anything that has mass and occupies space (has volume). Matter is composed of tiny discrete particles (atoms, molecules, or ions) in constant motion.',
      },
      {
        term: 'Element',
        definition:
          'A pure substance that cannot be broken down into simpler substances by any ordinary chemical reaction, consisting of atoms all having the same atomic number (e.g. Iron, Oxygen, Carbon).',
      },
      {
        term: 'Compound',
        definition:
          'A pure substance formed when two or more different elements are chemically combined in a fixed proportion by mass, having completely different properties from its constituent elements (e.g. NaCl, H₂O).',
      },
      {
        term: 'Physical Change vs Chemical Change',
        definition:
          'A physical change produces no new chemical substance and is easily reversible (e.g. melting ice, dissolving salt); a chemical change forms one or more new substances with changed properties and fixed mass relationships and is generally not easily reversible (e.g. rusting iron, burning wood).',
      },
    ],
    bigIdea:
      'Everything physical in the universe is matter—either a single Element, a chemically bonded Compound, or an unbonded Mixture. Knowing whether a change rearranges molecules or breaks chemical bonds separates physical changes from chemical reactions.',
    sections: [
      {
        title: '1. Classification of Matter: Elements, Compounds & Mixtures',
        paragraphs: [
          'Pure substances have uniform composition throughout and sharp, fixed melting and boiling points. They fall into two pure categories: Elements (only one kind of atom) and Compounds (two or more elements chemically bonded in a fixed mass ratio). Unbonded blends of two or more substances form Mixtures.',
          'Compounds strictly obey the Law of Definite (Constant) Proportions: pure water from Lagos, London, or a synthesis flask always contains hydrogen and oxygen combined in an exact 1 : 8 mass ratio (or 2 : 1 atom ratio).',
        ],
        bullets: [
          {
            label: 'Metals vs Non-Metals vs Metalloids',
            detail: 'Metals (Na, Fe, Cu) are lustrous, malleable, ductile, high-m.p. electrical conductors losing electrons to form cations (+); Non-metals (S₈, Cl₂, O₂, C) are generally dull, brittle/gaseous insulators (except graphite) gaining or sharing electrons; Metalloids (B, Si, Ge) show semiconductor properties in between.',
          },
          {
            label: 'Dalton’s Atomic Theory (1808) & Modern Corrections',
            detail: 'Dalton proposed all matter is made of tiny indivisible atoms, atoms of an element are identical, and compounds form in simple whole-number ratios. Today we know atoms CAN split into protons/neutrons/electrons, and ISOTOPES prove atoms of the same element can have different masses!',
          },
        ],
      },
      {
        title: '2. Physical Change vs Chemical Change',
        paragraphs: [
          'Distinguishing physical changes (only state, shape, or particle spacing alters) from chemical changes (bonds break and re-form into brand-new molecules/ions) is one of the highest-frequency SS1 exam questions:',
        ],
        table: {
          headers: ['Property', 'Physical Change', 'Chemical Change'],
          rows: [
            ['New substance formed?', 'NO — chemical identity stays the same', 'YES — new substance(s) with new formulae form'],
            ['Reversibility', 'Generally easily reversed by physical means', 'Usually difficult or impossible to reverse physically'],
            ['Heat / energy change', 'Usually small (latent heat of phase change)', 'Usually large heat, light, or electrical change'],
            ['Mass of substance', 'Individual substance mass unchanged', 'Total mass conserved, though single reactant mass changes'],
            ['WAEC Examples', 'Melting wax/ice, magnetising iron, dissolving sugar, boiling water', 'Burning paper/Mg, rusting iron, slaking lime, fermentation, neutralisation'],
          ],
        },
      },
      {
        title: '3. Intrinsic Purity Tests & Mixed-Change Examples',
        paragraphs: [
          'Physical properties divide into Extensive properties (mass, volume—depend on sample size) and Intensive properties (density, melting point, boiling point, refractive index—fixed fingerprints of a pure substance regardless of sample size).',
          'Melting and boiling points provide the classic laboratory test of PURITY: dissolved impurities ALWAYS LOWER (and broaden) the melting/freezing point and RAISE the boiling point of a pure substance!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Sublimation, Candle Burning & Dissolving Traps',
          body: 'Dissolving salt in water and subliming iodine crystals are PHYSICAL changes (no new chemical formed; evaporate water to recover pure salt!). However, burning a candle involves BOTH physical melting of wax AND chemical combustion of wax vapour into CO₂ + H₂O!',
        },
      },
    ],
    examTraps: [
      'Magnetisation of iron, dissolving table salt in water, and sublimation of iodine/NH₄Cl are PHYSICAL changes — NOT chemical changes!',
      'Dissolving sodium metal in water is a CHEMICAL change (2Na + 2H₂O → 2NaOH + H₂↑), whereas dissolving sodium chloride in water is a PHYSICAL change.',
      'An impurity always LOWERS the melting point (broadening it) and RAISES the boiling point of a pure substance.',
    ],
    recap: [
      'Matter = anything with mass and volume; made of atoms, molecules, or ions.',
      'Elements cannot be decomposed chemically; Compounds combine elements in fixed mass ratios.',
      'Physical changes form no new substance (melting, boiling, dissolving, sublimation); Chemical changes create new substances (rusting, combustion, fermentation).',
      'Pure substances melt and boil at sharp, fixed temperatures.',
    ],
    quiz: [
      {
        id: '1-1-1-q1',
        question: 'Which process is strictly a CHEMICAL change?',
        options: [
          'Sublimation of iodine crystals',
          'Dissolving common salt in water',
          'Rusting of an iron nail in moist air',
          'Magnetisation of a soft iron bar',
        ],
        correctIndex: 2,
        explanation: 'Rusting converts iron chemically into hydrated iron(III) oxide (Fe₂O₃·xH₂O), a brand-new substance.',
      },
      {
        id: '1-1-1-q2',
        question: 'Which statement accurately defines an element?',
        options: [
          'Two gases mixed inside a cylinder',
          'A pure substance that cannot be split into simpler substances by ordinary chemical means',
          'Any liquid that boils at 100°C',
          'A substance made of two different types of atoms',
        ],
        correctIndex: 1,
        explanation: 'Elements consist of atoms of a single atomic number and cannot be broken down chemically.',
      },
      {
        id: '1-1-1-q3',
        question: 'How does adding a trace impurity like dissolved salt affect the freezing (melting) point and boiling point of pure water?',
        options: [
          'Lowers boiling point and raises freezing point',
          'Lowers freezing point below 0°C and raises boiling point above 100°C',
          'Leaves both unchanged',
          'Converts water into an element',
        ],
        correctIndex: 1,
        explanation: 'Impurities depress freezing/melting points and elevate boiling points.',
      },
      {
        id: '1-1-1-q4',
        question: 'Adding a small piece of metallic sodium to cold water is classified as a chemical change because',
        options: [
          'sodium melts briefly',
          'new substances—sodium hydroxide and hydrogen gas—are formed with heat release',
          'water gets colder',
          'sodium simply dissolves unchanged like salt',
        ],
        correctIndex: 1,
        explanation: '2Na + 2H₂O → 2NaOH + H₂↑ produces chemically different products.',
      },
      {
        id: '1-1-1-q5',
        question: 'Which property best confirms that a crystalline sample of benzoic acid is completely pure?',
        options: [
          'It tastes bitter',
          'It melts sharply at its exact standard temperature of 122°C',
          'It is white in colour',
          'It floats on kerosene',
        ],
        correctIndex: 1,
        explanation: 'Pure crystalline solids exhibit a sharp, fixed melting point.',
      },
      {
        id: '1-1-1-q6',
        question: 'When sugar dissolves completely in warm tea, the change is physical because',
        options: [
          'sugar molecules vanish permanently',
          'evaporating the water recovers unaltered solid sugar',
          'a gas bubbles out vigorously',
          'the colour turns bright blue',
        ],
        correctIndex: 1,
        explanation: 'No new chemical bonds form; sugar retains its chemical identity and can be recovered by crystallisation.',
      },
      {
        id: '1-1-1-q7',
        question: 'In any sample of pure carbon(IV) oxide (CO₂), carbon and oxygen are always combined in a fixed mass ratio of 3 : 8. This illustrates',
        options: [
          'a heterogeneous mixture',
          'a chemical compound obeying constant composition',
          'a physical change',
          'Brownian motion',
        ],
        correctIndex: 1,
        explanation: 'Compounds have fixed chemical composition regardless of origin or method of preparation.',
      },
      {
        id: '1-1-1-q8',
        question: 'Which pair of changes are BOTH physical changes?',
        options: [
          'Burning wood and boiling egg',
          'Melting candle wax and boiling liquid ethanol',
          'Slaking quicklime and souring milk',
          'Heating limestone and fermenting palm wine',
        ],
        correctIndex: 1,
        explanation: 'Melting and boiling only alter physical state and intermolecular spacing without altering chemical identity.',
      },
    ],
  },
  {
    topicId: '1-1-2',
    readMinutes: 9,
    diagramId: 'states-kinetic',
    definitions: [
      {
        term: 'Kinetic Theory of Matter',
        definition:
          'The model stating that all matter consists of tiny discrete particles in continuous random motion whose average kinetic energy increases directly with absolute (Kelvin) temperature.',
      },
      {
        term: 'Sublimation vs Deposition',
        definition:
          'Sublimation is the direct transition of a solid into a vapour without passing through the liquid phase (e.g. iodine, ammonium chloride, camphor, naphthalene, dry ice CO₂); Deposition is the direct change from gas back to solid.',
      },
      {
        term: 'Evaporation vs Boiling',
        definition:
          'Evaporation is the slow escape of high-energy surface liquid molecules into vapour at ANY temperature below the boiling point; Boiling is rapid vaporisation throughout the ENTIRE liquid bulk at a fixed temperature when saturated vapour pressure equals external atmospheric pressure.',
      },
      {
        term: 'Brownian Motion & Diffusion',
        definition:
          'Brownian motion is the erratic zigzag jiggling of microscopic suspended particles (e.g. pollen grains or smoke) bombarded unequally by invisible fluid molecules; Diffusion is the spontaneous net movement of particles from higher concentration to lower concentration.',
      },
    ],
    bigIdea:
      'Solid ice, liquid water, and invisible steam are made of the EXACT same H₂O molecules — the only difference is how tightly intermolecular forces hold them and how fast heat lets them move.',
    sections: [
      {
        title: '1. Solids, Liquids, Gases & Heating Curves',
        paragraphs: [
          'Use the interactive Kinetic Particle Model above to contrast packing, forces, and motion across the three states. When heat is added steadily to ice at −10°C, temperature rises until 0°C, then stays FLAT during melting! Why? Added energy (Latent Heat of Fusion) breaks rigid solid lattice attractions rather than speeding up molecules.',
          'Once melted, temperature climbs until 100°C and stays FLAT again during boiling as Latent Heat of Vaporisation breaks all remaining liquid attractions into free gas molecules. A Cooling Curve reverses this with flat freezing and condensation plateaus!',
        ],
        bullets: [
          {
            label: 'Melting & Freezing (Solid ⇌ Liquid)',
            detail: 'At melting point, particles gain enough energy to vibrate free of fixed lattice sites into liquid sliding motion.',
          },
          {
            label: 'Boiling Point vs Atmospheric Pressure',
            detail: 'A liquid boils when its saturated vapour pressure equals external pressure: high mountain low pressure lowers water’s boiling point (<100°C); pressure cookers raise it (>100°C) to cook beans faster!',
          },
        ],
        table: {
          headers: ['Property', 'Evaporation', 'Boiling'],
          rows: [
            ['Temperature', 'Occurs at ANY temperature below boiling point', 'Occurs ONLY at a fixed boiling point (at given pressure)'],
            ['Location in liquid', 'Surface molecules ONLY', 'Throughout the ENTIRE bulk of the liquid (bubbles form inside)'],
            ['Temperature effect', 'Produces cooling (highest-KE molecules leave, lowering average KE!)', 'Temperature remains constant while liquid boils'],
            ['Speed', 'Slow; increases with wind, surface area, warmth, low humidity', 'Vigorous and rapid'],
          ],
        },
      },
      {
        title: '2. Experimental Evidence for Particles & Graham’s Diffusion',
        paragraphs: [
          'Two textbook observations prove matter consists of tiny incessantly moving particles separated by spaces: (1) Brownian motion — erratic zigzag jiggling of smoke specks in a smoke cell or pollen grains in water bombarded unequally by invisible fluid molecules; (2) Diffusion — spontaneous mixing of gases (bromine vapour spreading upward against gravity, or NH₃ meeting HCl in a tube).',
          'Lighter molecules travel faster at the same temperature! Thomas Graham showed that rate of diffusion is inversely proportional to the square root of molar mass (r ∝ 1/√Mr): thus Ammonia (NH₃, Mr = 17) diffuses faster than Hydrogen Chloride (HCl, Mr = 36.5), so the white ring of NH₄Cl forms CLOSER to the HCl cotton wool!',
        ],
        equation: 'NH₃(g) [Mr=17, faster]  +  HCl(g) [Mr=36.5, slower]  →  NH₄Cl(s) [white smoke ring nearer HCl end]',
      },
      {
        title: '3. Laboratory Gas Collection Principles (Density & Solubility)',
        paragraphs: [
          'Because gases vary in density relative to air (average Mr of air ≈ 28.8) and solubility in water, WAEC expects you to choose the right collection method:',
        ],
        bullets: [
          {
            label: 'Over Water (Pneumatic Trough)',
            detail: 'Used for gases insoluble or only slightly soluble in water (H₂, O₂, N₂, CH₄, C₂H₄, C₂H₂).',
          },
          {
            label: 'Upward Delivery (Downward Displacement of Air)',
            detail: 'For DRY gases LIGHTER than air (Mr < 28.8), collected in an inverted upright jar: H₂ (Mr=2), NH₃ (Mr=17), CH₄ (Mr=16).',
          },
          {
            label: 'Downward Delivery (Upward Displacement of Air)',
            detail: 'For DRY gases DENSER than air (Mr > 28.8), sunk into an upright jar: CO₂ (44), Cl₂ (71), HCl (36.5), SO₂ (64), H₂S (34), NO₂ (46).',
          },
        ],
        callout: {
          kind: 'example',
          title: 'Classic WAEC Substances That Sublime',
          body: 'Memorise the top 5 subliming solids: Iodine (I₂), Ammonium chloride (NH₄Cl), Naphthalene (camphor balls), Solid Carbon(IV) oxide (Dry Ice, CO₂), and Anhydrous Iron(III) chloride (FeCl₃).',
        },
      },
    ],
    examTraps: [
      'During melting or boiling of a pure substance, temperature stays CONSTANT even as heat enters because heat goes into breaking intermolecular forces (latent heat).',
      'In the NH₃ + HCl diffusion tube experiment, white NH₄Cl forms CLOSER to the HCl cotton wool because heavier HCl diffuses slower than lighter NH₃.',
      'Higher altitude (lower atmospheric pressure on mountains) LOWERS the boiling point of water below 100°C; a pressure cooker RAISES it above 100°C.',
    ],
    recap: [
      'Temperature (in Kelvin) measures average kinetic energy of particles.',
      'Heating curve plateaus represent melting (latent heat of fusion) and boiling (latent heat of vaporisation).',
      'Sublimation = solid directly to gas (I₂, NH₄Cl, naphthalene, dry ice).',
      'Lighter gases diffuse faster (NH₃ beats HCl; H₂ beats O₂).',
    ],
    quiz: [
      {
        id: '1-1-2-q1',
        question: 'Why does the temperature of boiling pure water stay steady at 100°C even though a Bunsen burner keeps supplying heat?',
        options: [
          'The thermometer breaks at 100°C',
          'Supplied heat energy is used as latent heat to break intermolecular attractions rather than increase kinetic energy',
          'Water turns into an element',
          'Heat stops entering the beaker',
        ],
        correctIndex: 1,
        explanation: 'During phase change, absorbed thermal energy increases potential energy by overcoming intermolecular forces.',
      },
      {
        id: '1-1-2-q2',
        question: 'Which list contains ONLY solids that normally undergo sublimation when heated at atmospheric pressure?',
        options: [
          'Sodium chloride, sand, and sugar',
          'Iodine, ammonium chloride, and naphthalene',
          'Iron filings, sulphur, and wax',
          'Copper(II) sulphate, ice, and chalk',
        ],
        correctIndex: 1,
        explanation: 'Iodine, NH₄Cl, naphthalene, and dry ice pass directly from solid to vapour without melting first.',
      },
      {
        id: '1-1-2-q3',
        question: 'When cotton wool soaked in conc. NH₃ (Mr = 17) and conc. HCl (Mr = 36.5) are placed at opposite ends of a long horizontal tube, where does the white NH₄Cl ring form?',
        options: [
          'Exactly in the middle',
          'Closer to the HCl end because NH₃ diffuses faster',
          'Closer to the NH₃ end because HCl is lighter',
          'Outside the tube only',
        ],
        correctIndex: 1,
        explanation: 'Smaller molar mass NH₃ molecules travel faster and cover more distance before colliding with slower HCl molecules.',
      },
      {
        id: '1-1-2-q4',
        question: 'How does evaporation differ from boiling?',
        options: [
          'Evaporation happens throughout the whole liquid bulk',
          'Evaporation occurs only at the liquid surface and can happen at any temperature below the boiling point',
          'Boiling causes dramatic cooling of remaining liquid',
          'Boiling happens only in solids',
        ],
        correctIndex: 1,
        explanation: 'Evaporation is surface escape at sub-boiling temperatures, whereas boiling forms vapour bubbles throughout the liquid at a fixed boiling point.',
      },
      {
        id: '1-1-2-q5',
        question: 'Observed under a microscope, tiny pollen grains in water or smoke specks in air jitter randomly in all directions. This Brownian motion proves that',
        options: [
          'pollen grains are alive and swimming',
          'fluid molecules are in continuous random thermal motion bombarding suspended particles',
          'gravity pushes smoke upward',
          'light waves dissolve pollen',
        ],
        correctIndex: 1,
        explanation: 'Uneven collisions from fast-moving invisible gas or liquid molecules knock visible particles around.',
      },
      {
        id: '1-1-2-q6',
        question: 'Which change of state involves a direct transition from gas directly to solid without passing through a liquid?',
        options: ['Condensation', 'Deposition', 'Fusion', 'Vaporisation'],
        correctIndex: 1,
        explanation: 'Deposition (reverse sublimation) converts vapour directly into solid crystals on cooling.',
      },
      {
        id: '1-1-2-q7',
        question: 'Why does wiping rubbing alcohol (ethanol) on your skin make your skin feel cold?',
        options: [
          'Ethanol reacts with skin to freeze blood',
          'Rapid surface evaporation removes the highest-kinetic-energy molecules, absorbing latent heat from your skin',
          'Ethanol has zero temperature',
          'Ethanol blocks oxygen diffusion',
        ],
        correctIndex: 1,
        explanation: 'Fast-evaporating molecules carry away latent heat of vaporisation, lowering skin temperature.',
      },
      {
        id: '1-1-2-q8',
        question: 'On top of a high mountain where atmospheric pressure is much lower than sea level, pure water boils',
        options: [
          'above 120°C',
          'below 100°C',
          'only at 0°C',
          'never',
        ],
        correctIndex: 1,
        explanation: 'A liquid boils when its saturated vapour pressure matches external pressure; lower air pressure requires lower temperature.',
      },
    ],
  },
  {
    topicId: '1-1-3',
    readMinutes: 8,
    definitions: [
      {
        term: 'Mixture',
        definition:
          'A physical combination of two or more substances (elements or compounds) mixed in ANY variable proportion, where each component retains its individual physical and chemical properties and can be separated by physical methods.',
      },
      {
        term: 'Homogeneous vs Heterogeneous Mixture',
        definition:
          'A homogeneous mixture has uniform composition and a single visible phase throughout (e.g. clean brine, air, brass); a heterogeneous mixture has visibly distinct phases or non-uniform composition (e.g. muddy river water, oil + water, sand + iron filings).',
      },
      {
        term: 'Solution vs Suspension vs Colloid',
        definition:
          'A true solution contains dissolved solute particles (<1 nm) that do not settle and pass through filter paper; a suspension contains large insoluble particles (>1,000 nm) that settle on standing; a colloid has intermediate particles (1–1,000 nm) that stay suspended and scatter light (Tyndall effect).',
      },
      {
        term: 'Alloy',
        definition:
          'A homogeneous solid mixture (solid solution) of a metal with one or more other metals or non-metals melted together to improve strength, hardness, or corrosion resistance (e.g. Brass = Cu + Zn; Bronze = Cu + Sn; Steel = Fe + C).',
      },
    ],
    bigIdea:
      'Mixing iron filings and sulphur powder creates a simple Mixture—you can pull the iron right out with a magnet! Heat them strongly and they react chemically into a brand-new Compound (FeS) that ignores the magnet completely.',
    sections: [
      {
        title: '1. Mixtures vs Compounds (WAEC Iron + Sulphur Classic)',
        paragraphs: [
          'Examiners love testing the unheated Iron + Sulphur mixture versus heated Iron(II) sulphide (FeS) compound because it contrasts physical blending against chemical bonding in every single detail:',
        ],
        table: {
          headers: ['Feature', 'Mixture (e.g. Fe + S powder, Air, Sea Water)', 'Compound (e.g. FeS, H₂O, NaCl)'],
          rows: [
            ['Composition ratio', 'Variable — components mixed in ANY proportion', 'Fixed — elements combined in definite mass ratio'],
            ['Component properties', 'Retains individual properties of components (magnet attracts Fe)', 'New properties completely different from constituent elements (magnet cannot attract FeS)'],
            ['Energy change on formation', 'Little or no heat/light absorbed or evolved', 'Usually large heat/light evolved or absorbed'],
            ['Separation method', 'Simple physical methods (magnet, filtration, distillation)', 'Chemical reaction or electrolysis required'],
            ['Melting / Boiling point', 'Melts/boils over a broad temperature range', 'Sharp, fixed melting and boiling point'],
          ],
        },
      },
      {
        title: '2. True Solutions, Colloids & Suspensions',
        paragraphs: [
          'Not all mixtures look uniform! Particle size determines whether a dispersion stays crystal-clear, scatters a torch beam, or settles as sediment:',
        ],
        bullets: [
          {
            label: 'True Solution (< 1 nm)',
            detail: 'Homogeneous single-phase liquid (e.g. brine, sugar water, aqueous CuSO₄); solute passes through filter paper and parchment membranes and shows NO Tyndall light-scattering.',
          },
          {
            label: 'Colloid / Sol (1 – 1,000 nm)',
            detail: 'Intermediate particles remain suspended indefinitely without settling and pass filter paper, YET visibly scatter a narrow light beam (Tyndall effect!). Common types: Emulsion (milk, mayonnaise), Foam (whipped cream), Aerosol (fog/smoke), Gel (jelly/starch), Sol (paint/blood).',
          },
          {
            label: 'Suspension (> 1,000 nm)',
            detail: 'Heterogeneous opaque mixture (chalk dust in water, muddy river water); solid particles settle quickly by gravity and stay trapped on filter paper.',
          },
        ],
        callout: {
          kind: 'example',
          title: 'Tyndall Flashlight Test',
          body: 'Shine a beam through three beakers: Salt water (True solution) leaves the beam invisible; Diluted milk or starch sol (Colloid) lights up the cone sharply; Muddy water (Suspension) turns cloudy and drops silt to the base!',
        },
      },
      {
        title: '3. Atmospheric Air as a Mixture & Industrial Alloys',
        paragraphs: [
          'Dry atmospheric air contains ~78% Nitrogen (N₂), ~21% Oxygen (O₂), ~0.93% Argon & noble gases, ~0.04% Carbon(IV) oxide (CO₂), plus variable water vapour and dust. Why is Air proven to be a mixture rather than a compound?',
        ],
        bullets: [
          {
            label: 'Four Proofs Air Is a Mixture',
            detail: '1) Exact composition varies across cities, forests, and altitudes; 2) Individual gases keep their properties (O₂ relights splints; CO₂ turns limewater milky); 3) Components separate physically by fractional distillation of liquid air; 4) Mixing pure N₂, O₂, Ar, and CO₂ in air ratios produces zero heat or new formula.',
          },
          {
            label: 'Important Solid-Solution Alloys',
            detail: 'Brass = Copper + Zinc (musical instruments, taps); Bronze = Copper + Tin (statues, medals, gears); Steel = Iron + Carbon (bridges, tools); Duralumin = Al + Cu + Mg + Mn (lightweight aircraft bodies); Solder = Lead + Tin (low-m.p. electrical joining).',
          },
        ],
      },
    ],
    examTraps: [
      'Air, sea water, petroleum (crude oil), brass, bronze, and blood are MIXTURES — NOT compounds!',
      'Adding dilute HCl to an Fe + S mixture releases odourless H₂ gas (from unreacted iron), whereas adding dilute HCl to Iron(II) sulphide (FeS compound) releases rotten-egg smelling H₂S gas!',
      'Colloids pass through ordinary filter paper like solutions, yet scatter light (Tyndall effect) like milk, fog, or starch dispersion.',
    ],
    recap: [
      'Mixtures have variable ratios, no chemical bond, no sharp m.p./b.p., and retain component properties.',
      'Compounds have fixed ratios, new properties, sharp m.p./b.p., and require chemical separation.',
      'Air is a mixture proven by fractional distillation of liquid air and variable water/CO₂ content.',
      'True solution (<1 nm, clear) vs Colloid (1–1,000 nm, scatters light) vs Suspension (>1,000 nm, settles).',
    ],
    quiz: [
      {
        id: '1-1-3-q1',
        question: 'Which property correctly distinguishes a chemical compound from a physical mixture?',
        options: [
          'A mixture always releases intense heat when prepared',
          'A compound has fixed composition by mass and new properties distinct from its elements',
          'A compound can be separated simply using a bar magnet',
          'Mixtures always boil at a sharper temperature than pure compounds',
        ],
        correctIndex: 1,
        explanation: 'Chemical bonding creates a fixed stoichiometry and completely new substance properties.',
      },
      {
        id: '1-1-3-q2',
        question: 'Which evidence proves that atmospheric air is a mixture rather than a compound?',
        options: [
          'Air is completely invisible',
          'Its components can be separated physically by fractional distillation of liquid air and retain their properties',
          'Air contains oxygen',
          'Air cannot dissolve in water',
        ],
        correctIndex: 1,
        explanation: 'Physical separation by boiling-point difference and slight composition variation confirm air is a mixture.',
      },
      {
        id: '1-1-3-q3',
        question: 'What happens when a bar magnet is moved over a mixture of iron filings and sulphur versus over heated iron(II) sulphide (FeS)?',
        options: [
          'Magnet attracts both equally',
          'Magnet pulls iron out of the mixture, but has no effect on the FeS compound',
          'Magnet attracts sulphur out of FeS',
          'Neither responds to the magnet',
        ],
        correctIndex: 1,
        explanation: 'Iron retains magnetic properties in a mixture, but loses free-metal magnetism when chemically bonded into FeS.',
      },
      {
        id: '1-1-3-q4',
        question: 'Which gas with a characteristic rotten-egg odour is evolved when dilute HCl reacts with the compound iron(II) sulphide (FeS)?',
        options: ['Hydrogen (H₂)', 'Sulphur(IV) oxide (SO₂)', 'Hydrogen sulphide (H₂S)', 'Chlorine (Cl₂)'],
        correctIndex: 2,
        explanation: 'FeS + 2HCl → FeCl₂ + H₂S↑ (rotten-egg gas), whereas unreacted Fe + S mixture evolves odourless H₂ from the iron.',
      },
      {
        id: '1-1-3-q5',
        question: 'Brass and bronze are both alloys of copper. Which metals are alloyed with copper in brass and bronze respectively?',
        options: [
          'Tin in brass; Zinc in bronze',
          'Zinc in brass; Tin in bronze',
          'Iron in brass; Lead in bronze',
          'Aluminium in brass; Nickel in bronze',
        ],
        correctIndex: 1,
        explanation: 'Brass = Cu + Zn; Bronze = Cu + Sn.',
      },
      {
        id: '1-1-3-q6',
        question: 'A liquid dispersion such as fresh milk or starch sol scatters a narrow beam of light (Tyndall effect) and does not settle on standing. It is a',
        options: ['true solution', 'colloid', 'coarse suspension', 'pure element'],
        correctIndex: 1,
        explanation: 'Colloidal particles (1–1,000 nm) remain dispersed indefinitely and scatter light beams visibly.',
      },
      {
        id: '1-1-3-q7',
        question: 'Which list contains ONLY mixtures?',
        options: [
          'Water, sodium chloride, and diamond',
          'Petroleum, sea water, and air',
          'Ethanol, methane, and ammonia',
          'Sulphur, iron, and calcium carbonate',
        ],
        correctIndex: 1,
        explanation: 'Crude oil (petroleum), sea water, and air each contain multiple unbonded substances.',
      },
      {
        id: '1-1-3-q8',
        question: 'Which alloy consists mainly of lead and tin and is prized for its low melting point in joining electrical circuits?',
        options: ['Steel', 'Duralumin', 'Solder', 'Brass'],
        correctIndex: 2,
        explanation: 'Solder (Pb + Sn) melts easily at low temperatures without damaging delicate electronic parts.',
      },
    ],
  },
  {
    topicId: '1-1-4',
    readMinutes: 10,
    diagramId: 'separation-lab',
    definitions: [
      {
        term: 'Filtration',
        definition:
          'A mechanical separation technique using a porous barrier (filter paper) to separate an insoluble solid (residue) from a liquid or solution (filtrate).',
      },
      {
        term: 'Simple vs Fractional Distillation',
        definition:
          'Simple distillation separates a dissolved non-volatile solid or liquids with widely separated boiling points (>40°C gap) via vaporisation and condensation; Fractional distillation uses a fractionating column to separate miscible liquids with close boiling points (e.g. ethanol 78°C and water 100°C).',
      },
      {
        term: 'Crystallisation vs Evaporation to Dryness',
        definition:
          'Evaporation to dryness boils away all solvent to recover heat-stable solids (like NaCl); Crystallisation concentrates a hot solution gently and cools it slowly so pure hydrated crystals form without thermal decomposition (e.g. CuSO₄·5H₂O).',
      },
      {
        term: 'Chromatography (Rf Value)',
        definition:
          'A separation technique partitioning dissolved solutes between a moving fluid (mobile phase) and an adsorbent medium (stationary phase); Retardation factor Rf = (distance moved by solute spot) ÷ (distance moved by solvent front).',
      },
    ],
    bigIdea:
      'Every separation method exploits ONE physical difference between components—particle size, solubility, boiling point, density, magnetism, or volatility. Pick the right physical difference and the apparatus practically picks itself.',
    sections: [
      {
        title: '1. Complete Laboratory Separation Toolkit',
        paragraphs: [
          'Explore the interactive Separation Technique Matcher above, then study the physical principle and exact apparatus used for every mixture type:',
        ],
        bullets: [
          {
            label: 'Filtration, Decantation & Centrifugation',
            detail: 'Filtration traps insoluble solids (residue) on filter paper while clear liquid (filtrate) passes through. Centrifugation spins tiny suspended solids (like blood cells from plasma or chalk haze) to the tube bottom rapidly.',
          },
          {
            label: 'Separating Funnel & Solvent Extraction',
            detail: 'A separating funnel cleanly drains the denser lower layer of two IMMISCIBLE liquids (water under kerosene/palm oil). Solvent extraction shakes a mixture with a solvent that dissolves only one component (e.g. extracting iodine from water into tetrachloromethane or hexane).',
          },
          {
            label: 'Simple vs Fractional Distillation',
            detail: 'Simple distillation recovers pure solvent (water from seawater) or separates liquids >40°C apart. Fractional distillation adds a glass-bead fractionating column for miscible liquids with close boiling points (ethanol 78°C + water 100°C; crude oil; liquid air). Cold water enters the Liebig condenser jacket at the LOWER nozzle!',
          },
          {
            label: 'Evaporation to Dryness vs Crystallisation vs Fractional Crystallisation',
            detail: 'Use evaporation to dryness ONLY for heat-stable solids like NaCl. Use slow crystallisation (heat to saturation, cool slowly, filter & dry between filter papers) for hydrated or heat-sensitive crystals (CuSO₄·5H₂O, sugar). Fractional crystallisation separates two soluble salts with different solubility-vs-temperature curves (e.g. KNO₃ + NaCl).',
          },
        ],
        table: {
          headers: ['Technique', 'Mixture Type', 'Physical Property Used', 'Classic WAEC Example'],
          rows: [
            ['Filtration / Decantation', 'Insoluble solid + liquid', 'Particle size vs filter pores (or settling by gravity)', 'Chalk powder / sand + water'],
            ['Separating Funnel', 'Two immiscible liquids', 'Density difference & immiscibility', 'Kerosene (top) + Water (bottom); Palm oil + water'],
            ['Simple Distillation', 'Solvent from solution or wide b.p. gap', 'Large boiling point difference', 'Pure water from sea water (desalination)'],
            ['Fractional Distillation', 'Miscible liquids with close b.p.', 'Small boiling point differences (fractionating column)', 'Ethanol (78°C) + Water (100°C); Crude oil; Liquid air'],
            ['Crystallisation', 'Heat-sensitive soluble salt', 'Sharp drop in solubility upon cooling', 'Blue vitriol CuSO₄·5H₂O, FeSO₄·7H₂O, sugar'],
            ['Sublimation', 'Sublimable solid + non-sublimable solid', 'Direct solid → vapour transition', 'Iodine or NH₄Cl mixed with NaCl / sand'],
            ['Paper Chromatography', 'Tiny traces of mixed dyes / amino acids', 'Differential solubility in solvent & adsorption on paper', 'Separating black ink pigments or plant chlorophyll'],
            ['Centrifugation', 'Fine dense suspended particles', 'Centrifugal force by high-speed spinning', 'Separating blood plasma from red blood cells'],
          ],
        },
      },
      {
        title: '2. Chromatography (Rf Values) & Criteria of Purity',
        paragraphs: [
          'Paper chromatography separates minute quantities of dyes, plant pigments, or colourless amino acids (revealed with ninhydrin spray). Always draw the starting origin line in GRAPHITE PENCIL above the solvent surface so the solvent climbs upward by capillary action, partitioning components between mobile solvent and stationary wet cellulose paper.',
          'Worked Example: Suppose a solvent front rises 12.0 cm above the pencil origin while a blue dye spot stops 9.0 cm up and a yellow spot stops 3.6 cm up. Then Rf(blue) = 9.0 ÷ 12.0 = 0.75, and Rf(yellow) = 3.6 ÷ 12.0 = 0.30! Pure substances ALWAYS produce ONE single spot with a fixed Rf value in a given solvent, plus a sharp melting/boiling point!',
        ],
        equation: 'Chromatography Rf = (Distance travelled by pigment spot from baseline) / (Distance travelled by solvent front)   (Always ≤ 1)',
      },
      {
        title: '3. Multi-Step Separation Puzzles (WAEC Essay Classic)',
        paragraphs: [
          'Exams frequently mix FOUR solids together: Iron filings + Ammonium chloride + Sand + Table salt! Walk through the steps logically without losing a single substance:',
          'Step 1: Pass a bar magnet over the dry mixture → attracts Iron filings cleanly. Step 2: Heat remaining solids gently under an inverted cool glass funnel → NH₄Cl sublimes and re-deposits on cool funnel walls. Step 3: Stir remaining Sand + NaCl in warm water → NaCl dissolves while Sand stays insoluble. Step 4: Filter → Sand stays as residue on filter paper; aqueous NaCl passes through as filtrate. Step 5: Evaporate filtrate to dryness → pure dry NaCl recovered (or crystallise if hydrated)!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Critical Lab Traps in Chromatography & Crystallisation',
          body: '1) Always draw the chromatography baseline in PENCIL (never pen ink, because pen ink dissolves and smudges into the chromatogram!) and keep the spot ABOVE the solvent surface.  2) Never evaporate hydrated CuSO₄·5H₂O to dryness — strong dry heat drives off crystal water turning blue crystals into crumbly white anhydrous CuSO₄!',
        },
      },
    ],
    examTraps: [
      'A separating funnel separates IMMISCIBLE liquids (kerosene + water), NEVER miscible liquids (ethanol + water require fractional distillation!).',
      'Always keep the pencil baseline ABOVE the liquid solvent level in paper chromatography so dyes climb by capillary action rather than dissolving straight down into the beaker.',
      'Use crystallisation—never evaporation to dryness—for heat-sensitive salts or hydrated crystals like CuSO₄·5H₂O and sugar.',
    ],
    recap: [
      'Filtration separates insoluble solids; Separating funnel separates immiscible liquids by density.',
      'Fractional distillation separates miscible liquids with close boiling points using a fractionating column.',
      'Crystallisation preserves water of crystallisation; Evaporation to dryness suits heat-stable salts like NaCl.',
      'Chromatography Rf is always ≤ 1 and requires a pencil baseline above the solvent level.',
    ],
    quiz: [
      {
        id: '1-1-4-q1',
        question: 'Which apparatus cleanly separates a mixture of kerosene and water that forms two distinct liquid layers?',
        options: ['Fractionating column', 'Separating funnel', 'Liebig condenser', 'Tullgren funnel'],
        correctIndex: 1,
        explanation: 'Kerosene and water are immiscible with different densities, so a separating funnel drains the denser lower water layer.',
      },
      {
        id: '1-1-4-q2',
        question: 'Why must fractional distillation rather than simple distillation be used to separate ethanol (b.p. 78°C) from water (b.p. 100°C)?',
        options: [
          'Ethanol and water are immiscible',
          'They are miscible liquids with close boiling points requiring repeated condensation in a fractionating column',
          'Ethanol sublimes directly into gas',
          'Water turns into an acid above 78°C',
        ],
        correctIndex: 1,
        explanation: 'Glass beads in the fractionating column repeatedly condense higher-boiling water vapour while allowing lower-boiling ethanol vapour through.',
      },
      {
        id: '1-1-4-q3',
        question: 'Why is crystallisation preferred over evaporation to dryness when recovering copper(II) tetraoxosulphate(VI) crystals (CuSO₄·5H₂O) from solution?',
        options: [
          'Crystallisation requires no beaker',
          'Evaporation to dryness drives off water of crystallisation or decomposes heat-sensitive salts',
          'NaCl cannot dissolve in cold water',
          'Crystals only form in kerosene',
        ],
        correctIndex: 1,
        explanation: 'Dry heating dehydrates blue CuSO₄·5H₂O into white anhydrous CuSO₄ powder.',
      },
      {
        id: '1-1-4-q4',
        question: 'In a paper chromatogram, the solvent front moved 10.0 cm while a green dye spot moved 6.5 cm from the pencil origin. What is the Rf value of the dye?',
        options: ['1.54', '0.65', '3.50', '6.50'],
        correctIndex: 1,
        explanation: 'Rf = distance moved by spot ÷ distance moved by solvent front = 6.5 ÷ 10.0 = 0.65.',
      },
      {
        id: '1-1-4-q5',
        question: 'Why must the starting origin line on chromatography paper be drawn with a graphite pencil rather than a ballpoint ink pen?',
        options: [
          'Pencil ink weighs less',
          'Ballpoint pen ink would dissolve in the solvent and contaminate the dye spots',
          'Graphite speeds up boiling',
          'Ink burns on filter paper',
        ],
        correctIndex: 1,
        explanation: 'Graphite is insoluble in common solvents, whereas pen dyes run up the paper alongside the sample.',
      },
      {
        id: '1-1-4-q6',
        question: 'Which physical property is directly exploited to separate ammonium chloride from table salt (NaCl)?',
        options: ['Magnetism', 'Sublimation', 'Density in a centrifuge', 'Filtration'],
        correctIndex: 1,
        explanation: 'Ammonium chloride sublimes on gentle heating while NaCl remains solid in the dish.',
      },
      {
        id: '1-1-4-q7',
        question: 'In a standard Liebig condenser attached to a distillation flask, where does cold tap water enter and exit?',
        options: [
          'Enters at the upper nozzle and leaves at the lower nozzle',
          'Enters at the lower nozzle and leaves at the upper nozzle (counter-current flow)',
          'Enters through the thermometer hole',
          'Water stays inside the inner vapour tube',
        ],
        correctIndex: 1,
        explanation: 'Filling from bottom to top ensures the outer jacket stays completely full without trapped air pockets for maximum cooling.',
      },
      {
        id: '1-1-4-q8',
        question: 'To separate a mixture of fine chalk dust, dissolved salt, and water into all three pure components, which sequence works best?',
        options: [
          'Magnetism followed by sublimation',
          'Filtration (collects chalk) followed by simple distillation (collects pure water and leaves salt)',
          'Separating funnel followed by chromatography',
          'Centrifugation followed by fractional freezing',
        ],
        correctIndex: 1,
        explanation: 'Filtration traps insoluble chalk as residue; distilling the filtrate condenses pure water while leaving solid salt.',
      },
    ],
  },
  {
    topicId: '1-1-5',
    readMinutes: 11,
    diagramId: 'atom-shells',
    definitions: [
      {
        term: 'Atom',
        definition:
          'The smallest electrically neutral particle of an element that retains the chemical identity of that element and can participate in a chemical reaction.',
      },
      {
        term: 'Atomic Number (Z) & Mass Number (A)',
        definition:
          'Atomic number (Z) is the number of protons in the nucleus of an atom (identifying the element); Mass number / Nucleon number (A) is the total sum of protons and neutrons (Z + N) in the nucleus.',
      },
      {
        term: 'Isotopes',
        definition:
          'Atoms of the same element having the same atomic number (same proton and electron count) but different mass numbers due to different numbers of neutrons (e.g. ³⁵₁₇Cl and ³⁷₁₇Cl; ¹²₆C and ¹⁴₆C).',
      },
      {
        term: 'Relative Atomic Mass (Ar)',
        definition:
          'The weighted average mass of one atom of an element’s naturally occurring isotopes relative to one-twelfth (1/12) the mass of one atom of Carbon-12.',
      },
      {
        term: 'Orbital & Aufbau / Hund / Pauli Rules',
        definition:
          'An orbital is a region around the nucleus with high probability of finding up to 2 electrons with opposite spins (Pauli Exclusion Principle); Aufbau builds from lowest energy upward (1s→2s→2p→3s→3p→4s→3d), and Hund’s rule places single parallel-spin electrons into degenerate orbitals before pairing.',
      },
    ],
    bigIdea:
      'Every element’s personality—whether Sodium explodes in water or Neon refuses to react at all—is written in a single address: how many protons sit in its tiny dense nucleus and how its electrons pack into shells and orbitals outside.',
    sections: [
      {
        title: '1. Sub-Atomic Particles & Atomic Model Breakthroughs',
        paragraphs: [
          'Our picture of the atom sharpened across five landmark experiments:',
        ],
        bullets: [
          {
            label: 'J. J. Thomson (1897 — Cathode Rays)',
            detail: 'Discovered negatively charged electrons, proving atoms are divisible ("plum-pudding" model).',
          },
          {
            label: 'Ernest Rutherford (1911 — Gold Foil α-Scattering)',
            detail: 'Most alpha particles passed straight through gold foil (proving the atom is mostly empty space!), while tiny rare deflections proved all positive charge and almost all mass sit inside a minute dense NUCLEUS.',
          },
          {
            label: 'Niels Bohr (1913) & James Chadwick (1932)',
            detail: 'Bohr placed electrons in fixed quantised energy shells K, L, M, N holding max 2n² electrons (2, 8, 18, 32); Chadwick discovered uncharged neutrons in the nucleus explaining why Helium (2p⁺) has mass 4.',
          },
        ],
        table: {
          headers: ['Particle', 'Location', 'Relative Mass', 'Relative Charge'],
          rows: [
            ['Proton (p⁺)', 'Nucleus', '1', '+1'],
            ['Neutron (n⁰)', 'Nucleus', '1', '0 (neutral)'],
            ['Electron (e⁻)', 'Shells / orbitals outside nucleus', '1 / 1840 (negligible)', '−1'],
          ],
        },
        equation: 'Mass Number (A) = Protons (Z) + Neutrons (N)   ⇒   Neutrons (N) = A − Z   |   Ion Electrons = Z − Ion Charge',
      },
      {
        title: '2. Isotopes, Mass Spectrometry & Weighted Ar Calculations',
        paragraphs: [
          'Isotopes of an element have identical Atomic Number (Z) and identical chemical reactions (same valence electrons!), differing ONLY in neutron count (N) and physical properties such as density, melting point, and Graham diffusion speed.',
          'Worked Example (Chlorine): Natural chlorine contains 75% ³⁵₁₇Cl and 25% ³⁷₁₇Cl (determined by a Mass Spectrometer separating ions by mass-to-charge ratio). Weighted Relative Atomic Mass: Ar(Cl) = (35 × 75/100) + (37 × 25/100) = 26.25 + 9.25 = 35.5!',
        ],
      },
      {
        title: '3. Orbitals (s, p, d, f), Quantum Rules & Ion Configurations',
        paragraphs: [
          'In modern quantum mechanics, principal shells (n = 1, 2, 3, 4…) divide into subshells containing orbitals (regions of max 2 opposite-spin electrons): s (1 orbital, max 2e⁻, spherical), p (3 orbitals pₓ, pᵧ, p_z, max 6e⁻, dumb-bell), d (5 orbitals, max 10e⁻), f (7 orbitals, max 14e⁻).',
        ],
        bullets: [
          {
            label: 'Aufbau Energy Filling Sequence',
            detail: 'Fill lowest-energy orbitals first: 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p. Note 4s fills BEFORE 3d! Example: Calcium (Z=20) = 1s² 2s² 2p⁶ 3s² 3p⁶ 4s².',
          },
          {
            label: 'Pauli Exclusion & Hund’s Rule',
            detail: 'Pauli: max 2 opposite-spin electrons per orbital. Hund: fill degenerate p or d orbitals singly with parallel spins before pairing (Nitrogen Z=7: 1s² 2s² 2pₓ¹ 2pᵧ¹ 2p_z¹ has THREE unpaired electrons!).',
          },
          {
            label: 'Transition-Metal Ion Trap (Fe → Fe²⁺ → Fe³⁺)',
            detail: 'Although 4s fills before 3d in neutral atoms, 4s electrons sit in the outermost shell and are LOST FIRST when forming cations! Fe (Z=26): [Ar] 3d⁶ 4s² → Fe²⁺: [Ar] 3d⁶ → Fe³⁺: [Ar] 3d⁵ (half-filled 3d stability!).',
          },
        ],
        callout: {
          kind: 'example',
          title: 'Counting Protons, Neutrons & Electrons in Ions (WAEC Classic!)',
          body: 'Examine ²⁷₁₃Al³⁺: Protons = 13; Neutrons = 27 − 13 = 14; Since charge is +3, it LOST 3 electrons → Electrons = 13 − 3 = 10 (1s² 2s² 2p⁶). Examine ¹⁶₈O²⁻: Protons = 8, Neutrons = 8, GAINED 2 electrons → Electrons = 8 + 2 = 10!',
        },
      },
    ],
    examTraps: [
      '4s fills BEFORE 3d in neutral atoms (Calcium Z=20 ends in 4s², NOT 3d²), though when forming transition-metal cations like Fe²⁺, 4s electrons leave first!',
      'Isotopes share the SAME chemical reactions because they have identical electron configurations, differing only in neutron number and physical mass.',
      'A positive cation (e.g. Mg²⁺) has FEWER electrons than protons; a negative anion (e.g. S²⁻) has MORE electrons than protons.',
    ],
    recap: [
      'Atom = central nucleus (protons + neutrons) surrounded by electrons in shells (max 2n²) and s, p, d, f orbitals.',
      'Atomic number Z = protons; Mass number A = protons + neutrons.',
      'Isotopes have same Z, different A (different neutrons) → identical chemical behaviour.',
      'Aufbau order: 1s → 2s → 2p → 3s → 3p → 4s → 3d; Hund’s rule fills degenerate orbitals singly first.',
    ],
    quiz: [
      {
        id: '1-1-5-q1',
        question: 'An ion represented by ³²₁₆S²⁻ contains how many protons, neutrons, and electrons respectively?',
        options: ['16, 16, 14', '16, 16, 18', '18, 16, 16', '16, 32, 18'],
        correctIndex: 1,
        explanation: 'Protons Z = 16; Neutrons = 32 − 16 = 16; 2⁻ charge means 2 gained electrons → 16 + 2 = 18 electrons.',
      },
      {
        id: '1-1-5-q2',
        question: 'Why did a tiny fraction of alpha particles bounce almost straight back in Rutherford’s gold-foil experiment?',
        options: [
          'Electrons are heavier than alpha particles',
          'Each atom has a tiny, massive, positively charged central nucleus',
          'Gold foil contains holes only',
          'Neutrons attract alpha particles magnetically',
        ],
        correctIndex: 1,
        explanation: 'Sharp back-scattering proved positive charge and nearly all atomic mass sit concentrated inside a minute nucleus.',
      },
      {
        id: '1-1-5-q3',
        question: 'Naturally occurring Boron consists of 20% ¹⁰₅B and 80% ¹¹₅B. What is its relative atomic mass?',
        options: ['10.2', '10.5', '10.8', '11.0'],
        correctIndex: 2,
        explanation: 'Ar = (10 × 0.20) + (11 × 0.80) = 2.0 + 8.8 = 10.8.',
      },
      {
        id: '1-1-5-q4',
        question: 'Which statement explains why ¹²₆C and ¹⁴₆C show the exact same chemical reactions?',
        options: [
          'They have identical numbers of neutrons',
          'They have identical atomic numbers and therefore the same electron configuration',
          'Both are radioactive',
          'Both have mass number 14',
        ],
        correctIndex: 1,
        explanation: 'Chemical bonding depends on valence electrons, which are identical across isotopes of one element.',
      },
      {
        id: '1-1-5-q5',
        question: 'What is the correct ground-state electronic configuration of Calcium (Z = 20)?',
        options: [
          '1s² 2s² 2p⁶ 3s² 3p⁶ 3d²',
          '1s² 2s² 2p⁶ 3s² 3p⁶ 4s²',
          '1s² 2s² 2p⁶ 3s² 3p⁸',
          '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹',
        ],
        correctIndex: 1,
        explanation: 'By Aufbau order, the lower-energy 4s orbital fills before 3d, holding Calcium’s final two valence electrons.',
      },
      {
        id: '1-1-5-q6',
        question: 'How many unpaired electrons are present in the 2p orbitals of a ground-state Nitrogen atom (Z = 7)?',
        options: ['0', '1', '2', '3'],
        correctIndex: 3,
        explanation: 'Nitrogen is 1s² 2s² 2p³; by Hund’s rule, the three 2p electrons occupy 2px, 2py, and 2pz singly with parallel spins.',
      },
      {
        id: '1-1-5-q7',
        question: 'Which rule states that no two electrons in the same atom can share all four identical quantum numbers (max 2 opposite-spin electrons per orbital)?',
        options: ['Hund’s Rule', 'Pauli Exclusion Principle', 'Dalton’s Law', 'Graham’s Law'],
        correctIndex: 1,
        explanation: 'Pauli Exclusion Principle limits each orbital to at most two electrons of opposite spins.',
      },
      {
        id: '1-1-5-q8',
        question: 'What is the maximum number of electrons that the third principal shell (M shell, n = 3) can hold?',
        options: ['8', '18', '32', '2'],
        correctIndex: 1,
        explanation: 'Shell capacity = 2n²; for n = 3, 2(3²) = 18 electrons (3s² 3p⁶ 3d¹⁰).',
      },
    ],
  },
  {
    topicId: '1-1-6',
    readMinutes: 7,
    definitions: [
      {
        term: 'Chemical Symbol',
        definition:
          'A standard one- or two-letter international shorthand representing one atom of an element (first letter always capitalised, second letter always lowercase, e.g. Na, Cl, Fe), often derived from English or Latin names.',
      },
      {
        term: 'Valency',
        definition:
          'The combining power of an element or radical, equal to the number of hydrogen atoms that one atom or radical can combine with or replace (determined by valence electrons lost, gained, or shared to attain an octet/duplet).',
      },
      {
        term: 'Radical (Polyatomic Ion)',
        definition:
          'A tightly bonded group of atoms carrying a net electrical charge that behaves as a single reactive unit across chemical reactions (e.g. NH₄⁺, SO₄²⁻, NO₃⁻, CO₃²⁻, OH⁻).',
      },
      {
        term: 'Oxidation State (Number)',
        definition:
          'The apparent positive or negative charge an atom would carry in a compound if all shared electrons were assigned to the more electronegative atom.',
      },
    ],
    bigIdea:
      'Chemical symbols are the alphabet of Chemistry, and valencies are the grammar telling you whether Sodium grabs 1 Chlorine (NaCl) while Calcium grabs 2 (CaCl₂).',
    sections: [
      {
        title: '1. Berzelius Chemical Symbols & Latin-Derived Elements',
        paragraphs: [
          'Jöns Jacob Berzelius introduced modern symbols using the first capitalised letter (H, C, N, O, S, P) or first capital letter plus a second LOWERCASE letter (Ca, Cl, Mg, Al, Zn) whenever two elements share an initial. Never write two capitals for one element: Co is Cobalt metal, whereas CO is Carbon(II) oxide gas!',
          'Ten essential symbols come from Latin names rather than English:',
        ],
        table: {
          headers: ['Element', 'Latin Name', 'Symbol', 'Common Valency'],
          rows: [
            ['Sodium / Potassium', 'Natrium / Kalium', 'Na / K', '1 (+1)'],
            ['Iron / Copper', 'Ferrum / Cuprum', 'Fe / Cu', 'Fe: 2 or 3 · Cu: 1 or 2'],
            ['Silver / Gold', 'Argentum / Aurum', 'Ag / Au', 'Ag: 1 · Au: 1 or 3'],
            ['Lead / Tin', 'Plumbum / Stannum', 'Pb / Sn', '2 or 4'],
            ['Mercury / Tungsten', 'Hydrargyrum / Wolfram', 'Hg / W', 'Hg: 1 or 2 · W: 6'],
          ],
        },
      },
      {
        title: '2. Six Rules for Calculating Oxidation Numbers (Step-by-Step)',
        paragraphs: [
          'Valency has no +/- sign (combining power), whereas Oxidation Number carries a strict + or − sign and lets you name ANY IUPAC compound cleanly:',
        ],
        bullets: [
          {
            label: 'Rules 1–3: Free Elements, Simple Ions & Group 1/2/Al',
            detail: 'Uncombined elements (Na, Fe, Cl₂, O₂, S₈) = 0. Simple ions equal their charge (Fe³⁺ = +3, S²⁻ = −2). Group 1 metals = ALWAYS +1 in compounds; Group 2 = +2; Aluminium = +3.',
          },
          {
            label: 'Rules 4–5: Hydrogen & Oxygen',
            detail: 'Hydrogen = +1 (EXCEPT −1 in metal hydrides like NaH, CaH₂!). Oxygen = −2 (EXCEPT −1 in peroxides like H₂O₂/Na₂O₂, and +2 in OF₂!).',
          },
          {
            label: 'Rule 6: Zero-Sum Neutral Compound & Ion-Charge Sum',
            detail: 'Sum of oxidation numbers in a neutral molecule = 0; sum inside a polyatomic ion equals the ion’s net charge.',
          },
          {
            label: 'Worked Calculations (K₂Cr₂O₇ & MnO₄⁻)',
            detail: 'In K₂Cr₂O₇: 2(+1) + 2(Cr) + 7(−2) = 0 ⇒ 2Cr = +12 ⇒ Cr = +6! In MnO₄⁻: Mn + 4(−2) = −1 ⇒ Mn = +7 (hence tetraoxomanganate(VII) ion)!',
          },
        ],
        equation: 'Sum(Oxidation Numbers in Molecule) = 0   |   Sum(Oxidation Numbers in Polyatomic Ion) = Ion Charge',
      },
      {
        title: '3. Polyatomic Radicals & IUPAC Systematic Naming',
        paragraphs: [
          'Polyatomic radicals move together as unbroken charged units. Transition metals with variable valency take Roman numerals in brackets: FeCl₂ = Iron(II) chloride, FeCl₃ = Iron(III) chloride, Cu₂O = Copper(I) oxide, CuO = Copper(II) oxide.',
          'Oxoanions follow strict IUPAC naming: prefix (di-, tri-, tetra-, hepta-) + oxo + central non-metal ending in "-ate" + central atom’s oxidation number in brackets:',
        ],
        table: {
          headers: ['Radical / Ion', 'Formula & Charge', 'Valency', 'IUPAC Systematic Name'],
          rows: [
            ['Ammonium', 'NH₄⁺', '1', 'Ammonium ion'],
            ['Hydroxide', 'OH⁻', '1', 'Hydroxide ion'],
            ['Nitrate', 'NO₃⁻', '1', 'Trioxonitrate(V) ion'],
            ['Hydrogencarbonate', 'HCO₃⁻', '1', 'Hydrogentrioxocarbonate(IV) ion'],
            ['Sulphate / Sulphite', 'SO₄²⁻ / SO₃²⁻', '2', 'Tetraoxosulphate(VI) / Trioxosulphate(IV)'],
            ['Carbonate / Silicate', 'CO₃²⁻ / SiO₃²⁻', '2', 'Trioxocarbonate(IV) / Trioxosilicate(IV)'],
            ['Phosphate / Dichromate', 'PO₄³⁻ / Cr₂O₇²⁻', '3 / 2', 'Tetraoxophosphate(V) / Heptaoxodichromate(VI)'],
          ],
        },
      },
    ],
    examTraps: [
      'Never capitalise the second letter of an element symbol: Co is Cobalt, whereas CO is Carbon(II) oxide gas!',
      'Memorise radical charges cleanly: NH₄⁺ (+1), NO₃⁻ (−1), OH⁻ (−1), SO₄²⁻ (−2), CO₃²⁻ (−2), PO₄³⁻ (−3).',
      'K₂MnO₄ vs KMnO₄: in KMnO₄, Mn is +7 (tetraoxomanganate(VII)); in K₂Cr₂O₇, Cr is +6 (heptaoxodichromate(VI)).',
    ],
    recap: [
      'Symbols come from English or Latin names (Na, K, Fe, Cu, Ag, Au, Pb, Hg, Sn).',
      'Valency = combining power (determined by outer shell electrons gained, lost, or shared).',
      'Polyatomic radicals act as intact charged units across reactions.',
      'IUPAC Roman numerals indicate the oxidation state of transition metals and central atoms in oxoanions.',
    ],
    quiz: [
      {
        id: '1-1-6-q1',
        question: 'Which elements correspond to the Latin-derived symbols K, Pb, and Ag respectively?',
        options: [
          'Krypton, Phosphorus, Argon',
          'Potassium, Lead, Silver',
          'Calcium, Platinum, Gold',
          'Potassium, Polonium, Gold',
        ],
        correctIndex: 1,
        explanation: 'K comes from Kalium (Potassium), Pb from Plumbum (Lead), and Ag from Argentum (Silver).',
      },
      {
        id: '1-1-6-q2',
        question: 'What is the oxidation number (valency) of Iron in the compound Fe₂O₃?',
        options: ['+1', '+2', '+3', '+6'],
        correctIndex: 2,
        explanation: 'Three oxide ions total −6, so two Fe ions sum to +6, giving +3 each: Iron(III) oxide.',
      },
      {
        id: '1-1-6-q3',
        question: 'What is the systematic IUPAC name for the compound Na₂SO₄?',
        options: [
          'Sodium sulphide',
          'Sodium tetraoxosulphate(VI)',
          'Sodium trioxosulphate(IV)',
          'Disodium sulphur oxide',
        ],
        correctIndex: 1,
        explanation: 'In SO₄²⁻, sulphur has oxidation number +6 (+1×2 + S + 4×(−2) = 0 ⇒ S = +6), hence tetraoxosulphate(VI).',
      },
      {
        id: '1-1-6-q4',
        question: 'Which group correctly matches each polyatomic radical to its valency (charge magnitude)?',
        options: [
          'SO₄²⁻ = 1, NO₃⁻ = 2, PO₄³⁻ = 3',
          'NH₄⁺ = 1, CO₃²⁻ = 2, PO₄³⁻ = 3',
          'OH⁻ = 2, NO₃⁻ = 1, NH₄⁺ = 3',
          'HCO₃⁻ = 2, SO₄²⁻ = 1, CO₃²⁻ = 3',
        ],
        correctIndex: 1,
        explanation: 'Ammonium (+1), carbonate (−2), and phosphate (−3) carry valencies 1, 2, and 3 respectively.',
      },
      {
        id: '1-1-6-q5',
        question: 'Why must Cobalt be written as Co rather than CO?',
        options: [
          'CO is too long',
          'CO represents the compound carbon(II) oxide, whereas Co represents the element cobalt',
          'Lowercase letters show radioactivity',
          'Cobalt has two atoms per symbol',
        ],
        correctIndex: 1,
        explanation: 'Capitalising both letters indicates two separate elements (Carbon and Oxygen) chemically bonded.',
      },
      {
        id: '1-1-6-q6',
        question: 'What is the oxidation state of Chromium in Potassium heptaoxodichromate(VI), K₂Cr₂O₇?',
        options: ['+3', '+5', '+6', '+7'],
        correctIndex: 2,
        explanation: '2(+1) + 2Cr + 7(−2) = 0 ⇒ 2Cr = +12 ⇒ Cr = +6.',
      },
      {
        id: '1-1-6-q7',
        question: 'Which element below has the Latin symbol Ferrum?',
        options: ['Fluorine', 'Iron', 'Francium', 'Lead'],
        correctIndex: 1,
        explanation: 'Iron takes its symbol Fe from the Latin Ferrum.',
      },
      {
        id: '1-1-6-q8',
        question: 'What is the correct IUPAC name for Cu₂O?',
        options: [
          'Copper(II) oxide',
          'Copper(I) oxide',
          'Cobalt(II) oxide',
          'Copper(IV) oxide',
        ],
        correctIndex: 1,
        explanation: 'With O = −2, two Cu ions total +2, so each Cu has oxidation state +1: Copper(I) oxide.',
      },
    ],
  },
];
