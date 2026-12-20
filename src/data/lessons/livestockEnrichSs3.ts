import { LessonEnrichment } from './chemEnrichSs1';

export const LIVESTOCK_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '9-3-0': {
    extraMinutes: 5,
    sections: [
      {
        title: '4. Complete Nigerian Poultry Vaccination Schedule (Broilers & Layers)',
        paragraphs: [
          'Use this **verified Nigerian commercial poultry vaccination programme** straight from veterinary practice and WAEC Animal Husbandry marking schemes! Broilers stop at **Week 4** (short 6–8 week market cycle); Layers continue through **Week 16–18** plus quarterly boosters for lifelong protection.',
        ],
        equation: 'Day 1 Marek’s → Wk 1 ND/IB → Wk 2 Gumboro → Wk 3 ND → Wk 4 Gumboro → Wk 6 Fowl Pox (Layers) → Wk 8 Komarov → Wk 16–18 ND+EDS+IB',
        table: {
          headers: ['Age', 'Disease & Vaccine', 'Route', 'Applies To'],
          rows: [
            ['**Day 1** (hatchery)', 'Marek’s Disease (HVT)', 'Subcutaneous injection', 'Broilers & Layers'],
            ['**Week 1** (Day 7)', 'Newcastle (+ IB): La Sota / HB1', 'Eye drop or clean water', 'Broilers & Layers'],
            ['**Week 2** (Day 14)', 'Gumboro (IBD — Intermediate)', 'Chlorine-free water', 'Broilers & Layers'],
            ['**Week 3** (Day 21)', 'Newcastle Booster (La Sota)', 'Chlorine-free water', 'Broilers & Layers'],
            ['**Week 4** (Day 28)', 'Gumboro Booster (Int. Plus)', 'Chlorine-free water', 'Broilers & Layers'],
            ['**Week 6** (Day 42)', '**Fowl Pox** (check “take” scab Day 7–10!)', '**Wing-web stab**', '**Layers** (critical dry season!)'],
            ['**Week 8**', 'Newcastle Long-Term (**Komarov / Killed**)', 'Intramuscular (IM)', '**Layers**'],
            ['**Week 16–18**', 'ND + EDS + IB Inactivated Combo', 'IM / SC injection', '**Layers** (pre-lay)'],
            ['**Every 3 Months**', 'Newcastle Maintenance (La Sota)', 'Drinking water', '**Layers** in lay'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked WAEC Poultry Calculation: Hen-Day Egg Production % & Mortality %',
          body: 'Problem: A farm started **500 layers**. After losing **20 birds**, **480 hens** remain alive today and lay **384 eggs**. Calculate (i) Mortality % and (ii) Hen-Day Egg Production %.\n• **Mortality %** = (20 ÷ 500) × 100% = **4.0%** (healthy target < 5%!).\n• **Hen-Day Production %** = (384 ÷ 480) × 100% = **80.0%** (strong commercial peak is 80–90%!).\n(Brooding tip: start Week 1 at **32–35 °C**, drop **~2.5–3 °C per week** down to ~21 °C by Week 4; watch chick huddle = too cold, pant near wall = too hot!)',
        },
      },
    ],
    examTraps: [
      'Stop **turning hatching eggs on Day 18** (lockdown period, raise humidity to ~65–70%) so the chick can orient its head toward the air cell and hatch cleanly on **Day 21**!',
    ],
  },
  '9-3-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Clean Milk Production, Dairy vs Beef Conformation & Calf Rearing',
        paragraphs: [
          'Distinguish **Beef cattle** (*rectangular/blocky* frame, thick muscling — e.g. *Aberdeen Angus, Hereford, Ndama*) from **Dairy cattle** (*wedge/triangular* shape viewed from side & front, prominent large udder & milk veins — e.g. *Holstein-Friesian, Jersey, White Fulani [dual-purpose]*!). Always feed newborn calves **colostrum within the first 2–6 hours** for vital maternal antibodies (passive immunity).',
        ],
        equation: 'Lactation Cycle: ~305 days milking + 60 days Dry Period (udders rest & rebuild) = 365-day calving interval',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: 6-Step Hygienic Milking Protocol (10 Marks)',
          body: '1. Clean/wash cow’s flanks and tie tail neatly.\n2. Wash udder with **warm clean water + mild sanitizer**; wipe dry with individual clean towel.\n3. Foremilk 2–3 squirts into a **Strip Cup** to screen for **mastitis** (clots/flakes/blood — milk infected cows LAST!).\n4. Milk quickly, gently & completely (avoid loud stress — **oxytocin** drives milk let-down!).\n5. **Teat-dip** in antiseptic iodine solution immediately after milking (seals open teat canal!).\n6. Strain & **chill milk rapidly to ≤ 4 °C** (or pasteurize).',
        },
      },
    ],
    examTraps: [
      'Give a dairy cow a **60-day dry period** before next calving so mammary tissue repairs and colostrum builds — milking right up to calving slashes next-year yield!',
    ],
  },
  '9-3-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Nigerian Small-Ruminant Breeds, Grazer vs Browser & Hoof Care',
        paragraphs: [
          'Memorise the classic Nigeria breed map: **Sheep (Grazers — short grass)**: *Yankasa* (white body, black muzzle/ears/rings), *Uda* (iconic **half-black front / half-white rear** split coat!), *Balami* (large white savanna breed), *West African Dwarf (WAD)* (small humid-south trypanotolerant). **Goats (Browsers — shrubs/twigs)**: *Red Sokoto / Maradi* (world-famous **Morocco leather**!), *Sahel* (long-legged dairy/meat), *West African Dwarf (WAD)* goat (prolific twinners!).',
        ],
        equation: 'Sheep = Grazers (eat down low)   |   Goats = Browsers (stand/reach high twigs, less worm ingestion!)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Controlling Footrot & Peste des Petits Ruminants (PPR)',
          body: '• **Footrot** (muddy wet pens): Trim overgrown hooves cleanly with secateurs, walk flock through **10% zinc sulphate / copper sulphate footbath**, move to **dry raised slatted floor**!\n• **PPR (Kata — goat plague)**: Deadly viral disease causing high fever, eye/nose crusting, mouth sores, and severe diarrhoea — control strictly via annual **PPR vaccination**!',
        },
      },
    ],
    examTraps: [
      '**Red Sokoto (Maradi)** goat skin produces prized soft **Morocco leather** for luxury bags and shoes; **Uda** sheep is instantly spotted by its **two-tone black/white vertical coat split**!',
    ],
  },
  '9-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Commercial Piggery Management, Breeds & Iron-Anaemia Prevention',
        paragraphs: [
          'Pigs are the **fastest-multiplying meat animals** (*prolificacy*: 8–14 piglets per litter × 2 litters/year = 16–28 pigs/sow/yr, gestation **114 days = 3m 3w 3d**!). Spot breeds by ears & coat: **Large White / Yorkshire** (erect ears, white), **Landrace** (long **droopy lop ears** covering eyes!), **Duroc** (reddish-brown), **Hampshire** (black with **white shoulder belt**!).',
        ],
        equation: 'Piglet Care: Colostrum → Clip needle teeth → Dock tail → Iron dextran shot (Day 3–7!) → Creep feed → Wean (move SOW!)',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Key Piggery Rules (WAEC Paper 2)',
          body: '• **Why iron injection on concrete floors?** Sow’s milk lacks iron, and indoor concrete stops piglets rooting in iron-rich soil → prevents **piglet nutritional anaemia**!\n• **Why move the SOW out at weaning (NOT the piglets)?** Keeping piglets in their familiar warm pen sharply lowers weaning stress, fighting, and diarrhoea!\n• **Why always boil kitchen swill?** Kills **African Swine Fever (ASF)** virus & tapeworm cysts before feeding.',
        },
      },
    ],
    examTraps: [
      '**Large White** has **erect/upright ears**, while **Landrace** has **forward-drooping lop ears** — a staple Paper 3 photo-ID question!',
    ],
  },
  '9-3-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Alternative Livestock (NERDC Scheme): Rabbits, Snails, Bees & Grasscutters',
        paragraphs: [
          'The official NERDC Animal Husbandry syllabus includes **micro-livestock / alternative enterprises**: **Rabbits (*Cuniculture*)**, **Snails (*Heliculture*)**, **Grasscutters (*Thryonomys swinderianus*)**, and **Beekeeping (*Apiculture*)** — all offering low startup capital, tiny land footprint, and high-protein low-cholesterol meat or honey!',
        ],
        equation: 'Giant Snails: Archachatina marginata (largest, thick shell, 6–12 eggs) vs Achatina achatina (pointed apex, 100–300 eggs!)',
        table: {
          headers: ['Micro-Livestock', 'Key Management / Practical Exam Rule'],
          rows: [
            ['**Rabbit (Cuniculture)**', 'NEVER lift by **ears** (breaks neck/nerves!) — hold **scruff + support hindquarters**. Mate doe by taking **doe TO buck’s hutch**! Gestation **28–32 days**; **induced ovulator**.'],
            ['**Snail (Heliculture)**', 'Keep soil **moist, loamy, shaded, low-salt** (salt kills snails immediately!). Supply **crushed eggshell/limestone** for strong shells. **Hermaphrodites** (still need partner to mate!).'],
            ['**Apiculture (Bees)**', 'Colony castes: **1 Queen** (lays eggs), **Workers** (sterile females — nectar, wax, honey, guard!), **Drones** (males — mate only). Products: **honey, beeswax, propolis, royal jelly**!'],
            ['**Grasscutter**', 'Herbivorous rodent (“cane rat”) prized for lean bushmeat; reared in multi-tier cages fed **elephant grass & sugarcane** without odour.'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Why Move the Rabbit Doe to the Buck?',
          body: 'Does are **strongly territorial** — placing a buck inside a doe’s hutch triggers fighting, biting, or castration injury instead of mating! Taking the **doe into the buck’s hutch** triggers calm rapid mating (rabbits are *induced ovulators* — eggs release after mating!).',
        },
      },
    ],
    examTraps: [
      'Snails are **hermaphrodites** (possess both male & female organs) yet **still cross-mate** with another snail to lay fertile eggs — never claim a single isolated snail breeds continuously!',
    ],
  },
  '9-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Milk Pasteurization, Meat Bleed-Out, Egg Storage & Leather Tanning',
        paragraphs: [
          'Adding value preserves perishable animal protein and prevents zoonotic infection! Know **exact pasteurization temperatures**, **why complete bleeding prevents meat spoilage** (blood feeds bacteria rapidly!), **egg candling & blunt-end-up storage**, and **hides (large cattle) vs skins (smaller sheep/goats)** processing steps (*flaying → curing/salting → liming → tanning*).',
        ],
        equation: 'LTLT Pasteurization: 63 °C for 30 min  |  HTST: 72 °C for 15 sec  |  UHT: 135–150 °C for 2–5 sec',
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Why Store Shell Eggs With Blunt End UP?',
          body: 'The **air cell** sits at the **blunt (broad) end** of every egg.\n• Storing **blunt end UP (pointed end DOWN)** keeps the **chalazae** holding the yolk centred away from shell pores and allows the embryo to breathe during incubation.\n• Never wash dirty fertile/table eggs in harsh hot water — washing strips the natural protective **bloom/cuticle**, letting *Salmonella* enter shell pores!',
        },
      },
    ],
    examTraps: [
      'Use **Hides** for large animals (**cattle, horses, camels**) and **Skins** for smaller animals (**sheep, goats, rabbits, snakes**) — classic Paper 2 terminology check!',
    ],
  },
  '9-3-6': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Livestock Farm Records, Business Plan & Profit/Loss Calculations',
        paragraphs: [
          'The official NERDC SS3 Term 2 scheme explicitly pairs **Livestock Marketing** with **Farm Records, Entrepreneurship, Risk & Insurance**! Every profitable livestock enterprise tracks **four core record types**: (1) **Production/Egg/Milk Records**, (2) **Feed & Health/Vaccination Records**, (3) **Inventory/Mortality Records**, and (4) **Financial Records (Cashbook, Profit & Loss, Balance Sheet)**.',
        ],
        equation: 'Net Profit = (Sales + Closing Stock) − (Opening Stock + Feed + Vet/Labour/Overhead)   |   ROI % = (Net Profit / Total Cost) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Entrepreneurship & Profit Calculation (200 Broilers)',
          body: 'A student rears **200 broilers** for 8 weeks (**10 died → 190 sold** at **₦7,500** each):\n• **Total Revenue**: 190 × ₦7,500 = **₦1,425,000**\n• **Costs**: Day-old chicks ₦240k + Feed ₦720k + Drugs/Vaccines ₦45k + Litter/Heat/Labour ₦95k = **₦1,100,000**\n• **Net Profit**: ₦1,425,000 − ₦1,100,000 = **₦325,000**\n• **Return on Investment (ROI)**: (325,000 ÷ 1,100,000) × 100% ≈ **29.5%**!\n• **Marketing edge**: Timing batch harvest 1–2 weeks before **Christmas, Easter, or Eid/Sallah** + selling by **digital live-weight scale** (not eyeballing!) maximizes profit!',
        },
      },
    ],
    examTraps: [
      '**Agricultural Insurance** (e.g. NAIC — Nigerian Agricultural Insurance Corporation) covers insurable catastrophic perils (fire, flood, epidemic disease), transferring financial shock off the farmer!',
    ],
  },
};
