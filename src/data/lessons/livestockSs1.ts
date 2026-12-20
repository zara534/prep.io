import { TopicLesson } from './types';

export const LIVESTOCK_SS1: TopicLesson[] = [
  {
    topicId: '9-1-0',
    readMinutes: 9,
    definitions: [
      {
        term: 'Livestock Farming (Animal Husbandry)',
        definition:
          'The scientific breeding, feeding, housing, health care, and marketing of domesticated animals (cattle, sheep, goats, pigs, poultry, rabbits, snails) for human food (meat, milk, eggs), industrial raw materials, farm power, and income.',
      },
      {
        term: 'Livestock Terminology by Age, Sex & Parturition',
        definition:
          'Exact scientific names across species: Cattle (Bull / Cow / Calf; Parturition: Calving), Sheep (Ram / Ewe / Lamb; Lambing), Goat (Buck-Billy / Doe-Nanny / Kid; Kidding), Pig (Boar / Sow / Piglet; Farrowing), Poultry (Cock / Hen / Chick; Hatching), Rabbit (Buck / Doe / Kit-Kitten; Kindling).',
      },
      {
        term: 'Integrated Crop–Livestock Synergy',
        definition:
          'Two-way biological partnership where livestock convert inedible crop stover, chaff, and agro-byproducts (brewers’ spent grain, rice bran, cassava peels) into high-biological-value protein while returning nitrogen-rich manure to crops.',
      },
    ],
    bigIdea:
      'Why does WAEC Animal Husbandry start with exact animal naming? Because calling a female pig a "cow" or calling goat birth "farrowing" fails practical papers immediately! Master the master grid: Cattle calve; Sheep lamb; Goats kid; Pigs farrow; Rabbits kindle! And appreciate WHY livestock beats simple calorie farming: animals upgrade cheap cellulose grass and rice bran into complete protein (meat, milk, eggs) packed with essential amino acids humans cannot synthesize!',
    sections: [
      {
        title: '1. Complete Livestock Vocabulary & Gestation/Parturition Reference',
        paragraphs: [
          'Memorize exact male, female, young, castrated male, meat name, and birth term for every WAEC/NECO livestock species:',
        ],
        table: {
          headers: ['Species', 'Adult Male / Female', 'Young / Castrated Male', 'Birth (Parturition) & Meat Name'],
          rows: [
            ['Cattle (Bos)', 'Bull / Cow', 'Calf / Steer (Bullock)', 'Calving (Gestation ~283 days) · Beef / Veal'],
            ['Sheep (Ovis aries)', 'Ram / Ewe', 'Lamb / Wether', 'Lambing (~150 days) · Mutton / Lamb'],
            ['Goat (Capra hircus)', 'Buck (Billy) / Doe (Nanny)', 'Kid / Wether', 'Kidding (~150 days) · Chevon (Goat meat)'],
            ['Pig (Sus scrofa)', 'Boar / Sow (Gilt = young female)', 'Piglet / Barrow (Hog)', 'Farrowing (~114 days: 3m 3w 3d!) · Pork / Bacon'],
            ['Rabbit (Oryctolagus)', 'Buck / Doe', 'Kit (Kitten) / Lapin', 'Kindling (~30–32 days) · Rabbit meat'],
          ],
        },
      },
      {
        title: '2. Economic Importance & Challenges of West African Livestock',
        paragraphs: [
          'Connect livestock farming to household nutrition, national GDP, and structural bottlenecks:',
        ],
        bullets: [
          {
            label: 'Five Contributions Beyond Meat, Milk & Eggs',
            detail: '1) Draft animal traction (White Fulani bulls pulling ridgers in northern Nigeria); 2) Organic dung & poultry droppings fertilizing crops + fish ponds; 3) Industrial Hides/Leather, Wool, Bone meal & Feathers; 4) Rural bank/savings buffer sold for school fees; 5) Biogas methane fuel from slurry.',
          },
          {
            label: 'Key Bottlenecks Facing Nigerian Livestock',
            detail: 'Dry-season forage scarcity (forcing Fulani nomadic transhumance conflicts!), expensive maize/soybean concentrates (70% of poultry cost!), tsetse flies, endemic Newcastle/PPR plagues, and weak cold-chain abattoirs.',
          },
        ],
      },
      {
        title: '3. Remember Pig Gestation ("3 Months, 3 Weeks, 3 Days") & "Chevon"!',
        paragraphs: [
          'These two livestock facts appear effortlessly in almost every WAEC objective test:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Easy Livestock Numbers & Meat Names!',
          body: '• Pig Gestation: "3 Months + 3 Weeks + 3 Days" ≈ 114 days!\n• Sheep & Goat Gestation: ~150 days (~5 months).\n• Cattle Gestation: ~280–283 days (~9 months, like humans!).\n• Meat Names: Cattle = Beef; Adult Sheep = Mutton; Goat = CHEVON; Pig = Pork!',
        },
      },
    ],
    examTraps: [
      'Goat meat is scientifically called CHEVON (NOT mutton—mutton belongs strictly to adult SHEEP!).',
      'A "Gilt" is a young female pig that has NOT yet farrowed her first litter; once she farrows, she becomes a "Sow." Similarly, a young uncalved cow is a "Heifer."',
      'A castrated bull is a Steer (or Bullock); a castrated pig is a Barrow; a castrated sheep/goat is a Wether; a castrated rooster is a Capon.',
    ],
    recap: [
      'Livestock farming raises cattle, sheep, goats, pigs, poultry, rabbits, and snails scientifically for protein, raw materials, manure, and draft power.',
      'Master exact breeding/birth terms: Calving (cattle), Lambing (sheep), Kidding (goats), Farrowing (pigs, 114 days), and Kindling (rabbits, 31 days).',
      'Castrated males include Steer (cattle), Wether (sheep/goat), Barrow (pig), and Capon (fowl).',
      'High feed costs, dry-season pasture scarcity, diseases, and poor cold storage remain major Nigerian constraints.',
    ],
    quiz: [
      {
        id: '9-1-0-q1',
        question: 'Which term correctly names goat meat versus adult sheep meat in livestock science?',
        options: [
          'Pork for goat; Veal for sheep',
          'Chevon for goat; Mutton for adult sheep',
          'Mutton for goat; Chevon for cattle',
          'Bacon for goat; Beef for sheep',
        ],
        correctIndex: 1,
        explanation: 'Chevon = goat meat; Mutton = adult sheep meat; Pork = pig meat; Beef = adult cattle meat.',
      },
      {
        id: '9-1-0-q2',
        question: 'What is the approximate gestation period of a pregnant Sow (pig), famously recalled as "3 months, 3 weeks, and 3 days"?',
        options: ['31 days', '114 days', '150 days', '283 days'],
        correctIndex: 1,
        explanation: '3 months (90) + 21 + 3 = ~114 days from fertile mating to farrowing.',
      },
      {
        id: '9-1-0-q3',
        question: 'What is a young female pig that has NOT yet given birth (farrowed) called, and what is the process of pig birth called?',
        options: [
          'Heifer; Calving',
          'Gilt; Farrowing',
          'Ewe; Lambing',
          'Doe; Kindling',
        ],
        correctIndex: 1,
        explanation: 'A young un-farrowed female pig is a Gilt; pig birth is Farrowing.',
      },
      {
        id: '9-1-0-q4',
        question: 'Which row correctly matches castrated male terms across Cattle, Pig, and Poultry?',
        options: [
          'Barrow, Wether, Capon',
          'Steer (Bullock), Barrow, Capon',
          'Boar, Ram, Cock',
          'Capon, Buck, Steer',
        ],
        correctIndex: 1,
        explanation: 'Steer = castrated bull; Barrow = castrated boar; Capon = castrated cockerel; Wether = castrated ram/buck.',
      },
      {
        id: '9-1-0-q5',
        question: 'What is the act of giving birth in Rabbits called?',
        options: ['Farrowing', 'Kindling', 'Kidding', 'Hatching'],
        correctIndex: 1,
        explanation: 'Does give birth to blind hairless kits (~30–32 days gestation) in a process called Kindling.',
      },
      {
        id: '9-1-0-q6',
        question: 'Which factor represents the single largest recurring cost (typically 65–75% of total expenses) in intensive poultry and pig production?',
        options: [
          'Ear-tagging pliers',
          'Compounded concentrate feeds (maize, soybean meal, premixes)',
          'Drinking water buckets',
          'Deworming tablets',
        ],
        correctIndex: 1,
        explanation: 'Because pigs and poultry compete with humans for maize and soybeans, feed constitutes ~70% of recurring expenditure.',
      },
      {
        id: '9-1-0-q7',
        question: 'How do livestock enterprises improve crop yield directly on an integrated mixed farm?',
        options: [
          'By trampling newly sprouted maize daily',
          'By recycling crop residues/peels into meat while returning nutrient-dense organic manure to crop fields',
          'By burning savanna pastures every month',
          'By eliminating soil earthworms',
        ],
        correctIndex: 1,
        explanation: 'Crop–livestock integration closes nutrient loops, lowering commercial NPK expenses and spoilage waste.',
      },
      {
        id: '9-1-0-q8',
        question: 'What term describes a young female cow before she has given birth to her first calf?',
        options: ['Cow', 'Heifer', 'Gilt', 'Ewe'],
        correctIndex: 1,
        explanation: 'A Heifer becomes a Cow after her first calving.',
      },
    ],
  },
  {
    topicId: '9-1-1',
    readMinutes: 9,
    diagramId: 'ruminant-digestion-lab',
    definitions: [
      {
        term: 'Classification by Digestive System (Polygastric Ruminants vs Monogastrics vs Pseudo-Ruminants)',
        definition:
          'Ruminants / Polygastrics have 4-chamber stomachs & regurgitate cud (cattle, sheep, goats); Monogastric Non-Ruminants have 1 simple stomach (pigs, poultry); Pseudo-Ruminants / Hindgut Fermenters have a single stomach PLUS a massive cellulose-fermenting caecum (rabbits, horses, grasscutters).',
      },
      {
        term: 'Classification by Zoological Class & Purpose',
        definition:
          'Mammals (viviparous milk-feeders: cattle, sheep, goats, pigs, rabbits) vs Aves / Birds (oviparous feathered: chicken, turkey, guinea fowl, duck) vs Molluscs (snails: Archachatina marginata). By Purpose: Beef, Dairy, Dual-purpose, Layer, Broiler, Wool/Pelt.',
      },
      {
        term: 'Coprophagy (Caecotrophy in Rabbits)',
        definition:
          'The natural, healthy habit of rabbits re-ingesting soft nutrient-rich caecal pellets directly from the anus at night to absorb microbial B-vitamins and amino acids synthesized in the hindgut caecum!',
      },
    ],
    bigIdea:
      'Everyone knows Ruminants (cows/sheep/goats) vs Monogastrics (pigs/chickens)—but look at the RABBIT! A rabbit does NOT have 4 stomach chambers, YET it thrives eating grass, sweet-potato vines, and Tridax procumbens! How? It is a Hindgut / Pseudo-Ruminant fermenter! Bacteria inside its huge CAECUM ferment grass fibre AFTER the simple stomach—and because small intestine absorption already passed, the rabbit eats soft morning caecotrophes ("night faeces") to capture those fresh B-vitamins and microbial proteins!',
    sections: [
      {
        title: '1. Four Physiological & Economic Classifications of Livestock',
        paragraphs: [
          'Use the Digestive System Explorer above and compare digestive, biological, and production groupings:',
        ],
        table: {
          headers: ['Classification Criterion', 'Categories', 'Farm Examples & Signature Trait'],
          rows: [
            ['Digestive Anatomy', '1. Ruminants (Polygastric)\n2. Monogastrics (Simple)\n3. Hindgut / Pseudo-Ruminants', '1. Cattle, Sheep, Goats (4 chambers, chew cud)\n2. Pigs, Chickens (1 stomach; low cellulose)\n3. Rabbits, Horses (1 stomach + giant caecum!)'],
            ['Production Purpose (Cattle)', 'Beef vs Dairy vs Dual-purpose vs Draft', 'Beef (Ndama, Sokoto Gudali); Dairy (Holstein Friesian); Dual (White Fulani / Bunaji)'],
            ['Production Purpose (Poultry)', 'Broilers (meat in 6–8 wks) vs Layers (eggs) vs Dual-purpose', 'Broiler (Arbor Acres/Cobb); Layer (Isa Brown/Leghorn); Dual (Rhode Island Red/Noiler)'],
            ['Zoological Group', 'Mammals · Aves (Birds) · Gastropods/Insects', 'Mammals (milk); Birds (feathers/eggs); African Giant Snail (Archachatina); Honeybee'],
          ],
        },
      },
      {
        title: '2. Distinguishing Ruminants vs Non-Ruminants in Feeding Strategy',
        paragraphs: [
          'Notice how classification directly dictates what feed a farmer can affordably offer:',
        ],
        bullets: [
          {
            label: 'Ruminants Convert Non-Protein Nitrogen (NPN) & Cellulose',
            detail: 'Rumen microbes synthesize ALL essential amino acids even from cheap fibrous hay plus trace urea/ammonia—zero competition with humans for maize grain on extensive pasture!',
          },
          {
            label: 'Non-Ruminants Require High-Quality Pre-Formed Protein & Vitamins',
            detail: 'Pigs and broilers cannot digest high-fibre grass or utilize urea efficiently; they require balanced maize/soybean/fishmeal concentrates rich in lysine, methionine, and vitamins.',
          },
        ],
      },
      {
        title: '3. Watch Out for "Pseudo-Ruminants" (Camels & Rabbits/Horses)!',
        paragraphs: [
          'Keep this crisp textbook classification clear:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Do Rabbits or Pigs Chew the Cud?',
          body: '• NO! Pigs are strict MONOGASTRICS (simple single stomach, cannot ferment raw grass well).\n• Rabbits and Horses are HINDGUT FERMENTERS (single stomach + large cellulose-digesting caecum; rabbits perform caecotrophy/coprophagy, NOT cud-chewing!).\n• Only Cattle, Sheep, Goats (and wild deer/antelope/giraffes) are TRUE 4-chamber RUMINANTS!',
        },
      },
    ],
    examTraps: [
      'A Camel has a 3-chamber stomach (lacks distinct Omasum) and chews cud as a functional "pseudo-ruminant," whereas Cattle, Sheep, and Goats are true 4-chamber ruminants.',
      'Coprophagy (eating soft nocturnal caecal pellets—caecotrophes) is completely normal and essential nutrition in healthy RABBITS—NOT a disease symptom!',
      'Snails (Archachatina marginata / Achatina achatina) are hermaphrodite Gastropod molluscs classified under non-conventional micro-livestock.',
    ],
    recap: [
      'Livestock classify by digestive anatomy (Ruminant, Monogastric, Hindgut Fermenter), zoology (Mammal, Avian, Mollusc), and economic purpose.',
      'True ruminants (cattle, sheep, goats) possess 4 chambers enabling microbial cellulose digestion and cud chewing.',
      'Monogastrics (pigs, poultry) need low-fibre energy/protein concentrates; rabbits ferment forage in an enlarged caecum via coprophagy.',
      'Classification guides farmers on feed selection, housing, and breeding objectives.',
    ],
    quiz: [
      {
        id: '9-1-1-q1',
        question: 'Which set contains ONLY true 4-chambered Ruminants capable of microbial cellulose fermentation and chewing the cud?',
        options: [
          'Pig, Rabbit, Chicken',
          'Cattle, Sheep, Goat',
          'Horse, Pig, Duck',
          'Snail, Rabbit, Catfish',
        ],
        correctIndex: 1,
        explanation: 'Cattle, sheep, and goats possess Rumen, Reticulum, Omasum, and Abomasum for rumination.',
      },
      {
        id: '9-1-1-q2',
        question: 'Why do healthy Rabbits swallow soft moist caecal pellets ("caecotrophes") directly from their anus at night (Coprophagy)?',
        options: [
          'Because rabbits lack digestive enzymes completely',
          'To recover essential microbial proteins and B/K vitamins synthesized inside their enlarged hindgut caecum after stomach/small-intestine passage',
          'Out of mineral poisoning',
          'Because rabbits have four stomachs',
        ],
        correctIndex: 1,
        explanation: 'Hindgut caecal fermentation occurs downstream of primary absorption, so caecotrophy captures those vitamins and amino acids.',
      },
      {
        id: '9-1-1-q3',
        question: 'Which poultry breed type is bred specifically for rapid 6–8 week meat gain rather than sustained egg laying?',
        options: ['Layer (e.g., Isa Brown)', 'Broiler (e.g., Cobb / Arbor Acres)', 'Guineafowl', 'Muscovy drake'],
        correctIndex: 1,
        explanation: 'Broilers are fast-growing meat chickens; Layers are light-bodied prolific egg producers.',
      },
      {
        id: '9-1-1-q4',
        question: 'Why can cattle survive on fibrous dry pasture plus small trace urea, whereas pigs lose weight on high-fibre grass?',
        options: [
          'Pigs dislike green leaves only',
          'Rumen bacteria inside cattle secrete cellulase to break cellulose and synthesize amino acids, which pigs’ single simple stomach lacks',
          'Cattle have shorter intestines',
          'Pigs chew cud slowly',
        ],
        correctIndex: 1,
        explanation: 'Symbiotic rumen microbes supply cellulase and microbial protein; pigs depend on pre-formed concentrated starch and protein.',
      },
      {
        id: '9-1-1-q5',
        question: 'How is the African Giant Land Snail (Archachatina marginata) classified zoologically and in agribusiness?',
        options: [
          'Ruminant mammal',
          'Hermaphrodite gastropod mollusc (micro-livestock)',
          'Avian poultry',
          'Monogastric primate',
        ],
        correctIndex: 1,
        explanation: 'Snails belong to Phylum Mollusca (Class Gastropoda) and represent profitable low-noise micro-livestock.',
      },
      {
        id: '9-1-1-q6',
        question: 'Which Nigerian cattle breed is classically considered "Dual-Purpose" (good milk yield plus solid beef conformation)?',
        options: [
          'White Fulani (Bunaji)',
          'Arbor Acres',
          'Large White',
          'New Zealand White',
        ],
        correctIndex: 0,
        explanation: 'White Fulani (Bunaji) dominates Nigerian milk production alongside reliable carcass beef yields.',
      },
      {
        id: '9-1-1-q7',
        question: 'What term describes animals like the Pig and Domestic Fowl having ONE single non-compartmentalized stomach?',
        options: ['Polygastric ruminants', 'Monogastrics', 'Amphibians', 'Crustaceans'],
        correctIndex: 1,
        explanation: 'Mono ("single") + gastric ("stomach") designates non-ruminants with uncompartmentalized stomachs.',
      },
      {
        id: '9-1-1-q8',
        question: 'Why does poultry nutrition demand strict inclusion of lysine and methionine amino acids compared to adult cows?',
        options: [
          'Cows synthesize amino acids via rumen microbes, whereas poultry depend directly on dietary essential amino acids',
          'Chickens ferment wood pulp in crop',
          'Poultry eggs contain zero protein',
          'Cows are carnivores',
        ],
        correctIndex: 0,
        explanation: 'Monogastrics cannot manufacture essential amino acids de novo and rely entirely on ration balance.',
      },
    ],
  },
  {
    topicId: '9-1-2',
    readMinutes: 10,
    diagramId: 'ruminant-digestion-lab',
    definitions: [
      {
        term: 'Animal Anatomy vs Physiology',
        definition:
          'Anatomy is the structural study of body parts, bones, muscles, and organs; Physiology is the study of how those living organ systems function (digestion, circulation, respiration, excretion, thermoregulation, and reproduction).',
      },
      {
        term: 'Avian Reproductive Tract (Egg Formation Pathway)',
        definition:
          'Single active LEFT ovary releases yolk → Infundibulum (site of fertilization!) → Magnum (thick albumen / egg white!) → Isthmus (shell membranes) → Uterus / Shell Gland (~20 hrs laying down CaCO₃ calcite shell + bloom) → Vagina & Cloaca.',
      },
      {
        term: 'Mammalian Lactation & Endocrine Reflex ("Milk Let-Down")',
        definition:
          'Udder alveoli synthesize milk under Prolactin; calf suckling or quiet milker massage stimulates posterior pituitary Oxytocin release into blood, contracting myoepithelial cells to eject milk down into teat cisterns ("milk let-down"). Adrenaline from fear blocks oxytocin!',
      },
    ],
    bigIdea:
      'Have you ever cracked a hen’s egg and wondered how one tiny yolk gets wrapped in clear egg-white, double parchment membranes, AND a hard calcium shell in just 24–26 hours?! Follow the assembly line inside the hen’s LEFT oviduct: 1) Infundibulum catches the yolk (fertilization happens right here!); 2) Magnum wraps thick protein ALBUMEN; 3) Isthmus weaves the inner/outer MEMBRANES; 4) Uterus/Shell Gland takes 20 hours building the hard CaCO₃ SHELL! Never frighten cows during milking either—Adrenaline shuts down Oxytocin milk let-down instantly!',
    sections: [
      {
        title: '1. Major Organ Systems & Avian Egg Assembly Line',
        paragraphs: [
          'Master exact anatomical structures and physiological jobs across digestive, reproductive, and endocrine systems:',
        ],
        table: {
          headers: ['Organ / Structure', 'Animal Group', 'Exact Physiological Function'],
          rows: [
            ['Infundibulum (Oviduct)', 'Poultry Hen', 'Funnel catching ovulated yolk (~15 min); SOLE site of egg fertilization!'],
            ['Magnum (Longest Section)', 'Poultry Hen', 'Secretes dense ALBUMEN (egg white protein) around yolk (~3 hrs)'],
            ['Isthmus → Uterus (Shell Gland)', 'Poultry Hen', 'Isthmus forms shell membranes (~1.25 hrs); Uterus deposits CaCO₃ shell + pigment (~20 hrs)'],
            ['Alveoli & Teat Cistern', 'Dairy Cow / Goat', 'Secretory epithelial cells make milk (Prolactin); Oxytocin triggers squeeze ("let-down")'],
            ['Oesophageal Groove', 'Young Calves / Lambs', 'Muscular fold shunting milk directly from oesophagus into Abomasum, skipping immature Rumen'],
          ],
        },
      },
      {
        title: '2. Thermoregulation, Circulation & Excretion in Farm Animals',
        paragraphs: [
          'Understand how different farm species keep body temperature steady in hot West African climates:',
        ],
        bullets: [
          {
            label: 'Why Pigs & Poultry Suffer Severe Heat Stress',
            detail: 'Pigs have very few functional sweat glands and thick subcutaneous fat—they wallow in mud/concrete water troughs to cool evaporatively! Chickens have ZERO sweat glands and cool mainly by rapid open-mouth PANTING (which drops blood CO₂ causing respiratory alkalosis and thin-shelled eggs!).',
          },
          {
            label: 'Male & Female Mammalian Reproductive Organs',
            detail: 'Testes sit in external Scrotum ~2–4°C cooler than core body temperature for viable sperm (spermatogenesis)! Epididymis stores/matures sperm; Fallopian tube (oviduct) is fertilization site; Uterus nurtures foetus via placenta.',
          },
        ],
      },
      {
        title: '3. Watch Out for Magnum vs Uterus & Why Only LEFT Ovary Works in Hens!',
        paragraphs: [
          'Check two reliable Animal Husbandry objective traps:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Famous Hen & Cow Anatomy Rules!',
          body: '• In domestic hens, ONLY the LEFT ovary and LEFT oviduct develop functionally (the right side regresses early in embryo life—lightening body weight!).\n• Shell gland = UTERUS (adds CaCO₃ shell), whereas MAGNUM adds egg white (albumen), and INFUNDIBULUM performs fertilization!\n• Adrenaline (fear/rough shouting in milking parlour) constricts udder blood vessels and blocks OXYTOCIN—stopping milk flow ("holding up milk")!',
        },
      },
    ],
    examTraps: [
      'A hen’s egg is fertilized in the INFUNDIBULUM (right at the top of the oviduct BEFORE egg white and shell wrap around it!), NOT inside the uterus/shell gland.',
      'During heat stress, panting hens blow off too much blood CO₂, reducing carbonate (CO₃²⁻) ions needed by the Uterus—producing fragile thin-shelled or shell-less eggs!',
      'In mammals, the Scrotum suspends testes outside the abdominal cavity specifically to keep spermatogenesis ~2–4°C cooler than normal body temperature.',
    ],
    recap: [
      'Digestive anatomy adapts to diet: 4-chamber ruminants digest cellulose, monogastrics digest concentrates, birds use crop + proventriculus + grit-filled gizzard.',
      'Hens assemble eggs sequentially through left ovary → Infundibulum (fertilization) → Magnum (albumen) → Isthmus (membranes) → Uterus (CaCO₃ shell).',
      'Milk production depends on Prolactin, while suckling/quiet handling releases Oxytocin for milk let-down.',
      'Birds and pigs lack abundant sweat glands, making ventilation, shade, and cool water vital against heat stress.',
    ],
    quiz: [
      {
        id: '9-1-2-q1',
        question: 'In a laying hen’s oviduct, which section deposits the dense protein Albumen (egg white) around the yolk?',
        options: ['Infundibulum', 'Magnum', 'Isthmus', 'Cloaca'],
        correctIndex: 1,
        explanation: 'Yolk passes from Infundibulum (fertilization) into the Magnum, where albumen layers form (~3 hours).',
      },
      {
        id: '9-1-2-q2',
        question: 'Why must a dairy milker handle cows calmly and quietly without shouting or beating during milking?',
        options: [
          'Shouting makes cows kick buckets only',
          'Fear releases Adrenaline, which constricts udder blood vessels and blocks Oxytocin—preventing smooth milk let-down',
          'Adrenaline turns milk sour instantly',
          'Quiet rooms make horns shrink',
        ],
        correctIndex: 1,
        explanation: 'Oxytocin contracts alveolar myoepithelial cells to release milk; stress-induced adrenaline inhibits oxytocin delivery.',
      },
      {
        id: '9-1-2-q3',
        question: 'Why does severe afternoon heat stress in poultry houses cause laying hens to produce brittle, thin-shelled eggs?',
        options: [
          'Heat melts calcium carbonate directly inside nests',
          'Rapid panting blows off excessive CO₂, lowering blood bicarbonate/carbonate ions needed by the Uterus (Shell Gland) to build CaCO₃ shells',
          'Hens stop secreting egg white',
          'Gizzard stones dissolve',
        ],
        correctIndex: 1,
        explanation: 'Respiratory alkalosis from prolonged panting depletes carbonate ions essential for eggshell calcification.',
      },
      {
        id: '9-1-2-q4',
        question: 'Which oviduct section is the ONLY place where avian fertilization can succeed before albumen seals the yolk?',
        options: ['Uterus (Shell gland)', 'Vagina', 'Infundibulum', 'Isthmus'],
        correctIndex: 2,
        explanation: 'Sperm ascend to the Infundibulum to fertilize the freshly ovulated ovum prior to albumen deposition.',
      },
      {
        id: '9-1-2-q5',
        question: 'Why are mammalian testes suspended outside the abdomen inside the scrotal sac?',
        options: [
          'To increase urine output',
          'Healthy viable sperm production (spermatogenesis) requires a temperature ~2–4°C cooler than core abdominal body temperature',
          'To digest cellulose faster',
          'To absorb sunlight',
        ],
        correctIndex: 1,
        explanation: 'Internal core heat causes infertility (as seen in bilateral cryptorchidism—undescended testes).',
      },
      {
        id: '9-1-2-q6',
        question: 'Which functional reproductive anatomy is unique to adult female chickens compared to mammals?',
        options: [
          'Birds possess three functional ovaries',
          'Only the LEFT ovary and LEFT oviduct normally develop and produce eggs',
          'Birds have a mammalian placenta',
          'Eggs develop inside the gizzard',
        ],
        correctIndex: 1,
        explanation: 'Avian evolution suppresses the right ovary/oviduct to reduce flight/body mass.',
      },
      {
        id: '9-1-2-q7',
        question: 'Why do intensively housed pigs rely heavily on wallows, concrete misting, or generous shade in tropical farms?',
        options: [
          'Pigs possess thick feathers',
          'Pigs possess sparse functional sweat glands and insulating fat, losing heat poorly without evaporative skin wetting',
          'Mud feeds pigs with cellulose',
          'Water washes away ticks permanently',
        ],
        correctIndex: 1,
        explanation: 'Pigs cannot sweat effectively; mud/water wallowing cools blood through evaporation.',
      },
      {
        id: '9-1-2-q8',
        question: 'Which digestive structure acts as a bypass channel in suckling calves so milk avoids fermenting prematurely in the rumen?',
        options: [
          'Omasum folds',
          'Oesophageal (reticular) groove',
          'Caecum',
          'Infundibulum',
        ],
        correctIndex: 1,
        explanation: 'Suckling reflex closes the oesophageal groove into a tube funneling milk straight to the abomasum.',
      },
    ],
  },
  {
    topicId: '9-1-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Breeding Systems (Inbreeding, Linebreeding, Outbreeding, Crossbreeding, Upgrading)',
        definition:
          'Mating strategies shaping genetic progress: Inbreeding mates closely related stock (fixes uniform traits yet risks recessive defects/inbreeding depression!); Crossbreeding mates two unrelated pure breeds (e.g., Holstein × White Fulani) producing HYBRID VIGOUR / Heterosis!; Upgrading repeatedly backcrosses exotic superior sires onto local dams.',
      },
      {
        term: 'Heat / Oestrus Cycle & Signs of Heat',
        definition:
          'Period of sexual receptivity when a female ovulates and stands for mating (Cow: every ~21 days, heat lasts ~18 hrs; Sow: 21 days; Doe/Ewe: 17–21 days). Signs: standing quietly to be mounted ("standing heat" — surest sign!), clear mucus discharge, swollen red vulva, restlessness/bellowing, drop in milk.',
      },
      {
        term: 'Artificial Insemination (AI)',
        definition:
          'Collecting, diluting, freezing (liquid nitrogen at −196°C), and depositing verified proven bull/boar semen mechanically into an oestrus female’s reproductive tract via an insemination pipette—eliminating dangerous transport of heavy bulls and curbing venereal diseases!',
      },
    ],
    bigIdea:
      'Why does crossing a hardy disease-tolerant Nigerian White Fulani cow with an imported high-milk Friesian bull produce a superstar daughter giving FAR more milk than Mum while surviving tropical heat and ticks FAR better than Dad? That genetic magic is HYBRID VIGOUR (Heterosis)! And with Artificial Insemination (AI) storing frozen Friesian semen straws in liquid nitrogen at −196°C, ONE top progeny-tested bull can father 10,000+ elite calves across 36 states without ever boarding a lorry!',
    sections: [
      {
        title: '1. Famous Indigenous & Exotic Breeds + Breeding Methods',
        paragraphs: [
          'Know key Nigerian indigenous breeds, exotic imports, and when to apply Inbreeding vs Crossbreeding:',
        ],
        table: {
          headers: ['Species / Strategy', 'Notable Indigenous Nigerian Breeds', 'Exotic High-Yield Breeds & Purpose'],
          rows: [
            ['Cattle', 'White Fulani (Bunaji — dual), Sokoto Gudali (beef), Red Bororo, N’Dama & Muturu (trypanotolerant!)', 'Holstein-Friesian & Jersey (dairy); Aberdeen Angus, Brahman, Charolais (beef)'],
            ['Goats & Sheep', 'Goats: West African Dwarf (WAD — trypanotolerant), Red Sokoto/Maradi (fine Morocco leather!), Sahel. Sheep: Yankasa, Uda, Balami, WAD', 'Goats: Boer (meat), Saanen/Toggenburg (milk). Sheep: Merino (fine wool), Suffolk'],
            ['Pigs & Poultry', 'Pigs: Nigerian Local Black. Chickens: Local Yoruba/Fulani/Noiler (dual hardy)', 'Pigs: Large White, Landrace, Duroc, Hampshire. Poultry: Arbor Acres (broiler), Isa Brown / White Leghorn (layer)'],
            ['Inbreeding vs Crossbreeding', 'Inbreeding: mates cousins/siblings/parent-offspring (exposes hidden defects → Inbreeding Depression)', 'Crossbreeding: mates distinct breeds → Hybrid Vigour (Heterosis: faster growth, fertility, survival!)'],
          ],
        },
      },
      {
        title: '2. Oestrus Detection & Artificial Insemination (AI) Workflow',
        paragraphs: [
          'Contrast advantages and practical limitations of Artificial Insemination vs Natural Mating:',
        ],
        bullets: [
          {
            label: 'Surest Sign of True Oestrus ("Standing Heat")',
            detail: 'Restlessness, mounting herd-mates, clear stringy vulval mucus, and swollen red vulva point to approaching heat; STANDING STILL while another animal mounts confirms peak fertility ("AM–PM Rule": spotted in morning → inseminate late afternoon!).',
          },
          {
            label: 'Advantages of Artificial Insemination (AI)',
            detail: '1) One elite proven sire serves thousands of cows safely; 2) Eliminates transporting/maintaining dangerous heavy bulls; 3) Blocks venereal diseases (Brucellosis, Vibriosis, Trichomoniasis); 4) Semen survives decades at −196°C in liquid nitrogen!',
          },
          {
            label: 'Limitations of AI in Developing Regions',
            detail: 'Requires skilled inseminators, cold-chain liquid nitrogen tanks, accurate heat detection (silent heat missed!), and careful hygiene.',
          },
        ],
      },
      {
        title: '3. Watch Out for N’Dama/Muturu vs Red Sokoto Leather & −196°C Liquid Nitrogen!',
        paragraphs: [
          'Lock down these iconic West African breed specialties:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Breed Superstars of West Africa!',
          body: '• TRYPANOTOLERANT (survive southern Tsetse flies!): N’Dama cattle, Muturu cattle, West African Dwarf (WAD) goat & WAD sheep!\n• MOROCCO LEATHER CHAMPION: Red Sokoto (Maradi) goat produces world-famous high-grade shoe/handbag leather!\n• CRYOPRESERVATION TEMP: Frozen bull semen straws are stored in Liquid Nitrogen at −196°C!',
        },
      },
    ],
    examTraps: [
      'Continuous close Inbreeding decreases vigour, fertility, and disease resistance ("Inbreeding Depression") because harmful recessive alleles pair up homozygously; Crossbreeding reverses this via Hybrid Vigour (Heterosis).',
      'Mounting OTHER cows does NOT confirm a cow is in peak standing heat—the cow that STANDS MOTIONLESS to be mounted is the one in true standing oestrus!',
      'Red Sokoto goat is prized globally for fine leather skins (not milk primarily), whereas Saanen and Friesian are premier milk specialists.',
    ],
    recap: [
      'Indigenous breeds (White Fulani, N’Dama, Muturu, WAD, Red Sokoto, Yankasa) contribute tropical hardiness and tsetse tolerance; exotics (Friesian, Large White, Isa Brown) contribute rapid milk/meat/egg yield.',
      'Inbreeding concentrates uniform traits at the risk of depression; Crossbreeding maximizes Heterosis (hybrid vigour).',
      'Accurate oestrus detection ("standing heat") ensures timely natural mating or Artificial Insemination.',
      'AI stores proven semen at −196°C in liquid nitrogen, expanding genetic progress rapidly while blocking venereal spread.',
    ],
    quiz: [
      {
        id: '9-1-3-q1',
        question: 'What beneficial genetic outcome results from crossbreeding a hardy White Fulani cow with an exotic Holstein-Friesian bull?',
        options: [
          'Inbreeding depression',
          'Hybrid vigour (Heterosis)—combining tropical disease/heat tolerance with boosted milk and growth performance',
          'Permanent sterility in all daughters',
          'Loss of pigmentation only',
        ],
        correctIndex: 1,
        explanation: 'Crossbreeding unrelated breeds masks harmful recessives and yields superior heterozygous offspring performance.',
      },
      {
        id: '9-1-3-q2',
        question: 'Which pair of West African cattle breeds is naturally Trypanotolerant—able to survive tsetse-infested rainforest areas better than large Zebu breeds?',
        options: [
          'White Fulani and Holstein',
          'N’Dama and Muturu',
          'Charolais and Brahman',
          'Sokoto Gudali and Jersey',
        ],
        correctIndex: 1,
        explanation: 'Dwarf shorthorn Muturu and humpless N’Dama carry genetic resistance against trypanosomiasis.',
      },
      {
        id: '9-1-3-q3',
        question: 'At what temperature is diluted bull semen preserved long-term inside liquid nitrogen flasks for Artificial Insemination (AI)?',
        options: ['0°C', '−18°C', '−196°C', '+37°C'],
        correctIndex: 2,
        explanation: 'Liquid nitrogen boils at −196°C, halting cellular metabolism indefinitely so semen stays fertile for years.',
      },
      {
        id: '9-1-3-q4',
        question: 'Which observed behaviour provides the most reliable confirmation that a cow is in peak fertile "Standing Heat" (Oestrus)?',
        options: [
          'She sleeps silently all afternoon',
          'She stands calmly and motionless when mounted by herd-mates alongside clear mucus discharge',
          'She refuses drinking water for two days',
          'Her horns shed',
        ],
        correctIndex: 1,
        explanation: 'Standing motionless while mounted indicates peak LH surge and imminent ovulation.',
      },
      {
        id: '9-1-3-q5',
        question: 'Which Nigerian goat breed is internationally famous for producing premium "Morocco Leather" hides alongside good meat?',
        options: ['Saanen', 'Red Sokoto (Maradi)', 'Boer', 'WAD sheep'],
        correctIndex: 1,
        explanation: 'Red Sokoto skins command top export value globally in fine leather goods.',
      },
      {
        id: '9-1-3-q6',
        question: 'What serious genetic risk follows repeated mating of brothers, sisters, or parents with offspring (close Inbreeding)?',
        options: [
          'Instant hybrid vigour',
          'Inbreeding depression—exposure of harmful recessive defects, weak fertility, and high kid/calf mortality',
          'Guaranteed milk doubling',
          'Resistance to all viruses',
        ],
        correctIndex: 1,
        explanation: 'Homozygosity exposes deleterious recessive genes that lower survival and vigour.',
      },
      {
        id: '9-1-3-q7',
        question: 'How does Artificial Insemination improve herd health compared to borrowing a community breeding bull?',
        options: [
          'AI increases fight wounds',
          'AI prevents physical contact between bulls and cows, blocking spread of venereal infections like Brucellosis and Trichomoniasis',
          'AI eliminates oestrus completely',
          'AI turns cattle into sheep',
        ],
        correctIndex: 1,
        explanation: 'Disease-screened semen straws halt reproductive transmission across farms.',
      },
      {
        id: '9-1-3-q8',
        question: 'Which exotic pig breed is renowned for fast growth, large litters, and lean bacon/pork production across commercial Nigerian piggeries?',
        options: [
          'Large White (Yorkshire) / Landrace',
          'Yankasa',
          'White Fulani',
          'Isa Brown',
        ],
        correctIndex: 0,
        explanation: 'Large White, Landrace, and Duroc dominate intensive commercial pig crossbreeding programmes.',
      },
    ],
  },
];
