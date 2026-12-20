import { TopicLesson } from './types';

export const BIO_SS3_PART_2: TopicLesson[] = [
  {
    topicId: '0-3-6',
    readMinutes: 9,
    definitions: [
      {
        term: 'Population',
        definition:
          'A group of organisms of the same species living together and interbreeding within a defined geographical area at a specific time.',
      },
      {
        term: 'Population Density',
        definition:
          'The number of individuals of a species per unit area (terrestrial) or unit volume (aquatic), calculated as Total Population Size ÷ Total Area (or Volume).',
      },
      {
        term: 'Natality vs Mortality',
        definition:
          'Natality (birth rate) is the rate at which new individuals are produced per unit time; Mortality (death rate) is the rate at which individuals die per unit time.',
      },
      {
        term: 'Capture-Mark-Recapture (Lincoln Index)',
        definition:
          'An indirect sampling technique used to estimate the total size of mobile animal populations by capturing, harmlessly marking, releasing, and resampling them after mixing.',
      },
    ],
    bigIdea:
      'You cannot count every blade of grass in a field or every tilapia in a lake one by one. Ecologists combine clever sampling apparatus with simple algebra to measure population size, density, and growth limits accurately.',
    sections: [
      {
        title: '1. Ecological Sampling Apparatus & Field Methods',
        paragraphs: [
          'Choosing the right tool depends on whether the organism is rooted, crawling, flying, microscopic, or buried in soil:',
        ],
        table: {
          headers: ['Method / Instrument', 'Target Organisms', 'Standard Procedure & Precaution'],
          rows: [
            ['Quadrat (e.g. 1 m × 1 m frame)', 'Stationary plants & slow ground animals (Tridax, snails)', 'Throw RANDOMLY multiple times (avoiding bias!) to find mean density, frequency, and percentage cover'],
            ['Line & Belt Transect', 'Distribution change across environmental gradients (e.g. pond edge to dry bush)', 'Stretch a marked tape across the gradient; record organisms touching the line (line) or within a strip (belt)'],
            ['Capture-Mark-Recapture', 'Fast mobile animals (fish, lizards, grasshoppers)', 'Capture n₁, mark harmlessly (non-toxic, waterproof paint), release, allow mixing, recapture n₂ noting m marked'],
            ['Sweep Net / Pooter', 'Flying or shrub insects / tiny crevice insects', 'Sweep net brushes foliage; Pooter sucks tiny insects safely through a gauze-protected tube'],
            ['Pitfall Trap / Tullgren Funnel', 'Nocturnal ground beetles / tiny soil & leaf-litter invertebrates', 'Pitfall = buried jar level with soil; Tullgren funnel = lamp heat drives soil animals down into preservative'],
            ['Secchi Disc', 'Water transparency / turbidity indicator', 'Black-and-white disc lowered on calibrated string until it disappears from view'],
          ],
        },
        equation: 'Population Density = Total Count ÷ Total Area Sampled   |   Lincoln Index:  N = (n₁ × n₂) / m',
        callout: {
          kind: 'example',
          title: 'Worked Exam Calculations (Quadrat & Lincoln Index)',
          body: '1) Quadrat: Five 1 m² random throws inside a 200 m² field contain 10, 14, 8, 12, and 16 Tridax plants. Mean density = (60 ÷ 5) = 12 plants/m². Estimated total population = 12 × 200 = 2,400 plants.  2) Lincoln Index: Caught & marked 40 lizards (n₁). Two days later caught 50 lizards (n₂), of which 10 were marked (m). N = (40 × 50) ÷ 10 = 200 lizards!',
        },
      },
      {
        title: '2. Population Growth Curves & Limiting Factors',
        paragraphs: [
          'Net population change depends on four rates: Population Change = (Natality + Immigration) − (Mortality + Emigration). In an ideal unlimited environment, growth follows an exponential J-shaped curve. In real nature, environmental resistance slows growth at Carrying Capacity (K), forming a realistic S-shaped (Sigmoid) curve: Lag phase → Exponential (Log) phase → Deceleration → Stationary equilibrium phase.',
          'Density-Dependent Factors intensify as population density rises: intraspecific competition for food/light/space, contagious disease transmission, accumulation of toxic wastes, and predation. Density-Independent Factors kill organisms regardless of crowding: floods, earthquakes, volcanic eruptions, severe frosts, and bushfires.',
        ],
      },
    ],
    examTraps: [
      'Always state that quadrats MUST be thrown RANDOMLY to prevent personal bias toward lush patches.',
      'In Capture-Mark-Recapture, marks must NOT wash off, harm movement, or make prey conspicuous to predators, and animals must mix fully before recapture with no births/deaths/migration between catches.',
      'Floods, droughts, and earthquakes are DENSITY-INDEPENDENT; disease epidemics and food competition are DENSITY-DEPENDENT.',
    ],
    recap: [
      'Population density = individuals per unit area (e.g. plants/m²).',
      'Quadrat = stationary plants; Transect = zonation across slope/shore; Tullgren funnel = soil/litter mites.',
      'Lincoln Index N = (n₁ × n₂) ÷ m estimates mobile animal populations.',
      'Growth stabilises around Carrying Capacity (K) in an S-shaped sigmoid curve due to environmental resistance.',
    ],
    quiz: [
      {
        id: '0-3-6-q1',
        question: 'An ecologist catches and marks 30 tilapia (n₁) in a pond. Two days later she catches 40 tilapia (n₂) and finds 6 carry marks (m). What is the estimated pond population?',
        options: ['120', '200', '240', '720'],
        correctIndex: 1,
        explanation: 'By the Lincoln Index, N = (n₁ × n₂) ÷ m = (30 × 40) ÷ 6 = 200 tilapia.',
      },
      {
        id: '0-3-6-q2',
        question: 'Which apparatus is most appropriate for estimating the population density of Tridax procumbens on a school field?',
        options: ['Secchi disc', 'Quadrat', 'Tullgren funnel', 'Anemometer'],
        correctIndex: 1,
        explanation: 'A square quadrat frame thrown at random coordinates accurately samples stationary herbaceous plants.',
      },
      {
        id: '0-3-6-q3',
        question: 'If 80 water hyacinth plants are counted inside five 1 m² quadrat throws in a 100 m² lagoon edge, what are the mean density and estimated total population?',
        options: [
          '8 plants/m² and 800 plants',
          '16 plants/m² and 1,600 plants',
          '40 plants/m² and 4,000 plants',
          '16 plants/m² and 80 plants',
        ],
        correctIndex: 1,
        explanation: 'Mean density = 80 ÷ 5 = 16 plants/m²; total population = 16 × 100 = 1,600 plants.',
      },
      {
        id: '0-3-6-q4',
        question: 'Which factor regulating wild populations is density-INDEPENDENT?',
        options: [
          'Outbreak of contagious measles in a crowded colony',
          'Competition for soil nitrate among dense maize',
          'A sudden flash river flood submerging a valley',
          'Increased hawk predation on dense mice',
        ],
        correctIndex: 2,
        explanation: 'Physical catastrophes like floods and earthquakes strike regardless of how dense the population is.',
      },
      {
        id: '0-3-6-q5',
        question: 'A Tullgren funnel is specifically used in ecology to extract small arthropods from',
        options: ['fast-flowing rivers', 'soil and leaf litter', 'upper tree canopies', 'ocean plankton'],
        correctIndex: 1,
        explanation: 'Heat and light from a lamp above drive tiny soil invertebrates downward through a sieve into alcohol.',
      },
      {
        id: '0-3-6-q6',
        question: 'Which assumption is essential for the Lincoln Index (Capture-Mark-Recapture) estimate to remain valid?',
        options: [
          'Paint marks must wash off within one hour',
          'Marked animals must mix randomly and the mark must not increase predation or mortality',
          'Only juvenile females are counted',
          'Predators must double overnight',
        ],
        correctIndex: 1,
        explanation: 'Harmful or conspicuous marks violate equal recapture probability and skew the population estimate.',
      },
      {
        id: '0-3-6-q7',
        question: 'In a wild animal population, if (Natality + Immigration) equals (Mortality + Emigration), the population is',
        options: ['doubling exponentially', 'at zero net growth (stationary phase)', 'heading immediately to extinction', 'impossible to sample'],
        correctIndex: 1,
        explanation: 'When additions balance losses, total population size remains steady at carrying capacity.',
      },
      {
        id: '0-3-6-q8',
        question: 'Which sampling method best shows how plant species change continuously from dry hilltop down to a swampy riverbank?',
        options: ['Pooter', 'Line or belt transect', 'Pitfall trap', 'Sweep net'],
        correctIndex: 1,
        explanation: 'Transects measure ecological zonation across changing environmental gradients.',
      },
    ],
  },
  {
    topicId: '0-3-7',
    readMinutes: 10,
    definitions: [
      {
        term: 'Pollution',
        definition:
          'The release of harmful substances (pollutants) or damaging energy (noise, excess heat, radiation) into air, water, or land by human activities at rates exceeding the environment’s natural capacity to disperse, dilute, or degrade them.',
      },
      {
        term: 'Eutrophication',
        definition:
          'Excessive enrichment of freshwater bodies with mineral nutrients (nitrates and phosphates from sewage or farm fertilisers), triggering dense surface algal blooms whose subsequent bacterial decay depletes dissolved oxygen and suffocates aquatic animals.',
      },
      {
        term: 'Biomagnification (Bioaccumulation)',
        definition:
          'The progressive increase in concentration of persistent, non-biodegradable, fat-soluble toxins (such as DDT or mercury) at successively higher trophic levels along a food chain.',
      },
      {
        term: 'Biodegradable vs Non-Biodegradable Pollutant',
        definition:
          'Biodegradable pollutants (e.g. domestic sewage, food peelings, paper) can be broken down into harmless compounds by decomposer bacteria and fungi; Non-biodegradable pollutants (e.g. polythene plastics, glass, DDT, heavy metals) resist microbial decay and persist for decades.',
      },
    ],
    bigIdea:
      'Every shortcut in factories, generators, farms, and refuse disposal ripples through ecosystems — turning invisible gases into acid rain or global warming, and turning harmless-looking farm runoff into oxygen-starved dead lakes.',
    sections: [
      {
        title: '1. Major Types, Sources & Biological Effects of Pollution',
        paragraphs: [
          'WAEC expects precise links between each pollutant, its exact source, its physiological or ecological harm, and practical control measures:',
        ],
        table: {
          headers: ['Domain', 'Key Pollutants & Sources', 'Harmful Effects & Mechanisms'],
          rows: [
            ['Air Pollution', 'CO (incomplete combustion in generators/cars); SO₂ & NO₂ (fossil fuels); Smoke/soot/dust', 'CO binds haemoglobin irreversibly → carboxyhaemoglobin (suffocation); SO₂/NO₂ form acid rain (H₂SO₄/HNO₃) damaging leaves, lakes, and buildings'],
            ['Atmospheric Gases', 'Excess CO₂ & CH₄ (fossil fuels, deforestation, cattle); CFCs (old fridges/aerosols)', 'CO₂/CH₄ trap outgoing infrared radiation → Enhanced Greenhouse Effect / Global Warming; CFCs destroy stratospheric Ozone (O₃) → excess UV causing skin cancer & cataracts'],
            ['Water Pollution', 'Untreated sewage; excess NPK fertilisers; crude oil spills; heated power-station water', 'Sewage spreads cholera/typhoid; fertilisers trigger Eutrophication; oil blocks O₂ diffusion & clogs fish gills/bird feathers; warm water holds less dissolved O₂'],
            ['Land / Soil Pollution', 'Plastics, glass, heavy metals (Pb, Hg), persistent pesticides (DDT)', 'Non-biodegradable plastics choke livestock & soil; DDT/Hg biomagnify up food chains, poisoning top eagles/humans'],
            ['Noise Pollution', 'Generators, loudspeakers, traffic, aircraft', 'Hair-cell damage in cochlea (deafness), stress, hypertension, insomnia'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Five-Step Mechanism of Eutrophication (High-Yield Essay!)',
          body: 'Fertilisers do NOT poison fish directly first! (1) Excess nitrates/phosphates wash into river → (2) Surface ALGAL BLOOM grows explosively → (3) Thick surface scum blocks sunlight, killing submerged plants → (4) Dead algae & weeds sink and are decomposed by aerobic saprophytic bacteria → (5) Multiplying bacteria consume all dissolved O₂ → Fish & invertebrates suffocate!',
        },
      },
      {
        title: '2. Distinguishing Global Warming, Ozone Depletion & Acid Rain',
        paragraphs: [
          'Students frequently mix up atmospheric gases in MCQs. Keep these three mechanisms strictly separate: (1) Global Warming is driven by Greenhouse Gases (CO₂, CH₄, N₂O, water vapour) absorbing outgoing long-wave infrared heat in the troposphere, raising sea levels and disrupting rainfall. (2) Ozone Layer Depletion occurs in the stratosphere when chlorine free radicals split off Chlorofluorocarbons (CFCs) destroy O₃ molecules that normally shield Earth from ultraviolet (UV-B) radiation. (3) Acid Rain forms when Sulphur(IV) oxide (SO₂) and nitrogen oxides dissolve in atmospheric moisture to lower rainwater pH below 5.6, leaching soil minerals and corroding limestone.',
          'Control strategies include catalytic converters in car exhausts, unleaded/low-sulphur fuels, banning CFCs (Montreal Protocol), sewage treatment plants, proper landfilling and plastic recycling (3Rs: Reduce, Reuse, Recycle), and environmental regulation (NESREA in Nigeria).',
        ],
      },
    ],
    examTraps: [
      'Fertilisers kill lake fish indirectly via EUTROPHICATION (bacterial oxygen depletion), not direct acute toxicity.',
      'Carbon monoxide (CO) kills by forming stable Carboxyhaemoglobin, starving tissues of oxygen — NEVER confuse CO with CO₂ (greenhouse gas)!',
      'CFCs cause Ozone Depletion (UV risk); CO₂ & CH₄ drive Global Warming; SO₂ & NO₂ cause Acid Rain.',
    ],
    recap: [
      'CO → carboxyhaemoglobin; SO₂/NO₂ → acid rain; CO₂/CH₄ → global warming; CFCs → stratospheric ozone loss.',
      'Eutrophication: Nutrient runoff → algal bloom → light blocked → plant death → bacterial decay → dissolved O₂ collapse → fish death.',
      'DDT and mercury are non-biodegradable and biomagnify up trophic pyramids.',
      'Untreated sewage spreads waterborne bacterial diseases like cholera and typhoid.',
    ],
    quiz: [
      {
        id: '0-3-7-q1',
        question: 'Excess nitrate and phosphate fertilisers washed into a pond kill fish primarily because they trigger',
        options: [
          'instant freezing of pond water',
          'eutrophication leading to dissolved oxygen depletion by decomposer bacteria',
          'conversion of fish haemoglobin into chlorophyll',
          'rapid formation of ozone underwater',
        ],
        correctIndex: 1,
        explanation: 'Algal blooms block sunlight and crash; aerobic bacteria decomposing the dead organic matter strip dissolved oxygen from the water.',
      },
      {
        id: '0-3-7-q2',
        question: 'Why is carbon monoxide (CO) from indoor petrol generators rapidly fatal when inhaled?',
        options: [
          'It freezes lung alveoli',
          'It binds haemoglobin far more strongly than oxygen, forming carboxyhaemoglobin and halting oxygen transport',
          'It destroys gastric pepsin',
          'It turns into acid rain inside blood',
        ],
        correctIndex: 1,
        explanation: 'Carboxyhaemoglobin prevents red blood cells from carrying O₂ to brain and heart tissues.',
      },
      {
        id: '0-3-7-q3',
        question: 'Thinning of the stratospheric ozone (O₃) shield — raising skin cancer and cataract risk — is caused mainly by',
        options: ['methane', 'chlorofluorocarbons (CFCs)', 'nitrogen gas', 'sulphur'],
        correctIndex: 1,
        explanation: 'Chlorine radicals released from CFCs break down stratospheric ozone molecules.',
      },
      {
        id: '0-3-7-q4',
        question: 'Which pair of gases released from burning coal and oil dissolves in cloud moisture to cause acid rain?',
        options: [
          'Oxygen and nitrogen',
          'Sulphur(IV) oxide (SO₂) and nitrogen oxides (NO₂)',
          'Argon and helium',
          'Hydrogen and neon',
        ],
        correctIndex: 1,
        explanation: 'SO₂ and NO₂ oxidise and react with water vapour to yield sulphuric and nitric acids.',
      },
      {
        id: '0-3-7-q5',
        question: 'Why are top predatory fish-eating birds harmed much more severely by DDT or mercury in a lake than microscopic algae?',
        options: [
          'Birds drink more lake water directly',
          'Non-excreted toxins biomagnify (concentrate) at every higher trophic level',
          'Algae convert DDT into starch',
          'Birds breathe underwater',
        ],
        correctIndex: 1,
        explanation: 'Because each predator consumes many contaminated prey organisms, persistent fat-soluble toxins build to lethal levels.',
      },
      {
        id: '0-3-7-q6',
        question: 'Which set of pollutants consists ONLY of biodegradable materials?',
        options: [
          'Polythene bags and DDT',
          'Untreated domestic sewage and cassava peelings',
          'Broken glass bottles and mercury',
          'PVC pipes and nylon fishing nets',
        ],
        correctIndex: 1,
        explanation: 'Decomposer bacteria and fungi possess enzymes to digest organic sewage and plant waste cleanly.',
      },
      {
        id: '0-3-7-q7',
        question: 'How does a thick crude-oil spill in the Niger Delta mangroves kill aquatic fish and diving birds?',
        options: [
          'It doubles dissolved oxygen concentration',
          'It blocks air-to-water oxygen diffusion, clogs fish gills, and mats feathers reducing insulation',
          'It turns saltwater into fresh water',
          'It enriches underwater sunlight',
        ],
        correctIndex: 1,
        explanation: 'Surface oil films starve aquatic life of oxygen and physically coat respiratory and insulating surfaces.',
      },
      {
        id: '0-3-7-q8',
        question: 'Which greenhouse gases are the primary drivers of global warming by trapping infrared radiation?',
        options: ['Argon and helium', 'Carbon dioxide (CO₂) and methane (CH₄)', 'Oxygen and ozone only', 'Nitrogen gas'],
        correctIndex: 1,
        explanation: 'Rising fossil-fuel CO₂ and agricultural/landfill CH₄ enhance heat retention in the lower atmosphere.',
      },
    ],
  },
  {
    topicId: '0-3-8',
    readMinutes: 9,
    definitions: [
      {
        term: 'Conservation of Natural Resources',
        definition:
          'The planned, judicious, and sustainable management of natural resources (forests, wildlife, water, soil, and minerals) to prevent waste, degradation, or extinction while ensuring continued availability for present and future generations.',
      },
      {
        term: 'Renewable vs Non-Renewable Resources',
        definition:
          'Renewable resources can replenish themselves naturally within human lifespans if managed sustainably (e.g. forests, fish, fertile soil, water, solar energy); Non-renewable resources exist in finite geological reserves and cannot be replaced once exhausted (e.g. crude oil, coal, tin, limestone).',
      },
      {
        term: 'Afforestation vs Reforestation',
        definition:
          'Afforestation is establishing new forest cover on land that lacked trees historically; Reforestation is replanting young tree seedlings on cleared or burnt forest land to restore lost tree cover.',
      },
      {
        term: 'Game Reserve / National Park',
        definition:
          'A legally demarcated and protected natural area managed to conserve wild fauna, flora, and their ecosystems by banning poaching, logging, and habitat encroachment.',
      },
    ],
    bigIdea:
      'Conservation does NOT mean banning humans from touching nature — it means using trees, soil, fish, wildlife, and minerals smartly enough that tomorrow’s Nigerians still inherit a thriving planet.',
    sections: [
      {
        title: '1. Conservation Methods Across Five Core Resources',
        paragraphs: [
          'Exam questions consistently test specific conservation practices for forests, wildlife, soil, water/fisheries, and minerals:',
        ],
        table: {
          headers: ['Resource', 'Key Conservation Strategies', 'Ecological / Economic Reason'],
          rows: [
            ['Forests', 'Afforestation, Reforestation, selective felling of mature trees, forest guards, efficient cookstoves / alternative fuel', 'Prevents desertification, preserves biodiversity & rainfall cycles, sustains timber yield'],
            ['Wildlife', 'National Parks (Cross River, Kainji Lake), Game Reserves (Yankari in Bauchi), strict anti-poaching laws, captive breeding', 'Protects endangered species (chimpanzees, elephants, pangolins) from extinction & promotes ecotourism'],
            ['Soil', 'Terracing slopes, contour ploughing, strip cropping, mulching, cover crops (Mucuna), crop rotation, organic manure, avoiding bush burning', 'Checks wind/water erosion, preserves humus & soil microbes, sustains fertility'],
            ['Water & Fisheries', 'Enforcing minimum net mesh sizes, closed fishing seasons, banning dynamite/poison fishing, sewage treatment, watershed tree planting', 'Allows juvenile fish to reach breeding size; maintains safe clean freshwater supplies'],
            ['Minerals & Energy', 'Recycling scrap aluminium/iron/glass, efficient refining, shifting to solar/hydro/wind renewables', 'Extends finite non-renewable reserves and reduces mining pollution'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Why Minimum Net Mesh Size & Closed Seasons Save Fisheries',
          body: 'Fine mosquito-net style fishing traps harvest juvenile fish BEFORE they ever reproduce, crashing the fish stock within a few seasons. Legal minimum mesh sizes let young fish swim through to grow and spawn, while closed seasons protect breeding adults!',
        },
      },
      {
        title: '2. Benefits of Conservation & Major Threats in West Africa',
        paragraphs: [
          'Proper conservation maintains ecological balance in food chains, protects watersheds from flooding and drought, preserves genetic diversity for future medicines and crop breeding, generates ecotourism revenue, and provides continuous raw materials.',
          'Major obstacles hindering conservation include illegal poaching for ivory and bushmeat, indiscriminate annual bush burning (which destroys humus, earthworms, and sapling trees), rapid deforestation for firewood and charcoal, overgrazing by livestock, and weak enforcement of environmental laws.',
        ],
      },
    ],
    examTraps: [
      'Afforestation = planting trees on previously treeless land; Reforestation = replanting cleared forest land.',
      'Contour ploughing, terracing, mulching, and cover cropping prevent SOIL EROSION — whereas annual bush burning accelerates erosion by destroying protective vegetation and humus.',
      'Know real Nigerian conservation areas: Yankari Game Reserve (Bauchi), Kainji Lake National Park (Niger/Kwara), Cross River National Park (Cross River), and Okomu National Park (Edo).',
    ],
    recap: [
      'Conservation = wise, sustainable use and protection of renewable & non-renewable resources.',
      'Soil care: terracing, contour ridges, cover crops, crop rotation, mulching.',
      'Fisheries care: minimum net mesh size, closed seasons, banning explosives/toxins.',
      'Wildlife & forest care: National Parks, Game Reserves, reforestation, alternative energy.',
    ],
    quiz: [
      {
        id: '0-3-8-q1',
        question: 'Which pair of farming practices specifically checks rainwater soil erosion on steep hilly slopes?',
        options: [
          'Annual bush burning and overgrazing',
          'Terracing and contour ploughing',
          'Continuous monocropping and deforestation',
          'Trawling and dredging',
        ],
        correctIndex: 1,
        explanation: 'Terraces and horizontal contour ridges slow surface runoff so topsoil is not washed downslope.',
      },
      {
        id: '0-3-8-q2',
        question: 'Which group lists ONLY non-renewable natural resources?',
        options: [
          'Timber, tilapia, and sunlight',
          'Crude oil, coal, and tin ore',
          'Topsoil, fresh water, and cocoa',
          'Wind, mangrove forests, and cattle',
        ],
        correctIndex: 1,
        explanation: 'Fossil fuels and metallic mineral ores exist in fixed geological deposits and do not regenerate on human timescales.',
      },
      {
        id: '0-3-8-q3',
        question: 'Why do fisheries authorities enforce a minimum mesh size on commercial fishing nets?',
        options: [
          'To catch only crabs and lobsters',
          'To permit young immature fish to escape and grow to reproductive age',
          'To increase fuel consumption on boats',
          'To eliminate plankton completely',
        ],
        correctIndex: 1,
        explanation: 'Sparing juveniles ensures enough adults survive to spawn and replenish fish populations.',
      },
      {
        id: '0-3-8-q4',
        question: 'Establishing new forests by planting tree seedlings on previously cleared timber land is termed',
        options: ['deforestation', 'reforestation', 'eutrophication', 'leaching'],
        correctIndex: 1,
        explanation: 'Reforestation restores tree cover to degraded or harvested forest areas.',
      },
      {
        id: '0-3-8-q5',
        question: 'Which Nigerian protected area is world-renowned as a major Game Reserve / National Park conserving savanna elephants and wildlife?',
        options: ['Ajaokuta Steel Complex', 'Yankari Game Reserve', 'Apapa Port', 'Lagos Lagoon'],
        correctIndex: 1,
        explanation: 'Yankari (Bauchi State), Kainji Lake, Okomu, and Cross River National Parks are flagship Nigerian wildlife reserves.',
      },
      {
        id: '0-3-8-q6',
        question: 'Planting creeping legumes such as Mucuna or Centrosema as cover crops aids soil conservation because they',
        options: [
          'increase wind erosion',
          'cushion raindrop impact, bind topsoil, and enrich soil nitrates via root nodules',
          'kill all earthworms',
          'turn soil completely acidic',
        ],
        correctIndex: 1,
        explanation: 'Cover crops physically shield soil from erosion while fixing atmospheric nitrogen.',
      },
      {
        id: '0-3-8-q7',
        question: 'Why is indiscriminate dry-season bush burning harmful to ecological conservation?',
        options: [
          'It creates deep coal seams',
          'It destroys humus, kills beneficial soil decomposers, eliminates wildlife habitats, and exposes soil to erosion',
          'It doubles soil moisture retention',
          'It encourages rainforest canopy trees',
        ],
        correctIndex: 1,
        explanation: 'Fire strips organic mulch and living cover, accelerating leaching and desertification.',
      },
      {
        id: '0-3-8-q8',
        question: 'Which definition accurately expresses the modern ecological meaning of conservation?',
        options: [
          'Total ban on ever harvesting any plant or fish',
          'Wise, sustainable use and protection of natural resources for present and future generations',
          'Rapidly exhausting fossil fuels before alternatives exist',
          'Exporting all topsoil resources',
        ],
        correctIndex: 1,
        explanation: 'Conservation balances human resource needs with long-term ecological renewal.',
      },
    ],
  },
  {
    topicId: '0-3-9',
    readMinutes: 8,
    diagramId: 'succession-stages',
    definitions: [
      {
        term: 'Ecological Succession',
        definition:
          'The gradual, orderly, and directional replacement of one biological community by another in a given area over time until a stable, self-perpetuating climax community is established.',
      },
      {
        term: 'Pioneer Community',
        definition:
          'The very first hardy species capable of colonising a bare, inhospitable habitat (such as crustose lichens on bare rock or annual grasses on abandoned farmland) and initiating habitat modification.',
      },
      {
        term: 'Seral Stage (Sere)',
        definition:
          'Each intermediate transitional community appearing during ecological succession (a complete sequence of seral stages is called a sere).',
      },
      {
        term: 'Climax Community',
        definition:
          'The final, relatively stable, diverse, and self-sustaining ecological community in equilibrium with the local climate and soil (e.g. tropical rainforest or Guinea savanna).',
      },
    ],
    bigIdea:
      'Leave bare rock or an abandoned farm untouched for decades and nature runs a predictable rebuild: hardy pioneers break down surfaces and build humus, making way for taller plants until a rich climax forest or savanna settles in.',
    sections: [
      {
        title: '1. Primary Succession (Xerosere & Hydrosere) vs Secondary Succession',
        paragraphs: [
          'Succession is classified by whether soil already exists when life begins colonising:',
        ],
        table: {
          headers: ['Feature', 'Primary Succession', 'Secondary Succession'],
          rows: [
            ['Starting environment', 'Previously lifeless site with NO pre-existing soil (bare volcanic rock, sand dune, newly cooled lava, or new pond)', 'Disturbed area where SOIL, humus, and dormant seeds/roots ALREADY remain (abandoned farmland, burnt savanna, cleared forest)'],
            ['Types & sequence', 'Xerosere (dry rock): Lichens → Mosses → Ferns/Herbs → Grasses → Shrubs → Forest\nHydrosere (pond): Submerged plants → Floating plants → Reeds/Swamp → Marsh shrubs → Forest', 'Fast-growing weeds & annual grasses (e.g. Tridax, spear grass) → Perennial shrubs → Fast-growing softwood trees → Hardwood Climax Forest'],
            ['Pioneer organisms', 'Lichens, cyanobacteria, mosses (primary); plankton/submerged weeds (hydrosere)', 'Weeds, grasses, sedges'],
            ['Time scale', 'Very slow (often hundreds to thousands of years to build soil)', 'Much faster (decades, because topsoil and microbes are intact)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'How Pioneer Lichens Turn Solid Rock into Soil',
          body: 'A lichen is a mutualistic symbiosis between a fungus and a photosynthetic alga (or cyanobacterium). It needs zero soil, absorbs rainwater directly, secretes weak organic acids that chemically weather rock minerals, and traps windblown dust plus its own dead fragments — forming the thin pioneer humus needed by mosses!',
        },
      },
      {
        title: '2. Key Trends from Pioneer Stage to Climax Community',
        paragraphs: [
          'As succession progresses through successive seral stages toward a climax community, predictable ecological shifts take place: (1) Soil depth, humus content, and moisture-holding capacity INCREASE steadily; (2) Total biomass and vegetation height/stratification INCREASE (creating shaded microclimates); (3) Species diversity (biodiversity) INCREASES; (4) Simple linear food chains evolve into complex, interconnected food webs; and (5) Overall community stability INCREASES.',
        ],
      },
    ],
    examTraps: [
      'Lichens are the classic pioneer species on BARE ROCK (primary succession / xerosere); annual weeds & grasses are pioneers on ABANDONED FARMLAND (secondary succession).',
      'Secondary succession is ALWAYS faster than primary succession because fertile topsoil, mineral nutrients, and dormant seeds/spores are already present.',
      'Hydrosere happens in aquatic ponds/lakes; Xerosere happens on dry barren rock or sand.',
    ],
    recap: [
      'Succession = directional replacement of communities from pioneer stage through seral stages to a stable climax community.',
      'Primary (no soil, slow, lichens first) vs Secondary (soil intact, fast, weeds/grasses first).',
      'Xerosere = dry bare rock sequence; Hydrosere = pond silting into dry woodland.',
      'From pioneer to climax: soil humus, biomass, biodiversity, food-web complexity, and stability ALL increase.',
    ],
    quiz: [
      {
        id: '0-3-9-q1',
        question: 'Which organisms typically form the pioneer community on bare, dry volcanic rock during primary succession?',
        options: ['Mahogany trees', 'Crustose lichens', 'Cassava shrubs', 'Earthworms'],
        correctIndex: 1,
        explanation: 'Lichens require no soil, weather rock surfaces with acids, and build the earliest humus layer.',
      },
      {
        id: '0-3-9-q2',
        question: 'Why does secondary succession on an abandoned maize farm reach a stable forest far faster than primary succession on bare granite?',
        options: [
          'Sunlight is stronger over old farms',
          'Topsoil, mineral nutrients, decomposers, and dormant seeds are already present',
          'Fungi grow into trees overnight',
          'No herbivores live on old farms',
        ],
        correctIndex: 1,
        explanation: 'Bypassing centuries of rock weathering lets grasses, shrubs, and saplings germinate immediately.',
      },
      {
        id: '0-3-9-q3',
        question: 'The final, stable, self-sustaining biological community reached at the end of ecological succession is called the',
        options: ['pioneer community', 'seral stage', 'climax community', 'biotic slump'],
        correctIndex: 2,
        explanation: 'A climax community remains in dynamic equilibrium with regional climate and soil unless disturbed.',
      },
      {
        id: '0-3-9-q4',
        question: 'As an ecosystem progresses from pioneer stage to climax forest, which change occurs?',
        options: [
          'Biodiversity and soil humus drop to zero',
          'Species diversity, total biomass, food-web complexity, and stability increase',
          'Only bacteria survive in the climax stage',
          'Soil depth shrinks continuously',
        ],
        correctIndex: 1,
        explanation: 'Richer soil and multi-layered canopies support far more plant and animal niches.',
      },
      {
        id: '0-3-9-q5',
        question: 'Primary succession that begins in an open freshwater pond and gradually fills in into marsh and woodland is called a',
        options: ['xerosere', 'hydrosere', 'secondary erosion', 'halosere'],
        correctIndex: 1,
        explanation: 'Hydrosere starts in open water (submerged → floating → reed swamp → marsh woodland), whereas xerosere starts on dry rock.',
      },
      {
        id: '0-3-9-q6',
        question: 'Which sequence shows the correct chronological order of primary succession on dry bare rock?',
        options: [
          'Shrubs → Lichens → Mosses → Climax forest',
          'Lichens → Mosses → Grasses & Herbs → Shrubs → Climax forest',
          'Climax forest → Shrubs → Grasses → Lichens',
          'Mosses → Climax forest → Lichens → Herbs',
        ],
        correctIndex: 1,
        explanation: 'Each seral community deepens soil and shade so larger plants can replace shorter pioneers.',
      },
      {
        id: '0-3-9-q7',
        question: 'Recovery of savanna grasses and fire-resistant shrubs on a burnt hillside is an example of',
        options: ['primary succession', 'secondary succession', 'mutualism', 'eutrophication'],
        correctIndex: 1,
        explanation: 'Because soil, ash minerals, and underground roots survive fire, regeneration is secondary succession.',
      },
      {
        id: '0-3-9-q8',
        question: 'Biologically, a lichen is a close mutualistic partnership between',
        options: [
          'a fern and a moss',
          'a fungus and a photosynthetic alga (or cyanobacterium)',
          'a bacterium and a legume root',
          'a virus and a leaf cuticle',
        ],
        correctIndex: 1,
        explanation: 'The alga synthesises carbohydrates while the fungal hyphae anchor to rock and supply water and minerals.',
      },
    ],
  },
  {
    topicId: '0-3-10',
    readMinutes: 10,
    definitions: [
      {
        term: 'Microorganism (Microbe)',
        definition:
          'Any microscopic living organism (or acellular infectious agent such as a virus) too small to be seen clearly by the unaided human eye, including bacteria, microscopic fungi, protozoa, microscopic algae, and viruses.',
      },
      {
        term: 'Pathogen vs Vector',
        definition:
          'A pathogen is a disease-causing microorganism (bacterium, virus, fungus, or protozoan); a vector is a living carrier organism (usually an arthropod like a mosquito or tsetse fly) that transmits pathogens from an infected host to a healthy one.',
      },
      {
        term: 'Active vs Passive Immunity',
        definition:
          'Active immunity develops when an individual’s own lymphocytes produce antibodies and memory cells after natural infection or vaccination (long-lasting); Passive immunity results from receiving ready-made antibodies directly (e.g. across the placenta, in breast milk, or via anti-venom serum — immediate but short-lived).',
      },
      {
        term: 'Pasteurisation',
        definition:
          'Controlled heat treatment of liquids such as milk (e.g. 72°C for 15 seconds followed by rapid cooling) to destroy pathogenic microbes without boiling away flavour or nutrients.',
      },
    ],
    bigIdea:
      'Microorganisms run Earth’s nutrient cycles, ferment our food, and manufacture medicines — yet a small pathogenic minority causes deadly infections unless hygiene, preservation, vector control, and vaccination block their spread.',
    sections: [
      {
        title: '1. Five Microbial Groups, Culturing & Growth Phases',
        paragraphs: [
          'Microorganisms span five distinct biological categories taught in SS3:',
        ],
        table: {
          headers: ['Group', 'Structural Features', 'Beneficial Roles & Pathogenic Examples'],
          rows: [
            ['Viruses', 'Acellular (DNA or RNA core inside protein capsid); replicate ONLY inside living host cells', 'HIV/AIDS, Measles, Poliomyelitis, Influenza, COVID-19, Cassava Mosaic Virus'],
            ['Bacteria', 'Prokaryotic (no nuclear membrane; peptidoglycan wall); shapes: cocci (spheres), bacilli (rods), spirilla (spirals), vibrios (comma)', 'Good: Rhizobium, Lactobacillus, saprophytic decomposers · Bad: Vibrio cholerae, Salmonella typhi (typhoid), Mycobacterium tuberculosis'],
            ['Fungi', 'Eukaryotic with chitin cell walls; unicellular yeasts & filamentous moulds (hyphae)', 'Good: Saccharomyces (bread/alcohol), Penicillium (penicillin) · Bad: Ringworm (Tinea), Athlete’s foot, Maize smut'],
            ['Protozoa', 'Unicellular animal-like eukaryotes (lack cell walls)', 'Bad: Plasmodium (Malaria), Trypanosoma (Sleeping sickness), Entamoeba histolytica (Amoebic dysentery)'],
            ['Microscopic Algae', 'Chlorophyll-bearing photosynthetic eukaryotes (Chlamydomonas, Spirogyra, diatoms)', 'Primary aquatic producers generating dissolved oxygen and food-web base'],
          ],
        },
        bullets: [
          {
            label: 'Culturing Microbes (Petri Dish & Nutrient Agar)',
            detail: 'Liquid nutrient broth or solid nutrient agar is sterilised in an autoclave, poured aseptically into sterile Petri dishes, streaked with a flame-sterilised wire loop, sealed, inverted (to stop condensation dripping onto colonies), and incubated at ~37°C to observe distinct bacterial/fungal colonies.',
          },
          {
            label: 'Microbial Growth Curve (4 Phases)',
            detail: '(1) Lag phase (adapting, making enzymes); (2) Log / Exponential phase (rapid binary fission); (3) Stationary phase (birth rate = death rate as nutrients run low); (4) Death / Decline phase (waste toxins accumulate and nutrients exhaust).',
          },
        ],
      },
      {
        title: '2. Vectors, Disease Control, Food Preservation & Immunity',
        paragraphs: [
          'Key Pathogen–Vector Pairs for WAEC: Female Anopheles mosquito → Plasmodium (Malaria — males drink plant nectar only!); Aedes aegypti mosquito → Yellow fever & Dengue virus; Tsetse fly (Glossina) → Trypanosoma (African Sleeping Sickness); Blackfly (Simulium) → Onchocerca (River blindness); Housefly (Musca domestica) → mechanical vector carrying Cholera & Typhoid bacteria on hairy legs and vomit.',
          'Food Preservation Methods work by removing water, heat-killing, or slowing enzymes: (1) Salting & Sugaring (hypertonic salt/sugar draws water out of bacteria by OSMOSIS/plasmolysis); (2) Drying / Smoking (removes moisture); (3) Refrigeration / Freezing (slows enzyme action without killing all microbes); (4) Pasteurisation & Canning (kills pathogens/spores and seals out oxygen/bacteria).',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Antibiotics Cure Bacteria — NEVER Viruses!',
          body: 'Antibiotics like penicillin destroy BACTERIAL cell walls or ribosomes. They are 100% USELESS against VIRUSES (HIV, measles, common cold, influenza) because viruses have no cell wall or cellular enzymes of their own!',
        },
      },
    ],
    examTraps: [
      'ONLY the FEMALE Anopheles mosquito transmits malaria (she needs blood protein to mature eggs; males feed on plant nectar).',
      'Antibiotics target bacterial cell walls/ribosomes and cannot cure viral diseases such as HIV, measles, or polio.',
      'Salting fish or sugaring fruit jam preserves food via OSMOSIS — dehydrating and plasmolysing spoilage microbes.',
    ],
    recap: [
      'Five microbial groups: Viruses (acellular), Bacteria (prokaryotic cocci/bacilli/spirilla/vibrio), Fungi, Protozoa, Microscopic Algae.',
      'Bacterial growth curve: Lag → Log (exponential) → Stationary → Death phase.',
      'Vectors: Female Anopheles (malaria), Aedes (yellow fever), Tsetse fly (sleeping sickness), Housefly (cholera/typhoid).',
      'Active immunity (vaccination/infection → long-term memory cells) vs Passive immunity (ready antibodies/antiserum → immediate, short-lived).',
    ],
    quiz: [
      {
        id: '0-3-10-q1',
        question: 'Which vector transmits Plasmodium, the protozoan parasite causing human malaria?',
        options: ['Male Anopheles mosquito', 'Female Anopheles mosquito', 'Tsetse fly', 'Housefly'],
        correctIndex: 1,
        explanation: 'Female Anopheles mosquitoes bite humans for blood meals needed to develop eggs.',
      },
      {
        id: '0-3-10-q2',
        question: 'Why are antibiotics such as penicillin ineffective against measles, influenza, and HIV?',
        options: [
          'Viruses move too quickly through arteries',
          'Viruses are acellular and lack bacterial cell walls or metabolic machinery targeted by antibiotics',
          'Antibiotics supply nutrition to viruses',
          'Viruses are larger than fungi',
        ],
        correctIndex: 1,
        explanation: 'Antibiotics act on bacterial peptidoglycan walls or 70S ribosomes; viruses hijack host cells instead.',
      },
      {
        id: '0-3-10-q3',
        question: 'Rubbing heavy table salt onto fresh fish preserves it mainly because salt',
        options: [
          'freezes fish muscle fibres',
          'creates a hypertonic environment that draws water out of spoilage bacteria by osmosis',
          'supplies ATP to bacteria',
          'turns scales into chitin',
        ],
        correctIndex: 1,
        explanation: 'Osmotic dehydration (plasmolysis) kills or halts growth of spoilage bacteria and fungi.',
      },
      {
        id: '0-3-10-q4',
        question: 'Which combination correctly matches disease, causative pathogen, and vector?',
        options: [
          'Sleeping sickness — Trypanosoma — Tsetse fly',
          'Malaria — Bacterium — Housefly',
          'Cholera — Virus — Aedes mosquito',
          'Ringworm — Protozoan — Cockroach',
        ],
        correctIndex: 0,
        explanation: 'Tsetse flies (Glossina) transmit the protozoan Trypanosoma causing sleeping sickness.',
      },
      {
        id: '0-3-10-q5',
        question: 'During which phase of a microbial batch growth curve does binary fission occur at its maximum constant rate?',
        options: ['Lag phase', 'Log (exponential) phase', 'Stationary phase', 'Death phase'],
        correctIndex: 1,
        explanation: 'During the log phase, nutrients are abundant and bacteria double at peak exponential speed.',
      },
      {
        id: '0-3-10-q6',
        question: 'Pasteurisation preserves fresh milk safely without boiling away flavour by',
        options: [
          'freezing milk at −40°C',
          'heating milk briefly to around 72°C followed by rapid cooling to kill pathogens',
          'adding high salt concentration',
          'exposing milk to bright sunlight',
        ],
        correctIndex: 1,
        explanation: 'Controlled mild heat destroys harmful bacteria such as Mycobacterium bovis while preserving nutrients.',
      },
      {
        id: '0-3-10-q7',
        question: 'Which type of immunity is acquired when a snake-bite victim receives an immediate injection of ready-made anti-venom antibodies?',
        options: [
          'Natural active immunity',
          'Artificial passive immunity',
          'Artificial active immunity',
          'Autoimmune rejection',
        ],
        correctIndex: 1,
        explanation: 'Injected antiserum delivers pre-formed antibodies (passive), giving instant but temporary protection.',
      },
      {
        id: '0-3-10-q8',
        question: 'Why are saprophytic bacteria and fungi vital in natural ecosystems?',
        options: [
          'They cause skin ringworm',
          'They decompose dead organic matter, recycling mineral nitrates to soil and CO₂ to the air',
          'They block river sunlight',
          'They turn atmospheric oxygen into CFCs',
        ],
        correctIndex: 1,
        explanation: 'Decomposers break down dead organisms and wastes so nutrient cycles continue.',
      },
    ],
  },
  {
    topicId: '0-3-11',
    readMinutes: 9,
    definitions: [
      {
        term: 'Biotechnology',
        definition:
          'The controlled application of living organisms, cells, biological systems, or enzymes in industrial, agricultural, medical, and environmental processes to manufacture useful products or perform specific services.',
      },
      {
        term: 'Genetic Engineering (Recombinant DNA Technology)',
        definition:
          'The deliberate isolation of a specific gene from one organism and its insertion into the DNA of another organism (often via a plasmid vector) so the recipient expresses the desired new trait or protein.',
      },
      {
        term: 'Plasmid',
        definition:
          'A small, circular, self-replicating double-stranded DNA ring found naturally in bacteria outside the main chromosome, widely used as a vector to carry foreign genes into host bacteria.',
      },
      {
        term: 'Restriction Enzyme & DNA Ligase',
        definition:
          'A restriction endonuclease acts as "molecular scissors" cutting DNA at specific palindromic base sequences; DNA ligase acts as "molecular glue" sealing sugar-phosphate backbones to join DNA fragments into recombinant DNA.',
      },
      {
        term: 'Bioremediation',
        definition:
          'The use of living microorganisms (naturally occurring or genetically engineered bacteria and fungi) to break down or detoxify environmental pollutants such as crude oil spills or industrial waste.',
      },
    ],
    bigIdea:
      'Biotechnology bridges kitchen traditions thousands of years old (fermenting garri, ogi, yoghurt, and bread) with cutting-edge genetic engineering — turning harmless bacteria inside steel fermenters into factories producing pure human insulin.',
    sections: [
      {
        title: '1. Traditional Fermentation vs Modern Genetic Engineering',
        paragraphs: [
          'Traditional biotechnology harnesses natural microbial fermentation without altering DNA: Saccharomyces cerevisiae (baker’s/brewer’s yeast) respires anaerobically to release CO₂ that leavens bread dough and ethanol for palm-wine/beer; Lactobacillus bacteria ferment milk lactose into lactic acid for yoghurt and cheese; mixed lactic-acid bacteria detoxify cyanogenic glycosides while fermenting cassava into garri and fufu or maize into ogi/akamu.',
          'Modern biotechnology engineers DNA directly. To mass-produce pure Human Insulin without sacrificing pig pancreases: (1) Isolate the human insulin gene and a bacterial plasmid from Escherichia coli; (2) Cut BOTH with the same Restriction Enzyme to create matching sticky ends; (3) Join the human gene into the plasmid using DNA Ligase to form a Recombinant Plasmid; (4) Insert the recombinant plasmid back into E. coli; and (5) Culture the engineered bacteria inside giant temperature- and pH-controlled industrial fermenters, then harvest and purify pure human insulin.',
        ],
        equation: 'Human Insulin Gene + E. coli Plasmid  ──[Restriction Enzyme + DNA Ligase]──▶  Recombinant Plasmid  ──▶  Fermenter Harvest (Pure Insulin)',
        callout: {
          kind: 'exam-trap',
          title: 'Molecular Scissors vs Molecular Glue',
          body: 'Restriction Endonucleases CUT DNA at exact base sequences ("molecular scissors"). DNA Ligase JOINS the cut ends together ("molecular glue"). Plentiful rapid reproduction by binary fission makes bacteria ideal living factories!',
        },
      },
      {
        title: '2. Major Applications & Bioethical Considerations',
        paragraphs: [
          'Beyond recombinant insulin, modern biotechnology transforms four major sectors:',
        ],
        table: {
          headers: ['Field', 'Biotech Innovation', 'Practical Benefit'],
          rows: [
            ['Medicine', 'Recombinant human insulin, Hepatitis B vaccine, monoclonal antibodies, gene therapy', 'Safer, allergen-free, abundant pharmaceuticals'],
            ['Agriculture (GMOs)', 'Bt cotton & Bt cowpea (carry Bacillus thuringiensis toxin gene); Golden Rice (beta-carotene Vitamin A); tissue culture cloning', 'Cuts chemical pesticide spraying; fights Vitamin A deficiency blindness; rapid disease-free crop propagation'],
            ['Forensics & Paternity', 'DNA fingerprinting (gel electrophoresis of variable DNA repeats)', 'Matches crime-scene biological evidence and settles disputed biological parentage'],
            ['Environment & Industry', 'Bioremediation of crude-oil spills; anaerobic methanogenic bacteria producing biogas (CH₄) from animal dung; biological enzyme detergents', 'Cleans Niger Delta oil contamination; generates clean cooking fuel; protease/lipase washing powders remove blood/grease stains at warm temperatures'],
          ],
        },
      },
      {
        title: '3. Bioethics & Safety Debates Around GMOs',
        paragraphs: [
          'Despite huge benefits, genetically modified organisms raise legitimate ethical and ecological concerns tested in essays: potential allergenicity in sensitive consumers, accidental cross-pollination transferring herbicide-resistance genes into wild weeds ("superweeds"), reduction of native crop biodiversity if farmers abandon traditional varieties, and economic dependence of smallholder farmers on expensive patented GM seeds.',
        ],
      },
    ],
    examTraps: [
      'Restriction enzymes CUT DNA (molecular scissors); DNA Ligase JOINS DNA (molecular glue); Plasmid = circular bacterial vector DNA.',
      'Bacteria are chosen for insulin production because they contain plasmids and multiply rapidly by binary fission in fermenters.',
      'Biological washing powders contain bacterial enzymes (proteases and lipases) — NOT living bacteria — so boiling water (>60°C) denatures them and ruins stain removal!',
    ],
    recap: [
      'Traditional biotech = microbial fermentation (yeast → bread/ethanol; Lactobacillus → yoghurt; cassava → garri).',
      'Recombinant DNA steps: Cut human gene & plasmid with restriction enzyme → seal with DNA ligase → transform E. coli → scale up in fermenter.',
      'Applications: pure insulin, Bt crops, Golden Rice, DNA fingerprinting, biogas, oil-spill bioremediation, enzyme detergents.',
      'GMO concerns: gene flow to wild weeds, allergic reactions, loss of crop biodiversity, patented seed costs.',
    ],
    quiz: [
      {
        id: '0-3-11-q1',
        question: 'In recombinant DNA technology, which enzyme serves as "molecular glue" sealing the human insulin gene into a bacterial plasmid?',
        options: ['Amylase', 'DNA ligase', 'Pepsin', 'Restriction endonuclease'],
        correctIndex: 1,
        explanation: 'Restriction enzymes cut DNA, whereas DNA ligase joins the sugar-phosphate backbones to unite the fragments.',
      },
      {
        id: '0-3-11-q2',
        question: 'Why are bacteria such as Escherichia coli ideal hosts for mass-producing human insulin inside industrial fermenters?',
        options: [
          'Bacteria breathe oxygen faster than whales',
          'They carry circular plasmids and reproduce rapidly by binary fission at low cost',
          'They contain chloroplasts',
          'They digest bone marrow directly',
        ],
        correctIndex: 1,
        explanation: 'Plasmids accept foreign genes readily, and rapid binary fission yields massive protein harvests in hours.',
      },
      {
        id: '0-3-11-q3',
        question: 'Which enzyme acts as "molecular scissors" to cleave DNA at specific base recognition sequences?',
        options: ['Restriction endonuclease', 'Lipase', 'Trypsin', 'Ptyalin'],
        correctIndex: 0,
        explanation: 'Restriction enzymes cut double-stranded DNA at exact palindromic nucleotide sequences.',
      },
      {
        id: '0-3-11-q4',
        question: 'Using hydrocarbon-degrading bacteria to clean up crude-oil spills in coastal swamps is known as',
        options: ['eutrophication', 'bioremediation', 'pasteurisation', 'translocation'],
        correctIndex: 1,
        explanation: 'Bioremediation employs microbes to break down environmental pollutants into harmless substances.',
      },
      {
        id: '0-3-11-q5',
        question: 'Which traditional biotechnology process depends on anaerobic respiration by Saccharomyces cerevisiae (yeast)?',
        options: [
          'Freezing beef',
          'Raising bread dough with CO₂ and brewing ethanol beverages',
          'Boiling pond water',
          'Contour ploughing slopes',
        ],
        correctIndex: 1,
        explanation: 'Anaerobic yeast fermentation generates CO₂ (rising dough) and ethanol.',
      },
      {
        id: '0-3-11-q6',
        question: 'Small, circular, self-replicating DNA rings found in bacteria and used as gene vectors are called',
        options: ['nucleoli', 'plasmids', 'centrioles', 'lysosomes'],
        correctIndex: 1,
        explanation: 'Plasmids replicate independently of the main bacterial chromosome and carry inserted foreign genes.',
      },
      {
        id: '0-3-11-q7',
        question: 'Why must clothes soaked in biological washing powder be washed in warm (~40°C) rather than boiling water?',
        options: [
          'Boiling water kills yeast spores inside detergent',
          'Excess heat denatures the protease and lipase enzymes that digest blood and grease stains',
          'Warm water increases osmosis into nylon',
          'Cold water freezes soap bubbles',
        ],
        correctIndex: 1,
        explanation: 'Biological detergents rely on enzymes whose 3D active sites unravel above ~60°C.',
      },
      {
        id: '0-3-11-q8',
        question: 'Which modern biotech technique compares variable DNA band patterns to resolve crime-scene evidence or disputed paternity?',
        options: [
          'DNA fingerprinting (profiling)',
          'Ringing bark experiment',
          'Paper chromatography of leaf pigment',
          'Lincoln Index sampling',
        ],
        correctIndex: 0,
        explanation: 'Every non-identical-twin individual carries a unique DNA banding profile inherited half from each biological parent.',
      },
    ],
  },
];
