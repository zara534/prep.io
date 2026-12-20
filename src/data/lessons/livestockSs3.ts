import { TopicLesson } from './types';

export const LIVESTOCK_SS3: TopicLesson[] = [
  {
    topicId: '9-3-0',
    readMinutes: 10,
    diagramId: 'livestock-nutrition-lab',
    definitions: [
      {
        term: 'Brooding (Day-Old Chicks: Weeks 0–4)',
        definition:
          'Providing supplemental artificial heat (~32–35°C Day 1, lowered ~3°C weekly!), clean water, chick starter mash (~21–23% CP), draught-free brooder guard circle, and bright light so newborn chicks survive without chilling before feathers regulate warmth.',
      },
      {
        term: 'Incubation Conditions (Domestic Fowl — 21 Days)',
        definition:
          'Natural (broody hen) or Artificial (cabinet incubator) hatching requiring exact parameters: Temperature ~37.5°C, Relative Humidity ~55–60% (Days 1–18) rising to ~70% (Days 19–21), Turning eggs 3–5× daily (Days 1–18 to stop embryo sticking to shell!), Ventilation, and Candling at Days 7 & 18.',
      },
      {
        term: 'Poultry Management Stages (Chick Starter → Grower → Finisher / Layer)',
        definition:
          'Broilers switch Starter (22% CP, wks 0–4) → Finisher (19% CP, wks 5–8); Layers step Chick Mash (20% CP, wks 0–8) → Grower Mash (15% CP, wks 9–18 to avoid early fat!) → Layer Mash (17% CP + ~3.8% Calcium at point of lay ~18–20 wks, plus 14–16 hrs light!).',
      },
    ],
    bigIdea:
      'You don’t even need a thermometer inside a brooder house to read whether baby chicks are happy—CHICKS ARE A LIVING THERMOMETER! Look inside the brooder ring: 1) Crowded tightly shivering directly under the stove/bulb = TOO COLD!; 2) Pressed far away panting against outer cardboard edges = TOO HOT!; 3) Huddled completely on ONE side = COLD DRAUGHT/WIND blowing from the opposite mesh wall!; 4) Spread evenly chirping happily eating & drinking = JUST RIGHT! Master incubation (21 days, 37.5°C, candling Days 7 & 18) and brooding behaviour and you own Poultry Production!',
    sections: [
      {
        title: '1. Incubation Periods & Day-Old Chick Brooding Temperature Reading',
        paragraphs: [
          'Compare exact incubation periods across poultry species alongside brooder behaviour diagnostics:',
        ],
        table: {
          headers: ['Species / Brooder Pattern', 'Incubation / Condition', 'Practical Management Meaning'],
          rows: [
            ['Domestic Fowl (Chicken)', '21 days (37.5°C, turn Days 1–18, lock down Day 18)', 'Candled at Day 7 ("spider" veins = fertile) & Day 18 before hatcher'],
            ['Duck / Turkey / Guinea Fowl', '28 days (Muscovy duck = 35 days!)', 'Higher humidity (~60–75%) required for waterfowl shells'],
            ['Chicks Huddled Under Heat Source', 'Brooder Too Cold (<32°C Week 1)', 'Lower heat lamps / stoke charcoal pot immediately to prevent crushing/chilling'],
            ['Chicks Pushed to Outer Rim Panting', 'Brooder Too Hot (>36°C)', 'Raise bulbs / open top curtains slightly so birds don’t dehydrate'],
            ['Chicks Crowded on One Side Only', 'Side Draft / Cold Wind Entering', 'Seal torn mesh curtains blocking wind from the empty side'],
          ],
        },
      },
      {
        title: '2. Commercial Vaccination Schedule, Debeaking & Egg-Eating Prevention',
        paragraphs: [
          'Follow standard Nigerian broiler & layer preventive vaccination checkpoints plus vice control:',
        ],
        bullets: [
          {
            label: 'Standard Chick Vaccination Milestones',
            detail: 'Day 1 (Hatchery): Marek’s + Newcastle (Intraocular / B1); Day 7–10: 1st Gumboro (IBD); Day 14–21: 2nd Newcastle (Lasota) & 2nd Gumboro; Week 5–6: Fowl Pox (wing-web stab); Week 8–16 (Layers): Fowl Typhoid + Newcastle Komarov (oil-adjuvant booster)!',
          },
          {
            label: 'Curing Cannibalism, Feather Pecking & Egg-Eating',
            detail: 'Triggered by overcrowding, bright harsh glare, hot pens, salt/methionine deficiency, or late nest collection. Prevent with gentle DEBEAKING (~1/3 upper beak trimmed slightly with hot blade), dim balanced lighting, spacious troughs, and collecting eggs 3–4× daily!',
          },
        ],
      },
      {
        title: '3. Watch Out for Light Duration in Laying Hens & Why Stop Turning Eggs on Day 18!',
        paragraphs: [
          'Lock down two subtle Poultry Physiology exam facts:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Day 18 Lock-Down & Grower-to-Layer Light Increase!',
          body: '• Why STOP turning hatching eggs on Day 18? So the near-term chick can orient its head safely toward the wide blunt-end air cell ready for pipping out on Day 21!\n• NEVER jump laying pullets straight into 16 hours light while too young (<16 wks), and NEVER reduce light hours once hens start laying—decreasing daylight signals autumn to the pituitary and SHUTS DOWN egg production!',
        },
      },
    ],
    examTraps: [
      'Domestic chicken incubation takes exactly 21 DAYS (Turkey & Guinea fowl take 28 days)—always turn incubating eggs 3–5× daily for the first 18 days, then stop turning during Days 19–21.',
      'Chicks piling tightly directly under the brooder heat source indicate TOO COLD temperature, whereas chicks pressed against the distant perimeter panting indicate TOO HOT.',
      'Debeaking trims only the sharp tip (~one-third) of the UPPER beak carefully—never severing the tongue—specifically to stop cannibalism and egg-eating.',
    ],
    recap: [
      'Chicken eggs hatch in 21 days at ~37.5°C, 55–70% humidity, with regular egg turning until Day 18 and candling at Days 7 & 18.',
      'Brooding warms chicks starting at 32–35°C, reading spatial chick distribution to diagnose cold, heat, or wind drafts.',
      'Scheduled vaccines (Marek’s, Newcastle B1/Lasota/Komarov, Gumboro, Fowl Pox) plus clean dry litter prevent mass flock wipeouts.',
      'Proper nutrition, nest darkness, frequent egg collection, and light debeaking control cannibalism and egg-eating.',
    ],
    quiz: [
      {
        id: '9-3-0-q1',
        question: 'Upon entering a brooding room on Day 3, a farmer finds all chicks huddled tightly on top of one another directly beneath the heat lamp, chirping loudly. What does this signify?',
        options: [
          'The brooder is dangerously hot',
          'The chicks are too cold—heater height or wattage must be adjusted downward immediately',
          'A predator snake is outside',
          'Ventilation is excessive only on one corner',
        ],
        correctIndex: 1,
        explanation: 'Crowding directly onto the heat source signals hypothermia; evenly dispersed active chicks signal ideal warmth.',
      },
      {
        id: '9-3-0-q2',
        question: 'Why must automatic or manual turning of incubating chicken eggs STOP after Day 18 (entering the final 3 days before Day 21 hatch)?',
        options: [
          'Embryos finish growing on Day 14',
          'To allow the chick to stabilize its head toward the blunt-end air cell for internal pipping and safe hatching',
          'To dry out the incubator water tray completely',
          'Turning after Day 18 freezes eggs',
        ],
        correctIndex: 1,
        explanation: 'Stopping turning during Days 19–21 ("lockdown") while raising humidity helps the chick orient and break shell cleanly.',
      },
      {
        id: '9-3-0-q3',
        question: 'What is the normal incubation duration for fertile Domestic Fowl (chicken) eggs versus Turkey/Guinea fowl eggs?',
        options: [
          'Chicken 14 days; Turkey 21 days',
          'Chicken 21 days; Turkey / Guinea fowl 28 days',
          'Chicken 35 days; Turkey 21 days',
          'Both hatch in 28 days',
        ],
        correctIndex: 1,
        explanation: 'Domestic chicken = 21 days; Turkey/Guinea fowl/Mallard duck = 28 days; Muscovy duck = 35 days.',
      },
      {
        id: '9-3-0-q4',
        question: 'When a brooder room shows chicks packed exclusively against ONE side of the guard wall while leaving the rest of the floor empty, what environmental fault exists?',
        options: [
          'Uniform ideal warmth',
          'A cold wind/draught blowing from an unsealed gap on the opposite empty side',
          'Too much oyster shell grit',
          'Newcastle disease',
        ],
        correctIndex: 1,
        explanation: 'Drafty curtain gaps force chicks away from chilling wind currents toward one sheltered arc.',
      },
      {
        id: '9-3-0-q5',
        question: 'Which two standard hatchery/early-brooding vaccines protect chicks primarily against viral Newcastle Disease and Infectious Bursal Disease?',
        options: [
          'Anthrax and PPR',
          'Hitchner B1 / Lasota (Newcastle) and Gumboro (IBD)',
          'Rinderpest and Brucellosis',
          'Iron-dextran and Coccidiostat',
        ],
        correctIndex: 1,
        explanation: 'B1/Lasota guard against Newcastle Disease while Gumboro vaccine shields the Bursa of Fabricius.',
      },
      {
        id: '9-3-0-q6',
        question: 'Why are growing pullets switched from higher-protein Chick Mash (~20% CP) to lower-protein Grower Mash (~15% CP) between Weeks 9 and 18?',
        options: [
          'To starve pullets permanently',
          'To pace skeletal growth steadily and prevent premature over-fattening or early prolapse before full reproductive maturity',
          'To double shell thickness prematurely',
          'Because growers lack gizzards',
        ],
        correctIndex: 1,
        explanation: 'Controlled grower nutrition develops sturdy frames ready for sustained 52-week laying without fatty liver or prolapse.',
      },
      {
        id: '9-3-0-q7',
        question: 'Which farm management measure directly corrects aggressive feather-pecking and cannibalism inside a crowded layer pen?',
        options: [
          'Adding bright bare floodlights 24 hrs/day',
          'Precise light debeaking, easing stocking density, supplying balanced methionine/salt, and softening excess glare',
          'Removing water drinkers at noon',
          'Dropping extra cold air',
        ],
        correctIndex: 1,
        explanation: 'Debeaking plus balanced nutrition and calm housing eliminates cannibalistic pecking.',
      },
      {
        id: '9-3-0-q8',
        question: 'Why should lighting hours in a laying house NEVER be decreased once hens have reached peak egg production?',
        options: [
          'Hens cannot find nests in light',
          'Decreasing photoperiod signals seasonal shutdown to the pituitary gland, causing egg production to plunge and early moulting',
          'Darkness increases egg weight threefold',
          'Calcium stops absorbing in daytime',
        ],
        correctIndex: 1,
        explanation: 'Hens respond hormonally (FSH/LH) to steady or gently rising 14–16 hr daylengths.',
      },
    ],
  },
  {
    topicId: '9-3-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Bos indicus (Humped Zebu) vs Bos taurus (Humpless Taurine)',
        definition:
          'Bos indicus carries a prominent fatty thoracic hump, pendulous dewlap, heat-shedding sweat glands, and savanna hardiness (White Fulani/Bunaji, Sokoto Gudali, Red Bororo); Bos taurus lacks a hump—including indigenous trypanotolerant West African N’Dama/Muturu AND high-yield temperate Friesian/Jersey.',
      },
      {
        term: 'Dairy Cattle Operations & Lactation Cycle',
        definition:
          'Milking cows produce ~305 days lactation followed by a mandatory ~60-day DRY PERIOD before the next calving so udder alveolar tissue regenerates and cow body condition recovers ("Steaming-up").',
      },
      {
        term: 'Routine Beef/Dairy Identification & Husbandry',
        definition:
          'Ear tagging, Hot-iron branding / Freeze branding, Tattooing, Notching; Dehorning calves early with caustic potash or hot disbudding iron; Castration; and Hoof trimming.',
      },
    ],
    bigIdea:
      'Think you milk a dairy cow 365 days non-stop year after year? Wrong! A pregnant cow MUST be given a mandatory 60-day DRY PERIOD (stopping milking 2 months before her next calving!)—without that 60-day rest plus late-pregnancy steaming-up, her next lactation yield collapses by 25–30%! Know Bos indicus (humped savanna Zebus like White Fulani) vs Bos taurus (humpless N’Dama/Muturu & Friesian) and clean milking hygiene!',
    sections: [
      {
        title: '1. Major Nigerian & Exotic Cattle Breeds & Dairy vs Beef Conformation',
        paragraphs: [
          'Spot visual body shapes ("conformation") separating dairy milkers from blocky beef steers:',
        ],
        table: {
          headers: ['Trait / Breed Group', 'Dairy Type (e.g., Holstein-Friesian, Jersey)', 'Beef Type (e.g., Sokoto Gudali, N’Dama, Angus)'],
          rows: [
            ['Body Shape (Conformation)', 'Angular WEDGE / triangular frame when viewed from side/top; prominent ribs & hipbones', 'Rectangular BLOCKY brick-shaped deep frame; heavily muscled hindquarters & brisket'],
            ['Udder & Temperament', 'Large, well-attached veins/udder; calm docile temperament', 'Compact small udder sufficient only for calf; N’Dama & Red Bororo are more alert/excitable'],
            ['Humped Zebu (Bos indicus)', 'White Fulani / Bunaji (lyre horns, white coat — dual dairy/beef)', 'Sokoto Gudali (short horns, deep dewlap — premier beef!), Red Bororo (huge spreading horns)'],
            ['Humpless (Bos taurus)', 'Exotic Holstein-Friesian (black/white milk champ), Brown Swiss', 'Indigenous N’Dama & Muturu (short/humpless — trypanotolerant in humid south!)'],
          ],
        },
      },
      {
        title: '2. Hygienic Clean Milk Production & Calf Rearing Sequence',
        paragraphs: [
          'Follow standard dairy-parlour hygiene and early calf management:',
        ],
        bullets: [
          {
            label: 'Five Clean Milking Steps',
            detail: '1) Wash cow’s flank/udder with warm sanitizing towel + dry cleanly; 2) Squirt first 2 streams onto dark STRIP CUP (checks mastitis clots/flakes!); 3) Wash hands/sanitize teat cups; 4) Milk quietly within 5–7 minutes (Oxytocin window!); 5) Dip teats in post-milking iodine sanitizer & chill milk to 4°C promptly!',
          },
          {
            label: 'Early Bucket Calf Rearing (Dairy Farms)',
            detail: 'Feed Colostrum (Days 1–3) → whole milk / milk replacer via clean teat-bucket (~10% calf body weight/day) → introduce tasty Calf Starter pellets + fresh water/tender hay from Week 2 so Rumen papillae grow fast for weaning at 8–12 weeks!',
          },
        ],
      },
      {
        title: '3. Watch Out for the "Strip Cup" Mastitis Test & 60-Day Dry Period!',
        paragraphs: [
          'Remember why every dairy milker begins with a black Strip Cup:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'The Strip Cup Spots Mastitis Before Bulk Tank Contamination!',
          body: '• Never squirt foremilk straight onto the floor or into the clean bucket! Squirting the first 2 streams onto a black-plate STRIP CUP reveals tiny white clots, blood streaks, or watery flakes signalling MASTITIS (udder infection)—so that cow gets milked LAST and treated instead of ruining the entire herd’s milk!\n• Also, White Fulani (Bunaji) has lyre-shaped horns and white coat, whereas Sokoto Gudali has very short horns and prominent dewlap!',
        },
      },
    ],
    examTraps: [
      'A dairy cow has a WEDGE-SHAPED (angular) silhouette supporting a large vascular udder, whereas a beef cow has a BLOCKY rectangular muscular conformation.',
      'Bos indicus cattle (White Fulani, Sokoto Gudali, Red Bororo) carry a prominent thoracic HUMP, whereas Bos taurus (indigenous N’Dama, Muturu AND exotic Friesian) are HUMPLESS.',
      'Navel dipping with tincture of iodine at birth prevents lethal "Joint-ill / Navel-ill" bacterial septicaemia in newborn calves.',
    ],
    recap: [
      'Nigerian cattle unite humped Bos indicus breeds (White Fulani, Sokoto Gudali, Red Bororo) with humpless trypanotolerant Bos taurus (N’Dama, Muturu) and exotic dairy Friesians.',
      'Dairy cows display angular wedge shapes and require ~305-day milking followed by a vital 60-day dry rest before next calving.',
      'Clean milking checks foremilk on a dark strip cup for mastitis, keeps teats sanitized, and chills milk rapidly.',
      'Calves transition from Day 1–3 colostrum to bucket milk, starter concentrates, and early roughage so the rumen matures smoothly.',
    ],
    quiz: [
      {
        id: '9-3-1-q1',
        question: 'What primary inspection purpose does squirting the first few streams of milk onto a black-plate "Strip Cup" serve before attaching milking cups or hand-milking?',
        options: [
          'To measure butterfat content exactly',
          'To detect abnormal clots, flakes, or blood indicating Mastitis before contaminating the whole herd’s milk bucket',
          'To cool the cow’s udder',
          'To stimulate calving immediately',
        ],
        correctIndex: 1,
        explanation: 'Detecting mastitis clots early protects milk quality and flags the cow for prompt antibiotic therapy.',
      },
      {
        id: '9-3-1-q2',
        question: 'Why are high-producing dairy cows "dried off" roughly 60 days before their expected calving date?',
        options: [
          'To punish cows for low fertility',
          'To allow worn udder secretory tissue to rest/regenerate and divert nutrients to the rapidly growing late-term foetus and colostrum',
          'Because calves cannot drink colostrum after rest',
          'To trigger immediate weaning weight loss',
        ],
        correctIndex: 1,
        explanation: 'Skipping the 60-day dry period slashes the subsequent 305-day milk yield by 25–30%.',
      },
      {
        id: '9-3-1-q3',
        question: 'Which anatomical feature reliably separates Bos indicus breeds (White Fulani, Sokoto Gudali) from Bos taurus breeds (N’Dama, Muturu, Holstein-Friesian)?',
        options: [
          'Presence of four hooves vs two hooves',
          'Prominent thoracic/cervical fatty hump and loose dewlap in Bos indicus versus no hump in Bos taurus',
          'Bos taurus breeds lack abomasum chambers',
          'Bos indicus breeds never grow horns',
        ],
        correctIndex: 1,
        explanation: 'Zebu (Bos indicus) breeds feature characteristic humps and pendulous skin aiding savanna heat dissipation.',
      },
      {
        id: '9-3-1-q4',
        question: 'Which Nigerian cattle breed is short-horned, humpless, small-framed, and prized for strong resistance against tsetse-borne trypanosomiasis in southern forest villages?',
        options: ['Red Bororo', 'Muturu (or N’Dama)', 'Holstein-Friesian', 'Charolais'],
        correctIndex: 1,
        explanation: 'Muturu and N’Dama carry genetic tolerance to Nagana in humid tsetse zones.',
      },
      {
        id: '9-3-1-q5',
        question: 'Which body conformation characterizes a superior Beef animal compared to a specialized Dairy cow?',
        options: [
          'Thin, sharp angular wedge frame',
          'Deep, compact, blocky rectangular body packed thickly over loin, ribs, and hindquarters',
          'Huge pendulous udder only',
          'Long thin non-muscular legs',
        ],
        correctIndex: 1,
        explanation: 'Beef selection maximizes high-value ribeye, sirloin, and round meat cuts.',
      },
      {
        id: '9-3-1-q6',
        question: 'Why must a newborn calf’s freshly severed umbilical cord be dipped promptly in tincture of iodine?',
        options: [
          'To colour the calf’s coat',
          'To seal and disinfect the navel stump against environmental bacteria causing fatal Navel-ill / Joint-ill',
          'To stop colostrum absorption',
          'To burn horn buds',
        ],
        correctIndex: 1,
        explanation: 'An open wet umbilical cord acts as a direct highway for septic bacteria unless sanitized quickly.',
      },
      {
        id: '9-3-1-q7',
        question: 'How long is a standard dairy cow lactation cycle before the 60-day dry rest?',
        options: ['90 days', '150 days', '305 days (~10 months)', '500 days'],
        correctIndex: 2,
        explanation: '305 days milking + 60 days dry = ~365-day ideal annual calving interval.',
      },
      {
        id: '9-3-1-q8',
        question: 'Which major Nigerian Zebu beef breed is distinguished by deep pendulous dewlap, short horns, and heavy muscular compactness?',
        options: ['Sokoto Gudali', 'Holstein', 'Red Bororo', 'Muturu'],
        correctIndex: 0,
        explanation: 'Sokoto Gudali (Bokoloji) is widely regarded as Nigeria’s premier indigenous beef Zebu breed.',
      },
    ],
  },
  {
    topicId: '9-3-2',
    readMinutes: 8,
    definitions: [
      {
        term: 'Small Ruminants (Sheep & Goats)',
        definition:
          'Fast-maturing, low-capital ruminants thriving across savanna and forest households—reaching sexual maturity in ~6–9 months with ~150-day gestation and high twinning rates (especially West African Dwarf goats!).',
      },
      {
        term: 'Grazer (Sheep) vs Browser (Goat)',
        definition:
          'Behavioral feeding difference explaining why mixing sheep + goats utilizes pasture brilliantly: Sheep are GRAZERS cropping short ground grasses cleanly; Goats are selective BROWSERS standing on hind legs nibbling high shrub twigs, tree leaves, and bitter herbs!',
      },
      {
        term: 'Nigerian Breeds & Key Husbandry (Hoof Trimming, Footrot, Tethering, Castration)',
        definition:
          'Sheep: Balami (tall white), Uda (distinct black/brown front, white rear!), Yankasa (white with black eyes/ears/muzzle), WAD. Goats: Sahel, Red Sokoto (Maradi), West African Dwarf (WAD).',
      },
    ],
    bigIdea:
      'Put a sheep and a goat in the same overgrown bush paddock and watch natural complementarity: the SHEEP acts like a lawnmower trimming short grass low to the soil, while the GOAT stands up on two hind legs like a miniature giraffe nibbling woody shrub leaves! Remember the coat patterns of Nigeria’s big 3 northern sheep too: UDA wears a dramatic two-tone tuxedo (black/brown front half, clean white back half!); YANKASA is white with black patches around eyes/ears/muzzle; BALAMI is huge all-white with droopy ears and convex "Roman" nose!',
    sections: [
      {
        title: '1. Nigerian Sheep & Goat Breeds + Grazer vs Browser Contrast',
        paragraphs: [
          'Distinguish Nigeria’s indigenous small-ruminant breeds instantly in practicals and MCQs:',
        ],
        table: {
          headers: ['Species & Breed', 'Zone & Appearance', 'Distinctive Strength'],
          rows: [
            ['Uda Sheep', 'Sudan/Sahel North; unmistakable BLACK (or brown) front half + WHITE rear half!', 'Large carcass size; hardy long-distance pastoral treks'],
            ['Yankasa Sheep', 'Guinea/Sudan Savanna (most numerous); white coat with black eye rings, ear tips & muzzle', 'Fast growth, docile, thrives across broad Nigerian ecological zones'],
            ['Balami & WAD Sheep', 'Balami: tallest all-white Sahel ram with convex nose; WAD: compact southern dwarf', 'Balami prized for Sallah festival rams; WAD resists southern tsetse/worms'],
            ['Red Sokoto (Maradi) Goat', 'North-West Savanna; uniform deep mahogany-red short glossy coat', 'World-famous fine "Morocco leather" skins + high prolificacy'],
            ['West African Dwarf (WAD) & Sahel Goat', 'WAD: tiny short-legged forest goat; Sahel: tall, long-legged, speckled/white/pied dairy/meat goat', 'WAD survives southern humid tsetse + high twinning/triplets!'],
          ],
        },
      },
      {
        title: '2. Routine Small-Ruminant Care: Footrot, Hoof Trimming & Creep Feeding',
        paragraphs: [
          'Protect small ruminants from two humid-season killers—PPR ("Kata") and Footrot—plus smart breeding management:',
        ],
        bullets: [
          {
            label: 'Footrot & Hoof Trimming',
            detail: 'Muddy wet pens soften hooves allowing Dichelobacter bacteria to cause painful lameness (Footrot). Cure: trim overgrown curled hooves with secateurs, walk animals through a 5–10% Copper Sulphate or Zinc Sulphate footbath, and keep bedding dry!',
          },
          {
            label: 'Smart Flushing, Tethering & PPR Control',
            detail: 'Flush ewes/does 3 weeks before joining rams/bucks for higher twinning; never tether goats all day under scorching noon sun without water; vaccinate annually against PPR ("Kata") and deworm before and after rains!',
          },
        ],
      },
      {
        title: '3. Watch Out for Uda Coat Split & Goat Browsing Behaviour!',
        paragraphs: [
          'Keep these two classic small-ruminant exam traits handy:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Two-Tone Uda Sheep & "Browsing" Goats!',
          body: '• UDA SHEEP = Front half (head/chest/forelegs) is solid BLACK or BROWN; rear half (belly/hindquarters) is solid WHITE!\n• SHEEP = GRAZERS (prefer short grasses close to ground); GOATS = BROWSERS (prefer shrub leaves, cassava/leucaena foliage, and reject dirty trampled grass on the floor)!',
        },
      },
    ],
    examTraps: [
      'Sheep are GRAZERS (ground grass), while goats are fastidious BROWSERS (shrub leaves/tree twigs)—this is why goats refuse dirty feed fallen in mud!',
      'A male goat is a BUCK (or Billy), female is a DOE (or Nanny), and castrated male sheep OR goat is a WETHER.',
      'Hoof-trimming + Copper Sulphate (CuSO₄) footbath is the standard remedy for contagious Footrot in wet-season sheep and goats.',
    ],
    recap: [
      'Small ruminants (sheep and goats) mature early, require modest capital, twin frequently, and supply meat (mutton/chevon), milk, and premium hides.',
      'Sheep graze low pastures while goats browse woody shrubs—making mixed grazing efficient.',
      'Key Nigerian sheep breeds are Yankasa, Uda (half-black/half-white), Balami, and WAD; goat breeds are Red Sokoto, Sahel, and WAD.',
      'Annual PPR vaccination, routine deworming, dry elevated slotted floors, and CuSO₄ footbaths prevent major wet-season losses.',
    ],
    quiz: [
      {
        id: '9-3-2-q1',
        question: 'Which West African sheep breed is instantly recognizable by having a black or brown forequarter (front half) and a crisp white hindquarter (back half)?',
        options: ['Yankasa', 'Balami', 'Uda', 'West African Dwarf'],
        correctIndex: 2,
        explanation: 'The Uda breed displays its signature bicolour black/brown-and-white vertical split.',
      },
      {
        id: '9-3-2-q2',
        question: 'Why do goats and sheep complement each other well when grazed together on savanna shrub-grassland?',
        options: [
          'Goats eat grass roots while sheep climb trees',
          'Sheep act primarily as low GRAZERS cropping short grass, while goats act as selective BROWSERS feeding higher on tree/shrub leaves',
          'Both eat only dry maize grains',
          'Sheep protect goats from wolves',
        ],
        correctIndex: 1,
        explanation: 'Different feeding strata minimize direct feed competition while controlling woody bush regrowth.',
      },
      {
        id: '9-3-2-q3',
        question: 'What chemical footbath solution paired with careful hoof trimming is routinely used to treat contagious Footrot in lame wet-season sheep and goats?',
        options: [
          'Urea fertilizer',
          'Copper sulphate (5–10% CuSO₄) or Zinc sulphate solution',
          'Liquid nitrogen',
          'Cooking palm oil',
        ],
        correctIndex: 1,
        explanation: 'Paring away dead horn followed by Copper/Zinc sulphate footbaths kills anaerobic Dichelobacter pathogens.',
      },
      {
        id: '9-3-2-q4',
        question: 'Which southern Nigerian goat breed is compact, short-legged, exceptionally prolific (frequent twins/triplets), and naturally trypanotolerant?',
        options: [
          'Sahel goat',
          'West African Dwarf (WAD) goat',
          'Saanen goat',
          'Boer goat',
        ],
        correctIndex: 1,
        explanation: 'WAD goats thrive in humid tsetse-endemic rainforest zones and produce multiple births regularly.',
      },
      {
        id: '9-3-2-q5',
        question: 'Which Nigerian sheep breed is most numerous across Guinea and Sudan Savanna belts and typically appears white with dark patches around its eyes, ears, and muzzle?',
        options: ['Uda', 'Yankasa', 'Merino', 'Suffolk'],
        correctIndex: 1,
        explanation: 'Yankasa dominates central and northern Nigerian small-ruminant flocks.',
      },
      {
        id: '9-3-2-q6',
        question: 'Why do smallholders build elevated slatted wooden floors ("raised goat pens") in rainy southern Nigeria?',
        options: [
          'To hide goats from sunlight completely',
          'Droppings and urine fall safely beneath slats, keeping goats dry against Footrot, Pneumonia, and internal worm re-infection',
          'So goats can dig burrows underground',
          'To increase hoof rot',
        ],
        correctIndex: 1,
        explanation: 'Slatted raised pens keep feet dry and break contact with worm-egg-laden faeces.',
      },
      {
        id: '9-3-2-q7',
        question: 'What is the approximate gestation period shared by both Sheep (Ewes) and Goats (Does)?',
        options: ['31 days', '114 days', '150 days (~5 months)', '283 days'],
        correctIndex: 2,
        explanation: 'Small ruminants carry pregnancies for roughly 147–152 days (~5 months).',
      },
      {
        id: '9-3-2-q8',
        question: 'Which danger must a farmer prevent when "tethering" (tying) a goat out on roadside grass during the dry season?',
        options: [
          'Over-hydration',
          'Heatstroke, tangled neck strangulation, dog attacks, and lack of drinking water',
          'Rapid weight doubling in one afternoon',
          'Excessive wool growth',
        ],
        correctIndex: 1,
        explanation: 'Tethered goats need swivel chains, mid-day shade moves, and fresh water buckets to stay safe.',
      },
    ],
  },
  {
    topicId: '9-3-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Pig Production (Swine Husbandry)',
        definition:
          'Intensive or semi-intensive rearing of omnivorous monogastric pigs (Large White, Landrace, Duroc, Hampshire, West African Local) prized for exceptional prolificacy (8–14 piglets/farrowing, twice yearly!), rapid growth (~90–100 kg market weight in 6–7 months), and high dressing percentage (~70–75%!).',
      },
      {
        term: 'Iron Injection & Needle-Teeth Clipping (Piglet Week 1 Care)',
        definition:
          'Day 1–3 intensive piglet tasks: clip 8 sharp needle/milk teeth cleanly (prevents lacerating sow’s teats and littermates’ faces!), dip navel in iodine, clip tails/notch ears if marking, and inject 150–200 mg Iron-Dextran on Day 3 against concrete-pen anaemia.',
      },
      {
        term: 'Creep Feeding & Weaning (5–8 Weeks)',
        definition:
          'Offering tasty 20–22% CP pre-starter crumble inside a protected "creep corner" only piglets can enter starting Day 7–10, preparing their gut enzymes for smooth stress-free weaning at 6–8 weeks!',
      },
    ],
    bigIdea:
      'Compare a cow and a pig side by side: a cow produces 1 calf per year taking 283 days pregnancy and dresses ~52% meat; ONE Large White sow produces 10–12 piglets TWICE a year (114-day pregnancy!), grows piglets from 1.4 kg to 95 kg bacon weight in just 6 months, and converts waste brewers’ grain, cassava peels, and restaurant greens into ~72% edible carcass! Just respect three non-negotiables: 1) Guard rails + heat lamp at farrowing; 2) Clip sharp needle teeth + Day 3 Iron injection; 3) Zero raw-pork swill & strict footbath biosecurity against deadly African Swine Fever!',
    sections: [
      {
        title: '1. Major Commercial Pig Breeds & Biological Advantages',
        paragraphs: [
          'Distinguish exotic pig breeds by colour/ear traits alongside routine farrowing milestones:',
        ],
        table: {
          headers: ['Breed / Practice', 'Identifying Feature / Timing', 'Commercial Advantage'],
          rows: [
            ['Large White (Yorkshire)', 'All-white coat, ERECT upright ears, dished face', 'Top litter size (10–14), strong mothering ability, premier bacon breed'],
            ['Landrace', 'All-white long streamlined body, large DROOPING/lop ears covering eyes', 'Extra rib/loin bacon length; pairs with Large White for superstar F1 sows'],
            ['Duroc & Hampshire', 'Duroc: solid golden-red coat, drooping ears; Hampshire: black with crisp WHITE saddle/belt across shoulders!', 'Fast daily gain, rugged legs, dark-skinned sun resistance (Duroc)'],
            ['Week 1 Piglet Care', 'Day 1: warm dry creep, iodine navel, clip 8 needle teeth; Day 3: Iron-dextran injection', 'Stops udder mastitis bites, prevents fatal anaemia, halves crushing deaths'],
            ['Creep Feeding & Weaning', 'Creep mash Days 10–42; Weaning at ~6–8 weeks (move SOW away, leave piglets in familiar pen!)', 'Minimizes weaning shock and brings sow promptly back on heat within 5–7 days!'],
          ],
        },
      },
      {
        title: '2. Why Move the SOW Away at Weaning (Not the Piglets) & Boil Swill!',
        paragraphs: [
          'Two practical management rules separating top piggery managers from amateurs:',
        ],
        bullets: [
          {
            label: 'Weaning Rule: Move SOW Out, Keep Piglets In Familiar Pen!',
            detail: 'Mixing scared newly weaned piglets into strange pens triggers fighting, stress, and post-weaning diarrhoea—removing ONLY the sow lets piglets stay calm in familiar smells and feeders!',
          },
          {
            label: 'Strict Boiling of Kitchen/Restaurant Swill',
            detail: 'Feeding unboiled leftover hotel/market waste risks spreading lethal African Swine Fever (ASF) or Foot-and-Mouth virus directly into the herd—always boil swill thoroughly for 30+ minutes and ban raw pork scraps!',
          },
          {
            label: 'Boar Castration Before 3 Weeks',
            detail: 'Non-breeding males are castrated at 2–3 weeks ("Barrow") so older market pork stays free from unpleasant musky "boar taint" odour during cooking.',
          },
        ],
      },
      {
        title: '3. Watch Out for Large White vs Landrace Ears & Hampshire Belt!',
        paragraphs: [
          'Examiners test breed visual descriptions consistently:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Spot Three Pig Breeds in One Second!',
          body: '• LARGE WHITE: White skin + ERECT upright pointed ears.\n• LANDRACE: Long white body + DROOPING floppy ears overhanging eyes.\n• HAMPSHIRE: Black body wearing a crisp WHITE BELT wrapping shoulders & front legs.\n• DUROC: Solid RED/rusty-brown coat with drooping ears!',
        },
      },
    ],
    examTraps: [
      'A pig’s "Needle Teeth" (8 sharp black-tipped temporary canines/incisors at birth) are clipped—NOT pulled out by the root—purely to stop piglets biting the sow’s udder so she refuses to nurse!',
      'At weaning, move the SOW out to the dry-sow mating pen and leave the weaned PIGLETS inside their familiar farrowing pen for a few days to cut weaning stress.',
      'Dressing percentage (Carcass Weight ÷ Live Weight × 100) in pigs (~70–75%) is noticeably HIGHER than in cattle (~50–55%) because pigs have smaller digestive viscera and edible skin.',
    ],
    recap: [
      'Pigs excel in feed conversion, 114-day gestation, 10–12 piglet litters twice yearly, and ~72% dressing percentage.',
      'Key breeds include Large White (erect ears), Landrace (long white, lop ears), Duroc (red), and Hampshire (black with white belt).',
      'First-week care pairs farrowing guard rails, iodine navel dipping, needle-teeth clipping, and Day-3 Iron-dextran injection.',
      'Creep feeding eases 6–8 week weaning, while boiling swill and strict footbaths shield piggeries from African Swine Fever.',
    ],
    quiz: [
      {
        id: '9-3-3-q1',
        question: 'Which two white commercial pig breeds are easily told apart by ear posture: one having erect upright ears and the other having large drooping lop ears over its face?',
        options: [
          'Duroc (erect) vs Hampshire (lop)',
          'Large White (erect ears) vs Landrace (long body, large drooping ears)',
          'Berkshire vs White Fulani',
          'Muturu vs N’Dama',
        ],
        correctIndex: 1,
        explanation: 'Large White carries erect ears; Landrace carries characteristic forward-drooping lop ears.',
      },
      {
        id: '9-3-3-q2',
        question: 'Why must a piglet’s eight sharp "needle teeth" be clipped cleanly at the gumline on Day 1–2 after birth?',
        options: [
          'Piglets never grow permanent molars',
          'To stop sharp teeth from cutting the sow’s tender teats (causing her to jump up and crush piglets) and scarring siblings’ faces',
          'To prevent piglet anaemia',
          'To stop boar taint odour',
        ],
        correctIndex: 1,
        explanation: 'Lacerated teats make sows refuse nursing and become agitated, hurting litter survival.',
      },
      {
        id: '9-3-3-q3',
        question: 'At weaning (~6–8 weeks), what is the least stressful way to separate piglets from their mother?',
        options: [
          'Chase piglets into a brand-new dark pen mixed with strangers',
          'Remove the SOW from the farrowing pen while leaving piglets inside their familiar pen for several days',
          'Withhold all water for 48 hours',
          'Sell piglets on Day 7',
        ],
        correctIndex: 1,
        explanation: 'Keeping piglets in familiar surroundings avoids simultaneous environmental and maternal separation shock.',
      },
      {
        id: '9-3-3-q4',
        question: 'Which pig breed is black with a distinct white belt encircling its shoulders and front legs?',
        options: ['Duroc', 'Large White', 'Hampshire', 'Landrace'],
        correctIndex: 2,
        explanation: 'Hampshire’s black body with a white saddle/belt is unmistakable.',
      },
      {
        id: '9-3-3-q5',
        question: 'Why is pig "Dressing Percentage" (~70–75%) significantly higher than cattle (~50–55%)?',
        options: [
          'Pigs have huge four-chamber rumens',
          'Pigs possess a compact single stomach (less bulky gut fill) and their skin stays part of the dressed carcass',
          'Cattle bones weigh 90% of body mass',
          'Pigs drink no water',
        ],
        correctIndex: 1,
        explanation: 'Smaller non-ruminant guts and retained skin yield higher carcass-to-live-weight ratios.',
      },
      {
        id: '9-3-3-q6',
        question: 'Why must any kitchen or restaurant swill fed to pigs be boiled thoroughly first, avoiding raw meat scraps completely?',
        options: [
          'Raw bread turns into iron',
          'Boiling kills devastating contagious pig viruses—especially African Swine Fever (ASF) and Foot-and-Mouth Disease',
          'Pigs prefer soup at 100°C',
          'It creates aflatoxins',
        ],
        correctIndex: 1,
        explanation: 'ASF virus survives long periods in uncooked pork scraps, making raw swill a prime farm outbreak trigger.',
      },
      {
        id: '9-3-3-q7',
        question: 'What practice gives suckling piglets early access to high-protein starter feed from Day 10 inside a corner barred from the sow?',
        options: ['Flushing', 'Creep feeding', 'Steaming-up', 'Candling'],
        correctIndex: 1,
        explanation: 'Creep feeding supplements sow milk and trains piglet digestive enzymes ahead of weaning.',
      },
      {
        id: '9-3-3-q8',
        question: 'Why are non-breeding male piglets castrated around 2–3 weeks of age?',
        options: [
          'To make them grow horns faster',
          'To prevent aggressive fighting and eliminate unpleasant "boar taint" smell in adult pork meat',
          'To cure anaemia directly',
          'To convert them into sows',
        ],
        correctIndex: 1,
        explanation: 'Androstenone/skatole accumulation in intact mature boars produces strong odour when cooked.',
      },
    ],
  },
  {
    topicId: '9-3-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Rabbit Farming (Cuniculture)',
        definition:
          'Quiet backyard or commercial rearing of domestic rabbits (New Zealand White, Californian, Chinchilla, Dutch, Flemish Giant) in raised wire-mesh hutches—celebrated for low startup cost, 30–32 day gestation, zero odour, lean white meat, and forage + concentrate flexibility.',
      },
      {
        term: 'Snail Farming (Heliculture)',
        definition:
          'Low-capital rearing of Giant African Land Snails (Archachatina marginata — largest West African species, blunt shell tip; Achatina achatina; Achatina fulica) in moist shaded snaileries on loamy calcium-rich soil feeding on pawpaw, waterleaf, cocoyam leaves, and limestone/eggshell.',
      },
      {
        term: 'Unique Rabbit & Snail Reproductive Biology',
        definition:
          'Rabbits are INDUCED OVULATORS (release eggs only ~10 hours AFTER mating; always take the DOE to the BUCK’s cage for mating, never the reverse!); Snails are HERMAPHRODITES (each snail has male + female organs, yet cross-fertilization between two snails is still needed to lay fertile eggs!).',
      },
    ],
    bigIdea:
      'Want two low-capital, zero-noise, zero-odour livestock businesses that fit right behind a family home? Try Rabbits and Snails! Each hides ONE unforgettable biological trick WAEC loves testing: 1) In Rabbits, NEVER drop the Buck into the Doe’s hutch—she’s fiercely territorial and will bite him! Always carry the DOE into the BUCK’s hutch (and watch out for coprophagy!); 2) In Snails, every snail is a HERMAPHRODITE (male + female organs in one!), yet two snails still mate—plus keep snaileries damp, shaded, calcium-fed, and soldier-ant proof!',
    sections: [
      {
        title: '1. Comparing Rabbit Farming (Cuniculture) vs Snail Farming (Heliculture)',
        paragraphs: [
          'Master exact species/breeds, housing specs, feeding, and reproductive biology across both micro-livestock enterprises:',
        ],
        table: {
          headers: ['Feature', 'Rabbit Farming (Cuniculture)', 'Snail Farming (Heliculture)'],
          rows: [
            ['Premier Breeds / Species', 'New Zealand White, Californian (white + black ears/nose/feet!), Chinchilla, Flemish Giant', 'Archachatina marginata (blunt apex, fewer large eggs 5–15), Achatina achatina (sharp apex, 100–300 tiny eggs!)'],
            ['Housing Design', 'Raised wooden/wire-mesh hutches (~75 cm off ground); nesting box with dry grass added at Day 27!', 'Shaded trench/tyre/hutch snailery lined with 10–15 cm loose moist LOAM soil + water moat blocking soldier ants'],
            ['Feeding & Calcium', 'Pellets + wilted forage (Tridax procumbens, potato leaves, Aspilia) + clean water; coprophagy', 'Pawpaw fruit/leaves, banana, waterleaf, kitchen fruit peels + crushed eggshell/oyster shell/bone meal for shells!'],
            ['Handling & Reproduction', 'Induced ovulator (30–32 days); lift by SCRUFF + support rump—NEVER by ears!!', 'Hermaphrodite (needs partner cross-mating); aestivates (seals shell with epiphragm) if soil gets dry!'],
          ],
        },
      },
      {
        title: '2. Four Golden Handling & Breeding Rules in Rabbits & Snails',
        paragraphs: [
          'Prevent mortality and infertility by following these exact field rules:',
        ],
        bullets: [
          {
            label: '1. NEVER Lift a Rabbit by Its Long Ears!',
            detail: 'Ears carry delicate nerves and blood vessels supporting zero body weight—ALWAYS grasp the loose skin over the shoulders (scruff) with one hand while supporting the heavy hindquarters with your other hand!',
          },
          {
            label: '2. Take the Doe to the Buck’s Hutch (Never Buck to Doe!)',
            detail: 'A mature doe fiercely defends her own hutch and will attack or refuse a visiting buck; in the buck’s cage, mating completes cleanly in ~1–2 minutes before returning her quietly!',
          },
          {
            label: '3. Wilt Wet Morning Grass Before Feeding Rabbits',
            detail: 'Fresh wet dew-covered grass triggers lethal BLOAT/diarrhoea inside rabbit caeca—spread cut Tridax or Panicum in shade for a few hours to wilt slightly first!',
          },
          {
            label: '4. Snail Calcium & Soldier-Ant / Dryness Protection',
            detail: 'Insufficient limestone/eggshell produces fragile cracked snail shells; dry soil forces snails into dormant AESTIVATION (sealing shell mouth with calcified epiphragm), halting growth!',
          },
        ],
      },
      {
        title: '3. Archachatina marginata vs Achatina achatina & Induced Ovulation!',
        paragraphs: [
          'Verify two classic practical identification points:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Sharp Micro-Livestock Facts!',
          body: '• Archachatina marginata (Nigerian Giant Land Snail) has a BLUNT, rounded shell tip (apex) and lays fewer (5–15) large yellow-shelled eggs; Achatina achatina has a POINTED apex and lays 100–300 tiny eggs!\n• Why do rabbits NOT show a strict fixed 21-day heat cycle like cows? Rabbits are INDUCED OVULATORS—physical mating triggers LH release and ovulation ~10 hours later!',
        },
      },
    ],
    examTraps: [
      'Never lift a rabbit by its ears—support its hindquarters under the rump while holding the shoulder scruff securely.',
      'Always take the female Doe INTO the male Buck’s hutch for mating—putting the Buck into the Doe’s territory causes fighting and missed conception.',
      'Even though snails are Hermaphrodites (having both male and female organs), two snails still mate to cross-fertilize eggs; keep salt and chemical detergents completely away from snaileries!',
    ],
    recap: [
      'Rabbits (New Zealand White, Californian, Chinchilla) convert wilted forages + pellets cleanly into lean white meat with 31-day gestation.',
      'Does are induced ovulators taken to the buck’s hutch for mating and lifted safely by scruff + rump—never by the ears.',
      'Snail farming (Archachatina marginata) requires shaded moist loamy soil, plant leaves/fruits, supplemental calcium (eggshell/limestone), and ant-proof moats.',
      'Lack of moisture triggers snail aestivation while salt, harsh sun, and soldier ants prove lethal.',
    ],
    quiz: [
      {
        id: '9-3-4-q1',
        question: 'When breeding domestic rabbits, why should the female (Doe) ALWAYS be carried into the male’s (Buck’s) hutch rather than vice versa?',
        options: [
          'Bucks cannot walk out of cages',
          'Does are strongly territorial and often attack a strange buck inside their own hutch, preventing successful mating',
          'Does only ovulate inside pink boxes',
          'Bucks weigh less than kits',
        ],
        correctIndex: 1,
        explanation: 'Moving the doe to the buck’s neutral cage triggers swift mating without territorial aggression.',
      },
      {
        id: '9-3-4-q2',
        question: 'What is the ONLY anatomically safe method to lift and carry a live adult rabbit?',
        options: [
          'By holding firmly onto both long ears',
          'By grasping the loose scruff skin over the shoulders with one hand while supporting the hindquarters underneath with the other hand',
          'By the hind ankles upside down',
          'By the short tail alone',
        ],
        correctIndex: 1,
        explanation: 'Supporting the heavy hind legs prevents spinal injury while scruff grip prevents ear-cartilage tearing.',
      },
      {
        id: '9-3-4-q3',
        question: 'Why must freshly cut dewy green forage (like Tridax procumbens) be wilted slightly before feeding to hutch rabbits?',
        options: [
          'To add salt crystals',
          'Excessive surface dew and wet lush greenery cause rapid fermentation gas (bloat) and fatal enteritis/diarrhoea',
          'Rabbits hate fresh scent',
          'Sunlight increases fibre past 90%',
        ],
        correctIndex: 1,
        explanation: 'Wilting reduces bloat risk while preserving tender digestible nutrients.',
      },
      {
        id: '9-3-4-q4',
        question: 'Which mineral supplement is indispensable inside a snailery diet so growing giant land snails build thick uncracked shells?',
        options: [
          'Table salt (NaCl)',
          'Calcium sources such as crushed eggshells, oyster shell, bone meal, or agricultural limestone',
          'Urea granules',
          'Paraffin oil',
        ],
        correctIndex: 1,
        explanation: 'Snail shells consist largely of calcium carbonate; table salt (NaCl) dehydrates and kills snails rapidly!',
      },
      {
        id: '9-3-4-q5',
        question: 'What dormant survival state do snails enter when snailery soil dries out excessively during the Harmattan/dry season?',
        options: ['Coprophagy', 'Aestivation (sealing shell aperture with a white epiphragm)', 'Parturition', 'Ruminal bloat'],
        correctIndex: 1,
        explanation: 'Aestivation halts feeding, growth, and egg laying until moisture returns—avoided by regular gentle misting and shading.',
      },
      {
        id: '9-3-4-q6',
        question: 'Which physical shell feature helps distinguish Nigeria’s biggest native edible snail Archachatina marginata from Achatina achatina?',
        options: [
          'Archachatina marginata has a blunt, rounded apex (tip) and lays larger fewer eggs (~5–15)',
          'Achatina achatina has zero shell',
          'Archachatina marginata lives underwater like tilapia',
          'Both have identical needle-sharp tips',
        ],
        correctIndex: 0,
        explanation: 'Marginata’s broad bulbous blunt apex contrasts clearly with Achatina’s tapered pointed apex.',
      },
      {
        id: '9-3-4-q7',
        question: 'Which lethal predator most frequently wipes out unprotected snaileries overnight unless surrounded by an oil/water moat channel?',
        options: ['Pigeons', 'Soldier ants (Driver ants)', 'Earthworms', 'Butterflies'],
        correctIndex: 1,
        explanation: 'Swarms of carnivorous driver ants devour soft snail flesh quickly unless blocked by water/spent-oil moat channels.',
      },
      {
        id: '9-3-4-q8',
        question: 'What biological reproductive term describes rabbits releasing ova only after the physical stimulus of mating?',
        options: ['Seasonal mono-oestrus', 'Induced ovulation', 'Parthenogenesis', 'Hermaphroditism'],
        correctIndex: 1,
        explanation: 'Unlike spontaneous-ovulating cows, rabbits are induced ovulators (~10 hours post-coitus).',
      },
    ],
  },
  {
    topicId: '9-3-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Primary & Secondary Livestock Products',
        definition:
          'Food & textile outputs harvested from farm animals: Meat (beef, pork, mutton, chevon, poultry, rabbit), Milk & Dairy (cheese, butter, yoghurt, ghee), Eggs (shell eggs, egg powder), Hides & Skins (leather!), Wool/Hair, Honey/Beeswax, Manure & Bone/Blood meal byproducts.',
      },
      {
        term: 'Pasteurization (Milk Safety)',
        definition:
          'Controlled heating of raw milk to kill dangerous pathogens (Mycobacterium bovis, Brucella, Salmonella) without ruining flavour or boiling off nutrients—chiefly HTST (72°C for 15 seconds!) or LTLT Holder method (63°C for 30 minutes), followed by rapid chilling!',
      },
      {
        term: 'Hide & Skin Processing (Flaying → Curing → Tanning)',
        definition:
          'Flaying peels skin off slaughtered carcasses cleanly without knife holes/scores; Curing preserves raw hides against bacterial rot via Wet Salting or Frame Shade-Drying; Tanning converts putrescible protein hides chemically into supple rot-proof leather!',
      },
    ],
    bigIdea:
      'Why does one cow hide from Kano sell for top foreign exchange in Italian shoe factories while another rots uselessly at a local abattoir? Three culprits ruin raw hides: 1) Tick bite scars & hot-iron branding marks stamped right across the best rump leather!; 2) Sloppy "knife scores" (slashing holes during flaying); 3) Leaving wet bloody hides folded in sun without rapid SALT CURING or shaded suspension drying! Learn exact milk Pasteurization specs (72°C × 15 sec vs 63°C × 30 min) and clean abattoir meat handling too!',
    sections: [
      {
        title: '1. Processing & Preservation of Milk, Meat, Eggs & Leather Hides',
        paragraphs: [
          'Connect every livestock product to its exact industrial processing steps and quality defects:',
        ],
        table: {
          headers: ['Product', 'Key Processing / Grading Step', 'Quality Threat & Remedy'],
          rows: [
            ['Fresh Milk', 'Cooling (4°C) → Clarification → Pasteurization (72°C/15s or 63°C/30m) → Homogenization', 'Sours via Lactobacillus; transmits TB/Brucellosis if raw → Pasteurize & chill fast'],
            ['Meat (Abattoir)', 'Ante-mortem check → Humane stunning/slaughter → Bleeding → Flaying → Evisceration → Post-mortem vet inspection', 'Poor bleeding leaves dark bacteria-prone meat; age/hang beef safely or freeze (−18°C), smoke, cure/biltong'],
            ['Shell Eggs', 'Dry wipe (avoid washing away protective bloom cuticle!), Candling, Grading by weight/shell, Store 10–13°C blunt end UP', 'Washing removes waxy cuticle admitting Salmonella; store point-down (air cell up!)'],
            ['Hides (Cattle) & Skins (Goats/Sheep)', 'Clean Flaying → Defleshing/Washing → Curing (Salting/Frame-drying) → Tanning into Leather', 'Hot-iron brands on rump, tick bites, & careless butcher knife cuts downgrade value!'],
          ],
        },
      },
      {
        title: '2. Why Store Shell Eggs With the BLUNT End UP (Pointed End Down)?',
        paragraphs: [
          'Two sharp Livestock Product practical questions explained simply:',
        ],
        bullets: [
          {
            label: 'Blunt End Up Preserves Freshness!',
            detail: 'The egg’s Air Cell sits inside the broad BLUNT end; storing trays blunt-end-up keeps the air cell safely at the top above heavy yolk, preventing the chalaza cords from stretching or yolk sticking to shell membranes!',
          },
          {
            label: 'Why Avoid Soaking Dirty Eggs in Cold Water?',
            detail: 'A freshly laid egg is coated with a natural invisible protein cuticle ("bloom") sealing ~7,000 microscopic shell pores. Scrubbing in water washes away the bloom and sucks surface bacteria inward into the albumen!',
          },
          {
            label: 'Hide vs Skin Distinction in Leather Trade',
            detail: '"Hides" come from large animals (cattle, camels, horses); "Skins" come from smaller animals (goats, sheep, pigs, rabbits)!',
          },
        ],
      },
      {
        title: '3. Watch Out for HTST vs LTLT Pasteurization & Why Complete Bleeding Matters!',
        paragraphs: [
          'Check these exact temperatures and slaughter standards:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Pasteurization (72°C/15s) ≠ UHT Sterilization (135°C)!',
          body: '• PASTEURIZATION kills pathogenic vegetative bacteria while preserving natural milk flavour (requires refrigeration!): LTLT = 63°C for 30 min; HTST = 72°C for 15 sec!\n• UHT (Ultra-High Temperature = ~135–140°C for 2–4 sec) kills even heat-resistant spores so boxed milk sits unrefrigerated for months!\n• Thorough BLEEDING during slaughter drains residual blood—leaving blood inside meat ruins shelf life because iron-rich blood accelerates bacterial putrefaction!',
        },
      },
    ],
    examTraps: [
      'Raw leather comes from large animals as "Hides" (cattle) and small animals as "Skins" (goats/sheep/rabbits)—never swap those trade names.',
      'Eggs must sit inside cartons with the BROAD BLUNT end pointing UPWARD (pointed tip down) so the air cell remains centered and yolk stays suspended.',
      'Hot-iron cattle branding should be applied sparingly ONLY on the lower thigh/cheek—NEVER across the wide prime rump/back leather!',
    ],
    recap: [
      'Livestock yields nutrient-rich meat, dairy, eggs, leather hides/skins, wool, honey, manure, and bone/blood meals.',
      'Pasteurizing milk (72°C/15s or 63°C/30m) eliminates TB and Brucellosis safely without boiling away quality.',
      'Clean egg handling retains natural bloom cuticle and stores eggs blunt-end-up in cool clean trays.',
      'Careful flaying without knife cuts, tick control, proper branding, salt/frame curing, and tanning maximize export leather value.',
    ],
    quiz: [
      {
        id: '9-3-5-q1',
        question: 'What temperature and holding duration define High-Temperature Short-Time (HTST) Milk Pasteurization?',
        options: [
          '37°C for 60 minutes',
          '72°C for 15 seconds followed by rapid cooling',
          '100°C boiling for 2 hours',
          '4°C for 24 hours',
        ],
        correctIndex: 1,
        explanation: 'HTST (72°C for 15 s) or LTLT (63°C for 30 min) kills pathogens safely while preserving milk taste.',
      },
      {
        id: '9-3-5-q2',
        question: 'How should fresh chicken eggs be positioned inside paper/plastic egg trays to keep yolks centered and maintain shelf freshness?',
        options: [
          'Pointed end upward',
          'Broad blunt end upward (pointed end downward) so the air cell remains on top',
          'Rolling loosely on bare concrete',
          'Submerged inside cold soapy water',
        ],
        correctIndex: 1,
        explanation: 'Placing the blunt air-cell end up stabilizes internal membranes and slows moisture/CO₂ loss.',
      },
      {
        id: '9-3-5-q3',
        question: 'In international leather terminology, what distinguishes a "Hide" from a "Skin"?',
        options: [
          'Hides come from large livestock like cattle, whereas skins come from smaller animals like goats, sheep, and rabbits',
          'Hides come from chickens; skins come from whales',
          'Skins cannot be tanned',
          'Both describe cow milk fat',
        ],
        correctIndex: 0,
        explanation: 'Large thick pelts are Hides; smaller finer pelts are Skins.',
      },
      {
        id: '9-3-5-q4',
        question: 'Why is thorough bleeding immediately after stunning/slaughter critical for carcass meat quality and shelf life?',
        options: [
          'Blood makes steak too tender',
          'Blood provides an ideal nutrient-rich medium for rapid bacterial spoilage and causes ugly dark discolouration',
          'Bleeding removes bone calcium',
          'It eliminates protein completely',
        ],
        correctIndex: 1,
        explanation: 'Proper exsanguination produces bright attractive meat that resists rapid putrefaction.',
      },
      {
        id: '9-3-5-q5',
        question: 'Which farm management and abattoir faults severely slash the export grade of Nigerian cattle hides?',
        options: [
          'Early disbudding and cool curing',
          'Tick bite scars, barbed-wire scratches, hot-iron brands across the prime back/rump, and butcher knife cuts ("scores") during flaying',
          'Salt curing in shade',
          'Regular dipping',
        ],
        correctIndex: 1,
        explanation: 'Mechanical punctures, tick lesions, and careless flaying ruin finished leather grain.',
      },
      {
        id: '9-3-5-q6',
        question: 'Why should commercial egg producers dry-clean light smudges rather than soaking shell eggs in buckets of cold water?',
        options: [
          'Water softens calcium instantly into sponge',
          'Soaking washes away the natural protective bloom cuticle and draws surface bacteria into shell pores',
          'Eggs float upward and crack',
          'Water turns albumen bright green',
        ],
        correctIndex: 1,
        explanation: 'Preserving the invisible bloom cuticle blocks microbial penetration.',
      },
      {
        id: '9-3-5-q7',
        question: 'What chemical process converts raw salted hides permanently into flexible, non-rotting durable leather?',
        options: ['Flaying', 'Tanning (using vegetable tannins or chromium salts)', 'Pasteurization', 'Candling'],
        correctIndex: 1,
        explanation: 'Tanning cross-links collagen fibres so wet hides resist microbial decay and stiffening.',
      },
      {
        id: '9-3-5-q8',
        question: 'What dairy processing step breaks milk fat globules into tiny uniform droplets so cream no longer separates to the top of bottled milk?',
        options: ['Flaying', 'Homogenization', 'Rumination', 'Tethering'],
        correctIndex: 1,
        explanation: 'High-pressure homogenization disperses butterfat evenly throughout milk.',
      },
    ],
  },
  {
    topicId: '9-3-6',
    readMinutes: 9,
    definitions: [
      {
        term: 'Livestock Marketing',
        definition:
          'All commercial processes transferring live animals and processed animal products (meat, milk, eggs, hides) from farm gates through assembly, transport, grading, cold storage, and pricing to final consumers profitably.',
      },
      {
        term: 'Pricing Basis (Live Weight vs Dressed Carcass vs Tray/Litre)',
        definition:
          'Transparent objective trading using calibrated weighbridges (₦/kg live weight or dressed carcass weight), egg-size grades (jumbo/large/medium/pullet crates), and butterfat-tested milk litres—replacing speculative visual "eyeball bargaining"!',
      },
      {
        term: 'Cold-Chain & Abattoir Infrastructure',
        definition:
          'Temperature-controlled transport, chilled meat vans, blast freezers, and clean mechanized abattoirs preventing deadly food poisoning and physical weight shrinkage during long North-to-South livestock haulage.',
      },
    ],
    bigIdea:
      'Think about how cattle still travel thousands of kilometres from Maiduguri or Sokoto down to Lagos: packed standing inside open wooden lorries for 3 days without water! By arrival, cows lose 10–15% body weight ("shrinkage"), suffer bruised dark meat, break legs, and carry exorbitant middleman taxes! Now imagine modern Livestock Marketing: slaughter cattle cleanly in modernized northern abattoirs with cold-chain refrigerated vans (chilled/frozen beef!), pay farmers transparently per KILOGRAM on calibrated scales, and form poultry/dairy cooperatives selling straight to supermarkets!',
    sections: [
      {
        title: '1. Live Animal Haulage vs Chilled Meat Chains & Grading Standards',
        paragraphs: [
          'Evaluate marketing channels, seasonal demand peaks, and modernizing reforms across Nigeria’s livestock sector:',
        ],
        table: {
          headers: ['Marketing Component', 'Traditional Bottleneck', 'Modern Scientific Solution'],
          rows: [
            ['Price Determination', 'Visual "eyeball" guessing by local brokers favoring middlemen', 'Calibrated weighbridges (₦/kg live or dressed weight) + standardized egg crates'],
            ['Long-Distance Transport', 'Trekking or overcrowded open lorries causing bruising, weight shrinkage & death', 'Slaughtering near production zones + refrigerated cold-chain vans + ventilated padded trailers'],
            ['Seasonal Demand Planning', 'Random unscheduled batching causing gluts or missing festival spikes', 'Time broiler/ram finishing directly for Ramadan/Eid-el-Kabir, Easter, & Christmas demand peaks!'],
            ['Egg & Meat Grading', 'Mixing cracked/tiny eggs with large eggs in dirty trays', 'Clean candle-graded cartons sorted by weight class (Pullet, Medium, Large, Jumbo)'],
          ],
        },
      },
      {
        title: '2. Special Challenges of Perishable Animal Products vs Crops',
        paragraphs: [
          'Explain why meat, fresh milk, and eggs demand faster marketing logistics than dry maize or yam:',
        ],
        bullets: [
          {
            label: 'Extreme Perishability & Food-Safety Liability',
            detail: 'Warm tropical temperatures spoil unchilled raw milk within 4–6 hours and fresh beef within a day! Unlike dry grain stored 12 months in jute bags, animal proteins demand instant cold-chain, smoking, or processing.',
          },
          {
            label: 'Multi-Taxation, Touts ("Laada" / Illegal Checkpoints) & Shrinkage',
            detail: 'Multiple unreceipted highway levies and market-union fees along interstate cattle corridors inflate urban beef prices sharply without rewarding rural herders.',
          },
          {
            label: 'Digital & Cooperative Direct Marketing',
            detail: 'Poultry/dairy cooperatives pool cold storage trucks, brand packaged cuts cleanly (NAFDAC-registered frozen chicken/yoghurt), and supply hotels/processors via forward off-take contracts.',
          },
        ],
      },
      {
        title: '3. Notice How Festival Timing & Weighing Scales Boost Livestock Profit!',
        paragraphs: [
          'Two practical agribusiness decisions tested consistently in Livestock Economics:',
        ],
        callout: {
          kind: 'example',
          title: 'Calendar Planning + Live-Weight Shrinkage Prevention',
          body: '• Smart ram/broiler managers calculate backwards! Since broilers take ~6–7 weeks to hit 2.2 kg, place Day-Old Chicks 7 weeks BEFORE Christmas or Sallah so birds hit peak live weight right when festive demand peaks!\n• Hauling live cattle 1,000 km causes 8–15% stress shrinkage; transporting chilled boned carcasses in refrigerated trucks cuts transport weight and bruising waste by over 40%!',
        },
      },
    ],
    examTraps: [
      '"Shrinkage" in livestock marketing specifically means loss of live animal body weight (water, gut fill, tissue) during stressful long-distance transport and holding before slaughter.',
      'Shipping chilled/frozen dressed meat from cattle-rich savannas instead of crowded live lorries eliminates transit deaths, bruising, and double-weight haulage of hooves/horns/guts.',
      'Milk and meat are far MORE perishable than cereal grains—making reliable cold-chain electricity and processing (yoghurt, cheese, smoked meat, frozen cuts) essential.',
    ],
    recap: [
      'Livestock marketing transfers live animals and meat, milk, eggs, and hides profitably through assembly, grading, cold transport, processing, and retail.',
      'Weighbridge pricing (₦/kg) and standardized egg grading protect farmers from opaque middleman guesswork.',
      'Long live-animal haulage causes costly weight shrinkage, bruising, and highway levy inflation—solved by regional abattoirs and refrigerated cold chains.',
      'Timing batches to festive peaks alongside cooperative branding and processing unlocks steady livestock profitability.',
    ],
    quiz: [
      {
        id: '9-3-6-q1',
        question: 'What does "Shrinkage" refer to during long-distance transport of live cattle or goats to urban markets?',
        options: [
          'Shrinking wooden crates',
          'Loss of animal live body weight caused by stress, dehydration, and fasting during transit',
          'Sudden horn growth',
          'Increasing egg size',
        ],
        correctIndex: 1,
        explanation: 'Stressful multi-day truck haulage drains up to 10–15% of live market weight.',
      },
      {
        id: '9-3-6-q2',
        question: 'Why is slaughtering cattle inside modern northern abattoirs and transporting chilled beef southward in refrigerated vans economically superior to hauling live cattle in open lorries?',
        options: [
          'Refrigerated vans hold fewer kilos than hooves/bones',
          'It prevents animal transit deaths/bruising/shrinkage while cutting wasted transport weight (excluding inedible gut fill and waste) under hygienic cold-chain safety',
          'Consumers prefer bruised live cows',
          'Chilled meat spoils faster than wet blood',
        ],
        correctIndex: 1,
        explanation: 'Shipping dressed chilled carcasses reduces freight mass, eliminates animal suffering, and preserves tender quality.',
      },
      {
        id: '9-3-6-q3',
        question: 'How does replacing traditional visual "eyeball estimation" with calibrated weighbridges (₦/kg) improve cattle and pig marketing?',
        options: [
          'It makes pigs heavier instantly',
          'It ensures objective, transparent payment strictly matched to actual carcass/live mass, curbing middleman cheating',
          'It stops cows from eating grass',
          'It eliminates abattoirs',
        ],
        correctIndex: 1,
        explanation: 'Objective scale weights reward farmers who invest in better genetics and balanced feeds.',
      },
      {
        id: '9-3-6-q4',
        question: 'To target peak festive demand for 2.2 kg broilers around December 22, roughly when should a commercial farmer place Day-Old Broiler Chicks (7-week grow-out)?',
        options: [
          'December 15',
          'Early November (~7 weeks prior)',
          'July 1',
          'January 5',
        ],
        correctIndex: 1,
        explanation: 'Working backward 49 days (7 weeks) ensures birds hit market target weight right before Christmas rush without costly extra maintenance feeding.',
      },
      {
        id: '9-3-6-q5',
        question: 'Which physical defect lowers fresh egg crate grade even when eggs are freshly laid and large?',
        options: [
          'Clean brown shells',
          'Hairline shell cracks, dried faecal stains, or blood spots detected during candling',
          'Blunt-end-up placement',
          'Uniform size sorting',
        ],
        correctIndex: 1,
        explanation: 'Dirty or cracked shells allow bacterial entry and spoil entire retail trays rapidly.',
      },
      {
        id: '9-3-6-q6',
        question: 'Why does raw unchilled cow milk require far faster farm-to-market collection or processing than dry maize?',
        options: [
          'Maize rots within 3 hours',
          'High moisture, lactose, and protein allow bacteria to sour raw milk within hours at tropical temperatures unless chilled or pasteurized/fermented',
          'Milk is heavier than concrete',
          'Consumers refuse drinking milk in cities',
        ],
        correctIndex: 1,
        explanation: 'Extreme perishability makes collection chillers and processing into yoghurt/cheese/butter essential.',
      },
      {
        id: '9-3-6-q7',
        question: 'How do Poultry or Dairy Farmers’ Cooperatives strengthen smallholder marketing bargaining power?',
        options: [
          'By dumping eggs in rivers',
          'By pooling harvests to run shared cold trucks, grade/brand NAFDAC-approved cartons, and negotiate bulk contracts with hotels and supermarkets',
          'By banning weighing scales',
          'By raising middleman fees',
        ],
        correctIndex: 1,
        explanation: 'Collective scale lowers cold-chain freight costs and cuts out predatory intermediaries.',
      },
      {
        id: '9-3-6-q8',
        question: 'Which marketing factor inflates urban meat retail prices needlessly without benefiting rural livestock keepers?',
        options: [
          'Good paved expressways',
          'Excessive speculative middlemen rings and multiple illegal roadside levies along livestock transit routes',
          'Direct farm-to-supermarket contracts',
          'Solar cold rooms',
        ],
        correctIndex: 1,
        explanation: 'Multiple informal tolling layers widen price spreads between herder and urban buyer.',
      },
    ],
  },
];
