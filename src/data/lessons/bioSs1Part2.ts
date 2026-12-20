import { TopicLesson } from './types';

export const BIO_SS1_PART_2: TopicLesson[] = [
  {
    topicId: '0-1-6',
    readMinutes: 9,
    diagramId: 'photosynthesis-flow',
    definitions: [
      {
        term: 'Photosynthesis',
        definition:
          'The biochemical process by which green plants, algae, and some bacteria manufacture organic carbohydrates (glucose) from carbon(IV) oxide and water using light energy absorbed by chlorophyll, releasing oxygen as a by-product.',
      },
      {
        term: 'Photolysis of Water',
        definition:
          'The light-dependent splitting of water molecules inside chloroplast grana into hydrogen ions (H⁺), electrons, and oxygen gas (O₂) using trapped solar energy.',
      },
      {
        term: 'Limiting Factor',
        definition:
          'The environmental factor (light intensity, CO₂ concentration, or temperature) in shortest supply that directly restricts the overall rate of photosynthesis at any given moment.',
      },
    ],
    bigIdea:
      'Leaves are solar-powered food kitchens. Light strikes chlorophyll to split water (releasing the oxygen we breathe!), then the dark stage stitches trapped hydrogen onto CO₂ to cook glucose — which plants promptly store as starch.',
    sections: [
      {
        title: '1. Balanced Chemical Equation & Raw Materials',
        paragraphs: [
          'Two inorganic raw materials enter the leaf: Water (absorbed by root hairs and lifted via xylem) and Carbon(IV) oxide (diffusing from air through stomata). Chlorophyll absorbs chiefly RED and BLUE-VIOLET light while reflecting green light.',
        ],
        equation: '6CO₂ + 6H₂O  —(light energy & chlorophyll)→  C₆H₁₂O₆ + 6O₂',
        bullets: [
          {
            label: 'Light-Dependent Stage (in Grana / Thylakoids)',
            detail: 'Chlorophyll absorbs photons, energises electrons to make ATP, and splits water (photolysis) into H⁺ + OH⁻; OH⁻ forms water and releases O₂ gas!',
          },
          {
            label: 'Light-Independent / Dark Stage (Calvin Cycle in Stroma)',
            detail: 'Does not require light directly (though it relies on ATP & NADPH from the light stage). Enzymes reduce CO₂ with hydrogen atoms to synthesise glucose (C₆H₁₂O₆), quickly converted to insoluble starch for daytime storage.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Where Does the Oxygen Gas Come From?',
          body: 'Heavy-isotope oxygen experiments proved that ALL O₂ gas released during photosynthesis comes from splitting WATER (H₂O) during photolysis — NEVER from carbon(IV) oxide!',
        },
      },
      {
        title: '2. Internal Leaf Structure & Adaptations',
        paragraphs: [
          'Inspecting a transverse section (TS) of a dicot leaf explains why every layer is built for peak photosynthesis:',
        ],
        table: {
          headers: ['Leaf Tissue / Feature', 'How It Maximises Photosynthesis'],
          rows: [
            ['Broad, flat thin lamina', 'Huge surface area to catch light + short diffusion distance for CO₂'],
            ['Upper Epidermis & Transparent Cuticle', 'Waterproof cuticle prevents drying out while letting sunlight pass straight through'],
            ['Palisade Mesophyll', 'Tightly packed columnar cells right under upper epidermis containing maximum chloroplasts'],
            ['Spongy Mesophyll', 'Irregular cells with large intercellular air spaces allowing rapid CO₂ & O₂ circulation'],
            ['Stomata & Guard Cells', 'Controllable pores (mostly on lower epidermis) opening in light for CO₂ intake'],
            ['Vascular Bundles (Xylem & Phloem)', 'Xylem delivers raw water; phloem exports cooked sucrose to roots, stems, and fruits'],
          ],
        },
      },
      {
        title: '3. Standard Laboratory Experiments (Testing a Leaf for Starch)',
        paragraphs: [
          'Before testing any leaf, destarch the potted plant in a dark cupboard for 48 hours so stored starch clears out. Then run the 4-step starch test: (1) Boil leaf in water (kills protoplasm, breaks cell walls); (2) Boil in methylated spirit/ethanol in a WATER BATH (decolourises chlorophyll safely — alcohol is flammable!); (3) Dip in warm water (softens brittle leaf); (4) Add Iodine solution (turns BLUE-BLACK where starch exists).',
        ],
        bullets: [
          {
            label: 'To show CO₂ is necessary',
            detail: 'Enclose one leaf inside a flask containing Potassium hydroxide (KOH) or Soda lime to absorb CO₂ (Moll’s half-leaf experiment). It stays brown with iodine!',
          },
          {
            label: 'To show Chlorophyll is necessary',
            detail: 'Use a variegated leaf (green + white patches like Croton or Coleus). Only the green chlorophyll areas turn blue-black.',
          },
          {
            label: 'To show Light is necessary',
            detail: 'Cover part of a destarched leaf with black paper/foil; only the exposed region turns blue-black.',
          },
        ],
      },
    ],
    examTraps: [
      'Always heat ethanol in a WATER BATH (never directly over a Bunsen flame) because methylated spirit/ethanol catches fire easily!',
      'KOH or NaOH (caustic potash/soda) absorbs CARBON(IV) OXIDE in photosynthesis experiments.',
      'Photosynthesis converts solar light energy into CHEMICAL energy locked inside glucose bonds.',
    ],
    recap: [
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (in chloroplast grana & stroma).',
      'Light stage (grana) splits water (photolysis → O₂ + H⁺ + ATP); Dark stage (stroma) reduces CO₂ to glucose.',
      'Leaf starch test: Boil in water → Ethanol water bath → Warm water rinse → Iodine.',
      'Variegated leaf tests chlorophyll; black paper tests light; KOH/NaOH tests CO₂; Elodea pondweed gas bubbles test O₂ (relights glowing splint).',
    ],
    quiz: [
      {
        id: '0-1-6-q1',
        question: 'The oxygen gas liberated during green-plant photosynthesis comes directly from the',
        options: ['carbon(IV) oxide', 'photolysis of water', 'breakdown of starch', 'soil nitrates'],
        correctIndex: 1,
        explanation: 'During the light-dependent stage in grana, water molecules split, releasing O₂ gas.',
      },
      {
        id: '0-1-6-q2',
        question: 'Where inside the chloroplast does the light-independent (Calvin cycle) synthesis of glucose take place?',
        options: ['Cellulose wall', 'Stroma', 'Mitochondrial cristae', 'Vacuole sap'],
        correctIndex: 1,
        explanation: 'Enzymes reducing CO₂ into sugars are dissolved in the watery stroma surrounding the grana.',
      },
      {
        id: '0-1-6-q3',
        question: 'During the laboratory starch test on a leaf, why is the leaf boiled in ethanol inside a water bath rather than over an open flame?',
        options: [
          'Ethanol boils only at 500°C',
          'Ethanol is highly flammable and would ignite near a naked flame',
          'Water turns ethanol blue-black',
          'Chlorophyll dissolves only in ice',
        ],
        correctIndex: 1,
        explanation: 'Heating ethanol indirectly in hot water safely extracts green chlorophyll without fire hazard.',
      },
      {
        id: '0-1-6-q4',
        question: 'Which reagent is placed inside a conical flask to absorb CO₂ in an experiment proving carbon(IV) oxide is essential for photosynthesis?',
        options: ['Iodine solution', 'Potassium hydroxide (KOH)', 'Distilled water', 'Benedict’s solution'],
        correctIndex: 1,
        explanation: 'Alkaline KOH (or NaOH) reacts with and removes CO₂ from the enclosed air around the leaf.',
      },
      {
        id: '0-1-6-q5',
        question: 'Which leaf tissue layer contains the highest density of chloroplasts for light absorption?',
        options: ['Lower epidermis', 'Palisade mesophyll', 'Upper cuticle', 'Xylem vessel'],
        correctIndex: 1,
        explanation: 'Columnar palisade cells sit directly beneath the transparent upper epidermis, packed with chloroplasts.',
      },
      {
        id: '0-1-6-q6',
        question: 'Why must a potted plant be kept in a dark cupboard for 48 hours before running photosynthesis experiments?',
        options: [
          'To kill all leaf cells',
          'To destarch the leaves so any newly formed starch proves active photosynthesis during the experiment',
          'To evaporate all water from the roots',
          'To turn white variegated patches green',
        ],
        correctIndex: 1,
        explanation: 'Darkness halts photosynthesis while respiration uses up pre-existing leaf starch.',
      },
      {
        id: '0-1-6-q7',
        question: 'A variegated Croton leaf has green and yellow/white patches. After 6 hours in sunlight and testing with iodine, which parts turn blue-black?',
        options: [
          'Only the white/yellow patches',
          'Only the green chlorophyll-containing regions',
          'The petiole stalk only',
          'The entire leaf turns uniform purple',
        ],
        correctIndex: 1,
        explanation: 'Starch forms strictly where chlorophyll was present to capture light energy.',
      },
      {
        id: '0-1-6-q8',
        question: 'If CO₂ concentration and temperature are already high inside a greenhouse at dawn, increasing light intensity speeds up photosynthesis because light is currently the',
        options: ['excretory product', 'limiting factor', 'catalyst poison', 'optimum pH'],
        correctIndex: 1,
        explanation: 'The rate of a multi-step process is governed by whichever required factor is in shortest supply.',
      },
    ],
  },
  {
    topicId: '0-1-7',
    readMinutes: 8,
    diagramId: 'enzyme-lock-key',
    definitions: [
      {
        term: 'Enzyme',
        definition:
          'A biological catalyst — almost always a globular protein — produced by living cells that speeds up biochemical reactions without being permanently consumed or altered at the end of the reaction.',
      },
      {
        term: 'Active Site',
        definition:
          'The specific three-dimensional pocket or cleft on an enzyme molecule whose shape precisely fits its target substrate molecule.',
      },
      {
        term: 'Denaturation',
        definition:
          'The permanent destruction of an enzyme’s three-dimensional shape (and active site) caused by excessive heat or extreme pH, causing complete loss of catalytic activity.',
      },
    ],
    bigIdea:
      'Digesting rice at 37°C without enzymes would take weeks. Enzymes lower the activation energy needed so reactions finish in seconds — working like specific keys fitting matching locks, sensitive to fever heat and acid/alkali pH.',
    sections: [
      {
        title: '1. Six Textbook Properties of Every Enzyme',
        paragraphs: [
          'Enzymes follow predictable physical rules tested repeatedly in objective and essay papers:',
        ],
        bullets: [
          {
            label: '1. Protein in nature',
            detail: 'Synthesised by ribosomes; destroyed by boiling heat, heavy metals (Hg²⁺, Pb²⁺), and extreme acids/alkalis.',
          },
          {
            label: '2. Substrate specificity (Lock & Key Hypothesis)',
            detail: 'Just as one key fits one padlock, each enzyme’s active site binds only its matching substrate (forming an Enzyme-Substrate Complex → Enzyme + Products).',
          },
          {
            label: '3. Reusable & needed in minute amounts',
            detail: 'Unchanged after releasing products, so a tiny quantity converts thousands of substrate molecules per second.',
          },
          {
            label: '4. Temperature-sensitive',
            detail: 'Cold temperatures (0°C) make enzymes INACTIVE temporarily (reversible upon warming!). Activity peaks at Optimum Temperature (~37°C in humans). Above ~50–60°C, enzymes DENATURE permanently (irreversible!).',
          },
          {
            label: '5. pH-sensitive',
            detail: 'Every enzyme has an optimum pH: Pepsin loves acidic stomach juice (pH 2); Salivary amylase prefers neutral pH (~6.8–7.0); Trypsin & Pancreatic lipase prefer alkaline small-intestine juice (pH ~8).',
          },
          {
            label: '6. Reversibility & Co-factors',
            detail: 'Many metabolic enzymes catalyse reactions in both directions and require non-protein helpers — mineral ions (activators like Cl⁻ for salivary amylase) or organic co-enzymes (derived from vitamins).',
          },
        ],
      },
      {
        title: '2. Complete Digestive Enzymes Table (Mouth → Stomach → Small Intestine)',
        paragraphs: [
          'Master where every enzyme is secreted, its optimum pH, its substrate, and its exact end product:',
        ],
        table: {
          headers: ['Region & Juice', 'Enzyme', 'Optimum pH', 'Reaction (Substrate → Product)'],
          rows: [
            ['Mouth (Saliva)', 'Salivary amylase (Ptyalin)', 'Neutral (~6.8)', 'Cooked starch → Maltose'],
            ['Stomach (Gastric juice + HCl)', 'Pepsin · Rennin (infants)', 'Acidic (~2.0)', 'Proteins → Polypeptides/Peptones · Soluble caseinogen → insoluble casein curd'],
            ['Duodenum (Pancreatic juice)', 'Pancreatic amylase · Trypsin · Lipase', 'Alkaline (~8.0)', 'Starch → Maltose · Proteins → Polypeptides · Lipids → Fatty acids + Glycerol'],
            ['Ileum (Intestinal juice / Succus entericus)', 'Maltase, Sucrase, Lactase · Erepsin (peptidases)', 'Alkaline (~8.0)', 'Maltose → Glucose; Sucrose → Glucose + Fructose; Lactose → Glucose + Galactose · Polypeptides → Amino acids'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Bile Is NOT an Enzyme!',
          body: 'Students constantly write that bile digests fats chemically. WRONG! Made by the liver and stored in the gall bladder, bile contains ZERO enzymes — it mechanically EMULSIFIES big fat blobs into tiny droplets (boosting surface area for Lipase) and neutralises acidic chyme from the stomach.',
        },
      },
    ],
    examTraps: [
      'Freezing an enzyme at 0°C only makes it INACTIVE (it recovers when warmed); boiling at 100°C DENATURES it permanently!',
      'Bile contains NO enzymes — it emulsifies fats physically and neutralises stomach acid.',
      'End products absorbed into blood capillaries in villi: Glucose & Amino acids; Fatty acids & Glycerol enter LACTEALS (lymph).',
    ],
    recap: [
      'Enzymes are protein catalysts acting via specific active sites (Lock-and-Key mechanism).',
      'Human optimum temperature ≈ 37°C; pH varies (Pepsin pH 2, Ptyalin pH 7, Trypsin/Lipase pH 8).',
      'Bile emulsifies lipids physically so pancreatic lipase can hydrolyse them into fatty acids + glycerol.',
      'Final soluble end-products of digestion: Monosaccharides (glucose), Amino acids, Fatty acids + Glycerol.',
    ],
    quiz: [
      {
        id: '0-1-7-q1',
        question: 'Which statement explains why boiling destroys enzyme activity permanently whereas chilling at 0°C does not?',
        options: [
          'Cold turns proteins into carbohydrates',
          'Excess heat breaks bonds maintaining the 3D active site shape (denaturation)',
          'Ice coats the substrate permanently',
          'Boiling consumes the substrate too fast',
        ],
        correctIndex: 1,
        explanation: 'High thermal vibration permanently unfolds the protein structure, distorting the active site.',
      },
      {
        id: '0-1-7-q2',
        question: 'Why does human pepsin work best in the stomach while trypsin works best in the duodenum?',
        options: [
          'Pepsin requires alkaline pH 8 while trypsin requires pH 2',
          'Pepsin has an acidic optimum (~pH 2) provided by gastric HCl, whereas trypsin requires alkaline pancreatic juice (~pH 8)',
          'Trypsin digests only carbohydrates',
          'Pepsin is not a protein',
        ],
        correctIndex: 1,
        explanation: 'Each enzyme’s active site is tuned to the hydrogen-ion concentration of its native organ.',
      },
      {
        id: '0-1-7-q3',
        question: 'What is the true biological role of bile in fat digestion?',
        options: [
          'It hydrolyses fats directly into glycerol using lipase',
          'It physically emulsifies large fat droplets into tiny droplets, increasing surface area for lipase',
          'It digests proteins into amino acids',
          'It lowers duodenal pH to 1.5',
        ],
        correctIndex: 1,
        explanation: 'Bile salts break large lipid globules into an emulsion without containing any digestive enzymes.',
      },
      {
        id: '0-1-7-q4',
        question: 'Which enzyme in human saliva begins carbohydrate digestion in the mouth?',
        options: ['Pepsin', 'Salivary amylase (ptyalin)', 'Maltase', 'Erepsin'],
        correctIndex: 1,
        explanation: 'Salivary amylase hydrolyses cooked starch into maltose at neutral pH.',
      },
      {
        id: '0-1-7-q5',
        question: 'The Lock-and-Key hypothesis explains which characteristic of enzymes?',
        options: [
          'Denaturation at 70°C',
          'High substrate specificity due to complementary active-site shape',
          'Solubility in lipids',
          'Ability to supply ATP',
        ],
        correctIndex: 1,
        explanation: 'Only a substrate whose molecular shape complements the enzyme’s active site can bind and react.',
      },
      {
        id: '0-1-7-q6',
        question: 'Which final end products are formed when proteins are completely digested in the ileum?',
        options: ['Glucose molecules', 'Fatty acids and glycerol', 'Amino acids', 'Peptones only'],
        correctIndex: 2,
        explanation: 'Peptidases (erepsin) split polypeptides down into soluble amino acids ready for absorption.',
      },
      {
        id: '0-1-7-q7',
        question: 'In infant mammals, the stomach enzyme rennin acts mainly to',
        options: [
          'emulsify cooking oil',
          'curdle soluble milk protein (caseinogen) into insoluble casein so it stays longer for digestion',
          'convert maltose to glucose',
          'kill bacteria with acid',
        ],
        correctIndex: 1,
        explanation: 'Curdling keeps milk inside the stomach long enough for pepsin to break down its proteins.',
      },
      {
        id: '0-1-7-q8',
        question: 'Which structure inside each intestinal villus absorbs most digested fatty acids and glycerol?',
        options: ['Blood capillary', 'Lacteal (lymph vessel)', 'Hepatic artery', 'Alveolus'],
        correctIndex: 1,
        explanation: 'Reassembled fat droplets enter the central lacteal vessel, whereas glucose and amino acids enter blood capillaries.',
      },
    ],
  },
  {
    topicId: '0-1-8',
    readMinutes: 8,
    definitions: [
      {
        term: 'Ecology',
        definition:
          'The scientific study of living organisms in relation to one another and to the physical and chemical environment in which they live.',
      },
      {
        term: 'Ecosystem',
        definition:
          'A self-supporting natural unit composed of living organisms (biotic community) interacting continuously with their non-living (abiotic) environment.',
      },
      {
        term: 'Ecological Niche',
        definition:
          'The exact functional role, feeding habits, activity schedule, and specific microhabitat an organism occupies within its ecosystem (its "profession", whereas habitat is its "address").',
      },
      {
        term: 'Population vs Community',
        definition:
          'A Population is all individuals of the SAME species living in a given area at one time; a Community consists of ALL interacting populations of DIFFERENT species sharing a habitat.',
      },
    ],
    bigIdea:
      'Nothing alive exists in a vacuum. Ecology zooms out to see how sunshine, rain, soil pH, predators, and plants pull on each other inside an ecosystem — and equips you with the weather & sampling tools needed to measure a real habitat.',
    sections: [
      {
        title: '1. Core Ecological Hierarchy & Terms',
        paragraphs: [
          'WAEC Section A and Theory love asking definitions separating Habitat, Niche, Population, Community, Ecosystem, and Biosphere:',
        ],
        bullets: [
          {
            label: 'Biosphere',
            detail: 'The global zone of Earth supporting life — combining lithosphere (land), hydrosphere (water), and lower atmosphere (air).',
          },
          {
            label: 'Biome',
            detail: 'A huge regional ecosystem sharing similar climate and climax vegetation (e.g. Tropical Rainforest, Guinea Savanna).',
          },
          {
            label: 'Habitat vs Niche',
            detail: 'Habitat is where an organism lives (e.g. decaying log or freshwater pond); Niche is how it makes a living there (e.g. feeding on wood termites at night). Two species sharing the exact same niche cannot coexist indefinitely (Competitive Exclusion).',
          },
        ],
      },
      {
        title: '2. Biotic vs Abiotic Factors',
        paragraphs: [
          'An ecosystem runs on continuous interaction between living (biotic) and non-living (abiotic) components:',
        ],
        table: {
          headers: ['Factor Category', 'Key Examples', 'Biological Impact'],
          rows: [
            ['Climatic (Abiotic)', 'Temperature, rainfall, sunlight, wind, relative humidity', 'Controls enzyme rates, transpiration, dormancy, and biome distribution'],
            ['Edaphic / Soil (Abiotic)', 'Soil pH, mineral salts, humus, water-holding capacity, soil air', 'Determines which crops and wild plants thrive'],
            ['Topographic (Abiotic)', 'Slope gradient, altitude, aspect', 'Steep slopes erode fast; high altitude lowers temperature & O₂'],
            ['Biotic Factors', 'Competition, predation, parasitism, mutualism, food availability, human activity', 'Shapes population density, adaptations, and community structure'],
          ],
        },
      },
      {
        title: '3. Ecological Measuring Instruments (Exam Practicals)',
        paragraphs: [
          'Memorise the exact match between every physical factor and its measuring instrument:',
        ],
        table: {
          headers: ['Ecological Factor', 'Measuring Instrument'],
          rows: [
            ['Wind speed', 'Anemometer (revolving cups)'],
            ['Wind direction', 'Wind vane'],
            ['Relative humidity', 'Hygrometer (wet-and-dry bulb thermometer)'],
            ['Rainfall amount', 'Rain gauge (in mm)'],
            ['Atmospheric pressure', 'Barometer'],
            ['Light intensity (land / water)', 'Photometer / Light meter (land); Secchi disc measures water turbidity/transparency'],
            ['Slope gradient', 'Slope gauge / Clinometer'],
          ],
        },
      },
    ],
    examTraps: [
      'Anemometer measures wind SPEED; Wind Vane shows wind DIRECTION (never swap them!).',
      'Hygrometer measures relative HUMIDITY; Hydrometer measures liquid DENSITY!',
      'Population = SAME species only (all tilapia in a pond); Community = ALL living species in that pond (tilapia + frogs + water lilies + algae).',
    ],
    recap: [
      'Population (one species) → Community (all living species) → Ecosystem (community + abiotic environment) → Biosphere.',
      'Habitat = address; Ecological niche = role/profession in the ecosystem.',
      'Abiotic = climatic, edaphic (soil), topographic; Biotic = predation, competition, symbiosis.',
      'Know instruments: Anemometer (wind speed), Hygrometer (humidity), Secchi disc (turbidity), Rain gauge (rainfall).',
    ],
    quiz: [
      {
        id: '0-1-8-q1',
        question: 'All the tilapia, frogs, water lilies, and microscopic algae living together in a freshwater pond form a',
        options: ['population', 'biome', 'biotic community', 'niche'],
        correctIndex: 2,
        explanation: 'Multiple interacting species sharing the same habitat constitute a biological community.',
      },
      {
        id: '0-1-8-q2',
        question: 'Which term best defines the specific functional role and feeding position of an organism within its ecosystem?',
        options: ['Habitat', 'Biosphere', 'Ecological niche', 'Edaphic factor'],
        correctIndex: 2,
        explanation: 'Habitat is where an organism lives; ecological niche describes what it eats, when it is active, and how it interacts.',
      },
      {
        id: '0-1-8-q3',
        question: 'Which instrument is used to measure wind speed during an ecological field survey?',
        options: ['Wind vane', 'Anemometer', 'Hygrometer', 'Barometer'],
        correctIndex: 1,
        explanation: 'A cup anemometer measures wind speed, whereas a wind vane points to wind direction.',
      },
      {
        id: '0-1-8-q4',
        question: 'Soil pH, humus content, and soil aeration are classified under which ecological group?',
        options: ['Climatic factors', 'Edaphic factors', 'Biotic factors', 'Topographic factors'],
        correctIndex: 1,
        explanation: 'Edaphic factors relate specifically to physical and chemical properties of soil.',
      },
      {
        id: '0-1-8-q5',
        question: 'Which instrument measures atmospheric relative humidity in a habitat?',
        options: ['Hydrometer', 'Hygrometer', 'Photometer', 'Secchi disc'],
        correctIndex: 1,
        explanation: 'A wet-and-dry bulb hygrometer determines relative humidity; a hydrometer measures liquid specific gravity.',
      },
      {
        id: '0-1-8-q6',
        question: 'An ecosystem is accurately defined as',
        options: [
          'all non-living rocks in a valley',
          'a self-sustaining unit formed by living communities interacting with their abiotic environment',
          'individuals of one species only',
          'a laboratory aquarium with no plants',
        ],
        correctIndex: 1,
        explanation: 'An ecosystem unites both biotic organisms and abiotic energy/mineral cycles.',
      },
      {
        id: '0-1-8-q7',
        question: 'Which of the following is a BIOTIC factor in a savanna grassland?',
        options: ['Annual rainfall', 'Grazing antelopes and lions', 'Soil temperature', 'Wind velocity'],
        correctIndex: 1,
        explanation: 'Living organisms and their interactions (predation, grazing, competition) are biotic factors.',
      },
      {
        id: '0-1-8-q8',
        question: 'A Secchi disc is lowered into a lake to determine',
        options: ['water temperature', 'water transparency (turbidity)', 'wind speed', 'dissolved urea'],
        correctIndex: 1,
        explanation: 'The depth at which the black-and-white disc vanishes shows how clear or murky the water is for light penetration.',
      },
    ],
  },
  {
    topicId: '0-1-9',
    readMinutes: 8,
    definitions: [
      {
        term: 'Habitat',
        definition:
          'The natural dwelling place or physical environment providing shelter, food, and breeding conditions where a particular organism lives.',
      },
      {
        term: 'Estuary (Brackish Water)',
        definition:
          'A partially enclosed coastal body of water where freshwater rivers meet and mix with salty ocean tides, creating fluctuating salinity.',
      },
      {
        term: 'Nigerian Biome',
        definition:
          'A major regional ecological zone shaped primarily by Nigeria’s south-to-north decline in annual rainfall and length of the dry season (from Mangrove Swamp to Sahel Savanna).',
      },
    ],
    bigIdea:
      'Life thrives across three major arenas: Aquatic habitats (salty oceans, mixing estuaries, and fresh rivers), Terrestrial habitats (soil & biomes), and Arboreal habitats (treetops). Travel north across Nigeria from the Niger Delta to Lake Chad and falling rainfall paints clear plant zones along the map.',
    sections: [
      {
        title: '1. Aquatic Habitats: Marine, Estuarine & Freshwater',
        paragraphs: [
          'Water covers over 70% of Earth and falls into three distinct salinity habitats:',
        ],
        table: {
          headers: ['Aquatic Type', 'Salinity & Key Zones', 'Characteristic Organisms'],
          rows: [
            ['Marine (Oceans/Seas)', 'High constant salinity (~3.5%); zones: Splash/Supratidal, Intertidal (littoral), Neritic, Oceanic (photic sunlit top vs aphotic dark abyssal floor)', 'Seaweeds, sharks, whales, crabs, barnacles, corals'],
            ['Estuarine (Delta/Lagoon)', 'Brackish water (salinity rises at high tide, drops at low tide); muddy oxygen-poor soil', 'Red mangrove (Rhizophora with stilt/breathing roots), mudskippers, periwinkles'],
            ['Freshwater', 'Very low salt (<0.5%); split into LENTIC (standing: lakes, ponds) and LOTIC (flowing: rivers, streams)', 'Water lilies, Spirogyra, tilapia, frogs, mosquito larvae'],
          ],
        },
        callout: {
          kind: 'mnemonic',
          title: 'Lentic vs Lotic Water Trick',
          body: 'LENTic = LAKES/ponds (still water where you can sit & relax); LOTic = LOTS of flowing movement (rivers & streams rushing past!).',
        },
      },
      {
        title: '2. Soil Types & Major Nigerian Terrestrial Biomes (South → North)',
        paragraphs: [
          'Terrestrial life sits on three main soil textures: Sandy (large grains, fast drainage, low nutrients), Clay (tiny particles, holds excess water/waterlogs easily), and Loamy (balanced sand + clay + silt + rich humus — best for crops!).',
          'Moving from Nigeria’s Atlantic coast northward toward the Sahara, rainfall drops steadily, creating six clear vegetation zones:',
        ],
        table: {
          headers: ['Nigerian Biome (South → North)', 'Climate & Rainfall', 'Typical Vegetation & Fauna'],
          rows: [
            ['1. Mangrove Swamp Forest', 'Coastal Niger Delta/Lagos; >2500 mm rain, brackish tidal mud', 'Red & white mangroves with stilt roots & pneumatophores; mudskippers, crabs'],
            ['2. Tropical Rainforest', 'Southern Nigeria; ~2000+ mm rain, hot & humid, 3–5 layered canopies', 'Mahogany, Iroko, Oil palm, epiphytes; monkeys, chimpanzees, hornbills'],
            ['3. Derived / Guinea Savanna', 'Middle Belt (wettest/tallest savanna); ~1000–1500 mm rain', 'Elephant grass, locust bean, shea butter trees; antelopes, lions, baboons'],
            ['4. Sudan Savanna', 'Northern states; ~600–1000 mm rain, long dry season', 'Shorter grasses, scattered Baobab & Acacia trees; camels, hyenas, guinea fowl'],
            ['5. Sahel Savanna (Semi-desert)', 'Far NE (Borno/Yobe); <500 mm rain, 8–9 dry months', 'Thorny shrubs, short sparse tufted grass; desert rodents, lizards, goats'],
          ],
        },
      },
    ],
    examTraps: [
      'Brackish water belongs to ESTUARINE habitats (where ocean tides meet freshwater rivers), such as Lagos Lagoon and the Niger Delta.',
      'Tropical Rainforests have the highest biodiversity and tallest layered tree canopies (buttress roots, drip-tip leaves, climbers/lianes).',
      'Loamy soil is best for farming because it balances aeration, drainage, and mineral/humus retention.',
    ],
    recap: [
      'Marine (high salt) · Estuarine (fluctuating brackish salt) · Freshwater (Lentic standing lakes vs Lotic flowing rivers).',
      'Loamy soil combines sand, clay, silt, and humus for ideal crop growth.',
      'Nigeria’s South-to-North vegetation belt: Mangrove Swamp → Tropical Rainforest → Guinea Savanna → Sudan Savanna → Sahel Savanna.',
    ],
    quiz: [
      {
        id: '0-1-9-q1',
        question: 'Which term describes an aquatic habitat such as a river mouth or lagoon where freshwater mixes with salty seawater?',
        options: ['Lentic freshwater', 'Estuarine habitat', 'Abyssal marine zone', 'Montane zone'],
        correctIndex: 1,
        explanation: 'Estuaries contain brackish water whose salinity fluctuates daily with ocean tides and river discharge.',
      },
      {
        id: '0-1-9-q2',
        question: 'Which sequence arranges major Nigerian biomes correctly from the Atlantic coast northward?',
        options: [
          'Sahel Savanna → Guinea Savanna → Rainforest → Mangrove Swamp',
          'Mangrove Swamp → Tropical Rainforest → Guinea Savanna → Sudan Savanna → Sahel Savanna',
          'Tropical Rainforest → Sahel Savanna → Mangrove Swamp → Sudan Savanna',
          'Sudan Savanna → Rainforest → Guinea Savanna → Mangrove Swamp',
        ],
        correctIndex: 1,
        explanation: 'Annual rainfall decreases progressively from the Niger Delta coast toward Lake Chad.',
      },
      {
        id: '0-1-9-q3',
        question: 'Ponds and lakes belong to which category of freshwater habitat?',
        options: ['Lotic habitat', 'Lentic habitat', 'Intertidal marine zone', 'Estuarine mudflat'],
        correctIndex: 1,
        explanation: 'Lentic refers to still or standing freshwater bodies; lotic refers to flowing rivers and streams.',
      },
      {
        id: '0-1-9-q4',
        question: 'Why are red mangrove trees able to breathe in waterlogged, oxygen-poor coastal mud?',
        options: [
          'They store liquid nitrogen in petals',
          'They possess aerial breathing roots (pneumatophores / lenticels on prop roots)',
          'They lack cellular respiration',
          'They live only inside dry sand dunes',
        ],
        correctIndex: 1,
        explanation: 'Upward-growing breathing roots carry lenticels above high-tide mud to pull atmospheric oxygen down.',
      },
      {
        id: '0-1-9-q5',
        question: 'Which soil type is ideal for agriculture because it balances water retention, aeration, drainage, and humus?',
        options: ['Pure sandy soil', 'Heavy clay soil', 'Loamy soil', 'Gravel'],
        correctIndex: 2,
        explanation: 'Loam blends sand, silt, clay, and organic humus without waterlogging or drying out rapidly.',
      },
      {
        id: '0-1-9-q6',
        question: 'Which biome exhibits distinct layered tree canopies, woody climbers (lianes), epiphytes, and buttress roots?',
        options: ['Sahel Savanna', 'Tropical Rainforest', 'Sudan Savanna', 'Tundra'],
        correctIndex: 1,
        explanation: 'Abundant rainfall and intense competition for sunlight produce multi-storey rainforest canopies.',
      },
      {
        id: '0-1-9-q7',
        question: 'Which marine zone lies at the ocean floor in perpetual darkness with zero photosynthesis?',
        options: ['Intertidal zone', 'Photic neritic zone', 'Benthic / Aphotic abyssal zone', 'Splash zone'],
        correctIndex: 2,
        explanation: 'Sunlight penetrates only the top ~200 m (photic zone); deep ocean floors are pitch-dark and aphotic.',
      },
      {
        id: '0-1-9-q8',
        question: 'Short thorny Acacia bushes and drought-hardy grasses typical of Nigeria’s far north belong to the',
        options: ['Mangrove Swamp', 'Tropical Rainforest', 'Sahel Savanna', 'Guinea Savanna'],
        correctIndex: 2,
        explanation: 'The Sahel receives less than 500 mm annual rain, favouring thorny xerophytic shrubs.',
      },
    ],
  },
  {
    topicId: '0-1-10',
    readMinutes: 8,
    definitions: [
      {
        term: 'Adaptation',
        definition:
          'Any inherited structural, physiological, or behavioural feature that equips an organism to survive, compete, and reproduce successfully in its specific habitat.',
      },
      {
        term: 'Xerophyte',
        definition:
          'A plant structurally and physiologically adapted to survive in very dry, arid, or desert habitats where water is scarce (e.g. Cactus, Acacia, Aloe).',
      },
      {
        term: 'Hydrophyte',
        definition:
          'A plant adapted to grow partly or wholly submerged in water or waterlogged habitats (e.g. Water lily, Water lettuce, Elodea).',
      },
      {
        term: 'Mesophyte',
        definition:
          'A terrestrial plant thriving in moderate moisture conditions without extreme drought or constant flooding (e.g. Maize, Hibiscus, Mango).',
      },
    ],
    bigIdea:
      'Put a cactus in a swamp or a water lily in the Sahara and both die quickly. Every successful plant and animal wears an inherited toolkit — thick waxy skin, air floats, camouflage, or concentrated urine — tailored to its exact environment.',
    sections: [
      {
        title: '1. Three Categories of Adaptation',
        paragraphs: [
          'Exams regularly ask you to classify an adaptation as Structural, Physiological, or Behavioural:',
        ],
        bullets: [
          {
            label: 'Structural (Morphological)',
            detail: 'Physical body parts: webbed feet of a duck, spines of a cactus, streamlined body and swim bladder of a fish, sharp curved beak of a hawk.',
          },
          {
            label: 'Physiological (Biochemical)',
            detail: 'Internal body chemistry: desert camel making water by breaking down hump fat and passing tiny concentrated urine; snake venom; aestivation/hibernation slowing metabolism.',
          },
          {
            label: 'Behavioural',
            detail: 'Actions and habits: birds migrating south for winter, lizards basking in morning sun then hiding in shade at noon, chameleons puffing up or changing colour, termites building shaded mounds.',
          },
        ],
      },
      {
        title: '2. Hydrophytes vs Mesophytes vs Xerophytes',
        paragraphs: [
          'Compare how plants redesign leaves, stomata, roots, and stems for water extremes:',
        ],
        table: {
          headers: ['Feature', 'Hydrophyte (Water Lily / Elodea)', 'Xerophyte (Cactus / Aloe)'],
          rows: [
            ['Cuticle', 'Very thin or absent (no need to stop drying out)', 'Very thick waxy cuticle to seal in water'],
            ['Leaves & Surface Area', 'Floating leaves broad; submerged leaves finely dissected to resist water currents', 'Leaves reduced to sharp SPINES to slash transpiration & deter grazers'],
            ['Stomata Position', 'Floating leaves have stomata on UPPER surface only (epi-stomatous!)', 'Sunken in pits surrounded by hairs, opening only at cool night'],
            ['Roots & Stems', 'Reduced/absent roots; spongy AIR-FILLED tissue (aerenchyma) for buoyancy', 'Very deep tap roots + wide shallow roots; fleshy green succulent stems storing water'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Where Are Stomata on a Floating Water Lily Leaf?',
          body: 'Land plants keep most stomata on the UNDERSIDE of leaves to hide from scorching sun. A floating water lily has water underneath — so its stomata sit strictly on the UPPER surface!',
        },
      },
      {
        title: '3. Key Animal Adaptations Tested in WAEC & JAMB',
        paragraphs: [
          'Know specific adaptive pairings across insects, birds, fishes, and desert mammals:',
        ],
        bullets: [
          {
            label: 'Tapeworm (Endoparasite)',
            detail: 'Hooks & suckers to grip gut wall, thick mucus-resisting cuticle, flattened body for huge diffusion area, zero digestive system, and massive egg output.',
          },
          {
            label: 'Fish (Tilapia)',
            detail: 'Streamlined shape, mucus-coated overlapping scales, paired fins for steering/balance, gills for dissolved O₂, lateral line to sense water vibrations, and swim bladder for buoyancy.',
          },
          {
            label: 'Bird Beaks & Feet',
            detail: 'Duck: flat serrated beak (straining mud) + webbed feet (swimming). Hawk: hooked tearing beak + sharp talons. Sunbird: long slender curved beak for nectar.',
          },
          {
            label: 'Camouflage & Mimicry',
            detail: 'Chameleon colour change & stick-insect shape hide from predators (camouflage); harmless hoverflies copying wasp warning stripes (mimicry).',
          },
        ],
      },
    ],
    examTraps: [
      'Hydrophytes float easily using spongy air-filled tissue called AERENCHYMA.',
      'A camel does NOT store liquid water in its hump — its hump stores FAT, which yields metabolic water when respired!',
      'Cactus stems are green because they take over photosynthesis after leaves shrink into spines.',
    ],
    recap: [
      'Adaptations are Structural (physical), Physiological (internal chemistry), or Behavioural (actions).',
      'Xerophytes save water via waxy cuticles, spine leaves, sunken night stomata, succulent stems, and deep/widespread roots.',
      'Hydrophytes have upper-leaf stomata, reduced roots, thin cuticles, and buoyant aerenchyma.',
      'Fish use swim bladders & lateral lines; endoparasites like tapeworms use hooks/suckers & thick cuticles.',
    ],
    quiz: [
      {
        id: '0-1-10-q1',
        question: 'Which plant tissue enables floating hydrophytes like water lettuce and water lily to stay buoyant on water?',
        options: ['Sclerenchyma', 'Aerenchyma (spongy air-space tissue)', 'Collenchyma', 'Lignified xylem'],
        correctIndex: 1,
        explanation: 'Large intercellular air chambers in aerenchyma reduce density for floating and carry oxygen downward.',
      },
      {
        id: '0-1-10-q2',
        question: 'Why are the leaves of desert cacti reduced to sharp spines?',
        options: [
          'To trap raindrops inside flowers',
          'To minimise surface area for transpiration and deter grazing animals',
          'To increase root pressure',
          'To attract pollinators',
        ],
        correctIndex: 1,
        explanation: 'Shrinking leaves to spines drastically cuts water loss while the green stem carries out photosynthesis.',
      },
      {
        id: '0-1-10-q3',
        question: 'Where are stomata located on a floating water-lily leaf?',
        options: [
          'Strictly on the lower submerged surface',
          'On the upper sunlit surface exposed to air',
          'Inside the root hairs only',
          'Water lilies have zero stomata',
        ],
        correctIndex: 1,
        explanation: 'Since the underside sits directly on water, gaseous exchange occurs solely across the upper epidermis.',
      },
      {
        id: '0-1-10-q4',
        question: 'Which fish organ allows Tilapia to adjust its depth and hover effortlessly without sinking?',
        options: ['Operculum', 'Lateral line', 'Swim bladder', 'Anal fin'],
        correctIndex: 2,
        explanation: 'Adjusting gas volume inside the swim bladder changes body buoyancy to match water depth.',
      },
      {
        id: '0-1-10-q5',
        question: 'An agama lizard basking on a sunny wall at 8 a.m. and retreating under a rock at 1 p.m. shows a',
        options: [
          'structural adaptation',
          'behavioural adaptation',
          'parasitic mutation',
          'xerophytic reflex',
        ],
        correctIndex: 1,
        explanation: 'Cold-blooded reptiles regulate temperature actively through daily behavioural choices.',
      },
      {
        id: '0-1-10-q6',
        question: 'How does an intestinal tapeworm resist being digested by the host’s proteases?',
        options: [
          'It swims fast with webbed feet',
          'It possesses a thick protective cuticle (tegument) resistant to host enzymes',
          'It contains chlorophyll',
          'It breathes through spiracles',
        ],
        correctIndex: 1,
        explanation: 'Its non-living outer cuticle shields internal tissues from gastric acid and digestive enzymes.',
      },
      {
        id: '0-1-10-q7',
        question: 'Which combination of bird traits fits a swimming filter-feeder like a duck?',
        options: [
          'Hooked tearing beak and sharp talons',
          'Flat broad serrated beak and webbed feet',
          'Long slender beak and perching toes',
          'Short conical beak and long stilts',
        ],
        correctIndex: 1,
        explanation: 'Serrated edges strain mud/water plants while webbed toes paddle efficiently.',
      },
      {
        id: '0-1-10-q8',
        question: 'Desert kangaroo rats producing tiny volumes of highly concentrated urine is an example of',
        options: [
          'behavioural adaptation',
          'physiological adaptation',
          'mimicry',
          'autotrophic nutrition',
        ],
        correctIndex: 1,
        explanation: 'Internal biochemical/kidney water conservation is a physiological adaptation.',
      },
    ],
  },
  {
    topicId: '0-1-11',
    readMinutes: 9,
    diagramId: 'food-pyramid',
    definitions: [
      {
        term: 'Food Chain',
        definition:
          'A linear feeding sequence showing the one-way transfer of food energy from a green producer through successive consumer trophic levels (e.g. Grass → Grasshopper → Lizard → Hawk).',
      },
      {
        term: 'Food Web',
        definition:
          'A complex network of interlocking food chains within an ecosystem, showing multiple realistic feeding relationships among organisms.',
      },
      {
        term: 'Trophic Level',
        definition:
          'Each step or feeding position an organism occupies in a food chain (1st = Producers, 2nd = Primary consumers, 3rd = Secondary consumers, etc.).',
      },
    ],
    bigIdea:
      'Every bite of food is passing captured sunlight up the ladder. Because ~90% of energy leaks away as body heat and movement at every jump, food chains rarely go past 4 or 5 links — while decomposers quietly recycle dead atoms back to plants.',
    sections: [
      {
        title: '1. Producers, Consumers, Decomposers & Trophic Arrows',
        paragraphs: [
          'Remember: arrows in a food chain ALWAYS point in the direction of ENERGY FLOW (from the organism being eaten TO the eater — NEVER backward!).',
        ],
        bullets: [
          {
            label: 'Trophic Level 1 — Producers (Autotrophs)',
            detail: 'Green plants, phytoplankton, algae. Capture solar energy (~1% of incident sunlight) to fix CO₂ into chemical food.',
          },
          {
            label: 'Trophic Level 2 — Primary Consumers (Herbivores)',
            detail: 'Feed directly on plants: goat, grasshopper, tadpole, zooplankton.',
          },
          {
            label: 'Trophic Level 3 & 4 — Secondary & Tertiary Consumers',
            detail: 'Carnivores and omnivores eating other animals (toad → snake → hawk).',
          },
          {
            label: 'Decomposers (Saprophytes)',
            detail: 'Bacteria and fungi that digest dead bodies and dung, returning CO₂ and mineral nitrates/phosphates to air and soil.',
          },
        ],
      },
      {
        title: '2. The 10% Energy Rule & Ecological Pyramids',
        paragraphs: [
          'Only about 10% of energy at one trophic level builds new biomass available to the next consumer; ~90% is lost via cellular respiration heat, movement, and undigested faeces. This explains why lions are far rarer than antelopes and zebras!',
        ],
        table: {
          headers: ['Pyramid Type', 'What It Measures', 'Can It Ever Be Inverted?'],
          rows: [
            ['Pyramid of Numbers', 'Total count of individual organisms at each level', 'YES! E.g. 1 giant mango tree feeding 10,000 aphids/caterpillars!'],
            ['Pyramid of Biomass', 'Total dry living mass (g/m²) at each level', 'Rarely (only in fast-reproducing ocean phytoplankton eaten by heavier zooplankton)'],
            ['Pyramid of Energy', 'Total energy (kJ/m²/yr) flowing through each level', 'NEVER! Always upright because energy is lost at every upward step (2nd Law of Thermodynamics)'],
          ],
        },
      },
      {
        title: '3. Nutrient Recycling: Carbon & Nitrogen Cycles',
        paragraphs: [
          'While energy flows ONE WAY from Sun → Plants → Consumers → Lost Heat, matter (carbon & nitrogen atoms) recycles endlessly:',
        ],
        bullets: [
          {
            label: 'Carbon Cycle',
            detail: 'CO₂ is REMOVED from air solely by Photosynthesis; CO₂ is RETURNED to air by Respiration (plants, animals, microbes), Decomposition, and Combustion (burning wood/fossil fuels).',
          },
          {
            label: 'Nitrogen Cycle Key Bacteria',
            detail: 'Nitrogen-fixing bacteria (Rhizobium in legume root nodules, Azotobacter free in soil) convert N₂ gas → nitrates/ammonia. Putrefying bacteria turn dead protein → ammonium. Nitrifying bacteria (Nitrosomonas: NH₄⁺ → NO₂⁻; Nitrobacter: NO₂⁻ → NO₃⁻) make usable nitrates! Denitrifying bacteria (Pseudomonas in waterlogged soil) turn nitrates back into useless N₂ gas!',
          },
        ],
      },
    ],
    examTraps: [
      'A Pyramid of ENERGY can NEVER be inverted; a Pyramid of NUMBERS CAN be inverted (e.g. one big tree supporting thousands of insects or parasites).',
      'Energy flows ONE WAY; Nutrients (Carbon, Nitrogen, Water) CYCLE endlessly.',
      'Nitrosomonas oxidises Ammonia → Nitrite; Nitrobacter oxidises Nitrite → Nitrate!',
    ],
    recap: [
      'Food chain arrows point from eaten organism to consumer (energy flow).',
      '~10% of energy passes upward per trophic level; ~90% is lost as heat/waste.',
      'Pyramids of Energy are always upright; Pyramids of Numbers can invert.',
      'Carbon returns via respiration, decay, and burning; Nitrogen uses fixing, putrefying, nitrifying (Nitrosomonas/Nitrobacter), and denitrifying bacteria.',
    ],
    quiz: [
      {
        id: '0-1-11-q1',
        question: 'In the food chain Maize → Grasshopper → Lizard → Hawk, which organism occupies the third trophic level?',
        options: ['Maize', 'Grasshopper', 'Lizard', 'Hawk'],
        correctIndex: 2,
        explanation: '1st = Maize (producer), 2nd = Grasshopper (primary consumer), 3rd = Lizard (secondary consumer).',
      },
      {
        id: '0-1-11-q2',
        question: 'Why do natural terrestrial food chains rarely exceed four or five trophic levels?',
        options: [
          'Hawks dislike eating snakes',
          'Roughly 90% of energy is lost as heat/waste at each step, leaving too little to support higher tiers',
          'Producers stop growing after level 3',
          'Carbon cannot recycle past four organisms',
        ],
        correctIndex: 1,
        explanation: 'Only ~10% of energy passes to the next level, so available energy dwindles rapidly.',
      },
      {
        id: '0-1-11-q3',
        question: 'Which ecological pyramid can NEVER be inverted in any stable ecosystem?',
        options: [
          'Pyramid of numbers',
          'Pyramid of energy',
          'Pyramid of biomass in plankton',
          'Parasite food-chain pyramid',
        ],
        correctIndex: 1,
        explanation: 'Energy always decreases upward because energy cannot be created and heat is lost at every transfer.',
      },
      {
        id: '0-1-11-q4',
        question: 'If producers trap 20,000 kJ of energy, roughly how much energy reaches a secondary consumer (Level 3)?',
        options: ['2,000 kJ', '200 kJ', '20 kJ', '18,000 kJ'],
        correctIndex: 1,
        explanation: 'Level 1 = 20,000 kJ → Level 2 (10%) = 2,000 kJ → Level 3 (10%) = 200 kJ.',
      },
      {
        id: '0-1-11-q5',
        question: 'Which soil bacteria oxidise toxic nitrites (NO₂⁻) into plant-usable nitrates (NO₃⁻) during the nitrogen cycle?',
        options: ['Rhizobium', 'Nitrosomonas', 'Nitrobacter', 'Pseudomonas'],
        correctIndex: 2,
        explanation: 'Nitrosomonas turns ammonium into nitrite; Nitrobacter completes nitrification from nitrite to nitrate.',
      },
      {
        id: '0-1-11-q6',
        question: 'Which single natural process removes carbon(IV) oxide from the atmosphere and locks it into organic food?',
        options: ['Respiration', 'Combustion', 'Photosynthesis', 'Putrefaction'],
        correctIndex: 2,
        explanation: 'Photosynthetic producers fix inorganic atmospheric CO₂ into carbohydrates.',
      },
      {
        id: '0-1-11-q7',
        question: 'Why does a pyramid of numbers look upside down when mapping 1 Iroko tree → 5,000 caterpillars → 20,000 mites?',
        options: [
          'Energy increases at higher levels',
          'A single huge producer supports thousands of much smaller herbivores and parasites',
          'Caterpillars perform photosynthesis',
          'Decomposers invert sunlight',
        ],
        correctIndex: 1,
        explanation: 'Counting headcount ignores individual organism size, inverting the base when one massive tree hosts swarms.',
      },
      {
        id: '0-1-11-q8',
        question: 'Why do farmers dislike waterlogged clay soils with denitrifying bacteria like Pseudomonas?',
        options: [
          'They convert precious soil nitrates back into nitrogen gas lost to air',
          'They turn water into sugar',
          'They fix too much atmospheric nitrogen',
          'They kill all aphids',
        ],
        correctIndex: 0,
        explanation: 'Anaerobic denitrifying bacteria deplete soil nitrate fertility by releasing N₂ back into the atmosphere.',
      },
    ],
  },
];
