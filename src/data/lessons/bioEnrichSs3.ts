import { LessonEnrichment } from './chemEnrichSs1';

export const BIO_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '0-3-0': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Transcription & Translation',
        definition: 'Transcription copies a DNA gene template into messenger RNA (mRNA) inside the nucleus; translation reads mRNA codons at ribosomes using tRNA anticodons to assemble an amino-acid chain.',
      },
    ],
    sections: [
      {
        title: '4. DNA Base-Pairing Math (Chargaff’s Rule), Codons & Mitosis vs Meiosis Matrix',
        paragraphs: [
          'JAMB & WAEC love **Chargaff’s base-percentage problems** (`A = T`, `G = C`, total = 100%) and **DNA → mRNA transcription** (replace `T` with **`U` (Uracil)** in RNA!). Remember: **1 codon = 3 bases = 1 amino acid**!',
        ],
        equation: 'DNA: A = T, G = C (A + G = T + C = 50%) | Transcription: DNA A→U, T→A, C→G, G→C | Gametes = 2ⁿ (n = haploid pairs)',
        callout: {
          kind: 'example',
          title: 'Worked Base-Pairing & Mitosis/Meiosis Calculation',
          body: '• **Chargaff Problem**: If a DNA molecule contains **22% Adenine (A)**, find % Cytosine (C).\n  `T = A = 22%` → `A + T = 44%` → `G + C = 100% − 44% = 56%` → `C = 56% ÷ 2` = **28%**!\n• **Transcription**: DNA template **`3′-TAC GGA CCT-5′`** → mRNA = **`5′-AUG CCU GGA-3′`** (**3 codons → 3 amino acids**).\n• **Meiosis variation check**: Human (`n = 23`) produces `2²³` = **8,388,608** unique gametes *even before crossing-over* (Prophase I chiasmata)!',
        },
      },
    ],
    examTraps: [
      '**DNA** uses **Thymine (T)** and **deoxyribose** (double-stranded); **RNA** uses **Uracil (U)** and **ribose** (single-stranded) — never write **T** inside an mRNA sequence!',
    ],
  },
  '0-3-1': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Sex-Linked Trait',
        definition: 'A characteristic controlled by a gene carried on a sex chromosome (almost always the X chromosome), such as haemophilia and red-green colour blindness — expressed far more often in males.',
      },
    ],
    sections: [
      {
        title: '4. Worked Carrier-Mother Cross, Sickle-Cell Probability & ABO Crosses',
        paragraphs: [
          'Always draw the **4-box Punnett square** showing **parental phenotypes → genotypes → gametes → F₁ genotypes → phenotypic ratio** to claim **full Paper 2 marks**! Remember males (`XY`) have only **one X chromosome**, so they cannot be "carriers" of X-linked recessive traits.',
        ],
        equation: 'AS × AS → 1 AA (25%) : 2 AS (50% trait/carrier) : 1 SS (25% sickle-cell anaemia) | Sex: XX × XY → 1:1',
        callout: {
          kind: 'example',
          title: 'Worked Sex-Linked & ABO Blood-Group Problems',
          body: '• **Colour blindness**: Normal carrier mother **`XᴮXᵇ`** × Normal father **`XᴮY`** → Offspring: **`XᴮXᴮ`** (normal girl), **`XᴮXᵇ`** (carrier girl), **`XᴮY`** (normal boy), **`XᵇY`** (**colour-blind boy**)! → **25% of all children**, **50% of sons**, **0% of daughters** affected.\n• **ABO paternity check**: Heterozygous Group A (`Iᴬi`) × Heterozygous Group B (`Iᴮi`) → **`IᴬIᴮ` (AB), `Iᴬi` (A), `Iᴮi` (B), `ii` (O)** — **ALL FOUR blood groups** are possible in 1 : 1 : 1 : 1 ratio!',
        },
      },
    ],
    examTraps: [
      'A **normal father (`XᴮY`)** passes his **Xᴮ** to **ALL daughters**, so a **colour-blind or haemophiliac girl** can **only** be born if her **father IS affected**!',
    ],
  },
  '0-3-2': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Test Cross (Back Cross)',
        definition: 'Crossing an organism showing a dominant phenotype (unknown genotype: TT or Tt) with a homozygous recessive organism (tt) to reveal whether it is pure-breeding or heterozygous.',
      },
    ],
    sections: [
      {
        title: '4. Worked Hardy–Weinberg Intro, Monohybrid Counts & Dihybrid Ratio Fractions',
        paragraphs: [
          'WAEC & JAMB turn Mendel’s **3 : 1** and **9 : 3 : 3 : 1** ratios into **actual seed counts**! Always divide by **4** (monohybrid) or **16** (dihybrid) before multiplying by the total offspring count.',
        ],
        equation: 'Monohybrid F₂: 3:1 (1:2:1 geno.) | Dihybrid F₂: 9:3:3:1 (out of 16) | Test Cross (Tt × tt): 1:1 | (TtRr × ttrr): 1:1:1:1',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Genetics Word Problem (Count Prediction)',
          body: 'Problem: Two heterozygous tall round-seeded peas (**`TtRr × TtRr`**) produce **640 seeds**. How many are expected to be **(a) tall & wrinkled** and **(b) dwarf & round**?\n• From `9 : 3 : 3 : 1`: Tall-Round = `9/16`, Tall-Wrinkled = **`3/16`**, Dwarf-Round = **`3/16`**, Dwarf-Wrinkled = `1/16`.\n• (a) Tall & wrinkled = `(3 ÷ 16) × 640` = **120 seeds**.\n• (b) Dwarf & round = `(3 ÷ 16) × 640` = **120 seeds**.\n• *Check*: `360 + 120 + 120 + 40 = 640` ✓!',
        },
      },
    ],
    examTraps: [
      '**Incomplete dominance** (e.g. red × white snapdragon → **pink**) gives a **`1 : 2 : 1` phenotypic ratio** in F₂ — NOT `3 : 1` — because the heterozygote has its own distinct intermediate phenotype!',
    ],
  },
  '0-3-3': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Mutation',
        definition: 'A sudden, permanent, heritable change in the base sequence of DNA (gene mutation) or in chromosome structure/number (chromosomal mutation, e.g. Down’s syndrome = trisomy 21).',
      },
    ],
    sections: [
      {
        title: '4. Continuous vs Discontinuous Graph Shapes & Blood/Fingerprint Application',
        paragraphs: [
          'Paper 3 asks you to plot class **height / leaf-length** (produces a smooth **bell-shaped normal curve** → **continuous variation**, polygenic + environment!) versus **tongue rolling / ABO blood group / fingerprints** (distinct separate **bars with gaps** → **discontinuous variation**, single-gene, unaffected by environment!).',
        ],
        table: {
          headers: ['Feature', 'Continuous Variation', 'Discontinuous Variation'],
          rows: [
            ['Graph shape', 'Smooth **bell-shaped** histogram/curve', 'Separate non-touching **bars**'],
            ['Genetic control', 'Many genes (**polygenic**) + **environment**', 'Single gene (few alleles); **no environment**'],
            ['Intermediates', 'Yes — infinite grades between extremes', '**No intermediates** (either/or classes)'],
            ['WAEC Examples', 'Height, weight, skin colour, leaf length, IQ', 'ABO blood group, tongue rolling, sex, fingerprints, attached earlobe'],
          ],
        },
      },
    ],
    examTraps: [
      'A **fingerprint pattern** (arch, loop, whorl, compound) is a **morphological discontinuous trait** unique even in **identical twins** (formed by subtle womb pressure!), used in **forensics & crime detection**!',
    ],
  },
  '0-3-4': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Homologous vs Analogous Structures',
        definition: 'Homologous structures share the same ancestral origin/basic plan (pentadactyl limb in human, bat, whale) indicating divergent evolution; analogous structures share the same function but different origins (bird wing vs insect wing) indicating convergent evolution.',
      },
      {
        term: 'Vestigial Organ',
        definition: 'A reduced, non-functional remnant of a structure that was useful in an ancestral species (e.g. human appendix, coccyx/tailbone, wisdom teeth, pelvic bones in whales).',
      },
    ],
    sections: [
      {
        title: '3. Lamarck vs Darwin Side-by-Side Giraffe Essay Scheme (Paper 2)',
        paragraphs: [
          'A **classic 10-mark Paper 2 essay** asks you to contrast **Lamarck’s Theory (1809)** with **Darwin’s Natural Selection (1859)** using the **long-necked giraffe**! Always mention **August Weismann’s mouse-tail experiment** (cutting tails for 20+ generations still produced long-tailed mice!), which disproved **inheritance of acquired characters**.',
        ],
        table: {
          headers: ['Point', 'Lamarck (Use & Disuse)', 'Darwin / Neo-Darwinism (Natural Selection)'],
          rows: [
            ['Source of change', 'Organism’s *need* / effort stretches neck', 'Pre-existing **random genetic variation/mutation**'],
            ['Mechanism', 'Frequently used parts enlarge; unused shrink', '**Survival of the fittest** (better adapted survive & breed)'],
            ['Inheritance', 'Claims *acquired traits* pass to offspring (**FALSE**)', 'Only **heritable DNA traits** in gametes pass on (**TRUE**)'],
            ['Giraffe example', 'Short-necked giraffes stretched → long necks', 'Long-necked mutants reached food, survived & reproduced'],
          ],
        },
      },
      {
        title: '4. Geological Fossil Record & Embryology Evidence Checklist',
        paragraphs: [
          'Fossils found in **deeper/older sedimentary rock strata** are simpler and older, while **upper/younger layers** contain more complex modern forms (**transitional fossils** like ***Archaeopteryx*** link reptiles and birds: teeth/tail/claws + feathers!). Comparative biochemistry (`DNA & haemoglobin amino-acid similarity`) confirms humans share ~**98–99%** DNA similarity with chimpanzees.',
        ],
        equation: 'Divergent Evolution → Homologous (pentadactyl limb) | Convergent Evolution → Analogous (bird vs insect wing)',
        callout: {
          kind: 'example',
          title: 'Worked Paper 2 Identification: Archaeopteryx Features',
          body: '• **Reptilian features**: **Jaws with teeth**, **long bony tail**, **clawed digits on wings**.\n• **Avian (Bird) features**: **Feathers**, **wings**, **beak-like snout**.\n• **Conclusion**: Transitional fossil proving **birds evolved from reptilian ancestors**!',
        },
      },
    ],
    examTraps: [
      'A **bat wing** and a **human arm** are **homologous** (same pentadactyl bone layout); a **bat wing** and a **housefly wing** are **analogous** (no shared bones — only both fly)!',
    ],
  },
  '0-3-5': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Industrial Melanism',
        definition: 'The evolutionary shift in peppered moth (Biston betularia) populations toward dark (melanic) forms in soot-darkened industrial areas because birds more easily preyed on pale moths against dark bark.',
      },
      {
        term: 'Antibiotic Resistance',
        definition: 'Natural selection in action: rare mutated bacteria survive an antibiotic dose, reproduce rapidly, and pass resistance genes to future generations — worsened by incomplete prescriptions.',
      },
    ],
    sections: [
      {
        title: '3. Worked Natural Selection Case Studies & Speciation Overview',
        paragraphs: [
          'Paper 2 expects you to explain **peppered moth (*Biston betularia*)**, **antibiotic-resistant bacteria**, **sickle-cell trait (`AS`) vs malaria** (**heterozygote advantage** in West Africa!), and **DDT-resistant mosquitoes** using the **exact 5-step Darwinian sequence**: *Overproduction → Variation → Struggle for existence → Survival of the fittest → Inheritance of favourable alleles*.',
        ],
        equation: 'Malaria Zone (West Africa): AS survives best (resists malaria + avoids severe anaemia!) → maintains s allele in gene pool',
        callout: {
          kind: 'example',
          title: 'Worked Speciation & Balancing Selection Explanation',
          body: '• **Why hasn’t sickle-cell allele (`S`) disappeared in Nigeria?**\n  – `AA` = normal RBCs, **vulnerable to severe malaria**.\n  – `SS` = **sickle-cell anaemia** (often fatal before reproducing).\n  – **`AS` (heterozygote)** = **resistant to severe malaria** AND healthy enough to reproduce (**balanced polymorphism / heterozygote advantage**!).\n• **Allopatric Speciation**: Geographic barrier (river/mountain) isolates two populations → different environments select different alleles + mutations → eventually **reproductively isolated** = **two separate species**!',
        },
      },
      {
        title: '4. Natural vs Artificial Selection (Selective Breeding) Matrix',
        paragraphs: [
          'Compare **nature** choosing traits for **survival & reproduction** against **humans** choosing traits for **economic yield/taste/milk/speed** (e.g. breeding Sokoto Gudali cattle or high-yield maize).',
        ],
        table: {
          headers: ['Feature', 'Natural Selection', 'Artificial Selection'],
          rows: [
            ['Selecting agent', '**Environment** (predators, disease, climate)', '**Humans** (farmers, breeders)'],
            ['Goal / Outcome', 'Survival & adaptation to habitat', 'Desired **yield, speed, flavour, or appearance**'],
            ['Speed / Timescale', 'Very **slow** (thousands–millions of years)', '**Fast** (a few generations)'],
            ['Genetic diversity', 'Generally maintains adaptive variation', 'Often **reduces diversity** (inbreeding risk!)'],
          ],
        },
      },
    ],
    examTraps: [
      'Bacteria do **NOT** mutate *because* they meet an antibiotic — **resistant mutants already existed randomly** before treatment; the antibiotic merely **kills the non-resistant majority**, allowing mutants to dominate!',
    ],
  },
  '0-3-6': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Carrying Capacity (K)',
        definition: 'The maximum stable population size that a given habitat can support indefinitely with its available food, water, space, and shelter.',
      },
      {
        term: 'Capture–Recapture (Lincoln Index)',
        definition: 'A field estimation method for mobile animals using the proportion of marked individuals recaptured in a second random sample.',
      },
    ],
    sections: [
      {
        title: '3. Worked Capture–Recapture (Lincoln Index) & Birth/Death Rate Math',
        paragraphs: [
          'Paper 3 & JAMB **frequently calculate mobile animal populations** (fish, lizards, grasshoppers, snails) using the **Lincoln Index** AND calculate **net population growth** from natality, mortality, immigration, and emigration!',
        ],
        equation: 'N = (M₁ × N₂) ÷ R   |   Growth Rate = (Births + Immigration) − (Deaths + Emigration)',
        callout: {
          kind: 'example',
          title: 'Worked WAEC Capture–Recapture Calculation',
          body: 'A biologist catches, marks, and releases **40 tilapia fish (`M₁`)** in a pond. One week later, **50 fish (`N₂`)** are caught, of which **8 are marked (`R`)**. Estimate total fish population.\n• `N = (M₁ × N₂) ÷ R = (40 × 50) ÷ 8 = 2,000 ÷ 8` = **250 fish**!\n• **4 Key Assumptions**: Mark does NOT harm/attract predators; marks do NOT wash off; marked fish **mix randomly**; **no migration/births/deaths** between samples!',
        },
      },
      {
        title: '4. Density-Dependent vs Density-Independent Factors & S vs J Curves',
        paragraphs: [
          'Know which factors intensify as crowding rises (**density-dependent**: disease, parasitism, food competition, predation) versus those hitting regardless of population size (**density-independent**: drought, flood, bushfire, earthquake, extreme cold).',
        ],
        table: {
          headers: ['Population Curve', 'Shape & Phases', 'Meaning & Real Example'],
          rows: [
            ['S-shaped (Sigmoid / Logistic)', 'Lag → Exponential → Decelerating → **Plateau at K**', 'Limited by **carrying capacity** (yeast in flask, sheep on island).'],
            ['J-shaped (Exponential)', 'Steep unchecked upward curve → sudden crash', 'Abundant resources initially, then **acute shortage/toxic waste** (locust swarm, algal bloom).'],
          ],
        },
      },
    ],
    examTraps: [
      'A **high-visibility bright red paint mark** on a grasshopper violates capture–recapture assumptions because predators spot marked individuals faster — shrinking `R` and **overestimating total population `N`**!',
    ],
  },
  '0-3-7': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Eutrophication',
        definition: 'Nutrient enrichment of lakes/rivers by fertiliser/sewage runoff triggering rapid algal blooms; when algae die, bacterial decay depletes dissolved oxygen (high BOD) and suffocates fish.',
      },
      {
        term: 'Bioaccumulation & Biomagnification',
        definition: 'Build-up of persistent non-biodegradable toxins (e.g. DDT, mercury) inside an organism and their increasing concentration at higher trophic levels along a food chain.',
      },
    ],
    sections: [
      {
        title: '3. Three-Way Exam Comparison: Greenhouse Effect vs Ozone Depletion vs Acid Rain',
        paragraphs: [
          'Candidates **lose marks every year** by mixing up **`CO₂`**, **`CFCs`**, and **`SO₂/NOₓ`**! Memorise this exact 1-line link: **Greenhouse = `CO₂/CH₄` traps IR heat** | **Ozone hole = `CFCs` destroy `O₃` → UV-B skin cancer** | **Acid rain = `SO₂/NOₓ` + rain → `H₂SO₄/HNO₃`**!',
        ],
        table: {
          headers: ['Phenomenon', 'Main Pollutant Gases', 'Direct Effects & Control'],
          rows: [
            ['Enhanced Greenhouse / Global Warming', '**CO₂, CH₄ (methane), N₂O**', 'Melting ice caps, rising sea levels, flooding, heatwaves → cut fossil fuels, reforest!'],
            ['Ozone Layer Depletion', '**CFCs** (old fridges/aerosols/halons)', 'More **UV-B rays** reach Earth → **skin cancer, cataracts**, plankton damage → Montreal Protocol!'],
            ['Acid Rain (`pH < 5.6`)', '**SO₂ and NOₓ** (coal/smelters/cars)', 'Kills fish/forests, leaches soil Ca²⁺, corrodes **marble/limestone buildings** → scrubbers!'],
          ],
        },
      },
      {
        title: '4. Step-by-Step Eutrophication Chain & Nigerian Oil-Spill Effects',
        paragraphs: [
          'For **6 marks in Paper 2**, write eutrophication strictly in order: **(1) Nitrate/phosphate runoff → (2) Algal bloom blocks sunlight → (3) Submerged plants die → (4) Aerobic bacteria decompose dead algae → (5) Dissolved `O₂` plummets → (6) Fish & aquatic animals suffocate**. In the **Niger Delta**, crude oil spills coat bird feathers, clog fish gills, block light/gas diffusion on water, and sterilise farmland.',
        ],
        equation: 'Excess N/P → Algal Bloom → Light Blocked → Decay Bacteria Multiply → Dissolved O₂ ↓ (High BOD) → Fish Death',
        callout: {
          kind: 'example',
          title: 'Worked Paper 2 Trap: Carbon Monoxide (CO) Poisoning',
          body: 'Exhaust fumes from generators/cars release **CO** (incomplete combustion). **CO** binds irreversibly to **haemoglobin** (~250× stronger than `O₂`!) forming **carboxyhaemoglobin**, preventing blood from carrying oxygen → tissues suffocate silently (**headache → coma → death**!).',
        },
      },
    ],
    examTraps: [
      '**Carbon monoxide (CO)** kills by binding haemoglobin as **carboxyhaemoglobin** — **it is NOT the main greenhouse gas** (that is **CO₂**)! And **ozone depletion** is caused by **CFCs**, **NOT CO₂**!',
    ],
  },
  '0-3-8': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Conservation',
        definition: 'The planned, sustainable management and wise use of natural resources (forests, wildlife, water, soil, minerals) so they remain available for present and future generations.',
      },
    ],
    sections: [
      {
        title: '3. Five Core Nigerian Conservation Parks & Reserves (Paper 2 Marks)',
        paragraphs: [
          'Name **real Nigerian game reserves & national parks** in WAEC essays for top marks — examiners explicitly reward local West African examples alongside **in-situ** (protecting species inside their natural habitat) vs **ex-situ** (zoos, seed banks, botanical gardens)!',
        ],
        table: {
          headers: ['Resource / Strategy', 'Named Nigerian Examples / Practical Methods'],
          rows: [
            ['National Parks & Game Reserves', '**Yankari** (Bauchi), **Cross River** (Cross River), **Gashaka-Gumti** (Taraba/Adamawa), **Kainji Lake** (Niger/Kwara), **Okomu** (Edo).'],
            ['Soil Conservation', 'Contour ploughing, terracing, strip cropping, crop rotation, cover crops, windbreaks, mulching, avoiding overgrazing.'],
            ['Forest Conservation', '**Afforestation** (new forest), **reforestation** (replanting cleared forest), selective felling, anti-bush-burning laws.'],
            ['Water & Fisheries', 'Anti-poison/anti-dynamite fishing laws, **minimum net mesh size** (saves fry!), sewage treatment before discharge.'],
          ],
        },
      },
      {
        title: '4. Renewable vs Non-Renewable Resources & Sustainable Yield Scheme',
        paragraphs: [
          'Distinguish **renewable resources** (replenishable naturally if not over-harvested: forests, wildlife, freshwater, soil, wind, solar) from **non-renewable resources** (finite stock formed over millions of years: **crude oil, coal, natural gas, tin, columbite, iron ore**).',
        ],
        equation: 'Afforestation (plant on bare/new land) ≠ Reforestation (replant cleared forest) | In-situ (park) ≠ Ex-situ (zoo/seed bank)',
        callout: {
          kind: 'example',
          title: 'Worked Paper 2 Essay Outline: 4 Barriers to Conservation in West Africa',
          body: '1. **Poverty & high demand for bushmeat/firewood** (short-term survival pressure).\n2. **Poaching & illegal logging** (weak enforcement & underfunded rangers).\n3. **Rapid urbanisation, mining & oil spills** (habitat destruction).\n4. **Inadequate public education & bush-burning culture** during dry season.',
        },
      },
    ],
    examTraps: [
      '**Conservation** does **NOT** mean "never touching a resource" — it means **wise, sustainable use + protection** (**preservation** means leaving untouched strictly)!',
    ],
  },
  '0-3-9': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Climax Community',
        definition: 'The final, stable, self-perpetuating community of organisms in ecological succession that stays in equilibrium with the local climate and soil until disturbed.',
      },
      {
        term: 'Pioneer Species',
        definition: 'The first hardy organisms (e.g. lichens and mosses on bare rock) to colonise a barren habitat, modifying it so less hardy species can later establish.',
      },
    ],
    sections: [
      {
        title: '3. Exact Primary Xerosere (Bare Rock) vs Hydrosere (Pond) Stage Sequence',
        paragraphs: [
          'Paper 2 essays regularly award marks for **putting succession stages in exact chronological order**! Remember **primary succession** starts with **NO soil** (bare rock/cooled lava/sand dune) and takes **hundreds to thousands of years**, whereas **secondary succession** starts where **soil & seeds already remain** (abandoned farm, burnt forest) and recovers much **faster**!',
        ],
        equation: 'Xerosere: Bare Rock → Lichens/Mosses → Herbs/Grasses → Shrubs → Climax Forest | Hydrosere: Open Water → Submerged → Floating → Reeds → Swamp → Forest',
        callout: {
          kind: 'example',
          title: 'Worked Paper 2 Trend Check: Pioneer → Climax Community',
          body: 'As succession advances from pioneer stage to climax forest:\n• **Soil depth, humus & water retention** → **INCREASE**.\n• **Species diversity, biomass & structural height** → **INCREASE**.\n• **Food-web complexity & ecosystem stability** → **INCREASE**.\n• **Rate of change & harsh surface microclimate fluctuation** → **DECREASE** (stabilises!).',
        },
      },
      {
        title: '4. Primary vs Secondary Succession Diagnostic Comparison',
        paragraphs: [
          'Use this table directly whenever a question asks you to compare **bare rock** vs **abandoned farmland / burnt grassland**.',
        ],
        table: {
          headers: ['Criterion', 'Primary Succession', 'Secondary Succession'],
          rows: [
            ['Starting surface', 'Barren rock, cooled lava, new sand dune (**no soil**)', 'Cleared farm, burnt/logged forest (**soil intact**)'],
            ['First colonisers', 'Hardy **lichens & mosses** (break rock via acids)', 'Fast-growing **weeds, grasses, dormant seeds**'],
            ['Time to climax', 'Very **slow** (centuries to millennia)', 'Much **faster** (decades to ~100 years)'],
            ['Initial humus', '**Zero**', '**Already present** in soil'],
          ],
        },
      },
    ],
    examTraps: [
      'Lichens are the **pioneer colonisers on bare rock (xerosere)** because they secrete **weak acids** that weather rock and trap dust to start **first soil formation** — grasses **cannot** grow on bare rock first!',
    ],
  },
  '0-3-10': {
    extraMinutes: 4,
    definitions: [
      {
        term: 'Vector',
        definition: 'An organism (often an insect) that carries and transmits a disease-causing pathogen from an infected host to a healthy host without usually suffering the disease itself.',
      },
      {
        term: 'Active vs Passive Immunity',
        definition: 'Active immunity develops when the body makes its own antibodies (after infection or vaccination, long-lasting); passive immunity receives ready-made antibodies (mother’s milk/placenta or antiserum, immediate but temporary).',
      },
    ],
    sections: [
      {
        title: '3. Vector–Pathogen–Disease Master Table (WAEC Paper 1 Guaranteed Marks!)',
        paragraphs: [
          'Candidates constantly mix up the **VECTOR** (transporter) with the **PATHOGEN** (actual microbe)! Memorise this exact table before every WAEC/JAMB exam — especially **Malaria** (`Plasmodium` = pathogen, female *Anopheles* = vector!) and **Sleeping sickness** (`Trypanosoma` = pathogen, tsetse fly = vector!).',
        ],
        table: {
          headers: ['Disease', 'Pathogen (Microbe Type)', 'Vector / Mode of Spread'],
          rows: [
            ['Malaria', '*Plasmodium* (**protozoan**)', '**Female *Anopheles* mosquito**'],
            ['Yellow Fever / Dengue', 'Virus', '***Aedes* mosquito**'],
            ['Elephantiasis (Filariasis)', 'Filarial worm (*Wuchereria*)', '***Culex* mosquito**'],
            ['Sleeping Sickness', '*Trypanosoma* (**protozoan**)', '**Tsetse fly (*Glossina*)**'],
            ['River Blindness', '*Onchocerca* (nematode worm)', '**Blackfly (*Simulium*)**'],
            ['Cholera / Typhoid', '*Vibrio* / *Salmonella* (**bacteria**)', '**Housefly** + contaminated water/food'],
            ['Bubonic Plague', '*Yersinia pestis* (bacterium)', '**Rat flea**'],
          ],
        },
      },
      {
        title: '4. Bacterial Growth Curve, Agar Culturing & Food-Preservation Methods',
        paragraphs: [
          'Microbes on **nutrient agar** follow 4 phases: **Lag** (adapting, making enzymes) → **Log/Exponential** (binary fission doubles rapidly) → **Stationary** (birth = death; nutrients running low) → **Death/Decline** (toxic waste builds up). Remember **pasteurisation** (**72°C for 15 sec** then rapid cooling) kills **pathogens** in milk without ruining taste, whereas **autoclaving (121°C under pressure)** sterilises ALL **spores**!',
        ],
        equation: 'Active Immunity (Vaccine / Infection → Memory cells, Slow, Long-term) | Passive (Antiserum / Breast milk → Fast, Short-term)',
        callout: {
          kind: 'example',
          title: 'Worked Paper 3 Agar Plate Safety & Preservation Match',
          body: '• **Agar sterilisation**: **Autoclave** at 121°C | **Petri dish taped partially** (not air-tight!) so dangerous **anaerobic pathogens** don’t grow.\n• **Food Preservation Principles**: **Salting/Sugaring** (osmotic dehydration of microbes), **Smoking/Drying** (removes water), **Freezing/Refrigeration** (slows enzymes — does **NOT** kill all microbes!), **Canning** (heat + vacuum seal).',
        },
      },
    ],
    examTraps: [
      'A **male *Anopheles* mosquito** feeds only on **plant nectar/sap** — **ONLY the female** feeds on blood (needs protein for eggs!) and transmits **malaria**!',
    ],
  },
  '0-3-11': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Recombinant DNA & Plasmid',
        definition: 'Recombinant DNA combines genetic material from two different organisms; a plasmid is a small circular DNA molecule in bacteria commonly used as a vector to carry the inserted gene.',
      },
    ],
    sections: [
      {
        title: '4. Step-by-Step Recombinant Insulin Engineering & PCR / CRISPR Summary',
        paragraphs: [
          'Paper 2 modern-biology questions love the **5-step genetic engineering of human insulin** using *E. coli*! Know the **two exact enzyme types**: **Restriction enzymes** (**“molecular scissors”**) cut DNA at specific sequences, and **DNA ligase** (**“molecular glue”**) joins the human insulin gene into the bacterial plasmid!',
        ],
        equation: 'Human Insulin Gene + Cut Plasmid —(Restriction Enzyme + DNA Ligase)→ Recombinant Plasmid → Bacteria → Pure Insulin',
        callout: {
          kind: 'example',
          title: 'Worked Paper 2 Genetic-Engineering vs Traditional Biotech Scheme',
          body: '• **Steps to make human insulin**:\n  1. Locate & cut **human insulin gene** with a **restriction enzyme**.\n  2. Cut open a bacterial **plasmid vector** with the **same restriction enzyme** (creates matching **sticky ends**!).\n  3. Seal gene into plasmid using **DNA ligase** → **recombinant plasmid**.\n  4. Insert plasmid into ***E. coli* bacterium** (transformation).\n  5. Culture bacteria in a **fermenter** and harvest/purify **insulin** (safer than pig/cow insulin!).\n• **Biogas digester**: anaerobic bacteria ferment **animal dung/waste → methane (`CH₄`)** for clean cooking fuel!',
        },
      },
    ],
    examTraps: [
      '**Restriction enzymes** *cut* DNA at specific palindromic sites, while **DNA ligase** *glues/joins* the DNA fragments together — never swap their names!',
    ],
  },
};
