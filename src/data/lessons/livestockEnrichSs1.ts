import { LessonEnrichment } from './chemEnrichSs1';

export const LIVESTOCK_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '9-1-0': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Animal Husbandry',
        definition: 'The branch of agriculture concerned with breeding, feeding, housing, healthcare, management, and marketing of domesticated farm animals for food, fibre, traction, and income.',
      },
    ],
    sections: [
      {
        title: '4. Official WAEC Exam Structure, Terminology & Routine Livestock Tools',
        paragraphs: [
          'The NERDC/WAEC Animal Husbandry exam consists of **three papers**: **Paper 1** (40 MCQs, 40 min, 40 marks), **Paper 2** (answer 4 of 6 essays, 2 hrs, 80 marks), and **Paper 3** (Practical specimen/tool identification & anatomy, 1½ hrs, 60 marks). Memorise the exact livestock vocabulary table plus Paper 3 identification tools!',
        ],
        equation: 'Cattle: Bull/Cow/Calf | Pig: Boar/Sow/Piglet | Goat: Buck/Doe/Kid (Chevon) | Sheep: Ram/Ewe/Lamb (Mutton)',
        table: {
          headers: ['Paper 3 Routine Tool', 'Exact Use in Livestock Management'],
          rows: [
            ['**Burdizzo**', 'Bloodless **castration** of bulls/rams/bucks (crushes spermatic cord without breaking skin)'],
            ['**Elastrator**', 'Applies tight rubber ring for bloodless castration & **tail docking** in young lambs/calves'],
            ['**Debeaker**', 'Trims upper beak tip (⅓) in layers to stop **cannibalism, feather-pecking & egg-eating**'],
            ['**Trocar & Cannula**', 'Punctures **left flank (rumen)** to relieve severe gas accumulation (**bloat**) in cattle/sheep'],
            ['**Ear Notcher / Tag Applicator**', 'Permanent animal identification for breeding & farm record tracking'],
            ['**Strip Cup**', 'Tests first squirts of milk onto black screen to detect **mastitis** clots/blood'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Scheme: Complete Species Management Terms',
          body: '• **Parturition** (giving birth): Calving (cattle), Lambing (sheep), Kidding (goats), Farrowing (pigs), Kindling (rabbits), Foaling (horses).\n• **Meat names**: Beef (adult cattle), Veal (calf), Mutton (adult sheep), Lamb (young sheep), **Chevon** (goat), Pork/Bacon/Ham (pig), Poultry (birds).\n• **Routine Castration purpose**: Prevents indiscriminate breeding, calms aggressive males, and improves **meat tenderness/marbling**.',
        },
      },
    ],
    examTraps: [
      'A **trocar and cannula** is ALWAYS inserted into the **LEFT paralumbar fossa** (where the **rumen** sits!) — inserting on the right side misses the bloated rumen.',
    ],
  },
  '9-1-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Ruminant vs Non-Ruminant Digestive Chambers & Practical Feeding',
        paragraphs: [
          'NERDC SS1 mandates exact comparison of **Ruminants (Polygastrics)** — cattle, sheep, goats with **4 stomach compartments** — versus **Monogastrics (Non-ruminants)** — poultry, pigs, rabbits with **1 simple stomach** (note: *rabbits/horses* are **hindgut fermenters** using an enlarged **caecum** and *coprophagy* in rabbits; *camels* are **pseudo-ruminants** with 3 stomach chambers!).',
        ],
        equation: 'Rumen (fermentation vat) → Reticulum (honeycomb/hardware) → Omasum (water/absorp.) → Abomasum (true acidic stomach)',
        table: {
          headers: ['Feature', 'Ruminant (Cattle/Sheep/Goat)', 'Non-Ruminant (Pig/Poultry)'],
          rows: [
            ['Stomach Chambers', '**4** (Rumen, Reticulum, Omasum, Abomasum)', '**1** simple stomach (avian: proventriculus + gizzard)'],
            ['Regurgitation / Chewing Cud', '**YES** (rumination breaks tough fibre)', 'NO'],
            ['Microbial Cellulose Digestion', 'Rich **rumen bacteria/protozoa** digest grass', 'Minimal (needs low-fibre **concentrates**!)'],
            ['Protein Synthesis', 'Microbes synthesize **essential amino acids & B-vitamins**', 'Must get exact amino acids & vitamins in diet'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Scheme: Matching Hardware Disease & Poultry Digestion',
          body: '• **Hardware disease** in cattle occurs when swallowed nails/wire collect inside the **reticulum (honeycomb)** right beside the diaphragm & heart!\n• **Poultry stomach shortcut**: **Crop** (moistens/stores food) → **Proventriculus** (true glandular stomach, acid/enzymes) → **Gizzard** (muscular grinder with grit — replaces teeth!).',
        },
      },
    ],
    examTraps: [
      'The **Abomasum** is the **ONLY true enzymatic/acidic stomach** in a ruminant (equivalent to the pig/human stomach); the **Rumen** is the largest fermentation vat.',
    ],
  },
  '9-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Avian Egg Formation Line, Male/Female Reproduction & Thermoregulation',
        paragraphs: [
          'WAEC Paper 2 & Paper 3 regularly draw the **hen’s oviduct** and ask exact formation time (~**24–26 hours total**)! Remember **ONLY the LEFT ovary and left oviduct develop** in female birds — the right side degenerates during embryonic growth to keep the hen light for flight!',
        ],
        equation: 'Infundibulum (15 min: fert.) → Magnum (3 hr: albumen) → Isthmus (1.25 hr: membranes) → Uterus/Shell Gland (20 hr: shell) → Vagina',
        callout: {
          kind: 'example',
          title: 'Worked Exam Walkthrough: Why Shell-Less Eggs or Double-Yolks Happen',
          body: '• **Thin/soft-shelled eggs**: Calcium or Vitamin D₃ deficiency, heat stress, or viral disease (IB/EDS) affecting the **Uterus (Shell Gland)** where **~94% CaCO₃ shell** is deposited over ~20 hours.\n• **Double-yolk eggs**: Two yolks ovulated simultaneously (common in young pullets starting lay).\n• **Thermoregulation**: Pigs & poultry lack functional **sweat glands** — pigs wallow in mud/shade; poultry **pant** (evaporative cooling) and spread wings!',
        },
      },
    ],
    examTraps: [
      '**Fertilisation** in hens occurs in the **Infundibulum**, **Albumen (egg white)** is added in the **Magnum**, and the **Hard Shell** forms in the **Uterus (Shell Gland)** — never swap Magnum and Uterus!',
    ],
  },
  '9-1-3': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Breeding Systems Comparison, Oestrus Signs & Artificial Insemination',
        paragraphs: [
          'NERDC SS2/SS1 connects **five breeding systems**: (1) **Inbreeding** (mating close relatives — fixes desired genes *fast*, risks *inbreeding depression*), (2) **Linebreeding** (milder inbreeding to keep one prized ancestor), (3) **Crossbreeding** (mating unrelated breeds — produces **hybrid vigour / heterosis**!), (4) **Grading Up** (repeatedly mating local females to exotic purebred males over generations), and (5) **Outbreeding** (unrelated animals within same breed).',
        ],
        equation: 'AI Semen Storage: Liquid Nitrogen at −196 °C   |   Best Time to Inseminate Cow: 12–18 hrs after start of Standing Heat',
        table: {
          headers: ['Breeding System', 'Main Advantage', 'Key Risk / Limitation'],
          rows: [
            ['**Inbreeding**', 'Fixes uniform purebred traits rapidly', '**Inbreeding depression** (weak immunity, deformities, low fertility)'],
            ['**Crossbreeding**', '**Heterosis (hybrid vigour)** — faster growth & resilience', 'Crosses do not “breed true” if mated indiscriminately'],
            ['**Grading Up**', 'Upgrades low-yield local herd cheaply using exotic bulls/AI', 'Takes 4–5 generations to reach ~97% exotic blood'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Scheme: Signs of Heat (Oestrus) & AI Benefits',
          body: 'Top 5 Signs of Heat in a Cow:\n1. **Standing heat** (allows other cows to mount her without moving — #1 sure sign!).\n2. Swollen, reddened vulva discharging **clear stringy mucus**.\n3. Restlessness, bellowing, reduced feed intake & slight drop in milk yield.\n\nTop Advantages of **Artificial Insemination (AI)**: One proven bull can sire **thousands** of calves; stops venereal disease spread (*brucellosis, trichomoniasis*); cheaper than keeping live bulls; allows cross-continent genetics at **−196 °C** in liquid nitrogen.',
        },
      },
    ],
    examTraps: [
      'After **4 generations** of grading up a local cow using a pure exotic bull, offspring carry **93.75% (15/16)** exotic blood (`1 − (1/2)⁴`) — a classic breeding math question!',
    ],
  },
};
