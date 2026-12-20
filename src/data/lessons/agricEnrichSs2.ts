import { LessonEnrichment } from './chemEnrichSs1';

export const AGRIC_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '8-2-0': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Plant Population, Spacing & Yield Calculations (Per Hectare)',
        paragraphs: [
          'The **#1 crop-husbandry calculation** in WAEC/JAMB Agric is finding **plant population per hectare** from row spacing and plant-within-row spacing! Convert **both spacings into metres** (e.g. 90 cm = 0.9 m, 30 cm = 0.3 m), divide `10,000 m²` by `(row spacing × intra-row spacing)`, and multiply by the number of seeds/stands per hole if thinned later!',
        ],
        equation: 'Plant Population / ha = (10,000 m² / [Row Spacing (m) × Plant Spacing (m)]) × Plants per Stand',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Crop Calculation: Maize Population & Expected Yield',
          body: 'Problem: Maize is planted at **90 cm × 30 cm** on a **1-hectare** plot, thinned to **1 plant per stand**. Calculate (i) total plant population and (ii) expected grain yield if each stand averages 0.15 kg of dry grain.\nStep 1 (Convert to metres): 0.9 m × 0.3 m = **0.27 m² per stand**.\nStep 2 (Population): 10,000 ÷ 0.27 = **37,037 stands** (if 2 plants/stand at 90 × 60 cm → also 37,037 plants!).\nStep 3 (Yield): 37,037 × 0.15 kg ≈ **5,556 kg ≈ 5.56 tonnes/ha**.\n(Bonus: **Yam capping** places dry grass/palm leaves over each mound so hot tropical sun doesn’t scorch the germinating sett!)',
        },
      },
    ],
    examTraps: [
      'Always convert **cm ÷ 100 → m** BEFORE multiplying spacings — forgetting one zero throws plant population off by 100× or 10,000×!',
    ],
  },
  '8-2-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Herbicide Dilution, Application Timing & Integrated Weed Control',
        paragraphs: [
          'Distinguish **pre-emergence herbicides** (sprayed *before* weeds/crop sprout — e.g. atrazine in maize) from **post-emergence herbicides** (sprayed *after* emergence — selective vs non-selective). Always calibrate a **knapsack sprayer** accurately to avoid burning crops or wasting expensive chemical!',
        ],
        equation: 'Total Water Needed (L) = (Spray Rate [L/ha] × Farm Area [ha])   |   Product Needed = Dose (L/ha) × Area (ha)',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Calculation: Knapsack Sprayer Loads',
          body: 'Problem: A herbicide is recommended at **3.0 L/ha** mixed in **200 L of water per hectare**. A farmer owns a **20 L knapsack sprayer** and wants to treat **0.5 ha**. How many sprayer loads and how much herbicide per load?\nStep 1 (Total spray water for 0.5 ha): 200 × 0.5 = **100 L water**.\nStep 2 (Number of sprayer loads): 100 L ÷ 20 L = **5 loads**.\nStep 3 (Total herbicide needed): 3.0 × 0.5 = **1.5 L herbicide**.\nStep 4 (Herbicide per 20 L load): 1.5 L ÷ 5 loads = **0.3 L (300 mL) per load**.',
        },
      },
    ],
    examTraps: [
      'Against stubborn rhizomatous weeds like **Spear grass (*Imperata cylindrica*)**, use a **systemic herbicide** (e.g. glyphosate, which travels down to kill underground rhizomes!), NOT a contact herbicide that only scorches surface leaves!',
    ],
  },
  '8-2-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Complete Pest Mouthpart → Control Matrix & Viral Disease Rule',
        paragraphs: [
          'To choose the right insecticide, identify the pest’s **mouthparts first**: **Biting & Chewing** pests (grasshoppers, caterpillars, beetles, termites) are controlled by **stomach poisons**; **Piercing & Sucking** pests (aphids, whiteflies, capsids, mealybugs) are controlled by **systemic insecticides** (and transmit deadly **viral diseases**!).',
        ],
        equation: 'Viral Disease Control = Clean Planting Material + Resistant Varieties + Vector Control + Rogueing (NO cure/antibiotic!)',
        table: {
          headers: ['Major Nigerian Disease', 'Pathogen / Vector', 'Characteristic Symptom'],
          rows: [
            ['**Cassava Mosaic**', 'Virus / Whitefly (*Bemisia*)', 'Yellow-green mottled twisted leaves, stunted roots'],
            ['**Maize Streak**', 'Virus / Leafhopper (*Cicadulina*)', 'Parallel chlorotic yellow streaks along leaf veins'],
            ['**Cocoa Black Pod**', 'Fungus (*Phytophthora*)', 'Dark brown spreading pod rot in high humidity'],
            ['**Groundnut Rosette**', 'Virus / Aphid (*Aphis craccivora*)', 'Compact stunted “rosette” bunching, yellow leaves'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Scheme: Economic Threshold vs IPM',
          body: 'An **Integrated Pest Management (IPM)** plan combines: (1) **Cultural** (crop rotation, early planting, rogueing infected plants), (2) **Biological** (ladybirds eating aphids, *Bacillus thuringiensis*), (3) **Physical/Mechanical** (hand-picking, light traps, wire mesh), and (4) **Chemical** (last resort only when pest population hits the **Economic Threshold Level**, ETL — the density where damage cost exceeds spray cost!).',
        },
      },
    ],
    examTraps: [
      'Fungicides & antibiotics do **NOT** cure plant viruses (mosaic, streak, swollen shoot, rosette) — **uproot and burn (rogue)** infected plants and control the insect vector!',
    ],
  },
  '8-2-3': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Livestock Reproduction Table, FCR & Dressing Percentage Math',
        paragraphs: [
          'WAEC/JAMB expects exact **gestation lengths**, **oestrus cycles**, and **livestock math** — especially **Feed Conversion Ratio (FCR)** (lower = better efficiency!) and **Dressing Percentage**!',
        ],
        equation: 'FCR = Feed Consumed (kg) / Weight Gained (kg)   |   Dressing % = (Carcass Weight / Live Weight) × 100%',
        table: {
          headers: ['Farm Animal', 'Gestation Period', 'Oestrus Cycle / Incub.'],
          rows: [
            ['**Cow (Cattle)**', '**~283 days (9 months)**', '21 days'],
            ['**Sow (Pig)**', '**114 days (3m 3w 3d!)**', '21 days'],
            ['**Ewe (Sheep) / Doe (Goat)**', '**~150 days (5 months)**', '17–21 days'],
            ['**Doe (Rabbit)**', '**28–32 days (~1 month)**', 'Induced ovulator'],
            ['**Domestic Fowl (Chicken)**', '**21 days (incubation)**', 'Turkey/Duck = 28 days'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked WAEC Livestock Calculation: FCR & Dressing %',
          body: 'Problem: A broiler chick weighs **0.05 kg** at day-old and reaches **2.55 kg** at 8 weeks after eating **4.5 kg** of feed. Its dressed carcass weighs **1.785 kg**. Calculate FCR and Dressing %.\nStep 1 (Weight gain): 2.55 − 0.05 = **2.50 kg**.\nStep 2 (FCR): 4.50 ÷ 2.50 = **1.80** (excellent — 1.8 kg feed makes 1 kg meat!).\nStep 3 (Dressing %): (1.785 ÷ 2.55) × 100% = **70.0%**.',
        },
      },
    ],
    examTraps: [
      'A **LOWER** Feed Conversion Ratio (e.g. **1.8** vs **3.5**) means a **BETTER, more profitable** animal because it eats less feed per kilogram of meat!',
    ],
  },
  '8-2-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Nigeria’s Agro-Ecological Belts & Rainfall–Crop Suitability Matrix',
        paragraphs: [
          'Annual rainfall drops steadily as you travel **south → north** across Nigeria (from >3,000 mm in Mangrove Swamp down to <500 mm in Sahel Savanna), dictating both **dominant crops** and **livestock distribution** (notice *tsetse fly* restricts heavy cattle ranching inside humid southern forests, favouring **trypanotolerant Ndama/Muturu cattle**, poultry, pigs, and goats!).',
        ],
        equation: 'South → North: Mangrove → Rainforest → Derived → Guinea → Sudan → Sahel  (Rainfall ↓, Grassland ↑, Tsetse ↓)',
        table: {
          headers: ['Ecological Zone', 'Rainfall / Vegetation', 'Dominant Crops & Livestock'],
          rows: [
            ['**Mangrove / Rainforest**', '> 2,000–3,000 mm; dense trees', 'Oil palm, cocoa, rubber, plantain, cassava, yam; fish, poultry, goats'],
            ['**Guinea Savanna**', '1,000–1,500 mm; tall grass & trees', 'Yam, maize, soybean, benniseed, sorghum (“Food Basket”!)'],
            ['**Sudan / Sahel Savanna**', '300–900 mm; short grass & shrubs', 'Millet, groundnut, cotton, cowpea, onion; **cattle, sheep, goats, camels!**'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Matching Tsetse Fly & Crop-Zone Questions',
          body: 'Why is cattle production concentrated in Northern Savannas?\n1. Abundant grass pasture & open grazing land.\n2. Low humidity & sparse forest canopy sharply suppress the **tsetse fly (*Glossina*)** that transmits **trypanosomiasis (sleeping sickness / nagana)**.\n3. Lower fungal/tick disease burden compared to wet Rainforest belts.',
        },
      },
    ],
    examTraps: [
      '**Ndama** and **Muturu** are Nigeria’s **trypanotolerant** (tsetse-resistant) cattle breeds suited to southern zones, whereas **White Fulani (Bunaji)** & **Sokoto Gudali** dominate northern savannas.',
    ],
  },
  '8-2-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Forest Management Terms, Taungya System & Timber Calculations',
        paragraphs: [
          'Master four core forestry distinctions: **Afforestation** (planting trees where **NO forest ever existed**), **Reforestation** (replanting trees on **cleared/logged forest land**), **Taungya System** (growing **arable food crops** temporarily between young forest tree seedlings until the canopy closes!), and **Selective Logging** (harvesting only mature timber trees so regeneration continues!).',
        ],
        equation: 'Taungya = Food Crops + Tree Seedlings (win-win for farmer & forestry)   |   Afforestation (new land) ≠ Reforestation (replant)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Calculation: Tree Stand Population in Agroforestry',
          body: 'Problem: A **2-hectare** forest reserve uses the **Taungya system** with teak trees spaced **2.5 m × 2.5 m**. How many teak seedlings are needed?\nArea per seedling = 2.5 × 2.5 = **6.25 m²**.\nSeedlings per hectare = 10,000 ÷ 6.25 = **1,600 seedlings/ha**.\nFor 2 hectares = 1,600 × 2 = **3,200 teak seedlings**.\n(Famous Nigerian hardwood trees: **Iroko, Mahogany, Obeche, Teak, Afara, Opepe**.)',
        },
      },
    ],
    examTraps: [
      'A classic Paper 2 trap: **Taungya** stops food-crop planting once young timber crowns shade out sunlight (usually 2–4 years), whereas permanent **alley cropping** prunes hedge rows continuously.',
    ],
  },
  '8-2-6': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Fish Pond Volume, Liming, Stocking Density & Water Quality Math',
        paragraphs: [
          'Aquaculture calculations test **pond volume (L × W × Average Depth)**, **stocking density** (fingerlings/m²), and **daily feeding rate**! Remember **catfish (*Clarias gariepinus*)** possess **accessory air-breathing organs** (*arborescent organs*) allowing survival in low-oxygen muddy water — whereas **tilapia (*Oreochromis niloticus*)** require cleaner, well-oxygenated water and gulp surface air immediately when dissolved oxygen drops near dawn!',
        ],
        equation: 'Pond Volume (m³) = Length × Width × Avg Depth   |   1 m³ = 1,000 Litres   |   Feed = Stock Biomass × Feeding %',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Fisheries Calculation: Pond Area, Volume & Stocking',
          body: 'Problem: A rectangular earthen pond measures **20 m × 10 m**, with shallow end **1.0 m** and deep end **1.8 m**. It is stocked with catfish at **10 fingerlings/m²**.\nStep 1 (Surface area): 20 × 10 = **200 m²**.\nStep 2 (Average depth): (1.0 + 1.8) / 2 = **1.4 m**.\nStep 3 (Total water volume): 200 × 1.4 = **280 m³ = 280,000 Litres**.\nStep 4 (Fingerlings required): 200 m² × 10/m² = **2,000 fingerlings**.\n(Optimal pond pH = **6.5–8.5**; use agricultural lime CaCO₃ to buffer acidic water & kill parasites before stocking!)',
        },
      },
    ],
    examTraps: [
      'Fish gasp at the water surface **early in the morning** because algae **stop photosynthesis overnight** and *respire*, depleting dissolved oxygen right before sunrise!',
    ],
  },
};
