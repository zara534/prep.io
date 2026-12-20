import { TopicLesson } from './types';

export const AGRIC_SS1: TopicLesson[] = [
  {
    topicId: '8-1-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Agriculture (Latin: Ager = Field + Cultura = Cultivation)',
        definition:
          'The deliberate, scientific, and economic art of cultivating soil, growing crops, raising farm animals, forestry, and fisheries to produce food, industrial raw materials, employment, and foreign exchange.',
      },
      {
        term: 'Subsistence vs Commercial Agriculture',
        definition:
          'Subsistence farming operates on tiny fragmented plots using family labour and simple tools (hoe, cutlass) primarily to feed the farmer’s household; Commercial farming operates large mechanized estates with high capital, improved seeds/breeds, fertilizers, and hired skilled labour strictly for profit and export.',
      },
      {
        term: 'Major Branches of Agriculture',
        definition:
          'Agronomy/Crop Science (field crops), Horticulture (fruits, vegetables, ornamentals), Animal Science/Husbandry, Soil Science, Agricultural Engineering, Forestry & Wildlife, Fisheries & Aquaculture, Veterinary Medicine, and Agricultural Economics & Extension.',
      },
    ],
    bigIdea:
      'Think Agriculture is just "holding a hoe under hot sun"? Think again! The bread on your breakfast table, your cotton school shirt, the rubber tyres on school buses, cocoa in chocolate, and penicillin research labs all start inside Agriculture! WAEC loves testing two things here: (1) crisp contrast between Subsistence and Commercial farming, and (2) Nigerian land-tenure bottlenecks (like communal inheritance fragmenting farms) versus solutions under the 1978 Land Use Act!',
    sections: [
      {
        title: '1. Comparing Subsistence vs Commercial Farming Systems',
        paragraphs: [
          'Contrast every key dimension—exams regularly ask for 4–6 tabular differences:',
        ],
        table: {
          headers: ['Feature', 'Subsistence Agriculture', 'Commercial Agriculture'],
          rows: [
            ['Primary Purpose', 'Feeding the farmer and immediate household (tiny surplus sold)', 'Profit, agro-industrial supply, and domestic/export markets'],
            ['Farm Size & Land System', 'Small, fragmented holdings (< 2 ha), communal/inherited plots', 'Large contiguous estates (tens to thousands of hectares)'],
            ['Tools & Technology', 'Simple manual tools (hoe, cutlass, sickle); minimal mechanization', 'Tractors, combine harvesters, irrigation rigs, drones'],
            ['Inputs & Capital', 'Unimproved local seeds, zero/low chemical fertilizer, minimal capital', 'High-yield hybrid seeds, NPK, herbicides, veterinary care, heavy credit'],
            ['Labour & Record Keeping', 'Unskilled family labour; virtually no written farm accounts', 'Salaried skilled managers/workers; audited cashbooks, ledgers & yield records'],
          ],
        },
      },
      {
        title: '2. Importance, Problems & Nigerian Land Tenure Systems',
        paragraphs: [
          'Understand why agriculture anchors Nigeria’s non-oil economy—and what holds farmers back:',
        ],
        bullets: [
          {
            label: 'Five Core Economic Roles',
            detail: '1) Food supply (carbohydrates, proteins, vitamins); 2) Employment (~35–60% rural workforce); 3) Agro-industrial raw materials (cocoa → beverages, cotton → textiles, groundnut/oil palm → vegetable oil, rubber → tyres); 4) Foreign exchange earnings; 5) Market for tractor/fertilizer manufacturers.',
          },
          {
            label: 'Problems of Agricultural Development in West Africa',
            detail: 'Fragmented land tenure, high illiteracy/conservative resistance to extension, inadequate rural roads/storage (massive post-harvest spoilage!), poor credit/collateral access, erratic rain-fed dependence, and pest/disease outbreaks.',
          },
          {
            label: 'Nigerian Land Use Act (Decree No. 6 of 1978)',
            detail: 'Vested ALL land within each state in trust with the State Governor (issuing Certificates of Occupancy — C of O for urban land) and Local Government Chairmen (customary rights for rural agricultural land) to prevent greedy land hoarding and unlock large-scale farming.',
          },
        ],
      },
      {
        title: '3. Watch Out for "Agro-Allied Industries" Examples!',
        paragraphs: [
          'WAEC Section A loves matching agricultural raw materials to exact factory industries:',
        ],
        callout: {
          kind: 'example',
          title: 'Crop/Animal Raw Material → Agro-Allied Industry Match',
          body: '• Cotton lint → Textile mills | Hides & Skin → Leather / Shoe factories\n• Cocoa beans → Beverage & Chocolate factories | Oil Palm / Groundnut → Vegetable oil & Soap mills\n• Latex (Para rubber) → Tyre & Plastic plants | Pulpwood (Gmelina/Pine) → Paper mills\n• Sugarcane → Sugar refineries | Barley/Sorghum → Breweries | Cassava → Starch & Flour mills!',
        },
      },
    ],
    examTraps: [
      'Agriculture includes Crop farming, Animal husbandry, Forestry, AND Fisheries—never define it as crop planting alone!',
      'Under Nigeria’s Land Use Act of 1978, ultimate ownership of land in each state sits in trust with the STATE GOVERNOR (NOT individual village heads or the Federal Minister of Agriculture), granting Certificates of Occupancy (C of O).',
      'Land fragmentation caused by inheritance ("sharing father’s small farm equally among 6 sons") makes tractor mechanization uneconomical—a major disadvantage of freehold/inheritance tenure.',
    ],
    recap: [
      'Agriculture scientifically produces food, industrial raw materials, jobs, and export earnings across crops, livestock, forestry, and fisheries.',
      'Subsistence farming uses small plots, family labour, and simple hand tools for household survival; commercial farming scales mechanization and capital for profit.',
      'Land tenure systems (communal, inheritance, leasehold, freehold, and the 1978 Land Use Act) strongly govern farm size and bank loan collateral.',
      'Fixing rural storage, feeder roads, extension services, credit, and mechanization unlocks West African agricultural growth.',
    ],
    quiz: [
      {
        id: '8-1-0-q1',
        question: 'Which statement accurately contrasts Subsistence and Commercial agriculture?',
        options: [
          'Subsistence uses tractors and hired agronomists; commercial uses only wooden sticks',
          'Subsistence focuses on household food consumption on small plots using manual tools, whereas commercial invests capital and machinery on large holdings for profit',
          'Both avoid selling any surplus',
          'Commercial farming excludes livestock and fisheries',
        ],
        correctIndex: 1,
        explanation: 'Scale, capital intensity, mechanization, and profit orientation separate commercial estates from small household plots.',
      },
      {
        id: '8-1-0-q2',
        question: 'Under Nigeria’s Land Use Act of 1978, who holds all land in each state in trust on behalf of citizens and issues Certificates of Occupancy (C of O)?',
        options: [
          'Only traditional village chiefs',
          'The Governor of each State',
          'Commercial banks',
          'Agricultural cooperatives',
        ],
        correctIndex: 1,
        explanation: 'The 1978 Land Use Decree vested state land management in State Governors (with LGAs administering customary rural rights).',
      },
      {
        id: '8-1-0-q3',
        question: 'Which agricultural raw material is paired correctly with its primary agro-allied manufacturing industry?',
        options: [
          'Hides and skin → Paper mills',
          'Gmelina / Pine pulpwood → Paper and pulp mills',
          'Cocoa beans → Cement factories',
          'Latex rubber → Textile spinning',
        ],
        correctIndex: 1,
        explanation: 'Pulpwood feeds paper mills; hides/skin feed leather tanneries; cocoa feeds chocolate/beverages; rubber feeds tyre factories.',
      },
      {
        id: '8-1-0-q4',
        question: 'Why does traditional inheritance land tenure hinder farm mechanization in West Africa?',
        options: [
          'It creates overly giant estates tractors cannot cross',
          'Subdividing farmland repeatedly among heirs produces scattered tiny strips too small for economical tractor use',
          'Soil loses nitrogen automatically upon inheritance',
          'It requires buying Certificates of Occupancy weekly',
        ],
        correctIndex: 1,
        explanation: 'Severe land fragmentation prevents cost-effective operation of tractors and irrigation machinery.',
      },
      {
        id: '8-1-0-q5',
        question: 'Which branch of agriculture specializes specifically in cultivating fruits, vegetables, flowers, and ornamental plants?',
        options: ['Agronomy', 'Horticulture', 'Silviculture', 'Apiculture'],
        correctIndex: 1,
        explanation: 'Horticulture covers pomology (fruits), olericulture (vegetables), and floriculture (ornamentals).',
      },
      {
        id: '8-1-0-q6',
        question: 'Which problem causes massive post-harvest losses of perishable crops like tomatoes and yams in rural Nigeria?',
        options: [
          'Too many refrigerated warehouses',
          'Poor rural feeder roads alongside inadequate modern storage and processing facilities',
          'Excessive combine harvesters',
          'Zero crop pests',
        ],
        correctIndex: 1,
        explanation: 'Lack of cold-chain storage, silos, and good rural roads forces gluts and spoilage right after harvest.',
      },
      {
        id: '8-1-0-q7',
        question: 'What advantage does "Leasehold" land tenure offer a serious commercial investor compared to Communal tenure?',
        options: [
          'Land cannot be planted with tree crops',
          'Exclusive uninterrupted right to use a specific large tract for a fixed agreed period upon paying rent',
          'Zero formal written agreement',
          'Guaranteed ownership forever without rent',
        ],
        correctIndex: 1,
        explanation: 'Leasehold gives secure multi-year tenure for planned cultivation without requiring massive outright land-purchase capital.',
      },
      {
        id: '8-1-0-q8',
        question: 'From which two Latin words is "Agriculture" derived?',
        options: [
          'Aqua (water) + Cultura (growth)',
          'Ager (field/land) + Cultura (cultivation)',
          'Agro (tractor) + Lex (law)',
          'Terra (earth) + Arbor (tree)',
        ],
        correctIndex: 1,
        explanation: 'Ager ("field") + Cultura ("tilling/cultivation") captures soil, crop, and husbandry stewardship.',
      },
    ],
  },
  {
    topicId: '8-1-1',
    readMinutes: 10,
    diagramId: 'soil-profile-npk',
    definitions: [
      {
        term: 'Soil & Soil Composition (Four Ideal Volume Fractions)',
        definition:
          'The loose weathered uppermost crust of the Earth supporting plant growth—ideally composed by volume of 45% Mineral Matter (inorganic rock particles), 5% Organic Matter (humus & organisms), 25% Soil Water, and 25% Soil Air.',
      },
      {
        term: 'Soil Texture (International Particle Size Scale)',
        definition:
          'The relative proportions of Sand (2.0–0.02 mm — coarse, gritty), Silt (0.02–0.002 mm — smooth/silky), and Clay (<0.002 mm — microscopic, sticky, plastic) in a soil; note Loam blends balanced sand, silt, and clay!',
      },
      {
        term: 'Soil Structure vs Soil pH',
        definition:
          'Soil structure is how individual particles clump into aggregates/peds (crumb, granular, blocky, platy, prismatic); Soil pH measures acidity/alkalinity (0–14), with most tropical crops thriving near pH 5.5–7.0.',
      },
    ],
    bigIdea:
      'Think of Soil as a 4-part living sponge cake: 45% crushed rocks (minerals) + 5% dark compost (humus/organisms) + 25% water + 25% air pockets! Notice why pure SAND fails crops (giant holes drain water & nutrients straight past roots!), why pure CLAY fails crops (microscopic plates pack tight, trapping stagnant water and suffocating roots!), and why LOAM is the gold-standard farmer’s darling (balances drainage, aeration, moisture, and nutrients)!',
    sections: [
      {
        title: '1. Comparing Sandy, Clayey & Loamy Soils (WAEC Soil Lab Core)',
        paragraphs: [
          'Use the Soil Profile Explorer above and memorize exact physical and chemical differences across the three primary soil classes:',
        ],
        table: {
          headers: ['Soil Property', 'Sandy Soil (>70% Sand)', 'Clay Soil (>40% Clay)', 'Loamy Soil (Balanced Mix)'],
          rows: [
            ['Particle Size & Feel', '2.0–0.02 mm; coarse & gritty', '<0.002 mm; smooth, sticky when wet, rock-hard cracks when dry', 'Mix of ~40% sand, 40% silt, 20% clay + rich humus; crumbly'],
            ['Drainage & Water Retention', 'Excessively porous — drains super fast; low water retention (drought-prone!)', 'Tiny micropores — very poor drainage; easily waterlogged', 'Moderate drainage + high available moisture'],
            ['Aeration & Leaching', 'Very high aeration; heavy leaching washes N & K deep past roots', 'Very poor aeration (roots rot!); minimal leaching, high CEC nutrient hold', 'Optimal root oxygen + strong nutrient retention'],
            ['Tillage / Workability', '"Light soil" — very easy to hoe/plough', '"Heavy soil" — sticks to hoes when wet, clods when dry', 'Easy crumbly tillage ("friable")'],
          ],
        },
      },
      {
        title: '2. Soil Profile Horizons (O–A–B–C–R) & Managing Soil pH',
        paragraphs: [
          'Dig a vertical trench down to solid rock to reveal Soil Horizons—and know how pH controls nutrient availability:',
        ],
        bullets: [
          {
            label: 'Topsoil (A-Horizon) vs Subsoil (B-Horizon)',
            detail: 'A-Horizon is dark (humus), loose, biologically alive, and feeds crops; B-Horizon is brighter red/yellow clay/iron ("illuviation zone") supporting deep tree taproots; C-Horizon is weathered parent rock; R-Horizon is solid unweathered bedrock.',
          },
          {
            label: 'Causes & Correction of Soil Acidity (pH < 5.5)',
            detail: 'Caused by heavy tropical rainfall leaching Ca²⁺/Mg²⁺ bases, continuous Ammonium Sulphate use, or acid rain. Corrected by LIMING using CaCO₃ (limestone), CaO (quicklime), Ca(OH)₂ (slaked lime), or wood ash!',
          },
          {
            label: 'Soil Water Types (Hygroscopic, Capillary, Gravitational)',
            detail: 'Gravitational water drains rapidly away (unavailable); Hygroscopic film clings too tightly to clay particles (unavailable); CAPILLARY WATER held inside micropores is the ONLY fraction freely absorbed by crop root hairs!',
          },
        ],
      },
      {
        title: '3. How to Remember Soil Particle Sizes & Soil Water Availability!',
        paragraphs: [
          'Check two reliable Agric practical & objective exam questions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Only CAPILLARY Water Feeds Crops + Liming Fixes Acidity!',
          body: '• Gravitational Water = drains downward by gravity (lost to water table). Hygroscopic Water = bound too tightly to dry soil grains. CAPILLARY WATER = main moisture absorbed by plant roots!\n• To neutralize ACIDIC soil → add LIME (CaCO₃ / wood ash). To reduce excessive ALKALINITY (pH > 8) → add Elemental SULPHUR or gypsum/organic compost!',
        },
      },
    ],
    examTraps: [
      'A good agricultural Loam soil does NOT change texture easily just by adding compost (texture refers strictly to inorganic mineral proportions of sand, silt, and clay!), though organic manure dramatically improves SOIL STRUCTURE and water holding!',
      'In the standard volume composition of ideal soil, Mineral matter = 45%, Air = 25%, Water = 25%, and Organic matter = 5%—do NOT swap 5% and 45%!',
      'Clay particles have the SMALLEST diameter (<0.002 mm) and LARGEST total surface area, giving clay the highest Cation Exchange Capacity (CEC) and water retention.',
    ],
    recap: [
      'Ideal soil comprises 45% mineral particles, 25% water, 25% air, and 5% organic matter.',
      'Sand drains/leaches rapidly; clay holds water tightly and resists tillage; loam combines optimal fertility, structure, aeration, and moisture.',
      'Soil profile runs O (organic litter) → A (dark fertile topsoil) → B (subsoil illuviation) → C (weathered rock) → R (solid bedrock).',
      'Plants absorb Capillary water; acidic soils (pH < 5.5) are reclaimed via agricultural liming (CaCO₃, CaO, wood ash).',
    ],
    quiz: [
      {
        id: '8-1-1-q1',
        question: 'What are the standard approximate volume percentages of Mineral Matter, Air, Water, and Organic Matter in an ideal agricultural soil?',
        options: [
          '25% mineral, 45% organic matter, 15% water, 15% air',
          '45% mineral, 25% air, 25% water, and 5% organic matter',
          '5% mineral, 45% water, 45% air, 5% rock',
          '60% water, 20% air, 10% mineral, 10% clay',
        ],
        correctIndex: 1,
        explanation: 'Half the soil volume is pore space (25% air + 25% water) and half is solids (45% minerals + 5% organic matter).',
      },
      {
        id: '8-1-1-q2',
        question: 'Which form of soil moisture held inside small micropores is readily available for absorption by crop root hairs?',
        options: [
          'Gravitational water',
          'Hygroscopic water',
          'Capillary water',
          'Deep bedrock water',
        ],
        correctIndex: 2,
        explanation: 'Capillary water resists gravity yet isn’t bound tightly like hygroscopic water, making it the primary water source for roots.',
      },
      {
        id: '8-1-1-q3',
        question: 'According to the International Soil Particle Size Scale, which soil separate has particles smaller than 0.002 mm?',
        options: ['Coarse sand', 'Fine sand', 'Silt', 'Clay'],
        correctIndex: 3,
        explanation: 'Sand = 2.0–0.02 mm; Silt = 0.02–0.002 mm; Clay < 0.002 mm.',
      },
      {
        id: '8-1-1-q4',
        question: 'A farmer observes poor maize germination and a soil pH reading of 4.4 after years of heavy Ammonium Sulphate application. What amendment corrects this soil acidity?',
        options: [
          'Adding extra sulphur powder',
          'Liming with Calcium carbonate (limestone), quicklime, slaked lime, or wood ash',
          'Flooding with pure rainwater',
          'Adding urea fertilizer immediately',
        ],
        correctIndex: 1,
        explanation: 'Calcium/magnesium bases in lime neutralize excess H⁺ acidity, raising pH toward 6.0–6.5.',
      },
      {
        id: '8-1-1-q5',
        question: 'In a vertical Soil Profile cut down to bedrock, which horizon contains the highest humus content, fibrous crop roots, and burrowing earthworms?',
        options: ['R-Horizon', 'C-Horizon', 'B-Horizon', 'A-Horizon (Topsoil)'],
        correctIndex: 3,
        explanation: 'Topsoil (A-Horizon) integrates decayed humus with weathered minerals and supports most arable crop roots.',
      },
      {
        id: '8-1-1-q6',
        question: 'Why is Sandy soil particularly prone to rapid mineral nutrient depletion in humid southern Nigeria?',
        options: [
          'High clay cohesion locks phosphorus away',
          'Large macropores permit heavy rain to leach soluble nitrates and potassium swiftly below the root zone',
          'Earthworms eat all sand grains',
          'Zero air enters sandy soil',
        ],
        correctIndex: 1,
        explanation: 'High permeability causes severe leaching of soluble nutrients in coarse sand.',
      },
      {
        id: '8-1-1-q7',
        question: 'Which physical property of soil cannot be altered permanently simply by ploughing once—only the relative proportions of sand, silt, and clay determine it?',
        options: ['Soil porosity', 'Soil texture', 'Soil temperature', 'Soil moisture'],
        correctIndex: 1,
        explanation: 'Soil texture is fixed by mineral particle percentages; tillage and humus alter soil STRUCTURE, not basic mineral texture.',
      },
      {
        id: '8-1-1-q8',
        question: 'What is the main benefit of "crumb / granular soil structure" created by organic humus and earthworm casts?',
        options: [
          'Completely stops all water from entering',
          'Creates balanced air/water pore spaces, eases root penetration, and resists wind/water erosion',
          'Turns loam into pure clay',
          'Eliminates beneficial microbes',
        ],
        correctIndex: 1,
        explanation: 'Aggregated crumbs let excess rain drain while retaining capillary moisture and oxygen around roots.',
      },
    ],
  },
  {
    topicId: '8-1-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Rock Types (Parent Material)',
        definition:
          'Three crustal classes forming all soils: Igneous (cooled magma/lava—granite, basalt), Sedimentary (deposited layers—limestone, sandstone, shale), and Metamorphic (heat/pressure altered—marble, gneiss, slate, quartzite).',
      },
      {
        term: 'Weathering (Physical, Chemical & Biological)',
        definition:
          'The gradual breakdown of solid parent rock into fine regolith and mineral soil via Physical splitting (temperature expansion/exfoliation, water/ice, wind abrasion), Chemical alteration (hydrolysis, carbonation, oxidation, hydration), and Biological action (root wedging, lichens secreting organic acids, earthworms).',
      },
      {
        term: 'Five Factors of Soil Formation (CLORPT)',
        definition:
          'Climate (rainfall + temperature — dominant active factor!), Living Organisms (vegetation, microbes, termites), Parent Material (rock mineralogy), Relief / Topography (slope angle affecting erosion vs valley deposition), and Time (maturity of soil profile).',
      },
    ],
    bigIdea:
      'Pick up a handful of rich farm soil and realize you’re holding crushed ancient mountains! How does solid granite turn into soft topsoil? Use CLORPT (Climate, Living Organisms, Relief, Parent rock, Time) driving three weathering engines: Physical weathering acts like a hammer cracking boulders into smaller pebbles WITHOUT changing chemistry; Chemical weathering acts like weak acid rain dissolving feldspar into clay; and Biological weathering puts tree roots, lichens, and earthworms to work mixing humus in!',
    sections: [
      {
        title: '1. Three Rocks & Three Weathering Agents',
        paragraphs: [
          'Connect rock classes directly to the soils they produce and exact chemical weathering reactions:',
        ],
        table: {
          headers: ['Category', 'Key Mechanisms / Examples', 'Resulting Soil / Effect'],
          rows: [
            ['Igneous Rocks', 'Granite (coarse, intrusive), Basalt (fine, extrusive)', 'Granite yields sandy/coarse acidic soils; basalt yields dark fertile clay-loam'],
            ['Sedimentary & Metamorphic', 'Sandstone, Limestone, Shale → Quartzite, Marble, Slate', 'Sandstone yields sandy soil; Limestone yields alkaline Ca-rich soil; Shale yields clay'],
            ['Physical Weathering', 'Temperature exfoliation (day heat / night cooling), frost wedging, wind/river abrasion', 'Shatters rock mechanically—SAME mineral composition, smaller particles'],
            ['Chemical Weathering', 'Hydrolysis (water + feldspar → clay), Carbonation (H₂CO₃ dissolves limestone), Oxidation (Fe²⁺ → red Fe³⁺ rust), Hydration', 'Alters mineral structure permanently into soluble ions & new clay minerals'],
            ['Biological Weathering', 'Tree roots splitting rock cracks, lichens releasing organic acids, termites/earthworms aerating regolith', 'Breaks rock AND mixes decaying organic humus into nascent topsoil'],
          ],
        },
      },
      {
        title: '2. How Slope (Relief) & Climate Shape Soil Depth',
        paragraphs: [
          'Notice how climate and hillside steepness govern whether deep fertile soil accumulates or washes away:',
        ],
        bullets: [
          {
            label: 'Climate — Most Influential Active Factor',
            detail: 'High rainfall and high tropical temperatures (e.g., Southern Nigeria) speed up chemical hydrolysis and leaching rapidly, creating deep weathered profiles; arid northern deserts experience slow mechanical wind breakdown.',
          },
          {
            label: 'Topography / Relief',
            detail: 'Steep slopes suffer rapid surface runoff and erosion → shallow stony soils; gentle valley bottoms receive washed sediment → deep dark alluvial soils.',
          },
          {
            label: 'Time',
            detail: 'Young soils closely mirror parent rock chemistry; mature old soils develop distinct O–A–B–C horizons shaped strongly by climate and vegetation.',
          },
        ],
      },
      {
        title: '3. Watch Out for Hydrolysis vs Carbonation vs Oxidation!',
        paragraphs: [
          'Remember each chemical weathering reaction cleanly for Agric objective exams:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Four Chemical Weathering Words!',
          body: '• CARBONATION: Rainwater + CO₂ → weak carbonic acid (H₂CO₃) dissolves limestone/chalk caves!\n• HYDROLYSIS: Water H⁺/OH⁻ splits silicate rocks (feldspar) into soft clay minerals!\n• OXIDATION: Oxygen turns grey iron compounds into reddish-brown rust (giving tropical B-horizon soils their red/orange colour)!\n• HYDRATION: Minerals absorb intact H₂O molecules and swell/soften (e.g., anhydrite → gypsum)!',
        },
      },
    ],
    examTraps: [
      'Physical (mechanical) weathering changes rock SIZE without changing chemical composition; Chemical weathering transforms rock minerals into brand-new compounds (clays, oxides, bicarbonates).',
      'Soil formation takes HUNDREDS TO THOUSANDS of years for just a few centimetres of topsoil—that is why soil erosion must be prevented aggressively!',
      'Granite is an IGNEOUS rock (NOT metamorphic, though Gneiss is its metamorphic equivalent!), and Limestone is SEDIMENTARY (turning into Marble under metamorphism).',
    ],
    recap: [
      'Soils originate from Igneous, Sedimentary, and Metamorphic parent rocks transformed by weathering.',
      'Physical (temperature, water, wind), Chemical (carbonation, hydrolysis, oxidation, hydration), and Biological (roots, lichens, worms) processes collaborate.',
      'Five soil-forming factors follow CLORPT: Climate, Living organisms, Relief (topography), Parent material, and Time.',
      'Steep slopes yield thin eroded soils while gentle valleys accumulate deep fertile alluvium.',
    ],
    quiz: [
      {
        id: '8-1-2-q1',
        question: 'Which five factors govern the rate and type of soil formation (summarized by the acronym CLORPT)?',
        options: [
          'Coal, Limestone, Oxygen, Rain, Peat',
          'Climate, Living organisms, Relief (topography), Parent material, and Time',
          'Clay, Loam, Osmosis, Runoff, Ploughing',
          'Carbon, Nitrogen, Phosphorus, Potassium, Sulphur',
        ],
        correctIndex: 1,
        explanation: 'Hans Jenny’s five soil-forming factors are Climate, Organisms, Relief, Parent material, and Time.',
      },
      {
        id: '8-1-2-q2',
        question: 'Which rock weathering process involves weak carbonic acid (rainwater + dissolved CO₂) dissolving limestone rock?',
        options: ['Exfoliation', 'Carbonation', 'Frost wedging', 'Saltation'],
        correctIndex: 1,
        explanation: 'Carbonic acid reacts with calcium carbonate in limestone to form soluble calcium hydrogen carbonate.',
      },
      {
        id: '8-1-2-q3',
        question: 'What fundamental difference separates Physical (mechanical) weathering from Chemical weathering?',
        options: [
          'Physical weathering only occurs underwater',
          'Physical weathering breaks rock into smaller pieces without altering its chemical minerals, whereas chemical weathering forms new minerals like clay and oxides',
          'Chemical weathering requires wind',
          'Physical weathering produces earthworms',
        ],
        correctIndex: 1,
        explanation: 'Mechanical peeling/cracking leaves original minerals intact; chemical reactions decompose them into new compounds.',
      },
      {
        id: '8-1-2-q4',
        question: 'Why do tropical red-earth subsoils display a striking reddish or rust-brown colour?',
        options: [
          'Exfoliation by moonlight',
          'Oxidation of iron-bearing minerals in moist warm air forming iron(III) oxides',
          'Planting red tomatoes',
          'Accumulation of pure chalk',
        ],
        correctIndex: 1,
        explanation: 'Oxidation converts ferrous iron minerals into reddish ferric oxide compounds.',
      },
      {
        id: '8-1-2-q5',
        question: 'Which set lists one Igneous, one Sedimentary, and one Metamorphic rock in exact order?',
        options: [
          'Granite, Limestone, Marble',
          'Sandstone, Basalt, Shale',
          'Slate, Quartzite, Gneiss',
          'Marble, Chalk, Granite',
        ],
        correctIndex: 0,
        explanation: 'Granite = Igneous; Limestone = Sedimentary; Marble = Metamorphic (formed from limestone).',
      },
      {
        id: '8-1-2-q6',
        question: 'How do pioneer lichens growing on bare boulders assist biological weathering?',
        options: [
          'They freeze surrounding rivers',
          'They secrete weak organic acids that etch rock minerals while trapping dust to start humus formation',
          'They lift granite blocks mechanically with leaves',
          'They turn bedrock directly into sand overnight',
        ],
        correctIndex: 1,
        explanation: 'Lichens release chelating organic acids slowly dissolving mineral surfaces and initiating soil life.',
      },
      {
        id: '8-1-2-q7',
        question: 'Which relief (topographical) position typically develops the DEEPEST, finest-textured soil profile?',
        options: [
          'Nearly vertical cliff face',
          'Gentle lowland / valley bottom where eroded particles and moisture accumulate steadily',
          'Steep mountain ridge peak',
          'Exposed bare rock summit',
        ],
        correctIndex: 1,
        explanation: 'Gentle slopes suffer minimal erosion and trap sediment washed down from uplands.',
      },
      {
        id: '8-1-2-q8',
        question: 'In chemical weathering, what does "Hydrolysis" achieve when water reacts with feldspar minerals inside granite?',
        options: [
          'Turns feldspar directly into diamond',
          'Splits feldspar chemically into soft clay minerals (like kaolinite) and soluble bases',
          'Only freezes inside cracks',
          'Removes oxygen from air',
        ],
        correctIndex: 1,
        explanation: 'Hydrolysis reacts H⁺/OH⁻ ions with silicate minerals, producing secondary clays essential to fertile soils.',
      },
    ],
  },
  {
    topicId: '8-1-3',
    readMinutes: 10,
    diagramId: 'soil-profile-npk',
    definitions: [
      {
        term: 'Soil Fertility vs Soil Productivity',
        definition:
          'Soil fertility is the inherent ability of soil to supply all essential plant nutrients in balanced proportions and usable forms; Soil productivity goes wider—combining fertility WITH moisture, pH, tilth, drainage, and management to yield bountiful harvest.',
      },
      {
        term: 'Macro-nutrients vs Micro-nutrients (Trace Elements)',
        definition:
          'Macro-nutrients are needed in large quantities: primary N, P, K + secondary Ca, Mg, S (plus C, H, O from air/water). Micro-nutrients are required in tiny traces yet equally vital: Fe, Mn, Zn, Cu, B, Mo, Cl.',
      },
      {
        term: 'Organic Manures vs Inorganic (Chemical) Fertilizers',
        definition:
          'Organic manures (Farmyard manure, Compost, Green manure) release nutrients slowly, add humus, and improve soil structure/microbes; Inorganic fertilizers (Urea 46% N, NPK 15-15-15, SSP, Muriate of Potash) are concentrated, fast-acting, and soluble, yet add zero humus.',
      },
    ],
    bigIdea:
      'Think of your farm soil like a bank account: every maize harvest withdraws Nitrogen, Phosphorus, and Potassium; erosion, leaching, and bush burning steal cash out the back door! How do smart farmers keep the account full? Five golden deposits: Crop Rotation (putting legumes like cowpea in the sequence for Rhizobium nitrogen!), Organic Manure/Compost, Cover Cropping (Centrosema/Mucuna), Mulching, and measured Inorganic NPK fertilizers!',
    sections: [
      {
        title: '1. Essential Nutrients, Deficiency Clues & Nutrient-Cycle Pathways',
        paragraphs: [
          'Use the N-P-K interactive checker above and master nutrient roles, fertilizer types, and losses:',
        ],
        table: {
          headers: ['Nutrient', 'Key Crop Function', 'Classic Deficiency Symptom & Straight Fertilizer'],
          rows: [
            ['Nitrogen (N)', 'Leaf growth, lush green chlorophyll, protein synthesis', 'Uniform chlorosis (yellowing) of older lower leaves; Urea (46% N), Sulphate of Ammonia'],
            ['Phosphorus (P)', 'Root growth, flowering, fruiting, ATP energy transfer', 'Purplish/reddish older leaf undersides + stunted roots; Single Superphosphate (SSP)'],
            ['Potassium (K)', 'Stomatal regulation, tuber starch/sugar bulking, disease strength', 'Dry brown scorched leaf margins + weak lodging stems; Muriate of Potash (KCl)'],
            ['Calcium & Magnesium', 'Ca: cell wall strength; Mg: central atom of chlorophyll!', 'Ca: dying root/shoot tips; Mg: interveinal chlorosis (green veins, yellow blade)'],
          ],
        },
      },
      {
        title: '2. Ways Soil Fertility Is Lost vs Restored (Carbon & Nitrogen Cycles)',
        paragraphs: [
          'WAEC exams contrast human mismanagement against biological conservation practices:',
        ],
        bullets: [
          {
            label: 'Five Ways Nutrients Disappear',
            detail: '1) Crop removal without replacement; 2) Soil erosion (splash, sheet, rill, gully carrying away topsoil); 3) Leaching in sandy/heavy rain zones; 4) Bush burning (vaporizes Nitrogen & Sulphur into smoke, kills humus & earthworms!); 5) Continuous monocropping.',
          },
          {
            label: 'Nitrogen Fixation Pathways',
            detail: 'Symbiotic Rhizobium bacteria in legume root nodules (cowpea, groundnut, soybean); free-living Azotobacter & Clostridium; lightning/thunderstorms converting N₂ → nitrates; and Haber-Bosch industrial urea.',
          },
          {
            label: 'Crop Rotation Principles (4-Year Example: Yam → Maize → Cowpea → Cassava)',
            detail: 'Never follow same family consecutively! Deep-rooted crops (yam/cassava) alternate with shallow-rooted cereals (maize) and nitrogen-fixing legumes (cowpea/groundnut) to balance soil layers and break pest/weed cycles.',
          },
        ],
      },
      {
        title: '3. Watch Out for Bush Burning & Fertilizer Application Methods!',
        paragraphs: [
          'Avoid these common objective-paper misconceptions:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Does Bush Burning Make Soil Permanently Richer?',
          body: '• NO! Wood ash adds a brief flush of K/Ca minerals, BUT burning simultaneously destroys organic humus, kills beneficial earthworms/nitrifying bacteria, and drives valuable NITROGEN and SULPHUR straight up into smoke!\n• Know Fertilizer Application Methods: Broadcasting (even spread on rice/pasture), Band/Row placement, Ring placement (tree crops like citrus/oil palm), Side/Top-dressing (alongside growing maize), and Foliar spraying!',
        },
      },
    ],
    examTraps: [
      'A "Straight / Single Fertilizer" supplies ONLY ONE primary nutrient (e.g., Urea = N only; SSP = P only; Muriate of Potash = K only); a "Compound / Mixed Fertilizer" supplies two or more (e.g., NPK 15-15-15 = 15% N, 15% P₂O₅, 15% K₂O).',
      'Magnesium (Mg)—NOT Nitrogen alone—sits at the exact chemical centre of every chlorophyll molecule; deficiency produces interveinal chlorosis!',
      'In a valid Crop Rotation plan, a legume (e.g., cowpea, groundnut, soybean) MUST appear in the cycle specifically to restore biological Nitrogen via Rhizobium bacteria.',
    ],
    recap: [
      'Fertile soils supply balanced macro-nutrients (N, P, K, Ca, Mg, S) and micro-nutrients (Fe, Zn, Mn, Cu, B, Mo, Cl).',
      'Topsoil nutrients vanish via erosion, leaching, crop harvest, continuous cropping, and destructive bush burning.',
      'Fertility is restored sustainably through crop rotation with legumes, organic manures/compost, cover crops, mulching, and inorganic fertilizers.',
      'Inorganic fertilizers release fast targeted nutrients while organic manures rebuild humus structure and microbial life.',
    ],
    quiz: [
      {
        id: '8-1-3-q1',
        question: 'Which deficiency symptom develops when a maize crop lacks adequate Phosphorus (P)?',
        options: [
          'Bright white tips only',
          'Purplish or reddish discolouration on older leaves accompanied by poorly developed roots',
          'Scorched brown marginal edges first',
          'Excessively tall lush green leaves',
        ],
        correctIndex: 1,
        explanation: 'Phosphorus deficiency commonly causes purple anthocyanin tinting on lower leaves and weak root growth.',
      },
      {
        id: '8-1-3-q2',
        question: 'Why does a standard 4-year Crop Rotation always include a leguminous crop like cowpea or groundnut?',
        options: [
          'Legumes drain all moisture quickly',
          'Symbiotic Rhizobium bacteria in legume root nodules fix atmospheric nitrogen into soil nitrates for succeeding crops',
          'Legumes require tractors only',
          'They attract striga weeds intentionally',
        ],
        correctIndex: 1,
        explanation: 'Legumes naturally replenish depleted soil nitrogen and interrupt cereal-specific pest cycles.',
      },
      {
        id: '8-1-3-q3',
        question: 'Which option correctly names a "Straight" nitrogenous fertilizer versus a "Compound" fertilizer?',
        options: [
          'NPK 20-10-10 is straight; Urea is compound',
          'Urea (46% N) is a straight fertilizer; NPK 15-15-15 is a compound fertilizer',
          'Muriate of Potash supplies all three primary nutrients',
          'Single Superphosphate supplies Nitrogen and Potassium',
        ],
        correctIndex: 1,
        explanation: 'Straight fertilizers deliver one primary nutrient (N, P, or K); compound fertilizers blend multiple primary nutrients.',
      },
      {
        id: '8-1-3-q4',
        question: 'Which harmful agricultural practice destroys organic humus, kills earthworms, and drives Nitrogen and Sulphur away as smoke despite leaving temporary potash ash?',
        options: ['Mulching', 'Bush burning', 'Cover cropping', 'Composting'],
        correctIndex: 1,
        explanation: 'Bush burning exposes bare soil to erosion while destroying organic matter and volatilizing N and S.',
      },
      {
        id: '8-1-3-q5',
        question: 'Which soil erosion stage cuts deep, wide trenches across farmland that ordinary farm tractors can no longer drive across?',
        options: ['Splash erosion', 'Sheet erosion', 'Gully erosion', 'Wind saltation'],
        correctIndex: 2,
        explanation: 'Erosion progresses from Raindrop Splash → uniform Sheet → shallow Rill → deep impassable Gully.',
      },
      {
        id: '8-1-3-q6',
        question: 'What distinct advantage do Organic Manures (compost, farmyard manure) hold over Inorganic Fertilizers?',
        options: [
          'Organic manures supply 46% pure nitrogen per bag',
          'Organic manures build humus, bind crumb structure, improve water retention, and nourish beneficial microbes',
          'Organic manures dissolve instantly into groundwater',
          'Inorganic fertilizers contain more humus',
        ],
        correctIndex: 1,
        explanation: 'While chemical fertilizers feed plants quickly, only organic matter repairs long-term soil structure and cation exchange capacity.',
      },
      {
        id: '8-1-3-q7',
        question: 'Which two fertilizer placement methods are most effective for mature tree crops like Oil Palm or Citrus versus growing row crops like Maize?',
        options: [
          'Aircraft spraying for both',
          'Ring placement around tree drip-line; Side-dressing / Band placement alongside maize rows',
          'Deep sub-soil burying for trees; broadcasting onto tree tops',
          'Dumping in one pile at farm gate',
        ],
        correctIndex: 1,
        explanation: 'Ring placement targets active feeder roots circling a tree canopy; side-dressing feeds growing row crops efficiently.',
      },
      {
        id: '8-1-3-q8',
        question: 'Which mineral micro- or secondary nutrient forms the central metal atom inside every green chlorophyll molecule?',
        options: ['Potassium', 'Calcium', 'Magnesium (Mg)', 'Boron'],
        correctIndex: 2,
        explanation: 'Magnesium sits directly at the heart of the chlorophyll porphyrin ring.',
      },
    ],
  },
  {
    topicId: '8-1-4',
    readMinutes: 10,
    definitions: [
      {
        term: 'Simple Farm Tools',
        definition:
          'Hand-operated non-motorized implements powered by human muscles—such as Cutlass/Matchet, Hoe (West African vs Dutch), Spade, Shovel, Rake, Garden Fork, Hand Trowel, Secateurs, Sickle, Head-pan, and Wheelbarrow.',
      },
      {
        term: 'Primary vs Secondary Tillage Implements (Tractor-Coupled)',
        definition:
          'Primary tillage implements break open virgin or hard fallow soil deeply into rough clods (Disc Plough, Mouldboard Plough, Chisel Plough); Secondary tillage implements crush clods, incorporate residues, and level smooth seedbeds (Disc Harrow, Spring-tooth Harrow, Ridger, Planter).',
      },
      {
        term: 'Farm Mechanization & Tractor Power Systems',
        definition:
          'Replacing human/animal drudgery with engine power via Tractors (3-point hitch + PTO shaft + drawbar), Combine Harvesters, Boom Sprayers, and Shellers to raise output per worker and timeliness.',
      },
    ],
    bigIdea:
      'Wait—why do Nigerian farmers overwhelmingly choose a DISC PLOUGH over a European MOULDBOARD PLOUGH? Picture a newly cleared West African farm full of buried tree roots and hard granite stones! A rigid Mouldboard Plough hits one hidden root and snaps—whereas a Disc Plough’s rotating concave steel discs simply ROLL OVER stumps and stones cleanly without breaking! Know every hand tool’s exact job, Disc vs Mouldboard ploughs, and tractor maintenance rules.',
    sections: [
      {
        title: '1. Simple Farm Tools vs Tractor-Coupled Implements',
        paragraphs: [
          'Distinguish exact functions of commonly swapped hand tools and heavy tractor implements:',
        ],
        table: {
          headers: ['Tool / Implement', 'Primary Farm Use', 'Care & Maintenance'],
          rows: [
            ['Spade vs Shovel', 'Spade (flat blade): digging heavy soil, turning trenches, edging beds; Shovel (curved scoop): lifting/loading loose sand, manure, gravel', 'Wash off wet soil, wipe dry, oil metal blade to block rust'],
            ['Secateurs vs Pruning Saw / Cutlass', 'Secateurs: precision trimming of small twigs/budding shoots (<2 cm); Cutlass: bush clearing & weeding', 'Sharpen cutting edges with file; oil hinge pivot; store dry'],
            ['Sickle vs Go-to-Hell', 'Sickle (curved serrated blade): harvesting cereals (rice/wheat) & forage; Go-to-Hell (long pole + curved hook blade): harvesting high cocoa/oil-palm pods!', 'Keep sharp; store away from children'],
            ['Disc Plough (Primary Tillage)', 'Rotating steel discs cut and invert heavy/stumpy/rocky tropical soils', 'Grease disc bearings, check scraper alignment, tighten bolts'],
            ['Disc Harrow & Ridger (Secondary Tillage)', 'Harrow breaks rough plough clods into fine tilth & kills young weeds; Ridger throws soil into ridges for yam/cassava/maize', 'Clean soil off discs, oil axles, store under implement shed'],
          ],
        },
      },
      {
        title: '2. Benefits vs Limitations of Agricultural Mechanization in West Africa',
        paragraphs: [
          'Balance why tractors transform productivity alongside realistic constraints in Nigeria:',
        ],
        bullets: [
          {
            label: 'Major Advantages of Mechanization',
            detail: 'Saves scarce labour time (tilling hectares in hours instead of weeks!), ensures timely planting at onset of rains, reduces human drudgery making farming attractive to youth, enables large-scale food surplus, and improves soil aeration.',
          },
          {
            label: 'Real Constraints Limiting Adoption',
            detail: 'High purchase/maintenance costs beyond peasant capital; fragmented tiny farm plots; dense forest stumps damaging implements; shortage of trained mechanics & genuine spare parts; and potential displacement of unskilled rural labourers.',
          },
          {
            label: 'Three Ways a Tractor Connects to Implements',
            detail: '1) Three-Point Linkage/Hitch (hydraulic lift for mounted ploughs/ridgers); 2) Power Take-Off (PTO) Shaft (rotates sprayers, mowers, rotavators); 3) Drawbar (pulls trailed trailers/harrows).',
          },
        ],
      },
      {
        title: '3. Watch Out for Disc Plough vs Mouldboard Plough & Spade vs Shovel!',
        paragraphs: [
          'WAEC Practical Agric Identification tests these exact contrasts visually and in theory:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Famous Agric Practical Distinctions!',
          body: '• SPADE has a FLAT square blade pushed vertically with the boot to dig hard soil; SHOVEL has a CURVED scoop blade to lift/heave loose sand, manure, or grain!\n• MOULDBOARD PLOUGH cuts and turns smooth stone-free temperate soil neatly, but SNAPS on West African tree stumps/stones; DISC PLOUGH rolls right over obstacles cleanly, making it preferred across tropical Africa!',
        },
      },
    ],
    examTraps: [
      'A Plough (Disc or Mouldboard) performs PRIMARY tillage (breaking raw land into rough clods); a Harrow performs SECONDARY tillage (breaking clods into fine seedbed tilth).',
      'Hand trowel is used strictly for transplanting delicate seedlings from nursery beds with a ball of soil—NOT for digging drainage trenches.',
      'Checking tractor radiator coolant, engine oil dipstick, tyre pressure, and hydraulic fluid BEFORE starting prevents catastrophic engine seizure.',
    ],
    recap: [
      'Simple farm tools (spade, shovel, secateurs, sickle, trowel, hoe) suit small gardens and precision tasks.',
      'Tractor-coupled primary implements (disc/mouldboard ploughs) break soil; secondary implements (harrows, ridgers, planters) refine seedbeds.',
      'Disc ploughs outperform mouldboard ploughs in stumpy, stony West African soils by rolling over buried obstacles.',
      'Consistent cleaning, drying, sharpening, oiling, and shed storage prevent rust and double tool lifespan.',
    ],
    quiz: [
      {
        id: '8-1-4-q1',
        question: 'Why is the Disc Plough widely preferred over the Mouldboard Plough on newly cleared West African farmlands?',
        options: [
          'Disc ploughs need no tractor',
          'Its rotating concave steel discs roll cleanly over hidden tree stumps and buried rocks without snapping, unlike rigid mouldboard shares',
          'Mouldboard ploughs cannot touch clay',
          'Disc ploughs also harvest maize',
        ],
        correctIndex: 1,
        explanation: 'Rolling discs ride over obstacles cleanly, making them far tougher in stumpy tropical soils.',
      },
      {
        id: '8-1-4-q2',
        question: 'Which farm hand tool is specifically designed for transplanting delicate tomato or pepper seedlings from nursery boxes without damaging roots?',
        options: ['Pickaxe', 'Hand trowel', 'Mattock', 'Sickle'],
        correctIndex: 1,
        explanation: 'The curved small blade of a hand trowel lifts seedlings neatly inside an intact ball of moist soil.',
      },
      {
        id: '8-1-4-q3',
        question: 'How does Primary Tillage (using a Plough) differ from Secondary Tillage (using a Disc Harrow)?',
        options: [
          'Primary tillage plants seeds directly',
          'Primary tillage breaks compacted soil deeply into large rough clods; secondary tillage crushes those clods into fine seedbed tilth',
          'Secondary tillage happens after harvest only',
          'Both describe harvesting cocoa pods',
        ],
        correctIndex: 1,
        explanation: 'Ploughing opens soil deeply first; harrowing refines the clods before planting or ridging.',
      },
      {
        id: '8-1-4-q4',
        question: 'Which tractor component transmits rotary engine power directly to drive attached equipment such as a rotary mower, boom sprayer pump, or sheller?',
        options: [
          'Radiator fan',
          'Power Take-Off (PTO) shaft',
          'Exhaust silencer',
          'Front headlamp',
        ],
        correctIndex: 1,
        explanation: 'The splined PTO shaft at the tractor rear transfers rotational engine torque directly to coupled machinery.',
      },
      {
        id: '8-1-4-q5',
        question: 'Which simple tool is paired with a long pole to harvest ripe Cocoa pods high up in trees without climbing?',
        options: ['Spade', 'Go-to-Hell (Long-handled curved harvesting hook)', 'Garden fork', 'Wheelbarrow'],
        correctIndex: 1,
        explanation: 'Known colloquially as "Go-to-Hell," the curved steel blade on a long bamboo/metal pole slices high cocoa or palm stalks safely.',
      },
      {
        id: '8-1-4-q6',
        question: 'What is the essential difference in blade design and use between a Spade and a Shovel?',
        options: [
          'Spades are plastic; shovels are wood',
          'A spade has a flat straight-edged blade for cutting/digging firm soil, whereas a shovel has a curved scoop blade for lifting loose sand, compost, or grain',
          'Shovels cut thick tree branches',
          'There is zero structural difference',
        ],
        correctIndex: 1,
        explanation: 'Flat edge penetrates solid turf; dished scoop prevents loose gravel or manure from sliding off.',
      },
      {
        id: '8-1-4-q7',
        question: 'Why must metal blades of hoes, cutlasses, and plough discs be cleaned, dried, and coated lightly with oil/grease after rainy-season work?',
        options: [
          'To make soil stick harder',
          'To prevent atmospheric moisture and oxygen from causing corrosive rust',
          'To attract termites',
          'To blunt cutting edges',
        ],
        correctIndex: 1,
        explanation: 'Oil film excludes oxygen and water, preventing iron oxidation (rust) during storage.',
      },
      {
        id: '8-1-4-q8',
        question: 'Which factor most strongly discourages smallholder peasant farmers in rural West Africa from buying private tractors?',
        options: [
          'Tractors kill soil bacteria permanently',
          'High capital cost, small fragmented plots, lack of spare parts/mechanics, and buried tree stumps',
          'Farmers prefer spending 3 weeks hoeing manually',
          'Tractors only operate at night',
        ],
        correctIndex: 1,
        explanation: 'Economic scale (tiny farms) and high capital/maintenance hurdles make cooperative or hiring centres more practical.',
      },
    ],
  },
  {
    topicId: '8-1-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Classification by Lifecycle (Annuals, Biennials, Perennials)',
        definition:
          'Annuals complete germination → flowering → seed → death within ONE growing season/year (maize, rice, cowpea, tomato); Biennials take TWO years—vegetative storage year 1, flowering/seed year 2 (carrot, onion, cabbage); Perennials live >2 years harvesting repeatedly (cocoa, oil palm, mango, citrus).',
      },
      {
        term: 'Agronomic / Economic Crop Classes',
        definition:
          'Cereals (Poaceae grain grasses: maize, rice, sorghum, millet), Legumes (nitrogen-fixing pods: cowpea, groundnut, soybean), Roots & Tubers (yam, cassava, sweet potato, cocoyam), Fibres (cotton, kenaf, jute), Beverages/Stimulants (cocoa, coffee, tea, kola), Latex (rubber), Oil crops, Fruits & Vegetables.',
      },
      {
        term: 'Monocotyledons vs Dicotyledons (Botanical Morphology)',
        definition:
          'Monocots carry 1 seed leaf (cotyledon), parallel leaf veins, fibrous roots, and scattered vascular bundles (maize, oil palm, rice, banana); Dicots carry 2 cotyledons, net/reticulate leaf veins, deep taproots, and ring-arranged vascular bundles (cowpea, cocoa, mango, hibiscus).',
      },
    ],
    bigIdea:
      'Think of every plant on a Nigerian farm as fitting three different ID cards at once! Take MAIZE: Card #1 (Lifecycle) = Annual (planted & harvested in 3–4 months); Card #2 (Economic Use) = Cereal; Card #3 (Botany) = Monocotyledon (1 seed leaf, parallel veins, fibrous roots!). Take COCOA: Perennial + Beverage crop + Dicotyledon! Being able to read all three ID cards for any crop turns WAEC classification questions into guaranteed marks.',
    sections: [
      {
        title: '1. Economic Crop Families & Key Nigerian Examples',
        paragraphs: [
          'Classify West Africa’s major food and cash crops accurately across economic groups:',
        ],
        table: {
          headers: ['Economic Group', 'Botanical / Nutritional Note', 'Major Nigerian Crops'],
          rows: [
            ['Cereals (Grains)', 'Grass family (Poaceae); Monocots rich in starch/carbohydrates', 'Maize (Zea mays), Rice (Oryza sativa), Sorghum/Guinea corn, Millet'],
            ['Legumes (Pulses)', 'Fabaceae family; Dicots rich in protein + Rhizobium N-fixation', 'Cowpea (Vigna unguiculata), Groundnut (Arachis hypogaea), Soybean, Pigeon pea'],
            ['Roots & Tubers', 'Underground starch organs (Roots: cassava/sweet potato; Stem tubers: yam/Irish potato)', 'Yam (Dioscorea spp.), Cassava (Manihot esculenta), Cocoyam, Sweet potato'],
            ['Oil & Beverage / Tree Cash Crops', 'Long-lived perennials earning foreign exchange', 'Oil palm, Groundnut, Soybean; Cocoa (Theobroma cacao), Coffee, Kola, Rubber'],
            ['Vegetables & Fibres', 'Vitamins/minerals (vegetables); cellulose strands (fibres)', 'Tomato, Okra, Amaranthus (tete), Pepper; Cotton (Gossypium spp.), Kenaf, Sisal'],
          ],
        },
      },
      {
        title: '2. Monocot vs Dicot Crops & Epigeal vs Hypogeal Germination',
        paragraphs: [
          'Spot morphology and germination differences instantly in Agric practical specimens:',
        ],
        bullets: [
          {
            label: 'Monocot Field Crops (1 Cotyledon · Parallel Veins · Fibrous Root)',
            detail: 'Maize, Rice, Sorghum, Millet, Sugarcane, Oil Palm, Coconut, Pineapple, Banana/Plantain.',
          },
          {
            label: 'Dicot Field Crops (2 Cotyledons · Net Veins · Taproot)',
            detail: 'Cowpea, Soybean, Groundnut, Cocoa, Mango, Citrus, Okra, Tomato, Cotton, Cassava.',
          },
          {
            label: 'Epigeal vs Hypogeal Germination',
            detail: 'Epigeal: elongation of hypocotyl lifts cotyledons ABOVE ground (Cowpea, Groundnut, Castor oil). Hypogeal: cotyledon stays BELOW soil as epicotyl shoots upward (Maize, Rice, Broad bean).',
          },
        ],
      },
      {
        title: '3. Watch Out for Cassava/Yam Perennial vs Annual Harvest Confusion!',
        paragraphs: [
          'Clarify two classic botanical & classification tricks tested by WAEC examiners:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Stem Tuber vs Root Tuber & Ephemeral Crops!',
          body: '• YAM & IRISH POTATO are swollen underground STEMS (Stem Tubers — notice they have "eyes"/buds that sprout!).\n• CASSAVA & SWEET POTATO are swollen ADVENTITIOUS ROOTS (Root Tubers — no stem nodes!).\n• Botanically, Cassava and Yam can behave as perennials if left unharvested, yet farmers classify and harvest them largely as Annual/Biennial arable crops; True Perennials are tree crops like Cocoa, Oil Palm, Rubber, and Citrus!',
        },
      },
    ],
    examTraps: [
      'A Yam tuber is a modified underground STEM (stem tuber), whereas a Cassava tuber is a modified ROOT (root tuber)—never swap those two organs!',
      'Ephemeral plants (e.g., some weeds, short-cycle greens like Amaranthus) complete SEVERAL lifecycles within a single year—shorter even than standard annuals.',
      'Groundnut (Arachis hypogaea) is a DICOT LEGUME, even though its pods mature underground ("geocarpy")—do NOT confuse it with root tubers!',
    ],
    recap: [
      'Crops classify by lifecycle (annuals, biennials, perennials), economic use (cereals, legumes, tubers, oils, beverages, fibres, vegetables), and botany (monocots vs dicots).',
      'Cereals supply carbohydrates as monocots; legumes supply proteins and fix nitrogen as dicots.',
      'Yam is a stem tuber while cassava is a root tuber.',
      'Cowpea shows epigeal germination (cotyledons above ground), whereas maize shows hypogeal germination (cotyledon stays underground).',
    ],
    quiz: [
      {
        id: '8-1-5-q1',
        question: 'Which pair correctly separates an underground STEM tuber from a swollen ROOT tuber?',
        options: [
          'Cassava is a stem tuber; Yam is a root tuber',
          'Yam (Dioscorea spp.) is a stem tuber; Cassava (Manihot esculenta) is a root tuber',
          'Both maize and rice are root tubers',
          'Groundnut is a stem tuber',
        ],
        correctIndex: 1,
        explanation: 'Yam tubers bear stem buds ("eyes") for vegetative sprouting, whereas cassava swells adventitious storage roots.',
      },
      {
        id: '8-1-5-q2',
        question: 'Which group consists exclusively of Annual Cereal crops?',
        options: [
          'Cocoa, Oil palm, Rubber',
          'Maize, Rice, Sorghum, Millet',
          'Cowpea, Groundnut, Soybean',
          'Carrot, Onion, Cabbage',
        ],
        correctIndex: 1,
        explanation: 'Cereals are grain-bearing grasses (Poaceae) completing their lifecycle within one year.',
      },
      {
        id: '8-1-5-q3',
        question: 'How does a Biennial crop (such as onion, carrot, or cabbage) complete its biological lifecycle?',
        options: [
          'Within 6 weeks',
          'Over two growing seasons—storing food vegetatively in Year 1 and producing flowers/seeds in Year 2 before dying',
          'Harvested continuously for 30 years',
          'Without ever producing flowers',
        ],
        correctIndex: 1,
        explanation: 'Biennials span two years: Year 1 vegetative growth/bulbs, Year 2 reproductive seeding.',
      },
      {
        id: '8-1-5-q4',
        question: 'Which set of anatomical features identifies a Monocotyledonous crop such as Maize or Oil Palm?',
        options: [
          'Two cotyledons, net leaf venation, taproot system',
          'One cotyledon, parallel leaf venation, fibrous root system',
          'Two cotyledons, fibrous roots, woody cambium',
          'Zero vascular bundles',
        ],
        correctIndex: 1,
        explanation: 'Monocots display 1 seed leaf, parallel veins, and adventitious fibrous roots.',
      },
      {
        id: '8-1-5-q5',
        question: 'During germination, which crop pushes its cotyledons ABOVE the soil surface (Epigeal germination)?',
        options: ['Maize (Zea mays)', 'Rice (Oryza sativa)', 'Cowpea (Vigna unguiculata)', 'Oil palm'],
        correctIndex: 2,
        explanation: 'Hypocotyl elongation lifts cowpea cotyledons above soil (epigeal), whereas maize keeps its scutellum below ground (hypogeal).',
      },
      {
        id: '8-1-5-q6',
        question: 'To which economic crop class do Cotton, Kenaf, Jute, and Sisal belong?',
        options: ['Beverage crops', 'Latex crops', 'Fibre crops', 'Spice crops'],
        correctIndex: 2,
        explanation: 'Fibre crops supply cellulose strands spun into textiles, sacks, ropes, and twine.',
      },
      {
        id: '8-1-5-q7',
        question: 'Which statement accurately describes Perennial crops like Cocoa, Coffee, and Para Rubber?',
        options: [
          'They die immediately after one harvest at 4 months',
          'They live for many years (often 20–40+ years) and produce repeated annual harvests after reaching maturity',
          'They only grow in hydroponic jars',
          'They lack chlorophyll',
        ],
        correctIndex: 1,
        explanation: 'Perennial tree crops establish long-term plantations yielding across decades.',
      },
      {
        id: '8-1-5-q8',
        question: 'What botanical family do protein-rich, nitrogen-fixing crops such as Groundnut, Cowpea, and Soybean share?',
        options: ['Poaceae (Grasses)', 'Fabaceae / Leguminosae (Legumes)', 'Solanaceae', 'Malvaceae'],
        correctIndex: 1,
        explanation: 'Legumes belong to Fabaceae, bearing pods and hosting symbiotic Rhizobium bacteria.',
      },
    ],
  },
];
