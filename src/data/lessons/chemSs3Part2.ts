import { TopicLesson } from './types';

export const CHEM_SS3_PART_2: TopicLesson[] = [
  {
    topicId: '1-3-8',
    readMinutes: 10,
    definitions: [
      {
        term: 'Polymerisation',
        definition:
          'The chemical process in which thousands of small simple molecules (monomers) link together covalently to build one giant high-molar-mass molecule called a polymer (macromolecule).',
      },
      {
        term: 'Addition vs Condensation Polymerisation',
        definition:
          'Addition polymerisation joins identical unsaturated monomers (containing C=C) with NO loss of small molecules (e.g. ethene → polythene); Condensation polymerisation links monomers with two reactive functional groups while eliminating a small molecule like H₂O or HCl per bond formed (e.g. nylon-6,6, Terylene, proteins, starch).',
      },
      {
        term: 'Thermoplastic vs Thermosetting Polymer',
        definition:
          'Thermoplastics soften on warming and can be remoulded repeatedly because chains lack covalent cross-links (polythene, PVC, polystyrene); Thermosets harden irreversibly on heating due to rigid 3D covalent cross-links and char rather than remelt (Bakelite, melamine, vulcanised rubber).',
      },
      {
        term: 'Vulcanisation of Rubber',
        definition:
          'Heating raw natural rubber (polyisoprene) with ~2–5% Sulphur so disulphide (–S–S–) cross-links form between polymer chains—making rubber far harder, more elastic, heat-resistant, and wear-resistant for car tyres.',
      },
    ],
    bigIdea:
      'From cassava starch and silk proteins to nylon ropes, PVC pipes, and car tyres, giant polymers work like beaded necklaces: either clip identical unsaturated beads straight together (Addition) or snap reactive ends together while dropping a tiny H₂O bead each time (Condensation)!',
    sections: [
      {
        title: '1. Addition vs Condensation Polymerisation & Repeating Units',
        paragraphs: [
          'Notice how monomers snap together differently in the two polymer families (and remember Addition needs C=C double bonds, dropping zero atoms; Condensation needs two reactive ends like –OH/–COOH/–NH₂ and drops H₂O or HCl per bond!):',
        ],
        table: {
          headers: ['Polymer', 'Monomer(s)', 'Type & Link', 'Key Everyday Uses'],
          rows: [
            ['Poly(ethene) / Polythene', 'Ethene (CH₂=CH₂)', 'Addition · C–C chain', 'Plastic bags, squeeze bottles, film'],
            ['Poly(chloroethene) / PVC', 'Chloroethene (CH₂=CHCl)', 'Addition · C–C chain', 'Water pipes, electrical cable insulation'],
            ['Polystyrene / Perspex', 'Phenylethene / Methyl methacrylate', 'Addition · C–C chain', 'Foam insulation / Shatterproof clear Perspex'],
            ['Nylon-6,6 (Polyamide)', 'Hexane-1,6-diamine + Hexanedioic acid', 'Condensation (−H₂O) · Amide –CONH–', 'Fishing nets, ropes, bristles, carpets'],
            ['Terylene / PET (Polyester)', 'Ethane-1,2-diol + Benzene-1,4-dicarboxylic acid', 'Condensation (−H₂O) · Ester –COO–', 'Crease-resistant fabrics, PET drink bottles'],
            ['Starch & Cellulose', 'α-Glucose (starch) / β-Glucose (cellulose)', 'Natural Condensation (−H₂O) · Glycosidic', 'Yam/rice food energy / Plant cell walls'],
            ['Proteins (Silk, Wool, Enzymes)', 'Amino acids (H₂N–CHR–COOH)', 'Natural Condensation (−H₂O) · Peptide –CONH–', 'Muscle, hair, enzymes, structural tissues'],
            ['Natural Rubber', '2-methylbuta-1,3-diene (Isoprene)', 'Natural Addition polymer', 'Gloves, tyres (after vulcanisation with S)'],
          ],
        },
        equation: 'Addition: n CH₂=CHCl → –[CH₂–CHCl]–ₙ (PVC)   |   Condensation: –NH– + –COOH → –CONH– (Amide) + H₂O',
      },
      {
        title: '2. Thermoplastics vs Thermosets & Vulcanisation of Rubber',
        paragraphs: [
          'Polymer architecture decides whether plastics remelt for recycling or stay rock-hard near stove heat:',
        ],
        bullets: [
          {
            label: 'Thermoplastics (No Cross-Links)',
            detail: 'Polythene, PVC, polystyrene, and nylon hold separate polymer chains held only by weak intermolecular forces; gentle heat lets chains slide so plastics soften, melt, and remould cleanly.',
          },
          {
            label: 'Thermosetting Polymers (Rigid 3D Cross-Links)',
            detail: 'Bakelite (phenol-methanal) and melamine form dense covalent bridges between chains on curing—they NEVER soften again on reheating (used in saucepan handles and wall sockets!).',
          },
          {
            label: 'Vulcanisation of Natural Rubber',
            detail: 'Raw natural polyisoprene turns sticky when warm and brittle when cold. Heating with ~2–5% Sulphur adds –S–S– disulphide cross-links across C=C sites, turning rubber tough, elastic, and wear-proof for tyres!',
          },
        ],
      },
      {
        title: '3. Carbohydrates, Proteins, Hydrolysis & Food Tests',
        paragraphs: [
          'Master the classification, hydrolysis products, and lab tests for natural biomolecules:',
        ],
        bullets: [
          {
            label: 'Sugars & Polysaccharides (Carbohydrates)',
            detail: 'Monosaccharides (glucose, fructose) and Maltose/Lactose are REDUCING sugars (turn warm blue Benedict’s/Fehling’s into brick-red Cu₂O↓). Sucrose is a NON-REDUCING disaccharide until boiled with dil. HCl first (hydrolyses to glucose + fructose), then neutralised! Starch turns Iodine deep BLUE-BLACK and hydrolyses with amylase/dil. HCl to glucose.',
          },
          {
            label: 'Proteins (Polyamides of ~20 Amino Acids)',
            detail: 'Acid or protease hydrolysis breaks peptide bonds back to amino acids. Confirmatory Tests: Biuret (NaOH + dil. CuSO₄ → VIOLET/PURPLE); Millon’s (white → brick-red on warming); Xanthoproteic (conc. HNO₃ turns proteins YELLOW!).',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Four Quick Polymer & Food-Test Traps',
          body: '1) Nylon and Proteins share the SAME amide/peptide linkage (–CONH–); Terylene and Fats share the SAME ester linkage (–COO–)!  2) Sucrose FAILS Benedict’s test unless hydrolysed with dil. HCl and neutralised first!  3) Non-biodegradable addition plastics pollute landfills unless recycled.',
        },
      },
    ],
    examTraps: [
      'Addition polymerisation produces ONLY the polymer (no water/HCl lost); Condensation polymerisation always eliminates a small molecule like H₂O or HCl.',
      'Vulcanisation adds SULPHUR to raw rubber to create –S–S– cross-links between chains, preventing tackiness and improving strength/elasticity.',
      'Non-biodegradable plastics (polythene, PVC) resist bacterial enzymes and pollute waterways/landfills unless recycled.',
    ],
    recap: [
      'Addition polymers (Polythene, PVC, Polystyrene, Perspex) come from C=C unsaturated monomers with zero by-product.',
      'Condensation polymers (Nylon, Terylene, Starch, Proteins) release H₂O/HCl per bond formed.',
      'Thermoplastics soften & remelt (no cross-links); Thermosets (Bakelite, vulcanised rubber) stay rigid due to covalent cross-links.',
      'Tests: Starch → blue-black with I₂; Reducing sugar → brick-red with Benedict’s; Protein → purple Biuret / yellow conc. HNO₃.',
    ],
    quiz: [
      {
        id: '1-3-8-q1',
        question: 'Which pair lists ONLY synthetic polymers formed by CONDENSATION polymerisation?',
        options: [
          'Polythene and PVC',
          'Nylon-6,6 and Terylene',
          'Polystyrene and Polypropene',
          'Perspex and Natural Rubber',
        ],
        correctIndex: 1,
        explanation: 'Nylon (polyamide) and Terylene (polyester) form by eliminating water (or HCl) between difunctional monomers.',
      },
      {
        id: '1-3-8-q2',
        question: 'What chemical process heats raw natural rubber with ~2–5% Sulphur to create cross-links between chains and strengthen car tyres?',
        options: ['Saponification', 'Vulcanisation', 'Hydrogenation', 'Esterification'],
        correctIndex: 1,
        explanation: 'Vulcanisation forms disulphide (–S–S–) bridges across polyisoprene chains, making rubber tough, elastic, and non-sticky.',
      },
      {
        id: '1-3-8-q3',
        question: 'Why does a Bakelite kettle handle refuse to melt or reshape when heated strongly, unlike a polythene bucket?',
        options: [
          'Bakelite is an addition polymer',
          'Bakelite is a thermosetting polymer whose chains are locked together by rigid 3D covalent cross-links',
          'Polythene contains sulphur bridges',
          'Bakelite is made purely of iron',
        ],
        correctIndex: 1,
        explanation: 'Thermosets possess dense cross-linking preventing chains from sliding past one another when heated.',
      },
      {
        id: '1-3-8-q4',
        question: 'Which chemical linkage joins amino acid monomers inside proteins AND joins hexane-1,6-diamine to hexanedioic acid inside Nylon-6,6?',
        options: ['Ester linkage (–COO–)', 'Amide / Peptide linkage (–CONH–)', 'Ether linkage (–O–)', 'Ionic bond'],
        correctIndex: 1,
        explanation: 'Both natural proteins and synthetic nylon are polyamides sharing the –CONH– amide bond.',
      },
      {
        id: '1-3-8-q5',
        question: 'Which monomer undergoes addition polymerisation to produce Polyvinyl chloride (PVC) water pipes?',
        options: ['Ethene (CH₂=CH₂)', 'Chloroethene (CH₂=CHCl)', 'Propene (CH₃CH=CH₂)', 'Tetrafluoroethene'],
        correctIndex: 1,
        explanation: 'Polymerising chloroethene (vinyl chloride) builds –(CH₂–CHCl)–ₙ chains.',
      },
      {
        id: '1-3-8-q6',
        question: 'Which reagent distinguishes Sucrose from Glucose when warmed in a water bath?',
        options: [
          'Iodine solution',
          'Benedict’s / Fehling’s solution (glucose gives brick-red Cu₂O precipitate; sucrose stays blue unless first acid-hydrolysed)',
          'Silver nitrate',
          'Limewater',
        ],
        correctIndex: 1,
        explanation: 'Glucose is a reducing sugar; sucrose is a non-reducing disaccharide.',
      },
      {
        id: '1-3-8-q7',
        question: 'Adding NaOH(aq) followed by a few drops of dilute CuSO₄(aq) to an egg-white solution produces a violet/purple colour. This Biuret test confirms',
        options: ['starch', 'peptide bonds in proteins', 'lipids', 'monosaccharides'],
        correctIndex: 1,
        explanation: 'Cu²⁺ ions complex with peptide nitrogen atoms in alkaline medium to produce a purple Biuret colour.',
      },
      {
        id: '1-3-8-q8',
        question: 'Which natural polymer is built from β-glucose monomers and forms tough plant cell walls indigestible by human amylase?',
        options: ['Glycogen', 'Cellulose', 'Amylose starch', 'Natural rubber'],
        correctIndex: 1,
        explanation: 'Cellulose consists of unbranched β-1,4-linked glucose chains forming rigid plant fibres.',
      },
    ],
  },
  {
    topicId: '1-3-9',
    readMinutes: 10,
    definitions: [
      {
        term: 'Petroleum (Crude Oil)',
        definition:
          'A dark, viscous, foul-smelling liquid mixture consisting predominantly of aliphatic, alicyclic, and aromatic hydrocarbons formed over millions of years from buried marine microorganisms under high heat and pressure.',
      },
      {
        term: 'Fractional Distillation of Crude Oil',
        definition:
          'The physical refining process separating crude oil into usable fractions based on differences in their BOILING POINT ranges inside a tall bubble-cap fractionating tower (cool at top, ~350–400°C at bottom).',
      },
      {
        term: 'Cracking (Thermal vs Catalytic)',
        definition:
          'The chemical breakdown of large, less-useful heavy alkane molecules (from gas oil/lubricants) into smaller, high-demand petrol alkanes PLUS reactive unsaturated alkenes (like ethene and propene) using high temperature alone (Thermal) or Al₂O₃/SiO₂ zeolite catalyst at ~500°C (Catalytic).',
      },
      {
        term: 'Octane Number (Rating) & Knocking',
        definition:
          'A scale measuring a petrol blend’s resistance to premature explosive auto-ignition ("engine knocking") inside internal combustion cylinders, calibrated from n-heptane (rating 0, worst knocking) to 2,2,4-trimethylpentane / iso-octane (rating 100, smoothest burn).',
      },
    ],
    bigIdea:
      'Raw Nigerian Bonny Light crude oil cannot power a single car straight from the ground—refineries first sort it physically by boiling point (Fractional Distillation), then chop heavy surplus sludge into extra petrol and plastics raw material (Cracking)!',
    sections: [
      {
        title: '1. Crude Oil Fractional Distillation Tower (Top to Bottom)',
        paragraphs: [
          'Inside the tall fractionating column (~400°C hot base → ~40°C cool top), crude oil vapour rises through bubble-cap trays. Short volatile molecules climb highest before condensing; heavier long chains condense low down:',
        ],
        table: {
          headers: ['Fraction (Top → Bottom)', 'Carbon Range & B.P.', 'Major Industrial & Domestic Uses'],
          rows: [
            ['1. Refinery / Petroleum Gas', 'C₁–C₄ (< 40°C)', 'Domestic LPG cooking gas (propane/butane), chemical feedstock'],
            ['2. Petrol (Gasoline)', 'C₅–C₁₀ (40–175°C)', 'Motor spark-ignition fuel, grease solvent'],
            ['3. Naphtha', 'C₇–C₁₀ (70–180°C)', 'Vital petrochemical feedstock cracked into ethene/propene'],
            ['4. Kerosene (Paraffin)', 'C₁₁–C₁₄ (175–250°C)', 'Aviation jet turbine fuel, household cooking & lamps'],
            ['5. Diesel / Gas Oil', 'C₁₅–C₁₈ (250–350°C)', 'Heavy lorries, buses, trains, diesel generators'],
            ['6. Lubricating Oil & Waxes', 'C₂₀–C₃₀ (> 350°C)', 'Motor oil, Vaseline petroleum jelly, candles, polish'],
            ['7. Bitumen / Asphalt Residue', 'C₃₅+ (> 400°C)', 'Road surfacing (tarring), waterproof roofing felt'],
          ],
        },
      },
      {
        title: '2. Cracking & Catalytic Reforming (Physical vs Chemical)',
        paragraphs: [
          'Fractional distillation is purely PHYSICAL (boiling-point sorting) and yields too much heavy diesel/fuel oil and not enough petrol or plastic monomers! Refineries use two CHEMICAL upgrades:',
        ],
        bullets: [
          {
            label: 'Thermal vs Catalytic Cracking',
            detail: 'Thermal cracking uses high heat (~700°C, 30 atm); Catalytic cracking uses Al₂O₃/SiO₂ zeolite at ~500°C to split long alkanes into high-demand petrol alkanes + reactive ALKENES: C₁₂H₂₆ → C₈H₁₈ + 2C₂H₄!',
          },
          {
            label: 'Catalytic Reforming (Straight → Branched & Aromatic)',
            detail: 'Uses a Platinum (Pt) catalyst to rearrange straight low-octane alkanes into branched alkanes or aromatic rings (e.g. hexane → benzene + 4H₂; heptane → methylbenzene) to boost petrol quality!',
          },
        ],
        equation: 'Cracking: C₁₄H₃₀  ──[Al₂O₃/SiO₂, 500°C]──▶  C₈H₁₈ (Octane) + C₆H₁₂ (or 3 C₂H₄)',
      },
      {
        title: '3. Octane Rating, Unleaded Petrol & Nigerian Petrochemicals',
        paragraphs: [
          'Understand engine knocking, clean fuel additives, and local petrochemical value:',
        ],
        bullets: [
          {
            label: 'Octane Number Benchmarks (0 to 100)',
            detail: 'Straight-chain n-heptane knocks violently (Octane 0); heavily branched 2,2,4-trimethylpentane (iso-octane) burns smoothly (Octane 100). Toxic anti-knock Tetraethyllead(IV) [Pb(C₂H₅)₄] was banned because lead harms human brains and poisons exhaust catalytic converters!',
          },
          {
            label: 'Nigerian Crude, Natural Gas & Petrochemicals',
            detail: 'Nigeria’s low-sulphur Bonny Light crude, LNG plants, and Port Harcourt/Warri/Kaduna refineries supply petrol, LPG, ethylene plastics, methanol, and urea nitrogen fertilisers from associated natural gas (mainly CH₄).',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Fractional Distillation vs Cracking & Iso-Octane',
          body: '1) Fractional distillation is a PHYSICAL separation (no C–C bonds broken); Cracking and Reforming are CHEMICAL processes!  2) High-octane petrol favours BRANCHED alkanes (iso-octane = 100) and aromatic rings—NOT straight chains like heptane (= 0)!',
        },
      },
    ],
    examTraps: [
      'Going UP the petroleum fractionating tower: boiling point DECREASES, molecular size DECREASES, viscosity DECREASES, and flammability INCREASES!',
      'Cracking ALWAYS produces a mixture of shorter alkanes PLUS unsaturated alkenes (such as ethene/propene).',
      'Tetraethyllead [Pb(C₂H₅)₄] was historically used to boost petrol octane rating (reduce knocking), replaced by reforming to branched/aromatic hydrocarbons due to lead toxicity.',
    ],
    recap: [
      'Crude oil is a mixture separated physically by boiling-point differences in fractional distillation.',
      'Tower order top-to-bottom: Petroleum gas → Petrol → Naphtha → Kerosene → Diesel → Lubricating oil → Bitumen.',
      'Cracking (Al₂O₃/SiO₂ catalyst) breaks heavy oils into petrol alkanes + alkenes.',
      'Octane number benchmarks 2,2,4-trimethylpentane (100) vs n-heptane (0); branching & aromatisation reduce engine knocking.',
    ],
    quiz: [
      {
        id: '1-3-9-q1',
        question: 'On which physical property does the fractional distillation of crude petroleum primarily depend?',
        options: ['Solubilities in water', 'Differences in boiling point ranges of hydrocarbon fractions', 'Magnetic attraction', 'Sublimation points'],
        correctIndex: 1,
        explanation: 'Volatile low-boiling fractions vaporise higher up the cooling tower while heavier high-boiling oils condense lower down.',
      },
      {
        id: '1-3-9-q2',
        question: 'Arrange these four petroleum fractions in order of INCREASING boiling point (lowest first):',
        options: [
          'Bitumen < Diesel < Kerosene < Petrol',
          'Petrol < Kerosene < Diesel < Bitumen',
          'Kerosene < Petrol < Bitumen < Diesel',
          'Diesel < Bitumen < Petrol < Kerosene',
        ],
        correctIndex: 1,
        explanation: 'Carbon chain length and boiling point increase cleanly from petrol (C₅–C₁₀) → kerosene → diesel → bitumen.',
      },
      {
        id: '1-3-9-q3',
        question: 'What are the TWO chief economic products obtained by catalytic cracking of heavy gas-oil alkanes (e.g. C₁₄H₃₀)?',
        options: [
          'Bitumen and coal tar',
          'Shorter high-demand petrol alkanes and reactive alkenes (e.g. ethene)',
          'Carbon dioxide and water only',
          'Ammonia and soap',
        ],
        correctIndex: 1,
        explanation: 'Cracking boosts petrol yield while supplying alkenes needed to manufacture plastics and ethanol.',
      },
      {
        id: '1-3-9-q4',
        question: 'Which two pure hydrocarbons define the 0 and 100 reference points on the petrol Octane Rating scale?',
        options: [
          'Methane (0) and Benzene (100)',
          'Heptane (0) and 2,2,4-trimethylpentane / iso-octane (100)',
          'Propane (0) and Ethene (100)',
          'Octane (0) and Bitumen (100)',
        ],
        correctIndex: 1,
        explanation: 'Straight-chain n-heptane knocks severely (0) while highly branched 2,2,4-trimethylpentane burns smoothly (100).',
      },
      {
        id: '1-3-9-q5',
        question: 'Why was the anti-knock additive Tetraethyllead(IV), Pb(C₂H₅)₄, banned in modern motor petrol?',
        options: [
          'It lowers petrol volatility to zero',
          'Lead emissions cause toxic neurological damage and poison vehicle catalytic converters',
          'It turns petrol solid in tropics',
          'It raises sulphur content',
        ],
        correctIndex: 1,
        explanation: 'Lead pollution harms brain development and coats expensive platinum/palladium catalytic converters.',
      },
      {
        id: '1-3-9-q6',
        question: 'Which petrochemical process converts straight-chain low-octane alkanes into high-octane branched alkanes and aromatic rings over a Platinum catalyst?',
        options: ['Saponification', 'Catalytic reforming', 'Vulcanisation', 'Frasch mining'],
        correctIndex: 1,
        explanation: 'Catalytic reforming restructures carbon skeletons into branched and cyclic aromatic hydrocarbons without breaking total carbon count drastically.',
      },
      {
        id: '1-3-9-q7',
        question: 'Which crude-oil fraction is primarily used as aviation jet fuel and household cooking/lighting paraffin?',
        options: ['Naphtha', 'Kerosene', 'Bitumen', 'Refinery gas'],
        correctIndex: 1,
        explanation: 'Kerosene (C₁₁–C₁₄) powers jet turbines and paraffin stoves/lamps.',
      },
      {
        id: '1-3-9-q8',
        question: 'How does fractional distillation differ fundamentally from catalytic cracking?',
        options: [
          'Distillation is a physical separation by boiling point; cracking is a chemical reaction breaking C–C bonds',
          'Both break C–C covalent bonds equally',
          'Cracking only freezes crude oil',
          'Distillation requires Al₂O₃ catalyst',
        ],
        correctIndex: 0,
        explanation: 'Distillation sorts existing hydrocarbons unchanged, whereas cracking chemically breaks large molecules into smaller ones.',
      },
    ],
  },
  {
    topicId: '1-3-10',
    readMinutes: 10,
    definitions: [
      {
        term: 'Metallic Character & Electropositivity',
        definition:
          'The tendency of metallic atoms to lose valence electrons readily to form positive cations (M → Mⁿ⁺ + ne⁻), accompanied by high electrical/thermal conductivity, malleability, ductility, metallic lustre, and formation of basic (or amphoteric) oxides.',
      },
      {
        term: 'Activity (Reactivity) Series of Metals',
        definition:
          'The vertical ranking of metals in descending order of their tendency to lose electrons and form positive ions in chemical reactions: K > Na > Ca > Mg > Al > Zn > Fe > Sn > Pb > (H) > Cu > Hg > Ag > Au.',
      },
      {
        term: 'Displacement Reaction (Metals)',
        definition:
          'A redox reaction in which a more reactive metal higher in the activity series reduces and displaces the cation of a less reactive metal lower in the series from its aqueous salt or heated oxide (e.g. Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)).',
      },
      {
        term: 'Corrosion (Rusting)',
        definition:
          'The gradual electrochemical oxidation and deterioration of a metal surface exposed to air and moisture (specifically hydrated iron(III) oxide, Fe₂O₃·xH₂O, on iron and steel).',
      },
    ],
    bigIdea:
      'Metals rule the left and middle of the Periodic Table—every single reaction from Sodium exploding in water to Zinc coating blue Copper(II) sulphate brown follows ONE master scoreboard: the Reactivity Series!',
    sections: [
      {
        title: '1. Metallic Bonding Exceptions, Displacement & Activity Series',
        paragraphs: [
          'Delocalised electron seas give metals conductivity, lustre, malleability, and ductility—with famous WAEC physical exceptions: Li, Na, K float on water (density < 1 g cm⁻³); Mercury (Hg) is a liquid at 25°C; Na & K are soft enough to cut with a knife! Any metal HIGHER in the Reactivity Series displaces a LOWER metal ion from its salt or oxide (e.g. Fe + CuSO₄ → FeSO₄(green) + Cu↓).',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Reactivity Series Scoreboard',
          body: 'K > Na > Ca > Mg > Al > Zn > Fe > Sn > Pb > (H) > Cu > Hg > Ag > Au. ("Please Stop Calling Me A Zebra In Class — Heavy Copper Saves Gold!" — remember Tin/Lead sit between Iron and Hydrogen!).',
        },
      },
      {
        title: '2. Action of Water/Steam & Heat Stability of Metal Compounds',
        paragraphs: [
          'Higher electropositivity stabilises compounds against heat—memorise every row of this master comparison table:',
        ],
        table: {
          headers: ['Metals', 'With Water / Steam / Acid', 'Heat on Carbonate & Hydroxide', 'Heat on Nitrate'],
          rows: [
            ['K, Na', 'Violent COLD water → MOH + H₂↑ (K lilac flame)', 'STABLE! Neither K₂CO₃/Na₂CO₃ nor KOH/NaOH decomposes', 'Nitrite + O₂: 2NaNO₃ → 2NaNO₂ + O₂↑'],
            ['Ca', 'Sinks, brisk COLD water → Ca(OH)₂ + H₂↑', 'Decomposes strongly → CaO + CO₂ / H₂O', 'Metal Oxide + NO₂ + O₂'],
            ['Mg, Al, Zn, Fe', 'STEAM → Oxide + H₂↑; reacts with dil. HCl', 'Decomposes cleanly → Metal Oxide + CO₂ / H₂O', 'Metal Oxide + brown NO₂ + O₂'],
            ['Pb, Cu', 'NO reaction with water/steam (Cu ignores dil. HCl)', 'CuCO₃(green) → CuO(black) + CO₂', 'Metal Oxide + brown NO₂ + O₂'],
            ['Hg, Ag, Au', 'No reaction with water, steam, or dil. HCl', 'Unstable — decomposes to PURE METAL + O₂!', 'Pure Metal + NO₂ + O₂: 2AgNO₃ → 2Ag + 2NO₂ + O₂'],
          ],
        },
      },
      {
        title: '3. Aluminium’s Oxide Shield, Thermite Welding & Essential Alloys',
        paragraphs: [
          'Pure metals are often too soft or rust easily—so engineers mix them with other elements into ALLOYS whose mismatched atom sizes block layer sliding (harder!) and fight corrosion:',
        ],
        bullets: [
          {
            label: 'Why Aluminium Resists Corrosion + Thermite Welding',
            detail: 'Al instantly seals itself in a tough, non-porous microscopic Al₂O₃ coat (thickened industrially by anodising!). When ignited, Al reduces iron oxide violently to weld steel rails: 2Al + Fe₂O₃ → Al₂O₃ + 2Fe(l).',
          },
        ],
        table: {
          headers: ['Alloy', 'Exact Composition', 'Special Property & Major Uses'],
          rows: [
            ['Brass', 'Copper (~70%) + Zinc (~30%)', 'Hard, golden, corrosion-resistant · Musical instruments, door locks, taps'],
            ['Bronze', 'Copper (~90%) + Tin (~10%)', 'Tough, sonorous, sea-water resistant · Bells, statues, coins, ship propellers'],
            ['Duralumin', 'Aluminium (~95%) + Cu + Mg + Mn', 'Strong yet feather-light · Aircraft bodies & aerospace frames'],
            ['Solder', 'Lead (~50%) + Tin (~50%)', 'Low melting point (~183°C) · Joining electrical wires & circuit boards'],
            ['Stainless Steel', 'Iron + Chromium (~18%) + Nickel (~8%) + C', 'Zero rusting (Cr₂O₃ shield) · Surgical tools, cutlery, kitchen sinks'],
          ],
        },
      },
    ],
    examTraps: [
      'Sodium and Potassium float on water (density < 1 g cm⁻³), whereas Calcium sinks in water while evolving hydrogen bubbles.',
      'Aluminium resists rain and air corrosion despite being more reactive than Iron because it forms a non-porous, adherent protective oxide film (Al₂O₃)—unlike porous flaky iron rust!',
      'Potassium and Sodium hydroxides & carbonates do NOT decompose on ordinary Bunsen heating; Copper, Zinc, and Calcium carbonates decompose cleanly to Oxide + CO₂.',
    ],
    recap: [
      'Reactivity Series: K > Na > Ca > Mg > Al > Zn > Fe > Sn > Pb > (H) > Cu > Hg > Ag > Au.',
      'Higher metals displace lower metals from aqueous salts or hot oxides (e.g. Zn + Cu²⁺ → Zn²⁺ + Cu; Thermite Al + Fe₂O₃).',
      'Thermal stability of carbonates, hydroxides, and nitrates increases going UP the reactivity series.',
      'Metals above H liberate H₂ from dilute HCl/H₂SO₄; Cu, Ag, Au do not.',
    ],
    quiz: [
      {
        id: '1-3-10-q1',
        question: 'Which metal listed below floats on cold water, melts into a silvery ball, and darts about fizzing hydrogen while burning with a lilac flame?',
        options: ['Calcium', 'Potassium', 'Magnesium', 'Aluminium'],
        correctIndex: 1,
        explanation: 'Potassium is less dense than water and so exothermic in cold water that evolved H₂ ignites with potassium’s lilac flame colour.',
      },
      {
        id: '1-3-10-q2',
        question: 'If strips of Zinc, Copper, and Iron are dipped separately into aqueous Lead(II) trioxonitrate(V), Pb(NO₃)₂, which metals will displace shiny grey Lead?',
        options: [
          'Copper only',
          'Zinc and Iron only (both sit above Lead in the reactivity series)',
          'All three metals',
          'None of them',
        ],
        correctIndex: 1,
        explanation: 'Only metals higher than Pb in the activity series (Zn, Fe) can reduce Pb²⁺ ions; Copper sits below Lead.',
      },
      {
        id: '1-3-10-q3',
        question: 'Why do aluminium cooking pots and window frames resist atmospheric corrosion far better than bare iron despite Aluminium sitting higher in the reactivity series?',
        options: [
          'Aluminium cannot react with oxygen at all',
          'Aluminium rapidly forms a thin, tough, non-porous protective skin of Al₂O₃ sealing off underlying metal',
          'Aluminium is denser than gold',
          'Iron reacts with nitrogen gas',
        ],
        correctIndex: 1,
        explanation: 'Unlike flaky, porous iron rust, Al₂O₃ adheres tightly and blocks further air and water access.',
      },
      {
        id: '1-3-10-q4',
        question: 'What is observed when clean iron filings are shaken inside blue aqueous Copper(II) tetraoxosulphate(VI) solution?',
        options: [
          'No reaction occurs',
          'Blue solution turns pale green (Fe²⁺) and reddish-brown copper deposits on the iron',
          'White precipitate forms and ammonia evolves',
          'Solution turns bright purple',
        ],
        correctIndex: 1,
        explanation: 'Fe + CuSO₄ → FeSO₄(pale green) + Cu(reddish-brown solid).',
      },
      {
        id: '1-3-10-q5',
        question: 'Which pair of metal carbonates does NOT decompose when heated over an ordinary Bunsen flame?',
        options: [
          'CaCO₃ and ZnCO₃',
          'Na₂CO₃ and K₂CO₃',
          'CuCO₃ and PbCO₃',
          'MgCO₃ and FeCO₃',
        ],
        correctIndex: 1,
        explanation: 'Very electropositive Group 1 metals stabilise their carbonate ions tightly against thermal decomposition.',
      },
      {
        id: '1-3-10-q6',
        question: 'Which metal exists as a liquid at standard room temperature (25°C) and is used in clinical thermometers?',
        options: ['Gallium', 'Mercury', 'Sodium', 'Lead'],
        correctIndex: 1,
        explanation: 'Mercury melts at −39°C, making it the only common metal liquid at room temperature.',
      },
      {
        id: '1-3-10-q7',
        question: 'In the aluminothermic (Thermite) reaction used to weld heavy steel railway tracks together, which substance acts as the reducing agent?',
        options: ['Iron(III) oxide (Fe₂O₃)', 'Aluminium powder (Al)', 'Limestone (CaCO₃)', 'Copper metal'],
        correctIndex: 1,
        explanation: 'More reactive Aluminium reduces Fe₂O₃ vigorously: 2Al + Fe₂O₃ → Al₂O₃ + 2Fe + intense heat.',
      },
      {
        id: '1-3-10-q8',
        question: 'Heating solid Silver trioxonitrate(V) (AgNO₃) decomposes it into',
        options: [
          'Ag₂O + NO₂ + O₂',
          'pure metallic Silver (Ag) + brown NO₂ + O₂',
          'AgNO₂ + O₂ only',
          'no decomposition occurs',
        ],
        correctIndex: 1,
        explanation: 'Silver lies at the bottom of the reactivity series, so even silver oxide decomposes thermally straight to pure metal Ag + O₂.',
      },
    ],
  },
  {
    topicId: '1-3-11',
    readMinutes: 11,
    definitions: [
      {
        term: 'Metallurgy (Ore vs Mineral)',
        definition:
          'A mineral is any naturally occurring inorganic compound in Earth’s crust; an ore is a mineral deposit from which a metal can be extracted profitably (e.g. Haematite Fe₂O₃, Bauxite Al₂O₃·2H₂O, Cassiterite SnO₂).',
      },
      {
        term: 'Roasting vs Calcination',
        definition:
          'Roasting heats sulphide ores strongly in EXCESS AIR to convert them into metal oxides + SO₂ (2ZnS + 3O₂ → 2ZnO + 2SO₂); Calcination heats carbonate or hydrated ores strongly in LIMITED/NO AIR to drive off CO₂ or H₂O (CaCO₃ → CaO + CO₂).',
      },
      {
        term: 'Slag & Flux',
        definition:
          'A flux (such as limestone CaCO₃/CaO in the blast furnace) is added to react with rocky siliceous ore impurities (gangue, SiO₂) forming a low-melting molten waste called SLAG (CaSiO₃) that floats cleanly above molten metal.',
      },
    ],
    bigIdea:
      'Gold lies uncombined as nuggets in rocks—yet reactive metals lock tightly into oxides and chlorides! How do we free them? Follow the Reactivity Series Rule: Electrolysis for the top kings (K, Na, Ca, Mg, Al), and Carbon/CO smelting in hot furnaces for the middle crowd (Zn, Fe, Sn, Pb)!',
    sections: [
      {
        title: '1. Electrolytic Extraction of Reactive Top Metals (Na & Al)',
        paragraphs: [
          'Because K, Na, Ca, Mg, and Al form ultra-stable oxides/chlorides that Carbon cannot reduce, they MUST be won by electrolysing molten compounds (after ore purification):',
        ],
        table: {
          headers: ['Metal & Chief Ore', 'Cell & Flux / Additive', 'Electrode Half-Reactions & Key Note'],
          rows: [
            ['Sodium (Rock salt, NaCl)', 'Downs Cell · Add CaCl₂ (drops m.p. 801°C → 600°C)', 'Steel cathode: Na⁺ + e⁻ → Na(l); Graphite anode: 2Cl⁻ → Cl₂↑ (wire mesh keeps Na & Cl₂ apart!)'],
            ['Aluminium (Bauxite, Al₂O₃·2H₂O)', 'Bayer purification (hot NaOH) → Hall–Héroult Cell in Cryolite (Na₃AlF₆, drops m.p. 2045°C → 950°C)', 'Cathode: Al³⁺ + 3e⁻ → Al(l); Anode: 2O²⁻ → O₂ + 4e⁻ (O₂ burns hot carbon anodes into CO₂ → must replace rods regularly!)'],
          ],
        },
      },
      {
        title: '2. Inside the Blast Furnace (Iron) & Tin Smelting (Cassiterite)',
        paragraphs: [
          'Middle-reactivity oxide ores (Fe₂O₃ haematite, Fe₃O₄ magnetite, SnO₂ cassiterite) are reduced chemically with Coke (C) and CO at roaring temperatures:',
        ],
        bullets: [
          {
            label: 'Blast Furnace Charge & Three Temperature Zones',
            detail: 'Feed Iron ore (Fe₂O₃) + Coke + Limestone (CaCO₃) at top while blasting hot air from bottom: (1) Base (~1,900°C): C + O₂ → CO₂; (2) Middle: CO₂ + C → 2CO (the MAIN reducing agent!); (3) Upper (~700–900°C): Fe₂O₃ + 3CO → 2Fe(l) + 3CO₂↑.',
          },
          {
            label: 'Limestone Flux & Molten Slag (CaSiO₃)',
            detail: 'CaCO₃ → CaO + CO₂; basic CaO captures acidic sandy gangue (SiO₂) as floating molten slag (CaO + SiO₂ → CaSiO₃) above dense Pig Iron (~4% C, converted to Steel by blowing O₂).',
          },
          {
            label: 'Jos Plateau Tin Extraction (Cassiterite, SnO₂)',
            detail: 'Roasted concentrated SnO₂ ore is smelted directly with coke in a reverberatory furnace: SnO₂(s) + 2C(s) → Sn(l) + 2CO(g)↑.',
          },
        ],
        equation: 'Blast Furnace: Fe₂O₃ + 3CO → 2Fe + 3CO₂   |   CaO + SiO₂ → CaSiO₃ (slag)   |   Hall: Al³⁺ + 3e⁻ → Al',
      },
      {
        title: '3. Extracting Zinc, Lead & Copper from Sulphide Ores',
        paragraphs: [
          'Sulphide ores (Zinc blende ZnS, Galena PbS, Copper pyrites CuFeS₂) are first crushed and concentrated by Froth Flotation (using pine oil + air bubbles), then roasted in air before smelting:',
        ],
        bullets: [
          {
            label: 'Zinc (ZnS) & Lead (PbS)',
            detail: 'Roasting converts sulphide → oxide: 2ZnS + 3O₂ → 2ZnO + 2SO₂↑ (captured to make H₂SO₄!). Then smelt with coke: ZnO + C → Zn(vapour, condensed fast) + CO; similarly PbO + C → Pb + CO.',
          },
          {
            label: 'Copper (CuFeS₂) & Electrolytic Refining',
            detail: 'Partial roasting + self-reduction produces 98% "blister copper" (Cu₂S + O₂ → 2Cu + SO₂), which is purified to 99.99% Cu by making impure Cu the ANODE and pure thin Cu the CATHODE in CuSO₄(aq) (Ag/Au drop out as anode mud!).',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Cryolite, Calcium Chloride & Limestone Traps!',
          body: '1) Downs Cell adds CaCl₂ to lower NaCl’s melting point (801°C → 600°C).  2) Hall–Héroult adds CRYOLITE (Na₃AlF₆) to dissolve Al₂O₃ at ~950°C.  3) Blast Furnace adds LIMESTONE (CaCO₃) to remove SiO₂ impurities as molten SLAG (CaSiO₃)!',
        },
      },
    ],
    examTraps: [
      'Metals high up (K, Na, Ca, Mg, Al) CANNOT be extracted by heating their oxides with carbon/coke—they MUST be extracted by electrolysis of molten salts/oxides!',
      'In the Iron Blast Furnace, the MAIN reducing agent reacting with Fe₂O₃ is Carbon(II) oxide (CO), NOT solid carbon directly; Limestone removes SiO₂ as CaSiO₃ slag.',
      'In Aluminium extraction, the graphite ANODES burn away gradually into CO₂ gas because hot nascent oxygen reacts with the carbon rods.',
    ],
    recap: [
      'Top metals (K–Al): Electrolysis of fused compounds (Downs cell for Na; Hall–Héroult for Al).',
      'Middle metals (Zn, Fe, Sn, Pb): Thermal reduction of oxides with Coke (C) / CO.',
      'Blast Furnace: Haematite + Coke + Limestone → Pig iron + CaSiO₃ slag.',
      'Aluminium extraction purifies Bauxite (Bayer NaOH process), dissolves Al₂O₃ in Cryolite, and replaces burning carbon anodes.',
    ],
    quiz: [
      {
        id: '1-3-11-q1',
        question: 'Why must reactive metals such as Sodium and Aluminium be extracted by electrolysis of molten compounds rather than heating their oxides with coke (carbon)?',
        options: [
          'Coke is too expensive',
          'Their ions hold onto electrons too weakly and form oxides/salts too stable for carbon to reduce',
          'Carbon turns aluminium into iron',
          'Electrolysis requires zero energy',
        ],
        correctIndex: 1,
        explanation: 'Metals above Zinc in the reactivity series form extremely stable compounds that carbon cannot reduce cleanly.',
      },
      {
        id: '1-3-11-q2',
        question: 'What is the main purpose of adding Limestone (CaCO₃) alongside haematite and coke into the Iron Blast Furnace?',
        options: [
          'To cool molten iron',
          'To decompose to CaO which reacts with sandy SiO₂ impurities forming molten calcium trioxosilicate(IV) slag (CaSiO₃)',
          'To supply nitrogen gas',
          'To reduce Fe₂O₃ directly to steel',
        ],
        correctIndex: 1,
        explanation: 'Basic CaO fluxes acidic silica gangue (SiO₂) into floating molten slag so pure liquid iron separates below.',
      },
      {
        id: '1-3-11-q3',
        question: 'In the Hall–Héroult extraction of Aluminium from purified Bauxite (Al₂O₃), why is molten Cryolite (Na₃AlF₆) added?',
        options: [
          'To oxidise aluminium',
          'To dissolve Al₂O₃ and sharply lower the electrolyte’s operating temperature from 2,045°C to ~950°C',
          'To prevent CO₂ formation at the anode',
          'To precipitate iron impurities',
        ],
        correctIndex: 1,
        explanation: 'Cryolite acts as a low-melting solvent for alumina, saving immense electrical and thermal energy.',
      },
      {
        id: '1-3-11-q4',
        question: 'Which chemical species acts as the primary reducing agent reducing Haematite (Fe₂O₃) to molten Iron inside the Blast Furnace?',
        options: ['Limestone', 'Carbon(II) oxide (CO)', 'Silicon(IV) oxide', 'Nitrogen'],
        correctIndex: 1,
        explanation: 'Hot CO₂ rising through burning coke reduces to CO (CO₂ + C → 2CO), which then reduces Fe₂O₃ + 3CO → 2Fe + 3CO₂.',
      },
      {
        id: '1-3-11-q5',
        question: 'Why must the carbon anodes in an Aluminium extraction cell be replaced at regular intervals?',
        options: [
          'Aluminium coats them permanently',
          'Oxygen liberated at the high-temperature anodes reacts with the carbon graphite, burning them away as CO₂',
          'Cryolite dissolves graphite cold',
          'Hydrogen gas shatters them',
        ],
        correctIndex: 1,
        explanation: 'Hot O₂ formed at ~950°C oxidises the graphite anodes continuously (C + O₂ → CO₂).',
      },
      {
        id: '1-3-11-q6',
        question: 'Which mineral is the major ore mined on the Jos Plateau for extracting metallic Tin by coke smelting?',
        options: ['Bauxite (Al₂O₃·2H₂O)', 'Cassiterite (SnO₂)', 'Galena (PbS)', 'Cinnabar (HgS)'],
        correctIndex: 1,
        explanation: 'Cassiterite (tin(IV) oxide, SnO₂) is smelted with carbon in reverberatory furnaces: SnO₂ + 2C → Sn + 2CO.',
      },
      {
        id: '1-3-11-q7',
        question: 'In the Downs Cell for extracting metallic Sodium, why is Calcium chloride (CaCl₂) mixed with solid Sodium chloride (NaCl)?',
        options: [
          'To manufacture calcium metal as main product',
          'To lower the melting point of NaCl from ~801°C to ~600°C',
          'To convert NaCl into NaOH',
          'To prevent chlorine escaping',
        ],
        correctIndex: 1,
        explanation: 'Lowering the mixture melting point saves energy and prevents sodium vapourising or reacting.',
      },
      {
        id: '1-3-11-q8',
        question: 'Heating a metal sulphide ore strongly in EXCESS air to convert it into a metal oxide and SO₂ gas is termed',
        options: ['calcination', 'roasting', 'froth flotation', 'electro-refining'],
        correctIndex: 1,
        explanation: 'Roasting oxidises sulphide ores in excess air (2ZnS + 3O₂ → 2ZnO + 2SO₂), whereas calcination heats carbonates/hydrates in limited air.',
      },
    ],
  },
  {
    topicId: '1-3-12',
    readMinutes: 13,
    diagramId: 'qualitative-detective',
    definitions: [
      {
        term: 'Qualitative Analysis',
        definition:
          'The branch of analytical chemistry concerned with identifying the chemical identity of cations, anions, gases, or functional groups present in an unknown sample using characteristic colour changes, precipitates, odours, and flame tests.',
      },
      {
        term: 'Confirmatory Test',
        definition:
          'A specific chemical reaction yielding an unmistakable positive result that uniquely distinguishes one suspected ion from other candidates showing similar preliminary precipitates (e.g. K₂CrO₄ or KI turning Pb²⁺ bright yellow vs Al³⁺).',
      },
      {
        term: 'Complexation Dissolution in Excess Alkali',
        definition:
          'The re-dissolving of certain insoluble metal hydroxides (such as Zn(OH)₂, Al(OH)₃, Pb(OH)₂ in excess NaOH; or Cu(OH)₂ and Zn(OH)₂ in excess NH₃(aq)) to form soluble complex ions such as [Zn(OH)₄]²⁻ or deep-blue [Cu(NH₃)₄]²⁺.',
      },
    ],
    bigIdea:
      'Qualitative Analysis is Chemistry detective work—test any cation live on the Bench Simulator above! With just NaOH(aq), NH₃(aq), a handful of anion drops, and gas splints/papers, every unknown WAEC salt exposes its exact identity.',
    sections: [
      {
        title: '1. Master Cation Table (NaOH vs NH₃, Complexation & Flame Tests)',
        paragraphs: [
          'Amphoteric hydroxides (ZAP: Zn(OH)₂, Al(OH)₃, Pb(OH)₂) redissolve in excess NaOH as zincate/aluminate/plumbate ions, while ONLY Zn²⁺ and Cu²⁺ form soluble ammine complexes ([Zn(NH₃)₄]²⁺ colourless, [Cu(NH₃)₄]²⁺ deep royal-blue) in excess NH₃! Flame tests: Na⁺ golden-yellow, K⁺ lilac, Ca²⁺ brick-red, Cu²⁺ blue-green, Ba²⁺ apple-green.',
        ],
        table: {
          headers: ['Cation', 'With NaOH(aq) (Drops → Excess)', 'With NH₃(aq) (Drops → Excess)', 'Unique Confirmatory Clue'],
          rows: [
            ['Ca²⁺', 'White ppt · INSOLUBLE in excess', 'NO ppt (or faint turbidity)', 'Brick-red flame test!'],
            ['Zn²⁺', 'White gelatinous ppt · SOLUBLE (colourless)', 'White ppt · SOLUBLE ([Zn(NH₃)₄]²⁺)', 'ONLY cation soluble in BOTH excess NaOH & excess NH₃!'],
            ['Al³⁺', 'White ppt · SOLUBLE in excess', 'White ppt · INSOLUBLE in excess', 'No ppt with KI or dil. HCl (unlike Pb²⁺!)'],
            ['Pb²⁺', 'White ppt · SOLUBLE in excess', 'White ppt · INSOLUBLE in excess', '+ KI(aq) → Bright GOLDEN-YELLOW PbI₂↓; + dil. HCl → PbCl₂ soluble HOT!'],
            ['Cu²⁺', 'Pale BLUE ppt · INSOLUBLE in excess', 'Pale blue ppt → DEEP ROYAL-BLUE [Cu(NH₃)₄]²⁺!', 'Blue-green flame test; reddish-brown Cu with Fe/Zn'],
            ['Fe²⁺', 'Dirty GREEN ppt · INSOLUBLE (browns on top)', 'Dirty GREEN ppt · INSOLUBLE', 'K₃[Fe(CN)₆] → dark blue ppt'],
            ['Fe³⁺', 'Reddish-BROWN ppt · INSOLUBLE', 'Reddish-BROWN ppt · INSOLUBLE', '+ KSCN → blood-red solution!'],
            ['NH₄⁺', 'NO ppt · Warm → NH₃↑ (red litmus BLUE)', 'No reaction', 'Dense white NH₄Cl fumes with conc. HCl rod'],
          ],
        },
      },
      {
        title: '2. Master Anion Identification & Dry Heating Clues',
        paragraphs: [
          'Always note initial dry-tube heating clues before dissolving: hydrated CuSO₄·5H₂O turns blue → white losing steam; CuCO₃ turns green → black; ZnO turns yellow hot → white cold; PbO turns reddish-brown hot → yellow cold; NH₄Cl sublimes white; Pb(NO₃)₂ crackles evolving brown NO₂ + O₂!',
        ],
        table: {
          headers: ['Anion', 'Reagent & Observation', 'Confirmatory Proof'],
          rows: [
            ['CO₃²⁻ / HCO₃⁻', '+ Dil. HCl → brisk CO₂↑ fizzing', 'Turns limewater MILKY (CO₃²⁻ ppts cold CaCl₂; HCO₃⁻ only on warming!)'],
            ['SO₄²⁻', '+ Dil. HCl + BaCl₂(aq) → thick WHITE ppt', 'White BaSO₄ remains INSOLUBLE in excess acid!'],
            ['SO₃²⁻', '+ BaCl₂(aq) → White ppt SOLUBLE in dil. HCl', '+ Dil. HCl + warm → SO₂↑ turning K₂Cr₂O₇ orange → GREEN!'],
            ['Cl⁻ / Br⁻ / I⁻', '+ Dil. HNO₃ + AgNO₃(aq) → White / Cream / Yellow', 'AgCl dissolves in dil. NH₃; AgBr in conc. NH₃; AgI insoluble!'],
            ['NO₃⁻', 'Fresh FeSO₄(aq) + tilted conc. H₂SO₄ down wall', 'BROWN RING at liquid junction! (Or warm NaOH + Al foil → NH₃↑)'],
          ],
        },
      },
      {
        title: '3. Complete WAEC Gas Identification Table (All 9 Common Gases)',
        paragraphs: [
          'Every time a practical step evolves a gas, check colour, odour, damp litmus, and confirmatory reagent immediately:',
        ],
        table: {
          headers: ['Gas & Appearance', 'Damp Litmus', 'Confirmatory Lab Test'],
          rows: [
            ['H₂ (Colourless, odourless)', 'Neutral', 'Burns with squeaky "POP" sound using a lighted splint'],
            ['O₂ (Colourless, odourless)', 'Neutral', 'Relights a glowing splint (+ forms brown NO₂ with NO gas)'],
            ['CO₂ (Colourless, odourless)', 'Weak red (acidic)', 'Turns limewater MILKY (clears again in excess CO₂)'],
            ['Cl₂ (Greenish-yellow, choking)', 'Blue → Red → BLEACHED white', 'Turns moist starch-iodide paper deep BLUE-BLACK'],
            ['HCl (Steamy colourless, sharp)', 'Blue → Red', 'Dense white NH₄Cl smoke with ammonia glass rod'],
            ['SO₂ (Colourless, burnt-match smell)', 'Blue → Red (acidic)', 'Turns orange acidified K₂Cr₂O₇ paper GREEN (no S deposit)'],
            ['H₂S (Colourless, rotten-egg smell)', 'Blue → Red (weak acid)', 'Turns Lead(II) ethanoate paper shiny BLACK (PbS↓)'],
            ['NH₃ (Colourless, pungent)', 'Red → BLUE (ONLY alkaline gas!)', 'Dense white NH₄Cl smoke with conc. HCl rod'],
            ['NO₂ (Reddish-brown, sharp)', 'Blue → Red (acidic)', 'Already visibly brown; dissolves in water forming acidic solution'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'How to Tell Al³⁺ Apart from Pb²⁺ (Both Look Identical in NaOH & NH₃!)',
          body: 'BOTH Al³⁺ and Pb²⁺ give a white ppt soluble in excess NaOH AND insoluble in excess NH₃! Always add aqueous Potassium Iodide (KI) or dilute HCl: ONLY Pb²⁺ gives bright GOLDEN-YELLOW PbI₂↓ (or white PbCl₂ dissolving when heated!), whereas Al³⁺ stays completely clear!',
        },
      },
    ],
    examTraps: [
      'When testing for SO₄²⁻ with BaCl₂, ALWAYS add dilute HCl (or HNO₃) to distinguish insoluble BaSO₄ from BaSO₃/BaCO₃ (which dissolve in dilute acid)!',
      'Zn²⁺ is the ONLY common cation whose white hydroxide precipitate dissolves in BOTH excess NaOH AND excess NH₃.',
      'Heating Cu²⁺(aq) with excess NH₃(aq) produces the unmistakable DEEP ROYAL-BLUE tetraamminecopper(II) complex, [Cu(NH₃)₄]²⁺.',
    ],
    recap: [
      'In excess NaOH: Zn²⁺, Al³⁺, Pb²⁺ dissolve (ZAP amphoteric!); Ca²⁺ stays white; Cu²⁺ stays blue; Fe²⁺ dirty green; Fe³⁺ reddish-brown; NH₄⁺ evolves NH₃ on warming.',
      'In excess NH₃: ONLY Zn²⁺ (colourless) and Cu²⁺ (deep blue) dissolve cleanly.',
      'Distinguish Pb²⁺ from Al³⁺ using KI(aq) (Pb²⁺ → bright yellow PbI₂↓) or dil. HCl (Pb²⁺ → white PbCl₂↓).',
      'Anions: CO₃²⁻ → CO₂ fizz; SO₄²⁻ → BaCl₂ + HCl insoluble white ppt; Cl⁻/Br⁻/I⁻ → AgNO₃ white/cream/yellow; NO₃⁻ → Brown Ring.',
    ],
    quiz: [
      {
        id: '1-3-12-q1',
        question: 'An unknown aqueous salt gives a white precipitate with NaOH(aq) that DISSOLVES in excess NaOH, AND a white precipitate with NH₃(aq) that ALSO DISSOLVES in excess NH₃. Which cation is present?',
        options: ['Al³⁺', 'Pb²⁺', 'Zn²⁺', 'Ca²⁺'],
        correctIndex: 2,
        explanation: 'Only Zn²⁺ is amphoteric in excess NaOH AND forms soluble [Zn(NH₃)₄]²⁺ in excess NH₃.',
      },
      {
        id: '1-3-12-q2',
        question: 'A salt solution produces a white precipitate soluble in excess NaOH and insoluble in excess NH₃. Which reagent cleanly confirms Pb²⁺ rather than Al³⁺?',
        options: [
          'Adding aqueous potassium iodide (KI) — gives bright golden-yellow PbI₂ precipitate only with Pb²⁺',
          'Adding litmus paper',
          'Adding more distilled water',
          'Shaking with limewater',
        ],
        correctIndex: 0,
        explanation: 'Al³⁺ forms no precipitate with KI or dil. HCl, whereas Pb²⁺ forms striking yellow PbI₂.',
      },
      {
        id: '1-3-12-q3',
        question: 'Adding aqueous ammonia drop by drop to CuSO₄(aq) gives a pale blue precipitate, which dissolves in EXCESS NH₃(aq) to yield a',
        options: [
          'colourless clear solution',
          'deep royal-blue solution of [Cu(NH₃)₄]²⁺',
          'dirty green sludge',
          'blood-red solution',
        ],
        correctIndex: 1,
        explanation: 'Ammonia ligands coordinate to Cu²⁺ forming the intense deep-blue tetraamminecopper(II) complex.',
      },
      {
        id: '1-3-12-q4',
        question: 'When dilute HCl followed by BaCl₂(aq) is added to an unknown solution, a thick white precipitate forms that fails to dissolve in excess acid. Which anion is confirmed?',
        options: ['CO₃²⁻', 'SO₃²⁻', 'SO₄²⁻', 'NO₃⁻'],
        correctIndex: 2,
        explanation: 'Only Barium tetraoxosulphate(VI) (BaSO₄) resists dissolution in dilute hydrochloric or nitric acid.',
      },
      {
        id: '1-3-12-q5',
        question: 'Which pair of metal ions gives a Golden-Yellow flame and a Brick-Red flame respectively in a non-luminous Bunsen burner?',
        options: [
          'Potassium and Copper',
          'Sodium (Na⁺) and Calcium (Ca²⁺)',
          'Calcium and Sodium',
          'Iron and Zinc',
        ],
        correctIndex: 1,
        explanation: 'Flame colours: Na⁺ golden-yellow, K⁺ lilac, Ca²⁺ brick-red, Cu²⁺ blue-green.',
      },
      {
        id: '1-3-12-q6',
        question: 'A green aqueous iron salt gives a dirty green gelatinous precipitate with NaOH(aq) that slowly turns reddish-brown at the top surface exposed to air. The cation is',
        options: ['Fe³⁺', 'Fe²⁺', 'Cu²⁺', 'Cr³⁺'],
        correctIndex: 1,
        explanation: 'Fe(OH)₂ is dirty green and slowly oxidises in atmospheric oxygen at the surface into reddish-brown Fe(OH)₃.',
      },
      {
        id: '1-3-12-q7',
        question: 'How does Calcium ion (Ca²⁺) behave upon adding NH₃(aq) drop by drop?',
        options: [
          'Forms a thick blue precipitate dissolving in excess',
          'Gives NO visible precipitate (since Ca(OH)₂ does not precipitate in weak NH₃)',
          'Turns yellow immediately',
          'Evolves brown NO₂ fumes',
        ],
        correctIndex: 1,
        explanation: 'Weak NH₃(aq) produces too low an [OH⁻] concentration to exceed Ca(OH)₂ solubility product.',
      },
      {
        id: '1-3-12-q8',
        question: 'Warming a solid sample with dilute HCl releases a pungent colourless gas that turns orange acidified K₂Cr₂O₇ paper GREEN. The anion present is most likely',
        options: ['CO₃²⁻', 'SO₄²⁻', 'SO₃²⁻ (trioxosulphate(IV))', 'Cl⁻'],
        correctIndex: 2,
        explanation: 'Sulphites liberate SO₂ gas with dilute acid, which reduces orange Cr₂O₇²⁻ to green Cr³⁺.',
      },
    ],
  },
  {
    topicId: '1-3-13',
    readMinutes: 11,
    definitions: [
      {
        term: 'Quantitative (Volumetric) Analysis',
        definition:
          'Analytical determination of the exact concentration, purity, molar mass, or water of crystallisation of an unknown substance by measuring accurate reacting volumes during titration.',
      },
      {
        term: 'Standard Solution',
        definition:
          'A solution whose exact molar concentration is accurately known, prepared by dissolving an accurately weighed mass of primary standard solid (such as anhydrous Na₂CO₃ or hydrated oxalic acid) in distilled water in a volumetric flask up to the calibration mark.',
      },
      {
        term: 'Equivalence Point vs End Point',
        definition:
          'The equivalence point is the exact stoichiometric stage where chemically equivalent moles of acid and base have reacted completely; the end point is the observed moment the chosen indicator changes colour.',
      },
      {
        term: 'Back Titration & Redox Titration',
        definition:
          'Back titration reacts an insoluble sample (e.g. CaCO₃) with a known EXCESS of standard acid, then titrates leftover acid with standard alkali; Redox titration uses self-indicating purple KMnO₄(aq) acidified with dilute H₂SO₄ against reducing agents like Fe²⁺ or C₂O₄²⁻.',
      },
    ],
    bigIdea:
      'Every WAEC Volumetric Titration question—even long scary ones asking for % purity or xH₂O—unlocks with ONE universal 5-letter equation: (Ca Va) / (Cb Vb) = na / nb!',
    sections: [
      {
        title: '1. Apparatus Rinsing, Endpoint Indicators & Concordant Means',
        paragraphs: [
          'Practical Paper 3 deducts instant marks for rinsing mistakes or rough-titre inclusion—lock in all four habits:',
        ],
        bullets: [
          {
            label: 'Rinsing Protocol',
            detail: 'Pipette (25 cm³): distilled water THEN base/aliquot solution. Burette (50 cm³, reads to 0.05 cm³): distilled water THEN acid/titrant. Conical Flask: distilled water ONLY (never rinse flask with pipette solution!).',
          },
          {
            label: 'Reading Meniscus & Concordant Means',
            detail: 'Read colourless liquids at eye level from the BOTTOM of the meniscus (dark purple KMnO₄ from the TOP). Average only concordant values within ±0.10–0.20 cm³, excluding the rough titre!',
          },
        ],
        table: {
          headers: ['Titration Pair', 'Recommended Indicator', 'Colour Change (Acid in Burette → Base in Flask)'],
          rows: [
            ['Strong Acid (HCl/HNO₃) + Strong Base (NaOH/KOH)', 'Methyl Orange or Phenolphthalein', 'Methyl Orange: Yellow → Orange/Pink · Phenolphthalein: Pink → Colourless'],
            ['Strong Acid (HCl/H₂SO₄) + Weak Base (Na₂CO₃ / NH₃)', 'Methyl Orange ONLY!', 'Yellow → Orange / Faint Pink'],
            ['Weak Acid (CH₃COOH) + Strong Base (NaOH)', 'Phenolphthalein ONLY!', 'Pink → Colourless (or Colourless → Faint Pink if base in burette)'],
            ['Acidified KMnO₄ + Fe²⁺ or H₂C₂O₄ (Redox)', 'None (KMnO₄ is SELF-INDICATING!)', 'Colourless → First permanent pale pink drop'],
          ],
        },
      },
      {
        title: '2. Golden Volumetric Formula, % Purity & Water of Crystallisation',
        paragraphs: [
          'For nₐ A + n_b B → products, always check balanced coefficients FIRST, then plug directly into (Ca Va) / (Cb Vb) = na / nb:',
        ],
        bullets: [
          {
            label: 'Worked Molarity & Mass Conc (Na₂CO₃ + 2HCl)',
            detail: '25.0 cm³ of 0.10 M Na₂CO₃ needs 20.0 cm³ HCl. Since na = 2 and nb = 1: (Ca × 20.0) / (0.10 × 25.0) = 2 / 1 ⇒ Ca = 0.25 mol dm⁻³. Mass conc = 0.25 × 36.5 = 9.125 g dm⁻³!',
          },
          {
            label: 'Worked Water of Crystallisation (Na₂CO₃·xH₂O)',
            detail: '14.3 g dissolved in 1 dm³ titrates to 0.050 mol dm⁻³. True Molar Mass M = 14.3 ÷ 0.050 = 286 g mol⁻¹. Subtract anhydrous Na₂CO₃ (106): 18x = 286 − 106 = 180 ⇒ x = 10 (Na₂CO₃·10H₂O)!',
          },
          {
            label: 'Worked Percentage Purity',
            detail: '6.0 g of impure NaOH in 1 dm³ titrates to 0.12 mol dm⁻³. Pure NaOH mass = 0.12 × 40 = 4.8 g ⇒ % Purity = (4.8 ÷ 6.0) × 100% = 80%!',
          },
        ],
        equation: '(Ca × Va) / (Cb × Vb) = na / nb   |   C₁V₁ = C₂V₂   |   Mass Conc (g dm⁻³) = Molarity × Molar Mass',
      },
      {
        title: '3. Worked Back-Titration & Acidified KMnO₄ Redox Titration',
        paragraphs: [
          'Advanced WAEC volumetric questions add Back-Titrations (insoluble carbonates/egg shells) and Redox Titrations:',
        ],
        bullets: [
          {
            label: 'Worked Back-Titration (Insoluble CaCO₃ Chalk)',
            detail: '2.0 g chalk reacted with 50.0 cm³ of 1.0 M HCl (0.050 mol total acid). Leftover HCl needed 20.0 cm³ of 0.50 M NaOH (= 0.010 mol). Thus HCl used by chalk = 0.050 − 0.010 = 0.040 mol ⇒ moles CaCO₃ = 0.040 ÷ 2 = 0.020 mol = 2.0 g (or scaled if impure)!',
          },
          {
            label: 'Worked Redox Titration (KMnO₄ + 5Fe²⁺)',
            detail: 'From MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O (1 : 5 ratio!): if 25.0 cm³ of 0.10 M FeSO₄ uses 20.0 cm³ KMnO₄, then (C_ox × 20) / (0.10 × 25) = 1 / 5 ⇒ C_ox = 0.025 mol dm⁻³!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Costly Titration Traps (Acidifying KMnO₄ & Conical Flask!)',
          body: '1) NEVER acidify KMnO₄ redox titrations with HCl (MnO₄⁻ oxidises Cl⁻ to Cl₂!) or HNO₃ (competing oxidant!) — ALWAYS acidify with DILUTE H₂SO₄!  2) NEVER rinse the conical flask with the pipetted reagent!',
        },
      },
    ],
    examTraps: [
      'Rinse pipette & burette with their respective reagents after distilled water, but rinse the CONICAL FLASK ONLY with distilled water.',
      'Concordant titre values used to compute mean volume must agree within ±0.10 cm³ or ±0.20 cm³ (exclude rough/overshot trials!).',
      'Always use DILUTE H₂SO₄ (never HCl or HNO₃) to acidify KMnO₄ during redox titrations.',
    ],
    recap: [
      '(Ca Va) / (Cb Vb) = na / nb solves acid–base & redox titrations once balanced coefficients na and nb are checked.',
      'Mass concentration (g dm⁻³) = Molarity (mol dm⁻³) × Molar Mass (g mol⁻¹).',
      'Dilution law: C₁V₁ = C₂V₂ (remember final volume V₂ includes added water!).',
      'Use Methyl Orange for Na₂CO₃/HCl, Phenolphthalein for CH₃COOH/NaOH, and no external indicator for acidified KMnO₄.',
    ],
    quiz: [
      {
        id: '1-3-13-q1',
        question: '25.0 cm³ of 0.10 mol dm⁻³ Na₂CO₃ solution requires 20.0 cm³ of dilute H₂SO₄ for complete neutralisation (Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂). What is the molar concentration of the acid?',
        options: ['0.080 mol dm⁻³', '0.125 mol dm⁻³', '0.250 mol dm⁻³', '0.400 mol dm⁻³'],
        correctIndex: 1,
        explanation: 'Ratio is 1:1. Ca = (Cb × Vb) ÷ Va = (0.10 × 25.0) ÷ 20.0 = 0.125 mol dm⁻³.',
      },
      {
        id: '1-3-13-q2',
        question: 'What volume of 2.0 mol dm⁻³ HCl stock solution must be measured out and diluted with distilled water to prepare 500 cm³ of 0.20 mol dm⁻³ HCl?',
        options: ['25 cm³', '50 cm³', '100 cm³', '200 cm³'],
        correctIndex: 1,
        explanation: 'C₁V₁ = C₂V₂ ⇒ V₁ = (0.20 × 500) ÷ 2.0 = 50 cm³.',
      },
      {
        id: '1-3-13-q3',
        question: 'During an acid–base titration, why must the CONICAL FLASK be rinsed ONLY with distilled water and NOT with the pipetted alkali?',
        options: [
          'Distilled water doubles the molarity of alkali',
          'Rinsing with alkali would leave extra unmeasured moles of alkali clinging to the flask walls, inflating the acid titre',
          'Alkali cracks glass conical flasks',
          'Methyl orange reacts with dry glass',
        ],
        correctIndex: 1,
        explanation: 'Extra water inside the conical flask does not change the exact number of alkali moles delivered by the pipette, whereas leftover alkali would.',
      },
      {
        id: '1-3-13-q4',
        question: 'A solution containing 14.3 g dm⁻³ of hydrated washing soda (Na₂CO₃·xH₂O) has a molarity of 0.050 mol dm⁻³. Find x. (Na = 23, C = 12, O = 16, H = 1)',
        options: ['5', '7', '10', '12'],
        correctIndex: 2,
        explanation: 'M = 14.3 ÷ 0.050 = 286 g mol⁻¹. M(Na₂CO₃) = 106. Remaining 18x = 286 − 106 = 180 ⇒ x = 10.',
      },
      {
        id: '1-3-13-q5',
        question: 'Why must potassium tetraoxomanganate(VII) (KMnO₄) titrations be acidified with DILUTE H₂SO₄ rather than dilute HCl?',
        options: [
          'HCl turns KMnO₄ green immediately',
          'KMnO₄ oxidises HCl into chlorine gas, wasting KMnO₄ and ruining the titration result',
          'H₂SO₄ acts as a bright blue indicator',
          'HCl is a weak organic acid',
        ],
        correctIndex: 1,
        explanation: 'MnO₄⁻ oxidises Cl⁻ ions to Cl₂, consuming extra titrant; SO₄²⁻ is already in its highest +6 oxidation state and resists oxidation.',
      },
      {
        id: '1-3-13-q6',
        question: '25.0 cm³ of 0.20 mol dm⁻³ NaOH neutralises 20.0 cm³ of a dibasic acid H₂X (H₂X + 2NaOH → Na₂X + 2H₂O). What is the molar concentration of H₂X?',
        options: ['0.125 mol dm⁻³', '0.250 mol dm⁻³', '0.500 mol dm⁻³', '0.160 mol dm⁻³'],
        correctIndex: 0,
        explanation: '(Ca × 20) / (0.20 × 25) = 1 / 2 ⇒ Ca = (0.20 × 25) ÷ 40 = 0.125 mol dm⁻³.',
      },
      {
        id: '1-3-13-q7',
        question: 'A burette reading shows initial reading 1.20 cm³ and final reading 23.60 cm³ in Trial 1; Trial 2 gives 22.35 cm³; Trial 3 gives 22.45 cm³ (while Rough was 23.10 cm³). What is the accurate mean titre?',
        options: ['22.58 cm³', '22.40 cm³', '22.75 cm³', '23.10 cm³'],
        correctIndex: 1,
        explanation: 'Trial 1 titre = 23.60 − 1.20 = 22.40 cm³; concordant trials (22.40, 22.35, 22.45) average exactly to 22.40 cm³ (rough excluded).',
      },
      {
        id: '1-3-13-q8',
        question: 'If 5.0 g of impure KOH pellets dissolved in 1.0 dm³ of solution yields a true molarity of 0.075 mol dm⁻³ (KOH = 56 g mol⁻¹), what is the percentage purity of the pellets?',
        options: ['75%', '84%', '90%', '60%'],
        correctIndex: 1,
        explanation: 'Pure KOH mass = 0.075 × 56 = 4.2 g dm⁻³. % purity = (4.2 ÷ 5.0) × 100% = 84%.',
      },
    ],
  },
  {
    topicId: '1-3-14',
    readMinutes: 10,
    definitions: [
      {
        term: 'Industrial Chemistry (Heavy vs Fine Chemicals)',
        definition:
          'Heavy chemicals are basic industrial commodities produced in huge tonnage at moderate purity and lower unit cost (e.g. H₂SO₄, NaOH, NH₃, Cl₂, CaO, cement); Fine chemicals are specialised products manufactured in smaller batches to ultra-high purity (e.g. pharmaceuticals, analytical reagents, perfumes, dyes).',
      },
      {
        term: 'Chlor-Alkali Process',
        definition:
          'Industrial electrolysis of concentrated aqueous sodium chloride (brine) in diaphragm or membrane cells simultaneously manufacturing three vital heavy chemicals: Chlorine gas (anode), Hydrogen gas (cathode), and Sodium hydroxide solution (caustic soda).',
      },
      {
        term: 'NPK Fertilisers',
        definition:
          'Inorganic soil nutrients supplying Nitrogen (N, for leafy stem growth & chlorophyll/proteins), Phosphorus (P, for strong root & seed development), and Potassium (K, for flowering, fruiting, and disease resistance).',
      },
      {
        term: 'Biotechnology & Green Chemistry',
        definition:
          'Industrial practices designing cleaner chemical syntheses that minimise toxic waste, conserve non-renewable raw materials, use catalysts/enzymes efficiently, and treat effluent/emissions safely.',
      },
    ],
    bigIdea:
      'Industrial Chemistry scales every laboratory reaction up to million-tonne factories—turning local Nigerian limestone, salt, crude oil, natural gas, and phosphate rock into cement, soap, plastics, fertilisers, and glass while managing cost, catalysts, and environmental impact!',
    sections: [
      {
        title: '1. Heavy vs Fine Chemicals & Six Landmark Industrial Processes',
        paragraphs: [
          'Factories convert cheap local raw materials (air, water, brine, limestone, sulphur, crude oil) into bulk HEAVY chemicals (H₂SO₄, NaOH, NH₃, Cl₂, cement) or high-purity small-batch FINE chemicals (medicines, indicators, perfumes, dyes):',
        ],
        table: {
          headers: ['Industry / Process', 'Raw Materials', 'Conditions / Catalyst', 'Main Products & Uses'],
          rows: [
            ['Haber Process', 'N₂ (liquid air) + H₂ (natural gas/steam)', 'Fe catalyst, 450°C, 200 atm', 'NH₃ → NPK/urea fertilisers, HNO₃, nylon'],
            ['Contact Process', 'S (or ZnS/FeS₂) + Air + H₂O', 'V₂O₅ catalyst, 450°C, 1–2 atm', 'H₂SO₄ → car batteries, superphosphate, detergents'],
            ['Solvay Process', 'Brine (NaCl) + Limestone (CaCO₃) + NH₃', 'Cold ammoniated carbonation', 'Na₂CO₃ (soda ash) → glass, soap, water softening'],
            ['Chlor-Alkali Cell', 'Concentrated Brine (NaCl(aq))', 'Membrane / Diaphragm DC cell', 'Cl₂ (bleach/PVC), NaOH (soap/paper), H₂'],
            ['Portland Cement', 'Limestone (CaCO₃) + Clay + Gypsum (CaSO₄)', 'Rotary kiln (~1,450°C)', 'Calcium silicates/aluminates (gypsum prevents flash-set!)'],
            ['Glassmaking', 'Silica sand (SiO₂) + Na₂CO₃ + CaCO₃', 'Furnace (~1,500°C)', 'Soda-lime glass; add B₂O₃ for heatproof lab Pyrex!'],
          ],
        },
      },
      {
        title: '2. Plant Siting Factors, Nigerian Resources & NPK Fertilisers',
        paragraphs: [
          'Why are Ewekoro, Obajana, and Ashaka major cement hubs while Eleme/Port Harcourt/Warri/Kaduna host petrochemicals and fertilisers? Five engineering siting factors govern every plant:',
        ],
        bullets: [
          {
            label: 'Five Factory Siting Criteria',
            detail: '1) Nearness to bulky RAW MATERIALS (limestone quarries, oil/gas wells); 2) Cheap POWER/FUEL (gas pipelines/hydro); 3) Large WATER supply (cooling & solvent); 4) Transport (ports, rail, highways); 5) Consumer markets & skilled labour.',
          },
          {
            label: 'Roles of N, P, and K in Fertilisers',
            detail: 'Nitrogen (N, e.g. urea/NH₄NO₃) → lush green leaves, chlorophyll & protein; Phosphorus (P, superphosphate) → deep roots & seed/fruit maturation; Potassium (K, KCl/KNO₃) → flowering, tuber quality & disease resistance.',
          },
        ],
      },
      {
        title: '3. Environmental Chemistry: Air, Water & Green Industry',
        paragraphs: [
          'Every modern chemistry syllabus tests the major chemical pollutants, their sources, and green engineering solutions:',
        ],
        bullets: [
          {
            label: 'Acid Rain (pH < 5.6)',
            detail: 'Caused by coal/oil SO₂ and vehicle-exhaust NO₂ dissolving into rainwater (H₂SO₃/H₂SO₄ and HNO₃)—corroding limestone statues, rusting roofs, and killing lake fish. Controlled via flue-gas CaO/CaCO₃ scrubbing and catalytic converters (turning CO + NO → CO₂ + N₂)!',
          },
          {
            label: 'Global Warming vs Ozone Layer Depletion',
            detail: 'Greenhouse gases (CO₂, CH₄, N₂O) trap outgoing infrared heat warming Earth’s climate. Separately, CFC refrigerants/aerosols release Cl• radicals in the stratosphere destroying protective UV-blocking O₃!',
          },
          {
            label: 'Water Pollution, Eutrophication & Biotechnology',
            detail: 'Runoff of N/P fertilisers causes rapid algal blooms (eutrophication) whose bacterial decay strips dissolved O₂ suffocating fish. Oil spills coat marine life and heavy metals (Pb²⁺, Hg²⁺) bioaccumulate. Green chemistry neutralises acid waste with lime and recycles glass, Al, and plastics.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Industrial & Environmental Traps',
          body: '1) GYPSUM (CaSO₄·2H₂O) is added to cement clinker specifically to SLOW DOWN setting speed!  2) Never confuse Global Warming (infrared trapping by CO₂/CH₄) with Ozone Depletion (UV shield destruction by CFCs)!',
        },
      },
    ],
    examTraps: [
      'Heavy chemicals (H₂SO₄, NaOH, NH₃, cement) are produced in huge bulk quantities, whereas Fine chemicals (drugs, lab indicators, dyes) are made in smaller batches at high purity.',
      'Adding a little Gypsum (CaSO₄·2H₂O) to cement clinker prevents flash-setting so concrete stays workable.',
      'In NPK fertilisers: Nitrogen promotes lush leaf/vegetative growth, Phosphorus boosts roots & seed maturation, and Potassium improves fruiting & disease resistance.',
    ],
    recap: [
      'Heavy vs Fine chemicals differ by scale (bulk vs small batch) and purity grade.',
      'Know the raw materials & catalysts for Haber (N₂/H₂, Fe), Contact (S/air, V₂O₅), Solvay (brine/CaCO₃/NH₃), Chlor-Alkali (brine), Cement (limestone/clay/gypsum), and Glass (sand/Na₂CO₃/CaCO₃).',
      'Industrial siting depends on raw materials, power, water, transport, and market.',
      'Green industrial practice scrubs toxic gases (SO₂), neutralises waste water, and recycles metals, glass, and polymers.',
    ],
    quiz: [
      {
        id: '1-3-14-q1',
        question: 'Which pair lists ONLY HEAVY chemicals manufactured on a multi-million-tonne industrial scale?',
        options: [
          'Penicillin and methyl orange indicator',
          'Tetraoxosulphate(VI) acid (H₂SO₄) and Sodium hydroxide (NaOH)',
          'Aspirin tablets and rose perfume',
          'Silver nitrate lab reagent and insulin',
        ],
        correctIndex: 1,
        explanation: 'H₂SO₄, NaOH, NH₃, and Na₂CO₃ are classic bulk heavy chemicals, unlike high-purity fine chemicals such as drugs and dyes.',
      },
      {
        id: '1-3-14-q2',
        question: 'Why is a small amount of Gypsum (CaSO₄·2H₂O) ground with roasted limestone-clay clinker during Portland cement manufacture?',
        options: [
          'To colour the cement green',
          'To retard and regulate setting time so wet concrete does not harden too fast',
          'To turn cement into soda-lime glass',
          'To release toxic chlorine gas',
        ],
        correctIndex: 1,
        explanation: 'Without gypsum, cement clinker reacts almost instantly with water ("flash set"), making construction impossible.',
      },
      {
        id: '1-3-14-q3',
        question: 'Which three primary raw materials are melted together in a furnace to produce ordinary soda-lime window and bottle glass?',
        options: [
          'Bauxite, cryolite, and coke',
          'Silica sand (SiO₂), soda ash (Na₂CO₃), and limestone (CaCO₃)',
          'Brine, sulphur, and ammonia',
          'Clay, gypsum, and iron ore',
        ],
        correctIndex: 1,
        explanation: 'Fusing quartz sand with sodium carbonate and calcium carbonate forms transparent soda-lime silicate glass.',
      },
      {
        id: '1-3-14-q4',
        question: 'In the industrial Chlor-Alkali membrane cell electrolysing brine, which three valuable chemicals are co-produced?',
        options: [
          'Oxygen, Nitrogen, and Calcium hydroxide',
          'Chlorine gas, Hydrogen gas, and Sodium hydroxide (caustic soda)',
          'Sodium metal, Sulphuric acid, and Ammonia',
          'Methane, CO₂, and Soda ash',
        ],
        correctIndex: 1,
        explanation: 'Cl₂ evolves at the anode, H₂ evolves at the cathode, and Na⁺ + OH⁻ yield concentrated NaOH solution.',
      },
      {
        id: '1-3-14-q5',
        question: 'Why is Nigeria’s cement manufacturing concentrated around locations such as Ewekoro, Obajana, and Ashaka?',
        options: [
          'High snowfall preserves clinker',
          'Immediate proximity to vast natural Limestone (CaCO₃) quarry deposits reduces heavy transport cost',
          'Availability of bauxite ore',
          'Low ocean salt levels',
        ],
        correctIndex: 1,
        explanation: 'Cement plants rely heavily on bulky limestone, so siting right beside limestone quarries is vital economically.',
      },
      {
        id: '1-3-14-q6',
        question: 'Adding Boron(III) oxide (B₂O₃) to silica glass during manufacture produces Pyrex (borosilicate) glassware valued in chemistry labs because it',
        options: [
          'dissolves easily in HCl',
          'has very low thermal expansion and resists cracking under sudden heating/cooling',
          'melts at 80°C',
          'turns bright red in acids',
        ],
        correctIndex: 1,
        explanation: 'Borosilicate glass withstands thermal shock over Bunsen burners far better than soda-lime glass.',
      },
      {
        id: '1-3-14-q7',
        question: 'Which mineral nutrient in NPK fertiliser primarily stimulates vigorous green leaf and stem development via chlorophyll and protein synthesis?',
        options: ['Potassium (K)', 'Nitrogen (N)', 'Calcium (Ca)', 'Silicon (Si)'],
        correctIndex: 1,
        explanation: 'Nitrogen is essential for amino acids, proteins, nucleic acids, and green chlorophyll molecules.',
      },
      {
        id: '1-3-14-q8',
        question: 'How can industrial coal- or oil-fired power plants reduce acid rain caused by Sulphur(IV) oxide (SO₂) flue emissions?',
        options: [
          'Mixing exhaust with CFCs',
          'Scrubbing flue gases with powdered limestone (CaCO₃) or quicklime (CaO) before release',
          'Building shorter chimneys',
          'Adding extra sulphur to fuel',
        ],
        correctIndex: 1,
        explanation: 'Basic CaO/CaCO₃ neutralises acidic SO₂ gas into solid calcium sulphite/sulphate (flue-gas desulphurisation).',
      },
    ],
  },
];
