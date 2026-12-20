import { TopicLesson } from './types';

export const LIVESTOCK_SS2: TopicLesson[] = [
  {
    topicId: '9-2-0',
    readMinutes: 10,
    diagramId: 'livestock-nutrition-lab',
    definitions: [
      {
        term: 'Animal Nutrition & Six Essential Nutrient Classes',
        definition:
          'The biochemical study of how farm animals ingest, digest, absorb, and utilize Carbohydrates (energy), Fats/Lipids (2.25× energy!), Proteins (amino acids for tissue/eggs/milk), Minerals (Ca, P, Fe, I, Se), Vitamins (fat-soluble A, D, E, K & water-soluble B-complex, C), and Water.',
      },
      {
        term: 'Maintenance Ration vs Production Ration',
        definition:
          'Maintenance ration supplies just enough energy and nutrients to keep a resting non-producing animal’s heartbeat, breathing, and body weight stable without gain or loss; Production ration supplies EXTRA nutrients above maintenance for growth, pregnancy, milk, eggs, or draft work!',
      },
      {
        term: 'Balanced Ration & Malnutrition Disorders',
        definition:
          'A Balanced Ration delivers all six nutrients in exact digestible proportions over 24 hours; deficiencies trigger classic livestock diseases like Rickets/Osteomalacia (Ca/P/Vit D), Piglet Anaemia (Iron), Goitre (Iodine), Night Blindness (Vit A), and Crazy Chick Disease (Vit E).',
      },
    ],
    bigIdea:
      'Think of feeding a laying hen or dairy cow like running a taxi: fuel spent idling the engine at the park without passengers is the MAINTENANCE RATION; extra petrol burned carrying paying passengers across town is the PRODUCTION RATION! Feed ONLY maintenance rations to a broiler or dairy cow and she stays alive—but lays ZERO eggs and gives ZERO milk! Also remember Fat packs 2.25× more energy per gram than Carbohydrates, and WATER is the single deadliest missing nutrient (animals die in days without water while surviving weeks without dry food)!',
    sections: [
      {
        title: '1. Six Nutrient Classes & Livestock Deficiency Diseases',
        paragraphs: [
          'Connect every macro- and micro-nutrient directly to exact farm roles and deficiency signs:',
        ],
        table: {
          headers: ['Nutrient / Vitamin / Mineral', 'Key Sources & Function', 'Classic Deficiency Disorder in Livestock'],
          rows: [
            ['Carbohydrates & Lipids', 'Maize, sorghum, cassava meal; palm/groundnut oil (2.25× energy + fat-soluble carrier)', 'Emaciation, ketosis/pregnancy toxaemia, poor growth'],
            ['Proteins (Amino Acids)', 'Soybean meal, groundnut cake (GNC), fishmeal, blood meal (muscles, enzymes, eggs)', 'Kwashiorkor-like stunting, poor feathering, low hatchability'],
            ['Calcium & Phosphorus (+ Vit D)', 'Bone meal, oyster shell, limestone, dicalcium phosphate (2:1 Ca:P ratio!)', 'Rickets (bent legs in young), Osteomalacia/Milk fever (adult cows), soft-shelled eggs!'],
            ['Iron (Fe) & Iodine (I)', 'Fe: green forage/iron-dextran injection; I: iodized salt licks', 'Piglet anaemia (pale piglets on bare concrete!); Goitre (swollen thyroid neck, hairless weak kids)'],
            ['Vitamins A, E & B-Complex', 'Vit A: yellow maize, greens; Vit E: wheat germ; Vit B2 (Riboflavin): yeast/milk', 'Vit A: night blindness; Vit E: crazy chick disease (encephalomalacia); Vit B2: curled-toe paralysis in chicks!'],
          ],
        },
      },
      {
        title: '2. Water Functions & Balanced Ration Design (Pearson Square Preview)',
        paragraphs: [
          'Test the interactive Pearson Square calculator above and note why Water + Calcium:Phosphorus ratio sit at the heart of nutrition:',
        ],
        bullets: [
          {
            label: 'Why Water Exceeds Even Maize in Survival Priority',
            detail: 'Forms ~65–75% of body mass (and 87% of milk!), regulates body heat via evaporation/panting, dissolves and transports blood nutrients/wastes, lubricates joints, and keeps rumen microbes fluid. Losing 10% body water is critical; losing 20% is fatal!',
          },
          {
            label: 'Calcium-to-Phosphorus Ratio (~1.5–2 : 1, Higher for Layers!)',
            detail: 'Excess Phosphorus without matching Calcium blocks Ca absorption causing bone fractures; Laying hens require ~3.5–4% total Ca (oyster shell grit) to build strong eggshells!',
          },
        ],
      },
      {
        title: '3. Watch Out for Piglet Concrete-Floor Anaemia & Curled-Toe Paralysis!',
        paragraphs: [
          'Two sharp Livestock Nutrition exam questions directly test intensive farming deficiencies:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Piglet Iron Injection & Chick Curled-Toe Paralysis!',
          body: '• Intensive newborn piglets raised on clean concrete floors get ZERO contact with iron-rich soil and sow’s milk is naturally low in Iron—so piglets develop fatal ANAEMIA unless given an Iron-Dextran injection on Day 3!\n• Chicks deficient in Riboflavin (Vitamin B₂) curl their toes inward walking on hocks ("Curled-Toe Paralysis"); Vitamin E/Selenium deficiency triggers "Crazy Chick Disease" (staggering backward)!',
        },
      },
    ],
    examTraps: [
      'A "Maintenance Ration" keeps a resting animal’s weight constant with ZERO gain, milk, or eggs; egg, meat, and milk yield require a "Production Ration" ON TOP of maintenance.',
      'Milk Fever (Parturient Paresis) in high-yielding freshly calved dairy cows results from sudden acute drop in BLOOD CALCIUM (hypocalcaemia)—NOT a viral fever! Treated swiftly with intravenous Calcium borogluconate.',
      'Fats yield roughly 2.25× (9 kcal/g vs 4 kcal/g) as much metabolizable energy per unit mass as carbohydrates.',
    ],
    recap: [
      'Livestock require balanced Carbohydrates, Lipids, Proteins, Minerals, Vitamins, and clean Water.',
      'Maintenance rations preserve basic life functions; production rations fuel growth, lactation, pregnancy, and egg laying.',
      'Key deficiency clues: Ca/P/Vit D → Rickets & soft eggs; Iron → Piglet anaemia; Iodine → Goitre; Riboflavin (B₂) → Curled-toe paralysis; Vit E → Crazy chick disease.',
      'Water regulates body temperature, nutrient transport, digestion, and milk synthesis.',
    ],
    quiz: [
      {
        id: '9-2-0-q1',
        question: 'Why must newborn piglets reared intensively inside clean concrete pens receive an Iron-Dextran injection around Day 3 of life?',
        options: [
          'To increase fat colour',
          'Because sow’s milk is poor in Iron and concrete floors cut off access to soil iron—preventing fatal Piglet Anaemia',
          'To trigger early calving',
          'To prevent curled-toe paralysis',
        ],
        correctIndex: 1,
        explanation: 'Fast-growing piglets need iron for haemoglobin; concrete confinement prevents natural rooting in iron-bearing earth.',
      },
      {
        id: '9-2-0-q2',
        question: 'How does a "Maintenance Ration" differ from a "Production Ration"?',
        options: [
          'Maintenance ration produces 300 eggs per hen',
          'Maintenance ration merely sustains vital body functions and steady weight at rest, whereas production ration supplies extra nutrients for meat, milk, eggs, or work',
          'Production ration contains zero protein',
          'Both mean starvation',
        ],
        correctIndex: 1,
        explanation: 'Only nutrients supplied above maintenance overhead convert into salable eggs, milk, and weight gain.',
      },
      {
        id: '9-2-0-q3',
        question: 'Which vitamin deficiency specifically causes "Curled-Toe Paralysis" in young poultry chicks?',
        options: [
          'Vitamin C (Ascorbic acid)',
          'Vitamin B₂ (Riboflavin)',
          'Vitamin K',
          'Vitamin A',
        ],
        correctIndex: 1,
        explanation: 'Riboflavin deficiency impairs sciatic nerve myelin, curling chicks’ toes inward.',
      },
      {
        id: '9-2-0-q4',
        question: 'What mineral/endocrine deficiency causes enlarged thyroid glands (Goitre) and weak hairless kids in highland inland zones?',
        options: ['Iron', 'Iodine', 'Potassium', 'Copper'],
        correctIndex: 1,
        explanation: 'Iodine is essential for thyroxine synthesis; inland soils low in iodine require iodized salt licks.',
      },
      {
        id: '9-2-0-q5',
        question: 'Approximately how much more dietary energy does 1 gram of Fat/Oil provide compared to 1 gram of Carbohydrate?',
        options: ['0.5×', '1.0× (equal)', '2.25×', '10×'],
        correctIndex: 2,
        explanation: 'Lipids pack ~9 kcal/g compared to ~4 kcal/g in carbohydrates (9 / 4 = 2.25×).',
      },
      {
        id: '9-2-0-q6',
        question: 'What causes "Milk Fever" (Parturient Paresis) causing a freshly calved high-producing dairy cow to collapse weak and cold?',
        options: [
          'Tsetse fly bite',
          'Acute sudden drop in blood Calcium (hypocalcaemia) when massive milk production drains serum Ca faster than bone mobilization',
          'Excessive Vitamin C',
          'Drinking too much rainwater',
        ],
        correctIndex: 1,
        explanation: 'Calcium demand at sudden onset of lactation causes hypocalcaemia paralysis, reversed rapidly by IV Calcium infusion.',
      },
      {
        id: '9-2-0-q7',
        question: 'Which mineral feed additive is mixed into laying-hen mashes primarily to supply abundant Calcium for thick eggshells?',
        options: [
          'Crushed oyster shell / Limestone',
          'Urea',
          'Table salt only',
          'Sawdust',
        ],
        correctIndex: 0,
        explanation: 'Oyster shell and limestone deliver ~38% elemental Calcium supporting strong calcite eggshells.',
      },
      {
        id: '9-2-0-q8',
        question: 'Which vitamin prevents "Crazy Chick Disease" (nutritional encephalomalacia) alongside trace Selenium?',
        options: ['Vitamin E', 'Vitamin B₁₂', 'Vitamin K', 'Folic acid'],
        correctIndex: 0,
        explanation: 'Vitamin E acts as a vital cellular antioxidant preventing lipid peroxidation in chick brain tissue.',
      },
    ],
  },
  {
    topicId: '9-2-1',
    readMinutes: 10,
    diagramId: 'livestock-nutrition-lab',
    definitions: [
      {
        term: 'Roughages vs Concentrates',
        definition:
          'Roughages are bulky feeds high in crude fibre (>18% CF) and low in TDN energy (grasses, hay, silage, straw, cassava peels); Concentrates are low-fibre (<18% CF), nutrient-dense energy feeds (maize, sorghum, wheat offal) or protein feeds (soybean meal, GNC, fishmeal).',
      },
      {
        term: 'Pearson Square Ration Formulation',
        definition:
          'A fast diagonal arithmetic method calculating exact percentage proportions of two feedstuffs (e.g., 9% CP Maize + 44% CP Soybean Meal) needed to achieve a desired target Crude Protein (e.g., 18% CP Grower Mash!).',
      },
      {
        term: 'Feed Conversion Ratio (FCR)',
        definition:
          'A primary efficiency KPI dividing Total Feed Consumed (kg) by Total Live-Weight Gain or Egg Weight (kg). LOWER FCR means better efficiency! Modern broilers achieve ~1.6–1.9 kg feed per 1 kg meat!',
      },
    ],
    bigIdea:
      'Spend 1 minute testing the Pearson Square simulator above—it is one of the highest-yield practical calculations in Livestock Farming! Suppose a broiler starter needs 20% Crude Protein, and you have Maize (10% CP) and Soybean Meal (45% CP). Draw a square with 20 in the middle: subtract diagonally! |45 − 20| = 25 parts Maize; |20 − 10| = 10 parts Soybean Meal! Total = 35 parts → 25/35 (71.4%) Maize + 10/35 (28.6%) Soybean Meal! Instant balanced mash!',
    sections: [
      {
        title: '1. Classifying Livestock Feedstuffs & Agro-Byproducts',
        paragraphs: [
          'Classify feed ingredients accurately into Energy Concentrates, Protein Concentrates, Roughages, and Supplements:',
        ],
        table: {
          headers: ['Feed Class', 'Nutritional Profile', 'Common Nigerian Feed Ingredients'],
          rows: [
            ['Energy Concentrates', '<18% CF, <20% CP; rich in starch/sugars', 'Yellow maize, guinea corn (sorghum), millet, dried cassava chips, palm kernel cake (PKC — medium energy/protein)'],
            ['Protein Concentrates (Plant & Animal)', '>20% CP; essential amino acids', 'Plant: Soybean meal (SBM, ~44% CP), Groundnut cake (GNC, ~45% CP). Animal: Fishmeal (~60–65% CP), Blood meal (~80% CP — lacks isoleucine!)'],
            ['Succulent & Dry Roughages', '>18% Crude Fibre; vital for ruminant rumen health', 'Fresh Panic grass, Elephant grass, Hay (sun-dried), Silage (fermented!), Straw, Cowpea haulms'],
            ['Feed Additives & Supplements', 'Non-energy vitamins, minerals & binders', 'Salt licks, Bone meal, Oyster shell, Methionine/Lysine synthetic amino acids, Vitamin-mineral premix'],
          ],
        },
      },
      {
        title: '2. Hay vs Silage vs Straw & Calculating Feed Conversion Ratio (FCR)',
        paragraphs: [
          'Distinguish preserved dry-season forages and verify FCR math cleanly:',
        ],
        equation: 'FCR = Total Feed Consumed (kg) ÷ Total Live-Weight Gain (kg)',
        bullets: [
          {
            label: 'Hay vs Silage (Preserving Wet-Season Grass for Dry Season!)',
            detail: 'HAY is cut tender leafy grass dried in sunlight to <15–20% moisture (retains green colour & carotene if dried fast!). SILAGE is green chopped forage packed tightly air-free inside a silo pit so anaerobic Lactobacillus turns sugars into lactic acid (~pH 4.0) preserving juicy succulent feed!',
          },
          {
            label: 'FCR Example Calculation',
            detail: 'If 100 broilers consume 360 kg of feed to gain 200 kg total meat weight, FCR = 360 ÷ 200 = 1.80 (meaning 1.80 kg feed yields 1 kg chicken!). Lower FCR = higher farm profit!',
          },
        ],
      },
      {
        title: '3. Watch Out for Raw Cassava/Soybean Anti-Nutritional Factors!',
        paragraphs: [
          'Never feed raw unprocessed soybeans or bitter cassava peels straight to pigs/chicks:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Heat-Treating Soybeans & Detoxifying Cassava!',
          body: '• Raw Soybeans contain TRYPSIN INHIBITOR (blocks protein digestion in chicks/pigs!)—always TOAST/ROAST into Soybean Meal first!\n• Bitter Cassava peels contain CYANOGENIC GLUCOSIDES (linamarin → toxic hydrogen cyanide HCN)—always sun-dry, ferment, or boil before mixing into rations!\n• Groundnut Cake (GNC) stored damp grows Aspergillus flavus mould producing lethal AFLATOXIN!',
        },
      },
    ],
    examTraps: [
      'A LOWER Feed Conversion Ratio (e.g., 1.7) is MORE profitable and efficient than a higher FCR (e.g., 3.2)—do NOT confuse FCR with Feed Efficiency!',
      'Hay is preserved by SUN-DRYING (<18% moisture), whereas Silage is preserved wet and succulent by ANAEROBIC LACTIC ACID FERMENTATION inside air-sealed pits/bags!',
      'Roughages contain >18% crude fibre and are essential for chewing cud in ruminants, whereas Concentrates contain <18% crude fibre.',
    ],
    recap: [
      'Feeds split into Roughages (>18% crude fibre: grass, hay, silage, straw) and Concentrates (<18% CF: energy maize/sorghum & protein SBM/GNC/fishmeal).',
      'Pearson Square calculates exact mixing ratios of two ingredients to hit a target protein percentage.',
      'Hay preserves forage by sun-drying; Silage preserves moist forage via anaerobic lactic fermentation.',
      'Lower Feed Conversion Ratio (Feed ÷ Weight Gain) indicates superior flock nutrition and profitability.',
    ],
    quiz: [
      {
        id: '9-2-1-q1',
        question: 'Using the Pearson Square method to mix Maize (10% CP) and Soybean Meal (45% CP) into a 20% CP broiler mash, what parts of Maize and Soybean Meal are required before converting to percentages?',
        options: [
          '10 parts Maize : 25 parts Soybean Meal',
          '25 parts Maize : 10 parts Soybean Meal (Total 35 parts → ~71.4% Maize : 28.6% SBM)',
          '20 parts Maize : 45 parts Soybean Meal',
          '50 parts Maize : 50 parts Soybean Meal',
        ],
        correctIndex: 1,
        explanation: 'Subtract diagonally from target 20: |45 − 20| = 25 parts Maize; |20 − 10| = 10 parts SBM.',
      },
      {
        id: '9-2-1-q2',
        question: 'Batch A of broilers eats 400 kg of feed to gain 250 kg weight; Batch B eats 450 kg to gain 225 kg weight. Which batch has the better Feed Conversion Ratio (FCR)?',
        options: [
          'Batch B (FCR = 2.0)',
          'Batch A (FCR = 1.6 — uses less feed per kg weight gain)',
          'Both are equally efficient',
          'Cannot be calculated without egg count',
        ],
        correctIndex: 1,
        explanation: 'Batch A FCR = 400/250 = 1.6; Batch B FCR = 450/225 = 2.0. Lower FCR means less costly feed per kg meat!',
      },
      {
        id: '9-2-1-q3',
        question: 'How does Silage preservation differ fundamentally from Hay making?',
        options: [
          'Hay uses boiling water; silage uses sunlight only',
          'Hay preserves forage by rapid sun-drying to low moisture, whereas silage preserves succulent green chopped forage via anaerobic lactic-acid fermentation',
          'Silage contains zero moisture',
          'Only rice straw makes silage',
        ],
        correctIndex: 1,
        explanation: 'Packing chopped grass tightly excludes oxygen so lactic acid bacteria pickle and preserve wet forage.',
      },
      {
        id: '9-2-1-q4',
        question: 'Why must raw full-fat soybeans be toasted/heated before feeding to poultry and young pigs?',
        options: [
          'To add water moisture',
          'Heat destroys Trypsin Inhibitor and other anti-nutritional factors that would otherwise block protein digestion',
          'To remove all amino acids',
          'To produce aflatoxin',
        ],
        correctIndex: 1,
        explanation: 'Raw soybeans inhibit pancreatic trypsin; proper toasting unlocks high-quality digestible amino acids.',
      },
      {
        id: '9-2-1-q5',
        question: 'Which dangerous fungal toxin frequently contaminates damp, poorly stored Groundnut Cake (GNC) and mouldy maize, causing severe poultry liver cancer/death?',
        options: ['Solanine', 'Aflatoxin (from Aspergillus flavus)', 'Gossypol', 'Linamarin'],
        correctIndex: 1,
        explanation: 'Moisture in stored groundnuts/maize breeds Aspergillus flavus releasing potent carcinogenic aflatoxins.',
      },
      {
        id: '9-2-1-q6',
        question: 'What crude-fibre cutoff separates Concentrates from Roughages in animal feed analysis?',
        options: ['2% crude fibre', '18% crude fibre (<18% = Concentrates; >18% = Roughages)', '60% crude fibre', '90% crude fibre'],
        correctIndex: 1,
        explanation: 'Standard feed classification sets 18% crude fibre as the divider between dense concentrates and bulky roughages.',
      },
      {
        id: '9-2-1-q7',
        question: 'What toxin must be removed by sun-drying, grating/fermenting, or boiling before feeding bitter cassava peels to pigs?',
        options: [
          'Hydrogen cyanide (from cyanogenic glucosides)',
          'Vitamin D3',
          'Lactic acid',
          'Calcium carbonate',
        ],
        correctIndex: 0,
        explanation: 'Fresh bitter cassava peels release lethal hydrogen cyanide unless dried, ensiled, or cooked.',
      },
      {
        id: '9-2-1-q8',
        question: 'Which protein feedstuff supplies the highest crude protein percentage (~60–65% CP) alongside rich lysine and phosphorus for chicks?',
        options: ['Maize bran', 'Fishmeal', 'Rice husk', 'Cassava starch'],
        correctIndex: 1,
        explanation: 'Fishmeal is an elite animal protein concentrate prized in starter poultry and piglet feeds.',
      },
    ],
  },
  {
    topicId: '9-2-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Livestock Housing',
        definition:
          'Purpose-built shelters protecting farm animals from tropical heat/sun, rainstorms, cold drafts, theft, and predators while simplifying feeding, manure removal, disease isolation, and automated production.',
      },
      {
        term: 'Poultry Housing Systems (Deep Litter vs Battery Cage)',
        definition:
          'Deep Litter houses birds loosely inside open-sided buildings on ~10–15 cm absorbent dry bedding (wood shavings, rice hulls, sawdust); Battery Cage houses layers inside tiered galvanized wire cages with slanted floors rolling clean eggs outward.',
      },
      {
        term: 'Orientation & Ventilation Engineering (East–West Axis!)',
        definition:
          'Orienting long livestock buildings strictly EAST–WEST prevents intense morning/afternoon sunrays from baking animals sideways inside pens—while raised ridge roofs ("monitor roofs") and dwarf concrete walls topped with wire mesh ensure constant cross-ventilation!',
      },
    ],
    bigIdea:
      'Ask any poultry engineer the #1 mistake beginners make when pouring concrete foundations: orienting a long chicken house NORTH–SOUTH! At 9 AM and 4 PM, the sun shines right through the side wire mesh cooking thousands of birds! Orient the long axis EAST–WEST so only the narrow end walls catch low sun while broad shaded roof overhangs cool the sides! Also compare Deep Litter (natural scratching, lower startup cash, yet coccidiosis & egg-eating risk if wet!) vs Battery Cage (clean eggs, high stocking density, zero litter worms, yet higher cage cost & cage fatigue!).',
    sections: [
      {
        title: '1. Deep Litter vs Battery Cage & Species-Specific Housing',
        paragraphs: [
          'Compare poultry systems alongside housing specs for pigs, cattle, and rabbits:',
        ],
        table: {
          headers: ['Housing Feature / System', 'Key Structural Specifications', 'Strengths vs Limitations'],
          rows: [
            ['Deep Litter Poultry House', 'Dwarf wall (~45–60 cm) + wire mesh sides, East–West length, 10–15 cm dry wood shavings', 'Lower initial cost, natural dust-bathing, manure compost; RISK: wet caked litter breeds Coccidiosis + cannibalism!'],
            ['Battery Cage System (Layers)', 'Slanted wire tiers (3–4 birds/compartment), nipple drinkers, front feed troughs & egg-roll trays', 'Clean crack-free eggs, zero coccidiosis from floor faeces, easy culling of non-layers; HIGH setup cost + cage-layer fatigue'],
            ['Piggery Pen', 'Rough non-slip sloped concrete floor, farrowing guard rails (prevents sow crushing piglets!), concrete wallow/nipples', 'Easy daily hosing; guard rails dramatically slash crushed-piglet mortality'],
            ['Cattle Crush & Kraal / Loose Yard', 'Sturdy funnel chute ("crush") narrowing to hold 1 cow safely + concrete feed bunk', 'Enables safe vaccination, blood sampling, ear-tagging & tick spraying without injuring handlers'],
          ],
        },
      },
      {
        title: '2. Essential Design Rules for Tropical Livestock Houses',
        paragraphs: [
          'Every tropical animal building must solve heat, dampness, pathogens, and predator entry:',
        ],
        bullets: [
          {
            label: '1. East–West Long Axis + Broad Eaves',
            detail: 'Minimizes direct solar radiation onto long open-mesh sidewalls.',
          },
          {
            label: '2. Sloped Impervious Concrete Floors + Footbath at Doorway',
            detail: 'Gentle ~2–3% floor slope drains wash water smoothly; a disinfectant Footbath at the entrance door kills shoes-borne Newcastle/African Swine Fever germs before staff step inside!',
          },
          {
            label: '3. Farrowing Crates / Creep Rails in Pig Pens',
            detail: 'Horizontal iron pipes bolted ~20–25 cm off walls and floor inside farrowing pens give tiny piglets a safe escape gap when a 200 kg sow lies down!',
          },
        ],
      },
      {
        title: '3. Watch Out for Deep-Litter Dampness & Wood Shavings vs Sawdust!',
        paragraphs: [
          'Two practical poultry-house questions examiners love testing:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Why Prefer Coarse Wood Shavings Over Fine Sawdust for Chicks?',
          body: '• Hungry day-old chicks frequently mistake dusty fine SAWDUST for feed mash—causing fatal crop impaction!\n• Coarse dry WOOD SHAVINGS or crushed groundnut/rice hulls stay airy, absorb droppings cleanly without caking, and are far safer for brooding chicks!',
        },
      },
    ],
    examTraps: [
      'Tropical poultry and piggery pens must align their LONGEST walls along the EAST–WEST axis (narrow gable ends facing East and West) to shield birds from lateral morning/evening sunshine.',
      'A disinfectant FOOTBATH sits strictly at the pen entrance door to sanitize workers’ boots—never inside drinking troughs!',
      'Farrowing guard rails protect newborn PIGLETS from being crushed to death by heavy lying sows.',
    ],
    recap: [
      'Proper housing shields animals from heat stress, rain, drafts, predators, and contagious pathogens.',
      'Tropical barns run East–West with dwarf walls, wire-mesh sidewalls, monitor vents, sloped concrete floors, and entrance footbaths.',
      'Deep litter suits broilers and breeders affordably on dry wood shavings; Battery cages maximize clean commercial egg output and culling accuracy.',
      'Pig farrowing pens include creep guard rails, while cattle yards incorporate sturdy crushes for safe handling.',
    ],
    quiz: [
      {
        id: '9-2-2-q1',
        question: 'In tropical West Africa, in which compass direction should the LONG axis of an open-sided poultry house be oriented?',
        options: [
          'North–South',
          'East–West (so direct rising and setting sun hits only the small gable ends, not open sidewalls)',
          'Northeast–Southwest strictly',
          'Direction makes zero difference',
        ],
        correctIndex: 1,
        explanation: 'East–West alignment blocks scorching lateral sunlight while inviting prevailing cross-breezes.',
      },
      {
        id: '9-2-2-q2',
        question: 'Why are steel "Guard Rails" welded ~25 cm from the floor and walls inside pig farrowing pens?',
        options: [
          'To hang feed sacks',
          'To create a safe escape space preventing heavy sows from accidentally lying on and crushing newborn piglets',
          'To prevent pigs from drinking water',
          'To help piglets jump out over walls',
        ],
        correctIndex: 1,
        explanation: 'Overlay crushing by clumsy sows is a top cause of pre-weaning piglet loss prevented cleanly by guard rails.',
      },
      {
        id: '9-2-2-q3',
        question: 'Which advantage makes the Battery Cage System superior to Deep Litter specifically for commercial egg-laying hens?',
        options: [
          'Zero cage purchase cost',
          'Cleaner crack-free eggs, zero floor coccidiosis from faeces, no egg-eating, and instant spotting/culling of non-laying hens',
          'Birds dig holes freely in earth',
          'Unlimited space per bird',
        ],
        correctIndex: 1,
        explanation: 'Separating birds from droppings slashes coccidiosis and keeps eggs clean while simplifying individual feed-record culling.',
      },
      {
        id: '9-2-2-q4',
        question: 'Why do experienced poultry managers prefer coarse dry Wood Shavings over very fine Sawdust as brooding litter for day-old chicks?',
        options: [
          'Sawdust dissolves in cool air',
          'Chicks easily mistake fine dusty sawdust for feed, causing fatal gizzard/crop impaction and respiratory irritation',
          'Wood shavings prevent warmth',
          'Sawdust costs ten times more',
        ],
        correctIndex: 1,
        explanation: 'Fine dust triggers eye/lung distress and lethal litter-eating in newly placed chicks.',
      },
      {
        id: '9-2-2-q5',
        question: 'What critical biosecurity structure should stand right outside the entrance door of every intensive poultry or pig unit?',
        options: [
          'Weighing bridge',
          'Disinfectant Footbath (dip) to sanitize boots before entry',
          'Open compost pit',
          'Milk churn',
        ],
        correctIndex: 1,
        explanation: 'Footbaths halt tracking Newcastle virus, Gumboro, or Swine Fever into pens on visitors’ shoes.',
      },
      {
        id: '9-2-2-q6',
        question: 'What serious disease rapidly erupts inside a Deep Litter pen if leaking roof or nipple drinkers soak the bedding into wet caked mud?',
        options: ['Foot-and-mouth disease', 'Coccidiosis (protozoan oocyst sporulation)', 'Milk fever', 'Goitre'],
        correctIndex: 1,
        explanation: 'Warm damp litter lets Eimeria coccidia oocysts sporulate explosively, causing bloody diarrhoea in chicks.',
      },
      {
        id: '9-2-2-q7',
        question: 'What livestock facility narrows cattle single-file safely so veterinary officers can vaccinate, drench, or ear-tag animals without injury?',
        options: ['Creep box', 'Cattle Crush (Handling chute)', 'Battery tier', 'Brooder guard'],
        correctIndex: 1,
        explanation: 'A sturdy wooden/steel crush immobilizes large cattle humanely for routine procedures.',
      },
      {
        id: '9-2-2-q8',
        question: 'Why are poultry house floors finished with smooth-sloped concrete underneath deep litter rather than bare earth?',
        options: [
          'Concrete freezes birds’ feet',
          'Concrete blocks burrowing rats/snakes, resists damp capillary seepage, and washes/disinfects thoroughly between batches',
          'Concrete makes feed unnecessary',
          'Bare earth lasts longer',
        ],
        correctIndex: 1,
        explanation: 'Impervious concrete prevents rodent burrowing and breaks soil-borne worm/pathogen cycles during terminal turnaround.',
      },
    ],
  },
  {
    topicId: '9-2-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Pasture & Rangeland',
        definition:
          'Pasture is fenced cultivated or natural land covered with grasses and forage legumes grazed directly by ruminants (or cut for zero-grazing); Rangeland refers to vast uncultivated natural savanna/grassland grazed extensively.',
      },
      {
        term: 'Stocking Rate vs Carrying Capacity',
        definition:
          'Stocking Rate is the ACTUAL number of animal units a farmer places per hectare right now (e.g., 4 cattle/ha); Carrying Capacity is the MAXIMUM number of animals a pasture can sustain year-round WITHOUT degrading grass cover or eroding soil!',
      },
      {
        term: 'Grazing Systems (Continuous vs Rotational vs Strip vs Zero-Grazing)',
        definition:
          'Continuous leaves herds on one undivided field (risks selective overgrazing & ticks); Rotational divides pasture into paddocks rotated every few weeks (allows grass regrowth & breaks parasite cycles!); Strip uses movable electric fences daily; Zero-Grazing ("Cut-and-Carry") chops pasture into troughs inside pens.',
      },
    ],
    bigIdea:
      'Think letting 50 cows wander freely over ONE open unfenced field forever saves work? Look closely at what happens: cows trample good grass, eat ONLY sweet young Centrosema until those plants die, ignore tough weeds until weeds take over, drop worm eggs everywhere, and eat those same worms back the next morning! Now divide that field into 4–6 fenced PADDOCKS under ROTATIONAL GRAZING: while cows graze Paddock 1 for two weeks, Paddocks 2–4 rest, regrow lush roots, and sunshine kills worm larvae before cows return!',
    sections: [
      {
        title: '1. Grass + Legume Pasture Species & Grazing System Comparison',
        paragraphs: [
          'Match Nigeria’s premier planted forage grasses and legumes alongside grazing management methods:',
        ],
        table: {
          headers: ['Species / Grazing Method', 'Botanical / Operational Profile', 'Key Management Advantage'],
          rows: [
            ['Forage Grasses', 'Elephant grass (Pennisetum purpureum), Guinea grass (Panicum maximum), Giant Star grass (Cynodon)', 'High dry-matter carbohydrate bulk & rapid rainy regrowth'],
            ['Forage Legumes', 'Centro (Centrosema pubescens), Stylo (Stylosanthes gracilis), Puero (Pueraria), Leucaena', 'High crude protein + fixes soil Nitrogen for companion grasses!'],
            ['Rotational Grazing (Paddocks)', '4–6 fenced paddocks grazed sequentially (~7–14 days) then rested (~4–6 wks)', 'Prevents overgrazing, allows root recovery, interrupts worm/tick lifecycles!'],
            ['Zero-Grazing (Cut-and-Carry)', 'Forage chopped mechanically & fed fresh inside shaded sheds', 'Zero trampling/faecal fouling, highest yield/ha, shields exotic cows from ticks & heat'],
            ['Continuous Grazing', 'One undivided pasture grazed non-stop', 'Low fence cost yet breeds selective overgrazing, weeds, and severe worm re-infection'],
          ],
        },
      },
      {
        title: '2. Overgrazing Danger & Pasture Establishment Steps',
        paragraphs: [
          'Understand what happens when Stocking Rate exceeds Carrying Capacity—and how farmers establish lush grass-legume mixtures:',
        ],
        bullets: [
          {
            label: 'Consequences of Exceeding Carrying Capacity (Overgrazing)',
            detail: 'Palatable species vanish, bare compacted soil cracks and washes into gullies, unpalatable thorny weeds invade, and livestock starve in dry season.',
          },
          {
            label: 'Why Plant Grass + Legume Mixtures Instead of Pure Grass?',
            detail: 'Pure grass pastures drop in crude protein rapidly as stems lignify; mixing Centro or Stylo boosts animal protein intake, keeps dry-season palatability higher, and transfers free Rhizobium nitrogen to the grass!',
          },
          {
            label: 'Reseeding, Controlled Burning & Fertilizer Application',
            detail: 'Reseed bare patches early in rains; apply NPK/manure; use controlled early dry-season burning ONLY cautiously to remove tough woody stubble and trigger fresh palatable shoots—never late wild bushfires!',
          },
        ],
      },
      {
        title: '3. Watch Out for Stocking Rate vs Carrying Capacity!',
        paragraphs: [
          'Exams frequently swap these two pasture-management metrics:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Stocking Rate > Carrying Capacity = Overgrazing!',
          body: '• CARRYING CAPACITY = Safe sustainable ceiling (e.g., this 10-ha savanna paddock can support 15 cattle safely all year).\n• STOCKING RATE = Actual herd put on the land (e.g., putting 30 cattle there = OVERSTOCKED → overgrazing & erosion; putting 5 cattle = UNDERSTOCKED → overgrown rank fibrous grass)!',
        },
      },
    ],
    examTraps: [
      'Stocking Rate is the ACTUAL animals/hectare currently placed; Carrying Capacity is the MAXIMUM sustainable animals/hectare without pasture degradation.',
      'Elephant grass (Pennisetum purpureum) and Guinea grass (Panicum maximum) are GRASSES (Gramineae/Poaceae), whereas Centrosema and Stylosanthes are LEGUMES (Fabaceae)—never list Stylo as a grass!',
      'Rotational grazing reduces gastro-intestinal roundworm and tick burdens cleanly because resting a paddock for 4–6 weeks starves infective parasite larvae under sunlight.',
    ],
    recap: [
      'Productive tropical pastures blend high-yield grasses (Guinea, Elephant, Giant Star) with N-fixing legumes (Centro, Stylo, Puero).',
      'Carrying capacity marks safe sustainable stocking limits; exceeding it triggers overgrazing, weed invasion, and erosion.',
      'Rotational paddock grazing and Zero-Grazing (Cut-and-Carry) boost forage yield, break parasite cycles, and protect exotic breeds.',
      'Proper weeding, fertilizer/manure, reseeding, and dry-season hay/silage conservation sustain year-round weight gain.',
    ],
    quiz: [
      {
        id: '9-2-3-q1',
        question: 'If a 5-hectare pasture has a Carrying Capacity of 2 cattle per hectare, what happens if a grazier maintains a Stocking Rate of 6 cattle per hectare continuously?',
        options: [
          'Understocking with rank overgrown weeds',
          'Severe overgrazing, loss of palatable grasses, soil compaction, and accelerated erosion',
          'Rapid grass regrowth doubling daily',
          'Automatic nitrogen fixation',
        ],
        correctIndex: 1,
        explanation: 'Stocking above carrying capacity strips leaf recovery reserves and degrades soil cover.',
      },
      {
        id: '9-2-3-q2',
        question: 'Which pair consists of one tropical Forage GRASS and one Forage LEGUME ideal for mixed grazing pastures?',
        options: [
          'Panicum maximum (Guinea grass) + Centrosema pubescens (Centro)',
          'Stylosanthes + Leucaena',
          'Imperata cylindrica + Pennisetum purpureum',
          'Maize + Sorghum',
        ],
        correctIndex: 0,
        explanation: 'Guinea grass provides energy bulk while leguminous Centro adds crude protein and fixes nitrogen.',
      },
      {
        id: '9-2-3-q3',
        question: 'How does Rotational Grazing across fenced paddocks naturally reduce roundworm and tick infestations without extra drugs?',
        options: [
          'Fences crush worms mechanically',
          'Resting grazed paddocks for several weeks exposes hatched larvae/ticks to sunlight and starvation without hosts before animals return',
          'Animals stop eating grass in paddocks',
          'Ticks drown in dry dust',
        ],
        correctIndex: 1,
        explanation: 'Breaking host contact during the rest interval slashes infective larval survival on pasture.',
      },
      {
        id: '9-2-3-q4',
        question: 'What is "Zero-Grazing" (Cut-and-Carry)?',
        options: [
          'Starving livestock completely',
          'Harvesting and chopping pasture grass/legumes mechanically to feed housed animals inside shaded troughs without letting hooves trample the pasture',
          'Grazing cattle at midnight only',
          'Burning all grass before planting',
        ],
        correctIndex: 1,
        explanation: 'Zero-grazing eliminates hoof compaction/fouling and shields high-grade dairy cows from heat and pasture ticks.',
      },
      {
        id: '9-2-3-q5',
        question: 'Why do pasture agronomists intentionally seed legumes like Stylosanthes gracilis alongside grasses?',
        options: [
          'Legumes make grass poisonous to goats',
          'Legumes raise forage crude protein quality and supply biological Rhizobium nitrogen to companion grasses',
          'Legumes prevent photosynthesis',
          'Legumes replace water completely',
        ],
        correctIndex: 1,
        explanation: 'Grass-legume mixtures deliver balanced protein+energy diets while cutting nitrogen fertilizer costs.',
      },
      {
        id: '9-2-3-q6',
        question: 'Which term defines the maximum number of livestock units a given pasture area can support sustainably year-round without degrading vegetation or soil?',
        options: [
          'Stocking Rate',
          'Carrying Capacity',
          'Feed Conversion Ratio',
          'Dressing Percentage',
        ],
        correctIndex: 1,
        explanation: 'Carrying capacity is the ecological limit; stocking rate is what the farmer actually puts on the field.',
      },
      {
        id: '9-2-3-q7',
        question: 'Which grass species is tall, cane-like, fast-yielding, and prized especially for high-tonnage Zero-Grazing and Silage chopping?',
        options: [
          'Elephant grass (Pennisetum purpureum)',
          'Carpet grass',
          'Centrosema',
          'Tridax',
        ],
        correctIndex: 0,
        explanation: 'Elephant/Napier grass produces huge biomass ideal for chopped cut-and-carry dairy feeding and silage.',
      },
      {
        id: '9-2-3-q8',
        question: 'What risk occurs if a pasture is drastically UNDERSTOCKED (too few cattle on lush rapid grass)?',
        options: [
          'Bare eroded gullies immediately',
          'Spotty selective grazing where ignored grass grows tall, fibrous, stemmy, and low in digestibility',
          'Soil loses all organic humus',
          'Animals gain weight uncontrollably fast',
        ],
        correctIndex: 1,
        explanation: 'Too few animals leave excess ungrazed patches to mature into coarse unpalatable lignin.',
      },
    ],
  },
  {
    topicId: '9-2-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Animal Health & Biosecurity',
        definition:
          'A state of optimal physiological, anatomical, and behavioural soundness where livestock grow, reproduce, and produce efficiently without pain or pathology; Biosecurity blocks pathogen entry/spread via quarantine, footbaths, sanitation, and visitor limits.',
      },
      {
        term: 'Quarantine vs Isolation',
        definition:
          'Quarantine segregates newly purchased healthy-looking animals at the farm boundary for 2–4 weeks BEFORE mixing with the main herd (catching hidden incubating diseases!); Isolation removes an already visibly SICK animal away from healthy pen-mates immediately.',
      },
      {
        term: 'Vaccination vs Drenching vs Dipping',
        definition:
          'Vaccination stimulates active immunity BEFORE infection (strictly preventive—never cures already dying birds!); Drenching gives oral liquid dewormers down the throat; Dipping/Spraying immerses cattle/sheep in acaricide solution to kill external ticks and lice.',
      },
    ],
    bigIdea:
      'Spend ₦50 on Newcastle vaccine today or lose ₦5,000,000 worth of dead chickens next month! Prevention ALWAYS beats cure in livestock! Two golden biosecurity twins never mix up: QUARANTINE = locking NEW healthy-looking arrivals apart for 2–4 weeks in case they are silently incubating a plague; ISOLATION = pulling an already SICK animal out immediately so it doesn’t cough pathogens onto healthy pen-mates! Remember too: NEVER vaccinate an already sick flock—vaccines protect HEALTHY animals BEFORE outbreaks hit!',
    sections: [
      {
        title: '1. Signs of Good Health vs Disease & Routine Biosecurity Tools',
        paragraphs: [
          'Spot subtle early warning signs during morning pen walks before losses spiral:',
        ],
        table: {
          headers: ['Assessment Check', 'Healthy Animal Sign', 'Sick / Distressed Animal Sign'],
          rows: [
            ['Appetite & Cud Chewing', 'Rushes eagerly to trough; cattle/goats chew cud calmly while resting', 'Loss of appetite (anorexia), stops chewing cud, drops head'],
            ['Eyes, Coat & Droppings', 'Bright alert eyes, sleek glossy coat/feathers, firm normal dung', 'Dull sunken/watery eyes, ruffled raised feathers, watery/bloody diarrhoea'],
            ['Posture & Gait', 'Stands alert on all four feet smoothly', 'Huddled apart in pen corners, drooping wings, lameness, arched back'],
            ['Quarantine vs Isolation', 'Quarantine: holds NEW incoming purchases (~14–28 days)', 'Isolation: removes visibly SICK herd members immediately to sickbay'],
          ],
        },
      },
      {
        title: '2. Drug Administration Routes & Preventive Herd Programmes',
        paragraphs: [
          'Know exact livestock treatment routes and why cold-chain handling matters:',
        ],
        bullets: [
          {
            label: 'Key Medication Routes',
            detail: 'Oral/Water (mass poultry Newcastle Lasota/Gumboro vaccines via chlorine-free water!), Drenching (dosing gun for liquid dewormers in sheep/cattle), Intramuscular/Subcutaneous Injection (antibiotics, Iron-dextran, Fowl Pox wing-web stab), and Topical Dipping/Spray Race (acaricides for ticks/mange).',
          },
          {
            label: 'Vaccine Cold-Chain Discipline',
            detail: 'Live poultry vaccines (Lasota, Gumboro) die rapidly in hot sunlight or chlorinated tap water! Keep flasks cold (2–8°C), mix with non-chlorinated water + powdered skim milk stabilizer, and finish within 2 hours after starving birds lightly of water beforehand!',
          },
          {
            label: 'All-In, All-Out Poultry Policy',
            detail: 'Raising ONE single age group per building and cleaning/resting the empty house 2 weeks between flocks breaks multi-age pathogen buildup!',
          },
        ],
      },
      {
        title: '3. Watch Out for Quarantine vs Isolation & Chlorine Killing Vaccines!',
        paragraphs: [
          'Two sharp Livestock Health practical details you will see repeatedly:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Never Mix Live Poultry Vaccines in Chlorinated Tap Water!',
          body: '• QUARANTINE = new arrivals BEFORE entering herd; ISOLATION = sick animals REMOVED from herd; CULLING = permanently removing/slaughtering incurably sick or unproductive stock!\n• Chlorine inside treated city tap water kills live attenuated viruses in Lasota/Gumboro drinking vaccines within minutes! Always use clean non-chlorinated borehole/rain water or neutralize chlorine with a pinch of powdered skim milk first!',
        },
      },
    ],
    examTraps: [
      'Vaccination provides PROPHYLACTIC (preventive) immunity to HEALTHY animals—administering a live vaccine to already sick animals worsens stress and fails to cure active disease.',
      'Quarantine applies to NEW incoming purchases before herd entry; Isolation applies to EXISTING animals showing clinical illness.',
      'Culling removes genetically weak, chronically diseased, or non-laying animals cleanly to safeguard herd profit and biosecurity.',
    ],
    recap: [
      'Daily observation of appetite, droppings, eyes, posture, and coat catches livestock illness early.',
      'Quarantine screens new arrivals for 2–4 weeks; Isolation separates sick members immediately; Culling eliminates unprofitable/incurable stock.',
      'Preventive vaccination, periodic deworming (drenching), tick dipping, footbaths, and All-In/All-Out rest periods beat costly emergency cures.',
      'Live drinking vaccines demand cold-chain preservation and non-chlorinated water.',
    ],
    quiz: [
      {
        id: '9-2-4-q1',
        question: 'What is the exact operational difference between "Quarantine" and "Isolation" on a livestock farm?',
        options: [
          'Quarantine kills sick goats; isolation breeds cattle',
          'Quarantine separates newly purchased animals for observation before joining the herd; Isolation separates already visibly sick herd members away from healthy stock',
          'Both describe weighing pigs weekly',
          'Isolation happens only at international seaports',
        ],
        correctIndex: 1,
        explanation: 'Quarantine screens incoming stock for incubating diseases; Isolation contains active outbreaks inside the herd.',
      },
      {
        id: '9-2-4-q2',
        question: 'Why must poultry farmers NEVER mix live Newcastle (Lasota) or Gumboro drinking-water vaccines directly into freshly chlorinated municipal tap water?',
        options: [
          'Chlorine turns feathers blue',
          'Chlorine disinfectant rapidly kills the live attenuated vaccine virus, leaving birds completely unprotected',
          'Tap water dissolves plastic drinkers',
          'Chicks refuse cool water',
        ],
        correctIndex: 1,
        explanation: 'Chlorine inactivates live viral vaccines unless neutralized (e.g., with skim milk) or replaced with clean borehole/rain water.',
      },
      {
        id: '9-2-4-q3',
        question: 'Which early clinical behavioural sign warns a cattle stockman immediately during morning observation that a cow may be sick?',
        options: [
          'Calmly chewing cud in shade',
          'Refusing feed, standing hunched apart from the herd, dull sunken eyes, and cessation of cud chewing',
          'Sleek shiny coat and lively ears',
          'Brisk walking toward water',
        ],
        correctIndex: 1,
        explanation: 'Loss of appetite, isolation from herd mates, and stopped rumination signal early illness.',
      },
      {
        id: '9-2-4-q4',
        question: 'What is "Drenching" in sheep, goat, and cattle management?',
        options: [
          'Hosing mud off barn floors',
          'Administering measured liquid medication (usually anthelmintic dewormer) orally down an animal’s throat using a dosing gun or bottle',
          'Cutting overgrown hooves',
          'Applying ear tags',
        ],
        correctIndex: 1,
        explanation: 'Drenching delivers exact oral liquid doses safely to internal worm-burdened ruminants.',
      },
      {
        id: '9-2-4-q5',
        question: 'Why does running an "All-In, All-Out" poultry house policy cut recurring respiratory outbreaks dramatically?',
        options: [
          'It eliminates feed costs',
          'All birds leave together so the pen can be thoroughly washed, disinfected, and rested empty to break continuous pathogen cycles',
          'Older birds teach younger chicks to eat mash',
          'It doubles daily egg size immediately',
        ],
        correctIndex: 1,
        explanation: 'Multi-age sheds let recovered older carriers keep infecting newly arrived chicks.',
      },
      {
        id: '9-2-4-q6',
        question: 'What happens if a farmer waits until half the poultry flock is already gasping with Newcastle Disease before buying and administering Newcastle vaccine?',
        options: [
          'The vaccine cures all sick birds instantly like an antibiotic',
          'Vaccines only stimulate preventive immunity in healthy birds over days—giving them during an acute outbreak cannot cure dying birds',
          'Antibiotics replace vaccines forever',
          'Birds lay double eggs immediately',
        ],
        correctIndex: 1,
        explanation: 'Vaccination is preventive (prophylactic), never a rapid cure once viral pathology takes hold.',
      },
      {
        id: '9-2-4-q7',
        question: 'What is "Culling" in profitable livestock production?',
        options: [
          'Feeding extra concentrates before mating',
          'Permanently removing unproductive, chronically ill, crippled, or aged animals from the breeding/laying flock',
          'Dipping sheep in acaricide',
          'Storing bull semen in nitrogen',
        ],
        correctIndex: 1,
        explanation: 'Culling stops non-producing animals from eating expensive feed and spreading chronic infections.',
      },
      {
        id: '9-2-4-q8',
        question: 'Which practical routine kills external blood-sucking ticks and mange mites across large cattle herds?',
        options: [
          'Oral vitamin C tablets',
          'Regular passage through an acaricide Dip tank or Spray race',
          'Wing-web pox vaccination',
          'Clamping rubber elastrator rings',
        ],
        correctIndex: 1,
        explanation: 'Acaricide dipping or spraying coats skin and folds where ticks attach.',
      },
    ],
  },
  {
    topicId: '9-2-5',
    readMinutes: 11,
    definitions: [
      {
        term: 'Infectious Animal Pathogens (Viral, Bacterial, Protozoan, Fungal)',
        definition:
          'Viruses (Newcastle Disease, Gumboro/IBD, Foot-and-Mouth Disease, PPR "Kata" in goats, African Swine Fever — NO antibiotic cure!); Bacteria (Anthrax, Brucellosis, Mastitis, Fowl Typhoid, Contagious Bovine Pleuropneumonia — CBPP); Protozoa (Trypanosomiasis/Nagana, Coccidiosis, Babesiosis/Redwater); Fungi (Ringworm, Aspergillosis).',
      },
      {
        term: 'Ectoparasites vs Endoparasites',
        definition:
          'Ectoparasites live ON the outer skin/feathers sucking blood or causing itch (Ticks, Lice, Fleas, Mites/Mange, Tsetse flies); Endoparasites live INSIDE body organs/gut stealing nutrients or damaging tissues (Tapeworms Taenia, Roundworms Ascaris, Liver Flukes Fasciola gigantica).',
      },
      {
        term: 'Zoonotic Diseases (Animal → Human Transmission)',
        definition:
          'Dangerous livestock infections communicable to humans—most notably ANTHRAX (Bacillus anthracis — NEVER cut open an anthrax-suspected carcass!), BRUCELLOSIS (undulant fever via raw unpasteurized milk), Bovine Tuberculosis, and Bird Flu / Rabies!',
      },
    ],
    bigIdea:
      'Every WAEC Livestock paper drills TWO killer traps here: Trap #1 — A sheep drops dead suddenly with dark unclotted blood oozing from nose, mouth, and anus (ANTHRAX!): DO NOT OPEN THE CARCASS! Opening it lets oxygen turn Bacillus anthracis into indestructible spores contaminating soil for 50 years—burn or bury deeply intact in quicklime! Trap #2 — LIVER FLUKE (Fasciola gigantica) ALWAYS requires a FRESHWATER SNAIL (Lymnaea) intermediate host in marshy pastures—drain marshes or control snails to break the cycle!',
    sections: [
      {
        title: '1. Top Livestock Viral, Bacterial & Protozoan Diseases (WAEC Core)',
        paragraphs: [
          'Connect every major tropical livestock disease directly to its pathogen, target animal, hallmark sign, and prevention:',
        ],
        table: {
          headers: ['Disease & Pathogen', 'Species & Classic Signs', 'Prevention / Control'],
          rows: [
            ['Newcastle Disease (Virus)', 'Poultry: greenish diarrhoea, gasping, twisted neck (torticollis!), sudden 90%+ death', 'Strict Hitchner B1 / Lasota vaccination + biosecurity (NO drug cure!)'],
            ['Gumboro / IBD (Virus)', '3–6 wk chicks: ruffled feathers, trembling, swollen bursa, high sudden mortality', 'IBD drinking vaccine at ~10–14 & 21 days'],
            ['PPR / "Kata" (Virus)', 'Goats & Sheep: high fever, watery eye/nose crust, mouth sores, foul diarrhoea', 'Annual PPR vaccination (single biggest killer of West African goats!)'],
            ['Anthrax (Bacterium — Zoonotic!)', 'Cattle/Sheep: sudden death + dark tarry unclotted blood from nose/mouth/anus', 'NEVER open carcass! Deep burial (2 m) in quicklime or incineration + annual spore vaccine'],
            ['Brucellosis (Bacterium — Zoonotic!)', 'Cattle/Goats: late-pregnancy abortion storms & retained placenta; raw milk infects humans', 'Test & slaughter reactors, S19 vaccination, PASTEURIZE milk!'],
            ['Coccidiosis & Trypanosomiasis (Protozoa)', 'Coccidia (Eimeria): bloody poultry droppings; Trypanosoma (Tsetse vector): anaemia, emaciation ("Nagana")', 'Coccidiostats + dry litter; Tsetse traps, trypanocides & N’Dama/Muturu breeds'],
          ],
        },
      },
      {
        title: '2. Endoparasite Lifecycles: Liver Fluke vs Tapeworm vs Roundworm',
        paragraphs: [
          'Trace exact intermediate hosts and eradication strategies:',
        ],
        bullets: [
          {
            label: 'Liver Fluke (Fasciola gigantica) — Intermediate Host: Freshwater Snail (Lymnaea)',
            detail: 'Adults live in sheep/cattle bile ducts causing "bottle-jaw" oedema and anaemia. Eggs pass in dung → hatch miracidia in water → infect Lymnaea snails → emerge as cercariae encysting on wet grass! Control: drain swampy pastures, apply copper sulphate molluscicide, drench flukicides.',
          },
          {
            label: 'Beef/Pork Tapeworm (Taenia saginata / Taenia solium)',
            detail: 'Human is definitive host carrying adult worm; cattle/pigs ingest human-faeces contaminated grass becoming intermediate hosts with bladderworms ("measly beef/pork" cysts in muscle!). Control: proper toilets (stop open defecation!), thorough meat inspection & cooking!',
          },
          {
            label: 'Ticks (Boophilus / Amblyomma) — Double Threat!',
            detail: 'Suck huge blood volumes causing anaemia & ruin leather hides with bite holes, PLUS transmit lethal Redwater (Babesiosis) & Heartwater! Control: weekly acaricide dipping/spraying + rotational pasture burning/resting.',
          },
        ],
      },
      {
        title: '3. NEVER Open a Suspected Anthrax Carcass & Check African Swine Fever!',
        paragraphs: [
          'Remember these urgent veterinary rules tested in WAEC essays:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Fatal Mistakes Farmers Make in Outbreaks!',
          body: '• Opening an Anthrax carcass to inspect organs or share meat exposes Bacillus anthracis to air—turning bacteria into soil spores surviving DECADES and killing humans who butcher/eat it!\n• African Swine Fever (ASF) is a devastating PIG VIRUS with near-100% mortality and NO vaccine yet—biosecurity (banning swill containing raw pork scraps, footbaths, zero wild pig entry) is the ONLY shield!',
        },
      },
    ],
    examTraps: [
      'Liver Fluke (Fasciola gigantica) uses a Freshwater Snail (Lymnaea natalensis) as its intermediate host—NOT ticks or tsetse flies!',
      'Twisted neck (torticollis) alongside greenish watery diarrhoea and gasping in unvaccinated chickens is textbook NEWCASTLE DISEASE.',
      'In Tapeworm (Taenia saginata) lifecycles, HUMANS harbour the adult intestinal tapeworm while CATTLE harbour the larval "measly" cysts in muscle meat.',
    ],
    recap: [
      'Viral plagues (Newcastle, Gumboro, PPR, Foot-and-Mouth, African Swine Fever) resist antibiotics and rely on vaccines and strict biosecurity.',
      'Zoonotic bacteria (Anthrax, Brucellosis) endanger humans directly via carcass contact or raw milk.',
      'Protozoa cause Coccidiosis (bloody chicks’ litter) and Trypanosomiasis (tsetse-borne Nagana).',
      'Breaking parasite lifecycles targets intermediate hosts (snails for Liver Fluke, sanitation for Tapeworms, acaricide dips for Ticks).',
    ],
    quiz: [
      {
        id: '9-2-5-q1',
        question: 'A bull collapses and dies suddenly with dark, unclotted tarry blood oozing from its nostrils and anus. What deadly zoonotic disease is suspected, and what must handlers NEVER do?',
        options: [
          'Coccidiosis → give dry mash',
          'Anthrax → NEVER cut open the carcass, because air exposure forms indestructible spores and infects handlers; burn or bury deep with quicklime',
          'Milk fever → inject calcium',
          'Newcastle → vaccinate chicks',
        ],
        correctIndex: 1,
        explanation: 'Opening an anthrax carcass triggers sporulation contaminating soil for decades and risking fatal human anthrax.',
      },
      {
        id: '9-2-5-q2',
        question: 'Which organism serves as the essential intermediate host in the lifecycle of the ruminant Liver Fluke (Fasciola gigantica)?',
        options: [
          'Tsetse fly',
          'Freshwater snail (Lymnaea)',
          'Blue tick',
          'Earthworm',
        ],
        correctIndex: 1,
        explanation: 'Draining wet marshes and controlling Lymnaea snails breaks Liver Fluke transmission cleanly.',
      },
      {
        id: '9-2-5-q3',
        question: 'An unvaccinated poultry flock develops greenish watery diarrhoea, respiratory gasping, twisted necks (torticollis), and rapid mass deaths. Identify the disease and pathogen:',
        options: [
          'Coccidiosis (Protozoa)',
          'Newcastle Disease (Virus)',
          'Aspergillosis (Fungus)',
          'Rickets (Mineral deficiency)',
        ],
        correctIndex: 1,
        explanation: 'Torticollis ("star-gazing" twisted neck) plus greenish diarrhoea and sudden mortality mark Newcastle Disease.',
      },
      {
        id: '9-2-5-q4',
        question: 'How does human open defecation on grazing fields transmit "Measly Beef" (Cysticercus bovis) back to human meat consumers?',
        options: [
          'Ticks carry tapeworms from trees',
          'Cattle graze tapeworm eggs passed in human faeces, forming bladderworm cysts in beef muscle that infect humans eating undercooked meat',
          'Snail eggs bore into hooves',
          'Cattle lay tapeworm eggs in milk',
        ],
        correctIndex: 1,
        explanation: 'Humans act as definitive host for adult Taenia saginata while cattle serve as intermediate larval hosts.',
      },
      {
        id: '9-2-5-q5',
        question: 'Which viral plague causes devastating fever, nasal crusting, mouth sores, and foul diarrhoea—standing as the #1 infectious killer of unvaccinated West African goats?',
        options: [
          'Gumboro',
          'Peste des Petits Ruminants (PPR / "Kata")',
          'African Swine Fever',
          'Mastitis',
        ],
        correctIndex: 1,
        explanation: 'Annual PPR ("Kata") vaccination protects sheep and goats against catastrophic viral pneumonia and enteritis.',
      },
      {
        id: '9-2-5-q6',
        question: 'Why must dairy milk from untested herds always be boiled or pasteurized before human drinking?',
        options: [
          'To add calcium carbonate',
          'To kill zoonotic bacteria such as Brucella abortus (causes undulant fever) and Bovine Tuberculosis',
          'To double fat energy',
          'To remove vitamin A',
        ],
        correctIndex: 1,
        explanation: 'Pasteurization destroys dangerous milk-borne zoonotic pathogens safely.',
      },
      {
        id: '9-2-5-q7',
        question: 'What blood-protozoan disease transmitted by hard ticks causes high fever, anaemia, and dark coffee-coloured urine ("Redwater") in cattle?',
        options: ['Babesiosis (Redwater)', 'Anthrax', 'Foot-and-Mouth', 'PPR'],
        correctIndex: 0,
        explanation: 'Babesia protozoa rupture red blood cells, excreting haemoglobin into dark-red urine.',
      },
      {
        id: '9-2-5-q8',
        question: 'Which parasite pair consists strictly of ECTOPARASITES damaging livestock hides and transmitting blood diseases?',
        options: [
          'Liver fluke and Roundworm',
          'Ticks and Mange Mites',
          'Tapeworm and Coccidia',
          'Ascaris and Hookworm',
        ],
        correctIndex: 1,
        explanation: 'Ticks, mites, lice, and fleas dwell externally on skin and coat, unlike internal gut/liver helminths.',
      },
    ],
  },
];
