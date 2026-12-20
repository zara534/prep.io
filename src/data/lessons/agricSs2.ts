import { TopicLesson } from './types';

export const AGRIC_SS2: TopicLesson[] = [
  {
    topicId: '8-2-0',
    readMinutes: 11,
    definitions: [
      {
        term: 'Cultural Practices (Pre-Planting → Planting → Post-Planting)',
        definition:
          'All sequential field operations carried out to establish and maximize crop yield: Pre-planting (site selection, clearing, stumping, ploughing, harrowing, ridging); Planting (seed selection, spacing, seed rate, depth); Post-planting (thinning, supplying, mulching, weeding, fertilizing, staking, pruning, harvesting, processing, storage).',
      },
      {
        term: 'Thinning vs Supplying (Beating-up)',
        definition:
          'Thinning removes excess crowded seedlings per stand (leaving 1–2 sturdy plants to eliminate competition for light/water); Supplying replants fresh seeds or seedlings immediately into empty ungerminated gaps to maintain full plant population.',
      },
      {
        term: 'Vegetative Propagation (Cuttings, Budding, Grafting, Layering)',
        definition:
          'Asexual multiplication using stems, buds, or roots so offspring are genetically identical true-to-type clones and fruit faster than seed-grown trees (cassava stem cuttings, yam setts, citrus budding/grafting, pineapple suckers/slips/crowns).',
      },
    ],
    bigIdea:
      'Want to plant maize, yam, cassava, and cocoa like a top WAEC agronomist? Master the timeline AND the exact vocabulary! Never confuse THINNING (pulling extra crowded seedlings out) with SUPPLYING (filling empty holes where seeds failed to sprout)! Remember exact vegetative parts too: Cassava uses 20–25 cm mature stem cuttings; Yam uses setts/minisetts; Citrus uses T-budding onto rough-lemon rootstock; Pineapple uses suckers/slips/crowns; and Cocoa seedlings start in shaded polybag nurseries before transplanting!',
    sections: [
      {
        title: '1. Husbandry Blueprint of Major Nigerian Crops (WAEC Essay Core)',
        paragraphs: [
          'Compare propagation materials, spacing, post-planting care, and harvesting across Nigeria’s five most tested crops:',
        ],
        table: {
          headers: ['Crop & Botanical Name', 'Propagule / Spacing', 'Critical Cultural Operations & Harvest'],
          rows: [
            ['Maize (Zea mays)', 'Seeds treated with dressing; ~75 × 25 cm (or 90 × 30 cm, 2 seeds/hole)', 'Thin to 1–2 plants; NPK at 2–3 WAP + Urea top-dress at tasselling (6 WAP); harvest dry cobs ~90–120 days; store in cribs/silos (<12% moisture)'],
            ['Cassava (Manihot esculenta)', 'Mature stem cuttings (~20–25 cm, 4–6 nodes, slanted 45°); ~1 m × 1 m', 'Weeding crucial first 3 months; no staking; harvest roots at 9–18 months; process within 48 hrs into garri/fufu/chips'],
            ['Yam (Dioscorea spp.)', 'Yam setts / ware yams / minisetts (cut face dusted with wood ash); ~1 m × 1 m mounds/ridges', 'MULCHING / Capping mounds immediately (protects setts from scorching sun!); STAKING (bamboo/poles) boosts leaf sunlight; store in shaded ventilated Yam Barn'],
            ['Cowpea (Vigna unguiculata)', 'Seeds (~60 × 20–30 cm); zero heavy N fertilizer (Rhizobium fixes N!)', 'SSP (Phosphorus) at planting; weekly insecticide spray at flowering against pod borers/thrips; harvest dry pods promptly before shattering'],
            ['Cocoa (Theobroma cacao)', 'Fresh seeds in shaded polybag nursery (5–6 months) → transplant 3 m × 3 m under plantain shade', 'Shade trees early, pruning, chupon removal, black-pod copper spray; harvest yellow/orange pods with sharp knife/Go-to-Hell; ferment beans 5–7 days in banana leaves + sun-dry!'],
          ],
        },
      },
      {
        title: '2. Nursery Practices & Vegetative Propagation Techniques',
        paragraphs: [
          'Why do tree crops (cocoa, oil palm, citrus) and delicate vegetables (tomato, pepper) start in a nursery rather than direct field sowing?',
        ],
        bullets: [
          {
            label: 'Why Raise Seedlings in a Nursery?',
            detail: 'Tiny delicate seeds get shaded, watered evenly, protected from crickets/birds, rogued of weak seedlings, and hardened off gradually before surviving harsh open fields.',
          },
          {
            label: 'Budding & Grafting (Scion + Rootstock)',
            detail: 'Unites a hardy disease-resistant root system (Rootstock, e.g. Rough Lemon) with a high-yielding, sweet-fruited upper variety (Scion bud or twig, e.g. Sweet Orange)—yielding identical fruit in 2–3 years instead of 7–10 years from seed!',
          },
          {
            label: 'Staking vs Mulching vs Roguing',
            detail: 'Staking lifts climbing stems (yam, tomato) off wet rot-prone soil into sunlight; Mulching covers soil with dry grass/polythene to conserve moisture, cool soil, and suppress weeds; Roguing uproots diseased virus-infected plants immediately.',
          },
        ],
      },
      {
        title: '3. Watch Out for Cocoa Fermentation & Yam Capping!',
        paragraphs: [
          'Examiners love testing why two specific post-harvest and planting practices are compulsory:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Why Ferment Cocoa Beans & Why "Cap" Yam Mounds?',
          body: '• COCOA FERMENTATION (5–7 days under banana leaves): Kills the seed embryo so beans don’t germinate in storage, removes bitter mucilage pulp, and develops chocolate’s rich precursor flavour & brown colour!\n• CAPPING YAM MOUNDS (dry grass/soil cap on top of mound): Protects the buried seed yam sett from cooking under intense tropical sun before rains stabilize!',
        },
      },
    ],
    examTraps: [
      'Cutting or harvesting mature cocoa pods by pulling/twisting damages the flower-bearing "cushion" on the trunk and slashes next year’s pods—always slice cleanly with a sharp cutlass or Go-to-Hell!',
      'In Grafting, the UPPER fruiting shoot is the SCION and the LOWER rooted plant is the STOCK / ROOTSTOCK—never invert them.',
      'Supplying (replacing missing ungerminated stands) and Thinning (removing excess seedlings per stand) must both occur early (~2–3 weeks after planting) before root competition ruins yield.',
    ],
    recap: [
      'Crop husbandry flows systematically from land preparation and planting through thinning, supplying, weeding, fertilizing, staking, pest control, and harvesting.',
      'Maize and cowpea propagate by seed; cassava by stem cuttings; yam by setts/minisetts; citrus by budding/grafting.',
      'Nurseries protect fragile vegetable and tree seedlings prior to transplanting with soil balls.',
      'Cocoa requires temporary plantain shade, careful pod-cutting without bruising cushions, 5–7 day fermentation, and sun-drying.',
    ],
    quiz: [
      {
        id: '8-2-0-q1',
        question: 'What is the precise difference between "Thinning" and "Supplying" in crop cultivation?',
        options: [
          'Thinning adds chemical water; supplying harvests tubers',
          'Thinning removes excess crowded seedlings per stand, whereas supplying replants seeds/seedlings into ungerminated empty stands',
          'Both mean pulling out weeds',
          'Supplying happens after harvest',
        ],
        correctIndex: 1,
        explanation: 'Both operations optimize plant population density: thinning eliminates overcrowding; supplying fills empty gaps.',
      },
      {
        id: '8-2-0-q2',
        question: 'Why must freshly scooped cocoa beans undergo 5–7 days of heap/box fermentation before sun-drying?',
        options: [
          'To make the beans germinate rapidly',
          'To kill the embryo, break down mucilage pulp, remove bitterness, and develop authentic chocolate flavour precursors',
          'To turn beans bright green',
          'To increase moisture content permanently',
        ],
        correctIndex: 1,
        explanation: 'Biochemical fermentation develops chocolate aroma and stops germination during storage/shipping.',
      },
      {
        id: '8-2-0-q3',
        question: 'In Citrus budding and grafting, what are the distinct roles of the "Rootstock" and the "Scion"?',
        options: [
          'The Scion forms roots; the Rootstock bears fruit',
          'The Rootstock provides a hardy disease-resistant root system while the Scion determines the desired fruit variety above',
          'Both come from dead dry grass',
          'Neither needs cambium contact',
        ],
        correctIndex: 1,
        explanation: 'Joining rootstock and scion vascular cambia combines rugged roots with superior fruiting cultivars.',
      },
      {
        id: '8-2-0-q4',
        question: 'Why do farmers immediately "cap" (cover with dry grass/mulch) newly planted yam mounds?',
        options: [
          'To prevent rainwater from entering soil',
          'To shield buried yam setts from extreme midday heat and conserve moisture during dry spells',
          'To attract termites onto setts',
          'To stop vines from climbing',
        ],
        correctIndex: 1,
        explanation: 'Dry-season heat can rot exposed setts inside bare ridges unless shaded by a cool mulch cap.',
      },
      {
        id: '8-2-0-q5',
        question: 'Why should yam and climbing tomato vines be "staked" onto poles or trellises?',
        options: [
          'To bury leaves underground',
          'To expose maximum leaf area to sunlight for photosynthesis and keep foliage/fruits off damp rot-causing soil',
          'To reduce tuber size',
          'To save bamboo stakes',
        ],
        correctIndex: 1,
        explanation: 'Elevated canopies capture sunlight efficiently and stay drier, cutting fungal rot.',
      },
      {
        id: '8-2-0-q6',
        question: 'What is "Roguing" in crop disease management?',
        options: [
          'Spraying nitrogen onto healthy leaves',
          'Promptly uprooting and destroying visibly diseased or off-type plants to stop infection spreading across the field',
          'Watering nursery trays at noon',
          'Harvesting unripe maize',
        ],
        correctIndex: 1,
        explanation: 'Roguing removes viral or systemic disease reservoirs before insects spread pathogens to healthy neighbours.',
      },
      {
        id: '8-2-0-q7',
        question: 'Why must mature cassava roots be processed within ~24–48 hours after harvesting?',
        options: [
          'They turn into woody trunks',
          'High moisture triggers rapid post-harvest physiological deterioration (vascular streaking) and rot',
          'Cyanide evaporates immediately in soil',
          'Starch increases after rotting',
        ],
        correctIndex: 1,
        explanation: 'Harvested cassava spoils very quickly ("root streaking") unless promptly peeled and processed into garri, flour, or chips.',
      },
      {
        id: '8-2-0-q8',
        question: 'Which cultural benefit comes from planting plantain alongside young transplanted cocoa seedlings?',
        options: [
          'Plantain steals all cocoa pods',
          'Plantain provides essential temporary overhead shade while generating early farm income before cocoa matures',
          'Plantain fixes atmospheric nitrogen',
          'Plantain prevents soil moisture',
        ],
        correctIndex: 1,
        explanation: 'Young cocoa cannot tolerate harsh full sun initially; plantain nurses seedlings shadedly while paying bills.',
      },
    ],
  },
  {
    topicId: '8-2-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Weed',
        definition:
          'Any wild or volunteer plant growing out of place where it is NOT wanted—competing aggressively with crops for sunlight, water, mineral nutrients, and space, while harbouring pests and diseases (e.g., Spear grass, Siam weed, Stubborn grass, Witchweed/Striga).',
      },
      {
        term: 'Biological vs Chemical Weed Control (Herbicides)',
        definition:
          'Biological uses living natural enemies (e.g., Cactoblastis moth on prickly pear, grazing sheep under oil palm, or smothering cover crops); Chemical applies Herbicides classified as Selective vs Non-selective and Pre-emergence vs Post-emergence.',
      },
      {
        term: 'Striga (Witchweed) — Parasitic Weed',
        definition:
          'A destructive root-parasitic weed ("Striga hermonthica") attacking savanna maize and sorghum by tapping directly into crop roots via haustoria, stunting hosts severely ("witchweed").',
      },
    ],
    bigIdea:
      'Surprise: Even a maize stalk growing inside a tomato field IS A WEED there! Weeds win the survival race against pampered crops because they produce thousands of hardy seeds per plant, survive drought with deep rhizomes/stolons (like Spear Grass, Imperata cylindrica!), and germinate instantaneously after rain. Remember the 4 control pillars: Cultural (crop rotation, mulching, cover crops), Mechanical (hoe, cutlass, plough), Biological (insects/cover smothering), and Chemical (Selective vs Non-selective herbicides)!',
    sections: [
      {
        title: '1. Common West African Weeds, Dispersal & Adaptations',
        paragraphs: [
          'Learn exact botanical/common weed names and why each one survives so stubbornly:',
        ],
        table: {
          headers: ['Common & Botanical Name', 'Life Cycle / Special Structure', 'Dispersal Mode & Farm Threat'],
          rows: [
            ['Spear grass (Imperata cylindrica)', 'Perennial rhizomatous grass', 'Wind-blown silky seeds + sharp underground rhizomes that pierce yams & survive hoeing!'],
            ['Siam weed (Chromolaena odorata)', 'Perennial branching shrub', 'Wind-blown pappus seeds; rapid thicket cover (also used as fallow green manure!)'],
            ['Goat weed (Ageratum conyzoides)', 'Annual broadleaf', 'Wind/animal-carried tiny seeds; rapid flowering even at tiny size'],
            ['Waterleaf / Pigweed (Talinum / Boerhavia)', 'Succulent annual/perennial', 'Self-exploding capsules or sticky fruits; fleshy stems regrow after wet hoeing'],
            ['Witchweed (Striga hermonthica)', 'Root hemi-parasite on cereals', 'Tiny dust-like seeds lie dormant 10+ yrs until maize/sorghum root exudate triggers attack!'],
          ],
        },
      },
      {
        title: '2. Herbicides & Integrated Weed Management (IWM)',
        paragraphs: [
          'Chemical weed control saves vast labour yet demands exact classification knowledge:',
        ],
        bullets: [
          {
            label: 'Selective vs Non-Selective Herbicides',
            detail: 'Selective kills ONLY target weed classes without harming the crop (e.g., 2,4-D kills broadleaves inside maize/rice grass fields!). Non-selective kills EVERY green plant it touches (e.g., Glyphosate, Paraquat — used strictly pre-planting or shielded!).',
          },
          {
            label: 'Pre-Emergence vs Post-Emergence & Contact vs Systemic',
            detail: 'Pre-emergence (Atrazine, Pendimethalin) is sprayed onto bare soil BEFORE weeds/crops sprout; Post-emergence kills weeds ALREADY growing. Contact (Paraquat) burns only sprayed leaves (rhizomes regrow!); Systemic (Glyphosate) travels inside phloem down to kill deep Spear grass rhizomes!',
          },
          {
            label: 'Unexpected Beneficial Roles of Some Weeds',
            detail: 'Hold topsoil against erosion on bare fallow, recycle deep nutrients as green manure/compost (Siam weed!), feed livestock, or supply folk medicine.',
          },
        ],
      },
      {
        title: '3. Systemic vs Contact Herbicides Against Spear Grass!',
        paragraphs: [
          'WAEC practical and theory papers test this herbicide choice relentlessly:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Why Contact Paraquat Fails Against Spear Grass (Imperata cylindrica)!',
          body: '• Paraquat (Contact herbicide) scorches green Spear grass blades brown in 2 days—leaving underground white RHIZOMES untouched to sprout back vigorously a week later!\n• Glyphosate (Systemic translocated herbicide) moves via phloem sap down into the underground rhizomes, killing the entire perennial weed permanently!',
        },
      },
    ],
    examTraps: [
      'Even a useful crop plant becomes a "weed" (volunteer weed) if it sprouts unwanted inside a completely different crop field and competes with the main crop.',
      '2,4-D is a SELECTIVE broadleaf herbicide safe for grass cereals like maize/rice, whereas Glyphosate and Paraquat are NON-SELECTIVE.',
      'Hoeing Spear grass in rainy season often MULTIPLIES it because chopping underground rhizomes wakes dormant buds along every cut piece!',
    ],
    recap: [
      'Weeds are unwanted plants competing for water, light, nutrients, and space while lowering harvest quality.',
      'Aggressive adaptations include huge seed banks, rapid germination, wind/explosion dispersal, and tough rhizomes/stolons (Spear grass, Nut sedge).',
      'Control combines Preventive (clean seed), Cultural (rotation, mulching, cover crops), Mechanical (hoe, harrowing), Biological, and Chemical (herbicides) methods.',
      'Systemic herbicides kill deep perennial roots/rhizomes; contact herbicides burn only exposed green shoots.',
    ],
    quiz: [
      {
        id: '8-2-1-q1',
        question: 'Why does a systemic herbicide like Glyphosate eradicate Spear grass (Imperata cylindrica) more effectively than a contact herbicide like Paraquat?',
        options: [
          'Glyphosate only evaporates on hot leaves',
          'Systemic glyphosate is absorbed and translocated down through phloem to kill underground rhizomes, whereas contact paraquat only scorches above-ground leaves',
          'Paraquat feeds rhizomes with nitrogen',
          'Spear grass has no roots',
        ],
        correctIndex: 1,
        explanation: 'Killing perennial weeds with subterranean rhizomes requires systemic translocation beneath the soil surface.',
      },
      {
        id: '8-2-1-q2',
        question: 'Which West African weed acts as a true root hemi-parasite that drains water and nutrients directly from maize and sorghum roots?',
        options: [
          'Siam weed (Chromolaena odorata)',
          'Witchweed (Striga hermonthica)',
          'Waterleaf (Talinum triangulare)',
          'Goat weed (Ageratum conyzoides)',
        ],
        correctIndex: 1,
        explanation: 'Striga attaches haustoria onto host cereal roots, causing severe stunting and yield collapse.',
      },
      {
        id: '8-2-1-q3',
        question: 'What does a "Pre-emergence herbicide" mean in farm practice?',
        options: [
          'Sprayed after harvest onto stored grain',
          'Applied to soil right after planting BEFORE weeds and crop seedlings emerge above ground',
          'Sprayed only onto mature trees',
          'Injected inside animal bloodstreams',
        ],
        correctIndex: 1,
        explanation: 'Pre-emergence chemicals form a thin surface barrier killing germinating weed seedlings before emergence.',
      },
      {
        id: '8-2-1-q4',
        question: 'Why is 2,4-D safe to spray carefully over a maize field infested with broadleaf weeds?',
        options: [
          'It is a non-selective sterilant',
          'It is a SELECTIVE herbicide lethal mainly to broadleaf dicot weeds while sparing narrow-leaved grass cereals like maize',
          'Maize roots drink no water',
          'It acts purely as urea fertilizer',
        ],
        correctIndex: 1,
        explanation: 'Selective hormone herbicides target broadleaf weeds without killing monocot cereals.',
      },
      {
        id: '8-2-1-q5',
        question: 'Which cultural practice suppresses weed seedlings naturally by blocking sunlight at ground level?',
        options: [
          'Deep bush burning',
          'Mulching and dense fast-growing legume cover crops (e.g., Mucuna, Centrosema)',
          'Wide erratic plant spacing',
          'Broadcasting weed seeds',
        ],
        correctIndex: 1,
        explanation: 'Thick mulch mats and trailing cover crops shade out emerging weed seedlings while cooling and enriching soil.',
      },
      {
        id: '8-2-1-q6',
        question: 'Why does shallow hoeing of Spear grass during wet weather sometimes increase weed density?',
        options: [
          'Hoe blades deposit weed seeds',
          'Cutting underground rhizomes into pieces breaks apical dormancy, triggering multiple new shoots from broken nodes',
          'Rain dissolves steel hoes',
          'Earthworms carry rhizomes upward',
        ],
        correctIndex: 1,
        explanation: 'Fragmented rhizomes sprout independently unless dug out completely or killed systemically.',
      },
      {
        id: '8-2-1-q7',
        question: 'How are Siam weed (Chromolaena odorata) and Goat weed seeds primarily dispersed across open fallow land?',
        options: [
          'Ocean waves',
          'Wind currents carrying lightweight plumed/pappus seeds',
          'Explosive underground tubers',
          'Tractor PTO shafts',
        ],
        correctIndex: 1,
        explanation: 'Tiny airy plumes act like parachutes drifting widely on dry-season breezes.',
      },
      {
        id: '8-2-1-q8',
        question: 'Which ecological benefit can controlled fallow weeds provide when ploughed under BEFORE setting seed?',
        options: [
          'Instant soil salinization',
          'Green manure organic matter and temporary soil erosion cover',
          'Permanent bedrock weathering in one week',
          'Replacing photosynthesis',
        ],
        correctIndex: 1,
        explanation: 'Before seeding, tender weeds incorporated into soil add fresh humus and protect topsoil.',
      },
    ],
  },
  {
    topicId: '8-2-2',
    readMinutes: 11,
    definitions: [
      {
        term: 'Crop Pest (Biting/Chewing vs Piercing/Sucking vs Boring Insects)',
        definition:
          'Any organism—insect, rodent, bird, nematode, or mollusc—damaging crops in field or store. Insects split strictly by MOUTHPARTS: (1) Biting & Chewing (grasshoppers, caterpillars, beetles — cut leaves/stems); (2) Piercing & Sucking (aphids, whiteflies, cotton stainers, capsids — suck sap AND inject viruses!); (3) Boring (maize stem borers, yam beetles, weevils — tunnel inside stems/grains).',
      },
      {
        term: 'Crop Disease Pathogens (Fungi, Bacteria, Viruses, Nematodes)',
        definition:
          'Microscopic agents causing crop pathology: Fungi (Cocoa Black Pod, Maize Smut, Maize Rust, Cassava Leaf Spot), Bacteria (Cassava Bacterial Blight — CBB), Viruses (Cassava Mosaic Virus spread by whiteflies, Maize Streak by leafhoppers, Cocoa Swollen Shoot by mealybugs), and Nematodes (Root-knot galls).',
      },
      {
        term: 'Integrated Pest Management (IPM)',
        definition:
          'Harmonizing resistant crop varieties, timely planting/crop rotation, biological predators (e.g., ladybird beetles eating aphids), mechanical traps, and last-resort targeted pesticides so pests stay below economic injury levels safely.',
      },
    ],
    bigIdea:
      'Want to defeat ANY crop insect without wasting expensive pesticide? Look at its MOUTH! A caterpillar CHEWING leaves dies when you spray a STOMACH poison onto leaves—because it swallows leaf tissue! An aphid or capsid SUCKING sap deep inside phloem ignores simple surface stomach sprays—it needs a SYSTEMIC insecticide inside plant sap OR a direct CONTACT spray! Even better, sucking pests do double damage: they drain sap AND inject devastating plant viruses (Whitefly → Cassava Mosaic; Mealybug → Cocoa Swollen Shoot)!',
    sections: [
      {
        title: '1. Major Crop Pests by Mouthparts & Exact Control',
        paragraphs: [
          'Connect every major West African crop pest directly to its mouthpart group, damage pattern, and targeted remedy:',
        ],
        table: {
          headers: ['Mouthpart / Pest Group', 'Classic West African Examples', 'Damage Caused & Best Control'],
          rows: [
            ['Biting & Chewing Insects', 'Variegated grasshopper (Zonocerus), Armyworm, Yam beetle, Leaf-eating caterpillars', 'Ragged notched leaves, cut seedlings, bored yam tubers; controlled by stomach/contact insecticides, deep ploughing, handpicking'],
            ['Piercing & Sucking Insects', 'Aphids, Whiteflies (Bemisia tabaci), Cotton stainer (Dysdercus), Cocoa mirids/capsids, Mealybugs', 'Leaf curl, boll staining, stem dieback, AND virus transmission!; controlled by systemic insecticides & natural predators (ladybirds)'],
            ['Boring & Storage Pests', 'Maize stem borer (Busseola fusca), Maize weevil (Sitophilus zeamais), Cowpea bruchid (Callosobruchus maculatus)', '"Dead heart" hollow stems; holed powdery stored grains; controlled by burning crop residues, dry storage (<12% MC), airtight hermetic bags (PICS), fumigation (Phostoxin)'],
            ['Vertebrate & Other Pests', 'Weaver birds (Quelea), Bushfowl, Grasscutter/Rodents, Root-knot Nematodes', 'Uprooted seedlings, raided rice heads, swollen root knots; controlled by scarecrows, wire collars, traps, crop rotation with marigold/resistant cultivars'],
          ],
        },
      },
      {
        title: '2. Classic Nigerian Crop Diseases (Pathogen → Vector → Symptom → Cure)',
        paragraphs: [
          'Memorize these six WAEC/JAMB textbook diseases word for word:',
        ],
        bullets: [
          {
            label: 'Cocoa Black Pod Disease — Fungus (Phytophthora palmivora)',
            detail: 'Dark water-soaked rotting patches spreading rapidly across cocoa pods in wet humid weather. Control: shade thinning/pruning, removing infected pods promptly, and spraying copper fungicides (Bordeaux mixture / Ridomil).',
          },
          {
            label: 'Cocoa Swollen Shoot Virus (CSSV) — Virus (Vector: Mealybugs)',
            detail: 'Swellings on shoots/roots, red vein banding, steep pod collapse. Control: ZERO chemical cure for plant viruses—roguing/uprooting infected trees + controlling mealybug vectors!',
          },
          {
            label: 'Cassava Mosaic Disease (CMD) — Virus (Vector: Whitefly, Bemisia tabaci)',
            detail: 'Yellow-green mottled twisted crinkled leaves stunting root yield. Control: plant CMD-resistant stem cuttings (from clean mother plants!) + rogue infected stands.',
          },
          {
            label: 'Cassava Bacterial Blight (CBB) — Bacterium (Xanthomonas)',
            detail: 'Angular water-soaked leaf spots, gum exudation on stems, wilting/dieback. Control: resistant varieties, clean tools, crop rotation.',
          },
          {
            label: 'Maize Rust & Maize Smut — Fungi (Puccinia / Ustilago)',
            detail: 'Rust forms reddish-brown pustules on leaves; Smut forms swollen white-turning-black powdery galls on tassels/ears. Control: seed dressing, early planting, resistant hybrids, removing galls before bursting.',
          },
        ],
      },
      {
        title: '3. Watch Out for Viral Disease Control — Antibiotics/Fungicides Don’t Cure Viruses!',
        paragraphs: [
          'Notice how pathogen type dictates farm treatment:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Insect Vectors Spread Plant Viruses — Fungicides Cannot Cure CMD or CSSV!',
          body: '• Spraying copper fungicide on Cassava Mosaic (CMD) or Maize Streak is useless—those are VIRAL diseases!\n• Plant viral diseases are prevented ONLY by: (1) planting certified virus-free / resistant varieties, (2) roguing and burning infected plants immediately, and (3) controlling piercing-sucking insect vectors (Whiteflies, Mealybugs, Aphids, Leafhoppers)!',
        },
      },
    ],
    examTraps: [
      'Cotton stainer (Dysdercus superstitiosus) stains lint yellow-orange AND introduces internal boll-rot fungi using PIERCING-AND-SUCKING mouthparts—NOT chewing mouthparts.',
      'Cowpea weevil (Callosobruchus maculatus) and Maize weevil (Sitophilus zeamais) attack DRIED STORED GRAINS—controlled safely by drying below 12% moisture and using airtight PICS triple-layer hermetic bags or regulated fumigation.',
      'Cocoa Black Pod is FUNGAL (cured/prevented with copper fungicides), whereas Cocoa Swollen Shoot is VIRAL (requires tree roguing + mealybug control).',
    ],
    recap: [
      'Crop insect pests divide by mouthparts into biting/chewing, piercing/sucking (key virus vectors!), and boring pests.',
      'Crop diseases arise from fungi (Black Pod, Smut, Rust), bacteria (Cassava Bacterial Blight), viruses (Cassava Mosaic, Maize Streak, Swollen Shoot), and nematodes.',
      'Viruses cannot be sprayed away directly—plant resistant cultivars, use clean planting material, rogue sick plants, and suppress insect vectors.',
      'Integrated Pest Management (IPM) combines cultural, resistant, biological, mechanical, and prudent chemical measures safely.',
    ],
    quiz: [
      {
        id: '8-2-2-q1',
        question: 'Which insect acts as the specific vector transmitting Cassava Mosaic Virus (CMD) from infected to healthy cassava plants?',
        options: [
          'Variegated grasshopper',
          'Whitefly (Bemisia tabaci)',
          'Yam beetle',
          'Maize weevil',
        ],
        correctIndex: 1,
        explanation: 'Tiny sap-sucking whiteflies acquire and spread Cassava Mosaic Virus rapidly across fields.',
      },
      {
        id: '8-2-2-q2',
        question: 'What pathogen causes Cocoa Black Pod Disease, and what chemical class controls it effectively?',
        options: [
          'Virus → Roguing only',
          'Fungus (Phytophthora palmivora) → Copper-based fungicides alongside pruning shade and removing diseased pods',
          'Bacterium → Insecticide bait',
          'Nematode → Urea broadcasting',
        ],
        correctIndex: 1,
        explanation: 'Black Pod is an oomycete/fungal blight thriving in damp shaded canopies, managed with aeration pruning and copper fungicides.',
      },
      {
        id: '8-2-2-q3',
        question: 'Why do piercing-and-sucking pests (aphids, cotton stainers, capsids) resist simple stomach poisons sprayed only onto leaf surfaces?',
        options: [
          'They live underground only',
          'Their needle-like stylets pierce past the leaf surface to drink deep sap, requiring systemic or contact insecticides',
          'They eat dry grass roots',
          'They wear thick metal wings',
        ],
        correctIndex: 1,
        explanation: 'Because sucking pests do not chew treated surface epidermis, systemic chemicals carried in sap or direct contact sprays are required.',
      },
      {
        id: '8-2-2-q4',
        question: 'Which vector spreads Cocoa Swollen Shoot Virus (CSSV)?',
        options: ['Mealybugs', 'Quelea birds', 'Rice blast beetles', 'Earthworms'],
        correctIndex: 0,
        explanation: 'Mealybugs transmit Cocoa Swollen Shoot Virus while feeding on cocoa sap.',
      },
      {
        id: '8-2-2-q5',
        question: 'Why is burning or burying dry maize stalks immediately after harvest strongly recommended against the Maize Stem Borer (Busseola fusca)?',
        options: [
          'To create extra ash for cocoa',
          'Because dormant stem-borer larvae/pupae overwinter inside old stalks and would infest next season’s crop',
          'To attract aphids',
          'To dry out soil clay',
        ],
        correctIndex: 1,
        explanation: 'Destroying stubble eliminates diapausing larvae inside old stems cleanly without pesticides.',
      },
      {
        id: '8-2-2-q6',
        question: 'Which simple non-chemical method protects stored cowpea beans from Callosobruchus maculatus weevils by cutting off oxygen?',
        options: [
          'Storing damp fresh pods in open baskets',
          'Thorough sun-drying followed by sealing inside airtight hermetic triple-layer bags (e.g., PICS bags)',
          'Sprinkling water weekly',
          'Mixing with wet grass',
        ],
        correctIndex: 1,
        explanation: 'Hermetic triple bags suffocate existing weevils via CO₂ buildup without toxic pesticide residues on food.',
      },
      {
        id: '8-2-2-q7',
        question: 'What defines Integrated Pest Management (IPM)?',
        options: [
          'Spraying the strongest toxic pesticide every Monday year-round',
          'Combining resistant cultivars, rotation, biological predators, sanitation, and targeted minimal chemicals sustainably',
          'Allowing weeds and pests to destroy crops freely',
          'Using only burning',
        ],
        correctIndex: 1,
        explanation: 'IPM minimizes chemical pollution, pest resistance, and cost by layering cultural, biological, and selective controls.',
      },
      {
        id: '8-2-2-q8',
        question: 'Which microscopic worm causes bumpy swollen galls on tomato and yam roots, blocking water uptake and stunting plants?',
        options: ['Earthworm', 'Root-knot Nematode (Meloidogyne spp.)', 'Aphid', 'Locust'],
        correctIndex: 1,
        explanation: 'Plant-parasitic nematodes pierce roots and trigger characteristic root-knot galls.',
      },
    ],
  },
  {
    topicId: '8-2-3',
    readMinutes: 10,
    diagramId: 'ruminant-digestion-lab',
    definitions: [
      {
        term: 'Farm Animals (Ruminants vs Non-Ruminants)',
        definition:
          'Domesticated animals kept for meat, milk, eggs, hides/wool, and draft power—split physiologically into Ruminants (cattle, sheep, goats with 4-chamber stomachs chewing the cud) and Non-Ruminants / Monogastrics (pigs, poultry, rabbits with simple single stomachs).',
      },
      {
        term: 'Extensive vs Semi-Intensive vs Intensive Management Systems',
        definition:
          'Extensive (free-range nomadic herding/scavenging — low capital, high disease/theft risk, slow growth); Semi-intensive (night housing + supplemented daytime grazing); Intensive (zero-grazing deep-litter/battery-cage/piggery pens — high capital, controlled biosecurity, peak feed conversion).',
      },
      {
        term: 'Key Animal Husbandry Practices',
        definition:
          'Dehorning/Disbudding (prevents goring injuries), Castration (improves meat quality & prevents scrub mating), Flushing (boosting nutrition before mating for twins), Steaming-up (late-pregnancy feeding), Creep feeding, Debeaking, Candling, and Artificial Insemination (AI).',
      },
    ],
    bigIdea:
      'Why can a goat thrive eating tough dry savanna grass while a pig or chicken starves on grass alone? Click through the Digestive Explorer above! A cow or goat runs a built-in microbial fermentation brewery inside its huge RUMEN (80% of its 4-part stomach), turning tough plant cellulose into usable energy—then coughs "cud" back up to re-chew! Meanwhile, poultry have NO teeth at all—so they swallow feed into a moistening CROP and grind maize grains inside a muscular sand-lined GIZZARD!',
    sections: [
      {
        title: '1. Comparing Management Systems & Ruminant 4 Stomach Chambers',
        paragraphs: [
          'Master the 4 ruminant stomach compartments in exact digestive order (R → R → O → A) plus management contrasts:',
        ],
        table: {
          headers: ['Compartment / System', 'Key Structure / Feature', 'Function / Trade-Off'],
          rows: [
            ['1. Rumen (Paunch)', 'Largest (~80%), carpeted with papillae; pH ~6.5 microbial vat', 'Symbiotic bacteria/protozoa ferment cellulose into VFAs & synthesize B/K vitamins'],
            ['2. Reticulum (Honeycomb)', 'Honeycomb walls right next to heart', 'Traps swallowed wires ("hardware disease") and forms soft cud boluses for regurgitation'],
            ['3. Omasum (Manyplies)', 'Book-like muscular leaves', 'Squeezes & absorbs ~65% water, electrolytes, and VFAs'],
            ['4. Abomasum (True Stomach)', 'Glandular acidic walls (HCl + pepsin/rennin)', 'True enzymatic protein digestion—ONLY compartment active in newborn calves drinking milk!'],
            ['Extensive vs Intensive System', 'Free-range grazing vs Zero-grazing housing', 'Extensive saves feed cash yet risks predators, rustling & parasites; Intensive boosts egg/meat yields via strict ration & hygiene'],
          ],
        },
      },
      {
        title: '2. Essential Livestock Management Terms (Exam Definitions!)',
        paragraphs: [
          'WAEC Section B routinely asks students to define 4–5 of these exact husbandry terms:',
        ],
        bullets: [
          {
            label: 'Flushing vs Steaming-Up',
            detail: 'Flushing = extra high-quality concentrates fed to ewes/sows 2–3 weeks BEFORE mating to increase ovulation/twinning! Steaming-up = extra concentrates in the LAST third of pregnancy to grow the foetus rapidly and boost colostrum/milk!',
          },
          {
            label: 'Colostrum (First Milk) & Creep Feeding',
            detail: 'Colostrum (first 3 days after birth) is thick yellow-gold milk packed with maternal antibodies (passive immunity), laxatives, and vitamin A—newborns MUST drink it! Creep feeding gives baby piglets/lambs extra pellets behind a barrier big mothers cannot enter.',
          },
          {
            label: 'Castration, Disbudding, Debeaking & Candling',
            detail: 'Castration (Burdizzo / Elastrator ring / knife) removes testes for docile fast fattening without boar-taint; Disbudding stops horn buds in young calves/kids; Debeaking trims upper chicken beak slightly to stop cannibalism/egg-eating; Candling shines light under eggs at days 7 & 18 to spot infertile/dead embryos.',
          },
        ],
      },
      {
        title: '3. Remember "Rumen → Reticulum → Omasum → Abomasum" + Colostrum!',
        paragraphs: [
          'Lock down these two zero-error Agric & Livestock facts:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'R–R–O–A Order & "Abomasum = True Stomach"!',
          body: '• Rumen (1st, biggest fermentation vat) → Reticulum (2nd, honeycomb hardware trap) → Omasum (3rd, water squeezer) → Abomasum (4th, TRUE stomach with acid & enzymes!).\n• In a newborn lamb or calf sucking milk, milk bypasses the undeveloped rumen via the Oesophageal Groove straight into the ABOMASUM!',
        },
      },
    ],
    examTraps: [
      'A Burdizzo castrator crushes spermatic cords bloodlessly without breaking outer scrotal skin (closed castration)—preventing tetanus/blowfly wound infection!',
      'Flushing happens BEFORE mating (to increase multiple ovulations); Steaming-up happens late IN pregnancy (to build foetal birth weight and udder milk yield)—never swap them!',
      'Antibody-rich Colostrum can ONLY be absorbed intact across a newborn calf/piglet’s gut during the first ~24–36 hours after birth—delaying first suckling causes fatal calf scours/infections.',
    ],
    recap: [
      'Farm animals divide into 4-stomach cellulose-fermenting Ruminants (cattle, sheep, goats) and simple-stomach Non-Ruminants (pigs, poultry, rabbits).',
      'Ruminant chambers run Rumen → Reticulum → Omasum → Abomasum (true enzymatic stomach).',
      'Intensive farming maximizes feed conversion, biosecurity, and yield compared to risky extensive free-range systems.',
      'Core practices—colostrum feeding, flushing, steaming-up, creep feeding, bloodless castration, disbudding, and egg candling—elevate herd survival and profit.',
    ],
    quiz: [
      {
        id: '8-2-3-q1',
        question: 'Which compartment of a cow’s four-chamber stomach is known as the "True Stomach" because it secretes hydrochloric acid and digestive enzymes like pepsin?',
        options: ['Rumen', 'Reticulum', 'Omasum', 'Abomasum'],
        correctIndex: 3,
        explanation: 'The Abomasum corresponds functionally to the single glandular stomach of pigs and humans.',
      },
      {
        id: '8-2-3-q2',
        question: 'What is the specific difference between "Flushing" and "Steaming-up" in livestock feeding?',
        options: [
          'Flushing cleans pens with water; steaming-up cooks maize',
          'Flushing boosts feed 2–3 weeks BEFORE mating to raise ovulation/twinning, while steaming-up boosts feed in LATE pregnancy for foetal growth and milk yield',
          'Flushing applies strictly to poultry chicks',
          'Steaming-up happens right after weaning',
        ],
        correctIndex: 1,
        explanation: 'Pre-mating flushing raises litter size; late-gestation steaming-up supports heavy foetal growth and lactation.',
      },
      {
        id: '8-2-3-q3',
        question: 'Why is it critical that a newborn calf, kid, or piglet sucks "Colostrum" within the first few hours of life?',
        options: [
          'Colostrum makes bones grow instantaneously',
          'It delivers vital maternal antibodies (passive immunity), high vitamin A, and gentle laxatives protecting the newborn before its own immune system matures',
          'It cures horn growth',
          'It replaces water forever',
        ],
        correctIndex: 1,
        explanation: 'Newborns acquire passive immunity by absorbing colostral immunoglobulins intact across the gut during the first 24 hours.',
      },
      {
        id: '8-2-3-q4',
        question: 'Which avian digestive organ serves as a bird’s "mechanical teeth," grinding hard whole maize grains with grit stones?',
        options: ['Crop', 'Proventriculus', 'Gizzard (Ventriculus)', 'Cloaca'],
        correctIndex: 2,
        explanation: 'Birds lack teeth; the tough muscular gizzard crushes swallowed grains before intestinal absorption.',
      },
      {
        id: '8-2-3-q5',
        question: 'Why is the "Burdizzo" preferred by many livestock officers for castrating young bulls, rams, and bucks?',
        options: [
          'It paints identification ear numbers',
          'It performs bloodless closed castration by crushing spermatic cords internally without leaving an open wound vulnerable to flies or tetanus',
          'It removes horns simultaneously',
          'It works on day-old chicks',
        ],
        correctIndex: 1,
        explanation: 'Closed castration avoids haemorrhage and open-wound bacterial/screw-worm infections.',
      },
      {
        id: '8-2-3-q6',
        question: 'What is "Candling" in poultry hatchery management?',
        options: [
          'Heating brooder pens with wax candles',
          'Holding incubating eggs over a bright focused light source in a dark room to inspect fertility and embryonic development',
          'Weighing dressed broilers',
          'Trimming sharp beaks',
        ],
        correctIndex: 1,
        explanation: 'Candling detects clear infertile eggs ("clears") and dead embryos early so they don’t rot and explode inside the incubator.',
      },
      {
        id: '8-2-3-q7',
        question: 'Which major drawback limits Intensive deep-litter or battery-cage farming compared to Extensive free-range systems for resource-poor rural keepers?',
        options: [
          'Lower egg production',
          'High initial capital requirement for housing, compounded feeds, drugs, and skilled labour',
          'Inability to vaccinate birds',
          'Higher predator losses to hawks',
        ],
        correctIndex: 1,
        explanation: 'Intensive systems yield far higher output and lower predation, but demand steep capital and purchased rations.',
      },
      {
        id: '8-2-3-q8',
        question: 'In correct anatomical sequence from oesophagus to small intestine, how does food pass through a ruminant’s four stomach chambers?',
        options: [
          'Abomasum → Omasum → Reticulum → Rumen',
          'Rumen → Reticulum → Omasum → Abomasum',
          'Omasum → Rumen → Abomasum → Reticulum',
          'Reticulum → Abomasum → Rumen → Omasum',
        ],
        correctIndex: 1,
        explanation: 'Digesta enters the Rumen/Reticulum fermentation pair, squeezes water in Omasum, and digests enzymatically in Abomasum.',
      },
    ],
  },
  {
    topicId: '8-2-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Agricultural Ecology (Agro-Ecology)',
        definition:
          'The study of dynamic interactions between living farm organisms (crops, livestock, weeds, pests, microbes — Biotic factors) and non-living environmental conditions (rainfall, temperature, sunlight, soil pH, wind, topography — Abiotic factors) inside the farm ecosystem.',
      },
      {
        term: 'Nigerian Agro-Ecological Zones (North → South Gradient)',
        definition:
          'Broad vegetation belts driven by declining rainfall northward: Mangrove/Freshwater Swamp → Tropical Rainforest (cocoa, oil palm, rubber) → Derived Savanna → Guinea Savanna (yam, maize, soybean "food basket") → Sudan Savanna (groundnut, sorghum, cotton, cattle) → Sahel Savanna (millet, camels, sheep).',
      },
      {
        term: 'Biotic Interactions on the Farm (Symbiosis, Parasitism, Competition, Predation)',
        definition:
          'Mutualism (Rhizobium + cowpea; rumen microbes + cattle; bees + citrus pollination), Parasitism (ticks/liver flukes on cattle; Striga on maize), Competition (weeds vs crops), and Predation (hawks vs chicks; ladybirds vs aphids).',
      },
    ],
    bigIdea:
      'Why do cocoa and oil palm flourish in Ondo and Imo while groundnuts, onions, millet, and huge Zebu cattle herds dominate Kano and Sokoto? That’s Agricultural Ecology! Rainfall drops and dry season lengthens as you travel from Nigeria’s rainy southern coast up to the sunny northern Sahel—creating distinct ecological belts. Even better, southern humid tsetse flies prevent tall Zebu cattle from thriving easily without tolerant breeds like N’Dama, whereas northern dry grassland keeps tsetse flies away!',
    sections: [
      {
        title: '1. Nigeria’s Six Agro-Ecological Belts & Dominant Enterprises',
        paragraphs: [
          'Trace climate, rainfall, and best-adapted crops/livestock from coastal South to arid North:',
        ],
        table: {
          headers: ['Zone (South → North)', 'Annual Rainfall / Climate', 'Signature Crops & Livestock'],
          rows: [
            ['Mangrove & Freshwater Swamp', '> 2,500 mm; saline/waterlogged', 'Swamp rice, raffia palm, plantain, capture fisheries & aquaculture'],
            ['Tropical Rainforest', '1,500–2,500 mm; long wet season, dense canopy', 'Cocoa, Oil palm, Para rubber, Cassava, Yam, Plantain; trypanotolerant N’Dama/Muturu cattle, pigs, goats'],
            ['Derived & Southern Guinea Savanna', '1,100–1,500 mm; tall grass + gallery trees ("Middle Belt")', 'Nigeria’s Yam, Maize, Soybean, Sesame, Rice & Cassava food basket'],
            ['Northern Guinea & Sudan Savanna', '600–1,000 mm; distinct long dry season, baobab/acacia', 'Groundnut, Cotton, Sorghum, Cowpea, Onion/Tomato irrigation; Zebu cattle, sheep, goats (tsetse-free!)'],
            ['Sahel Savanna (Far North)', '< 500 mm; 8–9 dry months, thorny scrub', 'Drought-hardy Millet, Date palm; Camels, sheep, goats, pastoral cattle'],
          ],
        },
      },
      {
        title: '2. Abiotic & Biotic Influences Inside Every Farm Ecosystem',
        paragraphs: [
          'Predict how sudden shifts in rainfall, temperature, wind, or farm organisms alter yield:',
        ],
        bullets: [
          {
            label: 'Climatic (Abiotic) Factors',
            detail: 'Rainfall amount/distribution (governs planting date & leaching!), Temperature (photosynthesis rate & livestock heat stress), Photoperiod/Daylength (triggers flowering in short-day crops), Wind (pollination vs lodging & soil blowing), and Relative Humidity (spreads fungal spores like Cocoa Black Pod!).',
          },
          {
            label: 'Tsetse Fly & Trypanosomiasis Barrier',
            detail: 'Humid shaded southern Rainforests harbour Glossina (Tsetse fly) transmitting fatal Nagana (trypanosomiasis) to non-tolerant Zebu cattle—explaining why Nigeria’s giant cattle herds concentrate in drier Savanna belts while smaller trypanotolerant Muturu/N’Dama survive south!',
          },
          {
            label: 'Energy Flow & Ecological Efficiency',
            detail: 'Sun → Crop Producers → Herbivore Livestock → Human/Carnivore (~10% energy transferred per trophic step, ~90% lost as respiration/heat/wastes).',
          },
        ],
      },
      {
        title: '3. Watch Out for High Humidity = Fungal Outbreaks!',
        paragraphs: [
          'Link ecological variables directly to pest and disease risks:',
        ],
        callout: {
          kind: 'example',
          title: 'How Climate Dictates Farm Disease Risk',
          body: '• High Relative Humidity + Warm Temperature (Rainforest wet peak) → Fungal diseases explode (Cocoa Black Pod, Poultry Coccidiosis litter dampness)!\n• Dry Dusty Harmattan Wind (Sudan/Sahel Savanna) → Respiratory stress in chicks, bushfires, and wind erosion unless windbreak trees shelter fields!',
        },
      },
    ],
    examTraps: [
      'A crop’s "Photoperiod" response refers strictly to length of DAILY LIGHT/DARK periods triggering flowering—distinct from light intensity.',
      'Guinea Savanna (Nigeria’s Middle Belt: Benue, Kwara, Niger, Kogi, Kaduna south) is the nation’s largest multi-crop food belt (yam, maize, soybean, rice), NOT the Sahel!',
      'Mutualism benefits BOTH species (honeybees pollinate citrus while harvesting nectar; Rhizobium fixes N₂ while receiving plant sugars), whereas Parasitism harms the host.',
    ],
    recap: [
      'Agricultural ecology studies interactions between biotic farm organisms and abiotic climate/soil factors.',
      'Nigeria’s vegetation runs Mangrove → Rainforest → Derived/Guinea Savanna → Sudan Savanna → Sahel Savanna as rainfall declines northward.',
      'Rainforests favour tree cash crops (cocoa, oil palm, rubber) while tsetse-free Savannas anchor grains, groundnut, cotton, and major cattle herds.',
      'Mutualistic microbes and pollinators raise farm productivity, while excessive humidity, drought, or parasites depress yield.',
    ],
    quiz: [
      {
        id: '8-2-4-q1',
        question: 'Why does major beef and dairy Zebu cattle production in Nigeria concentrate largely in the Sudan and Northern Guinea Savanna rather than the Tropical Rainforest?',
        options: [
          'Cows refuse to drink rainforest rainwater',
          'Savanna belts offer open grass pastures and largely lack shade-loving Tsetse flies (Glossina) that transmit trypanosomiasis (Nagana)',
          'Rainforests have zero nitrogen',
          'Savanna temperatures stay below freezing',
        ],
        correctIndex: 1,
        explanation: 'Drier open savanna pastures break the tsetse-fly vector belt while supplying extensive seasonal grass.',
      },
      {
        id: '8-2-4-q2',
        question: 'Which agro-ecological zone is most ideal for commercial Cocoa, Oil Palm, and Para Rubber plantations?',
        options: [
          'Sahel Savanna',
          'Tropical Rainforest belt (high rainfall, humid tropical canopy)',
          'Semi-desert dunes',
          'Alpine tundra',
        ],
        correctIndex: 1,
        explanation: 'Perennial tree crops like cocoa, oil palm, and rubber need abundant rainfall (1,500–2,500 mm) and short dry spells.',
      },
      {
        id: '8-2-4-q3',
        question: 'Which set represents strictly ABIOTIC factors in an agricultural ecosystem?',
        options: [
          'Earthworms, weeds, Rhizobium bacteria',
          'Rainfall, soil pH, temperature, sunlight, and wind',
          'Aphids, honeybees, whiteflies',
          'Maize, goats, ticks',
        ],
        correctIndex: 1,
        explanation: 'Abiotic factors are non-living physical and chemical environmental conditions.',
      },
      {
        id: '8-2-4-q4',
        question: 'Which biotic relationship occurs when honeybees forage for nectar in citrus orchards while simultaneously transferring pollen between flowers?',
        options: ['Parasitism', 'Mutualism (Symbiosis)', 'Amensalism', 'Predation'],
        correctIndex: 1,
        explanation: 'Both partners profit: bees gain carbohydrate/protein food and citrus achieves higher fruit set.',
      },
      {
        id: '8-2-4-q5',
        question: 'How does prolonged high relative humidity inside a dense unpruned rainforest farm directly affect crop health?',
        options: [
          'It freezes fungal spores permanently',
          'It promotes germination and rapid spread of fungal pathogens such as Cocoa Black Pod',
          'It eliminates all weeds',
          'It turns clay into coarse sand',
        ],
        correctIndex: 1,
        explanation: 'Surface moisture and stagnant humid air favour fungal and oomycete spore germination.',
      },
      {
        id: '8-2-4-q6',
        question: 'Which drought-tolerant cereal crop is classically adapted to the short-rain Sahel Savanna zone (<500 mm rainfall)?',
        options: ['Swamp rice', 'Pearl millet (Pennisetum glaucum)', 'Para rubber', 'Cocoyam'],
        correctIndex: 1,
        explanation: 'Millet out-yields maize and rice in arid short-season Sahel conditions.',
      },
      {
        id: '8-2-4-q7',
        question: 'What does "Photoperiodism" describe in crop ecology?',
        options: [
          'Taking photographs of weeds',
          'Plant developmental response (especially triggering flowering) to relative day and night length',
          'Soil compaction by tractors',
          'Leaching of nitrates',
        ],
        correctIndex: 1,
        explanation: 'Short-day or long-day photoperiod sensitivity dictates when certain crops flower across latitudes.',
      },
      {
        id: '8-2-4-q8',
        question: 'Why does eating directly from crop grains (like maize/beans) support far more human food calories per hectare than raising grain-fed beef?',
        options: [
          'Beef contains zero protein',
          'Only ~10% of plant energy passes up to herbivores while ~90% is lost in animal metabolism, movement, and heat',
          'Plants hold zero water',
          'Cows perform photosynthesis',
        ],
        correctIndex: 1,
        explanation: 'Lindeman’s ~10% trophic transfer rule explains why every higher food-chain step loses most original solar energy.',
      },
    ],
  },
  {
    topicId: '8-2-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Forestry & Silviculture',
        definition:
          'Forestry is the scientific establishment, protection, harvesting, and sustainable management of forest trees and wildlife resources; Silviculture specifically deals with raising seedlings, thinning, and growing forest timber stands.',
      },
      {
        term: 'Agroforestry (Taungya System & Alley Cropping)',
        definition:
          'Integrating forest trees purposefully with arable crops or livestock on the same land—notably Taungya (poor farmers plant food crops like maize/cassava between young forestry tree seedlings for 2–3 years before canopy closes!) and Alley Cropping (food crops grown between rows of fast-growing nitrogen-fixing Leucaena/Gliricidia hedgerows).',
      },
      {
        term: 'Afforestation vs Reforestation vs Deforestation',
        definition:
          'Afforestation plants trees on land that has NOT carried forest for decades (e.g., Great Green Wall shelterbelts blocking Sahel desert encroachment!); Reforestation replants cleared/logged forest reserves; Deforestation is indiscriminate felling without replacement.',
      },
    ],
    bigIdea:
      'Think forests only give firewood and planks? Forests are Earth’s natural air conditioners, sponge reservoirs, and shield walls! Tree roots trap rain so rivers don’t flood villages; leaves absorb CO₂ and slow hot Sahel winds; and Nigeria’s clever TAUNGYA SYSTEM solves two problems together: Forestry departments get free weeded tree plantations (Teak, Gmelina, Mahogany, Iroko) while landless rural farmers grow 2–3 harvests of yam, maize, and vegetables between the saplings before the canopy shades out crops!',
    sections: [
      {
        title: '1. Forest Resources, Nigerian Timber Trees & Agroforestry Systems',
        paragraphs: [
          'Distinguish valuable Nigerian hardwood/pulpwood species, non-timber forest products, and sustainable management rules:',
        ],
        table: {
          headers: ['Concept / Species', 'Key Details & Examples', 'Economic / Ecological Role'],
          rows: [
            ['Hardwood Timber Trees', 'Iroko (Milicia excelsa), Mahogany (Khaya), Obeche (Triplochiton), Teak (Tectona), Mansonia', 'Furniture, construction beams, doors, canoe carving, foreign export'],
            ['Fast-Growing Pulpwood & Fuel', 'Gmelina arborea, Eucalyptus, Neem (Dogonyaro), Acacia', 'Paper mills, matchsticks, electric poles, shelterbelts'],
            ['Taungya System', 'Food crops (maize, yam, vegetables) interplanted among young forest tree seedlings on Forest Reserve land', 'Farmers get fertile land + weed trees free; trees inherit shaded forest'],
            ['Alley Cropping (Hedgerow Intercropping)', 'Crops grown in alleys between pruned N-fixing leguminous shrub rows (Leucaena, Gliricidia)', 'Prunings drop free nitrogen mulch + control slope erosion'],
            ['Forest Regulation & Selective Exploitation', 'Felling ONLY mature marked trees (minimum girth limit) + planting 2–3 replacements per felled tree + firebreaks', 'Prevents permanent extinction of slow-maturing hardwoods'],
          ],
        },
      },
      {
        title: '2. Causes & Consequences of Deforestation vs Conservation Remedies',
        paragraphs: [
          'Contrast destructive forest loss against practical conservation policies:',
        ],
        bullets: [
          {
            label: 'Drivers of Deforestation',
            detail: 'Uncontrolled commercial logging, reckless bush burning, fuelwood/charcoal demand, urban expansion, and shifting cultivation.',
          },
          {
            label: 'Ecological & Economic Fallout',
            detail: 'Severe gully & wind erosion, desert encroachment (desertification in northern Nigeria), drying streams/silted dams, loss of wildlife biodiversity & medicinal herbs, and worsened global warming (less CO₂ sink!).',
          },
          {
            label: 'Sustainable Forest Management',
            detail: 'Strict Forest Reserves & National Parks (Yankari, Cross River, Gashaka-Gumti), Selective Exploitation, Shelterbelts (windbreaks across northern farmlands), clean cooking alternatives (LPG/solar replacing firewood), and community afforestation.',
          },
        ],
      },
      {
        title: '3. Watch Out for Afforestation vs Reforestation & Taungya!',
        paragraphs: [
          'Don’t drop easy points on these three high-frequency forestry terms:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Afforestation ≠ Reforestation! & Who Benefits from Taungya?',
          body: '• AFFORESTATION = Planting trees where NO forest existed recently (e.g., barren grassland or desert shelterbelt!).\n• REFORESTATION = Replanting trees on cleared/logged forest land to restore a felled forest.\n• TAUNGYA SYSTEM = Temporary food-crop cultivation between young forest seedlings inside Forest Reserves (BOTH the farmer and the Forestry Department benefit simultaneously!).',
        },
      },
    ],
    examTraps: [
      '"Selective Exploitation" means harvesting ONLY mature trees above a legal minimum trunk girth while sparing young saplings—NEVER clear-cutting every tree in a block.',
      'In Alley Cropping, pruning leguminous shrubs like Leucaena leucocephala or Gliricidia sepium supplies BOTH rich nitrogenous green-manure mulch AND firewood stakes.',
      'Forests prevent drought floods and soil erosion because canopy leaves break raindrop impact while deep spongy forest litter slows surface runoff into aquifers.',
    ],
    recap: [
      'Forests supply timber (Iroko, Mahogany, Obeche, Teak), pulpwood (Gmelina), medicinal plants, wildlife, climate moderation, and watershed protection.',
      'Deforestation driven by illegal logging, bushfires, and fuelwood harvesting triggers erosion, desertification, and biodiversity loss.',
      'Taungya (food crops alongside forest seedlings) and Alley Cropping (crops between pruned legume hedgerows) harmonize food security with tree cover.',
      'Afforestation (new forests), Reforestation (restored forests), Selective Exploitation, and Forest Reserves secure long-term timber and environmental stability.',
    ],
    quiz: [
      {
        id: '8-2-5-q1',
        question: 'What is the defining feature of the "Taungya System" in Nigerian agroforestry?',
        options: [
          'Clearing all forest reserves permanently for paved highways',
          'Allowing farmers to grow arable food crops (like maize or vegetables) temporarily between young forest tree seedlings until tree canopies close',
          'Felling only immature saplings',
          'Grazing cattle inside paper mills',
        ],
        correctIndex: 1,
        explanation: 'Taungya pairs food-crop farmers and forestry agencies: farmers gain fertile land and keep tree rows weed-free for 2–3 years.',
      },
      {
        id: '8-2-5-q2',
        question: 'How does "Afforestation" differ accurately from "Reforestation"?',
        options: [
          'Afforestation means cutting trees down; reforestation means burning grass',
          'Afforestation establishes forests on land previously treeless/barren for a long period, whereas reforestation replants areas where forests were recently cleared',
          'Both refer exclusively to timber export tariffs',
          'Reforestation uses only plastic trees',
        ],
        correctIndex: 1,
        explanation: 'Establishing desert shelterbelts on grassland is Afforestation; replanting a logged rainforest reserve is Reforestation.',
      },
      {
        id: '8-2-5-q3',
        question: 'Which fast-growing exotic tree species is cultivated widely in Nigerian plantations specifically for paper pulp, matches, and poles?',
        options: ['Iroko', 'Gmelina arborea', 'Raffia palm', 'Baobab'],
        correctIndex: 1,
        explanation: 'Gmelina arborea grows rapidly and feeds Nigerian pulp, paper, and light-timber enterprises.',
      },
      {
        id: '8-2-5-q4',
        question: 'What rule defines "Selective Exploitation" in sustainable timber harvesting?',
        options: [
          'Cutting every tree inside a square kilometre at once',
          'Harvesting only mature marked trees exceeding a specified minimum girth while leaving young trees unharmed to regenerate',
          'Setting forest floor litter on fire after logging',
          'Exporting unseasoned saplings',
        ],
        correctIndex: 1,
        explanation: 'Selective logging protects juvenile stock so the forest canopy recovers naturally.',
      },
      {
        id: '8-2-5-q5',
        question: 'Which leguminous tree species is widely planted as hedgerows in "Alley Cropping" to provide nitrogen-rich pruning mulch between maize rows?',
        options: [
          'Leucaena leucocephala / Gliricidia sepium',
          'Spear grass (Imperata cylindrica)',
          'Mahogany',
          'Para rubber',
        ],
        correctIndex: 0,
        explanation: 'Fast-coppicing N-fixing Leucaena and Gliricidia hedgerows supply rich organic mulch and suppress erosion.',
      },
      {
        id: '8-2-5-q6',
        question: 'Why are Shelterbelts (rows of Neem, Eucalyptus, and Acacia trees) planted across Sokoto, Katsina, and Borno farmlands?',
        options: [
          'To block all sunlight from millet',
          'To slow fierce dry Harmattan winds, halt sand-dune desertification, and reduce crop moisture evaporation',
          'To attract tsetse flies',
          'To encourage bush burning',
        ],
        correctIndex: 1,
        explanation: 'Windbreak tree belts cut wind velocity, trapping topsoil and conserving scarce savanna moisture.',
      },
      {
        id: '8-2-5-q7',
        question: 'How does dense forest cover stabilize dry-season river flow and prevent downstream floods?',
        options: [
          'Trees boil groundwater upward',
          'Canopy leaves soften raindrop impact while spongy forest humus absorbs storm water slowly into underground aquifers feeding streams year-round',
          'Forests create artificial concrete dams',
          'Roots stop all rain from touching ground',
        ],
        correctIndex: 1,
        explanation: 'Forests act as giant natural sponges buffering rainy-season runoff and sustaining dry-season springs.',
      },
      {
        id: '8-2-5-q8',
        question: 'Which option names two prized indigenous West African furniture hardwoods?',
        options: [
          'Cassava and Maize',
          'Iroko (Milicia excelsa) and Mahogany (Khaya ivorensis)',
          'Leucaena and Siam weed',
          'Gmelina and Mango only',
        ],
        correctIndex: 1,
        explanation: 'Iroko, Mahogany, Obeche, and Mansonia are premier indigenous West African structural and cabinet hardwoods.',
      },
    ],
  },
  {
    topicId: '8-2-6',
    readMinutes: 10,
    definitions: [
      {
        term: 'Fishery & Aquaculture (Fish Farming)',
        definition:
          'Fishery covers harvesting wild fish and aquatic resources from rivers, lakes, lagoons, and oceans (Capture Fishery); Aquaculture (Fish Farming) is the controlled rearing of fish (e.g., African Catfish Clarias gariepinus, Tilapia Oreochromis niloticus) in artificial ponds, concrete tanks, cages, or recirculating systems.',
      },
      {
        term: 'Bony Fish (Osteichthyes) vs Cartilaginous Fish (Chondrichthyes)',
        definition:
          'Bony fish possess true calcified skeletons, gill covers (opercula), swim bladders for buoyancy, and homocercal tails (Tilapia, Catfish, Mackerel, Herring); Cartilaginous fish possess flexible cartilage skeletons, exposed gill slits without opercula, and no swim bladder (Sharks, Rays, Skates).',
      },
      {
        term: 'Fish Preservation & Pond Management',
        definition:
          'Fresh fish spoils rapidly via enzymes/bacteria unless preserved by Smoking (kiln), Sun-drying, Salting, Freezing/Chilling, or Canning; Earthen/concrete ponds require liming (pH & parasite control), organic/inorganic fertilization (plankton bloom!), stocking optimal density, water aeration, and harvesting.',
      },
    ],
    bigIdea:
      'Think stocking a fish pond just means dumping water + baby catfish? A flooded hole full of bare tap water kills fingerlings! Follow the exact pond-preparation sequence: 1) Lime the pond bottom (quicklime/agricultural lime kills parasites and buffers pH 6.5–8.5); 2) Impound clean water + fertilize with poultry manure/NPK until water turns light green (phytoplankton & zooplankton bloom = natural baby food for Tilapia!); 3) Stock healthy fingerlings gently in cool morning hours; 4) Feed floating pellets + prevent oxygen depletion + preserve harvest fast!',
    sections: [
      {
        title: '1. Fish Classifications, Pond Preparation & Fishing Gear',
        paragraphs: [
          'Distinguish fish types, sustainable vs illegal fishing gear, and essential pond-management steps:',
        ],
        table: {
          headers: ['Topic Area', 'Key Terms & Examples', 'Practical / Exam Rationale'],
          rows: [
            ['Freshwater vs Marine Fish', 'Freshwater: Catfish (Clarias/Heterobranchus), Tilapia, Carp, Nile Perch; Marine: Shark, Mackerel, Herring, Tuna, Croaker', 'Clarias tolerates low dissolved oxygen via accessory air-breathing organ!'],
            ['Bony vs Cartilaginous Fish', 'Bony (Tilapia, Catfish): operculum + swim bladder; Cartilaginous (Shark, Ray): exposed gill slits + oil liver buoyancy', 'Classic biology & Agric practical specimen distinction'],
            ['Sustainable Gear vs Illegal Methods', 'Approved: Cast net, Seine net, Hook & line, Fish traps (Basket/Gura), Trawler nets (proper mesh!). BANNED: Dynamite explosives, Gamalin-20 / Didimac poisons!', 'Poisons & dynamite kill fish eggs, contaminate drinking water, and poison consumers!'],
            ['Pond Liming & Fertilization', 'Lime (CaO/CaCO₃) BEFORE filling → Fertilize (organic poultry/cow dung or SSP/NPK)', 'Liming sterilizes pond mud & stabilizes pH; Fertilizer grows green plankton algae!'],
          ],
        },
      },
      {
        title: '2. Why Do Pond Fish Gasp at the Surface Early Morning? (Water Quality & Harvesting)',
        paragraphs: [
          'Diagnose real-world fish pond emergencies and post-harvest preservation methods cleanly:',
        ],
        bullets: [
          {
            label: 'Dissolved Oxygen (DO) Depletion',
            detail: 'At night, green algae stop photosynthesis and consume O₂ alongside fish—causing lowest dissolved oxygen right before dawn! Overfeeding rotting pellets or algal scum worsens DO crash. Cure: flush fresh aerated water, run paddlewheel aerators, stop overfeeding.',
          },
          {
            label: 'Harvesting & Rapid Preservation',
            detail: 'Drain pond partially and sweep with Seine/Drag net (total harvest) or sort larger Clarias ("shooters") periodically to stop cannibalism! Preserve immediately via Smoking (Chorkor/drum kiln), Freezing (−18°C), Salting + Sun-drying, or Canning.',
          },
          {
            label: 'Predators & Biosecurity',
            detail: 'Protect ponds from Kingfishers/Herons (overhead netting), Monitor lizards & Frogs (perimeter fencing/clearing weeds), and Snakehead fish entering through unscreened inflow pipes.',
          },
        ],
      },
      {
        title: '3. Watch Out for Illegal Fishing Chemicals & Why Catfish Breathe Air!',
        paragraphs: [
          'Two sure-fire WAEC Fisheries objective questions to keep locked in:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Why Chemical Fishing (Gamalin-20) & Undersized Mesh Nets Are Outlawed!',
          body: '• Chemical poisons (Gamalin-20, Didimac, toxic plant extracts) and Dynamite wipe out ALL life stages (including eggs and juvenile fry), wreck aquatic food chains, and poison human consumers!\n• African Catfish (Clarias gariepinus) possesses special arborescent (tree-like) suprabranchial air-breathing organs inside its gill chamber, letting it gulp atmospheric O₂ directly and survive muddy low-oxygen waters far better than Tilapia!',
        },
      },
    ],
    examTraps: [
      'Fertilization turns pond water slightly green—that green colour is GOOD (microscopic phytoplankton algae feeding zooplankton and Tilapia!), provided it doesn’t turn into thick dark foul scum.',
      'African Catfish (Clarias) frequently shows extreme size variation; farmers MUST periodically "sort/grade" out fast-growing large "shooters" from smaller fingerlings to prevent cannibalism.',
      'Bony fish like Tilapia use a Swim Bladder for neutral buoyancy and have a single Operculum covering their gills; Sharks lack both.',
    ],
    recap: [
      'Fisheries span wild capture (rivers/oceans) and controlled aquaculture ponds/tanks rearing Catfish (Clarias) and Tilapia.',
      'Bony fish possess opercula and swim bladders; cartilaginous fish (sharks/rays) have exposed gill slits.',
      'Proper pond management follows draining → liming → filling → fertilizing for plankton → stocking healthy fingerlings → balanced feeding & aeration.',
      'Approved gear (seine/cast nets, traps, hook-and-line) preserves fish stocks, whereas poisons and dynamite are strictly illegal; smoking, freezing, drying, and salting prevent spoilage.',
    ],
    quiz: [
      {
        id: '8-2-6-q1',
        question: 'Why do aquaculture farmers fertilize newly limed earthen fish ponds with poultry manure or NPK before stocking Tilapia fingerlings?',
        options: [
          'To poison water snails',
          'To stimulate microscopic phytoplankton and zooplankton ("bloom"), providing natural live food and oxygen',
          'To thicken muddy bottom clay',
          'To eliminate water completely',
        ],
        correctIndex: 1,
        explanation: 'Fertilization fuels aquatic primary productivity (plankton), drastically cutting starter feed costs.',
      },
      {
        id: '8-2-6-q2',
        question: 'Which anatomical adaptation explains why African Catfish (Clarias gariepinus) survives low-oxygen muddy ponds better than Tilapia?',
        options: [
          'Thick shark cartilage',
          'Accessory arborescent (suprabranchial) air-breathing organs inside the gill chamber allowing direct atmospheric O₂ uptake',
          'Lack of scales alone',
          'Larger swim bladder',
        ],
        correctIndex: 1,
        explanation: 'Clarias rises briefly to gulp air using specialized tree-like suprabranchial respiratory structures.',
      },
      {
        id: '8-2-6-q3',
        question: 'Why are agricultural pesticides like Gamalin-20 and explosives strictly illegal for harvesting river fish?',
        options: [
          'They make fish grow too large',
          'They indiscriminately kill eggs, fingerlings, and non-target aquatic life while leaving toxic residues dangerous to human consumers',
          'They turn freshwater salty',
          'They tear trawler sails',
        ],
        correctIndex: 1,
        explanation: 'Chemical and blast fishing devastate breeding stocks and poison downstream rural water supplies.',
      },
      {
        id: '8-2-6-q4',
        question: 'At what time of day is Dissolved Oxygen (DO) crash most dangerous in a heavily stocked fertilized fish pond, and why?',
        options: [
          'High noon, because photosynthesis peaks',
          'Just before dawn (early morning), because algae and fish respire consuming O₂ all night without photosynthetic replacement',
          'Mid-afternoon only',
          'Never during warm weather',
        ],
        correctIndex: 1,
        explanation: 'Night-time plant/fish respiration drops dissolved oxygen to its lowest trough right at sunrise.',
      },
      {
        id: '8-2-6-q5',
        question: 'Why must Catfish ponds be periodically graded ("sorted") during grow-out?',
        options: [
          'To paint pond walls',
          'To separate fast-growing larger "shooters" from smaller siblings so bigger catfish do not eat smaller ones (cannibalism)',
          'To turn catfish into tilapia',
          'To remove all plankton permanently',
        ],
        correctIndex: 1,
        explanation: 'Periodic grading equalizes tank sizes and prevents severe cannibalism losses.',
      },
      {
        id: '8-2-6-q6',
        question: 'Which feature reliably distinguishes a Bony Fish (e.g. Tilapia) from a Cartilaginous Fish (e.g. Shark or Ray)?',
        options: [
          'Presence of a gill cover (operculum) and gas-filled swim bladder in bony fish versus exposed gill slits and no swim bladder in cartilaginous fish',
          'Cartilaginous fish live only in fresh ponds',
          'Bony fish lack fins',
          'Sharks possess bony ribs and opercula',
        ],
        correctIndex: 0,
        explanation: 'Opercula, calcified bones, and swim bladders define Osteichthyes (bony fishes).',
      },
      {
        id: '8-2-6-q7',
        question: 'Which combination lists traditional and modern methods for preserving harvested fish against microbial spoilage?',
        options: [
          'Soaking in warm river mud',
          'Smoking (kiln), freezing/chilling, salting, sun-drying, and canning',
          'Storing wet fish in sealed plastic bags at 35°C',
          'Spraying raw water daily',
        ],
        correctIndex: 1,
        explanation: 'Smoking/drying/salting lower water activity (moisture), while freezing/canning halt bacterial and enzymatic decay.',
      },
      {
        id: '8-2-6-q8',
        question: 'What role does applying agricultural lime (CaCO₃ / CaO) to a drained fish pond bottom play BEFORE refilling with water?',
        options: [
          'Turns pond water bright red',
          'Disinfects mud-borne parasites/leeches, clears turbidity, and buffers water pH near neutral (6.5–8.5)',
          'Replaces fish feed permanently',
          'Prevents oxygen from dissolving',
        ],
        correctIndex: 1,
        explanation: 'Liming sanitizes pond bottoms and balances pH so fish thrive and fertilizer phosphorus stays available.',
      },
    ],
  },
];
