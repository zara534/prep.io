import { TopicLesson } from './types';

export const CHEM_SS2_PART_1: TopicLesson[] = [
  {
    topicId: '1-2-0',
    readMinutes: 11,
    definitions: [
      {
        term: 'Electrovalent (Ionic) Bond',
        definition:
          'The strong electrostatic force of attraction formed between oppositely charged ions (cations and anions) resulting from the complete transfer of one or more valence electrons from a metallic atom to a non-metallic atom.',
      },
      {
        term: 'Covalent Bond',
        definition:
          'A chemical bond formed by the mutual sharing of one or more pairs of valence electrons between two non-metallic atoms so each attains a stable noble-gas octet or duplet.',
      },
      {
        term: 'Dative (Coordinate Covalent) Bond',
        definition:
          'A special type of covalent bond in which the entire shared pair of electrons is donated by only one of the two bonded atoms (the donor possessing a lone pair) to an electron-deficient acceptor (e.g. NH₄⁺, H₃O⁺).',
      },
      {
        term: 'Metallic Bond',
        definition:
          'The electrostatic attraction between a three-dimensional lattice of positively charged metal ions (cores) and a surrounding mobile "sea" of delocalised valence electrons.',
      },
      {
        term: 'Hydrogen Bond & Van der Waals Forces',
        definition:
          'Hydrogen bonding is a strong dipole-dipole intermolecular attraction between hydrogen covalently bonded to small highly electronegative F, O, or N and a lone pair on another F, O, or N atom; Van der Waals forces are weak, short-range electrostatic attractions between temporary or permanent molecular dipoles.',
      },
    ],
    bigIdea:
      'Atoms react only to achieve a stable noble-gas electron shell (octet/duplet). Metals give electrons away (Ionic), non-metals share them (Covalent or Coordinate), and packed metals pool them into an electrical sea (Metallic)!',
    sections: [
      {
        title: '1. Primary Chemical Bonds: Ionic, Covalent, Dative & Metallic',
        paragraphs: [
          'Atoms form bonds either by transferring valence electrons completely (Ionic), sharing electron pairs (Covalent / Coordinate), or pooling delocalised electrons across metal cations (Metallic).',
        ],
        bullets: [
          {
            label: 'Electrovalent (Ionic) Bond',
            detail: 'Metal loses 1–3 valence electrons to form a cation (Na → Na⁺ + e⁻) while a non-metal gains them to form an anion (Cl + e⁻ → Cl⁻). Giant 3D crystal lattice held by strong electrostatic attraction → high melting point, soluble in water, conducts ONLY when molten or dissolved (aqueous).',
          },
          {
            label: 'Normal Covalent Bond',
            detail: 'Non-metals share electron pairs equally (non-polar: Cl₂, CH₄) or unequally (polar: HCl, H₂O) to complete octets. Can share 1 pair (single: H–H), 2 pairs (double: O=O, C=C), or 3 pairs (triple: N≡N). Simple molecular solids melt easily because heating only breaks weak intermolecular forces!',
          },
          {
            label: 'Coordinate (Dative) Bond',
            detail: 'One donor atom with a lone pair supplies BOTH electrons of the shared bond (written A → B), e.g. NH₃ donating its N lone pair to H⁺ gives NH₄⁺ (tetrahedral), H₂O + H⁺ → H₃O⁺, CO, and Al₂Cl₆ dimer.',
          },
          {
            label: 'Metallic Bond',
            detail: 'Positive metal ions sit in a mobile "sea" of delocalised valence electrons. Allows layers to slide without shattering (malleable/ductile) and conducts electricity in BOTH solid and liquid states! Bond strength rises with higher cation charge (Mg²⁺ > Na⁺) and smaller radius.',
          },
        ],
        table: {
          headers: ['Lattice / Solid Type', 'Binding Force', 'Physical Properties & Classic Examples'],
          rows: [
            ['Ionic Crystal', 'Electrostatic attraction between + and − ions', 'Hard, brittle, high m.p./b.p., soluble in water; conducts molten/aq ONLY (NaCl, MgO, CaCl₂)'],
            ['Simple Molecular', 'Strong covalent bonds INSIDE; weak Van der Waals BETWEEN', 'Volatile, low m.p./b.p., soluble in hexane/ether, non-conductors (CH₄, CO₂, I₂, S₈)'],
            ['Giant Covalent Network', 'Continuous 3D network of strong covalent bonds', 'Ultra-high m.p., insoluble everywhere; insulator (Diamond, SiO₂ quartz) EXCEPT Graphite (delocalised e⁻)'],
            ['Metallic Lattice', 'Metal cations in a sea of delocalised valence electrons', 'Lustrous, malleable, ductile, high thermal & electrical conductivity (Cu, Fe, Al, Na)'],
          ],
        },
      },
      {
        title: '2. Molecular Shapes (VSEPR Theory), Bond Angles & Hybridisation',
        paragraphs: [
          'Pairs of valence electrons (both bonding pairs and lone pairs) around a central atom arrange themselves as far apart as possible in 3D space to minimise electrostatic repulsion. Crucially, LONE PAIRS repel MORE strongly than bonding pairs (Lone–Lone > Lone–Bond > Bond–Bond), squeezing bond angles tighter!',
        ],
        table: {
          headers: ['Molecule / Ion', 'Bond + Lone Pairs', 'Geometric Shape & Angle', 'Hybridisation'],
          rows: [
            ['BeCl₂ / CO₂', '2 bond + 0 lone', 'Linear · 180°', 'sp'],
            ['BF₃ / C₂H₄ (ethene C)', '3 bond + 0 lone', 'Trigonal planar · 120°', 'sp²'],
            ['CH₄ / NH₄⁺', '4 bond + 0 lone', 'Tetrahedral · 109.5°', 'sp³'],
            ['NH₃', '3 bond + 1 lone', 'Trigonal pyramidal · 107° (1 lone pair squeezes)', 'sp³'],
            ['H₂O', '2 bond + 2 lone', 'Bent / V-shaped · 104.5° (2 lone pairs squeeze hard!)', 'sp³'],
            ['SF₆', '6 bond + 0 lone', 'Octahedral · 90°', 'sp³d²'],
          ],
        },
      },
      {
        title: '3. Intermolecular Forces: Van der Waals vs Hydrogen Bonding',
        paragraphs: [
          'Never confuse strong INTRAMOLECULAR covalent bonds (inside one molecule) with weak INTERMOLECULAR forces (attracting neighbouring molecules together). Melting or boiling simple covalent substances only breaks intermolecular forces!',
        ],
        bullets: [
          {
            label: 'Van der Waals (Dispersion & Dipole) Forces',
            detail: 'Weak temporary-dipole attractions operating between ALL molecules (even non-polar I₂, N₂, CH₄). Strength grows with total electron count / molar mass — explaining why F₂/Cl₂ are gases, Br₂ is liquid, and I₂ is solid!',
          },
          {
            label: 'Hydrogen Bonding (H attached to F, O, or N)',
            detail: 'Extra-strong intermolecular dipole attraction (~10× Van der Waals) formed ONLY when H is covalently bonded directly to tiny, highly electronegative F, O, or N (HF, H₂O, NH₃, alcohols, carboxylic acids). Explains why H₂O (Mr = 18) boils at 100°C while H₂S (Mr = 34) is a gas at −60°C, and why open H-bonded ice cages float on liquid water!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Lone-Pair Squeezing & All-Three-Bonds Trap',
          body: '1) Ammonium chloride (NH₄Cl) exhibits ALL THREE primary bond types at once: covalent N–H, dative N→H⁺, and ionic NH₄⁺Cl⁻!  2) Boiling water breaks Hydrogen Bonds BETWEEN H₂O molecules, NEVER the covalent O–H bonds inside!',
        },
      },
    ],
    examTraps: [
      'Hydrogen bonding requires H directly bonded to Fluorine, Oxygen, or Nitrogen (FON) — HCl and H₂S do NOT form hydrogen bonds!',
      'NH₄Cl contains ALL THREE primary bond types: covalent N–H bonds, a coordinate dative bond N→H⁺, and an ionic attraction between NH₄⁺ and Cl⁻!',
      'Boiling or melting simple covalent molecules like iodine (I₂) or candle wax breaks weak INTERMOLECULAR Van der Waals forces—NEVER strong covalent bonds inside the molecule!',
    ],
    recap: [
      'Ionic (transfer → high m.p., conducts molten/aq); Covalent (sharing → low m.p. molecules or giant networks); Metallic (delocalised electron sea).',
      'Coordinate/Dative bond: donor atom provides both electrons of the shared pair (NH₄⁺, H₃O⁺).',
      'Hydrogen bonding (H–F, H–O, H–N) raises boiling points of H₂O, NH₃, HF, and alcohols dramatically.',
      'Shapes: CO₂ Linear (180°), CH₄ Tetrahedral (109.5°), NH₃ Pyramidal (107°), H₂O Bent (104.5°).',
    ],
    quiz: [
      {
        id: '1-2-0-q1',
        question: 'Which compound simultaneously exhibits electrovalent (ionic), covalent, and coordinate (dative) bonding?',
        options: ['Sodium chloride (NaCl)', 'Ammonium chloride (NH₄Cl)', 'Methane (CH₄)', 'Magnesium oxide (MgO)'],
        correctIndex: 1,
        explanation: 'NH₄⁺ has three normal N–H covalent bonds and one N→H⁺ dative bond, while NH₄⁺ bonds ionically to Cl⁻.',
      },
      {
        id: '1-2-0-q2',
        question: 'Why does solid sodium chloride fail to conduct electricity whereas molten sodium chloride conducts readily?',
        options: [
          'Solid NaCl contains covalent molecules only',
          'In the solid crystal, Na⁺ and Cl⁻ ions are fixed in lattice positions; melting frees ions to migrate',
          'Melting turns NaCl into metallic sodium',
          'Solid NaCl lacks electrons',
        ],
        correctIndex: 1,
        explanation: 'Electrical conduction in ionic compounds requires mobile charge carriers (free ions).',
      },
      {
        id: '1-2-0-q3',
        question: 'Why is water (H₂O, Mr = 18) a liquid at room temperature while hydrogen sulphide (H₂S, Mr = 34) is a gas?',
        options: [
          'H₂O has covalent bonds while H₂S has metallic bonds',
          'Strong intermolecular hydrogen bonds link H₂O molecules together',
          'Sulphur is lighter than oxygen',
          'H₂S undergoes nuclear decay',
        ],
        correctIndex: 1,
        explanation: 'Highly electronegative oxygen allows strong O–H···O hydrogen bonding between water molecules.',
      },
      {
        id: '1-2-0-q4',
        question: 'What are the geometric shape and approximate bond angle of a water (H₂O) molecule?',
        options: [
          'Linear, 180°',
          'Tetrahedral, 109.5°',
          'Bent (V-shaped), 104.5°',
          'Trigonal planar, 120°',
        ],
        correctIndex: 2,
        explanation: 'Oxygen’s two lone pairs exert strong repulsion, compressing the two O–H bond pairs to ~104.5°.',
      },
      {
        id: '1-2-0-q5',
        question: 'Which intermolecular forces must be overcome when solid iodine (I₂) sublimes into purple vapour on gentle warming?',
        options: [
          'Covalent I–I bonds',
          'Weak Van der Waals forces between I₂ molecules',
          'Hydrogen bonds',
          'Metallic bonds',
        ],
        correctIndex: 1,
        explanation: 'Iodine crystals consist of discrete I₂ molecules held together solely by weak temporary-dipole Van der Waals attractions.',
      },
      {
        id: '1-2-0-q6',
        question: 'Metals such as copper can be hammered into thin sheets (malleable) and conduct electricity as solids because of',
        options: [
          'fixed directional covalent pairs',
          'mobile delocalised valence electrons binding layers of positive metal ions that can slide without shattering',
          'ionic bonds between cations and anions',
          'strong hydrogen bonds',
        ],
        correctIndex: 1,
        explanation: 'Delocalised electrons maintain cohesive metallic attraction even as atomic layers slip past each other and carry electric current.',
      },
      {
        id: '1-2-0-q7',
        question: 'What type of bond forms when ammonia (NH₃) uses its lone pair to accept a proton (H⁺) forming NH₄⁺?',
        options: [
          'Electrovalent bond',
          'Dative (coordinate) covalent bond',
          'Hydrogen bond',
          'Metallic bond',
        ],
        correctIndex: 1,
        explanation: 'Nitrogen donates both electrons of the newly formed N→H⁺ covalent pair.',
      },
      {
        id: '1-2-0-q8',
        question: 'What is the hybridisation of carbon in methane (CH₄) and ethene (C₂H₄) respectively?',
        options: ['sp and sp²', 'sp³ and sp²', 'sp² and sp³', 'sp³ and sp'],
        correctIndex: 1,
        explanation: 'Four single bonds around tetrahedral carbon (CH₄) use sp³; double-bonded trigonal planar carbon (C₂H₄) uses sp².',
      },
    ],
  },
  {
    topicId: '1-2-1',
    readMinutes: 10,
    definitions: [
      {
        term: 'Oxidation & Reduction (Electron & Oxidation Number Definitions)',
        definition:
          'Oxidation is the loss of electrons (OIL) or an increase in oxidation number (or gain of oxygen / loss of hydrogen); Reduction is the gain of electrons (RIG) or a decrease in oxidation number (or loss of oxygen / gain of hydrogen).',
      },
      {
        term: 'Oxidising Agent (Oxidant)',
        definition:
          'A substance that accepts electrons from another species, causing that species to be oxidised while the oxidising agent itself undergoes reduction (its oxidation number decreases).',
      },
      {
        term: 'Reducing Agent (Reductant)',
        definition:
          'A substance that donates electrons to another species, causing that species to be reduced while the reducing agent itself undergoes oxidation (its oxidation number increases).',
      },
      {
        term: 'Disproportionation Reaction',
        definition:
          'A redox reaction in which the SAME element in a single chemical species is simultaneously both oxidised (higher oxidation state) and reduced (lower oxidation state), e.g. Cl₂ + 2NaOH → NaCl + NaClO + H₂O.',
      },
    ],
    bigIdea:
      'Redox is a double dance—whenever one atom loses electrons (Oxidation), another atom MUST catch them (Reduction). Remember OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons)!',
    sections: [
      {
        title: '1. Four Ways to Spot Redox & Universal Oxidation Number Rules',
        paragraphs: [
          'Whenever one species loses electrons or increases its oxidation state, another species must simultaneously accept those electrons. Apply the 4 redox tests and 6 oxidation-number rules systematically:',
        ],
        table: {
          headers: ['Criterion', 'Oxidation (Reducing Agent does this)', 'Reduction (Oxidising Agent does this)'],
          rows: [
            ['Electrons (OIL RIG)', 'LOSS of electrons (Zn → Zn²⁺ + 2e⁻)', 'GAIN of electrons (Cu²⁺ + 2e⁻ → Cu)'],
            ['Oxidation Number', 'INCREASES (e.g. Fe²⁺ (+2) → Fe³⁺ (+3))', 'DECREASES (e.g. MnO₄⁻ (+7) → Mn²⁺ (+2))'],
            ['Oxygen transfer', 'Gain of oxygen (2Mg + O₂ → 2MgO)', 'Loss of oxygen (CuO + H₂ → Cu + H₂O)'],
            ['Hydrogen transfer', 'Loss of hydrogen (H₂S → S)', 'Gain of hydrogen (Cl₂ + H₂ → 2HCl)'],
          ],
        },
        bullets: [
          {
            label: 'Free Elements & Monoatomic Ions',
            detail: 'Uncombined elements (Na, O₂, S₈, Fe) = 0. Simple ions equal their ionic charge (Cu²⁺ = +2, Cl⁻ = −1, N³⁻ = −3).',
          },
          {
            label: 'Fixed References & Peroxide/Hydride Exceptions',
            detail: 'F = −1 always; Group 1 = +1; Group 2 = +2; H = +1 (except −1 in metal hydrides like NaH/CaH₂); O = −2 (except −1 in peroxides H₂O₂/Na₂O₂ and +2 in OF₂).',
          },
          {
            label: 'Zero-Sum & Ion-Charge Sum',
            detail: 'In KMnO₄: +1 + Mn + 4(−2) = 0 ⇒ Mn = +7. In Cr₂O₇²⁻: 2Cr + 7(−2) = −2 ⇒ 2Cr = +12 ⇒ Cr = +6.',
          },
        ],
        equation: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)   |   Zn is Oxidised (Reducing Agent) · Cu²⁺ is Reduced (Oxidising Agent)',
      },
      {
        title: '2. Classic Colour-Change Redox Reagents & Dual-Role H₂O₂',
        paragraphs: [
          'WAEC practicals test redox through sharp, unmistakable colour shifts in test tubes:',
        ],
        bullets: [
          {
            label: 'Acidified KMnO₄ (Strong Oxidant, Mn = +7 → +2)',
            detail: 'Deep purple MnO₄⁻ turns COLOURLESS Mn²⁺ when oxidising reducing agents like Fe²⁺, SO₂, H₂S, H₂O₂, or ethanedioic acid (C₂O₄²⁻).',
          },
          {
            label: 'Acidified K₂Cr₂O₇ (Strong Oxidant, Cr = +6 → +3)',
            detail: 'Bright orange Cr₂O₇²⁻ turns GREEN Cr³⁺ when oxidising SO₂, Fe²⁺, H₂S, or primary alcohols (like ethanol).',
          },
          {
            label: 'Potassium Iodide KI(aq) & H₂S (Classic Reductants)',
            detail: 'Colourless I⁻ is oxidised to BROWN I₂ solution (blue-black with starch!) by Cl₂, Fe³⁺, or H₂O₂. Foul H₂S gas reduces Fe³⁺→Fe²⁺ (yellow→pale green) while depositing yellow solid sulphur!',
          },
          {
            label: 'Hydrogen Peroxide (H₂O₂) & Disproportionation',
            detail: 'Because Oxygen in H₂O₂ sits at −1 (intermediate between 0 and −2), H₂O₂ acts BOTH as an oxidant (turns KI brown, Fe²⁺ yellow) AND as a reductant (decolourises acidified purple KMnO₄ while releasing O₂)! Disproportionation occurs when one species oxidises AND reduces itself (Cl₂ + 2NaOH → NaCl + NaClO + H₂O).',
          },
        ],
      },
      {
        title: '3. Balancing Acidic Half-Equations & Combining Full Redox Equations',
        paragraphs: [
          'To balance any acidic redox equation cleanly: (1) Balance main atoms; (2) Balance O using H₂O; (3) Balance H using H⁺; (4) Balance net charge using electrons (e⁻); (5) Multiply half-equations so electrons cancel!',
          'Worked Example — Acidified MnO₄⁻ oxidising Fe²⁺ to Fe³⁺:',
        ],
        bullets: [
          {
            label: 'Reduction Half-Equation',
            detail: 'MnO₄⁻ → Mn²⁺. Add 4H₂O right, 8H⁺ left (+7 total vs +2), then 5e⁻ left ⇒ MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.',
          },
          {
            label: 'Oxidation Half-Equation (× 5 to match electrons)',
            detail: 'Fe²⁺ → Fe³⁺ + e⁻. Multiply by 5 ⇒ 5Fe²⁺ → 5Fe³⁺ + 5e⁻.',
          },
          {
            label: 'Combined Balanced Ionic Equation',
            detail: 'Add both halves and cancel 5e⁻ ⇒ MnO₄⁻(aq) + 8H⁺(aq) + 5Fe²⁺(aq) → Mn²⁺(aq) + 5Fe³⁺(aq) + 4H₂O(l). (Exact 1 : 5 mole ratio used in redox titrations!).',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Neutralisation & Precipitation Are NEVER Redox!',
          body: 'Check oxidation numbers in NaOH + HCl → NaCl + H₂O or Ag⁺ + Cl⁻ → AgCl(s) or CaCO₃ → CaO + CO₂: EVERY element keeps the exact same oxidation state! Acid-base neutralisation, double decomposition, and simple carbonate thermal decomposition are NON-REDOX.',
        },
      },
    ],
    examTraps: [
      'A REDUCING agent gets OXIDISED itself; an OXIDISING agent gets REDUCED itself — never invert them!',
      'Non-redox reactions (NO change in oxidation number): neutralisation (HCl + NaOH), precipitation (AgNO₃ + NaCl), and thermal decomposition of carbonates (CaCO₃ → CaO + CO₂).',
      'Watch out for H₂O₂ (O is −1, acts as BOTH oxidising and reducing agent) and NaH (H is −1).',
    ],
    recap: [
      'OIL RIG: Oxidation Is Loss of electrons (O.N. rises); Reduction Is Gain of electrons (O.N. falls).',
      'Reducing agent donates e⁻ (gets oxidised); Oxidising agent accepts e⁻ (gets reduced).',
      'Acidified KMnO₄ turns purple → colourless; Acidified K₂Cr₂O₇ turns orange → green; KI turns colourless → brown (I₂).',
      'Disproportionation: same element both oxidised and reduced (e.g. Cl₂ in cold NaOH; 2H₂O₂ → 2H₂O + O₂).',
    ],
    quiz: [
      {
        id: '1-2-1-q1',
        question: 'In the reaction  Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g), which species is the REDUCING agent?',
        options: ['Fe₂O₃', 'CO', 'Fe', 'CO₂'],
        correctIndex: 1,
        explanation: 'Carbon in CO changes from +2 to +4 in CO₂ (oxidised), reducing Fe(+3) down to Fe(0); hence CO is the reducing agent.',
      },
      {
        id: '1-2-1-q2',
        question: 'What is the oxidation number of Manganese in potassium tetraoxomanganate(VII), KMnO₄?',
        options: ['+2', '+4', '+6', '+7'],
        correctIndex: 3,
        explanation: '+1 + Mn + 4(−2) = 0 ⇒ Mn = +7.',
      },
      {
        id: '1-2-1-q3',
        question: 'When sulphur(IV) oxide gas (SO₂) is bubbled into acidified potassium heptaoxodichromate(VI) solution, the colour changes from',
        options: ['purple to colourless', 'orange to green', 'colourless to brown', 'blue to brick-red'],
        correctIndex: 1,
        explanation: 'SO₂ reduces orange Cr₂O₇²⁻ (Cr +6) to green Cr³⁺ ions.',
      },
      {
        id: '1-2-1-q4',
        question: 'Which reaction below is NOT a redox reaction?',
        options: [
          '2Na + Cl₂ → 2NaCl',
          'Zn + CuSO₄ → ZnSO₄ + Cu',
          'CaCO₃ → CaO + CO₂',
          '2H₂O₂ → 2H₂O + O₂',
        ],
        correctIndex: 2,
        explanation: 'In CaCO₃ → CaO + CO₂, Ca remains +2, C remains +4, and O remains −2 throughout — no electron transfer occurs.',
      },
      {
        id: '1-2-1-q5',
        question: 'In the balanced ionic half-equation  MnO₄⁻ + 8H⁺ + x e⁻ → Mn²⁺ + 4H₂O, what is the value of x?',
        options: ['2', '3', '5', '7'],
        correctIndex: 2,
        explanation: 'Manganese drops from +7 in MnO₄⁻ to +2 in Mn²⁺, requiring 5 electrons gained.',
      },
      {
        id: '1-2-1-q6',
        question: 'In the reaction  Cl₂ + 2NaOH(cold, dil) → NaCl + NaClO + H₂O, chlorine changes from 0 to −1 and +1 simultaneously. This reaction is called',
        options: ['neutralisation', 'disproportionation', 'thermal cracking', 'esterification'],
        correctIndex: 1,
        explanation: 'Disproportionation occurs when one element in a single species is simultaneously oxidised and reduced.',
      },
      {
        id: '1-2-1-q7',
        question: 'What oxidation number does Oxygen exhibit inside Hydrogen peroxide, H₂O₂?',
        options: ['−2', '−1', '0', '+2'],
        correctIndex: 1,
        explanation: 'In peroxides, 2(+1) + 2(O) = 0 ⇒ O = −1.',
      },
      {
        id: '1-2-1-q8',
        question: 'Which chemical test identifies a reducing gas like H₂S using potassium iodide paper or acidified KMnO₄?',
        options: [
          'Acidified KMnO₄ stays deep purple forever',
          'Acidified purple KMnO₄ turns colourless rapidly (MnO₄⁻ reduced to Mn²⁺)',
          'Blue litmus turns dark green',
          'Calcium hydroxide stays crystal clear',
        ],
        correctIndex: 1,
        explanation: 'Reducing agents decolourise purple acidified KMnO₄ by reducing Mn(+7) to nearly colourless Mn²⁺.',
      },
    ],
  },
  {
    topicId: '1-2-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Acid (Arrhenius & Brønsted–Lowry)',
        definition:
          'Arrhenius: A substance that dissolves in water to yield hydrogen ions (H⁺) / hydroxonium ions (H₃O⁺) as the ONLY positive ions. Brønsted–Lowry: A proton (H⁺) donor.',
      },
      {
        term: 'Basicity of an Acid',
        definition:
          'The number of replaceable hydrogen ions (H⁺) produced by one molecule of an acid in aqueous solution (e.g. HCl = 1 monobasic; H₂SO₄ = 2 dibasic; H₃PO₄ = 3 tribasic; CH₃COOH = 1 monobasic!).',
      },
      {
        term: 'Strong Acid vs Weak Acid',
        definition:
          'A strong acid ionises COMPLETELY in aqueous solution (e.g. HCl, HNO₃, H₂SO₄); a weak acid ionises ONLY PARTIALLY in reversible equilibrium in water (e.g. ethanoic acid CH₃COOH, citric acid, H₂CO₃).',
      },
      {
        term: 'Concentrated vs Dilute Acid',
        definition:
          'Refers strictly to the amount of acid dissolved per unit volume of solution (molarity), NOT its strength of ionisation—you can have a dilute strong acid (0.1 M HCl) or a concentrated weak acid (10 M CH₃COOH).',
      },
    ],
    bigIdea:
      'True acidity only wakes up in water (where H⁺ becomes H₃O⁺)! Dry HCl gas cannot even turn dry blue litmus red—add a drop of moisture and acids come alive to react with metals, bases, and carbonates.',
    sections: [
      {
        title: '1. Acids in Water, Basicity & Natural Organic Acids',
        paragraphs: [
          'Pure anhydrous covalent acids (dry HCl gas, pure H₂SO₄, glacial CH₃COOH) contain no free H₃O⁺ ions! Dissolving in water triggers ionisation (HCl + H₂O → H₃O⁺ + Cl⁻), unlocking sour taste, blue→red litmus change, and conductivity.',
          'Basicity counts ONLY the hydrogen atoms ionisable as H⁺ per molecule—NOT total hydrogen count! Ethanoic acid (CH₃COOH) holds 4 H atoms yet has basicity = 1 (monobasic) because the three methyl CH₃ hydrogens stay covalently locked.',
        ],
        table: {
          headers: ['Acid & Formula', 'Class / Natural Source', 'Strength', 'Basicity'],
          rows: [
            ['Hydrochloric (HCl) / Nitric (HNO₃)', 'Mineral inorganic acids', 'Strong (100% ionised)', '1 (Monobasic)'],
            ['Tetraoxosulphate(VI) (H₂SO₄)', 'Mineral acid (car batteries)', 'Strong', '2 (Dibasic)'],
            ['Tetraoxophosphate(V) (H₃PO₄)', 'Mineral acid (colas, fertilisers)', 'Moderate / Weak', '3 (Tribasic)'],
            ['Ethanoic (CH₃COOH)', 'Organic (vinegar / sour palm wine)', 'Weak (~1% ionised)', '1 (Monobasic)'],
            ['Citric / Lactic / Tartaric / Methanoic', 'Citrus fruits / sour milk / grapes / ant stings', 'Weak organic acids', '3 / 1 / 2 / 1'],
          ],
        },
      },
      {
        title: '2. Acid Strength (Ionisation) vs Concentration (Molarity)',
        paragraphs: [
          'Exams deliberately mix "strong vs weak" with "concentrated vs dilute"—they measure two completely independent things:',
        ],
        bullets: [
          {
            label: 'Strong vs Weak (Extent of Ionisation)',
            detail: 'Compare 0.1 M HCl vs 0.1 M CH₃COOH: equimolar HCl has lower pH (~1.0 vs ~2.9), higher electrical conductivity, and faster initial fizzing with Mg ribbon because HCl is 100% ionised whereas CH₃COOH is ~1% ionised.',
          },
          {
            label: 'Concentrated vs Dilute (Moles per dm³)',
            detail: 'Glacial 17 mol dm⁻³ CH₃COOH is concentrated yet still weak; 0.005 mol dm⁻³ HCl is very dilute yet still a strong acid (completely dissociated into H⁺ and Cl⁻).',
          },
          {
            label: 'Lewis Definition Note',
            detail: 'Arrhenius defines acids as H⁺ producers in water; Brønsted–Lowry as proton (H⁺) donors; Lewis extends acids to electron-pair acceptors (e.g. BF₃, AlCl₃).',
          },
        ],
      },
      {
        title: '3. Characteristic Reactions & Preparation of Acids',
        paragraphs: [
          'All aqueous acids share three signature reaction pathways plus three clean preparation routes:',
        ],
        bullets: [
          {
            label: 'With Metals Above Hydrogen (Mg, Zn, Fe)',
            detail: 'Acid + Metal → Salt + H₂↑ (pops a lighted splint). EXCEPTIONS: Cu, Ag, Au sit below H and do not react with dilute HCl/H₂SO₄; oxidising HNO₃ releases NO₂ or NO instead of H₂ (except ~1% cold dilute HNO₃ with Mg/Mn).',
          },
          {
            label: 'With Bases (Neutralisation) & Carbonates',
            detail: 'Acid + Oxide/Hydroxide → Salt + Water (exothermic). Acid + CO₃²⁻/HCO₃⁻ → Salt + Water + CO₂↑ (effervescence turning limewater milky).',
          },
          {
            label: 'Preparation Routes',
            detail: '(a) Dissolving acidic oxides (acid anhydrides) in water: SO₃ + H₂O → H₂SO₄; CO₂ + H₂O ⇌ H₂CO₃; (b) Direct synthesis + absorption: H₂ + Cl₂ → 2HCl(g) → HCl(aq); (c) Displacing volatile acid using less volatile conc. H₂SO₄: NaCl + H₂SO₄ → NaHSO₄ + HCl↑.',
          },
        ],
        equation: 'Zn(s) + 2HCl(aq) → ZnCl₂(aq) + H₂(g)↑   |   CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)↑',
        callout: {
          kind: 'exam-trap',
          title: 'Dry HCl in Methylbenzene Trap',
          body: 'Dry HCl gas dissolved in non-polar methylbenzene (toluene) shows ZERO acidic properties—it neither turns dry blue litmus red, conducts electricity, nor reacts with magnesium or Na₂CO₃ because H₃O⁺ ions cannot form without water!',
        },
      },
    ],
    examTraps: [
      'CH₃COOH contains 4 hydrogens per molecule yet has BASICITY = 1 (monobasic), because only the carboxyl H is ionisable.',
      'Dilute HCl and H₂SO₄ do NOT react with Copper (Cu is below H in the activity series); conc. HNO₃ oxidises Cu to NO₂ gas, not H₂.',
      '"Concentrated" vs "Strong" are totally independent: 0.01 M HCl is a dilute STRONG acid, while glacial 17 M CH₃COOH is a concentrated WEAK acid.',
    ],
    recap: [
      'Acids produce H⁺/H₃O⁺ as the only positive ion in water (Brønsted: proton donor).',
      'Basicity = number of replaceable H⁺ ions per molecule (HCl = 1, H₂SO₄ = 2, H₃PO₄ = 3, CH₃COOH = 1).',
      'Acids react with Mg/Zn/Fe → Salt + H₂; with Bases → Salt + H₂O; with CO₃²⁻/HCO₃⁻ → Salt + H₂O + CO₂.',
      'Acid anhydrides (CO₂, SO₂, SO₃, NO₂, P₄O₁₀) dissolve in water to produce acids.',
    ],
    quiz: [
      {
        id: '1-2-2-q1',
        question: 'What is the basicity of ethanoic acid, CH₃COOH, and tetraoxophosphate(V) acid, H₃PO₄, respectively?',
        options: ['4 and 3', '1 and 3', '3 and 1', '2 and 3'],
        correctIndex: 1,
        explanation: 'Only the single –COOH proton in CH₃COOH ionises (basicity 1), while H₃PO₄ has three replaceable H⁺ ions (basicity 3).',
      },
      {
        id: '1-2-2-q2',
        question: 'Why does dry hydrogen chloride gas dissolved in dry methylbenzene fail to turn dry blue litmus paper red or fizz with sodium carbonate?',
        options: [
          'Methylbenzene neutralises HCl chemically',
          'Without water, HCl remains unionised covalent molecules and produces no H⁺ (H₃O⁺) ions',
          'Litmus only detects alkalis',
          'HCl evaporates before touching sodium carbonate',
        ],
        correctIndex: 1,
        explanation: 'Water is needed to ionise HCl into mobile H₃O⁺ and Cl⁻ ions responsible for acidic properties.',
      },
      {
        id: '1-2-2-q3',
        question: 'Which metal will NOT liberate hydrogen gas when added to dilute hydrochloric acid?',
        options: ['Magnesium', 'Zinc', 'Iron', 'Copper'],
        correctIndex: 3,
        explanation: 'Copper sits below hydrogen in the electrochemical activity series and cannot displace H⁺ ions from dilute non-oxidising acids.',
      },
      {
        id: '1-2-2-q4',
        question: 'Which statement accurately distinguishes a "strong acid" from a "concentrated acid"?',
        options: [
          'Strong acids are always dark in colour',
          'Strength refers to degree of ionisation in water; concentration refers to moles of acid dissolved per dm³ of solution',
          'Strong acids always contain more than two hydrogens',
          'Weak acids cannot burn skin even at high molarity',
        ],
        correctIndex: 1,
        explanation: 'Strength describes extent of dissociation (complete vs partial), whereas concentration describes solute amount per unit volume.',
      },
      {
        id: '1-2-2-q5',
        question: 'Which non-metallic oxide is the acid anhydride that dissolves directly in water to produce tetraoxosulphate(VI) acid, H₂SO₄?',
        options: ['SO₂', 'SO₃', 'H₂S', 'NO'],
        correctIndex: 1,
        explanation: 'SO₃ + H₂O → H₂SO₄ (whereas SO₂ + H₂O gives trioxosulphate(IV) acid, H₂SO₃).',
      },
      {
        id: '1-2-2-q6',
        question: 'Which organic acid is naturally responsible for the sharp sour taste of unripe lemons and limes?',
        options: ['Lactic acid', 'Citric acid', 'Ethanoic acid', 'Palmitic acid'],
        correctIndex: 1,
        explanation: 'Citrus fruits are rich in citric acid (and ascorbic acid); vinegar contains ethanoic acid; sour milk contains lactic acid.',
      },
      {
        id: '1-2-2-q7',
        question: 'Why does magnesium ribbon normally release brown nitrogen(IV) oxide fumes rather than hydrogen gas with concentrated trioxonitrate(V) acid (HNO₃)?',
        options: [
          'HNO₃ is a weak acid',
          'Concentrated HNO₃ is a powerful oxidising agent that oxidises nascent hydrogen immediately to water while being reduced to NO₂',
          'Magnesium sits below hydrogen',
          'HNO₃ contains no hydrogen atoms',
        ],
        correctIndex: 1,
        explanation: 'Only very dilute (~1%) cold HNO₃ with Mg or Mn liberates H₂; stronger HNO₃ acts as an oxidising agent.',
      },
      {
        id: '1-2-2-q8',
        question: 'According to the Brønsted–Lowry definition, an acid is strictly defined as a',
        options: [
          'hydroxide ion donor',
          'proton (H⁺) donor',
          'electron-pair donor',
          'substance with pH above 7',
        ],
        correctIndex: 1,
        explanation: 'Brønsted–Lowry classifies acids as proton (H⁺) donors and bases as proton acceptors.',
      },
    ],
  },
  {
    topicId: '1-2-3',
    readMinutes: 8,
    definitions: [
      {
        term: 'Base (Arrhenius & Brønsted–Lowry)',
        definition:
          'A metal oxide or metal hydroxide that reacts with an acid to form a salt and water ONLY (Arrhenius); in Brønsted–Lowry theory, a proton (H⁺) acceptor.',
      },
      {
        term: 'Alkali',
        definition:
          'A water-soluble base that dissolves in water to yield hydroxide ions (OH⁻) as the only negative ions (e.g. NaOH, KOH, Ca(OH)₂, NH₃(aq)). All alkalis are bases, but NOT all bases are alkalis!',
      },
      {
        term: 'Neutralisation',
        definition:
          'An exothermic reaction in which hydrogen ions (H⁺) from an acid combine with hydroxide or oxide ions from a base/alkali to form a salt and water ONLY.',
      },
      {
        term: 'Amphoteric Oxide / Hydroxide',
        definition:
          'A metallic oxide or hydroxide capable of reacting chemically as a base with acids AND as an acid with strong alkalis to produce salts and water (ZnO, Al₂O₃, PbO; and their hydroxides Zn(OH)₂, Al(OH)₃, Pb(OH)₂).',
      },
    ],
    bigIdea:
      'Think of Bases as a big circle (all metal oxides & hydroxides like CuO and NaOH) and Alkalis as the smaller inner circle of bases that actually DISSOLVE in water (NaOH, KOH, Ca(OH)₂, NH₃·H₂O).',
    sections: [
      {
        title: '1. Soluble Alkalis vs Insoluble Bases & The Four Classes of Oxides',
        paragraphs: [
          'Every alkali is a water-soluble base producing OH⁻(aq) ions, whereas most metal oxides and hydroxides (CuO, Fe₂O₃, Mg(OH)₂) are insoluble bases that still neutralise acids cleanly without dissolving in water.',
        ],
        table: {
          headers: ['Oxide Class', 'Chemical Behaviour', 'Classic Examples'],
          rows: [
            ['Basic Oxides', 'Metal oxides reacting with ACIDS → Salt + H₂O (Group 1/CaO dissolve to form alkalis)', 'Na₂O, K₂O, CaO, MgO, CuO, Fe₂O₃'],
            ['Acidic Oxides', 'Non-metal oxides reacting with ALKALIS → Salt + H₂O (acid anhydrides)', 'CO₂, SO₂, SO₃, NO₂, P₄O₁₀'],
            ['Amphoteric Oxides (ZAP)', 'React as bases with acids AND as acids with strong alkalis!', 'ZnO, Al₂O₃, PbO (and their hydroxides)'],
            ['Neutral Oxides (CON)', 'React with NEITHER acids NOR alkalis; no effect on litmus', 'CO, NO, N₂O'],
          ],
        },
        equation: 'Amphoteric Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O   |   Al₂O₃ + 2NaOH + 3H₂O → 2Na[Al(OH)₄]',
        callout: {
          kind: 'mnemonic',
          title: 'ZAP Amphoteric & CON Neutral Trick',
          body: 'Amphoteric = ZAP (ZnO, Al₂O₃, PbO — dissolve in BOTH HCl and excess NaOH)! Neutral = CON ("Con artists" — CO, NO, N₂O ignore both acids and alkalis)!',
        },
      },
      {
        title: '2. Strong vs Weak Alkalis & Characteristic Base Reactions',
        paragraphs: [
          'NaOH (caustic soda) and KOH (caustic potash) are STRONG alkalis (100% ionised, corrosive, soapy feel because they saponify skin oils); Ca(OH)₂ is moderately soluble; NH₃(aq) is a WEAK alkali (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻).',
        ],
        bullets: [
          {
            label: 'Neutralisation of Acids',
            detail: 'Base/Alkali + Acid → Salt + Water (net ionic: H⁺ + OH⁻ → H₂O, exothermic). Preparing Ca(OH)₂ from quicklime: CaO + H₂O → Ca(OH)₂ (slaking).',
          },
          {
            label: 'With Ammonium Salts (Warming)',
            detail: 'Any alkali + ammonium salt evolves pungent NH₃ gas turning moist red litmus blue: (NH₄)₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O + 2NH₃↑.',
          },
          {
            label: 'Precipitation of Metal Hydroxides',
            detail: 'Adding NaOH(aq) or NH₃(aq) to aqueous transition/metal salts precipitates insoluble coloured hydroxides: Cu²⁺ + 2OH⁻ → Cu(OH)₂↓ (pale blue), Fe²⁺ → green, Fe³⁺ → reddish-brown.',
          },
        ],
      },
      {
        title: '3. Everyday Agricultural, Medical & Industrial Uses',
        paragraphs: [
          'Different bases are matched carefully to safe strengths in daily life:',
        ],
        bullets: [
          {
            label: 'Sodium & Potassium Hydroxides',
            detail: 'NaOH manufactures hard bar soap, paper pulp, rayon, and drain/oven cleaners; KOH manufactures soft liquid soap and alkaline batteries.',
          },
          {
            label: 'Calcium Hydroxide (Slaked Lime)',
            detail: 'Spreads onto acidic agricultural farmland soil to raise pH, makes builders’ mortar, and manufactures bleaching powder.',
          },
          {
            label: 'Magnesium Hydroxide & Aqueous Ammonia',
            detail: 'Mild insoluble Mg(OH)₂ suspension ("milk of magnesia") safely neutralises excess stomach HCl; dilute NH₃(aq) degreases glass windows and removes stains.',
          },
        ],
      },
    ],
    examTraps: [
      'Copper(II) oxide (CuO) is a BASE (reacts with H₂SO₄ → CuSO₄ + H₂O) but NOT an alkali because it is insoluble in water.',
      'Carbon(II) oxide (CO), Nitrogen(II) oxide (NO), and Nitrogen(I) oxide (N₂O) are NEUTRAL oxides (zero reaction with litmus, acids, or alkalis).',
      'Never use strong caustic NaOH to treat an acid burn on skin or stomach acidity—use mild Mg(OH)₂ or NaHCO₃; similarly, spread slaked lime Ca(OH)₂ rather than NaOH on acidic soil!',
    ],
    recap: [
      'All alkalis are water-soluble bases producing OH⁻(aq); insoluble metal oxides/hydroxides (CuO, Fe₂O₃) are bases but not alkalis.',
      'Neutralisation = Acid + Base → Salt + Water (exothermic).',
      'Warming NH₄⁺ salts with alkalis liberates NH₃ gas (turns moist red litmus blue).',
      'Four oxide classes: Basic (Na₂O, CuO), Acidic (CO₂, SO₂), Amphoteric (ZAP: ZnO, Al₂O₃, PbO), Neutral (CO, NO, N₂O).',
    ],
    quiz: [
      {
        id: '1-2-3-q1',
        question: 'Which statement accurately describes the relationship between bases and alkalis?',
        options: [
          'All bases are alkalis, but no alkali is a base',
          'All alkalis are water-soluble bases, whereas insoluble metal oxides like CuO are bases but not alkalis',
          'Bases produce H⁺ ions while alkalis produce Cl⁻ ions',
          'Only organic compounds can be alkalis',
        ],
        correctIndex: 1,
        explanation: 'Alkalis are the water-soluble subset of bases that yield hydroxide ions (OH⁻) in aqueous solution.',
      },
      {
        id: '1-2-3-q2',
        question: 'Which trio consists exclusively of AMPHOTERIC oxides?',
        options: [
          'Na₂O, CaO, MgO',
          'ZnO, Al₂O₃, PbO',
          'CO, NO, N₂O',
          'SO₂, CO₂, P₄O₁₀',
        ],
        correctIndex: 1,
        explanation: 'Zinc oxide, aluminium oxide, and lead(II) oxide (ZAP) react with both acids and strong alkalis.',
      },
      {
        id: '1-2-3-q3',
        question: 'Which pair of gaseous oxides are NEUTRAL oxides that neither turn litmus red nor blue?',
        options: [
          'SO₂ and NO₂',
          'CO and NO',
          'CO₂ and SO₃',
          'P₄O₁₀ and Cl₂O₇',
        ],
        correctIndex: 1,
        explanation: 'Carbon monoxide (CO), nitric oxide (NO), and dinitrogen oxide (N₂O) are neutral oxides.',
      },
      {
        id: '1-2-3-q4',
        question: 'When solid ammonium sulphate, (NH₄)₂SO₄, is warmed gently with sodium hydroxide solution, which gas is evolved?',
        options: [
          'Hydrogen gas popping with a lighted splint',
          'Ammonia gas turning moist red litmus paper blue',
          'Carbon(IV) oxide turning limewater milky',
          'Chlorine gas bleaching litmus',
        ],
        correctIndex: 1,
        explanation: 'Alkalis displace weak volatile ammonia from ammonium salts upon warming: NH₄⁺ + OH⁻ → NH₃↑ + H₂O.',
      },
      {
        id: '1-2-3-q5',
        question: 'Why is Magnesium hydroxide suspension (milk of magnesia) used safely as an antacid for stomach indigestion instead of sodium hydroxide?',
        options: [
          'Mg(OH)₂ is a strong acid',
          'Mg(OH)₂ is a mild, sparingly soluble weak base that neutralises excess HCl without burning throat tissues',
          'NaOH does not react with HCl',
          'Mg(OH)₂ produces toxic chlorine',
        ],
        correctIndex: 1,
        explanation: 'NaOH is dangerously corrosive to living mucosa, whereas mild Mg(OH)₂ gently neutralises stomach acid.',
      },
      {
        id: '1-2-3-q6',
        question: 'Which oxide reacts vigorously with cold water to form an alkaline solution commonly known as limewater?',
        options: ['CuO', 'CaO', 'Fe₂O₃', 'CO₂'],
        correctIndex: 1,
        explanation: 'Quicklime (CaO) reacts exothermically with water (slaking) to form slaked lime, Ca(OH)₂(aq).',
      },
      {
        id: '1-2-3-q7',
        question: 'Which alkali is a WEAK base that only partially ionises in aqueous solution?',
        options: ['NaOH(aq)', 'KOH(aq)', 'NH₃(aq)', 'Ba(OH)₂(aq)'],
        correctIndex: 2,
        explanation: 'Aqueous ammonia establishes a reversible equilibrium (NH₃ + H₂O ⇌ NH₄⁺ + OH⁻) with low OH⁻ ionisation.',
      },
      {
        id: '1-2-3-q8',
        question: 'How does slaked lime, Ca(OH)₂, benefit acidic farmland soil?',
        options: [
          'It lowers soil pH further',
          'It neutralises excess soil H⁺ acidity and improves crop nutrient uptake',
          'It turns topsoil into pure sand',
          'It eliminates all nitrogen-fixing bacteria',
        ],
        correctIndex: 1,
        explanation: 'Liming acidic soil with Ca(OH)₂ or CaO raises pH to optimal crop ranges.',
      },
    ],
  },
  {
    topicId: '1-2-4',
    readMinutes: 10,
    definitions: [
      {
        term: 'Salt',
        definition:
          'An ionic compound formed when all or part of the replaceable hydrogen ions (H⁺) of an acid are replaced by metallic ions or ammonium ions (NH₄⁺).',
      },
      {
        term: 'Normal Salt vs Acid Salt vs Basic Salt',
        definition:
          'A normal salt has ALL replaceable H⁺ replaced (NaCl, Na₂SO₄); an acid salt retains part of the replaceable H⁺ from a polybasic acid (NaHSO₄, NaHCO₃); a basic salt retains unreplaced OH⁻ or O²⁻ ions (Zn(OH)Cl, Mg(OH)Cl).',
      },
      {
        term: 'Double Salt vs Complex Salt',
        definition:
          'A double salt crystallises from two simple salts in fixed proportion and dissociates completely into ALL constituent simple ions in water (e.g. potash alum KAl(SO₄)₂·12H₂O); a complex salt contains a coordination complex ion that remains intact in solution (e.g. K₄[Fe(CN)₆]).',
      },
      {
        term: 'Efflorescence, Deliquescence & Hygroscopy',
        definition:
          'Efflorescence is spontaneous loss of water of crystallisation to dry air (Na₂CO₃·10H₂O); Deliquescence is absorbing so much atmospheric moisture that a solid dissolves into a solution (NaOH, CaCl₂, FeCl₃); Hygroscopy is absorbing moisture from air WITHOUT dissolving into a liquid (conc. H₂SO₄, CaO, CuO, anhydrous CuSO₄).',
      },
    ],
    bigIdea:
      'Making a pure dry salt in the lab starts with ONE question: Is the salt SOLUBLE or INSOLUBLE? Once you check the Solubility Rules, the exact preparation recipe follows automatically!',
    sections: [
      {
        title: '1. Universal Solubility Rules & Salt Preparation Decision Guide',
        paragraphs: [
          'Before touching any beaker in a salt-preparation question, apply the 4 WAEC Solubility Rules: (1) ALL NO₃⁻, NH₄⁺, Na⁺, and K⁺ salts are SOLUBLE; (2) ALL Chlorides (Cl⁻) are soluble EXCEPT AgCl, PbCl₂ (soluble hot), and Hg₂Cl₂; (3) ALL Sulphates (SO₄²⁻) are soluble EXCEPT BaSO₄, PbSO₄, and CaSO₄ (sparingly soluble); (4) ALL Carbonates (CO₃²⁻) and Hydroxides (OH⁻) are INSOLUBLE EXCEPT Na⁺, K⁺, NH₄⁺ (plus slightly soluble Ca(OH)₂/Ba(OH)₂).',
        ],
        table: {
          headers: ['Salt Category', 'Best Preparation Method', 'Balanced Lab Example'],
          rows: [
            ['Soluble Na⁺, K⁺, or NH₄⁺ salts', 'Titration (Acid + Alkali using indicator, record titre, repeat without indicator, evaporate & crystallise)', 'NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l)'],
            ['Soluble salts of Mg, Zn, Fe, Cu', 'Excess insoluble Metal, Oxide, or Carbonate + Acid → Filter off excess solid → Concentrate filtrate & cool crystals', 'CuO(s) + H₂SO₄(aq) → CuSO₄(aq) + H₂O(l) → CuSO₄·5H₂O'],
            ['Insoluble salts (BaSO₄, PbSO₄, AgCl, CaCO₃, PbI₂)', 'Double Decomposition (Precipitation): mix two SOLUBLE solutions → Filter ppt → Wash with distilled water → Dry', 'Pb(NO₃)₂(aq) + Na₂SO₄(aq) → PbSO₄(s)↓ + 2NaNO₃(aq)'],
            ['Anhydrous moisture-sensitive chlorides', 'Direct Combination of heated dry metal + dry chlorine gas', '2Fe(s) + 3Cl₂(g) → 2FeCl₃(s)'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Two Dangerous Salt-Prep Mistakes',
          body: '1) NEVER add Sodium or Potassium directly to acids — it EXPLODES violently! Always titrate NaOH/KOH instead.  2) NEVER make CuSO₄ from Copper metal + dilute H₂SO₄ because Cu sits below Hydrogen and does not react — use black CuO or green CuCO₃ instead!',
        },
      },
      {
        title: '2. Five Structural Types of Salts & Hydrolysis',
        paragraphs: [
          'Salts vary depending on whether all H⁺ ions were replaced, extra OH⁻ remained, or crystals trapped water or extra ligands:',
        ],
        bullets: [
          {
            label: 'Normal vs Acid vs Basic Salts',
            detail: 'Normal salts replace ALL H⁺ (NaCl, Na₂SO₄, (NH₄)₂SO₄). Acid salts keep ionisable H⁺ from polybasic acids (NaHSO₄, NaHCO₃, KH₂PO₄ — turn blue litmus red in water!). Basic salts retain unneutralised OH⁻/O²⁻ (Zn(OH)Cl, Pb(OH)NO₃).',
          },
          {
            label: 'Double Salts vs Complex Salts',
            detail: 'Double salts like potash alum KAl(SO₄)₂·12H₂O and Mohr’s salt (NH₄)₂Fe(SO₄)₂·6H₂O give simple ions (K⁺, Al³⁺, SO₄²⁻) in water. Complex salts like K₄[Fe(CN)₆] or [Cu(NH₃)₄]SO₄ retain intact coordination ions ([Fe(CN)₆]⁴⁻) that fail simple Fe²⁺/Cu²⁺ tests!',
          },
          {
            label: 'Salt Hydrolysis & pH',
            detail: 'Strong acid + Strong base (NaCl, KNO₃) → Neutral pH 7. Strong acid + Weak base (NH₄Cl, CuSO₄, FeCl₃) → Acidic pH < 7. Weak acid + Strong base (Na₂CO₃, CH₃COONa) → Alkaline pH > 7!',
          },
        ],
      },
      {
        title: '3. Drying Agents Master Guide & Air-Moisture Behaviours',
        paragraphs: [
          'Always match drying agents chemically so the drying agent absorbs H₂O without reacting with the gas being dried!',
        ],
        table: {
          headers: ['Drying Agent', 'Type', 'Gases Dried Cleanly', 'NEVER Used For (Why?)'],
          rows: [
            ['Conc. H₂SO₄', 'Hygroscopic acid', 'Cl₂, HCl, SO₂, CO₂, O₂, N₂, H₂', 'NH₃ (forms (NH₄)₂SO₄); H₂S/HBr/HI (oxidised!)'],
            ['Quicklime (CaO)', 'Hygroscopic base', 'NH₃ (alkaline gas) & neutral gases', 'Acidic gases CO₂, SO₂, HCl, Cl₂ (reacts!)'],
            ['Fused CaCl₂', 'Deliquescent salt', 'H₂, O₂, N₂, CO₂, HCl, Cl₂', 'NH₃ (forms solid complex CaCl₂·8NH₃!)'],
            ['Silica gel / P₄O₁₀', 'Inert / Acidic solid', 'Almost all neutral/acidic gases', 'NH₃ (reacts with acidic P₄O₁₀)'],
          ],
        },
        bullets: [
          {
            label: 'Efflorescence (Loser)',
            detail: 'Hydrated crystal loses water of crystallisation spontaneously to dry air and crumbles to powder (e.g. Na₂CO₃·10H₂O → Na₂CO₃·H₂O + 9H₂O; Na₂SO₄·10H₂O).',
          },
          {
            label: 'Deliquescence vs Hygroscopy',
            detail: 'Deliquescent solids (NaOH, KOH, CaCl₂, FeCl₃, MgCl₂) absorb enough air moisture to dissolve into a liquid puddle. Hygroscopic substances (CaO, CuO, conc. H₂SO₄, anhydrous CuSO₄) absorb water without dissolving into liquid.',
          },
        ],
      },
    ],
    examTraps: [
      'Double decomposition (precipitation) prepares INSOLUBLE salts like BaSO₄, AgCl, PbSO₄, and PbCO₃ — starting from two SOLUBLE reactants (e.g. Pb(NO₃)₂ + Na₂SO₄)!',
      'Fused CaCl₂ and conc. H₂SO₄ CANNOT dry Ammonia (NH₃); only Quicklime (CaO) or KOH pellets dry NH₃!',
      'Acid salts like NaHSO₄ turn blue litmus red in water because HSO₄⁻ partially releases H⁺; Na₂CO₃ (salt of strong base NaOH + weak acid H₂CO₃) actually hydrolyses to turn red litmus BLUE (alkaline)!',
    ],
    recap: [
      'All NO₃⁻, Na⁺, K⁺, NH₄⁺ salts are soluble; insoluble exceptions: AgCl/PbCl₂, BaSO₄/PbSO₄, most CO₃²⁻/OH⁻.',
      'Titration → Na/K/NH₄ salts; Excess Metal/Oxide/Carbonate + Acid → CuSO₄/ZnSO₄/MgCl₂; Double decomposition → Insoluble precipitates; Direct synthesis → Anhydrous FeCl₃/AlCl₃.',
      'Efflorescent loses H₂O (Na₂CO₃·10H₂O); Deliquescent absorbs H₂O to become liquid (NaOH, CaCl₂); Hygroscopic absorbs H₂O staying solid/liquid (CaO, conc. H₂SO₄).',
    ],
    quiz: [
      {
        id: '1-2-4-q1',
        question: 'Which laboratory method is best suited for preparing pure insoluble Lead(II) tetraoxosulphate(VI), PbSO₄?',
        options: [
          'Adding excess solid PbO to dilute H₂SO₄ and evaporating',
          'Double decomposition by mixing aqueous Pb(NO₃)₂ and aqueous Na₂SO₄, then filtering and washing the precipitate',
          'Titrating Pb(OH)₂ against H₂SO₄',
          'Direct heating of lead metal with sulphur powder',
        ],
        correctIndex: 1,
        explanation: 'Insoluble salts like PbSO₄ are prepared via precipitation from two soluble reactants—using soluble Pb(NO₃)₂ and Na₂SO₄.',
      },
      {
        id: '1-2-4-q2',
        question: 'Why must pure Copper(II) tetraoxosulphate(VI) crystals be prepared from CuO + H₂SO₄ rather than Cu metal + dilute H₂SO₄?',
        options: [
          'Copper metal explodes in dilute acid',
          'Copper sits below hydrogen in the activity series and does not react with dilute sulphuric acid',
          'CuO is insoluble in acids',
          'H₂SO₄ turns copper into gold',
        ],
        correctIndex: 1,
        explanation: 'Copper cannot displace hydrogen from dilute acids, whereas basic CuO reacts cleanly: CuO + H₂SO₄ → CuSO₄ + H₂O.',
      },
      {
        id: '1-2-4-q3',
        question: 'Which salt is classified as an ACID salt?',
        options: ['Na₂SO₄', 'NaHSO₄', 'Zn(OH)Cl', 'KAl(SO₄)₂·12H₂O'],
        correctIndex: 1,
        explanation: 'Sodium hydrogentetraoxosulphate(VI) (NaHSO₄) retains one unreplaced acidic hydrogen ion from dibasic H₂SO₄.',
      },
      {
        id: '1-2-4-q4',
        question: 'A crystalline sample of washing soda (Na₂CO₃·10H₂O) left exposed to dry air loses water of crystallisation and crumbles into white powder. This phenomenon is',
        options: ['deliquescence', 'hygroscopy', 'efflorescence', 'sublimation'],
        correctIndex: 2,
        explanation: 'Efflorescent hydrated crystals spontaneously release water vapour to dry air.',
      },
      {
        id: '1-2-4-q5',
        question: 'Which drying agent is suitable for preparing pure DRY ammonia gas (NH₃)?',
        options: [
          'Concentrated tetraoxosulphate(VI) acid',
          'Fused calcium chloride',
          'Calcium oxide (quicklime, CaO)',
          'Phosphorus(V) oxide',
        ],
        correctIndex: 2,
        explanation: 'NH₃ reacts with acidic H₂SO₄/P₄O₁₀ and complexes with CaCl₂, so only basic quicklime (CaO) dries NH₃ cleanly.',
      },
      {
        id: '1-2-4-q6',
        question: 'Which solid absorbs so much water vapour from humid air that it turns completely into an aqueous puddle (solution)?',
        options: ['Anhydrous CuSO₄', 'Sodium hydroxide pellets (NaOH)', 'CaO', 'BaSO₄'],
        correctIndex: 1,
        explanation: 'NaOH and fused CaCl₂ are deliquescent—absorbing enough atmospheric water to dissolve themselves.',
      },
      {
        id: '1-2-4-q7',
        question: 'Why does an aqueous solution of sodium trioxocarbonate(IV), Na₂CO₃, turn red litmus paper BLUE (pH > 7)?',
        options: [
          'CO₃²⁻ is a strong acid',
          'Salt hydrolysis: Na₂CO₃ is formed from a strong alkali (NaOH) and a weak acid (H₂CO₃), leaving excess OH⁻ in solution',
          'Na⁺ ions turn litmus blue',
          'It contains ammonia gas',
        ],
        correctIndex: 1,
        explanation: 'Carbonate ions react slightly with water (CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻), making the solution alkaline.',
      },
      {
        id: '1-2-4-q8',
        question: 'Which salt pair contains ONLY salts insoluble in cold water?',
        options: [
          'KNO₃ and NH₄Cl',
          'AgCl and BaSO₄',
          'Na₂SO₄ and Cu(NO₃)₂',
          'ZnSO₄ and K₂CO₃',
        ],
        correctIndex: 1,
        explanation: 'Silver chloride (AgCl) and barium sulphate (BaSO₄) are classic insoluble precipitates.',
      },
    ],
  },
  {
    topicId: '1-2-5',
    readMinutes: 9,
    diagramId: 'ph-scale-explorer',
    definitions: [
      {
        term: 'pH (Power of Hydrogen)',
        definition:
          'The negative logarithm to base 10 of the molar hydrogen ion concentration in aqueous solution: pH = −log₁₀[H⁺] (expressed in mol dm⁻³).',
      },
      {
        term: 'pOH & Ionic Product of Water (Kw)',
        definition:
          'pOH = −log₁₀[OH⁻]. At 25°C, pure water self-ionises slightly such that Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ mol² dm⁻⁶, meaning pH + pOH = 14.',
      },
      {
        term: 'Acid–Base Indicator',
        definition:
          'A weak organic acid or base dye whose unionised molecule and conjugate ion display sharply different colours across a specific narrow pH transition range.',
      },
      {
        term: 'Buffer Solution',
        definition:
          'An aqueous solution (consisting of a weak acid + its salt, or a weak base + its salt) that resists drastic changes in pH upon addition of small amounts of strong acid or strong alkali or moderate dilution.',
      },
    ],
    bigIdea:
      'Every step down on the 0–14 pH scale makes an acid TEN TIMES stronger in [H⁺]! pH = 2 is 100× more acidic than pH = 4—and knowing pH + pOH = 14 turns every strong-acid and alkali pH problem into mental math.',
    sections: [
      {
        title: '1. The pH Scale, Water Equilibrium (Kw) & Worked pH Problems',
        paragraphs: [
          'Explore the pH Scale & Indicator Explorer above. Because pure water self-ionises slightly (Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25°C), pH + pOH always equals 14, and every single 1-unit drop in pH multiplies [H⁺] by 10!',
        ],
        bullets: [
          {
            label: 'Worked Strong Monobasic Acid (0.001 M HNO₃)',
            detail: '100% ionised ⇒ [H⁺] = 0.001 = 10⁻³ mol dm⁻³ ⇒ pH = −log₁₀(10⁻³) = 3.',
          },
          {
            label: 'Worked Strong Dibasic Acid (0.005 M H₂SO₄)',
            detail: 'Each H₂SO₄ releases TWO H⁺ ⇒ [H⁺] = 2 × 0.005 = 0.01 = 10⁻² mol dm⁻³ ⇒ pH = 2.',
          },
          {
            label: 'Worked Strong Alkali (0.01 M NaOH)',
            detail: '[OH⁻] = 10⁻² mol dm⁻³ ⇒ pOH = 2 ⇒ pH = 14 − 2 = 12.',
          },
          {
            label: 'Dilution Effect on Acids & Alkalis',
            detail: 'Diluting 10 cm³ of 0.1 M HCl (pH 1) to 100 cm³ cuts [H⁺] by 10× (to 0.01 M), RAISING pH from 1 to 2! Adding pure water always pushes pH closer to 7, never crossing 7.',
          },
        ],
        equation: 'pH = −log₁₀[H⁺]   |   pOH = −log₁₀[OH⁻]   |   pH + pOH = 14 (at 25°C)   |   Kw = [H⁺][OH⁻] = 10⁻¹⁴',
      },
      {
        title: '2. Acid–Base Indicators & Choosing the Right Titration Indicator',
        paragraphs: [
          'Indicators are weak organic dyes that switch colour across a specific pH interval. Whereas Universal Indicator gives a rainbow across pH 1–14 (Red → Orange/Yellow → Green neutral → Blue → Deep Violet), precision titrations pick a sharp two-colour indicator whose transition sits inside the equivalence-point pH jump:',
        ],
        table: {
          headers: ['Indicator', 'Colour in Acid', 'Transition Range & Endpoint', 'Colour in Alkali'],
          rows: [
            ['Litmus', 'Red', 'pH 5.0 – 8.0 (Purple)', 'Blue'],
            ['Methyl Orange', 'Red / Pink', 'pH 3.1 – 4.4 (Orange)', 'Yellow'],
            ['Phenolphthalein', 'Colourless', 'pH 8.3 – 10.0 (Pale pink)', 'Deep Pink / Magenta'],
            ['Universal Indicator', 'Red (pH 1–2) → Yellow (5)', 'pH 7 = GREEN', 'Blue (9) → Violet (14)'],
          ],
        },
        bullets: [
          {
            label: 'Strong Acid + Strong Base (HCl + NaOH)',
            detail: 'Vertical jump spans pH 3–11 ⇒ Either Methyl Orange OR Phenolphthalein works.',
          },
          {
            label: 'Strong Acid + Weak Base (HCl + NH₃ or Na₂CO₃)',
            detail: 'End-point sits acidic (~pH 4–5) ⇒ Use METHYL ORANGE only!',
          },
          {
            label: 'Weak Acid + Strong Base (CH₃COOH + NaOH)',
            detail: 'End-point sits alkaline (~pH 8.5–9) ⇒ Use PHENOLPHTHALEIN only!',
          },
        ],
      },
      {
        title: '3. Buffer Solutions & Biological Importance of pH',
        paragraphs: [
          'A buffer absorbs small additions of strong acid or strong base with minimal pH drift, making buffers essential inside living blood, soil, and industry:',
        ],
        bullets: [
          {
            label: 'Acidic Buffer (CH₃COOH + CH₃COONa)',
            detail: 'Added H⁺ is mopped up by abundant CH₃COO⁻ anions (forming weak CH₃COOH); added OH⁻ is neutralised by reserve CH₃COOH molecules.',
          },
          {
            label: 'Alkaline Buffer (NH₃ + NH₄Cl)',
            detail: 'Reserve NH₄⁺ neutralises added OH⁻, while NH₃ mops up added H⁺—used in qualitative cation precipitation.',
          },
          {
            label: 'Human Blood Buffer (pH 7.35–7.45)',
            detail: 'Human blood is strictly buffered around pH 7.40 by H₂CO₃ / HCO₃⁻ (and proteins); soil pH 6–7 ensures plant mineral solubility.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Classic pH Calculation & Indicator Traps',
          body: '1) Never compute −log₁₀[OH⁻] and call it pH—for bases like NaOH or KOH, subtract pOH from 14!  2) For Ethanoic acid + NaOH titration ALWAYS choose Phenolphthalein; for HCl + Na₂CO₃ ALWAYS choose Methyl Orange!',
        },
      },
    ],
    examTraps: [
      'Lower pH = MORE acidic (higher [H⁺]); pH 1 is 100 times more acidic than pH 3 (10² difference).',
      'To find the pH of NaOH or KOH, compute pOH first from [OH⁻] and subtract from 14: pH = 14 − pOH!',
      'Strong Acid + Na₂CO₃/NH₃ titration uses METHYL ORANGE; Weak Acid (CH₃COOH) + NaOH titration uses PHENOLPHTHALEIN.',
    ],
    recap: [
      'pH = −log₁₀[H⁺]; pOH = −log₁₀[OH⁻]; pH + pOH = 14 at 25°C.',
      'Acidic pH < 7; Neutral pH = 7; Alkaline pH > 7.',
      'Universal indicator turns Green at pH 7, Red in strong acid, Purple in strong alkali.',
      'Buffers (e.g. CH₃COOH + CH₃COONa, or blood HCO₃⁻/H₂CO₃) resist pH swings.',
    ],
    quiz: [
      {
        id: '1-2-5-q1',
        question: 'What is the pH of a 0.001 mol dm⁻³ aqueous solution of nitric acid (HNO₃), assuming complete ionisation?',
        options: ['1', '3', '11', '14'],
        correctIndex: 1,
        explanation: '[H⁺] = 0.001 = 10⁻³ mol dm⁻³ ⇒ pH = −log₁₀(10⁻³) = 3.',
      },
      {
        id: '1-2-5-q2',
        question: 'Calculate the pH of a 0.01 mol dm⁻³ aqueous sodium hydroxide (NaOH) solution at 25°C.',
        options: ['2', '7', '12', '13'],
        correctIndex: 2,
        explanation: '[OH⁻] = 10⁻² mol dm⁻³ ⇒ pOH = 2 ⇒ pH = 14 − 2 = 12.',
      },
      {
        id: '1-2-5-q3',
        question: 'Solution X has pH = 2 while Solution Y has pH = 5. How many times greater is the hydrogen ion concentration [H⁺] in X compared to Y?',
        options: ['2.5 times', '30 times', '100 times', '1,000 times'],
        correctIndex: 3,
        explanation: 'A drop of 3 pH units corresponds to 10³ = 1,000 times greater [H⁺].',
      },
      {
        id: '1-2-5-q4',
        question: 'Which indicator MUST be used when titrating weak ethanoic acid (CH₃COOH) against strong sodium hydroxide (NaOH)?',
        options: [
          'Methyl orange',
          'Phenolphthalein',
          'Screen methyl orange',
          'Starch indicator',
        ],
        correctIndex: 1,
        explanation: 'The equivalence point of weak acid + strong alkali lies around pH 8.5–9 (alkaline), matching phenolphthalein’s colour transition.',
      },
      {
        id: '1-2-5-q5',
        question: 'What colour does Universal Indicator turn in pure neutral distilled water (pH 7) and in 1 M NaOH (pH 14) respectively?',
        options: [
          'Red and yellow',
          'Green and deep violet/purple',
          'Blue and orange',
          'Colourless and pink',
        ],
        correctIndex: 1,
        explanation: 'Universal indicator reads green at pH 7 neutral and dark violet/purple at pH 13–14 strong alkali.',
      },
      {
        id: '1-2-5-q6',
        question: 'What happens to the pH of 10 cm³ of 0.1 mol dm⁻³ HCl (pH = 1) when 90 cm³ of distilled water is added to make 100 cm³?',
        options: [
          'pH drops to 0',
          'pH rises from 1 to 2',
          'pH jumps immediately to 9',
          'pH remains exactly 1',
        ],
        correctIndex: 1,
        explanation: 'A 10-fold dilution lowers [H⁺] from 10⁻¹ to 10⁻² mol dm⁻³, raising pH from 1 to 2.',
      },
      {
        id: '1-2-5-q7',
        question: 'Which mixture acts as an effective ACIDIC BUFFER solution resisting pH changes?',
        options: [
          'HCl + NaCl',
          'Ethanoic acid (CH₃COOH) + Sodium ethanoate (CH₃COONa)',
          'NaOH + NaCl',
          'Pure H₂O + ethanol',
        ],
        correctIndex: 1,
        explanation: 'A weak acid paired with its conjugate salt supplies both weak acid (to neutralise added OH⁻) and conjugate anion (to absorb added H⁺).',
      },
      {
        id: '1-2-5-q8',
        question: 'At 25°C, what is the pH of a 0.005 mol dm⁻³ aqueous solution of dibasic tetraoxosulphate(VI) acid (H₂SO₄)?',
        options: ['1.0', '2.0', '2.3', '12.0'],
        correctIndex: 1,
        explanation: 'Complete ionisation yields [H⁺] = 2 × 0.005 = 0.01 = 10⁻² mol dm⁻³, giving pH = 2.0.',
      },
    ],
  },
  {
    topicId: '1-2-6',
    readMinutes: 9,
    definitions: [
      {
        term: 'Solubility',
        definition:
          'The maximum amount of solute (expressed in moles per dm³ or grams per 100 g of solvent) that will dissolve in a given solvent at a specified temperature to form a saturated solution.',
      },
      {
        term: 'Unsaturated, Saturated & Supersaturated Solutions',
        definition:
          'An unsaturated solution holds less solute than its maximum capacity at that temperature; a saturated solution holds the maximum dissolved solute in dynamic equilibrium with undissolved solid; a supersaturated solution temporarily holds MORE dissolved solute than normal equilibrium allows (unstable—crystallises instantly on seeding).',
      },
      {
        term: 'Solubility Curve',
        definition:
          'A graphical plot showing how the solubility of a solute varies continuously with temperature, used to compare solubilities, predict crystal yields on cooling, and separate salt mixtures by fractional crystallisation.',
      },
    ],
    bigIdea:
      'Hot tea dissolves far more sugar than iced water—yet gases like fizz in soft drinks actually dissolve BETTER in ICE-COLD water! Reading Solubility Curves lets you calculate the exact grams of crystals that drop out as a hot saturated solution cools.',
    sections: [
      {
        title: '1. Saturated vs Unsaturated Solutions & Molar Solubility Calculations',
        paragraphs: [
          'A saturated solution holds the maximum dissolved solute possible at a fixed temperature, sitting in dynamic equilibrium with undissolved crystals (rate dissolving = rate crystallising). Always watch whether a problem reports solubility in mol dm⁻³ or grams per 100 g water:',
        ],
        bullets: [
          {
            label: 'Worked Molar Solubility (KClO₃, M = 122.5 g/mol)',
            detail: 'At 30°C, 25 cm³ of saturated solution yields 2.5 g dry salt. Scale to 1,000 cm³ (1 dm³): (2.5 × 1000) ÷ 25 = 100 g dm⁻³. Convert to moles: 100 ÷ 122.5 = 0.816 mol dm⁻³.',
          },
          {
            label: 'Worked Mass Solubility Per 100 g Pure Solvent',
            detail: 'If 44 g of saturated solution evaporates to leave 12 g dry salt, mass of PURE WATER was 44 − 12 = 32 g! Then solubility per 100 g water = (12 ÷ 32) × 100 = 37.5 g per 100 g water.',
          },
        ],
        equation: 'Solubility (mol dm⁻³) = (Mass of salt / M) × (1,000 / Volume of solvent in cm³)',
      },
      {
        title: '2. Solubility Curves & Cooling Crystal-Yield Calculations',
        paragraphs: [
          'Solubility curves plot how maximum solute solubility rises or stays flat with rising temperature, letting chemists calculate exact crystal harvests upon cooling:',
        ],
        bullets: [
          {
            label: 'Typical Solid Curve Shapes',
            detail: 'Steep upward (endothermic dissolving): KNO₃, KClO₃, Pb(NO₃)₂, CuSO₄. Nearly flat: NaCl (~36 g to 39 g from 0°C to 100°C). Inverted downward (exothermic dissolving): CaSO₄, Ca(OH)₂ become LESS soluble on heating!',
          },
          {
            label: 'Worked Cooling Yield (KNO₃ in 50 g Water)',
            detail: 'Solubility of KNO₃ = 106 g/100 g H₂O at 60°C and 32 g/100 g H₂O at 20°C. Per 100 g H₂O, 106 − 32 = 74 g crystallises. Since 50 g H₂O was used (50/100 = 0.5), crystal mass = 74 × 0.5 = 37 g!',
          },
          {
            label: 'Fractional Crystallisation',
            detail: 'Separates mixed dissolved salts with contrasting solubility slopes (e.g. KNO₃ + NaCl): cooling a hot saturated mixture drops steep-curve KNO₃ out as pure crystals while flat-curve NaCl stays in solution.',
          },
        ],
      },
      {
        title: '3. Gas Solubility (Temperature & Pressure) vs Supersaturation',
        paragraphs: [
          'Unlike most ionic salts, gases obey opposite thermal trends—with major ecological and industrial consequences:',
        ],
        bullets: [
          {
            label: 'Temperature Effect on Gases',
            detail: 'Dissolving gases (CO₂, O₂) in water is exothermic, so ALL gases become LESS soluble as water warms! Warm soda fizzes violently on opening, and warm factory cooling water depletes dissolved O₂ killing river fish.',
          },
          {
            label: 'Pressure Effect (Henry’s Law Qualitative)',
            detail: 'Increasing gas pressure above a liquid pushes MORE gas into solution proportionally (used to carbonate soft drinks under high CO₂ pressure; opening releases pressure so CO₂ bubbles out).',
          },
          {
            label: 'Supersaturated Solutions',
            detail: 'Created by cooling a hot saturated solution (like Na₂S₂O₃ or CH₃COONa) slowly without disturbance; adding one tiny seed crystal or scratching the glass precipitates all excess solute instantly.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Big Solubility Curve Mistakes',
          body: '1) Always subtract salt mass from total solution mass if finding mass of PURE WATER first!  2) Gases become LESS soluble when heated, whereas most solid salts become MORE soluble when heated!',
        },
      },
    ],
    examTraps: [
      'Heating liquid water DECREASES gas solubility (CO₂, O₂ escape), whereas heating usually INCREASES solid salt solubility.',
      'In saturated solution evaporation questions, use the mass of PURE WATER (mass of solution minus mass of dry residue) if calculating per 100 g water!',
      'Supersaturated solutions are metastable: shaking, scratching the glass wall, or adding one tiny seed crystal triggers rapid crystallisation of all excess solute.',
    ],
    recap: [
      'Saturated solution holds maximum dissolved solute at a given temperature in dynamic equilibrium with undissolved solid.',
      'Most solid salts increase sharply in solubility with temperature (KNO₃ steep, NaCl nearly flat, CaSO₄/Ca(OH)₂ drop slightly).',
      'Gas solubility decreases with temperature and increases with pressure.',
      'Crystal yield on cooling = (Solubility at T_high − Solubility at T_low) scaled to actual water mass.',
    ],
    quiz: [
      {
        id: '1-2-6-q1',
        question: 'At 25°C, 25 cm³ of a saturated solution of potassium trioxonitrate(V) (KNO₃, M = 101 g/mol) yielded 5.05 g of dry salt upon evaporation. What is its solubility in mol dm⁻³?',
        options: ['0.20 mol dm⁻³', '1.00 mol dm⁻³', '2.00 mol dm⁻³', '5.05 mol dm⁻³'],
        correctIndex: 2,
        explanation: 'In 1,000 cm³ (40 × 25 cm³), dissolved mass = 40 × 5.05 = 202 g. Moles = 202 ÷ 101 = 2.00 mol dm⁻³.',
      },
      {
        id: '1-2-6-q2',
        question: 'The solubility of a salt X is 80 g per 100 g of water at 60°C and 20 g per 100 g of water at 15°C. What mass of X crystallises out when a saturated solution containing 50 g of water cools from 60°C to 15°C?',
        options: ['60 g', '30 g', '15 g', '40 g'],
        correctIndex: 1,
        explanation: 'Per 100 g water, 80 − 20 = 60 g crystallises; for 50 g water (half), crystal yield = 60 ÷ 2 = 30 g.',
      },
      {
        id: '1-2-6-q3',
        question: 'How does increasing temperature affect the solubility of Oxygen gas (O₂) and Carbon(IV) oxide gas (CO₂) in water?',
        options: [
          'Solubility increases rapidly',
          'Solubility decreases as temperature increases',
          'Solubility stays zero at all temperatures',
          'Solubility rises only for oxygen',
        ],
        correctIndex: 1,
        explanation: 'Gas dissolution in water is exothermic, so warming drives dissolved gases out of solution.',
      },
      {
        id: '1-2-6-q4',
        question: 'Which statement describes a SATURATED solution at a fixed temperature?',
        options: [
          'It cannot dissolve any more solute even on heating to 100°C',
          'It contains the maximum amount of dissolved solute possible at that temperature in equilibrium with undissolved solid',
          'It contains less solute than its normal solubility limit',
          'It contains zero solvent',
        ],
        correctIndex: 1,
        explanation: 'At saturation, rate of solute dissolving equals rate of recrystallisation at that specific temperature.',
      },
      {
        id: '1-2-6-q5',
        question: 'Why does a warm bottle of carbonated soft drink fizz far more violently upon opening than an ice-cold bottle?',
        options: [
          'Warm soda contains more sugar',
          'CO₂ gas is less soluble at higher temperatures and escapes rapidly once pressure drops',
          'Ice chemically destroys carbonic acid',
          'Pressure increases inside warm bottles after opening',
        ],
        correctIndex: 1,
        explanation: 'Both lower pressure (opening cap) and higher temperature decrease CO₂ solubility.',
      },
      {
        id: '1-2-6-q6',
        question: 'Which separation process exploits differing slopes on a solubility curve to separate a mixture of two soluble salts like KNO₃ and NaCl?',
        options: [
          'Separating funnel',
          'Fractional crystallisation',
          'Steam distillation',
          'Sublimation',
        ],
        correctIndex: 1,
        explanation: 'Cooling causes KNO₃ (steep curve) to crystallise selectively while NaCl (flat curve) stays largely dissolved.',
      },
      {
        id: '1-2-6-q7',
        question: 'Which solid salt exhibits a nearly flat solubility curve where solubility increases only very slightly between 0°C and 100°C?',
        options: ['Potassium nitrate (KNO₃)', 'Sodium chloride (NaCl)', 'Lead(II) nitrate (Pb(NO₃)₂)', 'Potassium chlorate (KClO₃)'],
        correctIndex: 1,
        explanation: 'NaCl solubility rises gently from ~36 g/100 g at 0°C to ~39 g/100 g at 100°C.',
      },
      {
        id: '1-2-6-q8',
        question: 'What happens immediately when a single tiny seed crystal of sodium ethanoate is dropped into a clear SUPERSATURATED sodium ethanoate solution?',
        options: [
          'The seed crystal simply melts forever',
          'Excess dissolved solute rapidly crystallises out until the solution returns to normal saturation',
          'Water evaporates instantly',
          'The beaker freezes to −50°C',
        ],
        correctIndex: 1,
        explanation: 'Seeding breaks the unstable supersaturated state, precipitating all solute above equilibrium saturation.',
      },
    ],
  },
];
