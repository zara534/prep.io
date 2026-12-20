import { TopicLesson } from './types';

export const CHEM_SS2_PART_3: TopicLesson[] = [
  {
    topicId: '1-2-13',
    readMinutes: 9,
    definitions: [
      {
        term: 'Isotopes of Hydrogen',
        definition:
          'Hydrogen occurs naturally as three isotopes: Protium (¹₁H, 0 neutrons, 99.98%), Deuterium (²₁H / D, 1 neutron, forms heavy water D₂O), and radioactive Tritium (³₁H / T, 2 neutrons).',
      },
      {
        term: 'Bosch Process (Industrial Hydrogen Manufacture)',
        definition:
          'Industrial preparation of hydrogen by passing steam over white-hot coke at ~1,000°C to produce Water Gas (CO + H₂), then reacting Water Gas with excess steam over Iron(III) oxide catalyst at 450°C (water-gas shift reaction) to oxidise CO into CO₂, which is scrubbed out under pressure with water or KOH.',
      },
      {
        term: 'Hydrides',
        definition:
          'Binary compounds of hydrogen with another element: Ionic/Saline hydrides with Group 1/2 metals (NaH, CaH₂, where H is −1!), Covalent/Molecular hydrides with non-metals (NH₃, H₂O, CH₄, HCl), and Metallic/Interstitial hydrides with transition metals (e.g. PdHₓ).',
      },
    ],
    bigIdea:
      'Hydrogen is the lightest element in the universe and sits in a class of its own—losing 1 electron like Group 1 metals (H⁺) OR gaining/sharing 1 electron like Group 17 Halogens (H⁻ / H₂)!',
    sections: [
      {
        title: '1. Isotopes, Laboratory Preparation, Drying & Collection',
        paragraphs: [
          'Hydrogen sits uniquely at the top of the Periodic Table—capable of losing 1e⁻ like Group 1 (H⁺), gaining 1e⁻ like Group 17 (H⁻), or sharing 1 pair (H₂). Its three isotopes are Protium (¹₁H, 0 neutrons), Deuterium (²₁H, 1 neutron, heavy water D₂O), and radioactive Tritium (³₁H, 2 neutrons).',
        ],
        bullets: [
          {
            label: 'Lab Preparation & Catalyst',
            detail: 'React granulated Zinc (trace Cu²⁺ impurity or CuSO₄ catalyst speeds reaction; ultra-pure Zn reacts slowly!) with dilute HCl or H₂SO₄ in a Kipp’s apparatus: Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑. Never use HNO₃!',
          },
          {
            label: 'Drying, Collection & Test',
            detail: 'Dry wet H₂ through anhydrous CaCl₂ or conc. H₂SO₄. Collect wet H₂ over water, or dry H₂ by UPWARD DELIVERY (inverted jar, 14.4× lighter than air!). Confirmatory test: burns with pale-blue flame giving a sharp squeaky "POP" with a lighted splint.',
          },
        ],
        equation:
          'Lab: Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)↑   |   Bosch: C(s) + H₂O(g) → CO + H₂  ──[+H₂O, Fe₂O₃ 450°C]──▶  CO₂ + 2H₂',
      },
      {
        title: '2. Industrial Manufacture (Bosch Process) & Three Types of Hydrides',
        paragraphs: [
          'Large-scale hydrogen comes either from steam-reforming natural gas (CH₄ + H₂O → CO + 3H₂) or the classic Bosch Process using white-hot coke and steam (C + H₂O → Water Gas CO + H₂), followed by the water-gas shift over Fe₂O₃ at 450°C (CO + H₂O → CO₂ + H₂) and scrubbing CO₂ under pressure with water or KOH.',
        ],
        table: {
          headers: ['Hydride Class', 'Elements Combining', 'Bonding & Notable Properties'],
          rows: [
            ['Ionic / Saline Hydrides (H = −1)', 'Group 1 & Group 2 metals (NaH, KH, CaH₂)', 'White high-m.p. ionic solids; react violently with cold water liberating H₂↑ (CaH₂ + 2H₂O → Ca(OH)₂ + 2H₂)'],
            ['Covalent / Molecular Hydrides', 'Non-metals (CH₄, NH₃, H₂O, HCl)', 'Discrete low-m.p. gases/liquids; H is δ⁺ (except PH₃/SiH₄); NH₃/H₂O/HF form H-bonds'],
            ['Metallic / Interstitial Hydrides', 'Transition metals (PdHₓ, TiH₁.₇)', 'Non-stoichiometric alloys where tiny H atoms sit in metal crystal gaps (H₂ storage)'],
          ],
        },
      },
      {
        title: '3. Reactivity of Metals with Water/Steam, Reducing Power & Uses',
        paragraphs: [
          'Hydrogen gas reduces hot oxides of less reactive metals back to pure metal (CuO + H₂ → Cu(pink) + H₂O; Fe₃O₄ + 4H₂ → 3Fe + 4H₂O). Compare how metals react with water vs steam:',
        ],
        table: {
          headers: ['Metal', 'Condition Needed', 'Reaction Products & Observation'],
          rows: [
            ['K, Na', 'Cold water (violent)', '2Na + 2H₂O → 2NaOH + H₂↑ (K ignites lilac flame; Na darts sizzling on surface)'],
            ['Ca', 'Cold water (steady)', 'Ca + 2H₂O → Ca(OH)₂(cloudy) + H₂↑ (Ca sinks in water)'],
            ['Mg', 'Very slow cold / brisk STEAM', 'Mg + H₂O(g) → MgO + H₂↑ (intense white glow)'],
            ['Zn, Fe', 'Red-hot metal + STEAM', 'Zn + H₂O → ZnO + H₂;  3Fe + 4H₂O ⇌ Fe₃O₄ + 4H₂ (reversible!)'],
            ['Cu, Ag, Au', 'NO reaction even with steam', 'Unchanged (sit below Hydrogen in Activity Series)'],
          ],
        },
        bullets: [
          {
            label: 'Major Industrial Uses',
            detail: 'Haber NH₃ manufacture (N₂ + 3H₂), catalytic hydrogenation of vegetable oil to margarine (Ni catalyst, ~180°C), oxy-hydrogen cutting blowpipes, clean rocket/fuel-cell energy, and methanol synthesis. Helium replaced H₂ in balloons because H₂ is explosively flammable!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Collection & Position Traps',
          body: 'Dry H₂ is collected by UPWARD DELIVERY (inverted gas jar pointing DOWNWARD—displacing heavier air downward!). And in CaH₂ or NaH, Hydrogen has oxidation state −1!',
        },
      },
    ],
    examTraps: [
      'Dilute HNO₃ does NOT yield H₂ with Zinc; use dilute HCl or H₂SO₄ instead.',
      'Dry H₂ is collected by UPWARD delivery (downward displacement of air) because H₂ is lighter than air.',
      'In ionic metal hydrides (NaH, CaH₂), Hydrogen has oxidation state −1, and adding water releases H₂ rapidly: CaH₂ + 2H₂O → Ca(OH)₂ + 2H₂↑.',
    ],
    recap: [
      'Three isotopes: Protium (¹H), Deuterium (²H), Tritium (³H).',
      'Lab prep: Granulated Zn + dil. HCl/H₂SO₄; dry with CaCl₂/H₂SO₄; test = "pop" with lighted splint.',
      'Bosch process: Steam + red-hot coke → Water gas (CO + H₂), then shift with steam over Fe₂O₃ catalyst and wash out CO₂.',
      'Uses: Ammonia (Haber), margarine hydrogenation (Ni catalyst), rocket fuel, reducing metal oxides (CuO → Cu).',
    ],
    quiz: [
      {
        id: '1-2-13-q1',
        question: 'Which reagent pair is standard for preparing hydrogen gas safely in a school laboratory?',
        options: [
          'Copper turnings and dilute HNO₃',
          'Granulated zinc and dilute H₂SO₄ (or dilute HCl)',
          'Sodium metal and concentrated HCl',
          'Silver metal and cold water',
        ],
        correctIndex: 1,
        explanation: 'Zn + dil. H₂SO₄ evolves H₂ steadily without dangerous explosions or oxidising acid interference.',
      },
      {
        id: '1-2-13-q2',
        question: 'Why can dry hydrogen gas be collected in an inverted gas jar by upward delivery (downward displacement of air)?',
        options: [
          'Hydrogen is acidic',
          'Hydrogen is much less dense than atmospheric air (Mr = 2 vs ~28.8)',
          'Hydrogen dissolves in nitrogen',
          'Hydrogen turns blue litmus red',
        ],
        correctIndex: 1,
        explanation: 'Light H₂ rises cleanly to the top of an inverted jar, pushing heavier air downward out the mouth.',
      },
      {
        id: '1-2-13-q3',
        question: 'What is the composition of "Water Gas" formed during the first stage of the industrial Bosch process?',
        options: [
          'CO₂ + H₂',
          'CO + H₂',
          'CH₄ + H₂O',
          'N₂ + H₂',
        ],
        correctIndex: 1,
        explanation: 'Passing steam over white-hot coke yields an equimolar mixture of carbon(II) oxide and hydrogen: C + H₂O → CO + H₂.',
      },
      {
        id: '1-2-13-q4',
        question: 'Which metal reacts reversibly with STEAM—but fails to react with cold water—to form triiron tetraoxide (Fe₃O₄) and hydrogen?',
        options: ['Potassium', 'Calcium', 'Iron', 'Copper'],
        correctIndex: 2,
        explanation: 'Red-hot iron reacts reversibly with steam: 3Fe(s) + 4H₂O(g) ⇌ Fe₃O₄(s) + 4H₂(g).',
      },
      {
        id: '1-2-13-q5',
        question: 'Which catalyst and reaction turn liquid vegetable oil into semi-solid margarine using hydrogen gas?',
        options: [
          'Iron catalyst — Esterification',
          'Finely divided Nickel catalyst — Catalytic hydrogenation (addition)',
          'Vanadium(V) oxide — Cracking',
          'MnO₂ — Saponification',
        ],
        correctIndex: 1,
        explanation: 'H₂ adds across C=C double bonds of unsaturated oils over Nickel at ~180°C.',
      },
      {
        id: '1-2-13-q6',
        question: 'Why has Helium replaced Hydrogen in modern weather balloons and airships?',
        options: [
          'Helium is lighter than hydrogen',
          'Helium is non-flammable and chemically inert, whereas hydrogen forms explosive mixtures with oxygen/air',
          'Hydrogen sinks in air',
          'Helium is blue in colour',
        ],
        correctIndex: 1,
        explanation: 'Despite slightly lower lift than H₂, noble gas Helium cannot catch fire or explode.',
      },
      {
        id: '1-2-13-q7',
        question: 'Which isotope of hydrogen has a nucleus containing one proton and ONE neutron, forming "heavy water" (D₂O)?',
        options: ['Protium (¹₁H)', 'Deuterium (²₁H)', 'Tritium (³₁H)', 'Hydronium (H₃O⁺)'],
        correctIndex: 1,
        explanation: 'Deuterium (mass number 2) has 1 proton + 1 neutron.',
      },
      {
        id: '1-2-13-q8',
        question: 'When dry hydrogen gas passes over heated black copper(II) oxide (CuO), what colour change is observed?',
        options: [
          'Black powder turns silvery white',
          'Black CuO powder turns reddish-brown (pink) copper metal and colourless water droplets condense',
          'Black CuO turns bright blue',
          'No reaction occurs',
        ],
        correctIndex: 1,
        explanation: 'Hydrogen reduces black CuO to metallic copper (CuO + H₂ → Cu + H₂O).',
      },
    ],
  },
  {
    topicId: '1-2-14',
    readMinutes: 9,
    definitions: [
      {
        term: 'Allotropes of Oxygen',
        definition:
          'Oxygen exists in two allotropic forms: ordinary Dioxygen (O₂, odourless gas essential for respiration) and Ozone (O₃, pale blue pungent unstable gas formed by silent electric discharge in air/O₂ and vital in the stratosphere for absorbing harmful UV radiation).',
      },
      {
        term: 'Oxides (Four Classes)',
        definition:
          'Binary compounds of oxygen with another element, classified by acid-base character as Basic oxides (Na₂O, CaO), Acidic oxides (CO₂, SO₂, P₄O₁₀), Amphoteric oxides (ZnO, Al₂O₃, PbO), and Neutral oxides (CO, NO, N₂O)—plus Peroxides (Na₂O₂, H₂O₂).',
      },
      {
        term: 'Combustion',
        definition:
          'A rapid, strongly exothermic oxidation reaction accompanied by heat and usually flame/light when a substance reacts with oxygen.',
      },
    ],
    bigIdea:
      'Making up 21% of dry air and nearly half the mass of Earth’s crust, Oxygen fuels every breath and fire—yet in the upper atmosphere three O atoms join into Ozone (O₃) to shield all living DNA from UV radiation.',
    sections: [
      {
        title: '1. Lab Preparation, Fractional Distillation of Air & Oxygen Tests',
        paragraphs: [
          'Oxygen makes up ~21% of dry air by volume (by mass it is the most abundant element in Earth’s crust and oceans!). Both lab and industrial routes are tested constantly:',
        ],
        bullets: [
          {
            label: 'Lab Method 1 (Room Temp, Safest)',
            detail: 'Catalytic decomposition of Hydrogen Peroxide using black MnO₂ powder: 2H₂O₂(aq) —[MnO₂]→ 2H₂O(l) + O₂(g)↑. No heat needed!',
          },
          {
            label: 'Lab Method 2 (Thermal with Catalyst)',
            detail: 'Heating Potassium trioxochlorate(V) (KClO₃) mixed with MnO₂ catalyst at ~240°C (instead of 368°C): 2KClO₃(s) —[MnO₂, heat]→ 2KCl(s) + 3O₂(g)↑.',
          },
          {
            label: 'Industrial Prep (Fractional Distillation of Liquid Air)',
            detail: 'Scrub CO₂ (NaOH) and freeze out H₂O first so pipes do not clog; compress & cool to −200°C liquid air, then warm up column: Nitrogen (b.p. −196°C) boils off FIRST at top, leaving pure blue liquid Oxygen (b.p. −183°C) at bottom!',
          },
          {
            label: 'Collection & Confirmatory Test',
            detail: 'Slightly denser than air and slightly water-soluble (enough for aquatic fish!), collected over water. Relights a glowing wooden splint!',
          },
        ],
        equation: '2H₂O₂(aq)  ──[MnO₂]──▶  2H₂O(l) + O₂(g)↑   |   3O₂(g)  ⇌[Silent electric discharge]  2O₃(g)',
      },
      {
        title: '2. Combustion Reactions & Complete Classification of Oxides',
        paragraphs: [
          'Elements burn vigorously in pure O₂, forming five distinct oxide classes depending on metal vs non-metal character:',
        ],
        table: {
          headers: ['Oxide Type', 'Formation Example', 'Reaction with Water / Acids / Alkalis'],
          rows: [
            ['Basic Oxides', '4Na + O₂ → 2Na₂O; 2Ca + O₂ → 2CaO; 2Cu + O₂ → 2CuO', 'React with acids → Salt + H₂O (Na₂O, K₂O, CaO dissolve to give alkalis)'],
            ['Acidic Oxides', 'S + O₂ → SO₂; C + O₂ → CO₂; P₄ + 5O₂ → P₄O₁₀', 'React with alkalis → Salt + H₂O (dissolve in H₂O to form acids)'],
            ['Amphoteric Oxides (ZAP)', '2Zn + O₂ → 2ZnO; 4Al + 3O₂ → 2Al₂O₃; 2Pb + O₂ → 2PbO', 'React with BOTH acids AND strong alkalis (e.g. NaOH)'],
            ['Neutral Oxides (CON)', '2C + O₂(limited) → 2CO; NO; N₂O', 'React with NEITHER acids NOR alkalis'],
            ['Peroxides (O = −1)', '2Na + O₂(excess) → Na₂O₂ (pale yellow)', 'Contain O₂²⁻ ion; liberate O₂/H₂O₂ on contact with cold water or dil. acids'],
          ],
        },
      },
      {
        title: '3. Ozone (O₃), Stratospheric Protection & Industrial Uses',
        paragraphs: [
          'Passing a silent (spark-free) electric discharge through dry O₂ forms pale-blue, pungent Ozone (3O₂ ⇌ 2O₃). High in the stratosphere, the ozone layer shields living organisms from skin-cancer-causing UV rays—until human-made CFCs (chlorofluorocarbons) release Cl• radicals that catalytically destroy O₃!',
        ],
        bullets: [
          {
            label: 'Ozone Oxidation & Mercury Tailing',
            detail: 'Ozone is a far stronger oxidiser than O₂: turns damp KI-starch paper blue-black immediately (2KI + H₂O + O₃ → 2KOH + I₂ + O₂) and leaves a grey film on mercury ("tailing of mercury").',
          },
          {
            label: 'Industrial Uses of Oxygen',
            detail: 'Basic Oxygen Furnace steelmaking (oxidises C/S/P impurities out of pig iron), hospital breathing cylinders, oxy-acetylene (~3000°C) welding/cutting flames, and liquid-oxygen rocket oxidiser.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Gases That Relight a Glowing Splint!',
          body: 'Both Oxygen (O₂) and Dinitrogen(I) oxide (N₂O, laughing gas) relight a glowing splint! Tell them apart cleanly by mixing with colourless NO gas: O₂ instantly produces REDDISH-BROWN NO₂ fumes, whereas N₂O stays colourless!',
        },
      },
    ],
    examTraps: [
      'During fractional distillation of liquid air, NITROGEN (b.p. −196°C) distils off FIRST at the top, leaving liquid OXYGEN (b.p. −183°C) behind.',
      'Catalytic decomposition of H₂O₂ using MnO₂ produces Oxygen rapidly at room temperature WITHOUT needing any Bunsen burner.',
      'Peroxides (Na₂O₂, H₂O₂) contain the O₂²⁻ ion (O = −1) and liberate O₂ gas or H₂O₂ with cold water/acids.',
    ],
    recap: [
      'Lab prep: 2H₂O₂ —[MnO₂]→ 2H₂O + O₂ (cold) or 2KClO₃ —[MnO₂/heat]→ 2KCl + 3O₂.',
      'Industrial prep: Fractional distillation of liquid air (N₂ −196°C before O₂ −183°C).',
      'Confirmatory test: Relights a glowing splint (distinguished from N₂O by forming brown NO₂ with NO).',
      'Allotropes: Dioxygen (O₂) and Ozone (O₃, UV shield in stratosphere, strong oxidant).',
    ],
    quiz: [
      {
        id: '1-2-14-q1',
        question: 'Which laboratory reaction produces oxygen gas smoothly at room temperature without heating?',
        options: [
          'Heating calcium carbonate strongly',
          'Adding Manganese(IV) oxide (MnO₂) catalyst to aqueous Hydrogen peroxide (H₂O₂)',
          'Reacting zinc with dilute HCl',
          'Heating ammonium chloride',
        ],
        correctIndex: 1,
        explanation: 'MnO₂ catalyses rapid decomposition of H₂O₂ into water and oxygen gas at room temperature.',
      },
      {
        id: '1-2-14-q2',
        question: 'During industrial fractional distillation of liquefied air, which gas evaporates first and why?',
        options: [
          'Oxygen (−183°C) because it is denser',
          'Nitrogen (−196°C) because it has a lower boiling point than Oxygen (−183°C)',
          'Carbon dioxide because it sublimes',
          'Ozone because it is blue',
        ],
        correctIndex: 1,
        explanation: '−196°C is colder/lower than −183°C, so Nitrogen vaporises first leaving liquid Oxygen in the sump.',
      },
      {
        id: '1-2-14-q3',
        question: 'Which pair of gases BOTH relight a glowing wooden splint, yet can be distinguished by adding colourless Nitrogen(II) oxide (NO)?',
        options: [
          'CO₂ and SO₂',
          'O₂ and N₂O',
          'H₂ and Cl₂',
          'NH₃ and HCl',
        ],
        correctIndex: 1,
        explanation: 'Both O₂ and N₂O support combustion to relight a glowing splint, but only O₂ reacts with NO to form reddish-brown NO₂.',
      },
      {
        id: '1-2-14-q4',
        question: 'What is the function of Manganese(IV) oxide (MnO₂) when mixed with Potassium trioxochlorate(V) (KClO₃) during heating?',
        options: [
          'It absorbs oxygen gas',
          'It acts as a catalyst allowing KClO₃ to decompose faster at a much lower temperature',
          'It turns KClO₃ into chlorine gas',
          'It dries the gas',
        ],
        correctIndex: 1,
        explanation: 'Pure KClO₃ needs ~368°C to decompose; MnO₂ lowers the activation energy so O₂ evolves smoothly around 240°C.',
      },
      {
        id: '1-2-14-q5',
        question: 'How is the allotrope Ozone (O₃) prepared from pure oxygen gas in an ozoniser?',
        options: [
          'By boiling liquid oxygen',
          'By passing a silent electric discharge through dry oxygen gas',
          'By adding iron filings',
          'By bubbling oxygen through limewater',
        ],
        correctIndex: 1,
        explanation: 'Silent electric discharge (without sparks that destroy O₃) converts 3O₂ ⇌ 2O₃.',
      },
      {
        id: '1-2-14-q6',
        question: 'In basic steelmaking furnaces (Bessemer/Basic Oxygen process), pure oxygen is blown onto molten pig iron primarily to',
        options: [
          'cool down the furnace',
          'oxidise impurities such as carbon, sulphur, phosphorus, and silicon into removable oxides',
          'add hydrogen to steel',
          'convert iron into copper',
        ],
        correctIndex: 1,
        explanation: 'Blowing O₂ burns out excess carbon (as CO/CO₂) and other brittle impurities into slag.',
      },
      {
        id: '1-2-14-q7',
        question: 'Before liquid air is distilled industrially, why must air first pass through aqueous NaOH and cooling towers?',
        options: [
          'To add argon',
          'To remove CO₂ and water vapour, which would otherwise freeze into solid dry ice/ice and clog pipes',
          'To burn off nitrogen',
          'To turn O₂ into O₃',
        ],
        correctIndex: 1,
        explanation: 'CO₂ freezes at −78°C and H₂O at 0°C, risking blockages inside cryogenic liquefiers.',
      },
      {
        id: '1-2-14-q8',
        question: 'When clean sodium metal burns in excess dry oxygen gas, the yellow solid product formed is mainly',
        options: [
          'Sodium hydroxide (NaOH)',
          'Sodium peroxide (Na₂O₂)',
          'Sodium hydride (NaH)',
          'Sodium carbonate (Na₂CO₃)',
        ],
        correctIndex: 1,
        explanation: 'Burning Na in excess O₂ yields pale-yellow Na₂O₂ (2Na + O₂ → Na₂O₂), which releases O₂ on contact with cold water.',
      },
    ],
  },
  {
    topicId: '1-2-15',
    readMinutes: 11,
    definitions: [
      {
        term: 'Nitrogen Fixation',
        definition:
          'The conversion of chemically inert atmospheric dinitrogen gas (N₂, held by a very strong N≡N triple bond) into usable nitrogenous compounds such as ammonia (NH₃) or nitrates (NO₃⁻) via lightning, Rhizobium bacteria, or the Haber process.',
      },
      {
        term: 'Haber Process',
        definition:
          'The industrial manufacture of ammonia by reversible direct combination of dry nitrogen (from liquid air) and hydrogen (from natural gas/steam) in a 1 : 3 volume ratio at 450°C, 200 atm pressure, over a finely divided Iron catalyst promoted by Al₂O₃.',
      },
      {
        term: 'Ostwald Process',
        definition:
          'The industrial manufacture of trioxonitrate(V) acid (HNO₃) by catalytic oxidation of ammonia with air over a Platinum–Rhodium gauze catalyst at ~900°C to NO, further oxidation to NO₂, and absorption in water with air.',
      },
      {
        term: 'Brown Ring Test',
        definition:
          'The classic confirmatory test for aqueous trioxonitrate(V) ions (NO₃⁻): adding freshly prepared Iron(II) sulphate (FeSO₄) solution then carefully pouring concentrated H₂SO₄ down the tilted tube forms a brown ring of [Fe(H₂O)₅(NO)]SO₄ at the junction.',
      },
    ],
    bigIdea:
      'Air is 78% Nitrogen, yet plants starve without nitrogen fertilisers because the N≡N triple bond is nearly unbreakable! Unlocking N₂—through lightning, root-nodule bacteria, or Haber’s Iron-catalysed ammonia—feeds billions of people.',
    sections: [
      {
        title: '1. Preparing N₂, Nitrogen Cycle & Ammonia (NH₃) Chemistry',
        paragraphs: [
          'Dinitrogen (N₂) is remarkably unreactive at 25°C because its strong N≡N triple bond (945 kJ mol⁻¹) demands extreme heat or catalysts to split. In nature, the Nitrogen Cycle fixes N₂ via thunderstorms (NO → NO₂ → soil NO₃⁻) and legume root-nodule Rhizobium bacteria, returns ammonia by decay/nitrification (NH₄⁺ → NO₂⁻ → NO₃⁻), and closes via denitrifying bacteria returning N₂ to air.',
        ],
        bullets: [
          {
            label: 'Lab Preparation of N₂',
            detail: 'Gently warm NaNO₂ + NH₄Cl solutions (NH₄NO₂ formed decomposes smoothly: NH₄Cl + NaNO₂ → NaCl + 2H₂O + N₂↑). Chemical N₂ is ~0.5% lighter than "atmospheric N₂" (obtained by stripping CO₂/O₂ from air) because atmospheric N₂ still holds ~1% Argon!',
          },
          {
            label: 'Lab Prep of Ammonia (NH₃)',
            detail: 'Heat solid NH₄Cl + Ca(OH)₂ in a DOWNWARD-SLOPING flask (keeps condensed water away from hot glass): 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃↑. Dry ONLY with Quicklime (CaO)—never H₂SO₄ or CaCl₂! Collect by UPWARD DELIVERY (Mr = 17, lighter than air).',
          },
          {
            label: 'Tests & Fountain Experiment',
            detail: 'Only common ALKALINE gas (turns moist red litmus BLUE); produces dense WHITE smoke (NH₄Cl) with a conc. HCl rod; extreme water solubility (~700 vol/vol) drives the red-to-blue Ammonia Fountain!',
          },
        ],
        equation:
          'Haber: N₂(g) + 3H₂(g) ⇌ 2NH₃(g)   |   Ostwald: 4NH₃ + 5O₂ —[Pt/Rh, 900°C]→ 4NO + 6H₂O  →  NO₂  →  HNO₃',
      },
      {
        title: '2. Haber/Ostwald Manufacture & Oxides of Nitrogen',
        paragraphs: [
          'Haber (Fe catalyst, 450°C, 200 atm) makes NH₃ fertiliser feedstock, most of which feeds Ostwald catalytic oxidation (Pt–Rh gauze, 900°C) into HNO₃. Distinguish the three common Nitrogen oxides cleanly:',
        ],
        table: {
          headers: ['Oxide', 'Appearance & Nature', 'Key Diagnostic Reactions'],
          rows: [
            ['Dinitrogen(I) oxide (N₂O)', 'Colourless, sweet smell, NEUTRAL', 'Relights glowing splint ("laughing gas"); from heating NH₄NO₃; NO brown colour with O₂'],
            ['Nitrogen(II) oxide (NO)', 'Colourless gas, NEUTRAL', 'Turns REDDISH-BROWN (2NO + O₂ → 2NO₂) instantly on touching air!'],
            ['Nitrogen(IV) oxide (NO₂)', 'Toxic REDDISH-BROWN pungent gas, ACIDIC', 'Turns blue litmus red; mixed acid anhydride (2NO₂ + H₂O → HNO₂ + HNO₃); dimerises to pale N₂O₄ on cooling'],
          ],
        },
      },
      {
        title: '3. HNO₃ (Aqua Regia), Brown Ring Test & Nitrate Decomposition',
        paragraphs: [
          'Trioxonitrate(V) acid (HNO₃) is a fierce oxidising agent even dilute: Cu + 4HNO₃(conc) → Cu(NO₃)₂ + 2H₂O + 2NO₂↑ (brown), whereas Cu + dil. HNO₃ gives colourless NO turning brown at tube mouth. Mixing 3 vols conc. HCl + 1 vol conc. HNO₃ creates AQUA REGIA, capable of dissolving noble Gold and Platinum! Adding fresh FeSO₄ + careful conc. H₂SO₄ creates the Brown Ring ([Fe(H₂O)₅NO]²⁺) confirming NO₃⁻.',
        ],
        table: {
          headers: ['Nitrate Group', 'Metal Examples', 'Thermal Decomposition Products'],
          rows: [
            ['Group 1 alkali metals', 'NaNO₃, KNO₃', 'Metal Nitrite (NO₂⁻) + Oxygen ONLY: 2KNO₃ → 2KNO₂ + O₂↑ (NO brown fumes!)'],
            ['Moderate metals', 'Ca, Mg, Zn, Fe, Pb, Cu nitrates', 'Metal Oxide + Brown NO₂ + O₂: 2Pb(NO₃)₂ → 2PbO + 4NO₂↑ + O₂↑'],
            ['Unreactive heavy metals', 'AgNO₃, Hg(NO₃)₂', 'Pure Metal + Brown NO₂ + O₂: 2AgNO₃ → 2Ag + 2NO₂↑ + O₂↑'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Two Huge Nitrogen Exam Traps',
          body: '1) NH₄NO₃ heats into N₂O + 2H₂O, whereas NH₄NO₂ heats into N₂ + 2H₂O!  2) Heating KNO₃/NaNO₃ emits ONLY colourless O₂ (no brown NO₂!), whereas Pb(NO₃)₂ or Cu(NO₃)₂ emits brown NO₂ + O₂!',
        },
      },
    ],
    examTraps: [
      'Nitrogen from air (passing air through NaOH then hot Cu) is slightly denser than pure chemical N₂ because it still contains ~1% Argon (Ar = 40)!',
      'Dry NH₃ gas ONLY with Quicklime (CaO); collect by upward delivery (downward displacement of air).',
      'Conc. HNO₃ + Cu gives brown NO₂ gas; Dilute HNO₃ + Cu gives colourless NO gas (which turns brown on meeting air at the mouth of the tube).',
    ],
    recap: [
      'N₂ owes its chemical inertness to the strong N≡N triple covalent bond.',
      'NH₃ prep: NH₄Cl + Ca(OH)₂ heated; dried with CaO; alkaline gas turning damp red litmus blue & giving white NH₄Cl smoke with HCl.',
      'Haber (NH₃: Fe catalyst, 450°C, 200 atm) feeds Ostwald (HNO₃: Pt–Rh catalyst, 900°C).',
      'Brown ring test (fresh FeSO₄ + conc. H₂SO₄) confirms NO₃⁻ ions; K/Na nitrates decompose to nitrites + O₂ while Cu/Pb/Zn nitrates yield oxide + NO₂ + O₂.',
    ],
    quiz: [
      {
        id: '1-2-15-q1',
        question: 'Why is nitrogen gas (N₂) obtained by removing CO₂ and O₂ from atmospheric air slightly denser than pure nitrogen prepared chemically from NH₄NO₂?',
        options: [
          'Atmospheric N₂ contains water vapour',
          'Atmospheric nitrogen still contains about 1% inert noble gases (mainly Argon, Ar = 40)',
          'Chemical nitrogen has no neutrons',
          'Air nitrogen is liquid at 25°C',
        ],
        correctIndex: 1,
        explanation: 'Lord Rayleigh and William Ramsay discovered Argon precisely because air-derived N₂ was consistently ~0.5% heavier than chemical N₂.',
      },
      {
        id: '1-2-15-q2',
        question: 'Which apparatus setup is correct when preparing dry Ammonia gas from NH₄Cl and Ca(OH)₂?',
        options: [
          'Drying over conc. H₂SO₄ and collecting downward',
          'Tilting the reaction flask downward, drying through CaO (quicklime), and collecting by upward delivery',
          'Drying through fused CaCl₂ and collecting over water',
          'Heating NaNO₃ with water',
        ],
        correctIndex: 1,
        explanation: 'Downward tilt prevents condensed water cracking hot glass; CaO avoids reacting with basic NH₃; upward delivery works because NH₃ is lighter than air.',
      },
      {
        id: '1-2-15-q3',
        question: 'Which reagent pair is used in the confirmatory Brown Ring Test for trioxonitrate(V) ions (NO₃⁻)?',
        options: [
          'Dilute HCl and BaCl₂',
          'Freshly prepared FeSO₄ solution followed carefully by concentrated H₂SO₄',
          'Limewater and bromine water',
          'Aqueous NaOH and copper turnings',
        ],
        correctIndex: 1,
        explanation: 'Concentrated H₂SO₄ sinks to form a brown nitrosoiron(II) complex ring [Fe(H₂O)₅NO]²⁺ at the liquid junction.',
      },
      {
        id: '1-2-15-q4',
        question: 'What are the products formed when solid Potassium trioxonitrate(V) (KNO₃) is heated strongly?',
        options: [
          'K₂O + NO₂ + O₂',
          'KNO₂ (potassium dioxonitrate(III)) and Oxygen gas ONLY',
          'Pure K metal + NO₂ + O₂',
          'NH₃ + O₂',
        ],
        correctIndex: 1,
        explanation: 'Group 1 nitrates (NaNO₃, KNO₃) are thermally stable enough to decompose only to nitrites and oxygen without releasing brown NO₂.',
      },
      {
        id: '1-2-15-q5',
        question: 'In the industrial Ostwald Process for manufacturing nitric acid (HNO₃), ammonia is first oxidised with air over which catalyst?',
        options: [
          'Finely divided Iron at 450°C',
          'Platinum–Rhodium gauze at ~900°C',
          'Nickel powder at 180°C',
          'Vanadium(V) oxide at 450°C',
        ],
        correctIndex: 1,
        explanation: 'Pt–Rh gauze converts 4NH₃ + 5O₂ → 4NO + 6H₂O selectively.',
      },
      {
        id: '1-2-15-q6',
        question: 'What is observed when a glass rod dipped in concentrated hydrochloric acid is brought near the mouth of a gas jar containing ammonia?',
        options: [
          'Reddish-brown fumes',
          'Dense white fumes of solid ammonium chloride (NH₄Cl)',
          'Glowing splint relights',
          'Blue precipitate falls out',
        ],
        correctIndex: 1,
        explanation: 'NH₃(g) + HCl(g) → NH₄Cl(s) produces unmistakable dense white smoke.',
      },
      {
        id: '1-2-15-q7',
        question: 'Why does dinitrogen gas (N₂) fail to react readily with oxygen or metals at ordinary room temperature?',
        options: [
          'Nitrogen atoms have zero protons',
          'The two nitrogen atoms are held together by a very strong N≡N triple covalent bond',
          'Nitrogen is a noble gas',
          'Nitrogen is insoluble in acid',
        ],
        correctIndex: 1,
        explanation: 'Breaking the 945 kJ mol⁻¹ triple bond demands huge activation energy (lightning, high-T engines, or catalysts).',
      },
      {
        id: '1-2-15-q8',
        question: 'When concentrated HNO₃ is poured onto copper turnings, what gas and solution colour are observed?',
        options: [
          'Colourless H₂ gas and clear solution',
          'Reddish-brown NO₂ gas and green/blue Cu(NO₃)₂ solution',
          'Yellow Cl₂ gas and purple solution',
          'Pungent NH₃ gas',
        ],
        correctIndex: 1,
        explanation: 'Conc. HNO₃ oxidises Cu vigorously into Cu²⁺(aq) while liberating dense brown NO₂ fumes.',
      },
    ],
  },
  {
    topicId: '1-2-16',
    readMinutes: 10,
    definitions: [
      {
        term: 'Halogens',
        definition:
          'The reactive non-metallic elements of Group 17 (VIIA) — Fluorine (F₂), Chlorine (Cl₂), Bromine (Br₂), Iodine (I₂), and radioactive Astatine (At) — whose name means "salt-formers" because they react directly with metals to form ionic halides.',
      },
      {
        term: 'Halogen Displacement Reaction',
        definition:
          'A redox reaction in which a more reactive (more strongly oxidising) halogen higher in Group 17 oxidises and displaces a less reactive halide ion lower in the group from its aqueous solution (e.g. Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂).',
      },
      {
        term: 'Bleaching Action of Chlorine',
        definition:
          'An OXIDATIVE, PERMANENT bleaching process in which chlorine reacts with moisture to form oxochlorate(I) acid (HOCl), which releases nascent oxygen to oxidise coloured dyes into colourless compounds (Cl₂ + H₂O → HCl + HOCl; Dye + HOCl → [Dye+O] + HCl).',
      },
    ],
    bigIdea:
      'Group 17 shows the neatest physical-state ladder in Chemistry: pale yellow Gas (F₂) → greenish-yellow Gas (Cl₂) → dark reddish-brown Liquid (Br₂) → shiny purplish-black Solid (I₂)—getting darker, heavier, and LESS reactive as you go down!',
    sections: [
      {
        title: '1. Physical Trends & Redox Displacement Ladder of Group 17',
        paragraphs: [
          'All halogens form diatomic covalent molecules (X₂, ns²np⁵). Going DOWN Group 17, increasing electron count strengthens Van der Waals forces—gradually darkening colour and raising melting/boiling points from Gas → Gas → Liquid → Solid—while Oxidising Power DECREASES (F₂ > Cl₂ > Br₂ > I₂) as atomic radius and shielding increase:',
        ],
        table: {
          headers: ['Halogen', 'State & Colour (25°C)', 'Displacement & Aqueous Test'],
          rows: [
            ['Fluorine (F₂)', 'Pale yellow gas', 'Strongest oxidant; displaces Cl⁻, Br⁻, I⁻ (even oxidises H₂O → O₂)'],
            ['Chlorine (Cl₂)', 'Greenish-yellow pungent gas', 'Displaces Br⁻ (orange-brown Br₂) & I⁻ (brown I₂ / blue-black with starch)'],
            ['Bromine (Br₂)', 'Dark reddish-brown volatile liquid', 'Displaces I⁻ ONLY (cannot displace Cl⁻ or F⁻!)'],
            ['Iodine (I₂)', 'Grey-black shiny solid (purple vapour)', 'Displaces NONE; turns starch deep blue-black'],
          ],
        },
        equation: 'Cl₂(aq) + 2KI(aq) → 2KCl(aq) + I₂(aq)   |   MnO₂(s) + 4HCl(conc) —[heat]→ MnCl₂ + 2H₂O + Cl₂(g)↑',
      },
      {
        title: '2. Chlorine Preparation, Alkali Disproportionation & Bleaching',
        paragraphs: [
          'Both lab preparation and chlorine’s famous reactions with water and NaOH appear in almost every WAEC paper:',
        ],
        bullets: [
          {
            label: 'Lab Preparation & Collection',
            detail: 'Heat MnO₂ + conc. HCl (or mix cold KMnO₄ + conc. HCl without heat!). Bubble through water FIRST (removes HCl gas impurity), dry through conc. H₂SO₄, and collect by DOWNWARD DELIVERY (~2.5× denser than air).',
          },
          {
            label: 'Oxidative Bleaching (Moisture Essential!)',
            detail: 'Cl₂ + H₂O → HCl + HOCl (oxochlorate(I) acid). Unstable HOCl releases reactive [O] that oxidises coloured dyes permanently colourless (and bleaches damp litmus after briefly turning it red).',
          },
          {
            label: 'Cold vs Hot NaOH Disproportionation',
            detail: 'Cold dilute NaOH: Cl₂ + 2NaOH → NaCl + NaClO (household bleach/disinfectant) + H₂O. Hot conc. NaOH: 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ (trioxochlorate(V), weedkiller/matches) + 3H₂O.',
          },
        ],
      },
      {
        title: '3. Hydrogen Chloride (HCl) & Halide Ion Tests (AgNO₃)',
        paragraphs: [
          'HCl gas is prepared by warming rock salt with conc. H₂SO₄ (NaCl + H₂SO₄ → NaHSO₄ + HCl↑; dense white NH₄Cl smoke with NH₃). Note you CANNOT make pure HBr/HI this way because hot conc. H₂SO₄ oxidises HBr/HI into Br₂/I₂!',
        ],
        bullets: [
          {
            label: 'HCl Fountain & Dry Non-Acidity',
            detail: 'Extreme water solubility (~450 vol/vol) drives the HCl blue-to-red Fountain Experiment. Yet dry HCl dissolved in methylbenzene is non-ionic and fails to fizz with marble or turn dry litmus red.',
          },
          {
            label: 'Testing Cl⁻, Br⁻, I⁻ (Acidify with Dil. HNO₃ First!)',
            detail: 'Add dil. HNO₃ (removes CO₃²⁻; NEVER HCl!) then AgNO₃(aq): Cl⁻ → WHITE ppt (AgCl, dissolves in dil. NH₃); Br⁻ → CREAM ppt (AgBr, dissolves only in conc. NH₃); I⁻ → YELLOW ppt (AgI, insoluble in NH₃)!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Chlorine Bleaching vs SO₂ Bleaching + Dry Chlorine Trap',
          body: '1) Dry chlorine does NOT bleach dry litmus—MOISTURE is essential to generate HOCl!  2) Chlorine bleaches permanently by OXIDATION, whereas SO₂ bleaches temporarily by REDUCTION (air O₂ slowly brings back colour on old newspapers/straw!).',
        },
      },
    ],
    examTraps: [
      'Chlorine water displaces Br⁻ and I⁻, whereas Iodine cannot displace Cl⁻ or Br⁻ (oxidising power decreases down Group 17).',
      'Collect Chlorine and HCl gases by DOWNWARD delivery (upward displacement of air) because both are denser than air.',
      'In the Silver nitrate halide test, always acidify first with dilute HNO₃ (NEVER HCl, which adds Cl⁻!) to destroy interfering carbonate ions.',
    ],
    recap: [
      'Group 17 physical state shifts Gas (F₂, Cl₂) → Liquid (Br₂) → Solid (I₂) as molecular mass & Van der Waals forces rise.',
      'Reactivity / oxidising power falls down group: F₂ > Cl₂ > Br₂ > I₂.',
      'Cl₂ lab prep: MnO₂ + conc. HCl (heated) or KMnO₄ + conc. HCl (cold); bleaches moist litmus via HOCl oxidation.',
      'AgNO₃ + dil. HNO₃ halide test: Cl⁻ white (soluble dil. NH₃), Br⁻ cream, I⁻ yellow (insoluble NH₃).',
    ],
    quiz: [
      {
        id: '1-2-16-q1',
        question: 'Which halogen exists as a dark reddish-brown volatile liquid at room temperature and pressure?',
        options: ['Fluorine', 'Chlorine', 'Bromine', 'Iodine'],
        correctIndex: 2,
        explanation: 'At 25°C, F₂ and Cl₂ are gases, Br₂ is a liquid, and I₂ is a crystalline solid.',
      },
      {
        id: '1-2-16-q2',
        question: 'What is observed when chlorine water is shaken with aqueous potassium iodide (KI) followed by a few drops of starch solution?',
        options: [
          'No visible change occurs',
          'Iodine is displaced and turns the starch indicator deep blue-black',
          'A white precipitate of AgCl drops out',
          'Hydrogen gas bubbles briskly',
        ],
        correctIndex: 1,
        explanation: 'More reactive Cl₂ oxidises I⁻ to I₂ (Cl₂ + 2I⁻ → 2Cl⁻ + I₂), and free iodine complexes with starch giving a blue-black colour.',
      },
      {
        id: '1-2-16-q3',
        question: 'Why does dry chlorine gas fail to bleach a strip of dry blue litmus paper?',
        options: [
          'Dry chlorine has no mass',
          'Water is needed to react with chlorine forming oxochlorate(I) acid (HOCl), the active oxidising bleach',
          'Chlorine reacts only with sodium',
          'Bleaching requires sunlight only',
        ],
        correctIndex: 1,
        explanation: 'Cl₂ + H₂O → HCl + HOCl; HOCl releases reactive atomic oxygen [O] that oxidises dyes permanently.',
      },
      {
        id: '1-2-16-q4',
        question: 'When chlorine gas is bubbled into COLD dilute sodium hydroxide solution, the bleach solution formed contains sodium chloride and',
        options: [
          'sodium trioxochlorate(V), NaClO₃',
          'sodium oxochlorate(I), NaClO',
          'sodium sulphate, Na₂SO₄',
          'sodium hydride, NaH',
        ],
        correctIndex: 1,
        explanation: 'Cold dilute alkali gives Cl₂ + 2NaOH → NaCl + NaClO + H₂O (hot conc. NaOH yields NaClO₃ instead).',
      },
      {
        id: '1-2-16-q5',
        question: 'During the preparation of pure dry chlorine from MnO₂ and conc. HCl, why is the gas first passed through a wash bottle of water BEFORE passing through conc. H₂SO₄?',
        options: [
          'To add moisture',
          'To dissolve away hydrogen chloride (HCl) gas impurities before conc. H₂SO₄ dries the chlorine',
          'To cool down MnCl₂',
          'To convert Cl₂ into Br₂',
        ],
        correctIndex: 1,
        explanation: 'HCl gas is extremely soluble in water whereas Cl₂ is only slightly soluble, so water scrubs HCl cleanly prior to drying.',
      },
      {
        id: '1-2-16-q6',
        question: 'How do precipitates formed by Cl⁻, Br⁻, and I⁻ with acidified AgNO₃(aq) differ in colour?',
        options: [
          'Cl⁻ yellow, Br⁻ white, I⁻ blue',
          'Cl⁻ white, Br⁻ cream, I⁻ bright yellow',
          'All three form identical black precipitates',
          'Only I⁻ forms a precipitate',
        ],
        correctIndex: 1,
        explanation: 'AgCl is white (dissolves in dil. NH₃), AgBr is cream, and AgI is yellow (insoluble in NH₃).',
      },
      {
        id: '1-2-16-q7',
        question: 'Which halogen displacement reaction will NOT take place spontaneously?',
        options: [
          'Cl₂ + 2KBr → 2KCl + Br₂',
          'Br₂ + 2KI → 2KBr + I₂',
          'I₂ + 2KBr → 2KI + Br₂',
          'F₂ + 2NaCl → 2NaF + Cl₂',
        ],
        correctIndex: 2,
        explanation: 'Iodine is weaker as an oxidising agent than bromine and cannot displace Br⁻ from KBr.',
      },
      {
        id: '1-2-16-q8',
        question: 'How does bleaching by Chlorine differ from bleaching by Sulphur(IV) oxide (SO₂)?',
        options: [
          'Chlorine bleaches temporarily by reduction; SO₂ bleaches permanently by oxidation',
          'Chlorine bleaches permanently by oxidation; SO₂ bleaches temporarily by reduction (colour slowly returns in air)',
          'Both bleach only metals',
          'Neither needs water',
        ],
        correctIndex: 1,
        explanation: 'Atmospheric oxygen gradually re-oxidises dyes bleached by SO₂, whereas chlorine destroys the chromophore permanently.',
      },
    ],
  },
  {
    topicId: '1-2-17',
    readMinutes: 11,
    definitions: [
      {
        term: 'Allotropes of Sulphur',
        definition:
          'Different crystalline or amorphous forms of solid sulphur in the same physical state: Rhombic (α-sulphur, bright yellow octahedral crystals stable below 96°C), Monoclinic (β-sulphur, needle-shaped crystals stable 96°C–119°C), plus amorphous Plastic sulphur (elastic rubbery polymer formed by pouring boiling sulphur into cold water).',
      },
      {
        term: 'Frasch Process',
        definition:
          'The industrial mining method extracting underground elemental sulphur using three concentric pipes: superheated water (~170°C under pressure) melts sulphur, compressed hot air blows molten frothy sulphur to the surface via the middle pipe.',
      },
      {
        term: 'Contact Process',
        definition:
          'The industrial manufacture of tetraoxosulphate(VI) acid (H₂SO₄): burning S (or sulphide ores) to SO₂, catalytically oxidising 2SO₂ + O₂ ⇌ 2SO₃ over Vanadium(V) oxide (V₂O₅) at 450°C and 1–2 atm, absorbing SO₃ into concentrated H₂SO₄ to form OLEUM (H₂S₂O₇), then carefully diluting oleum with water.',
      },
      {
        term: 'Dehydrating vs Oxidising Action of Conc. H₂SO₄',
        definition:
          'As a dehydrating agent, hot/cold conc. H₂SO₄ removes the elements of water (2H + O) from compounds such as sugar (charred black C) and CuSO₄·5H₂O (blue → white); as a hot oxidising agent, it oxidises metals like Cu and non-metals like C/S while itself reducing to SO₂.',
      },
    ],
    bigIdea:
      'A country’s industrial output used to be measured by how much Sulphuric Acid (H₂SO₄) it consumed! Built from S₈ rings mined by Frasch’s triple pipes and converted via the Contact Process, Sulphur’s chemistry drives batteries, fertilisers, and rubber vulcanisation.',
    sections: [
      {
        title: '1. Allotropes of Sulphur & Underground Frasch Mining',
        paragraphs: [
          'Below 96°C (the transition temperature), S₈ rings pack into bright yellow octahedral Rhombic (α) sulphur; above 96°C they rearrange into needle-shaped Monoclinic (β) sulphur (enantiotropic allotropes—interconverting reversibly at 96°C!). Quenching boiling sulphur into cold water freezes long tangled chains into amorphous Plastic sulphur. Underground deposits are mined via three concentric Frasch pipes (superheated 170°C water outside, hot compressed air inside, frothy molten S pushed up the middle pipe).',
        ],
        table: {
          headers: ['Sulphur Allotrope', 'Crystal Shape & Stability', 'Solubility in CS₂'],
          rows: [
            ['Rhombic (α-sulphur)', 'Octahedral bright yellow crystals · Stable < 96°C', 'Soluble in CS₂ (insoluble in water)'],
            ['Monoclinic (β-sulphur)', 'Needle-like amber crystals · Stable 96°C–119°C', 'Soluble in CS₂; reverts to α < 96°C'],
            ['Plastic Sulphur (Amorphous)', 'Elastic brownish-yellow rubbery strands (from quenching)', 'INSOLUBLE in CS₂; slowly hardens back to α'],
          ],
        },
      },
      {
        title: '2. Comparing SO₂ vs H₂S (Prep, Reducing Power & Tests)',
        paragraphs: [
          'Both gases turn acidified purple KMnO₄ colourless and orange K₂Cr₂O₇ GREEN, yet examiners love asking you to distinguish them:',
        ],
        bullets: [
          {
            label: 'Sulphur(IV) Oxide (SO₂ — Sharp Burnt-Match Smell)',
            detail: 'Prep: warm Na₂SO₃ + dil. HCl (or Cu + hot conc. H₂SO₄). Acidic oxide turning moist blue litmus red; bleaches moist flowers/dyes temporarily by REDUCTION; reduces K₂Cr₂O₇ to clear green WITHOUT depositing yellow sulphur!',
          },
          {
            label: 'Hydrogen Sulphide (H₂S — Foul Rotten-Egg Smell)',
            detail: 'Prep: FeS + dil. HCl in Kipp’s apparatus. Reduces K₂Cr₂O₇ green WHILE depositing pale-yellow sulphur! Confirmatory Test: turns Lead(II) ethanoate paper shiny BLACK (PbS↓)! Also precipitates black CuS and white ZnS in qualitative analysis.',
          },
        ],
        equation: 'Frasch: 3 concentric pipes (170°C H₂O + compressed air)   |   H₂S Test: Pb²⁺(aq) + H₂S(g) → PbS(s, black)↓ + 2H⁺',
      },
      {
        title: '3. Contact Process (Oleum) & The Four Faces of H₂SO₄',
        paragraphs: [
          'Industrial Contact Process: (1) Burn S + O₂ → SO₂; (2) Oxidise 2SO₂ + O₂ ⇌ 2SO₃ over V₂O₅ catalyst at 450°C and 1–2 atm; (3) Dissolve SO₃ into 98% H₂SO₄ (NEVER pure water, which creates uncondensable corrosive fog!) to form OLEUM (H₂S₂O₇); (4) Dilute oleum safely: H₂S₂O₇ + H₂O → 2H₂SO₄.',
        ],
        bullets: [
          {
            label: '1) Dilute H₂SO₄ (Strong Dibasic Acid)',
            detail: 'Reacts with Zn/Mg → H₂, bases → Salt + H₂O, and CO₃²⁻ → CO₂. Copper does NOT react with dilute H₂SO₄!',
          },
          {
            label: '2) Hygroscopic Drying Agent',
            detail: 'Cold conc. H₂SO₄ dries acidic/neutral gases (Cl₂, HCl, SO₂, CO₂, O₂) without reacting—never NH₃ or H₂S!',
          },
          {
            label: '3) Fierce Dehydrating Agent',
            detail: 'Chemically strips 2H + O (as H₂O) out of sucrose sugar (C₁₂H₂₂O₁₁ → 12C black carbon froth + 11H₂O) and blue CuSO₄·5H₂O crystals (turns white anhydrous CuSO₄)!',
          },
          {
            label: '4) Hot Oxidising Agent',
            detail: 'Hot conc. H₂SO₄ oxidises Copper (Cu + 2H₂SO₄ → CuSO₄ + 2H₂O + SO₂↑), Carbon (→ CO₂ + SO₂), and Sulphur (→ SO₂)!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Classic H₂SO₄ Traps',
          body: '1) NEVER dissolve SO₃ directly in water during the Contact Process — absorb into 98% H₂SO₄ to make Oleum!  2) Copper releases SO₂ with HOT CONC. H₂SO₄, and releases NOTHING with dilute H₂SO₄!',
        },
      },
    ],
    examTraps: [
      'In the Contact Process, SO₃ is absorbed into conc. H₂SO₄ (forming Oleum H₂S₂O₇) rather than straight into water, because direct absorption produces an unmanageable corrosive acid mist.',
      '96°C is the exact transition temperature between Rhombic (<96°C) and Monoclinic (96–119°C) sulphur allotropes.',
      'Lead(II) ethanoate paper turns shiny BLACK (PbS) in H₂S gas, whereas SO₂ reduces orange K₂Cr₂O₇ to GREEN without leaving a yellow sulphur deposit.',
    ],
    recap: [
      'Crystalline sulphur allotropes: Rhombic (<96°C) & Monoclinic (>96°C), both CS₂-soluble; Amorphous Plastic sulphur is CS₂-insoluble.',
      'Frasch process uses 3 concentric pipes (superheated water + compressed air) to mine deep sulphur.',
      'Contact Process: S + O₂ → SO₂; 2SO₂ + O₂ ⇌ 2SO₃ (V₂O₅, 450°C, 1–2 atm); SO₃ + H₂SO₄ → H₂S₂O₇ → 2H₂SO₄.',
      'Dilute H₂SO₄ = strong dibasic acid; Conc. H₂SO₄ = hygroscopic drying agent, sugar dehydrator, and hot oxidising agent (evolves SO₂ with Cu).',
    ],
    quiz: [
      {
        id: '1-2-17-q1',
        question: 'Why is sulphur(VI) oxide (SO₃) absorbed into 98% H₂SO₄ to form oleum rather than dissolved directly into pure water during the Contact Process?',
        options: [
          'SO₃ does not react with water',
          'Direct reaction with water is violently exothermic and creates a dense corrosive acid mist that is hard to condense',
          'Water turns SO₃ back into solid sulphur',
          'Oleum is cheaper than water',
        ],
        correctIndex: 1,
        explanation: 'Absorbing SO₃ in conc. H₂SO₄ smoothly produces liquid oleum (H₂S₂O₇), which dilutes safely to concentrated acid.',
      },
      {
        id: '1-2-17-q2',
        question: 'What is the transition temperature at which stable yellow Rhombic sulphur changes into needle-shaped Monoclinic sulphur?',
        options: ['0°C', '96°C', '119°C', '444°C'],
        correctIndex: 1,
        explanation: 'Below 96°C rhombic (α) is stable; between 96°C and melting at 119°C monoclinic (β) is stable.',
      },
      {
        id: '1-2-17-q3',
        question: 'When concentrated H₂SO₄ is poured onto white table sugar (sucrose, C₁₂H₂₂O₁₁), the sugar swells into a black porous mass of carbon. Which property of conc. H₂SO₄ is demonstrated?',
        options: ['Basicity', 'Dehydrating property', 'Bleaching by reduction', 'Neutralisation'],
        correctIndex: 1,
        explanation: 'Conc. H₂SO₄ chemically strips hydrogen and oxygen in a 2:1 H₂O ratio out of carbohydrate molecules, leaving pure black carbon.',
      },
      {
        id: '1-2-17-q4',
        question: 'Which catalyst is used in the Contact Process oxidation of SO₂ to SO₃?',
        options: ['Finely divided Iron', 'Vanadium(V) oxide (V₂O₅)', 'Platinum–Rhodium gauze', 'Manganese(IV) oxide'],
        correctIndex: 1,
        explanation: 'V₂O₅ catalyses 2SO₂ + O₂ ⇌ 2SO₃ cleanly around 450°C and 1–2 atm.',
      },
      {
        id: '1-2-17-q5',
        question: 'Which rapid paper test identifies foul-smelling Hydrogen sulphide gas (H₂S) by forming a shiny black stain?',
        options: [
          'Moist starch-iodide paper',
          'Filter paper soaked in Lead(II) ethanoate (Pb(CH₃COO)₂) solution',
          'Dry cobalt(II) chloride paper',
          'Moist red litmus paper',
        ],
        correctIndex: 1,
        explanation: 'H₂S reacts with Pb²⁺ to precipitate shiny black Lead(II) sulphide (PbS).',
      },
      {
        id: '1-2-17-q6',
        question: 'In the Frasch process for mining deep underground sulphur deposits, what travels down the outermost and innermost pipes respectively?',
        options: [
          'Cold water and chlorine gas',
          'Superheated water (~170°C) down outer pipe and compressed hot air down inner pipe',
          'Liquid ammonia and nitrogen',
          'Sulphuric acid and steam',
        ],
        correctIndex: 1,
        explanation: 'Superheated water melts sulphur underground while compressed air pushes frothy molten sulphur up the middle pipe.',
      },
      {
        id: '1-2-17-q7',
        question: 'Which gas is evolved when Copper turnings are heated with CONCENTRATED tetraoxosulphate(VI) acid?',
        options: ['Hydrogen (H₂)', 'Sulphur(IV) oxide (SO₂)', 'Hydrogen sulphide (H₂S)', 'Oxygen (O₂)'],
        correctIndex: 1,
        explanation: 'Hot conc. H₂SO₄ acts as an oxidising agent on Cu: Cu + 2H₂SO₄ → CuSO₄ + 2H₂O + SO₂↑.',
      },
      {
        id: '1-2-17-q8',
        question: 'How is amorphous Plastic Sulphur prepared in the laboratory, and how does its solubility in CS₂ compare to Rhombic sulphur?',
        options: [
          'By slow cooling of CS₂ solution; dissolves rapidly in CS₂',
          'By pouring boiling liquid sulphur rapidly into cold water; INSOLUBLE in CS₂',
          'By freezing H₂SO₄; turns blue in water',
          'By heating Na₂SO₃ with acid; soluble in water',
        ],
        correctIndex: 1,
        explanation: 'Quenching long-chain liquid sulphur traps rubbery plastic sulphur, which lacks S₈ rings and will not dissolve in CS₂.',
      },
    ],
  },
  {
    topicId: '1-2-18',
    readMinutes: 11,
    definitions: [
      {
        term: 'Allotropes of Carbon (Diamond vs Graphite vs Amorphous)',
        definition:
          'Diamond is a giant 3D tetrahedral covalent network where each C bonds to 4 others (sp³, hardest natural solid, electrical insulator); Graphite is a layered hexagonal sheet structure where each C bonds to 3 others (sp², soft slippery lubricant, good electrical conductor via mobile π-electrons); Amorphous/microcrystalline forms include coal, coke, charcoal, and carbon black.',
      },
      {
        term: 'Destructive Distillation of Coal & Wood',
        definition:
          'Heating coal or wood strongly in the ABSENCE of air to break down complex organic structures into volatile products (coal gas, ammoniacal liquor, coal tar) and a solid carbon residue (coke from coal; wood charcoal from wood).',
      },
      {
        term: 'Producer Gas vs Water Gas',
        definition:
          'Producer Gas is a fuel mixture of Carbon(II) oxide and Nitrogen (CO + N₂) made by blowing air through red-hot coke; Water Gas is a hotter-burning mixture of Carbon(II) oxide and Hydrogen (CO + H₂) made by passing steam over white-hot coke.',
      },
      {
        term: 'Solvay Process',
        definition:
          'The industrial manufacture of Sodium trioxocarbonate(IV) (soda ash, Na₂CO₃) by saturating cold brine with ammonia gas then bubbling CO₂ to precipitate sparingly soluble NaHCO₃, which is filtered and heated into Na₂CO₃ (recycling NH₃ via Ca(OH)₂).',
      },
    ],
    bigIdea:
      'Diamond on a crown and pencil graphite are made of 100% pure Carbon atoms—their astonishingly opposite hardness and conductivity come purely from 4-bonded 3D tetrahedra versus 3-bonded sliding hexagonal sheets!',
    sections: [
      {
        title: '1. Crystalline Allotropes (Diamond, Graphite, C₆₀) & Carbon Cycle',
        paragraphs: [
          'Carbon cycles continuously between air (CO₂ ~0.04%), oceans (HCO₃⁻), fossil fuels, and living organisms (photosynthesis absorbs CO₂; respiration and combustion release CO₂). Its pure crystalline allotropes—Diamond, Graphite, and soccer-ball Buckminsterfullerene (C₆₀)—show radically opposite properties purely from bonding:',
        ],
        table: {
          headers: ['Property', 'Diamond', 'Graphite'],
          rows: [
            ['Carbon arrangement', 'Giant 3D tetrahedral lattice (each C bonded to 4 C atoms; sp³)', 'Stacked 2D hexagonal layers (each C bonded to 3 C atoms; sp²); weak Van der Waals between layers'],
            ['Hardness & use', 'Hardest natural mineral (rock drills, glass cutters)', 'Soft, flaky & slippery (pencil lead, high-temp dry lubricant)'],
            ['Electrical conductivity', 'Insulator (all 4 valence e⁻ locked in single bonds)', 'Good conductor! (4th valence e⁻ delocalised freely along sheets → inert electrodes)'],
            ['Density & lustre', '3.51 g cm⁻³; transparent sparkly crystal', '2.25 g cm⁻³; dark grey-black opaque flakes'],
          ],
        },
      },
      {
        title: '2. Coal Destructive Distillation, Coke, Producer Gas & Water Gas',
        paragraphs: [
          'Amorphous forms include coke, wood charcoal (adsorbs toxic gases in gas masks and colours sugar white!), animal charcoal, and soot/carbon black (car tyres & printer ink). Industrial coal conversion yields critical fuels:',
        ],
        bullets: [
          {
            label: 'Destructive Distillation of Coal (Heating Air-Free)',
            detail: 'Splits coal into four products: (1) Coal gas (H₂ + CH₄ + CO fuel); (2) Coal tar (aromatic chemicals, dyes, road bitumen); (3) Ammoniacal liquor (NH₃ → (NH₄)₂SO₄ fertiliser); (4) Solid Coke (blast-furnace reductant).',
          },
          {
            label: 'Producer Gas vs Water Gas',
            detail: 'Air over red-hot coke → Producer Gas (CO + N₂; ~67% incombustible N₂ gives LOWER heating value). Steam over white-hot coke (1,000°C) → Water Gas (CO + H₂; BOTH gases burn hot giving MUCH HIGHER calorific value!).',
          },
        ],
      },
      {
        title: '3. Oxides of Carbon (CO vs CO₂), Carbonates & Solvay Process',
        paragraphs: [
          'Know every lab prep, carbonate thermal trend, and step of the industrial Solvay Soda Process:',
        ],
        bullets: [
          {
            label: 'Carbon(II) Oxide (CO — Poisonous Neutral Reductant)',
            detail: 'Lab prep: dehydrate methanoic or ethanedioic acid with hot conc. H₂SO₄ (HCOOH → H₂O + CO↑; scrub any CO₂ out with NaOH). Binds irreversibly to blood haemoglobin (carboxyhaemoglobin!), burns with a blue flame, and reduces metal oxides (Fe₂O₃ + 3CO → 2Fe + 3CO₂).',
          },
          {
            label: 'Carbon(IV) Oxide (CO₂) & Limewater Test',
            detail: 'Prep: marble chips (CaCO₃) + dil. HCl (NEVER dil. H₂SO₄—insoluble CaSO₄ stops reaction!). Dense non-flammable acidic gas (fire extinguishers!). Turns limewater milky (CaCO₃↓), then CLEAR again in EXCESS CO₂ (soluble Ca(HCO₃)₂)!',
          },
          {
            label: 'Carbonate Stability & Solvay Process Equations',
            detail: 'Group 1 carbonates (Na₂CO₃, K₂CO₃) resist Bunsen decomposition; CaCO₃, ZnCO₃, CuCO₃ decompose to Oxide + CO₂. Solvay: NH₃ + H₂O + CO₂ + NaCl → NaHCO₃(s)↓ + NH₄Cl; filter & roast: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑ (recycle CO₂; recycle NH₃ from 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃↑!).',
          },
        ],
        equation: 'CO₂ + Ca(OH)₂ → CaCO₃(s)↓ (milky) + H₂O   ──[+ excess CO₂]──▶   Ca(HCO₃)₂(aq) (clear soluble)',
        callout: {
          kind: 'exam-trap',
          title: 'Two Famous Carbon Lab Traps',
          body: '1) NEVER use dilute H₂SO₄ on marble chips (CaCO₃) to make CO₂ — an insoluble CaSO₄ crust coats the marble and stalls the reaction!  2) Excess CO₂ turns milky limewater CLEAR again by turning insoluble CaCO₃ into soluble Ca(HCO₃)₂!',
        },
      },
    ],
    examTraps: [
      'Graphite conducts electricity because each carbon uses 3 of its 4 valence electrons in hexagonal sheets, leaving the 4th electron delocalised and mobile.',
      'Water gas (CO + H₂) has higher heating value than Producer gas (CO + N₂) because non-combustible N₂ dilutes producer gas.',
      'Na₂CO₃ and K₂CO₃ resist Bunsen thermal decomposition; CaCO₃, ZnCO₃, and CuCO₃ decompose into Metal Oxide + CO₂.',
    ],
    recap: [
      'Diamond (sp³, 4 bonds, hardest insulator) vs Graphite (sp², 3 bonds + delocalised e⁻, soft lubricant & electrode conductor).',
      'Destructive distillation of coal yields coal gas, coal tar, ammoniacal liquor, and coke.',
      'Producer gas = CO + N₂ (air + hot coke); Water gas = CO + H₂ (steam + white-hot coke).',
      'CO₂ prep: CaCO₃ + dil. HCl; turns limewater milky (CaCO₃↓) then clear in excess (Ca(HCO₃)₂); Solvay makes Na₂CO₃ from brine, NH₃, and CaCO₃.',
    ],
    quiz: [
      {
        id: '1-2-18-q1',
        question: 'Why does graphite conduct electricity along its layers while diamond is an electrical insulator?',
        options: [
          'Graphite contains metallic iron impurities',
          'Each carbon in graphite bonds to only 3 others, leaving one mobile delocalised electron per atom, whereas diamond uses all 4 valence electrons in covalent bonds',
          'Diamond is too dense for electrons to enter',
          'Graphite melts at room temperature',
        ],
        correctIndex: 1,
        explanation: 'Unbonded p-electrons delocalised across graphite’s hexagonal rings carry electrical current.',
      },
      {
        id: '1-2-18-q2',
        question: 'Why should dilute H₂SO₄ NOT be used instead of dilute HCl when reacting marble chips (CaCO₃) to generate CO₂ gas?',
        options: [
          'H₂SO₄ turns CO₂ into CO',
          'Insoluble calcium tetraoxosulphate(VI) (CaSO₄) precipitates over the marble surface and quickly halts the reaction',
          'H₂SO₄ causes an immediate explosion',
          'CaCO₃ dissolves only in alkalis',
        ],
        correctIndex: 1,
        explanation: 'CaSO₄ coats the unreacted marble chips, blocking acid contact.',
      },
      {
        id: '1-2-18-q3',
        question: 'What happens when Carbon(IV) oxide (CO₂) continues bubbling in EXCESS through limewater that has already turned milky?',
        options: [
          'A thicker yellow precipitate forms',
          'The milkiness clears up as insoluble CaCO₃ converts into soluble Ca(HCO₃)₂',
          'The water freezes',
          'Brown NO₂ fumes appear',
        ],
        correctIndex: 1,
        explanation: 'CaCO₃(s) + H₂O(l) + CO₂(g) → Ca(HCO₃)₂(aq) dissolves the white precipitate into a clear solution.',
      },
      {
        id: '1-2-18-q4',
        question: 'Which pair lists the four major products obtained from the destructive distillation of coal?',
        options: [
          'Petrol, diesel, kerosene, bitumen',
          'Coal gas, coal tar, ammoniacal liquor, and coke',
          'Ethanol, CO₂, water, and urea',
          'Soda ash, brine, limestone, and ammonia',
        ],
        correctIndex: 1,
        explanation: 'Heating coal in the absence of air breaks it down into coal gas, coal tar, ammoniacal liquor, and solid coke.',
      },
      {
        id: '1-2-18-q5',
        question: 'Why does Water Gas (CO + H₂) have a much higher calorific (heating) value than Producer Gas (CO + N₂)?',
        options: [
          'Nitrogen burns at lower temperatures',
          'Both CO and H₂ in water gas are combustible fuels, whereas ~67% N₂ in producer gas is non-combustible',
          'Water gas contains liquid oxygen',
          'Producer gas has no CO',
        ],
        correctIndex: 1,
        explanation: 'Nitrogen dilutes producer gas without releasing combustion heat, unlike combustible hydrogen in water gas.',
      },
      {
        id: '1-2-18-q6',
        question: 'Which trioxocarbonate(IV) salt does NOT decompose when heated strongly over an ordinary Bunsen flame?',
        options: ['CaCO₃', 'CuCO₃', 'Na₂CO₃', 'ZnCO₃'],
        correctIndex: 2,
        explanation: 'Group 1 carbonates (Na₂CO₃, K₂CO₃) are thermally stable to ordinary Bunsen heating.',
      },
      {
        id: '1-2-18-q7',
        question: 'In the industrial Solvay Process for manufacturing Sodium trioxocarbonate(IV) (Na₂CO₃), which sparingly soluble intermediate precipitates first from ammoniated brine?',
        options: [
          'Ammonium chloride (NH₄Cl)',
          'Sodium hydrogentrioxocarbonate(IV) (NaHCO₃)',
          'Calcium chloride (CaCl₂)',
          'Sodium hydroxide (NaOH)',
        ],
        correctIndex: 1,
        explanation: 'Na⁺ + Cl⁻ + NH₄⁺ + HCO₃⁻ precipitates NaHCO₃, which is filtered and heated (2NaHCO₃ → Na₂CO₃ + H₂O + CO₂).',
      },
      {
        id: '1-2-18-q8',
        question: 'How is pure Carbon(II) oxide (CO) safely generated in a fume cupboard from methanoic acid (HCOOH) or ethanedioic acid?',
        options: [
          'By reacting with sodium hydroxide',
          'By warming with concentrated H₂SO₄ as a dehydrating agent',
          'By burning limestone in air',
          'By electrolysing brine',
        ],
        correctIndex: 1,
        explanation: 'Conc. H₂SO₄ removes H₂O from HCOOH → CO↑ + H₂O (or from H₂C₂O₄ → CO + CO₂, passing through NaOH to scrub CO₂).',
      },
    ],
  },
];
