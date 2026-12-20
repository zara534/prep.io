import { LessonEnrichment } from './chemEnrichSs1';

export const LIVESTOCK_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '9-2-0': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Pearson Square Ration Formulation (WAEC Must-Know Calculation!)',
        paragraphs: [
          'The **Pearson Square Method** is the #1 calculation in **WAEC Animal Husbandry (Livestock Farming)**! It calculates exact mixing proportions of **two feed ingredients** (one high-protein concentrate like **soybean meal or fish meal**, one energy cereal like **maize**) to hit a target Crude Protein (**CP%**) for broilers, layers, pigs, or fish!',
        ],
        equation: 'Parts of A = |Target − %B|   |   Parts of B = |%A − Target|   |   % A = (Parts A / Total Parts) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Pearson Square Problem (100 kg Poultry Ration)',
          body: 'Problem: Formulate **100 kg** of **18% CP Layer Mash** using **Maize (9% CP)** and **Soybean Meal (45% CP)**.\n\nStep 1 (Set up Pearson Square — subtract DIAGONALLY, ignore minus sign!):\n• **Maize (9%)** ↘ `|45 − 18| =` **27 parts Maize**\n• Target = **18% CP**\n• **Soybean Meal (45%)** ↗ `|18 − 9| =` **9 parts Soybean Meal**\n\nStep 2 (Total parts): 27 + 9 = **36 parts**.\nStep 3 (Exact kg in 100 kg bag):\n• Maize = (27 ÷ 36) × 100 = **75 kg**\n• Soybean Meal = (9 ÷ 36) × 100 = **25 kg**\nStep 4 (Check!): (0.75 × 9) + (0.25 × 45) = 6.75 + 11.25 = **18.0% CP ✓**!',
        },
      },
    ],
    examTraps: [
      'Always **double-check** your Pearson Square! The **Target % MUST sit strictly between** the two ingredient percentages, and your weighted check `(fracA × %A) + (fracB × %B)` must equal the exact target!',
    ],
  },
  '9-2-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Feed Classifications, Ration Types & Silage vs Hay Scheme',
        paragraphs: [
          'Distinguish **Maintenance Ration** (keeps resting animal alive with *zero* weight loss or gain) from **Production Ration** (extra nutrients for **growth, milk, eggs, pregnancy, or work**), **Flushing** (extra rich feed before mating to boost ovulation/twins in ewes & sows), and **Steaming-Up** (high-energy feed during the last 6–8 weeks of pregnancy for heavy milk yield and vigorous calves!).',
        ],
        equation: 'Total Ration = Maintenance + Production   |   Dry Matter Basis: Silage (~30–35% DM) vs Hay (~85% DM)',
        table: {
          headers: ['Forage / Feed Conservation', 'Method', 'Key Exam Fact'],
          rows: [
            ['**Hay**', 'Sun-dried cut grass/legume (< 15% moisture)', 'Easy to store; retains nutrients if cut at **early flowering**'],
            ['**Silage**', 'Anaerobic **lactic acid fermentation** in airtight pit/silo', 'Moist, succulent, sweet-acid smell; preserves wet-season grass!'],
            ['**Straw**', 'Dry crop residue *after* grain harvest', 'Very high fibre, LOW protein (mainly bedding / bulk maintenance)'],
            ['**Anti-Nutritional Traps**', 'Raw cassava (**HCN cyanide**); raw soybean (**trypsin inhibitor**); cottonseed (**gossypol**)', 'Fix by **soaking/drying/boiling/toasting** before feeding!'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Calculation: Feed Cost per kg of Meat',
          body: 'Problem: Broilers eat **4.2 kg** of feed to gain **2.0 kg** live weight. If feed costs **₦900/kg**, calculate FCR and feed cost per kg of meat.\n• FCR = 4.2 ÷ 2.0 = **2.10**.\n• Feed cost per kg gain = FCR × Cost/kg feed = 2.10 × ₦900 = **₦1,890/kg meat**.',
        },
      },
    ],
    examTraps: [
      'A **silo** must be packed tightly and **sealed airtight** to allow *anaerobic* lactic acid bacteria to lower pH — if oxygen leaks in, mould spoils the silage!',
    ],
  },
  '9-2-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Floor-Space Standards, Orientation & Poultry Housing Comparison',
        paragraphs: [
          'In hot humid West Africa, always orient livestock houses **East–West** (long walls facing North & South!) so harsh rising/setting sun does NOT roast animals through open mesh windows! Leave a **footbath** filled with disinfectant at every entrance for strict biosecurity.',
        ],
        equation: 'Tropical House Orientation = Long axis EAST–WEST   |   Broiler Deep Litter ≈ 8–10 birds/m²   |   Layers ≈ 4–5 birds/m²',
        table: {
          headers: ['Poultry System', 'Major Advantage', 'Major Disadvantage'],
          rows: [
            ['**Deep Litter** (wood shavings 8–12 cm)', 'Lower startup cost; birds exercise naturally; builds rich manure', 'High **coccidiosis** risk if litter gets damp/caked; dirty eggs'],
            ['**Battery Cage** (wire tiers)', 'Clean eggs; zero litter; stops pecking/cannibalism; easy cull tracking', 'High capital cost; **cage-layer fatigue** if Ca/exercise low'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Calculation: Deep-Litter Poultry House Capacity',
          body: 'Problem: A poultry house measures **15 m × 8 m**. How many adult laying hens (deep litter, **5 birds/m²**) OR broilers (at **10 birds/m²**) can it hold safely without overcrowding?\nFloor Area = 15 × 8 = **120 m²**.\n• Adult Layers: 120 × 5 = **600 layers**\n• Finish-weight Broilers: 120 × 10 = **1,200 broilers**\n(Overcrowding spikes ammonia fumes, heat stress, wet litter, and pecking outbreaks!)',
        },
      },
    ],
    examTraps: [
      'Prefer dry **wood shavings** over **fine sawdust** for deep litter — chicks swallow dusty sawdust, causing crop impaction & respiratory irritation!',
    ],
  },
  '9-2-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Grass–Legume Pasture Species, Stocking Rate & Grazing Math',
        paragraphs: [
          'The best tropical pastures mix **high-energy Grasses** (*Panicum maximum* Guinea grass, *Pennisetum purpureum* Elephant grass, *Cynodon* Giant star grass) with **nitrogen-fixing Legumes** (*Stylosanthes*, *Centrosema*, *Pueraria*, *Leucaena*) whose root nodules (*Rhizobium*) boost pasture protein and cut synthetic fertilizer costs!',
        ],
        equation: 'Stocking Rate = Total Animals / Pasture Area (ha)   |   Rotational Grazing = Break parasites + Allow regrowth',
        callout: {
          kind: 'example',
          title: 'Worked Exam Calculation: Carrying Capacity vs Overgrazing',
          body: 'Problem: A **12-hectare** savanna paddock has a safe **carrying capacity of 2 cattle/ha**. A herdsman grazes **36 cattle** on it continuously.\n• Actual Stocking Rate = 36 ÷ 12 = **3 cattle/ha**.\n• Safe Limit = 2 × 12 = **24 cattle max**.\nResult: Pasture is **overstocked by 12 cattle (50%)**, triggering **overgrazing**, soil compaction, bare-earth erosion, and weed invasion (*Chromolaena* / thorny shrubs)!',
        },
      },
    ],
    examTraps: [
      '**Zero-grazing (cut-and-carry)** keeps animals indoors and brings fresh chopped grass to them — prevents trampling, cuts tick/worm exposure, and saves dung for crops!',
    ],
  },
  '9-2-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Biosecurity, Quarantine vs Isolation & Drug Administration Routes',
        paragraphs: [
          'Every WAEC Animal Health essay distinguishes **Quarantine** (holding *newly purchased / healthy-looking* animals away from the herd until incubation period clears — e.g. 2–4 weeks) from **Isolation** (separating *already sick* animals to stop disease spread) and **Vaccination** (preventing disease via immunity — *before* outbreak, never as a cure!).',
        ],
        equation: 'Quarantine = New arrivals (healthy)   |   Isolation = Sick animals   |   Vaccines = Prevent (cold chain, no chlorine/antibiotics!)',
        table: {
          headers: ['Drug / Vaccine Route', 'Typical Site / Method', 'Common Farm Example'],
          rows: [
            ['**Oral (Drinking water)**', 'Chlorine-free water (fasted 1–2 hrs prior)', 'La Sota / Gumboro live vaccines, dewormers'],
            ['**Ocular / Eye drop**', '1 drop onto open eye (mucosal immunity)', 'Day 7 Newcastle / HB1 primer'],
            ['**Wing-web stab**', 'Twin-needle fork into featherless wing flap', '**Fowl Pox** vaccine (Week 6 — check “take” scab!)'],
            ['**Intramuscular (IM)**', 'Deep thigh / breast / neck muscle', 'Antibiotics, **Komarov** / killed ND booster'],
            ['**Subcutaneous (SC)**', 'Loose skin fold behind neck/shoulder', '**Marek’s** Day 1, Ivermectin'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: 5 Rules for Handling Live Viral Vaccines',
          body: '1. Maintain **cold chain (2–8 °C)** on ice packs from vet shop to farm.\n2. Use **chlorine-free, metal-free clean water** (add powdered skim milk as stabilizer if tap water suspected!).\n3. Do **NOT give antibiotics** on the same day as live vaccines.\n4. Give **anti-stress multivitamins** before/after vaccination.\n5. Burn or bury empty live-vaccine vials safely — never toss into open drains!',
        },
      },
    ],
    examTraps: [
      'Remember **tap water chlorine kills live viral vaccines** (Newcastle/Gumboro) within minutes — use clean borehole/rainwater or boil-and-cool / skim-milk buffer!',
    ],
  },
  '9-2-5': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Complete Viral, Bacterial, Protozoan & Parasite Reference Matrix',
        paragraphs: [
          'WAEC asks **Cause (Pathogen) → Mode of Transmission → Key Symptoms → Prevention/Control** for every major tropical livestock disease. Know **zoonotic** diseases (can jump from animals to humans — **Anthrax, Brucellosis, Rabies, Bovine TB**)!',
        ],
        equation: 'NEVER open an Anthrax carcass (spores persist 50+ yrs in soil!) — burn deep or bury 2 m in quicklime!',
        table: {
          headers: ['Disease', 'Pathogen / Vector', 'Signature Symptom', 'Control'],
          rows: [
            ['**Newcastle Disease (ND)**', 'Virus (aerosol/droppings)', 'Twisted neck (*torticollis*), greenish diarrhoea, high death', 'Vaccinate (HB1/La Sota/Komarov)'],
            ['**Gumboro (IBD)**', 'Virus (destroys bursa)', 'Chicks 3–6 wks, white watery diarrhoea, ruffled feathers', 'Vaccinate Wk 2 & Wk 4 + hygiene'],
            ['**Foot & Mouth (FMD)**', 'Virus (cattle/sheep/pigs)', 'Blisters in mouth/hooves, drooling, lameness', 'Quarantine, movement ban, vaccine'],
            ['**African Swine Fever (ASF)**', 'Virus (soft ticks/swill)', 'High fever, purple skin blotches, **~100% death**', '**NO vaccine/cure!** Strict biosecurity & cull'],
            ['**Coccidiosis**', 'Protozoan (*Eimeria*)', '**Bloody droppings**, pale comb on wet litter', 'Coccidiostats (amprolium) + **dry litter**'],
            ['**Trypanosomiasis (Nagana)**', 'Protozoan / **Tsetse fly**', 'Emaciation, fever, anaemia, sleeping posture', 'Tsetse traps, **N’Dama/Muturu**, drugs'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Endoparasite Intermediate Hosts (MCQ Gold!)',
          body: '• **Liver Fluke (*Fasciola gigantica*)** → Intermediate host: **Freshwater Snail (*Lymnaea*)**! (Drain swampy pastures!)\n• **Pork Tapeworm (*Taenia solium*)** → Intermediate host: **Pig** (*measly pork*).\n• **Beef Tapeworm (*Taenia saginata*)** → Intermediate host: **Cattle**.\n• **Roundworms (*Ascaris*)** → **Direct lifecycle** (no intermediate host — egg ingested in dirty feed/water!).',
        },
      },
    ],
    examTraps: [
      '**Antibiotics do NOT cure viral diseases** like Newcastle, Gumboro, FMD, or African Swine Fever — only **vaccination & biosecurity** prevent them!',
    ],
  },
};
