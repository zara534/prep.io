import { LessonEnrichment } from './chemEnrichSs1';

export const BIO_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '0-1-0': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Biological Magnification',
        definition: 'The ratio of the size of a drawing or microscope image to the actual size of the specimen, written with a multiplication sign (e.g. ×400 or ×1.5).',
      },
    ],
    sections: [
      {
        title: '4. Microscope Magnification, Drawing Rules & Paper 3 Practical Calculations',
        paragraphs: [
          'WAEC Paper 3 (Biology Practical) ALWAYS awards marks for **biological drawing standards** and **magnification calculations**. Total microscope magnification multiplies eyepiece lens by objective lens, whereas **drawing magnification** divides drawing length by actual specimen length in the **same unit** (convert mm ↔ µm first!).',
        ],
        equation: 'Total Mag = Eyepiece × Objective | Drawing Mag (×) = Drawing Length ÷ Actual Length | 1 mm = 1,000 µm',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Paper 3 Magnification & Drawing Scheme',
          body: 'Problem: A student observes an onion cell under a microscope with a **×10 eyepiece** and **×40 objective**, then draws a leaf specimen that is **6.0 cm** wide in real life as **9.0 cm** wide on paper.\n1. **Total Microscope Mag** = 10 × 40 = **×400**.\n2. **Drawing Mag** = 9.0 cm ÷ 6.0 cm = **×1.5** (write **Mg ×1.5** below the title, NO units!).\n3. **WAEC Drawing Marking Points**: Clear continuous lines (no sketchy shading!), horizontal non-crossing **label lines with ruler**, accurate **proportion**, and **title + magnification** underneath.',
        },
      },
    ],
    examTraps: [
      'Never include units like **cm** or **mm** after a magnification number — magnification is a pure ratio written as **×2** or **×400**, and never use **shading** or **sketchy broken lines** on biological drawings!',
    ],
  },
  '0-1-1': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Irritability (Sensitivity)',
        definition: 'The ability of a living organism to detect stimuli (changes in its internal or external environment) and respond appropriately to survive.',
      },
    ],
    sections: [
      {
        title: '4. Paper 2 Comparison Matrix & Distinguishing Living, Dead & Non-Living Specimens',
        paragraphs: [
          'Examiners love testing the exact difference between **Respiration vs Breathing**, **Excretion vs Egestion**, and **Growth in Plants vs Animals** inside MR NIGER D. Also remember viruses (**TMV, HIV, Bacteriophage**) are **obligate intracellular parasites**: crystalline (non-living) outside a host cell, reproducing (living) only inside a living host!',
        ],
        equation: 'Respiration (chemical ATP release) ≠ Breathing (mechanical ventilation) | Excretion (metabolic waste) ≠ Egestion (undigested faeces)',
        callout: {
          kind: 'example',
          title: 'Worked Paper 2 Essay Scheme: Plants vs Animals (4 Marks)',
          body: '• **Nutrition**: Plants = **autotrophic** (holophytic photosynthesis) vs Animals = **heterotrophic** (holozoic).\n• **Growth**: Plants = **indefinite/apical** (meristems throughout life) vs Animals = **definite/intercalary** (stops at maturity).\n• **Movement**: Plants = **localised/tropic** (roots/shoots bend) vs Animals = **locomotion** (whole-body movement).\n• **Excretion**: Plants = **slow/diffuse** (O₂, CO₂, gums, tannins) vs Animals = **specialised organs** (kidneys, lungs, skin).',
        },
      },
    ],
    examTraps: [
      'A **dry bean seed** is **living (dormant)**, not non-living — it still respires slowly and germinates when given water, oxygen, and warmth!',
    ],
  },
  '0-1-2': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Binomial Nomenclature',
        definition: 'Carl Linnaeus’s two-word Latin naming system where the first word is the Genus (capitalised) and the second word is the Species (lowercase), both italicised or underlined separately.',
      },
    ],
    sections: [
      {
        title: '4. Dichotomous Keys, Scientific Naming Rules & Diagnostic Phyla Checklist',
        paragraphs: [
          'Every Paper 3 specimen identification question expects **exact phylum/class diagnostic features** (not vague traits like "has legs" or "lives on land"). And when writing scientific names by hand in Paper 2, you MUST **underline the genus and species separately** (*Homo* *sapiens*, NOT *Homo sapiens* with one continuous bar!).',
        ],
        equation: 'Hierarchy: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species (King Philip Came Over For Good Soup)',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Phylum/Class Identification Scheme',
          body: '• **Arthropoda** = Jointed appendages + chitinous exoskeleton + segmented body.\n  – *Insecta*: **3 body parts**, **3 pairs of legs** (6), **1 pair antennae** (grasshopper, cockroach).\n  – *Arachnida*: **2 body parts**, **4 pairs of legs** (8), **no antennae** (spider, tick, scorpion).\n  – *Crustacea*: **2 pairs antennae**, gills (crab, prawn) | *Myriapoda*: many similar segments (millipede/centipede).\n• **Vertebrates**: Pisces (fins/scales/gills), Amphibia (moist skin/double life), Reptilia (dry scaly skin/shelled eggs), Aves (feathers/hollow bones), Mammalia (hair/mammary glands/pinnae).',
        },
      },
    ],
    examTraps: [
      'A **bat** is a **mammal** (hair, mammary glands, live birth), NOT a bird; a **whale/dolphin** is a **mammal**, NOT a fish; and a **spider** is an **arachnid** (8 legs), NOT an insect!',
    ],
  },
  '0-1-3': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Turgidity & Plasmolysis',
        definition: 'Turgidity is the firm state of a plant cell when water enters by osmosis (hypotonic solution); plasmolysis is the shrinkage of the cytoplasm away from the cell wall when water leaves (hypertonic solution).',
      },
    ],
    sections: [
      {
        title: '5. Osmosis, Diffusion, Active Transport & Surface-Area-to-Volume Maths',
        paragraphs: [
          'Cell transport questions link straight to Paper 3 **potato/yam cylinder osmosis practicals**! Always compare **percentage change in mass/length**, because starting masses differ slightly. Remember **active transport** (e.g. root hair mineral uptake) requires **ATP** and moves **against** a concentration gradient.',
        ],
        equation: '% Change in Mass = ((Final Mass − Initial Mass) ÷ Initial Mass) × 100 | Red Blood Cell in water → Haemolysis',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Osmosis Practical Calculation',
          body: 'A yam strip of initial mass **4.0 g** placed in **distilled water** rises to **4.6 g** after 30 minutes; another **4.0 g** strip in **20% sucrose** drops to **3.2 g**.\n• In distilled water (hypotonic): `(4.6 − 4.0) ÷ 4.0 × 100` = **+15%** → cell became **turgid** (endosmosis).\n• In 20% sucrose (hypertonic): `(3.2 − 4.0) ÷ 4.0 × 100` = **−20%** → cell became **flaccid/plasmolysed** (exosmosis).\n• **Animal cell equivalent**: hypotonic → **haemolysis** (bursts, no cell wall!); hypertonic → **crenation** (shrinks).',
        },
      },
    ],
    examTraps: [
      'A **plant cell does NOT burst** in pure water because its rigid **cellulose cell wall** resists turgor pressure — only an **animal cell (RBC)** bursts (**haemolysis**)!',
    ],
  },
  '0-1-4': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Organ & Organ System',
        definition: 'An organ is a group of different tissues working together for a specific function (e.g. leaf, heart, kidney); an organ system is a group of organs performing a major life process (e.g. digestive system).',
      },
    ],
    sections: [
      {
        title: '4. Specimen-by-Specimen Exam Classification of Levels of Organisation',
        paragraphs: [
          'JAMB and WAEC Paper 1 love giving a list of **8 biological structures** (e.g. *blood, onion bulb, skin, phloem, amoeba, leaf, sperm, kidney*) and asking you to classify each to its exact **level of organisation**! Remember **blood** is a liquid **tissue** (NOT a cell or organ), whereas **leaf, onion bulb, heart, kidney, skin** are **organs**.',
        ],
        equation: 'Cell (neuron, RBC, sperm) → Tissue (blood, xylem, epithelium) → Organ (heart, leaf, onion bulb) → System → Organism',
        callout: {
          kind: 'example',
          title: 'Worked Classification Drill (WAEC Paper 1 Style)',
          body: '• **Cell level**: *Amoeba*, *Euglena*, *Paramecium*, *Chlamydomonas*, spermatozoon, ovum, red blood cell, palisade cell.\n• **Tissue level**: *Blood*, bone, cartilage, epidermis, muscle, xylem, phloem, parenchyma, *Hydra* nerve net (diploblastic).\n• **Organ level**: *Leaf, root, stem, flower, fruit, onion bulb, heart, kidney, liver, skin, eye, stomach*.\n• **System level**: Digestive, circulatory, shoot system, root system, nervous system.',
        },
      },
    ],
    examTraps: [
      'An **onion bulb** and a **carrot/cassava tuber** are **organs**, NOT cells or tissues; **blood** is a **tissue** (cells suspended in plasma matrix), NOT an organ!',
    ],
  },
  '0-1-5': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Balanced Diet & BMI',
        definition: 'A balanced diet supplies all seven food classes in the correct proportions for age, sex, and activity; Body Mass Index (BMI) compares weight to height squared to assess nutritional status.',
      },
    ],
    sections: [
      {
        title: '4. Dental Formula Counting, Food-Test Reagent Table & Deficiency Diseases',
        paragraphs: [
          'Every Paper 3 practical includes **food test reactions** (exact reagent + heating step + positive colour!) and **mammalian tooth counting**. Always multiply the **half-jaw dental formula** by **2** to get total teeth!',
        ],
        equation: 'Total Teeth = 2 × (I + C + P + M) | Adult Human: i 2/2, c 1/1, pm 2/2, m 3/3 = 32 | BMI = Mass(kg) ÷ Height(m)²',
        callout: {
          kind: 'example',
          title: 'Worked Dental Formula & Food-Test Scheme',
          body: '• **Sheep/Cow (herbivore)**: `i 0/3, c 0/1, pm 3/3, m 3/3` → Upper = 6, Lower = 10 → `2 × (6 + 10)` = **32 teeth** (note **horny pad** replaces upper incisors + **diastema** gap!).\n• **Reducing sugar** (glucose): **Benedict’s / Fehling’s + HEAT** → Blue → **Green → Yellow → Brick-red**.\n• **Non-reducing sugar** (sucrose): Boil with **dilute HCl**, neutralise with **NaHCO₃**, then Benedict’s + heat → Brick-red.\n• **Starch**: **Iodine solution** → **Blue-black**.\n• **Protein**: **Biuret** (`NaOH + CuSO₄`) → **Purple/Violet** | **Millon’s + heat** → Red.\n• **Fats/Oils**: **Sudan III** → Red ring/droplets | **Grease-spot paper** → **Translucent spot**.',
        },
      },
    ],
    examTraps: [
      '**Benedict’s test** on pure **sucrose** stays **blue** because sucrose is a **non-reducing sugar** — you must **hydrolyse with dilute HCl** first!',
    ],
  },
  '0-1-6': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Limiting Factor (Photosynthesis)',
        definition: 'Any environmental variable (light intensity, CO₂ concentration, or temperature) in shortest supply that directly restricts the maximum rate of photosynthesis.',
      },
    ],
    sections: [
      {
        title: '4. Light vs Dark Reactions (Calvin Cycle), Variegated Leaf & Controls',
        paragraphs: [
          'Paper 2 essays split photosynthesis into **Light-dependent stage** (in **thylakoids/grana** — photolysis of water splits `H₂O → H⁺ + O₂` and makes **ATP + NADPH**) and **Light-independent / Dark stage** (in **stroma** — reduces `CO₂` into glucose using ATP & NADPH). Note: "dark stage" means it **does not directly need light**, not that it happens only at night!',
        ],
        equation: 'Light Stage (Grana): 2H₂O → 4H⁺ + 4e⁻ + O₂↑ (+ ATP, NADPH) | Dark Stage (Stroma): CO₂ + [H] + ATP → C₆H₁₂O₆',
        callout: {
          kind: 'example',
          title: 'Worked Paper 3 Starch-Test Control Matrix',
          body: 'Why each step is done when testing a leaf for starch:\n1. **Destarch** plant in darkness **48 hrs** → removes pre-existing starch (makes test valid!).\n2. **Boil in water** (1 min) → **kills cell protoplasm** & breaks membranes.\n3. **Boil in ethanol** (water bath — NO naked flame!) → **extracts green chlorophyll** so colour shows clearly.\n4. **Dip in warm water** → **softens brittle leaf**.\n5. **Add Iodine** → **Blue-black** = starch present; **Yellow-brown** = absent.\n• **To prove CO₂ is needed**: use **KOH / NaOH (soda lime)** to absorb CO₂ inside a sealed flask!',
        },
      },
    ],
    examTraps: [
      'Always heat **ethanol in a water bath** (beaker of hot water, Bunsen flame OFF) because ethanol is **highly flammable** — and note **oxygen released** in photosynthesis comes from **water (photolysis)**, NOT CO₂!',
    ],
  },
  '0-1-7': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Enzyme Denaturation',
        definition: 'Permanent loss of an enzyme’s 3D active-site shape caused by excessive heat or extreme pH, stopping it from binding its substrate.',
      },
      {
        term: 'Lock-and-Key Hypothesis',
        definition: 'The model explaining enzyme specificity: a substrate fits precisely into a uniquely shaped active site on the enzyme like a key into a lock.',
      },
    ],
    sections: [
      {
        title: '3. Enzyme Kinetics: Temperature, pH, Substrate Concentration & Inhibitors',
        paragraphs: [
          'Paper 1 and Paper 2 love **rate-of-reaction graphs** for enzymes! Between **0°C and ~37°C** (optimum in mammals), rate roughly doubles every **10°C** rise due to increased kinetic energy. Above **~45–50°C**, hydrogen bonds break and the enzyme is **permanently denatured** (unlike **0°C**, which only **inactivates** it reversibly!).',
        ],
        equation: 'Substrate + Enzyme ⇌ Enzyme-Substrate Complex → Product + Unchanged Enzyme | Optimum pH: Pepsin ~2, Amylase ~7, Trypsin ~8',
        callout: {
          kind: 'example',
          title: 'Worked Exam Graph Question: Why Does the Curve Flatten?',
          body: 'When plotting **reaction rate vs substrate concentration** at fixed enzyme concentration:\n• **Steep rise initially**: plenty of free **active sites** available.\n• **Plateau (flat top)**: ALL active sites are **saturated** — adding more substrate does NOT raise rate unless you add **more enzyme**!\n• **Pepsin (stomach)** works best at acidic **pH 1.5–2.0** (from HCl), **Salivary amylase (ptyalin)** at **pH 6.8–7.0**, and **Pancreatic lipase/trypsin (duodenum)** at alkaline **pH 8.0** (from bile & pancreatic juice).',
        },
      },
      {
        title: '4. Cofactors, Coenzymes & Paper 3 Catalase / Amylase Lab Practicals',
        paragraphs: [
          'Some enzymes require non-protein helpers to work: **inorganic metal ions** (**cofactors**, e.g. `Mg²⁺`, `Zn²⁺`, `Ca²⁺`) or **organic molecules** (**coenzymes**, often derived from **vitamins** like **NAD⁺ / FAD**). In school practicals, **fresh liver or yam extract** supplies **catalase**, which decomposes toxic hydrogen peroxide (`2H₂O₂ → 2H₂O + O₂↑`).',
        ],
        table: {
          headers: ['Practical Test / Tube', 'Observed Result', 'Biological Conclusion'],
          rows: [
            ['Raw liver + H₂O₂', 'Rapid vigorous effervescence (relights glowing splint)', 'Active **catalase** breaks down H₂O₂ to **O₂ gas**.'],
            ['Boiled liver + H₂O₂', 'No effervescence / bubbles', 'Heat **denatured** catalase protein permanently.'],
            ['Crushed liver + H₂O₂', 'Faster fizzing than whole cube', 'Larger **surface area** exposes more enzyme molecules.'],
            ['Starch + saliva at 37°C + Iodine', 'Stays brown/amber after 5 min', 'Ptyalin hydrolysed **starch → maltose** (test confirms w/ Benedict’s!).'],
          ],
        },
      },
    ],
    examTraps: [
      '**Cold (0°C)** makes enzymes **inactive (reversible)** — warming restores activity; **excess heat (>50°C)** causes **denaturation (irreversible)**!',
    ],
  },
  '0-1-8': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Ecological Niche',
        definition: 'The specific functional role, feeding position, and resource use of an organism within its ecosystem — distinct from its physical address (habitat).',
      },
    ],
    sections: [
      {
        title: '4. Quadrat Density, Frequency & Percentage Cover Calculations (Paper 3)',
        paragraphs: [
          'Paper 3 ecology practicals almost ALWAYS ask you to calculate **population density**, **frequency**, and **estimated total population** from **quadrat throws**! Throw the quadrat **randomly** (never pick nice patches!) to avoid sampling bias.',
        ],
        equation: 'Density = Total Organisms ÷ Total Area Sampled | Total Pop. = Density × Total Habitat Area | % Frequency = (Occupied Quadrats ÷ Total) × 100',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Quadrat Calculation',
          body: 'A student throws a **1 m × 1 m (1 m²)** quadrat **10 times** on a **200 m²** school field and counts *Tridax* plants: `4, 0, 6, 2, 0, 5, 3, 8, 2, 0`.\n1. **Total counted** = `4+0+6+2+0+5+3+8+2+0` = **30 plants**.\n2. **Population density** = `30 ÷ (10 × 1 m²)` = **3.0 plants/m²**.\n3. **Estimated field population** = `3.0 × 200 m²` = **600 plants**.\n4. **Percentage frequency** = `(7 occupied ÷ 10 throws) × 100` = **70%** (since 3 throws were zero!).',
        },
      },
    ],
    examTraps: [
      'A **quadrat** is for **sessile/slow organisms** (grasses, snails, limpets), NOT fast animals like grasshoppers or fish (use **sweep net / capture-recapture** instead)!',
    ],
  },
  '0-1-9': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Estuary (Brackish Water)',
        definition: 'A coastal transition zone where freshwater rivers meet salty seawater, characterised by fluctuating salinity, tides, muddy substrate, and mangrove forests.',
      },
      {
        term: 'Soil Capillarity & Porosity',
        definition: 'Porosity is the volume of air spaces between soil particles (highest in sand); capillarity is the upward rise of water through narrow pore spaces (highest in clay, lowest in sand).',
      },
    ],
    sections: [
      {
        title: '3. Soil Water-Retention, Humus & Drainage Practical Calculations',
        paragraphs: [
          'WAEC Paper 3 tests **sandy, loamy, and clay soils** with funnel-drainage cylinders and **percentage humus/water** experiments! Remember to heat soil to **constant mass** at **105°C** for water content, then ignite strongly (**red heat**) to burn off **humus**.',
        ],
        equation: '% Soil Water = ((Fresh − Dry Mass) ÷ Fresh Mass) × 100 | % Humus = ((Dry − Ignited Mass) ÷ Dry Mass) × 100',
        callout: {
          kind: 'example',
          title: 'Worked Soil Practical Calculation (WAEC Paper 3)',
          body: 'Given: Crucible = **20 g** | Crucible + fresh soil = **70 g** (fresh = 50 g) | After oven drying at 105°C = **60 g** (dry = 40 g) | After strong ignition = **54 g** (ignited = 34 g).\n• **% Water** = `((50 − 40) ÷ 50) × 100` = **20%**.\n• **% Humus** = `((40 − 34) ÷ 40) × 100` = **15%**.\n• Drainage order (fastest → slowest): **Sand > Loam > Clay** | Water retention & capillarity order: **Clay > Loam > Sand**!',
        },
      },
      {
        title: '4. Nigerian Biomes Climate–Flora–Fauna Exam Matrix (South → North)',
        paragraphs: [
          'Follow the rainfall gradient across Nigeria from the **Atlantic coast (~3,000+ mm/yr)** northwards to the **Lake Chad Sahel (~250–500 mm/yr)**. Know at least **two signature trees** and **two animals** for every zone!',
        ],
        table: {
          headers: ['Biome Zone', 'Annual Rainfall & Examples', 'Characteristic Flora & Fauna'],
          rows: [
            ['Mangrove / Coastal Swamp', '>2,500 mm (Lagos, Rivers, Delta)', 'Red mangrove (*Rhizophora* — stilt/breathing roots), mudskipper, crab, oyster.'],
            ['Tropical Rainforest', '1,500–3,000 mm (Oyo, Edo, Cross River)', 'Iroko, mahogany, obeche, epiphytes; monkey, gorilla, parrot, Python.'],
            ['Guinea Savanna (Largest)', '1,000–1,500 mm (Benue, Kwara, Abuja)', 'Tall elephant grass, shea butter, locust bean; antelope, lion, zebra.'],
            ['Sudan Savanna', '500–1,000 mm (Kano, Sokoto, Bauchi)', 'Shorter grass, baobab, acacia, dum palm; ostrich, giraffe, warthog.'],
            ['Sahel Savanna', '250–500 mm (Borno, Yobe / Chad)', 'Scrub/thorn bushes, gum arabic, date palm; camel, fennec fox, desert rat.'],
          ],
        },
      },
    ],
    examTraps: [
      'Calculate **% Humus** using **DRY soil mass** as the denominator — dividing by fresh soil mass mixes water weight into the humus calculation!',
    ],
  },
  '0-1-10': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Symbiosis (Mutualism, Commensalism, Parasitism)',
        definition: 'Close biological associations between two different species: mutualism (+/+ both benefit), commensalism (+/0 one benefits, other unaffected), and parasitism (+/− parasite harms host).',
      },
    ],
    sections: [
      {
        title: '4. Plant & Animal Adaptation Matching & Ecological Associations Matrix',
        paragraphs: [
          'Paper 2 essays on adaptation award marks ONLY when you pair **each structural feature** with its **exact survival function** (e.g. don’t just write "waxy cuticle" — write "**thick waxy cuticle** to **reduce water loss by transpiration**"). Also expect questions pairing **mutualism, commensalism, parasitism, epiphytism, and saprophytism**!',
        ],
        table: {
          headers: ['Example Association', 'Interaction Type', 'Key Feature / Benefit'],
          rows: [
            ['*Rhizobium* in legume root nodules', 'Mutualism (+/+)', 'Bacteria fix **N₂ → nitrates**; plant supplies **carbohydrates**.'],
            ['Lichen (alga + fungus)', 'Mutualism (+/+)', 'Alga photosynthesises; fungus retains water & anchors to rock.'],
            ['Remora fish on shark / orchid on tree', 'Commensalism (+/0)', 'Remora gets scraps/ride; orchid gains **sunlight height** (epiphyte!).'],
            ['Tapeworm in human intestine / dodder', 'Parasitism (+/−)', 'Hooks/suckers/thick cuticle resist host enzymes; absorbs digested food.'],
            ['Mushroom / *Rhizopus* on dead log', 'Saprophytism', 'Secretes extracellular enzymes to digest dead organic matter.'],
          ],
        },
      },
    ],
    examTraps: [
      'An **epiphyte** (like an orchid or staghorn fern on a tree trunk) is a **commensal**, NOT a parasite — it makes its own food by photosynthesis and does **not** tap host phloem!',
    ],
  },
  '0-1-11': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Denitrification',
        definition: 'The anaerobic conversion of soil nitrates (NO₃⁻) back into atmospheric nitrogen gas (N₂) by denitrifying bacteria (e.g. Pseudomonas), reducing soil fertility in waterlogged soils.',
      },
    ],
    sections: [
      {
        title: '4. Worked 10% Energy Transfer Math & Named Nitrogen-Cycle Bacteria',
        paragraphs: [
          'WAEC & JAMB test **two guaranteed marks** here: (1) calculating energy passed along a food chain using the **10% rule** (90% is lost as heat, respiration, movement, and faeces at each step!), and (2) naming the **exact bacterium** for each step of the **nitrogen cycle**!',
        ],
        equation: 'Energy at Level n = Energy at Level 1 × (0.1)^(n − 1) | N₂ → NH₄⁺ → NO₂⁻ → NO₃⁻ → N₂',
        callout: {
          kind: 'example',
          title: 'Worked Energy-Rule & Nitrogen Bacteria Scheme',
          body: '• **Energy calculation**: If grass (producer) traps **50,000 kJ** of solar energy: Grasshopper (1° consumer) = **5,000 kJ** → Frog (2° consumer) = **500 kJ** → Snake (3° consumer) = **50 kJ** → Hawk (4° consumer) = **5 kJ**!\n• **Nitrogen-Cycle Bacteria (MUST MEMORISE!)**:\n  1. **Fixation**: *Rhizobium* (symbiotic in legumes), *Azotobacter / Clostridium* (free-living), + **lightning**.\n  2. **Ammonification (Putrefaction)**: decay bacteria & fungi (`dead protein → NH₃/NH₄⁺`).\n  3. **Nitrification**: *Nitrosomonas* (`NH₄⁺ → NO₂⁻` nitrite), then *Nitrobacter* (`NO₂⁻ → NO₃⁻` nitrate).\n  4. **Denitrification**: *Pseudomonas* (`NO₃⁻ → N₂` gas in waterlogged soil!).',
        },
      },
    ],
    examTraps: [
      'A food-chain **arrow** always points **FROM the organism eaten TO the eater** (showing the **direction of energy flow**), NOT who eats whom in reverse — and **pyramid of numbers** can be inverted (e.g. 1 tree → 500 caterpillars → 5000 mites), whereas **pyramid of energy** is **NEVER inverted**!',
    ],
  },
};
