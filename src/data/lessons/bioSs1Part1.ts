import { TopicLesson } from './types';

export const BIO_SS1_PART_1: TopicLesson[] = [
  {
    topicId: '0-1-0',
    readMinutes: 8,
    diagramId: 'scientific-method',
    definitions: [
      {
        term: 'Biology',
        definition:
          'Biology is the scientific study of living organisms — their origin, external morphology, internal structure (anatomy), life processes (physiology), heredity, and interactions with their environment.',
      },
      {
        term: 'Hypothesis',
        definition:
          'A tentative, testable explanation or educated prediction put forward to account for an observed phenomenon before experimental testing.',
      },
      {
        term: 'Control Experiment',
        definition:
          'A parallel experimental setup identical to the test experiment in every factor except the single independent variable being investigated, used as a baseline for comparison.',
      },
      {
        term: 'Scientific Theory vs Law',
        definition:
          'A Theory is a well-tested explanation supported by extensive repeated evidence (e.g. Cell Theory); a Scientific Law is a universal statement describing a consistent natural pattern under stated conditions (e.g. Mendel’s First Law).',
      },
    ],
    bigIdea:
      'Think of Biology as the complete owner’s manual for everything alive — from invisible bacteria in soil to your own beating heart. Before believing any biological claim, biologists test it carefully against a Control setup so nobody gets fooled by coincidence.',
    sections: [
      {
        title: '1. Meaning & Major Branches of Biology',
        paragraphs: [
          'Derived from two Greek words — "bios" (life) and "logos" (study) — Biology is divided into two foundational pillars: Botany (the study of plants) and Zoology (the study of animals). Modern Biology expands into specialised disciplines so researchers can examine life from molecules up to whole ecosystems.',
          'For WAEC and JAMB, you should recognise both the classic divisions and applied sub-branches:',
        ],
        bullets: [
          {
            label: 'Morphology & Anatomy',
            detail: 'Morphology studies external form and features; Anatomy studies internal structure through dissection.',
          },
          {
            label: 'Physiology',
            detail: 'Studies how organs and organ systems function mechanically and chemically (e.g. how kidneys filter blood or leaves photosynthesise).',
          },
          {
            label: 'Cytology & Histology',
            detail: 'Cytology studies individual cells and organelles; Histology studies tissues under a microscope.',
          },
          {
            label: 'Ecology & Genetics',
            detail: 'Ecology examines relationships between organisms and their environment; Genetics investigates heredity and variation.',
          },
          {
            label: 'Microbiology, Entomology & Pathology',
            detail: 'Microbiology studies microscopic organisms; Entomology studies insects; Pathology studies causes, symptoms, and effects of diseases.',
          },
        ],
      },
      {
        title: '2. The Scientific Method & Experimental Design',
        paragraphs: [
          'Biologists investigate nature using a systematic sequence of steps known as the Scientific Method. Notice that a hypothesis is NEVER proven merely by guessing — it must survive controlled experimentation.',
        ],
        table: {
          headers: ['Stage', 'Textbook Meaning', 'Classroom Example'],
          rows: [
            ['1. Observation', 'Perceiving a phenomenon using senses or instruments', 'Bean seedlings near a bright window grow green and sturdy, while cupboard seedlings are pale and tall.'],
            ['2. Problem / Question', 'Defining exactly what needs explanation', 'Does sunlight affect chlorophyll formation in bean seedlings?'],
            ['3. Hypothesis', 'Formulating a testable educated guess', 'Sunlight is required for chlorophyll development in bean seedlings.'],
            ['4. Experimentation', 'Testing one variable using a Test group and Control group', 'Pot A placed in sunlight (test) and Pot B in darkness (control), with equal water, temperature, and soil.'],
            ['5. Recording & Analysis', 'Collecting accurate measurements or observations objectively', 'Pot A leaves turn dark green; Pot B leaves remain pale yellow (etiolated).'],
            ['6. Conclusion', 'Accepting, modifying, or rejecting the hypothesis from results', 'Hypothesis accepted: sunlight is necessary for chlorophyll synthesis.'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Why Every Valid Biology Experiment Needs a Control',
          body: 'Only ONE variable (the independent variable) may differ between Test and Control. If you put Pot A in sunlight WITH water and Pot B in darkness WITHOUT water, your experiment is invalid because you cannot tell whether light or water caused the difference.',
        },
      },
      {
        title: '3. The Compound Light Microscope & Magnification',
        paragraphs: [
          'Most biological specimens are too small for the unaided eye (which resolves down to ~0.1 mm). In secondary-school labs, a compound light microscope uses two glass lenses — the Objective lens (near specimen) and the Eyepiece / Ocular lens (near eye) — to magnify thin, stained specimens.',
          'Always carry a microscope with one hand gripping the arm and the other supporting the base. Focus first with the coarse adjustment knob under low power, then sharpen with the fine adjustment knob under high power.',
        ],
        equation: 'Total Magnification = Eyepiece Magnification × Objective Magnification   |   Drawing Magnification = Image Size ÷ Actual Object Size',
        bullets: [
          {
            label: 'Diaphragm / Iris',
            detail: 'Regulates the amount of light passing through the specimen on the stage.',
          },
          {
            label: 'Mirror / Illuminator & Condenser',
            detail: 'Directs and concentrates light rays evenly onto the glass slide.',
          },
          {
            label: 'Biological Drawing Rules (WAEC Practical!)',
            detail: 'Use a sharp HB pencil, draw large clean single continuous lines (NO shading or sketching), make label lines horizontal without crossing, and always write magnification (e.g. ×2 or ×400) beside the title.',
          },
        ],
      },
    ],
    examTraps: [
      'Total microscope magnification multiplies eyepiece × objective (e.g. ×10 eyepiece with ×40 objective = ×400, NOT ×50!).',
      'Always define a Control experiment as keeping ALL conditions identical except the single factor under test.',
      'A hypothesis becomes a Theory only after repeated confirmation by independent experiments; a Scientific Law states an invariable natural relationship.',
    ],
    recap: [
      'Biology is the scientific study of living things across Botany, Zoology, Cytology, Physiology, Ecology, Genetics, and Microbiology.',
      'Scientific Method: Observation → Hypothesis → Experiment (Test + Control) → Data Analysis → Conclusion.',
      'Total magnification = Eyepiece × Objective; Drawing magnification = Image length ÷ Specimen length.',
      'Useful applications span medicine (vaccines, antibiotics), agriculture (improved crops), biotechnology (yeast, insulin), and conservation.',
    ],
    quiz: [
      {
        id: '0-1-0-q1',
        question: 'Which branch of biology deals specifically with the internal structure of organisms revealed by dissection?',
        options: ['Ecology', 'Anatomy', 'Physiology', 'Taxonomy'],
        correctIndex: 1,
        explanation: 'Anatomy examines internal organs and structural arrangement, whereas physiology studies how those parts function.',
      },
      {
        id: '0-1-0-q2',
        question: 'In scientific investigation, a tentative testable statement proposed to explain an observation is a',
        options: ['scientific law', 'hypothesis', 'control', 'conclusion'],
        correctIndex: 1,
        explanation: 'A hypothesis is an educated prediction awaiting experimental testing.',
      },
      {
        id: '0-1-0-q3',
        question: 'If a student views a cheek cell using a ×10 eyepiece and a ×40 objective lens, what is the total magnification?',
        options: ['×4', '×50', '×400', '×4000'],
        correctIndex: 2,
        explanation: 'Total magnification equals eyepiece power multiplied by objective power: 10 × 40 = ×400.',
      },
      {
        id: '0-1-0-q4',
        question: 'Why must a Control setup be included alongside a Test setup in a biology experiment?',
        options: [
          'To double the number of chemicals wasted',
          'To provide a baseline showing that the observed result came from the single tested factor',
          'To avoid recording measurements',
          'To change three variables at once',
        ],
        correctIndex: 1,
        explanation: 'Keeping every other factor constant in the control proves that any difference in the test setup is due to the tested variable.',
      },
      {
        id: '0-1-0-q5',
        question: 'Which part of a compound light microscope adjusts the amount of light reaching the specimen?',
        options: ['Coarse adjustment knob', 'Diaphragm', 'Revolving nosepiece', 'Stage clip'],
        correctIndex: 1,
        explanation: 'The iris diaphragm opens or closes to control beam intensity and contrast.',
      },
      {
        id: '0-1-0-q6',
        question: 'A leaf measures 4 cm long in real life, and a student draws it 8 cm long. What is the drawing magnification?',
        options: ['×0.5', '×2', '×4', '×32'],
        correctIndex: 1,
        explanation: 'Drawing magnification = Size of drawing ÷ Actual size = 8 cm ÷ 4 cm = ×2.',
      },
      {
        id: '0-1-0-q7',
        question: 'Which biological discipline studies diseases, their causes, and the tissue changes they produce?',
        options: ['Entomology', 'Cytology', 'Pathology', 'Histology'],
        correctIndex: 2,
        explanation: 'Pathology focuses on diseases and pathogens; entomology studies insects; histology studies normal tissues.',
      },
      {
        id: '0-1-0-q8',
        question: 'A hypothesis that has been repeatedly tested and strongly supported by evidence from many scientists becomes a',
        options: ['guess', 'theory', 'control', 'variable'],
        correctIndex: 1,
        explanation: 'Extensive verified evidence elevates a hypothesis to a scientific theory (such as the Cell Theory).',
      },
    ],
  },
  {
    topicId: '0-1-1',
    readMinutes: 8,
    definitions: [
      {
        term: 'Movement',
        definition:
          'The change in position of the whole organism (locomotion) or part of an organism (such as plant bending toward light) in response to internal or external needs.',
      },
      {
        term: 'Respiration',
        definition:
          'The biochemical breakdown of organic food substances (mainly glucose) inside living cells to release chemical energy in the form of ATP.',
      },
      {
        term: 'Nutrition',
        definition:
          'The process by which living organisms obtain, ingest, or manufacture food substances required for energy, growth, and tissue repair.',
      },
      {
        term: 'Irritability (Sensitivity)',
        definition:
          'The ability of a living organism to detect changes (stimuli) in its internal or external environment and make appropriate responses.',
      },
      {
        term: 'Excretion',
        definition:
          'The removal of toxic or excess metabolic waste products generated by cellular chemical reactions from the body of an organism.',
      },
    ],
    bigIdea:
      'To prove something is truly alive — not a rolling stone, blowing wind, or growing salt crystal — it must show ALL seven (plus death) hallmark traits of life summarised by MR NIGER D. Viruses sit on the fence because they act dead outside a host cell and come alive only when hijacking one.',
    sections: [
      {
        title: '1. The Eight Characteristics of Living Things (MR NIGER D)',
        paragraphs: [
          'Every living organism — from a microscopic bacterium to an elephant or oil palm — carries out seven active life processes plus mortality (Death):',
        ],
        bullets: [
          {
            label: 'M — Movement',
            detail: 'Animals show whole-body locomotion (walking, swimming, flying) to hunt food or escape predators. Plants stay rooted yet move parts slowly via tropisms (e.g. shoots bending toward light) or rapid nastic movements (Mimosa pudica folding leaves on touch).',
          },
          {
            label: 'R — Respiration',
            detail: 'Cellular oxidation of food to release ATP energy. Note: Do not confuse external breathing with internal cellular respiration!',
          },
          {
            label: 'N — Nutrition',
            detail: 'Plants are autotrophic (make food by photosynthesis); animals, fungi, and most bacteria are heterotrophic (consume pre-made organic food).',
          },
          {
            label: 'I — Irritability (Sensitivity)',
            detail: 'Responding to stimuli such as light, temperature, touch, gravity, and chemicals using sense organs in animals or auxins in plants.',
          },
          {
            label: 'G — Growth',
            detail: 'An irreversible increase in dry mass, size, and complexity caused by cell division (mitosis), cell enlargement, and synthesis of new protoplasm.',
          },
          {
            label: 'E — Excretion',
            detail: 'Eliminating cellular wastes like CO₂, urea, uric acid, and excess salts — distinct from egestion (removing undigested faeces).',
          },
          {
            label: 'R — Reproduction',
            detail: 'Producing fertile offspring to prevent species extinction — either asexually (one parent, identical clones) or sexually (fusion of gametes).',
          },
          {
            label: 'D — Death (plus Adaptation & Competition)',
            detail: 'Every organism has a finite lifespan ending in death when metabolism stops permanently.',
          },
        ],
      },
      {
        title: '2. Living Things vs Non-Living Things (Plants vs Animals)',
        paragraphs: [
          'A car burns fuel, moves, and releases exhaust fumes, while a salt crystal grows larger in brine — yet neither is alive because neither possesses living cells, self-repair, heredity, or reproduction. Meanwhile, plants and animals express the exact same MR NIGER D processes in contrasting ways:',
        ],
        table: {
          headers: ['Life Process', 'Green Plants', 'Animals'],
          rows: [
            ['Nutrition', 'Autotrophic (photosynthesis using chlorophyll & sunlight)', 'Heterotrophic (holozoic: eat other organisms)'],
            ['Movement', 'Slow localised growth movements (tropisms); roots anchored', 'Active whole-body locomotion via muscles & skeleton'],
            ['Growth', 'Continuous throughout life at apical/lateral meristems', 'Definite/limited growth stopping after adulthood'],
            ['Irritability', 'Slow hormonal responses; no nerves or brain', 'Fast responses via nervous system & sense organs'],
            ['Excretion', 'No specialised excretory organs (use stomata, lenticels, bark/leaf fall)', 'Well-developed excretory organs (kidneys, skin, lungs)'],
            ['Cell Structure', 'Rigid cellulose cell wall, chloroplasts, large central vacuole', 'No cell wall, no chloroplasts, tiny/temporary vacuoles'],
          ],
        },
      },
      {
        title: '3. Why Viruses Sit on the Borderline of Life',
        paragraphs: [
          'Viruses (such as HIV, Measles, Polio, and Tobacco Mosaic Virus) are acellular — they have NO cytoplasm, NO ribosomes, and NO organelles, consisting solely of DNA or RNA wrapped in a protein coat (capsid).',
        ],
        bullets: [
          {
            label: 'Living Properties of Viruses',
            detail: 'Contain nucleic acid (DNA or RNA), replicate rapidly inside host cells, mutate, and show host specificity.',
          },
          {
            label: 'Non-Living Properties of Viruses',
            detail: 'Can be crystallised like table salt outside a host; do not feed, respire, excrete, or grow independently.',
          },
        ],
      },
    ],
    examTraps: [
      'A growing sugar crystal increases by external accretion (adding identical layers outside), whereas living growth occurs internally by assimilation and mitosis.',
      'Always define Growth with the words "IRREVERSIBLE increase in DRY MASS and complexity" to earn full WAEC theory marks.',
      'Plants do excrete — e.g. excess O₂/CO₂ through stomata and tannins/gums stored in bark or shed leaves.',
    ],
    recap: [
      'MR NIGER D stands for Movement, Respiration, Nutrition, Irritability, Growth, Excretion, Reproduction, and Death.',
      'Plants show autotrophic nutrition, unlimited apical growth, and cellulose cell walls; animals show heterotrophic nutrition, fast locomotion, and limited growth.',
      'Viruses are non-living crystals outside hosts and active replicating agents only inside living cells.',
    ],
    quiz: [
      {
        id: '0-1-1-q1',
        question: 'Which statement accurately defines biological growth?',
        options: [
          'A temporary increase in weight after drinking water',
          'An irreversible increase in size, cell number, and dry mass of an organism',
          'Accumulation of layers on the outside of a crystal',
          'Swelling of a balloon when blown with air',
        ],
        correctIndex: 1,
        explanation: 'Biological growth requires synthesis of new protoplasm leading to irreversible dry-mass increase.',
      },
      {
        id: '0-1-1-q2',
        question: 'The ability of an organism to detect environmental changes and respond appropriately is termed',
        options: ['excretion', 'assimilation', 'irritability', 'translocation'],
        correctIndex: 2,
        explanation: 'Irritability (sensitivity) enables survival responses such as pulling away from heat or bending toward light.',
      },
      {
        id: '0-1-1-q3',
        question: 'Why are viruses placed on the borderline between living and non-living things?',
        options: [
          'They have large cellulose cell walls',
          'They crystallise outside host cells yet reproduce and mutate inside living hosts',
          'They carry out photosynthesis only at night',
          'They move with flagella',
        ],
        correctIndex: 1,
        explanation: 'Outside a host, viruses are inert crystals with no metabolism; inside a host, their genetic material directs replication.',
      },
      {
        id: '0-1-1-q4',
        question: 'Which feature reliably distinguishes green plants from animals?',
        options: [
          'Plants do not respire',
          'Plants grow continuously at meristems throughout life, whereas most animals stop growing at maturity',
          'Animals lack cellular respiration',
          'Plants have no DNA',
        ],
        correctIndex: 1,
        explanation: 'Plant apical and lateral meristems divide indefinitely, whereas vertebrate growth halts after adulthood.',
      },
      {
        id: '0-1-1-q5',
        question: 'In biology, the release of energy (ATP) from glucose inside living cells is called',
        options: ['egestion', 'respiration', 'secretion', 'photosynthesis'],
        correctIndex: 1,
        explanation: 'Cellular respiration breaks down organic molecules to charge ATP for life activities.',
      },
      {
        id: '0-1-1-q6',
        question: 'Although a petrol car moves and releases exhaust gases, it is NOT alive because it lacks',
        options: [
          'combustion energy',
          'living cells, self-repair, growth by assimilation, and reproduction',
          'speed on highways',
          'liquid fuel intake',
        ],
        correctIndex: 1,
        explanation: 'Machines require external building and lack genetic reproduction, cellular organisation, and internal repair.',
      },
      {
        id: '0-1-1-q7',
        question: 'Removal of carbon(IV) oxide from lungs and urea in urine are examples of',
        options: ['egestion', 'excretion', 'ingestion', 'assimilation'],
        correctIndex: 1,
        explanation: 'Both CO₂ and urea are toxic by-products of cellular metabolism.',
      },
      {
        id: '0-1-1-q8',
        question: 'How do plants remove solid metabolic wastes such as tannins, calcium oxalate crystals, and alkaloids?',
        options: [
          'Through kidneys and ureters',
          'By storing them harmlessly in dead bark, fruits, or shedding leaves',
          'Through contractile vacuoles',
          'By sweating through petals',
        ],
        correctIndex: 1,
        explanation: 'Plants sequester non-gaseous metabolic wastes in bark, vacuoles, or old leaves that eventually fall off.',
      },
    ],
  },
  {
    topicId: '0-1-2',
    readMinutes: 9,
    diagramId: 'classification-hierarchy',
    definitions: [
      {
        term: 'Taxonomy',
        definition:
          'The branch of biology concerned with identifying, naming, and grouping organisms systematically based on shared evolutionary, structural, and biochemical features.',
      },
      {
        term: 'Species',
        definition:
          'The lowest basic taxonomic rank, consisting of closely related organisms capable of interbreeding naturally to produce fertile offspring.',
      },
      {
        term: 'Binomial Nomenclature',
        definition:
          'The universal two-part Latin naming system introduced by Carl Linnaeus, giving every species a capitalised Genus name followed by a lowercase specific epithet (both italicised or underlined separately).',
      },
    ],
    bigIdea:
      'Imagine walking into a warehouse with 2 million unlabeled boxes — total chaos! Taxonomy sorts Earth’s millions of species into neat nested folders from broadest (Kingdom) down to exact Species, giving every organism one universal Latin passport name.',
    sections: [
      {
        title: '1. Binomial Nomenclature & The 7 Taxonomic Hierarchy Ranks',
        paragraphs: [
          'Before Carl Linnaeus, the same fish or plant had dozens of confusing local names across languages. Linnaeus’s Binomial System solves this forever: Homo sapiens (human), Zea mays (maize), Mangifera indica (mango), Panthera leo (lion), Periplaneta americana (cockroach).',
          'Strict writing rules tested in exams: (1) Genus starts with a CAPITAL letter (Homo); (2) Species starts with a SMALL letter (sapiens); (3) Print in italics OR underline the two words SEPARATELY when handwriting.',
          'The seven standard taxonomic ranks run from broadest to narrowest: Kingdom → Phylum (or Division in plants) → Class → Order → Family → Genus → Species (Mnemonic: "King Philip Came Over For Good Soup").',
        ],
      },
      {
        title: '2. Whittaker’s Five Kingdoms of Living Organisms',
        paragraphs: [
          'Modern WAEC and JAMB syllabi group life into Five Kingdoms based on cell type (prokaryotic vs eukaryotic), body plan (unicellular vs multicellular), and nutrition:',
        ],
        table: {
          headers: ['Kingdom', 'Cell Type & Organisation', 'Nutrition & Key Examples'],
          rows: [
            ['Monera (Prokaryotae)', 'Prokaryotic (no membrane-bound nucleus or organelles); unicellular; peptidoglycan wall', 'Bacteria & Blue-green algae (Cyanobacteria like Nostoc)'],
            ['Protista (Protoctista)', 'Eukaryotic, mostly unicellular or simple colonial', 'Amoeba, Paramecium, Euglena, Plasmodium, Chlamydomonas, Spirogyra'],
            ['Fungi', 'Eukaryotic, chitin cell walls, no chlorophyll; body of thread-like hyphae forming mycelium', 'Saprophytic/parasitic: Yeast (unicellular), Rhizopus (bread mould), Mushroom'],
            ['Plantae', 'Eukaryotic, multicellular, cellulose cell walls, chlorophyll a & b', 'Autotrophic: Bryophytes (mosses), Pteridophytes (ferns), Gymnosperms, Angiosperms'],
            ['Animalia', 'Eukaryotic, multicellular, NO cell walls or chlorophyll; nervous coordination', 'Heterotrophic: Invertebrates (arthropods, worms) & Vertebrates (fish → mammals)'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Euglena — Plant or Animal?',
          body: 'Euglena has chloroplasts to photosynthesise in light (plant-like), YET lacks a cell wall, has an eyespot, and swims with a flagellum/feeds holozoically in darkness (animal-like). Because it is a unicellular eukaryote, Whittaker places it in Kingdom PROTISTA!',
        },
      },
      {
        title: '3. Key Plant Divisions & Animal Classes',
        paragraphs: [
          'Know how flowering plants split into Monocots vs Dicots, and how Vertebrates and Arthropods are classified:',
        ],
        table: {
          headers: ['Group', 'Diagnostic Textbook Features', 'Examples'],
          rows: [
            ['Monocotyledons', '1 cotyledon, parallel leaf veins, fibrous roots, scattered stem vascular bundles, floral parts in 3s', 'Maize, Rice, Oil palm, Grass'],
            ['Dicotyledons', '2 cotyledons, net/reticulate leaf veins, tap root system, vascular bundles in a ring, floral parts in 4s/5s', 'Cowpea (beans), Mango, Hibiscus'],
            ['Arthropoda: Insecta vs Arachnida', 'Insects: 3 body parts (head, thorax, abdomen), 3 pairs of legs (6), 1 pair antennae, usually wings. Arachnids: 2 body parts, 4 pairs of legs (8), no antennae/wings', 'Insects: Grasshopper, Bee · Arachnids: Spider, Scorpion, Tick'],
            ['Vertebrata (5 Classes)', 'Pisces (scales, gills, 2-chamber heart), Amphibia (moist skin, 3-chamber), Reptilia (dry scaly skin, shelled eggs), Aves (feathers, warm-blooded, 4-chamber), Mammalia (hair/fur, mammary glands, pinna, diaphragm)', 'Tilapia, Toad, Agama lizard, Pigeon, Rat/Human'],
          ],
        },
      },
    ],
    examTraps: [
      'A Horse and Donkey can mate to produce a Mule, yet they belong to DIFFERENT species because mules are sterile (not fertile)!',
      'Fungal cell walls are made of CHITIN (not cellulose like plants!).',
      'Spiders and scorpions are ARACHNIDS (8 legs, 2 body regions, zero antennae), NOT insects!',
    ],
    recap: [
      'Hierarchy: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species.',
      'Binomial rule: Capitalised Genus + lowercase species, italicised or underlined separately.',
      'Five Kingdoms: Monera (prokaryotes), Protista, Fungi (chitin walls), Plantae (cellulose + chlorophyll), Animalia.',
      'Monocots (1 cotyledon, parallel veins, fibrous roots) vs Dicots (2 cotyledons, net veins, tap root).',
    ],
    quiz: [
      {
        id: '0-1-2-q1',
        question: 'Which taxonomic sequence runs correctly from the BROADEST rank down to the MOST SPECIFIC rank?',
        options: [
          'Kingdom → Order → Class → Phylum → Family → Genus → Species',
          'Kingdom → Phylum → Class → Order → Family → Genus → Species',
          'Phylum → Kingdom → Class → Family → Order → Species → Genus',
          'Species → Genus → Family → Order → Class → Phylum → Kingdom',
        ],
        correctIndex: 1,
        explanation: 'KPCOFGS: Kingdom, Phylum, Class, Order, Family, Genus, Species.',
      },
      {
        id: '0-1-2-q2',
        question: 'Which is the scientifically correct way to print the binomial name of the common mango tree?',
        options: ['mangifera Indica', 'Mangifera Indica', 'Mangifera indica (italicised)', 'indica mangifera'],
        correctIndex: 2,
        explanation: 'Genus begins with a capital letter, specific epithet with a lowercase letter, and both are italicised.',
      },
      {
        id: '0-1-2-q3',
        question: 'To which kingdom do bacteria belong, and what distinguishes their cell structure?',
        options: [
          'Protista; chitin cell walls',
          'Monera; absence of a membrane-bound nucleus (prokaryotic)',
          'Fungi; chlorophyll in chloroplasts',
          'Plantae; unicellular hyphae',
        ],
        correctIndex: 1,
        explanation: 'Monera contains prokaryotic bacteria and blue-green algae whose DNA floats freely without a nuclear membrane.',
      },
      {
        id: '0-1-2-q4',
        question: 'Why are a horse and a donkey classified as separate biological species even though they can produce a mule?',
        options: [
          'Mules are larger than horses',
          'Mules are sterile and cannot produce fertile offspring',
          'Horses live in deserts only',
          'Donkeys belong to Class Reptilia',
        ],
        correctIndex: 1,
        explanation: 'Members of the same species must interbreed to produce fertile offspring.',
      },
      {
        id: '0-1-2-q5',
        question: 'Unlike plant cell walls (made of cellulose), fungal cell walls are composed mainly of',
        options: ['lignin', 'chitin', 'glycogen', 'pectin'],
        correctIndex: 1,
        explanation: 'Fungi possess tough chitinous cell walls and store food as glycogen rather than starch.',
      },
      {
        id: '0-1-2-q6',
        question: 'Which combination of traits correctly identifies a monocotyledonous plant such as maize?',
        options: [
          'Two cotyledons, tap root, reticulate leaf venation',
          'One cotyledon, fibrous root system, parallel leaf venation',
          'One cotyledon, ring of stem vascular bundles, tap root',
          'Floral parts in fives and woody cambium',
        ],
        correctIndex: 1,
        explanation: 'Monocots feature a single cotyledon, parallel veins, fibrous roots, and scattered stem bundles.',
      },
      {
        id: '0-1-2-q7',
        question: 'How can you distinguish a spider (Arachnid) from a cockroach (Insect) at a glance?',
        options: [
          'Spiders have 3 body divisions and 6 legs',
          'Spiders have 2 body divisions, 8 legs, and no antennae',
          'Cockroaches have 8 legs and no wings',
          'Spiders belong to Phylum Mollusca',
        ],
        correctIndex: 1,
        explanation: 'Arachnids have cephalothorax + abdomen, four pairs of walking legs, and lack antennae and wings.',
      },
      {
        id: '0-1-2-q8',
        question: 'Which unique mammalian features separate Class Mammalia from birds and reptiles?',
        options: [
          'Scales and cold-blooded metabolism',
          'Hair/fur, mammary glands producing milk, external ear (pinna), and diaphragm',
          'Three-chambered heart and moist skin',
          'Feathers and hollow bones',
        ],
        correctIndex: 1,
        explanation: 'Mammals nourish young via mammary glands, breathe using a muscular diaphragm, and grow hair/fur.',
      },
    ],
  },
  {
    topicId: '0-1-3',
    readMinutes: 9,
    diagramId: 'cell-comparison',
    definitions: [
      {
        term: 'The Cell',
        definition:
          'The basic structural and functional unit of all living organisms capable of carrying out independent life processes.',
      },
      {
        term: 'The Cell Theory',
        definition:
          'Proposed by Matthias Schleiden (plants, 1838), Theodor Schwann (animals, 1839), and Rudolf Virchow (1855): (1) All living things are composed of one or more cells; (2) The cell is the basic unit of structure and function; (3) All new cells arise from pre-existing living cells by cell division.',
      },
      {
        term: 'Organelle',
        definition:
          'A specialised membrane-bound or distinct subcellular structure suspended in the cytoplasm that performs a specific physiological role (e.g. mitochondrion, chloroplast, ribosome).',
      },
    ],
    bigIdea:
      'Every living creature is built from microscopic bricks called cells. Inside every eukaryotic cell sits a miniature city: the Nucleus is city hall holding DNA plans, Mitochondria are power plants, Ribosomes are protein factories, and the Cell Membrane acts as selective border security.',
    sections: [
      {
        title: '1. Pioneers of Cell Discovery & The Cell Theory',
        paragraphs: [
          'In 1665, Robert Hooke examined thin slices of dead cork bark under a simple microscope and named the empty box-like compartments "cells." Soon after, Antonie van Leeuwenhoek built superior single-lens microscopes and became the first person to see living single-celled organisms ("animalcules" / protozoa and bacteria).',
          'Robert Brown discovered the cell nucleus in 1831; Matthias Schleiden stated all plants are made of cells (1838); Theodor Schwann extended this to animals (1839); and Rudolf Virchow completed the Cell Theory by proving cells come only from pre-existing cells (Omnis cellula e cellula).',
        ],
      },
      {
        title: '2. Four Forms in Which Living Cells Exist',
        paragraphs: [
          'Cells exist in nature at varying degrees of independence and teamwork:',
        ],
        bullets: [
          {
            label: 'Independent Unicellular Organisms',
            detail: 'One cell handles all MR NIGER D tasks alone — Amoeba, Paramecium, Chlamydomonas, Euglena.',
          },
          {
            label: 'Colony',
            detail: 'Identical cells loosely grouped together inside jelly, yet each can still survive independently if separated — Volvox, Pandorina, Eudorina.',
          },
          {
            label: 'Filament',
            detail: 'Cylindrical cells joined end-to-end like a green thread — Spirogyra (has spiral ribbon-like chloroplast and pyrenoids for starch storage).',
          },
          {
            label: 'Part of a Multicellular Organism',
            detail: 'Specialised cells (muscle, nerve, xylem) completely dependent on one another via division of labour.',
          },
        ],
      },
      {
        title: '3. Cell Organelles & Their Exact Functions',
        paragraphs: [
          'Protoplasm = Nucleus + Cytoplasm (the living substance of a cell). Know every organelle tested in WAEC & JAMB:',
        ],
        table: {
          headers: ['Organelle', 'Key Structure', 'Primary Function'],
          rows: [
            ['Nucleus', 'Double nuclear membrane with pores, chromatin (DNA), nucleolus', 'Controls all cell activities, heredity, and cell division; nucleolus makes ribosomes'],
            ['Mitochondrion', 'Double membrane; inner membrane folded into cristae', 'Site of aerobic cellular respiration ("powerhouse" producing ATP)'],
            ['Chloroplast (plants only)', 'Double membrane holding chlorophyll in thylakoid grana + stroma', 'Traps light energy for photosynthesis'],
            ['Ribosome', 'Tiny non-membrane granules of RNA + protein', 'Site of protein synthesis (translation)'],
            ['Endoplasmic Reticulum (ER)', 'Folded membrane network (Rough has ribosomes; Smooth lacks them)', 'Rough ER transports newly made proteins; Smooth ER makes lipids/hormones'],
            ['Golgi Apparatus', 'Stacks of flattened membrane sacs', 'Modifies, sorts, packages, and secretes proteins/enzymes in vesicles'],
            ['Lysosome (mostly animals)', 'Membrane sac packed with hydrolytic enzymes', 'Digests worn-out organelles, food vacuoles, and engulfed bacteria'],
            ['Cell Membrane', 'Phospholipid bilayer with embedded proteins (fluid mosaic)', 'Selectively (semi-) permeable barrier regulating entry & exit of substances'],
          ],
        },
      },
      {
        title: '4. Plant Cell vs Animal Cell & Prokaryote vs Eukaryote',
        paragraphs: [
          'Prokaryotes (bacteria) lack a true nuclear membrane and membrane-bound organelles (having small 70S ribosomes and circular DNA). Eukaryotes (plants, animals, fungi, protists) have a membrane-bound nucleus and organelles. Between plant and animal cells, note these textbook contrasts:',
        ],
        table: {
          headers: ['Feature', 'Plant Cell', 'Animal Cell'],
          rows: [
            ['Cell Wall', 'Present (rigid cellulose)', 'Absent'],
            ['Chloroplasts', 'Present in green cells', 'Absent'],
            ['Vacuole', 'Large permanent central vacuole filled with cell sap (tonoplast membrane)', 'Small, temporary vacuoles or absent'],
            ['Centrioles', 'Absent (except lower plants)', 'Present (organise spindle during mitosis/meiosis)'],
            ['Shape & Food Store', 'Fixed box/polyhedral shape; stores starch grains', 'Irregular flexible shape; stores glycogen granules'],
          ],
        },
      },
    ],
    examTraps: [
      'The CELL WALL is freely permeable and non-living (cellulose); the CELL MEMBRANE underneath is living and selectively permeable!',
      'Ribosomes have NO bounding membrane — that is why even prokaryotic bacteria have ribosomes!',
      'Spirogyra = Filament; Volvox = Colony; Amoeba = Independent single cell.',
    ],
    recap: [
      'Cell Theory (Schleiden, Schwann, Virchow): cells are life’s structural/functional units arising only from pre-existing cells.',
      'Mitochondria = ATP respiration; Ribosomes = protein synthesis; Golgi = packaging; Lysosomes = intracellular digestion.',
      'Plant cells have cellulose cell wall, chloroplasts, large central vacuole, and starch; animal cells have centrioles and glycogen.',
      'Cells exist independently (Amoeba), colonially (Volvox), filamentously (Spirogyra), or as multicellular tissues.',
    ],
    quiz: [
      {
        id: '0-1-3-q1',
        question: 'Which scientist first coined the term "cell" in 1665 after examining thin slices of cork?',
        options: ['Rudolf Virchow', 'Robert Hooke', 'Theodor Schwann', 'Robert Brown'],
        correctIndex: 1,
        explanation: 'Hooke observed hollow plant cell walls in cork resembling monastery rooms ("cells").',
      },
      {
        id: '0-1-3-q2',
        question: 'Which tenet was added to the Cell Theory by Rudolf Virchow in 1855?',
        options: [
          'All plants have chlorophyll',
          'All new cells arise only from pre-existing living cells',
          'Bacteria lack nuclei',
          'Animal cells have cellulose walls',
        ],
        correctIndex: 1,
        explanation: 'Virchow showed cells multiply by division rather than forming spontaneously from non-living mud.',
      },
      {
        id: '0-1-3-q3',
        question: 'Which organelle contains hydrolytic enzymes for breaking down worn-out organelles and engulfed bacteria?',
        options: ['Ribosome', 'Lysosome', 'Chloroplast', 'Golgi body'],
        correctIndex: 1,
        explanation: 'Lysosomes are enzyme-filled sacs responsible for intracellular digestion and autolysis.',
      },
      {
        id: '0-1-3-q4',
        question: 'Which organism illustrates cells living together as an unbranched green filament?',
        options: ['Amoeba', 'Volvox', 'Spirogyra', 'Paramecium'],
        correctIndex: 2,
        explanation: 'Spirogyra forms filamentous chains of cylindrical cells with spiral chloroplasts.',
      },
      {
        id: '0-1-3-q5',
        question: 'Which combination of organelles is present in a typical green plant cell but ABSENT in a mammalian liver cell?',
        options: [
          'Mitochondrion and ribosome',
          'Cellulose cell wall, chloroplast, and large central vacuole',
          'Nucleus and plasma membrane',
          'Centriole and glycogen granules',
        ],
        correctIndex: 1,
        explanation: 'Animal cells lack cellulose cell walls, chloroplasts, and a permanent central sap vacuole.',
      },
      {
        id: '0-1-3-q6',
        question: 'What is the main function of ribosomes attached to the rough endoplasmic reticulum?',
        options: [
          'Photosynthesis',
          'Protein synthesis',
          'Osmoregulation',
          'Lipid storage',
        ],
        correctIndex: 1,
        explanation: 'Ribosomes translate mRNA sequences into polypeptide chains (proteins).',
      },
      {
        id: '0-1-3-q7',
        question: 'Why does a plant cell NOT burst when placed in distilled water whereas a human red blood cell does?',
        options: [
          'Plant cells have no cell membrane',
          'The tough cellulose cell wall resists excessive inward osmotic pressure (turgidity)',
          'Water cannot enter plant cells by osmosis',
          'Chloroplasts pump water outward',
        ],
        correctIndex: 1,
        explanation: 'Wall pressure balances osmotic water uptake once the plant cell becomes fully turgid.',
      },
      {
        id: '0-1-3-q8',
        question: 'Which pair of structures makes up the living "protoplasm" of a eukaryotic cell?',
        options: [
          'Cell wall and vacuole sap',
          'Nucleus and cytoplasm',
          'Cellulose and lignin',
          'Starch grain and lipid droplet',
        ],
        correctIndex: 1,
        explanation: 'Protoplasm includes all living cellular contents: the cytoplasm (and its organelles) plus the nucleus.',
      },
    ],
  },
  {
    topicId: '0-1-4',
    readMinutes: 7,
    diagramId: 'levels-of-organisation',
    definitions: [
      {
        term: 'Tissue',
        definition:
          'A group of similar, structurally specialised cells originating from the same region and working together to perform one specific function (e.g. muscular tissue, xylem tissue, blood).',
      },
      {
        term: 'Organ',
        definition:
          'A distinct body structure composed of two or more different tissues working together to perform a major coordinated function (e.g. leaf, root, heart, stomach, onion bulb).',
      },
      {
        term: 'Organ System',
        definition:
          'A set of different organs cooperating to carry out a broad vital life process for the entire organism (e.g. digestive system, shoot system, circulatory system).',
      },
    ],
    bigIdea:
      'Think of a school or football team: one player cannot be goalkeeper, striker, referee, and medic at once. Complex plants and animals organise cells into Tissues → Organs → Systems so specialists handle one job brilliantly while relying on teamwork.',
    sections: [
      {
        title: '1. The Hierarchy of Life: Cell → Tissue → Organ → System → Organism',
        paragraphs: [
          'Not every organism builds all the way up to organ systems. Biological complexity rises step by step:',
        ],
        table: {
          headers: ['Level', 'Formal Definition & Examples', 'Organism Operating at This Level'],
          rows: [
            ['1. Cellular', 'Single complete living cell performing every life process alone', 'Amoeba, Paramecium, Euglena, Chlamydomonas'],
            ['2. Tissue', 'Collection of similar cells sharing one job (e.g. muscle, blood, xylem, epidermis)', 'Hydra (diploblastic tissue-grade cnidarian)'],
            ['3. Organ', 'Multiple tissues combined into a functional unit (e.g. leaf, flower, onion bulb, skin, heart)', 'Flatworms / Onion bulb / Plant leaf'],
            ['4. Organ System', 'Interacting organs performing a whole major role (e.g. circulatory, root/shoot systems)', 'Earthworms, Insects, Fish, Mammals, Flowering plants'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Classic WAEC Classification Traps',
          body: 'BLOOD is a TISSUE (fluid connective tissue of red cells, white cells, and platelets in plasma). AN ONION BULB, A POTATO TUBER, AND A MANGO LEAF are ORGANS (made of epidermis, parenchyma, xylem, and phloem tissues together)! HYDRA stops at the TISSUE level.',
        },
      },
      {
        title: '2. Specialised Cells & Division of Labour',
        paragraphs: [
          'Because cells differentiate into distinct shapes, each cell works far more efficiently:',
        ],
        bullets: [
          {
            label: 'Root Hair Cell',
            detail: 'Long thin finger-like extension increases surface area for water and mineral uptake; no chloroplasts (underground).',
          },
          {
            label: 'Palisade Mesophyll Cell',
            detail: 'Tall column-shaped leaf cell packed with chloroplasts positioned upright to catch maximum sunlight.',
          },
          {
            label: 'Red Blood Cell',
            detail: 'Biconcave disc with no nucleus and packed with haemoglobin to maximise oxygen delivery.',
          },
          {
            label: 'Sperm Cell (Spermatozoon)',
            detail: 'Acrosome tip with enzymes to pierce egg, midpiece packed with mitochondria for ATP, and long flagellum tail for swimming.',
          },
        ],
      },
      {
        title: '3. Advantages & Disadvantages of Structural Complexity',
        paragraphs: [
          'Moving from single-celled Amoeba to complex mammals brings clear pros and cons:',
        ],
        table: {
          headers: ['Advantages of Complexity', 'Disadvantages of Complexity'],
          rows: [
            ['Division of labour increases efficiency and precision', 'Individual cells lose independence and die if isolated'],
            ['Supports larger body size and longer lifespan', 'Requires complex transport, nervous, and excretory systems'],
            ['Enables homeostasis (warm-bloodedness, desert/cold survival)', 'Takes much more energy/food and slower reproduction'],
            ['Damaged tissues can be repaired without killing the organism', 'Harder to regenerate lost whole limbs compared with Hydra/flatworms'],
          ],
        },
      },
    ],
    examTraps: [
      'Always check what level an exam specimen represents: Amoeba = Cell; Hydra = Tissue; Leaf / Heart / Onion bulb = Organ; Root system / Digestive system = System.',
      'Blood is a connective TISSUE, NOT an organ!',
      'Lower complex organisms regenerate lost parts easily (e.g. Hydra), whereas highly complex mammals cannot regrow whole limbs.',
    ],
    recap: [
      'Hierarchy: Cell → Tissue → Organ → Organ System → Organism.',
      'Amoeba (Cell) · Hydra (Tissue) · Leaf/Heart/Onion bulb (Organ) · Mammals/Flowering plants (Organ System).',
      'Specialisation enables division of labour, larger size, and environmental independence — at the cost of cell interdependence.',
    ],
    quiz: [
      {
        id: '0-1-4-q1',
        question: 'Which biological level of organisation is represented by mammalian blood?',
        options: ['Cell', 'Tissue', 'Organ', 'Organ system'],
        correctIndex: 1,
        explanation: 'Blood is a specialised fluid connective tissue composed of plasma and blood cells working together.',
      },
      {
        id: '0-1-4-q2',
        question: 'At which highest level of organisation does Hydra exist?',
        options: ['Cellular level', 'Tissue level', 'Organ system level', 'Colonial level'],
        correctIndex: 1,
        explanation: 'Hydra has two organised cell layers (ectoderm and endoderm tissues) without true organs or systems.',
      },
      {
        id: '0-1-4-q3',
        question: 'An onion bulb and a dicot leaf both belong to which level of organisation?',
        options: ['Cell', 'Tissue', 'Organ', 'System'],
        correctIndex: 2,
        explanation: 'Each contains multiple distinct tissues (epidermal, vascular, and photosynthetic/storage parenchyma) working together.',
      },
      {
        id: '0-1-4-q4',
        question: 'Which pair correctly orders structural complexity from simplest to highest?',
        options: [
          'Tissue → Cell → Organ → System',
          'Cell → Tissue → Organ → System',
          'Organ → Tissue → Cell → System',
          'Cell → Organ → Tissue → System',
        ],
        correctIndex: 1,
        explanation: 'Similar cells form tissues, tissues build organs, and organs cooperate in systems.',
      },
      {
        id: '0-1-4-q5',
        question: 'What is a major biological DISADVANTAGE of multicellular complexity?',
        options: [
          'Cells perform division of labour',
          'Individual cells become specialised and can no longer survive independently if separated',
          'Organisms grow larger and resist cold weather',
          'Damaged skin cells can be replaced',
        ],
        correctIndex: 1,
        explanation: 'Specialised nerve or muscle cells depend completely on transport and support from other body systems.',
      },
      {
        id: '0-1-4-q6',
        question: 'How is a plant root hair cell structurally adapted to absorb soil water rapidly?',
        options: [
          'It contains dozens of chloroplasts',
          'It has a long thin projection providing a huge surface area',
          'It is covered in thick waterproof cuticle',
          'It has multiple flagella',
        ],
        correctIndex: 1,
        explanation: 'A narrow hair-like outgrowth greatly expands surface contact with soil water without a waterproof cuticle.',
      },
      {
        id: '0-1-4-q7',
        question: 'Which organism functions completely at the cellular level of organisation?',
        options: ['Earthworm', 'Paramecium', 'Spirogyra tissue', 'Hibiscus flower'],
        correctIndex: 1,
        explanation: 'Paramecium is a single eukaryotic cell performing feeding, osmoregulation, movement, and reproduction alone.',
      },
      {
        id: '0-1-4-q8',
        question: 'The division of different physiological tasks among specialised cells in a multicellular body is called',
        options: ['excretion', 'division of labour', 'conjugation', 'plasmolysis'],
        correctIndex: 1,
        explanation: 'Division of labour increases overall efficiency because specialised cells excel at dedicated functions.',
      },
    ],
  },
  {
    topicId: '0-1-5',
    readMinutes: 10,
    definitions: [
      {
        term: 'Autotrophic Nutrition',
        definition:
          'Mode of nutrition in which an organism synthesises its own complex organic food from simple inorganic raw materials (CO₂ and H₂O) using sunlight (photosynthetic) or chemical oxidation (chemosynthetic).',
      },
      {
        term: 'Heterotrophic Nutrition',
        definition:
          'Mode of nutrition in which an organism cannot manufacture its own food and must depend directly or indirectly on ready-made organic compounds from other organisms.',
      },
      {
        term: 'Holozoic Nutrition',
        definition:
          'Heterotrophic feeding involving five stages: ingestion of solid food, digestion (mechanical & enzymatic breakdown), absorption of soluble nutrients, assimilation into cells, and egestion of undigested waste.',
      },
      {
        term: 'Balanced Diet',
        definition:
          'A daily diet containing all seven food classes (carbohydrates, proteins, fats, vitamins, minerals, water, and roughage) in the right proportions for a person’s age, sex, and activity level.',
      },
    ],
    bigIdea:
      'Every living organism needs raw building blocks and fuel. Plants cook their own sugar from sunlight; animals eat plants or other animals, crush food with specialised teeth, digest it chemically along the gut, and absorb small molecules into blood.',
    sections: [
      {
        title: '1. Modes of Nutrition Across Living Organisms',
        paragraphs: [
          'Nutrition splits cleanly into Autotrophic (self-feeders) and Heterotrophic (other-feeders):',
        ],
        table: {
          headers: ['Mode', 'How Food Is Obtained', 'Classic Exam Examples'],
          rows: [
            ['Holophytic (Photosynthetic)', 'Traps sunlight with chlorophyll to make glucose from CO₂ + H₂O', 'Green plants, Spirogyra, Euglena (in light)'],
            ['Chemosynthetic', 'Uses energy from oxidising inorganic chemicals (H₂S, NH₃, Fe²⁺) without light', 'Nitrosomonas & Nitrobacter (nitrifying soil bacteria)'],
            ['Holozoic', 'Ingests, digests, absorbs, assimilates, and egests solid organic food', 'Humans, lions, goats, Amoeba, Paramecium'],
            ['Saprophytic', 'Secretes digestive enzymes OUTSIDE onto dead organic matter and absorbs soluble products', 'Mushroom, Rhizopus (bread mould), decay bacteria'],
            ['Parasitic', 'Lives on/in a living host, taking nutrients and harming the host', 'Tapeworm, Plasmodium, Dodder (Cuscuta), Mistletoe (partial)'],
            ['Symbiotic / Mutualistic', 'Two different species live closely together and BOTH benefit', 'Rhizobium in legume root nodules; Lichen (alga + fungus)'],
            ['Insectivorous (Carnivorous plants)', 'Green plants growing in nitrogen-poor bog soil that trap insects to digest protein for nitrates', 'Pitcher plant (Nepenthes), Venus flytrap, Sundew (Drosera)'],
          ],
        },
      },
      {
        title: '2. Seven Classes of Food, Vitamins, Minerals & Lab Food Tests',
        paragraphs: [
          'WAEC & JAMB practically guarantee marks on food classes, deficiency diseases, and reagent colour changes:',
        ],
        table: {
          headers: ['Nutrient', 'Biological Roles', 'Deficiency Disease / Lab Test'],
          rows: [
            ['Carbohydrates (C, H, O)', 'Primary quick energy source (glucose, starch, glycogen) + cellulose roughage', 'Starch → Iodine turns BLUE-BLACK · Reducing sugar (glucose) → Benedict’s/Fehling’s heated turns BRICK-RED'],
            ['Proteins (C, H, O, N, S)', 'Growth, tissue repair, enzymes, antibodies, haemoglobin', 'Deficiency: Kwashiorkor (swollen belly, reddish hair) · Test: Biuret (NaOH + CuSO₄) turns VIOLET/PURPLE'],
            ['Lipids (Fats & Oils)', 'Long-term energy store (2× carbohydrates), insulation, cell membranes', 'Test: Sudan III stains RED, or Translucent paper spot that stays grease-translucent'],
            ['Vitamins (A, B, C, D, K)', 'Co-enzymes/regulators: Vit A (vision), Vit B₁ (nerves), Vit C (gum/collagen), Vit D (Ca²⁺ absorption), Vit K (blood clotting)', 'Deficiencies: A → Night blindness; B₁ → Beriberi; C → Scurvy (bleeding gums); D → Rickets (bow legs)'],
            ['Mineral Salts', 'Fe (haemoglobin), Ca & P (bones/teeth), Iodine (thyroxine)', 'Deficiencies: Fe → Anaemia; Iodine → Goitre; Ca → Rickets/weak bones'],
            ['Water & Roughage', 'Water = solvent, coolant, transport; Roughage (cellulose) = adds bulk to trigger peristalsis', 'Lack of roughage causes constipation'],
          ],
        },
      },
      {
        title: '3. Mammalian Teeth, Dental Formula & The Digestive Canal',
        paragraphs: [
          'Four mammalian tooth types suit diet: Incisors (chisel-shaped for biting/cutting), Canines (pointed for tearing flesh), Premolars & Molars (broad ridged crowns for grinding/chewing).',
          'Adult humans have 32 teeth (Dental Formula per half-jaw: I 2/2, C 1/1, PM 2/2, M 3/3 = 16 × 2 = 32). Herbivores (sheep/rabbit) have a gap called a DIASTEMA (no canines) where the tongue rolls grass; carnivores (dog/lion) have sharp CARNASSIAL teeth (last upper premolar & first lower molar) for shearing meat off bone.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'How to Test a NON-Reducing Sugar (Sucrose)',
          body: 'Boiling sucrose with Benedict’s solution stays BLUE! You must first boil sucrose with dilute HCl (to hydrolyse sucrose into glucose + fructose), cool and neutralise with NaOH or NaHCO₃, and THEN heat with Benedict’s to get a BRICK-RED precipitate!',
        },
      },
    ],
    examTraps: [
      'A Saprophyte digests food EXTRACELLULARLY (outside its body) before absorbing nutrients — classic example is Rhizopus (bread mould) or Mushroom.',
      'Carnivorous plants (Pitcher plant, Sundew) DO photosynthesise — they trap insects specifically to obtain NITROGEN (nitrates) lacking in marshy soil!',
      'Herbivore jaw formula has 0 canines and a wide gap (diastema); Carnivores use carnassial teeth to slice flesh.',
    ],
    recap: [
      'Autotrophs (photosynthetic & chemosynthetic) vs Heterotrophs (holozoic, saprophytic, parasitic, mutualistic, insectivorous).',
      'Food tests: Starch (Iodine → Blue-black), Reducing sugar (Benedict’s + heat → Brick-red), Protein (Biuret → Purple), Fat (Sudan III → Red / grease spot).',
      'Deficiencies: Kwashiorkor (protein), Scurvy (Vit C), Rickets (Vit D / Ca), Beriberi (Vit B₁), Night blindness (Vit A), Goitre (Iodine), Anaemia (Iron).',
      'Human dental formula: I 2/2, C 1/1, PM 2/2, M 3/3 = 32 teeth.',
    ],
    quiz: [
      {
        id: '0-1-5-q1',
        question: 'Which mode of nutrition involves secreting digestive enzymes onto dead organic matter outside the body and absorbing soluble nutrients?',
        options: ['Holozoic nutrition', 'Saprophytic nutrition', 'Parasitic nutrition', 'Chemosynthesis'],
        correctIndex: 1,
        explanation: 'Saprophytes such as Rhizopus and mushrooms perform extracellular digestion on dead organisms.',
      },
      {
        id: '0-1-5-q2',
        question: 'Why do insectivorous plants such as the pitcher plant and sundew capture insects even though they possess green leaves?',
        options: [
          'They cannot photosynthesise glucose',
          'They live in nitrogen-poor soils and obtain nitrogen compounds from insect proteins',
          'Insects supply chlorophyll',
          'They lack roots completely',
        ],
        correctIndex: 1,
        explanation: 'Insect digestion supplies nitrates and amino acids scarce in boggy habitats.',
      },
      {
        id: '0-1-5-q3',
        question: 'A food sample mixed with dilute NaOH and a few drops of CuSO₄ (Biuret test) turns deep purple/violet. The sample contains',
        options: ['starch', 'reducing sugar', 'protein', 'lipid'],
        correctIndex: 2,
        explanation: 'Peptide bonds in proteins react with alkaline copper(II) ions to give a purple/violet colour.',
      },
      {
        id: '0-1-5-q4',
        question: 'Bleeding gums, slow wound healing, and fragile capillaries (scurvy) result from deficiency of',
        options: ['Vitamin A', 'Vitamin B₁', 'Vitamin C', 'Vitamin D'],
        correctIndex: 2,
        explanation: 'Vitamin C (ascorbic acid) is essential for collagen synthesis in gums and blood vessels.',
      },
      {
        id: '0-1-5-q5',
        question: 'What is the function of the toothless gap (diastema) seen in the jaw of a rabbit or sheep?',
        options: [
          'Tearing raw meat',
          'Providing space for the tongue to manipulate grass during chewing',
          'Storing venom',
          'Holding sharp carnassial blades',
        ],
        correctIndex: 1,
        explanation: 'Herbivores lack canines, leaving a diastema separating cropping incisors from grinding cheek teeth.',
      },
      {
        id: '0-1-5-q6',
        question: 'What steps must be added before Benedict’s solution gives a brick-red precipitate with a sucrose (table sugar) solution?',
        options: [
          'Add iodine directly',
          'Boil with dilute HCl to hydrolyse it, then neutralise with alkali before heating with Benedict’s',
          'Chill on ice for 20 minutes',
          'Add Sudan III dye',
        ],
        correctIndex: 1,
        explanation: 'Sucrose is a non-reducing sugar; acid hydrolysis breaks it into reducing glucose and fructose.',
      },
      {
        id: '0-1-5-q7',
        question: 'What is the dental formula of an adult human?',
        options: [
          'I 2/2, C 0/0, PM 3/3, M 3/3',
          'I 2/2, C 1/1, PM 2/2, M 3/3',
          'I 3/3, C 1/1, PM 4/4, M 2/3',
          'I 1/1, C 0/0, PM 2/2, M 3/3',
        ],
        correctIndex: 1,
        explanation: 'Each half of the upper and lower jaws has 2 incisors, 1 canine, 2 premolars, and 3 molars (8 × 4 = 32 total).',
      },
      {
        id: '0-1-5-q8',
        question: 'Nitrosomonas bacteria in soil manufacture organic food using chemical energy from ammonia oxidation without sunlight. This is',
        options: ['saprophytism', 'chemosynthesis', 'holozoic feeding', 'parasitism'],
        correctIndex: 1,
        explanation: 'Chemosynthetic autotrophs harness energy from inorganic chemical reactions rather than light.',
      },
    ],
  },
];
