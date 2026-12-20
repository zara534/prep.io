import { LessonEnrichment } from './chemEnrichSs1';

export const BIO_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '0-2-0': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Transpiration Pull',
        definition: 'The upward suction force generated as water evaporates through leaf stomata, drawing a continuous water column up the xylem vessels via cohesion and adhesion.',
      },
    ],
    sections: [
      {
        title: '4. Potometer Transpiration Rate Calculations & Ringing (Girdling) Experiment',
        paragraphs: [
          'Paper 3 asks you to measure **rate of water uptake** using a **potometer** and explain the **bark-ringing (girdling) experiment**. Remember a potometer actually measures **water uptake** (98–99% of which is transpired, 1–2% used in photosynthesis/turgidity).',
        ],
        equation: 'Transpiration Rate = Distance Moved (cm) ÷ Time (min)  [or Volume (cm³) ÷ Time (min)]',
        callout: {
          kind: 'example',
          title: 'Worked Potometer Calculation & Girdling Result',
          body: '• **Potometer problem**: An air bubble moves **4.8 cm** along a capillary tube of cross-sectional area **0.05 cm²** in **12 minutes**. What is the rate?\n  – Linear speed = `4.8 ÷ 12` = **0.4 cm/min**.\n  – Volume rate = `(4.8 × 0.05) ÷ 12` = **0.02 cm³/min**.\n• **Ringing / Girdling result**: Removing a ring of bark (cuts **phloem**, leaves **xylem** intact) causes a **swelling above the ring** because **translocated sucrose** accumulates from the leaves, while water still flows upward in xylem so leaves stay turgid!',
        },
      },
    ],
    examTraps: [
      '**Xylem** is made of **dead lignified vessels** transporting **water & mineral salts UPWARD** only; **phloem** has **living sieve tubes + companion cells** transporting **organic food (sucrose) UP & DOWN** (bidirectional translocation)!',
    ],
  },
  '0-2-1': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Cardiac Output',
        definition: 'The total volume of blood pumped by one ventricle per minute, calculated as heart rate (beats/min) multiplied by stroke volume (cm³/beat).',
      },
    ],
    sections: [
      {
        title: '4. Cardiac Output Math, Valve Sequence & Named Major Vessels Scheme',
        paragraphs: [
          'Memorise the exact **right-to-left blood pathway** and **valve names** (`tricuspid → pulmonary → bicuspid/mitral → aortic semilunar`). Note the **left ventricle wall** is ~3× thicker than the right ventricle because it pumps oxygenated blood to the **entire body** (systemic circuit), while the right only pumps to the nearby **lungs** (pulmonary circuit).',
        ],
        equation: 'Cardiac Output (cm³/min) = Heart Rate (beats/min) × Stroke Volume (cm³/beat) | Pulse Rate = Heart Rate',
        callout: {
          kind: 'example',
          title: 'Worked Cardiac Calculation & Vessel Check',
          body: '• **Problem**: At rest a student’s heart beats **72 times/min** with a stroke volume of **70 cm³**. Calculate cardiac output.\n  `CO = 72 × 70 = 5,040 cm³/min` (**5.04 litres/min**).\n• **Exceptions to the Artery/Vein colour rule**:\n  – **Pulmonary Artery** carries **deoxygenated** blood (heart → lungs).\n  – **Pulmonary Vein** carries **oxygenated** blood (lungs → left atrium).\n  – **Hepatic Portal Vein** links **two capillary beds** (small intestine → **liver**) carrying digested nutrients.',
        },
      },
    ],
    examTraps: [
      'Never define an **artery** as "a vessel carrying oxygenated blood" — define it by **direction** (**away from the heart**), because the **pulmonary artery** carries **deoxygenated** blood!',
    ],
  },
  '0-2-2': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Agglutination',
        definition: 'Clumping together of red blood cells caused when antibodies in a recipient’s plasma bind to matching antigens on a donor’s red blood cells during an incompatible transfusion.',
      },
    ],
    sections: [
      {
        title: '4. ABO Compatibility Matrix & Rhesus (Rh) Pregnancy Scheme',
        paragraphs: [
          'Paper 1 & 2 love giving **donor → recipient** blood group scenarios! Remember: check the **DONOR’S antigens** (on RBCs) against the **RECIPIENT’S antibodies** (in plasma). **Group O** has **no A/B antigens** (**universal donor**); **Group AB** has **no anti-A/anti-B antibodies** (**universal recipient**).',
        ],
        table: {
          headers: ['Blood Group', 'RBC Antigen(s)', 'Plasma Antibody', 'Can Donate To', 'Can Receive From'],
          rows: [
            ['A', 'A', 'Anti-B', 'A, AB', 'A, O'],
            ['B', 'B', 'Anti-A', 'B, AB', 'B, O'],
            ['AB (Univ. Recipient)', 'A and B', '**None**', 'AB only', '**A, B, AB, O**'],
            ['O (Univ. Donor)', '**None**', 'Anti-A & Anti-B', '**A, B, AB, O**', 'O only'],
          ],
        },
      },
    ],
    examTraps: [
      '**Erythroblastosis foetalis** (haemolytic disease of the newborn) occurs when an **Rh⁻ mother** carries a **SECOND Rh⁺ foetus** after being sensitised by the first Rh⁺ delivery — prevented by **Anti-D (RhoGAM)** injection!',
    ],
  },
  '0-2-3': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Ultrafiltration',
        definition: 'Pressure-driven filtration inside Bowman’s capsule where water, glucose, urea, and mineral salts pass from the glomerulus into the nephron while blood cells and plasma proteins stay behind.',
      },
      {
        term: 'Selective Reabsorption',
        definition: 'The active and passive recovery of useful substances (100% of glucose, amino acids, needed water & salts) from the glomerular filtrate back into blood capillaries along the nephron.',
      },
    ],
    sections: [
      {
        title: '3. Urine vs Plasma vs Filtrate Comparison Table (Paper 2 Favourite)',
        paragraphs: [
          'WAEC examiners frequently show a **percentage-composition table** for **Plasma, Glomerular Filtrate, and Urine** and ask you to explain every change! Notice **proteins** drop to **0%** in filtrate (too large!), **glucose** drops from **0.10% → 0%** in urine (**100% reabsorbed** in proximal convoluted tubule unless diabetic!), and **urea** jumps ~**60×** because water is reabsorbed.',
        ],
        table: {
          headers: ['Substance', 'Blood Plasma (%)', 'Glomerular Filtrate (%)', 'Urine (%) & Explanation'],
          rows: [
            ['Water', '90%', '98%', '95% (excess reabsorbed along PCT/Loop/DCT/CD)'],
            ['Proteins', '7.0–8.0%', '**0%**', '**0%** (molecules too large for ultrafiltration)'],
            ['Glucose', '0.10%', '0.10%', '**0%** (**100% reabsorbed** in PCT; present = *diabetes mellitus*)'],
            ['Urea', '0.03%', '0.03%', '**2.0%** (concentrated ~60×; never reabsorbed)'],
            ['Salts (Na⁺/Cl⁻)', '0.72%', '0.72%', '~1.5% (excess excreted; regulated by aldosterone)'],
          ],
        },
      },
      {
        title: '4. Comparative Excretory Organs Across Organisms & Deamination',
        paragraphs: [
          'Know the **exact excretory structure** for every major group tested in JAMB/WAEC: *Amoeba/Paramecium* → **Contractile vacuole** | Flatworms (*Planaria/Tapeworm*) → **Flame cells** | Earthworm → **Nephridia** | Insects (*Cockroach/Grasshopper*) → **Malpighian tubules** | Vertebrates → **Kidneys**. In mammals, excess amino acids are **deaminated in the liver** into **urea** (`ornithine cycle`).',
        ],
        equation: 'Excess Amino Acids —(Liver Deamination)→ Ammonia (toxic) + Keto acid → Urea (CO(NH₂)₂, less toxic) → Kidney',
        callout: {
          kind: 'example',
          title: 'Worked Exam Distinction: Deamination vs Excretion',
          body: '• **Where is urea MADE?** → In the **LIVER** (NOT the kidney!).\n• **Where is urea EXCRETED?** → By the **KIDNEYS** (in urine).\n• **Main nitrogenous waste**: Fish = **Ammonia** (very toxic, needs lots of water) | Mammals & Amphibians = **Urea** | Birds & Reptiles/Insects = **Uric acid** (semi-solid paste, conserves water!).',
        },
      },
    ],
    examTraps: [
      '**Egestion** (expelling undigested faeces from the anus) is **NOT excretion** — faeces were never produced by cellular metabolism inside tissues!',
    ],
  },
  '0-2-4': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Homeostasis',
        definition: 'The maintenance of a relatively constant internal environment (temperature, blood glucose, water potential, pH, CO₂) through negative feedback mechanisms.',
      },
      {
        term: 'Negative Feedback',
        definition: 'A self-correcting control loop where a change away from the normal set point triggers a response that reverses the change back toward normal.',
      },
    ],
    sections: [
      {
        title: '3. ADH Osmoregulation vs Insulin–Glucagon Feedback Loop Scheme',
        paragraphs: [
          'Paper 2 structured essays reward **step-by-step cause-and-effect chains**! Always state: **(1) Stimulus → (2) Receptor/Gland → (3) Hormone → (4) Target Organ → (5) Result**. Note **ADH (vasopressin)** is *made* in the **hypothalamus** and *stored/released* by the **posterior pituitary**.',
        ],
        equation: 'High Blood Sugar → Pancreas (β-cells) → Insulin → Liver converts Glucose→Glycogen | Low → α-cells → Glucagon → Glycogen→Glucose',
        callout: {
          kind: 'example',
          title: 'Worked Paper 2 Osmoregulation Scenario (Dehydration)',
          body: 'On a hot dry day with little water intake:\n1. Blood **osmotic concentration rises** (less water).\n2. **Hypothalamus osmoreceptors** detect this and stimulate the **pituitary** to release **more ADH**.\n3. ADH makes the **collecting ducts & DCT** **more permeable** to water.\n4. More water is **reabsorbed** into the blood → small volume of **concentrated, dark-yellow urine** is passed!\n*(Opposite on a cold/wet day after drinking lots of water: **less ADH** → large volume of **pale dilute urine**!)*',
        },
      },
      {
        title: '4. Thermoregulation: Vasodilation vs Vasoconstriction & Sweat Evaporation',
        paragraphs: [
          'Never write that blood vessels "move up closer to the skin" when hot! Examiners penalise that phrase heavily. Write **arterioles dilate (vasodilation)** so **more warm blood flows** through superficial capillaries, losing heat by **radiation & conduction**.',
        ],
        table: {
          headers: ['Skin Structure', 'When Body Is TOO HOT', 'When Body Is TOO COLD'],
          rows: [
            ['Skin Arterioles', '**Vasodilate** (widen) → more heat lost', '**Vasoconstrict** (narrow) → conserves heat'],
            ['Sweat Glands', 'Active → sweat evaporates (latent heat cooling)', 'Inactive → no evaporative heat loss'],
            ['Erector Pili Muscles', 'Relax → hairs lie **flat** (no trapped air)', 'Contract → hairs stand **erect** (traps insulating air)'],
            ['Skeletal Muscles / BMR', 'Relaxed / low metabolic heat', '**Shivering** + raised adrenaline/thyroxine heat'],
          ],
        },
      },
    ],
    examTraps: [
      'Do **NOT** confuse ***Diabetes mellitus*** (lack of **insulin** → glucose in urine) with ***Diabetes insipidus*** (lack of **ADH** → huge volumes of watery urine with NO glucose)!',
    ],
  },
  '0-2-5': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Respiratory Quotient (RQ)',
        definition: 'The ratio of the volume of carbon dioxide produced to the volume of oxygen consumed during cellular respiration over the same period.',
      },
      {
        term: 'Oxygen Debt',
        definition: 'The extra oxygen required after vigorous exercise to oxidise accumulated lactic acid in the liver back to glucose/pyruvate and recharge ATP.',
      },
    ],
    sections: [
      {
        title: '3. Worked RQ Calculations & Aerobic vs Anaerobic ATP Yield',
        paragraphs: [
          'Respiration calculations test **exact RQ values** to identify the substrate being respired! Notice **pure anaerobic respiration** produces `CO₂` with `0 O₂` consumed, so its RQ approaches **∞ (infinity)** — while **fats** give **~0.7** because they have proportionally less oxygen in their molecular formula.',
        ],
        equation: 'RQ = Volume of CO₂ Produced ÷ Volume of O₂ Consumed | Aerobic: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP',
        callout: {
          kind: 'example',
          title: 'Worked WAEC RQ & Stoichiometry Calculations',
          body: '• **Carbohydrate (Glucose)**: `6 CO₂ ÷ 6 O₂` = **RQ = 1.0**.\n• **Fat (Tripalmitin)**: `2 C₅₁H₉₈O₆ + 145 O₂ → 102 CO₂ + 98 H₂O` → `102 ÷ 145` = **RQ ≈ 0.70**.\n• **Protein**: **RQ ≈ 0.8–0.9** | **Yeast anaerobic fermentation** (`C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ + 2 ATP`): `2 ÷ 0` = **∞**.\n• **Animal anaerobic respiration** (muscle sprint): `C₆H₁₂O₆ → 2 C₃H₆O₃ (lactic acid) + 2 ATP` (**NO CO₂ produced!**).',
        },
      },
      {
        title: '4. Classic Respirometer & Germinating-Seed Lab Experiments (Paper 3)',
        paragraphs: [
          'Every respiration practical uses **lime water (`Ca(OH)₂`)** or **bicarbonate indicator** to confirm `CO₂` release, **KOH/NaOH pellets** to absorb `CO₂` (measuring `O₂` uptake directly via manometer drop), and **boiled seeds** soaked in **formalin/bleach** as the **control** (kills fungi/bacteria that would otherwise respire and ruin the control!).',
        ],
        table: {
          headers: ['Experiment Setup', 'Expected Observation', 'Exam Proof / Role'],
          rows: [
            ['Live germinating seeds in vacuum flask', 'Thermometer rises several °C above control', 'Respiration releases **heat energy** (exothermic).'],
            ['Air passed through KOH → seeds → lime water', 'Lime water turns **milky** (white precipitate)', 'Living seeds release **CO₂ gas**.'],
            ['Boiled seeds treated with disinfectant', 'No temp rise / lime water stays clear', '**Control** — proves dead seeds/no microbes don’t respire.'],
            ['Respirometer with KOH + seeds', 'Coloured dye moves **toward** seeds', 'Measures **O₂ volume consumed** (CO₂ absorbed by KOH).'],
          ],
        },
      },
    ],
    examTraps: [
      'During **anaerobic respiration in human muscles**, **lactic acid** is made with **ZERO CO₂** — only **yeast/plants** release **ethanol + CO₂** during anaerobic fermentation!',
    ],
  },
  '0-2-6': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Tidal Volume & Vital Capacity',
        definition: 'Tidal volume (~500 cm³) is air moved in or out during normal quiet breathing; vital capacity (~4.5–5.0 L) is the maximum air exhaled after the deepest possible inhalation.',
      },
    ],
    sections: [
      {
        title: '3. Inhalation vs Exhalation Mechanics & Bell-Jar Model Equivalences',
        paragraphs: [
          'Paper 2 & 3 frequently show the **rubber-sheet bell-jar lung model**! Be careful with its **limitation**: the glass wall is **rigid** (cannot expand outward like moving ribs/intercostal muscles — it only models **diaphragm action**!). Always track **muscle action → volume → pressure → airflow**.',
        ],
        equation: 'Inhalation: Ext. Intercostals contract + Diaphragm flattens → Volume ↑ → Pressure ↓ → Air rushes IN (Boyle’s Law!)',
        callout: {
          kind: 'example',
          title: 'Worked Bell-Jar Model Label-Matching Scheme',
          body: '• **Glass tube / Y-tube** → Trachea & bronchi.\n• **Two balloons** → Right & left lungs.\n• **Rigid glass bell jar** → Thoracic cavity / ribcage (limitation: does not move!).\n• **Rubber sheet at bottom** → **Diaphragm** (pulling DOWN = diaphragm **contracts/flattens** → balloons inflate!).\n• **Inspired vs Expired Air**: O₂ (`21% → 16%`), CO₂ (`0.04% → 4%`), N₂ (`78% → 78%`), Water vapour (`variable → saturated`), Temp (`room → 37°C`).',
        },
      },
      {
        title: '4. Counter-Current Gill Exchange & Tracheal System Summary',
        paragraphs: [
          'In bony fish (**tilapia**), blood flows through **gill lamellae** in the **opposite direction** to water (**counter-current flow**), maintaining a steep `O₂` concentration gradient across the entire gill surface (~80% `O₂` extraction!). Insects bypass blood completely: air enters **spiracles → tracheae → tracheoles** straight to muscle cells.',
        ],
        table: {
          headers: ['Organism', 'Respiratory Organ', 'Medium / Special Adaptation'],
          rows: [
            ['Amoeba / Earthworm', 'Cell membrane / Moist skin', 'Direct diffusion; earthworm skin kept moist by mucus & rich capillaries.'],
            ['Bony Fish (*Tilapia*)', 'Gills (gill filaments/lamellae)', 'Thin, moist, huge surface area + **counter-current blood/water flow**.'],
            ['Insects (*Grasshopper*)', 'Tracheal system (spiracles)', 'Direct gas delivery to cells (no blood O₂ transport needed!).'],
            ['Mammals (*Human*)', 'Lungs (millions of **alveoli**)', 'One-cell-thick epithelium, moist surfactant film, dense capillary bed.'],
          ],
        },
      },
    ],
    examTraps: [
      'A **relaxed diaphragm** is **dome-shaped** (exhalation), while a **contracted diaphragm** pulls **flat/downward** (inhalation) — and **nitrogen (78%)** is essentially **unchanged** between inspired and expired air!',
    ],
  },
  '0-2-7': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Double Fertilisation',
        definition: 'In flowering plants, one male nucleus fuses with the egg cell to form the diploid zygote (embryo), while the second fuses with the two polar nuclei to form the triploid endosperm (3n).',
      },
    ],
    sections: [
      {
        title: '4. Menstrual Cycle Hormone Timeline & Fruit/Seed Dispersal Key (Paper 3)',
        paragraphs: [
          'Memorise the **28-day menstrual cycle** hormone peaks: **FSH** matures the follicle → **Oestrogen** thickens uterus lining & triggers **LH surge (Day 14 = Ovulation!)** → empty follicle becomes **corpus luteum** secreting **Progesterone** (maintains lining; if no fertilisation, drops at Day 28 → menstruation!).',
        ],
        equation: 'Day 1–5: Menstruation | Day 6–13: FSH/Oestrogen build-up | Day 14: LH Surge → Ovulation | Day 15–28: Progesterone maintains lining',
        callout: {
          kind: 'example',
          title: 'Worked Paper 3 Fruit-Type & Dispersal Scheme',
          body: '• **True fruit** develops from the **ovary** (mango, tomato, orange); **false fruit** includes other floral parts like **receptacle/pedicel** (apple, cashew nut’s swollen apple, pineapple!).\n• **Wind dispersal**: light, wings, parachutes (*Tridax*, silk cotton, *Combretum*).\n• **Water dispersal**: fibrous/spongy air-filled buoyant coat (coconut, water lily).\n• **Animal dispersal**: fleshy/edible/brightly coloured (mango, guava) OR **hooks/barbs** (*Desmodium*, *Bidens*).\n• **Explosive mechanism**: dry splitting pods under tension (flamboyant, pride of Barbados, okra, rubber).',
        },
      },
    ],
    examTraps: [
      '**Double fertilisation** is unique to **angiosperms** — the **zygote is 2n (diploid)**, while the **endosperm is 3n (triploid)**! And the **placenta** allows diffusion of `O₂`, nutrients, and antibodies — **mother’s & foetus’s blood DO NOT mix directly**!',
    ],
  },
  '0-2-8': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Epigeal vs Hypogeal Germination',
        definition: 'Epigeal germination pushes the cotyledons above the soil (e.g. cowpea, castor, bean); hypogeal germination keeps the cotyledons below the soil surface (e.g. maize, guinea corn, pea).',
      },
    ],
    sections: [
      {
        title: '4. Growth-Rate Calculations, Pyrogallol Control & Epigeal vs Hypogeal Matrix',
        paragraphs: [
          'Paper 3 asks you to plot **sigmoid (S-shaped) growth curves** (lag → log/exponential → decelerating → stationary phase) and contrast **arthropod intermittent growth (step-like curve due to moulting/ecdysis!)** with mammalian smooth curves.',
        ],
        equation: 'Relative Growth Rate (%) = ((Final − Initial Size) ÷ Initial Size) × 100 | Germination Needs: Water + Oxygen + Warmth (WOW)',
        callout: {
          kind: 'example',
          title: 'Worked Three-Tube Germination Proof & Auxanometer Note',
          body: '• **Tube A (Water + O₂ + Warmth)** → **Germinates** (control).\n• **Tube B (Dry cotton, O₂, Warmth)** → **No** (proves **water** is needed).\n• **Tube C (Boiled cooled water + oil layer)** → **No** (oil blocks air; proves **oxygen** is needed!).\n• **Tube D (Wet cotton in refrigerator 4°C)** → **No** (proves **suitable warmth** is needed).\n• *Note*: **Most seeds do NOT need sunlight** to germinate (except light-sensitive ones like lettuce), because they use **stored food** in cotyledons/endosperm!',
        },
      },
    ],
    examTraps: [
      '**Dry weight** (oven-dried at 105°C) is the **most accurate measure of true growth**, because fresh mass fluctuates wildly with temporary **water intake**!',
    ],
  },
  '0-2-9': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Phototropism & Geotropism',
        definition: 'Directional growth responses of plants: shoots show positive phototropism (grow toward light) and negative geotropism, while roots show positive geotropism (grow toward gravity).',
      },
      {
        term: 'Hormone',
        definition: 'A chemical messenger secreted directly into the bloodstream by a ductless endocrine gland, acting specifically on distant target organs to regulate physiological activities.',
      },
    ],
    sections: [
      {
        title: '3. How Auxins Bend Shoots vs Roots Differently (Paper 2 Trick Question!)',
        paragraphs: [
          'Examiners love this contrast: **high auxin concentration promotes cell elongation in SHOOTS**, yet **inhibits cell elongation in ROOTS**! That is why gravity pulls auxin to the **lower side** of a horizontal seedling, making the **shoot bend UP** while the **root bends DOWN**!',
        ],
        equation: 'Shoot + Unilateral Light → Auxin moves to Shaded Side → Shaded cells elongate faster → Shoot bends TOWARD Light',
        callout: {
          kind: 'example',
          title: 'Worked Clinostat & Coleoptile Scheme',
          body: '• **Clinostat** (slowly rotating turntable) cancels **one-sided gravity/light**, so shoots and roots grow **straight horizontally** (classic Paper 3 control!).\n• **Other Key Plant Hormones**:\n  – **Gibberellins**: stem elongation (*bolting*) & breaks seed dormancy.\n  – **Cytokinins**: stimulate cell division (**cytokinesis**) & delay leaf yellowing.\n  – **Abscisic Acid (ABA)**: stress hormone — closes stomata in drought & causes dormancy.\n  – **Ethene (Ethylene)**: gaseous hormone — triggers **fruit ripening** & leaf abscission.',
        },
      },
      {
        title: '4. Endocrine Gland–Hormone–Disease Quick-Recall Matrix',
        paragraphs: [
          'The **pituitary gland** at the base of the brain is the **“master gland”** (secretes TSH, FSH, LH, GH, prolactin). Know every **deficiency vs over-secretion disease**!',
        ],
        table: {
          headers: ['Endocrine Gland', 'Hormone', 'Hypo-secretion (Too Little) / Hyper-secretion (Too Much)'],
          rows: [
            ['Anterior Pituitary', 'Growth Hormone (GH)', '**Dwarfism** (child) / **Gigantism** (child) or **Acromegaly** (adult)'],
            ['Thyroid', 'Thyroxine (needs **Iodine**)', '**Cretinism** (child), **Goitre/Myxoedema** (adult) / **Graves’**'],
            ['Pancreas (Islets)', 'Insulin / Glucagon', 'Low insulin → **Diabetes mellitus** (hyperglycaemia)'],
            ['Adrenal Medulla', 'Adrenaline (*fight-or-flight*)', 'Raises heart rate, breathing, blood glucose, pupil dilation'],
            ['Testes / Ovaries', 'Testosterone / Oestrogen, Progesterone', 'Controls secondary sexual traits & menstrual/sperm cycles'],
          ],
        },
      },
    ],
    examTraps: [
      '**Nervous coordination** is **electrical/chemical, fast, short-lived, and localised**, whereas **endocrine (hormonal)** is **blood-borne, slower, longer-lasting, and widespread**!',
    ],
  },
  '0-2-10': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Synapse',
        definition: 'The microscopic junction between the axon terminal of one neurone and the dendrite of the next, bridged chemically by neurotransmitters such as acetylcholine.',
      },
    ],
    sections: [
      {
        title: '4. Reflex Arc Pathway Order & Brain-Part Damage Diagnosis',
        paragraphs: [
          'Paper 1 & 2 love giving the **exact sequence of a simple spinal reflex arc** (e.g. pulling hand from a hot iron) and asking **"which part was cut if the person feels pain yet cannot move the arm?"** Answer: **motor neurone** (ventral root) cut! If they can move the arm voluntarily yet feel NO pain on pin-prick: **sensory neurone** (dorsal root) cut!',
        ],
        equation: 'Stimulus → Receptor → Sensory Neurone (dorsal root) → Relay/Association (grey matter) → Motor Neurone (ventral root) → Effector',
        callout: {
          kind: 'example',
          title: 'Worked Brain Region Function Matching',
          body: '• **Cerebrum** → Memory, intelligence, voluntary movement, speech, conscious sensation.\n• **Cerebellum** → **Balance, posture**, & fine muscular coordination (affected by **alcohol!**).\n• **Medulla Oblongata** → **Involuntary survival centres** (breathing, heart rate, blood pressure, swallowing).\n• **Hypothalamus** → **Homeostasis** (temp, thirst, hunger, ADH, sleep, emotion).\n• **Grey matter** = cell bodies (outer in **brain**, **inner H-shape in spinal cord**!); **White matter** = myelinated axons (opposite!).',
        },
      },
    ],
    examTraps: [
      '**Sensory neurones** enter the spinal cord via the **DORSAL root** (with a swelling/ganglion); **motor neurones** exit via the **VENTRAL root**!',
    ],
  },
  '0-2-11': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Visual Accommodation',
        definition: 'The automatic adjustment of the curvature/focal length of the eye’s lens by the ciliary muscles and suspensory ligaments to focus sharply on near or distant objects.',
      },
      {
        term: 'Rods vs Cones',
        definition: 'Retinal photoreceptors: rods detect dim black-and-white light (contain rhodopsin); cones detect bright daylight and colour vision (concentrated in the fovea/yellow spot).',
      },
    ],
    sections: [
      {
        title: '3. Eye Accommodation, Pupil Reflex & Eye-Defect Correction Matrix',
        paragraphs: [
          'Always pair **ciliary muscle**, **suspensory ligament**, and **lens shape** cleanly — they move in **OPPOSITE tension**! Near vision = **ciliary muscle contracts** → ligaments **slacken** → lens becomes **thicker/more convex** (more bending!).',
        ],
        table: {
          headers: ['Defect / Condition', 'Cause & Image Position', 'Corrective Lens'],
          rows: [
            ['Myopia (Short-sightedness)', 'Eyeball **too long** OR lens **too thick** → image **in front** of retina', '**Concave (diverging)** lens'],
            ['Hypermetropia (Long-sightedness)', 'Eyeball **too short** OR lens **too thin** → image **behind** retina', '**Convex (converging)** lens'],
            ['Astigmatism', 'Uneven/irregular curvature of **cornea or lens** (blurry lines)', '**Cylindrical** lens'],
            ['Presbyopia', 'Age-related loss of **lens elasticity** (can’t focus near)', '**Bifocal / convex** lens'],
          ],
        },
      },
      {
        title: '4. Ear Hearing Pathway, Balance Organs & Taste/Smell Summary',
        paragraphs: [
          'Remember the **three ear ossicles** in exact outside-in order: **Malleus (hammer) → Incus (anvil) → Stapes (stirrup)** pressing on the **oval window**! The ear has **TWO separate jobs**: **cochlea** for **hearing**, and **semicircular canals + utriculus/sacculus** for **dynamic & static balance**!',
        ],
        equation: 'Pinna → Ear Canal → Eardrum → Ossicles (M-I-S) → Oval Window → Cochlea Fluid → Auditory Nerve → Brain',
        callout: {
          kind: 'example',
          title: 'Worked Paper 2 Pupil Reflex (Bright Light) Check',
          body: '• In **BRIGHT light**: **Circular iris muscles CONTRACT**, radial muscles relax → pupil **constricts (narrows)** to protect retina from excess light!\n• In **DIM light**: **Radial iris muscles CONTRACT**, circular relax → pupil **dilates (widens)** to admit more light.\n• **Eustachian tube** equalises **air pressure** across the eardrum (links middle ear → pharynx).',
        },
      },
    ],
    examTraps: [
      'The **blind spot** (optic disc) has **NO rods or cones** because the optic nerve exits there; the **fovea (yellow spot)** has the **highest cone density** for sharpest daylight colour vision!',
    ],
  },
  '0-2-12': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Antagonistic Muscles',
        definition: 'Pairs of skeletal muscles that pull in opposite directions across a joint so one contracts while the other relaxes (e.g. biceps flexes, triceps extends the elbow).',
      },
    ],
    sections: [
      {
        title: '4. Diagnostic Features of Vertebrae & Plant Tissue Identification (Paper 3)',
        paragraphs: [
          'WAEC Paper 3 frequently places **a bone specimen (Atlas, Axis, Cervical, Thoracic, Lumbar)** on the desk and asks you to **identify it + state 2 diagnostic features**! Also know **tendons** (**muscle → bone**, inelastic) vs **ligaments** (**bone → bone**, elastic!).',
        ],
        table: {
          headers: ['Vertebra (Human Count)', 'Key Diagnostic Features for Paper 3'],
          rows: [
            ['Atlas (C1, ×1)', 'NO centrum, NO neural spine, huge neural canal, **two concave facets** (nodding “yes”!).'],
            ['Axis (C2, ×1)', 'Has **odontoid process (peg)** that fits Atlas (turning head “no”!).'],
            ['Cervical (C3–C7, ×5)', '**Vertebrarterial canals** (holes in transverse processes) + **forked (bifid)** neural spine.'],
            ['Thoracic (×12)', '**Long backward-sloping neural spine** + rib articular facets on centrum.'],
            ['Lumbar (×5)', '**Massive thick centrum** + long forward-pointing transverse processes (weight bearing!).'],
          ],
        },
      },
    ],
    examTraps: [
      '**Tendon** connects **muscle to bone** (inelastic collagen); **ligament** connects **bone to bone** (slightly elastic to stabilise joints)! And **collenchyma** (alive, cellulose) vs **sclerenchyma** (dead, lignified)!',
    ],
  },
};
