import { TopicLesson } from './types';

export const CHEM_SS1_PART_2: TopicLesson[] = [
  {
    topicId: '1-1-7',
    readMinutes: 9,
    definitions: [
      {
        term: 'Chemical Formula',
        definition:
          'A symbolic representation of a pure substance showing the exact elements present and the simplest or actual whole-number ratio of their atoms or ions (e.g. H₂O, Al₂(SO₄)₃).',
      },
      {
        term: 'Empirical Formula',
        definition:
          'The simplest positive whole-number ratio of atoms of each element present in a compound (e.g. CH₂O for glucose or CH for benzene).',
      },
      {
        term: 'Molecular Formula',
        definition:
          'The actual number of atoms of each element present in one molecule of a covalent compound, always equal to an integer multiple (n) of the empirical formula: Molecular Formula = (Empirical Formula)ₙ.',
      },
      {
        term: 'Percentage Composition by Mass',
        definition:
          'The mass of a specific element contained in 100 g of a compound, calculated as (total Ar of that element in formula ÷ Mr of compound) × 100%.',
      },
    ],
    bigIdea:
      'Once you know element valencies and how to divide percentage masses by atomic masses, writing any chemical formula—or deducing an unknown compound from lab analysis—becomes effortless arithmetic.',
    sections: [
      {
        title: '1. Crossing Valencies to Write Correct Formulae',
        paragraphs: [
          'Every neutral ionic or covalent formula balances total positive valency against total negative valency. Use the swap-and-simplify rule:',
        ],
        bullets: [
          {
            label: 'Step 1 & 2: Write Symbols & Swap Valencies',
            detail: 'Place cation/metal on the left and anion/non-metal on the right, then cross their valencies as bottom subscripts (Al³⁺ and SO₄²⁻ → Al₂(SO₄)₃).',
          },
          {
            label: 'Step 3: Simplify Common Factors',
            detail: 'Always divide subscripts by their highest common factor for ionic salts (Mg²⁺ + O²⁻ → Mg₂O₂ simplifies to MgO; Pb⁴⁺ + O²⁻ → PbO₂).',
          },
          {
            label: 'Step 4: Bracket Polyatomic Radicals (Subscript ≥ 2)',
            detail: 'Enclose NH₄⁺, OH⁻, NO₃⁻, SO₄²⁻, or CO₃²⁻ in parentheses whenever multiplied by 2 or more: write Ca(OH)₂ and (NH₄)₂SO₄, NEVER CaOH₂!',
          },
        ],
        table: {
          headers: ['Compound', 'Cation / First Part', 'Anion / Radical', 'Correct Formula'],
          rows: [
            ['Sodium trioxocarbonate(IV)', 'Na⁺ (valency 1)', 'CO₃²⁻ (valency 2)', 'Na₂CO₃'],
            ['Calcium hydroxide', 'Ca²⁺ (valency 2)', 'OH⁻ (valency 1)', 'Ca(OH)₂'],
            ['Iron(III) chloride', 'Fe³⁺ (valency 3)', 'Cl⁻ (valency 1)', 'FeCl₃'],
            ['Ammonium tetraoxosulphate(VI)', 'NH₄⁺ (valency 1)', 'SO₄²⁻ (valency 2)', '(NH₄)₂SO₄'],
            ['Magnesium nitride', 'Mg²⁺ (valency 2)', 'N³⁻ (valency 3)', 'Mg₃N₂'],
          ],
        },
      },
      {
        title: '2. Worked Empirical & Molecular Formula Calculations',
        paragraphs: [
          'Follow three universal steps to solve ANY Empirical Formula problem from % mass or gram data: (Step 1) Divide each element’s % or mass by its Relative Atomic Mass (Ar) to get mole ratio; (Step 2) Divide ALL mole answers by the SMALLEST mole value; (Step 3) If you hit 0.5 or 0.33, multiply ALL numbers by 2 or 3 to reach clean integers.',
          'Worked Example: A hydrocarbon contains 80% Carbon and 20% Hydrogen by mass, and its Vapour Density is 15. Step 1: C = 80/12 = 6.67; H = 20/1 = 20. Step 2: Divide by 6.67 → C = 1, H = 3 ⇒ Empirical formula = CH₃ (empirical mass = 12 + 3 = 15). Step 3: Molar Mass (Mr) = 2 × Vapour Density = 2 × 15 = 30! Thus n = 30 ÷ 15 = 2 ⇒ Molecular formula = (CH₃)₂ = C₂H₆ (Ethane)!',
        ],
        equation: 'Mr = 2 × Vapour Density (V.D.)   |   n = Mr / Empirical Mass   |   % Element = (Total Ar of element / Mr) × 100%',
      },
      {
        title: '3. Relative Molecular Mass (Mr) & % Composition Worked Problems',
        paragraphs: [
          'To find Mr (or formula mass), sum all Relative Atomic Masses inside the formula—including water of crystallisation separated by a dot (·)!',
        ],
        bullets: [
          {
            label: 'Hydrated Salt Example: Washing Soda (Na₂CO₃·10H₂O)',
            detail: 'Mr = 2(23) + 12 + 3(16) + 10(18) = 106 + 180 = 286. Percentage of crystal water = (180 ÷ 286) × 100% = 62.9%!',
          },
          {
            label: 'Fertiliser Nitrogen % Example: Ammonium Nitrate (NH₄NO₃)',
            detail: 'Mr = 14 + 4(1) + 14 + 3(16) = 80. Note there are TWO nitrogen atoms (total N mass = 28 g), so %N = (28 ÷ 80) × 100% = 35.0%!',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Brackets & Vapour Density Reminders',
          body: 'Write Ca(OH)₂, NOT CaOH₂ (which would mean only 1 oxygen and 2 hydrogens!). And never forget JAMB’s favourite bridge: Relative Molecular Mass (Mr) = 2 × Vapour Density!',
        },
      },
    ],
    examTraps: [
      'Always enclose polyatomic radicals in brackets when multiplying by 2 or more: Ca(NO₃)₂, Al₂(SO₄)₃, (NH₄)₂CO₃.',
      'Relative Molecular Mass (Mr) = 2 × Vapour Density (since hydrogen H₂ has Mr = 2).',
      'Simplify ratios before finishing an ionic formula: Magnesium (2) + Oxygen (2) gives MgO, never Mg₂O₂.',
    ],
    recap: [
      'Swap valencies, simplify common factors, and bracket polyatomic radicals when subscript ≥ 2.',
      'Empirical formula = simplest whole-number atom ratio; Molecular formula = (Empirical)ₙ.',
      'Molar Mass (Mr) = 2 × Vapour Density.',
      '% mass of element = (total element Ar ÷ Mr) × 100%.',
    ],
    quiz: [
      {
        id: '1-1-7-q1',
        question: 'What is the correct chemical formula for Aluminium tetraoxosulphate(VI)?',
        options: ['AlSO₄', 'Al₂SO₄', 'Al₂(SO₄)₃', 'Al₃(SO₄)₂'],
        correctIndex: 2,
        explanation: 'Al³⁺ (valency 3) and SO₄²⁻ (valency 2) cross to give Al₂(SO₄)₃.',
      },
      {
        id: '1-1-7-q2',
        question: 'A hydrocarbon has an empirical formula of CH₂ and a vapour density of 21. What is its molecular formula? (C = 12, H = 1)',
        options: ['C₂H₄', 'C₃H₆', 'C₄H₈', 'CH₂'],
        correctIndex: 1,
        explanation: 'Mr = 2 × V.D. = 42. Empirical mass (CH₂) = 14. n = 42 ÷ 14 = 3 ⇒ Molecular formula = C₃H₆.',
      },
      {
        id: '1-1-7-q3',
        question: 'What is the percentage by mass of Nitrogen in ammonium nitrate, NH₄NO₃? (N = 14, H = 1, O = 16)',
        options: ['17.5%', '35.0%', '28.0%', '46.7%'],
        correctIndex: 1,
        explanation: 'Mr(NH₄NO₃) = 14 + 4 + 14 + 48 = 80. Total N mass = 28. %N = (28 ÷ 80) × 100 = 35.0%.',
      },
      {
        id: '1-1-7-q4',
        question: 'An oxide of Phosphorus contains 43.7% Phosphorus and 56.3% Oxygen by mass. What is its empirical formula? (P = 31, O = 16)',
        options: ['PO₂', 'P₂O₃', 'P₂O₅', 'PO₃'],
        correctIndex: 2,
        explanation: 'Moles P = 43.7/31 = 1.41; Moles O = 56.3/16 = 3.52. Divide by 1.41 → P = 1, O = 2.5. Multiply by 2 → P₂O₅.',
      },
      {
        id: '1-1-7-q5',
        question: 'What is the empirical formula of glucose, C₆H₁₂O₆?',
        options: ['C₃H₆O₃', 'C₂H₄O₂', 'CH₂O', 'C₆H₁₂O₆'],
        correctIndex: 2,
        explanation: 'Dividing subscripts 6, 12, and 6 by their greatest common divisor (6) gives the simplest ratio CH₂O.',
      },
      {
        id: '1-1-7-q6',
        question: 'Which formula correctly represents Calcium hydrogentrioxocarbonate(IV)?',
        options: ['CaHCO₃', 'Ca₂(HCO₃)', 'Ca(HCO₃)₂', 'CaH(CO₃)₂'],
        correctIndex: 2,
        explanation: 'Calcium ion is Ca²⁺ (valency 2) and hydrogencarbonate ion is HCO₃⁻ (valency 1), yielding Ca(HCO₃)₂.',
      },
      {
        id: '1-1-7-q7',
        question: 'What is the percentage of water of crystallisation in washing soda, Na₂CO₃·10H₂O? (Na = 23, C = 12, O = 16, H = 1)',
        options: ['37.1%', '62.9%', '50.0%', '18.0%'],
        correctIndex: 1,
        explanation: 'Mr(Na₂CO₃) = 46 + 12 + 48 = 106; 10H₂O = 180; Total Mr = 286. %H₂O = (180 ÷ 286) × 100 ≈ 62.9%.',
      },
      {
        id: '1-1-7-q8',
        question: 'What is the relative molecular mass (Mr) of Magnesium nitride, Mg₃N₂? (Mg = 24, N = 14)',
        options: ['38', '62', '100', '114'],
        correctIndex: 2,
        explanation: 'Mr = 3(24) + 2(14) = 72 + 28 = 100.',
      },
    ],
  },
  {
    topicId: '1-1-8',
    readMinutes: 9,
    definitions: [
      {
        term: 'Chemical Equation',
        definition:
          'A concise symbolic representation of a chemical reaction using chemical formulae, state symbols, and stoichiometric coefficients showing reactants on the left and products on the right.',
      },
      {
        term: 'Law of Conservation of Mass',
        definition:
          'States that matter can neither be created nor destroyed during an ordinary chemical reaction, meaning the total mass of reactants equals the total mass of products (and atoms of each element balance on both sides).',
      },
      {
        term: 'Law of Definite (Constant) Proportions',
        definition:
          'States that all pure samples of a given chemical compound always contain the exact same elements combined in the same fixed proportion by mass.',
      },
      {
        term: 'Ionic Equation & Spectator Ions',
        definition:
          'An ionic equation shows only the dissolved ions and species that actually undergo chemical change, omitting spectator ions (ions that remain unchanged in aqueous solution on both sides).',
      },
    ],
    bigIdea:
      'A chemical equation is a recipe ledger obeying strict accounting: every single atom entering on the reactant side MUST come out somewhere on the product side—nothing disappears into thin air.',
    sections: [
      {
        title: '1. Step-by-Step Guide to Balancing Chemical Equations',
        paragraphs: [
          'Golden rule of balancing: NEVER alter subscripts inside chemical formulae (turning H₂O into H₂O₂ changes water into peroxide!). Only place whole-number coefficients IN FRONT of complete formulae until every element balances on left and right.',
        ],
        bullets: [
          {
            label: 'Tactic 1: Balance Metals & Non-Metals Before H and O',
            detail: 'In  Fe + Cl₂ → FeCl₃, notice odd 3 Cl on right vs even 2 Cl on left. Use LCM 6 Cl:  2Fe + 3Cl₂ → 2FeCl₃!',
          },
          {
            label: 'Tactic 2: Hydrocarbon Combustion (Balance C → H → O Last!)',
            detail: 'For C₃H₈ + O₂ → CO₂ + H₂O: 3 C gives 3 CO₂; 8 H gives 4 H₂O; total O on right = 3(2) + 4(1) = 10, so put 5 O₂! Check: C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l).',
          },
          {
            label: 'Tactic 3: Treat Unchanged Polyatomic Radicals as One Block',
            detail: 'In  Al₂(SO₄)₃ + NaOH → Al(OH)₃ + Na₂SO₄, keep (SO₄) and (OH) intact: balance 2 Al → 3 Na₂SO₄ → 6 NaOH → 2 Al(OH)₃!',
          },
        ],
      },
      {
        title: '2. State Symbols & Writing Net Ionic Equations',
        paragraphs: [
          'Attach physical state symbols cleanly: (s) solid/precipitate, (l) pure liquid (like H₂O or Br₂), (g) gas, and (aq) aqueous solution. To convert a full equation into a Net Ionic Equation:',
        ],
        bullets: [
          {
            label: 'Step 1: Split Strong Soluble Aqueous (aq) Electrolytes Only',
            detail: 'Break soluble salts, strong acids, and alkalis into separate cations and anions (e.g. AgNO₃(aq) → Ag⁺(aq) + NO₃⁻(aq)).',
          },
          {
            label: 'Step 2: Leave Solids (s), Liquids (l) & Gases (g) Unsplit',
            detail: 'Never split precipitates (AgCl(s), BaSO₄(s)), water (H₂O(l)), or gases (CO₂(g), H₂(g)).',
          },
          {
            label: 'Step 3: Cancel Spectator Ions Appearing Unchanged on Both Sides',
            detail: 'In AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq), Na⁺(aq) and NO₃⁻(aq) cancel out completely!',
          },
        ],
        equation: 'Full: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)   |   Net Ionic: Ag⁺(aq) + Cl⁻(aq) → AgCl(s)',
      },
      {
        title: '3. Four Classical Laws of Chemical Combination',
        paragraphs: [
          'Four foundational laws connect balanced equations directly to laboratory masses:',
        ],
        table: {
          headers: ['Chemical Law', 'Formal Statement', 'Key Application / Proof'],
          rows: [
            ['Conservation of Mass (Lavoisier)', 'Total mass of reactants = Total mass of products in any chemical reaction', 'In a sealed conical flask, AgNO₃ + NaCl precipitate keeps identical balance mass'],
            ['Definite Proportions (Proust)', 'A pure compound always contains identical elements in fixed mass ratio', 'CuO made from CuCO₃, Cu(NO₃)₂, or Cu + O₂ always has ~80% Cu, 20% O'],
            ['Multiple Proportions (Dalton)', 'When two elements A & B form >1 compound, masses of B combining with fixed mass of A are in small whole-number ratios', 'In CO (12 g C : 16 g O) vs CO₂ (12 g C : 32 g O), oxygen masses stand in exact 1 : 2 ratio'],
            ['Reciprocal Proportions (Richter)', 'Masses of two elements B & C combining separately with a fixed mass of A are the same (or simple multiples of) the ratio in which B & C combine together', 'Explains equivalent combining weights across H₂O, H₂S, and SO₂'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Universal Acid + Alkali Net Ionic Equation',
          body: 'Reacting HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l) has Na⁺(aq) and Cl⁻(aq) as spectator ions! Cancelling them reveals that EVERY strong-acid + strong-alkali neutralisation has the identical net ionic equation: H⁺(aq) + OH⁻(aq) → H₂O(l)!',
        },
      },
    ],
    examTraps: [
      'Never alter chemical subscripts while balancing an equation — only adjust whole-number coefficients IN FRONT of formulae.',
      'In net ionic equations, pure water H₂O(l), insoluble precipitates like AgCl(s) or BaSO₄(s), and gases like CO₂(g) are NEVER split into ions.',
      'Two compounds of the same two elements (like FeO and Fe₂O₃, or CO and CO₂) illustrate the Law of MULTIPLE Proportions — whereas repeated samples of ONE compound illustrate DEFINITE Proportions.',
    ],
    recap: [
      'Balance equations by placing coefficients in front of formulae so atom counts match (conservation of mass).',
      'State symbols: (s), (l), (g), (aq).',
      'Net ionic equations cancel aqueous spectator ions and keep solids, liquids, and gases intact.',
      'Law of Multiple Proportions applies when two elements form two or more different compounds (e.g. CO and CO₂).',
    ],
    quiz: [
      {
        id: '1-1-8-q1',
        question: 'When the combustion equation  a C₃H₈(g) + b O₂(g) → c CO₂(g) + d H₂O(l)  is balanced with smallest whole numbers, what are coefficients a, b, c, d?',
        options: ['1, 3, 3, 4', '1, 5, 3, 4', '2, 5, 6, 8', '1, 4, 3, 2'],
        correctIndex: 1,
        explanation: '1 C₃H₈ yields 3 CO₂ and 4 H₂O; oxygen atoms needed on right = 3(2) + 4(1) = 10, requiring 5 O₂.',
      },
      {
        id: '1-1-8-q2',
        question: 'What is the net ionic equation for the reaction between dilute hydrochloric acid and aqueous sodium hydroxide?',
        options: [
          'Na⁺(aq) + Cl⁻(aq) → NaCl(aq)',
          'H⁺(aq) + OH⁻(aq) → H₂O(l)',
          'HCl(aq) + Na⁺(aq) → NaCl(s) + H⁺(aq)',
          '2H⁺(aq) + 2e⁻ → H₂(g)',
        ],
        correctIndex: 1,
        explanation: 'Na⁺ and Cl⁻ remain unchanged in solution as spectator ions, leaving H⁺(aq) + OH⁻(aq) → H₂O(l).',
      },
      {
        id: '1-1-8-q3',
        question: 'Nitrogen and oxygen form N₂O, NO, and NO₂. Comparing the different masses of oxygen combining with a fixed 28 g mass of nitrogen gives 16 g : 32 g : 64 g (1 : 2 : 4). Which law does this demonstrate?',
        options: [
          'Law of Conservation of Mass',
          'Law of Definite Proportions',
          'Law of Multiple Proportions',
          'Avogadro’s Law',
        ],
        correctIndex: 2,
        explanation: 'Simple whole-number mass ratios of one element combining with a fixed mass of another across multiple compounds illustrate Dalton’s Law of Multiple Proportions.',
      },
      {
        id: '1-1-8-q4',
        question: 'When balancing  Fe + Cl₂ → FeCl₃, the correct stoichiometric coefficient for Cl₂ is',
        options: ['1', '2', '3', '6'],
        correctIndex: 2,
        explanation: 'Balanced equation: 2Fe + 3Cl₂ → 2FeCl₃ (6 Cl atoms on each side).',
      },
      {
        id: '1-1-8-q5',
        question: 'In the reaction  BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq), which pair consists strictly of spectator ions?',
        options: ['Ba²⁺ and SO₄²⁻', 'Na⁺ and Cl⁻', 'Ba²⁺ and Cl⁻', 'Na⁺ and SO₄²⁻'],
        correctIndex: 1,
        explanation: 'Ba²⁺ and SO₄²⁻ combine to precipitate solid BaSO₄(s), while Na⁺ and Cl⁻ remain dissolved and unchanged.',
      },
      {
        id: '1-1-8-q6',
        question: 'Why are students forbidden from changing subscript numbers (e.g. changing H₂O to H₂O₂) to balance an equation?',
        options: [
          'Subscripts are harder to type',
          'Changing subscripts alters the actual chemical identity of the substance',
          'Subscripts only exist in gases',
          'Coefficients are smaller numbers',
        ],
        correctIndex: 1,
        explanation: 'H₂O is water whereas H₂O₂ is hydrogen peroxide—a completely different chemical compound.',
      },
      {
        id: '1-1-8-q7',
        question: 'In a closed reaction vessel, 10.0 g of calcium burns completely in 4.0 g of oxygen gas. According to the Law of Conservation of Mass, what mass of calcium oxide forms?',
        options: ['6.0 g', '10.0 g', '14.0 g', '40.0 g'],
        correctIndex: 2,
        explanation: 'Total mass of products must equal total mass of reacting elements: 10.0 g + 4.0 g = 14.0 g.',
      },
      {
        id: '1-1-8-q8',
        question: 'Which state symbol correctly represents a solid insoluble precipitate formed inside an aqueous reaction?',
        options: ['(aq)', '(l)', '(s)', '(g)'],
        correctIndex: 2,
        explanation: 'Solid precipitates are denoted by (s), whereas dissolved ions carry (aq).',
      },
    ],
  },
  {
    topicId: '1-1-9',
    readMinutes: 11,
    definitions: [
      {
        term: 'Mole (mol)',
        definition:
          'The SI unit of amount of substance containing exactly the same number of elementary entities (atoms, molecules, or ions) as there are carbon atoms in 12 g of Carbon-12, equal to 6.02 × 10²³ particles (Avogadro’s constant, L).',
      },
      {
        term: 'Molar Mass (M)',
        definition:
          'The mass in grams of one mole of a substance, numerically equal to its Relative Atomic Mass (Ar) or Relative Molecular Mass (Mr) expressed in g mol⁻¹.',
      },
      {
        term: 'Molar Volume of a Gas at STP (Vm)',
        definition:
          'The volume occupied by 1 mole of any ideal gas at Standard Temperature (273 K / 0°C) and Standard Pressure (1 atm / 760 mmHg), equal to 22.4 dm³ (22,400 cm³).',
      },
      {
        term: 'Molarity (Molar Concentration)',
        definition:
          'The number of moles of solute dissolved per 1 dm³ (1,000 cm³) of solution, measured in mol dm⁻³ (M).',
      },
      {
        term: 'Limiting Reactant & Percentage Yield',
        definition:
          'The limiting reactant is the reagent completely consumed first in a reaction, stopping further product formation; Percentage yield = (Actual experimental mass ÷ Theoretical stoichiometric mass) × 100%.',
      },
    ],
    bigIdea:
      'Atoms are far too tiny to weigh individually, so Chemists bundle them into packs of 6.02 × 10²³ called Moles—letting us convert effortlessly between grams on a scale, litres of gas, and moles in a beaker.',
    sections: [
      {
        title: '1. The Four Golden Mole Conversion Formulae',
        paragraphs: [
          'Every stoichiometry problem in WAEC and JAMB unlocks through ONE universal bridge: convert Given → Moles (n) → Balanced Equation Mole Ratio → Target Quantity!',
        ],
        equation:
          'n = mass (g) / M (g mol⁻¹)   |   n = Particles / (6.02 × 10²³)   |   n = Gas Vol at STP (dm³) / 22.4   |   n = C (mol dm⁻³) × V (dm³)',
        table: {
          headers: ['Starting Info', 'To Find Moles (n)', 'To Convert Moles Back'],
          rows: [
            ['Mass in grams (m)', 'n = m ÷ Molar Mass', 'm = n × Molar Mass'],
            ['Number of atoms/molecules (N)', 'n = N ÷ (6.02 × 10²³)', 'N = n × 6.02 × 10²³'],
            ['Gas volume at STP (dm³)', 'n = V ÷ 22.4  (or ÷ 24.0 at RTP 25°C)', 'V = n × 22.4 dm³ (at STP)'],
            ['Solution volume V(cm³) & Conc C', 'n = (C × Vcm³) ÷ 1000', 'C = (n × 1000) ÷ Vcm³'],
          ],
        },
      },
      {
        title: '2. Worked Mass, Gas Volume & Solution Molarity Examples',
        paragraphs: [
          'Walk carefully through these three classic calculation types:',
        ],
        bullets: [
          {
            label: 'Example 1 — Mass to Gas Volume at STP',
            detail: 'What volume of CO₂ at STP forms when 25 g CaCO₃ (M=100) reacts with excess HCl? CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Moles CaCO₃ = 25 ÷ 100 = 0.25 mol. Ratio 1:1 ⇒ 0.25 mol CO₂ ⇒ Volume = 0.25 × 22.4 = 5.6 dm³!',
          },
          {
            label: 'Example 2 — Molarity & Dilution Law (C₁V₁ = C₂V₂)',
            detail: 'Dissolving 4.0 g NaOH (M=40) in 250 cm³ (0.25 dm³): n = 4.0/40 = 0.10 mol ⇒ C = 0.10 ÷ 0.25 = 0.40 mol dm⁻³. To dilute 50 cm³ of 2.0 M HCl down to 0.5 M: C₁V₁ = C₂V₂ ⇒ V₂ = (2.0 × 50) ÷ 0.5 = 200 cm³ total (so add 200 − 50 = 150 cm³ water!).',
          },
          {
            label: 'Example 3 — Mass Concentration Bridge',
            detail: 'Mass conc (g dm⁻³) = Molar concentration (mol dm⁻³) × Molar Mass (g mol⁻¹). For 0.20 mol dm⁻³ Na₂CO₃ (M=106): 0.20 × 106 = 21.2 g dm⁻³.',
          },
        ],
      },
      {
        title: '3. Limiting Reactant, Percentage Yield & Percentage Purity',
        paragraphs: [
          'Whenever amounts of TWO reactants are both given, one normally runs out first (the Limiting Reactant) and stops the reaction!',
        ],
        bullets: [
          {
            label: 'Worked Limiting Reactant Check',
            detail: '6.5 g Zn (0.10 mol) reacts with 0.15 mol HCl: Zn + 2HCl → ZnCl₂ + H₂. 0.10 mol Zn requires 2 × 0.10 = 0.20 mol HCl, but we only have 0.15 mol HCl! Thus HCl is limiting, making only 0.15/2 = 0.075 mol H₂ (0.025 mol Zn stays leftover).',
          },
          {
            label: 'Percentage Yield & Percentage Purity',
            detail: '% Yield = (Actual product obtained ÷ Theoretical max product) × 100%. % Purity = (Pure reacting mass ÷ Impure sample mass) × 100%.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Costly Unit Traps in Mole Questions',
          body: '1) Always convert solution volume from cm³ to dm³ by dividing by 1,000 before using n = C × V!  2) 1 mol of oxygen gas O₂ is 32 g (6.02 × 10²³ molecules), whereas 1 mol of oxygen ATOMS (O) is 16 g!',
        },
      },
    ],
    examTraps: [
      'Divide volume in cm³ by 1,000 to get dm³ (250 cm³ = 0.25 dm³; 22,400 cm³ = 22.4 dm³).',
      'Always determine the LIMITING reactant by dividing moles by equation coefficients before predicting product mass or volume.',
      'Avogadro’s number (6.02 × 10²³) applies to 1 mole of molecules (e.g. CO₂), which actually holds 3 × 6.02 × 10²³ individual atoms!',
    ],
    recap: [
      '1 mole = 6.02 × 10²³ particles = Molar Mass (g) = 22.4 dm³ gas at STP.',
      'Always follow the bridge: Given → Moles → Equation Ratio → Target Answer.',
      'Solution concentration (mol dm⁻³) = moles ÷ volume(dm³); mass conc (g dm⁻³) = Molarity × Molar Mass.',
      'Percentage yield = (Actual yield ÷ Theoretical yield) × 100%.',
    ],
    quiz: [
      {
        id: '1-1-9-q1',
        question: 'How many moles and molecules are present in 11 g of carbon(IV) oxide, CO₂? (C = 12, O = 16; L = 6.02 × 10²³)',
        options: [
          '0.25 mol and 1.505 × 10²³ molecules',
          '0.50 mol and 3.01 × 10²³ molecules',
          '0.25 mol and 6.02 × 10²³ molecules',
          '4.0 mol and 2.41 × 10²⁴ molecules',
        ],
        correctIndex: 0,
        explanation: 'M(CO₂) = 44 g/mol. n = 11 ÷ 44 = 0.25 mol. Molecules = 0.25 × 6.02 × 10²³ = 1.505 × 10²³.',
      },
      {
        id: '1-1-9-q2',
        question: 'What volume of hydrogen gas at STP is evolved when 4.6 g of sodium reacts completely with excess water? (Na = 23, Vm = 22.4 dm³; 2Na + 2H₂O → 2NaOH + H₂)',
        options: ['1.12 dm³', '2.24 dm³', '4.48 dm³', '11.2 dm³'],
        correctIndex: 1,
        explanation: 'Moles Na = 4.6 ÷ 23 = 0.20 mol. Ratio 2Na : 1H₂ ⇒ 0.10 mol H₂ ⇒ 0.10 × 22.4 = 2.24 dm³.',
      },
      {
        id: '1-1-9-q3',
        question: 'What is the molar concentration of a solution containing 5.3 g of anhydrous Na₂CO₃ dissolved in 250 cm³ of solution? (Na = 23, C = 12, O = 16)',
        options: ['0.05 mol dm⁻³', '0.10 mol dm⁻³', '0.20 mol dm⁻³', '0.40 mol dm⁻³'],
        correctIndex: 2,
        explanation: 'M(Na₂CO₃) = 106 g/mol; n = 5.3 ÷ 106 = 0.05 mol; V = 0.25 dm³; C = 0.05 ÷ 0.25 = 0.20 mol dm⁻³.',
      },
      {
        id: '1-1-9-q4',
        question: 'In the reaction  2H₂(g) + O₂(g) → 2H₂O(l), if 4 moles of H₂ are mixed with 1 mole of O₂, which substance is the limiting reactant and how many moles of H₂O form?',
        options: [
          'H₂ is limiting; 4 moles H₂O form',
          'O₂ is limiting; 2 moles H₂O form',
          'H₂ is limiting; 2 moles H₂O form',
          'O₂ is limiting; 4 moles H₂O form',
        ],
        correctIndex: 1,
        explanation: '1 mole O₂ needs only 2 moles H₂ (4 moles H₂ is excess), producing 2 moles of H₂O.',
      },
      {
        id: '1-1-9-q5',
        question: 'If theoretical yield of aspirin in a synthesis is 20.0 g and a student obtains 15.0 g after drying, what is her percentage yield?',
        options: ['50%', '65%', '75%', '80%'],
        correctIndex: 2,
        explanation: '% yield = (15.0 ÷ 20.0) × 100% = 75%.',
      },
      {
        id: '1-1-9-q6',
        question: 'What mass of potassium hydroxide (KOH) is required to prepare 500 cm³ of a 0.50 mol dm⁻³ aqueous solution? (K = 39, O = 16, H = 1)',
        options: ['7.0 g', '14.0 g', '28.0 g', '56.0 g'],
        correctIndex: 1,
        explanation: 'M(KOH) = 56 g/mol; n = 0.50 × 0.50 dm³ = 0.25 mol; mass = 0.25 × 56 = 14.0 g.',
      },
      {
        id: '1-1-9-q7',
        question: 'What mass is occupied by 5.6 dm³ of nitrogen gas (N₂) measured at STP? (N = 14, Vm = 22.4 dm³)',
        options: ['3.5 g', '7.0 g', '14.0 g', '28.0 g'],
        correctIndex: 1,
        explanation: 'n = 5.6 ÷ 22.4 = 0.25 mol N₂; M(N₂) = 28 g/mol; mass = 0.25 × 28 = 7.0 g.',
      },
      {
        id: '1-1-9-q8',
        question: 'How many total individual ATOMS (not molecules) are contained in 1.0 mole of methane gas, CH₄? (L = Avogadro’s constant)',
        options: ['L atoms', '4L atoms', '5L atoms', '16L atoms'],
        correctIndex: 2,
        explanation: 'Each CH₄ molecule contains 1 C + 4 H = 5 atoms, so 1 mole holds 5L total atoms.',
      },
    ],
  },
  {
    topicId: '1-1-10',
    readMinutes: 10,
    diagramId: 'gas-laws-sim',
    definitions: [
      {
        term: 'Boyle’s Law',
        definition:
          'States that the volume of a fixed mass of gas is inversely proportional to its pressure at constant temperature (P₁V₁ = P₂V₂).',
      },
      {
        term: 'Charles’ Law & Absolute Zero',
        definition:
          'States that the volume of a fixed mass of gas is directly proportional to its absolute (Kelvin) temperature at constant pressure (V₁/T₁ = V₂/T₂). Absolute zero (0 K = −273°C) is the theoretical lowest temperature where gas volume extrapolates to zero.',
      },
      {
        term: 'Avogadro’s Law & Gay-Lussac’s Law',
        definition:
          'Avogadro’s Law states that equal volumes of all gases under the same temperature and pressure contain equal numbers of molecules. Gay-Lussac’s Law of Combining Volumes states that gases react in volumes bearing simple whole-number ratios to each other and to gaseous products at constant T and P.',
      },
      {
        term: 'Dalton’s Law of Partial Pressures & Graham’s Law',
        definition:
          'Dalton’s Law states that the total pressure of a non-reacting gas mixture equals the sum of the partial pressures of individual gases (P_total = P₁ + P₂ + ...). Graham’s Law states that gas diffusion rate is inversely proportional to the square root of vapour density or molar mass (R₁/R₂ = √(M₂/M₁)).',
      },
    ],
    bigIdea:
      'Gases are mostly empty space full of bouncing molecules—squeeze the container (higher P) and volume shrinks; heat them in Kelvin (higher T) and pressure or volume jumps proportionally.',
    sections: [
      {
        title: '1. Summary of All Six Gas Laws & Equations',
        paragraphs: [
          'Play with the Pressure and Kelvin sliders in the Combined Gas Simulator above. Notice that EVERY gas law calculation MUST convert Celsius to Kelvin (T = θ°C + 273) first—plugging raw °C ruins Charles’ Law and Ideal Gas calculations!',
        ],
        table: {
          headers: ['Gas Law', 'Mathematical Formula', 'Constant Kept'],
          rows: [
            ['Boyle’s Law', 'P₁V₁ = P₂V₂', 'Mass & Temperature (K)'],
            ['Charles’ Law', 'V₁ / T₁ = V₂ / T₂', 'Mass & Pressure'],
            ['Pressure Law (Amontons)', 'P₁ / T₁ = P₂ / T₂', 'Mass & Volume'],
            ['General / Combined Gas Equation', '(P₁V₁) / T₁ = (P₂V₂) / T₂', 'Fixed mass (n constant)'],
            ['Ideal Gas Equation', 'PV = nRT  (R = 0.082 atm·dm³·mol⁻¹·K⁻¹ or 8.314 J·mol⁻¹·K⁻¹)', 'Universal constant R'],
            ['Graham’s Law of Diffusion', 'R₁ / R₂ = √(M₂ / M₁) = √(d₂ / d₁) = t₂ / t₁', 'Same T & P'],
          ],
        },
        equation: 'T(K) = θ(°C) + 273   |   STP: T = 273 K (0°C), P = 760 mmHg (1 atm)   |   P_dry gas = P_collected − Saturated Vapour Pressure (SVP)',
      },
      {
        title: '2. Worked Gas Law, Gay-Lussac & Graham’s Diffusion Problems',
        paragraphs: [
          'Practise these three signature WAEC & JAMB problem templates:',
        ],
        bullets: [
          {
            label: 'Combined Gas Law (Converting to STP)',
            detail: 'A gas occupies 300 cm³ at 27°C (300 K) and 700 mmHg. At STP (273 K, 760 mmHg): V₂ = (P₁V₁T₂)/(P₂T₁) = (700 × 300 × 273)/(760 × 300) = 251.4 cm³.',
          },
          {
            label: 'Gay-Lussac’s Combining Volumes',
            detail: '50 cm³ CO + 40 cm³ O₂ → 2CO(g) + O₂(g) → 2CO₂(g). Ratio 2:1 means 50 cm³ CO consumes 25 cm³ O₂ forming 50 cm³ CO₂. Residual gases = 50 cm³ CO₂ + (40 − 25) = 15 cm³ leftover O₂ = 65 cm³ total!',
          },
          {
            label: 'Graham’s Law of Diffusion',
            detail: 'Hydrogen (M₁=2) vs Oxygen (M₂=32): R(H₂)/R(O₂) = √(32/2) = √16 = 4× faster! If 100 cm³ H₂ diffuses in 10 s, 100 cm³ O₂ takes 4 × 10 = 40 s.',
          },
        ],
      },
      {
        title: '3. Ideal Gas Kinetic Assumptions & Real Gas Deviations',
        paragraphs: [
          'Why do real gases obey PV = nRT only approximately? Kinetic theory assumes two simplifications that break down when gas molecules get crowded or chilled:',
        ],
        bullets: [
          {
            label: 'Two Ideal Gas Assumptions vs Real Behaviour',
            detail: 'Ideal theory assumes (1) molecule volume is negligible compared to container volume, and (2) zero intermolecular attractions exist between molecules. At HIGH pressure (crowded molecules occupy noticeable space) and LOW temperature (slow molecules feel Van der Waals attractions), real gases deviate strongly—so real gases approach ideal behaviour best at HIGH T and LOW P!',
          },
          {
            label: 'Gas Collected Over Water (Dalton’s Partial Pressure)',
            detail: 'Gas bubbled into an inverted jar over water mixes with water vapour! Always subtract Saturated Vapour Pressure (SVP) from total barometric pressure before computing dry gas moles: P_dry = P_total − SVP(H₂O).',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Collection Over Water & Gay-Lussac Residual Trap',
          body: 'In Gay-Lussac hydrocarbon combustion questions measured at room temperature (25°C), liquid water H₂O(l) condenses to negligible volume (~0 cm³), whereas if measured at >100°C it stays gaseous steam H₂O(g)!',
        },
      },
    ],
    examTraps: [
      'ALWAYS add 273 to Celsius temperature BEFORE applying Charles’ Law, Combined Gas Equation, or Ideal Gas Equation!',
      'At constant T and P, equal volumes of H₂, O₂, CO₂, and CH₄ contain the EXACT same number of molecules (Avogadro’s Law), regardless of molecular mass.',
      'Real gases behave most like ideal gases at HIGH temperature and LOW pressure (when molecular volume and intermolecular forces become negligible).',
    ],
    recap: [
      'Boyle: P₁V₁ = P₂V₂ (hyperbolic curve); Charles: V₁/T₁ = V₂/T₂ (linear through 0 K).',
      'Combined Gas Law: (P₁V₁)/T₁ = (P₂V₂)/T₂; Ideal Gas: PV = nRT.',
      'Avogadro: Equal gas volumes at same T, P hold equal molecule counts; Gay-Lussac: gases react in simple whole-number volume ratios.',
      'Graham’s Law: R₁/R₂ = √(M₂/M₁); lighter gases diffuse faster.',
    ],
    quiz: [
      {
        id: '1-1-10-q1',
        question: 'A gas sample occupies 400 cm³ at 27°C under constant pressure. To what volume will it expand if heated to 327°C?',
        options: ['200 cm³', '600 cm³', '800 cm³', '4,844 cm³'],
        correctIndex: 2,
        explanation: 'Convert to Kelvin: T₁ = 300 K, T₂ = 600 K. By Charles’ Law, V₂ = V₁(T₂/T₁) = 400 × (600/300) = 800 cm³.',
      },
      {
        id: '1-1-10-q2',
        question: 'Under identical conditions of temperature and pressure, compare the number of molecules in 2 dm³ of Hydrogen (H₂) and 2 dm³ of Carbon(IV) oxide (CO₂):',
        options: [
          'CO₂ contains 22 times more molecules',
          'H₂ contains twice as many molecules',
          'Both flasks contain the exact same number of molecules',
          'CO₂ contains zero molecules',
        ],
        correctIndex: 2,
        explanation: 'Avogadro’s Law states equal volumes of all gases at the same T and P contain equal numbers of molecules.',
      },
      {
        id: '1-1-10-q3',
        question: 'How many times faster will Hydrogen gas (H₂, Mr = 2) diffuse through a porous pot than Sulphur(IV) oxide (SO₂, Mr = 64)?',
        options: ['32 times faster', '5.66 times faster', '4 times faster', '8 times faster'],
        correctIndex: 1,
        explanation: 'R(H₂)/R(SO₂) = √(64/2) = √32 = 4√2 ≈ 5.66 times faster.',
      },
      {
        id: '1-1-10-q4',
        question: 'In the reaction  2CO(g) + O₂(g) → 2CO₂(g), 60 cm³ of CO is sparked with 50 cm³ of O₂ at room temperature. What total volume of residual gases remains after cooling?',
        options: ['60 cm³', '80 cm³', '110 cm³', '20 cm³'],
        correctIndex: 1,
        explanation: '60 cm³ CO reacts with 30 cm³ O₂ forming 60 cm³ CO₂, leaving 50 − 30 = 20 cm³ excess O₂. Total residual = 60 + 20 = 80 cm³.',
      },
      {
        id: '1-1-10-q5',
        question: 'A gas collected over water at 25°C exerts a total pressure of 774 mmHg. If the saturated vapour pressure of water at 25°C is 24 mmHg, what is the true partial pressure of the dry gas?',
        options: ['798 mmHg', '750 mmHg', '774 mmHg', '32.25 mmHg'],
        correctIndex: 1,
        explanation: 'By Dalton’s Law of Partial Pressures, P_dry = P_total − SVP = 774 − 24 = 750 mmHg.',
      },
      {
        id: '1-1-10-q6',
        question: 'At constant temperature, a fixed mass of nitrogen occupies 600 cm³ at 1.0 atm. What volume does it occupy when compressed to 3.0 atm?',
        options: ['1,800 cm³', '200 cm³', '300 cm³', '400 cm³'],
        correctIndex: 1,
        explanation: 'By Boyle’s Law, V₂ = P₁V₁ ÷ P₂ = (1.0 × 600) ÷ 3.0 = 200 cm³.',
      },
      {
        id: '1-1-10-q7',
        question: 'Under which two conditions do real gases deviate LEAST from the Ideal Gas equation (PV = nRT)?',
        options: [
          'Very low temperature and very high pressure',
          'High temperature and low pressure',
          'At the freezing point of nitrogen',
          'Inside solid dry ice',
        ],
        correctIndex: 1,
        explanation: 'At high temperature and low pressure, gas molecules are far apart and kinetic energy overcomes weak intermolecular attractions.',
      },
      {
        id: '1-1-10-q8',
        question: 'If 100 cm³ of Methane (CH₄, Mr = 16) takes 20 seconds to effuse through a pinhole, how long will 100 cm³ of Oxygen (O₂, Mr = 32) take under the same conditions?',
        options: ['10.0 s', '20.0 s', '28.3 s', '40.0 s'],
        correctIndex: 2,
        explanation: 't₂/t₁ = √(M₂/M₁) = √(32/16) = √2 ≈ 1.414 ⇒ t₂ = 20 × 1.414 = 28.3 s.',
      },
    ],
  },
  {
    topicId: '1-1-11',
    readMinutes: 9,
    diagramId: 'atom-shells',
    definitions: [
      {
        term: 'Modern Periodic Law',
        definition:
          'States that the physical and chemical properties of the elements are a periodic function of their atomic numbers (number of protons).',
      },
      {
        term: 'Group vs Period',
        definition:
          'A Group is a vertical column of elements having the same number of valence (outermost shell) electrons and similar chemical properties; a Period is a horizontal row of elements having the same number of occupied electron shells.',
      },
      {
        term: 'Transition Metals',
        definition:
          'd-block elements occupying Groups 3 to 12 between the s- and p-blocks, characterised by partially filled d-orbitals in atoms or common ions, variable oxidation states, coloured compounds, catalytic activity, and complex-ion formation.',
      },
      {
        term: 'Metalloids (Semi-Metals)',
        definition:
          'Elements lying along the zig-zag diagonal borderline separating metals and non-metals (such as Boron, Silicon, Germanium, Arsenic), exhibiting intermediate electrical semiconductor properties.',
      },
    ],
    bigIdea:
      'Mendeleev built a chemical map by atomic weight, then Moseley perfected it by Atomic Number. Once you know an element’s electron configuration, you instantly know its Group, Period, block, and chemical personality!',
    sections: [
      {
        title: '1. Architecture of the Periodic Table (s, p, d, f Blocks)',
        paragraphs: [
          'Elements are arranged in 18 vertical Groups (traditionally Roman I–VIII/0) and 7 horizontal Periods in order of increasing Atomic Number (Z). Why does Sodium (Z=11: 2,8,1) behave just like Potassium (Z=19: 2,8,8,1)? Both sit in Group 1 because both have 1 valence electron! Period number equals the number of occupied electron shells (Sodium has 3 shells → Period 3; Potassium has 4 shells → Period 4).',
        ],
        table: {
          headers: ['Chemical Family', 'Group', 'Valence e⁻', 'Key Chemical & Physical Characteristics'],
          rows: [
            ['Alkali Metals', 'Group 1 (IA): Li, Na, K', '1 (ns¹)', 'Soft low-density metals; reactivity INCREASES down group; react vigorously with water → alkaline MOH + H₂↑'],
            ['Alkaline Earth Metals', 'Group 2 (IIA): Be, Mg, Ca', '2 (ns²)', 'Harder than Group 1; form +2 ions (Ca²⁺, Mg²⁺); basic oxides/hydroxides'],
            ['Transition Metals', 'd-block (e.g. Fe, Cu, Mn, Zn)', 'Variable (ns + (n−1)d)', 'Hard dense high-m.p. metals; coloured ions (Cu²⁺ blue, Fe²⁺ green, MnO₄⁻ purple); catalysts (Fe in Haber, V₂O₅ in Contact)'],
            ['Halogens', 'Group 17 (VIIA): F, Cl, Br, I', '7 (ns²np⁵)', 'Diatomic toxic non-metals; gain 1e⁻ (X⁻); reactivity DECREASES down group (Cl₂ displaces Br⁻ and I⁻)'],
            ['Noble Gases', 'Group 18 (0): He, Ne, Ar', '8 (He = 2)', 'Monoatomic, chemically inert gases with completely filled octet/duplet valence shells'],
          ],
        },
      },
      {
        title: '2. Complete First 20 Elements Master Reference (Z = 1 to 20)',
        paragraphs: [
          'Knowing the First 20 Elements in exact atomic-number order lets you deduce Group, Period, Valency, and Bonding on sight without any printed table:',
        ],
        table: {
          headers: ['Z', 'Element (Symbol)', 'Shells', 'Group / Period', 'Typical Ion & Type'],
          rows: [
            ['1–2', 'H (1), He (2)', '1 | 2', 'P1 (He = Group 18/0)', 'H⁺/H⁻ non-metal | He inert'],
            ['3–5', 'Li (3), Be (4), B (5)', '2,1 | 2,2 | 2,3', 'P2 · G1, G2, G13', 'Li⁺, Be²⁺ metals | B metalloid'],
            ['6–10', 'C (6), N (7), O (8), F (9), Ne (10)', '2,4 → 2,8', 'P2 · G14 → G18', 'C covalent; N³⁻, O²⁻, F⁻; Ne inert'],
            ['11–14', 'Na (11), Mg (12), Al (13), Si (14)', '2,8,1 → 2,8,4', 'P3 · G1 → G14', 'Na⁺, Mg²⁺, Al³⁺ metals | Si metalloid'],
            ['15–18', 'P (15), S (16), Cl (17), Ar (18)', '2,8,5 → 2,8,8', 'P3 · G15 → G18', 'P³⁻, S²⁻, Cl⁻ non-metals | Ar inert'],
            ['19–20', 'K (19), Ca (20)', '2,8,8,1 | 2,8,8,2', 'P4 · G1, G2', 'K⁺, Ca²⁺ reactive metals'],
          ],
        },
      },
      {
        title: '3. Finding Group, Period & Block + Transition Metal Exception',
        paragraphs: [
          'Test it on Sulphur (Z = 16): Configuration = 2, 8, 6 (1s² 2s² 2p⁶ 3s² 3p⁴). Three shells occupied → Period 3! Six valence electrons → Group 16 (VIA)! Final electron entered p-orbital → p-block! Non-metal with valency 8 − 6 = 2.',
          'Examine Iron (Z = 26) vs Zinc (Z = 30): Iron forms Fe²⁺ ([Ar]3d⁶) and Fe³⁺ ([Ar]3d⁵) with incomplete 3d subshells (classic transition metal: coloured ions, catalytic). Zinc forms only Zn²⁺ ([Ar]3d¹⁰, completely full 3d subshell) with colourless white salts, so strictly Zinc is a d-block element lacking typical transition-ion traits!',
        ],
        callout: {
          kind: 'example',
          title: 'Helium Trap in Group Numbering',
          body: 'Helium (Z = 2, 1s²) has only TWO valence electrons—just like Group 2 Magnesium—yet Helium sits in Group 18 (0) Noble Gases because its first shell (max capacity = 2) is completely FULL and chemically inert!',
        },
      },
    ],
    examTraps: [
      'The Modern Periodic Law orders elements by ATOMIC NUMBER (protons), NOT atomic mass — solving Mendeleev’s Potassium (39.1)/Argon (39.9) inversion!',
      'Group 1 Alkali metals grow MORE reactive going DOWN the group (outer electron farther from nucleus, lost more easily), whereas Group 17 Halogens grow LESS reactive going DOWN (harder to attract an electron into a distant shell).',
      'Four hallmarks of Transition Metals: variable oxidation states, coloured compounds, catalytic activity, and complex-ion formation.',
    ],
    recap: [
      'Modern Periodic Law: properties repeat periodically with Atomic Number (Z).',
      'Period number = number of occupied electron shells; Main Group valence = outer-shell electrons.',
      'Reactivity rises down Group 1/2 metals, but falls down Group 17 halogens.',
      'Noble gases are stable monoatomic gases due to full outer shells (duplet in He; octet in Ne, Ar).',
    ],
    quiz: [
      {
        id: '1-1-11-q1',
        question: 'The Modern Periodic Law states that the properties of elements are a periodic function of their',
        options: ['relative atomic masses', 'atomic numbers', 'neutron numbers', 'melting points'],
        correctIndex: 1,
        explanation: 'Henry Moseley established that atomic number (nuclear proton count) determines chemical periodicity.',
      },
      {
        id: '1-1-11-q2',
        question: 'An element X has atomic number 15. In which Period, Group (1–18 / I–VIII), and Block of the Periodic Table does X belong?',
        options: [
          'Period 2, Group 15 (VA), s-block',
          'Period 3, Group 15 (VA), p-block',
          'Period 3, Group 13 (IIIA), p-block',
          'Period 4, Group 15 (VA), d-block',
        ],
        correctIndex: 1,
        explanation: 'Z = 15 (Phosphorus) has configuration 2,8,5 (1s² 2s² 2p⁶ 3s² 3p³): 3 shells (Period 3), 5 valence electrons (Group 15/VA), p-block.',
      },
      {
        id: '1-1-11-q3',
        question: 'Which property is NOT typical of transition elements such as Iron, Copper, and Manganese?',
        options: [
          'Formation of coloured ions in aqueous solution',
          'Exhibition of variable oxidation states',
          'Activity as industrial and biological catalysts',
          'Low melting points and softness like sodium metal',
        ],
        correctIndex: 3,
        explanation: 'Transition metals are hard, dense, high-melting metals—not soft low-melting alkali metals.',
      },
      {
        id: '1-1-11-q4',
        question: 'Why does Helium (1s²) sit in Group 18 (Noble Gases) alongside Neon (2,8) instead of Group 2 with Magnesium (2,8,2)?',
        options: [
          'Helium is a liquid at room temperature',
          'Helium’s K-shell is completely filled (duplet), giving it noble-gas chemical inertness',
          'Helium conducts electricity strongly',
          'Magnesium has 8 valence electrons',
        ],
        correctIndex: 1,
        explanation: 'The first shell holds a maximum of 2 electrons, so 1s² represents a stable closed shell.',
      },
      {
        id: '1-1-11-q5',
        question: 'How does chemical reactivity change going DOWN Group 1 (Li → Na → K) and going DOWN Group 17 (F₂ → Cl₂ → Br₂ → I₂)?',
        options: [
          'Increases down both groups',
          'Increases down Group 1, but decreases down Group 17',
          'Decreases down Group 1, but increases down Group 17',
          'Decreases down both groups',
        ],
        correctIndex: 1,
        explanation: 'Larger atomic radius makes losing an electron easier for Group 1 metals, but attracting an incoming electron harder for Group 17 halogens.',
      },
      {
        id: '1-1-11-q6',
        question: 'Which element is a metalloid (semiconductor) situated along the metal/non-metal diagonal boundary?',
        options: ['Potassium', 'Silicon', 'Argon', 'Calcium'],
        correctIndex: 1,
        explanation: 'Silicon (and Boron, Germanium, Arsenic) exhibits electrical conductivity intermediate between metals and non-metals.',
      },
      {
        id: '1-1-11-q7',
        question: 'Which Group contains diatomic elements that form anions with a −1 charge in ionic salts?',
        options: ['Group 1', 'Group 2', 'Group 17 (Halogens)', 'Group 18'],
        correctIndex: 2,
        explanation: 'Halogens (F₂, Cl₂, Br₂, I₂) have 7 valence electrons and gain 1 electron to form X⁻ halide ions.',
      },
      {
        id: '1-1-11-q8',
        question: 'Why are Potassium, Sodium, and Lithium all kept together in the same vertical Group?',
        options: [
          'They have identical atomic masses',
          'They possess the same number of electrons in their outermost shell (1 valence electron)',
          'They have identical numbers of electron shells',
          'All three are gases at room temperature',
        ],
        correctIndex: 1,
        explanation: 'Elements in a main group share the same valence electron count, producing analogous chemical behaviour.',
      },
    ],
  },
  {
    topicId: '1-1-12',
    readMinutes: 10,
    diagramId: 'periodic-trends',
    definitions: [
      {
        term: 'Atomic Radius & Ionic Radius',
        definition:
          'Atomic radius is half the internuclear distance between two identical bonded atoms; cations are always SMALLER than their parent atoms (due to loss of outer shell and stronger pull per electron), while anions are always LARGER (due to added electron-electron repulsion).',
      },
      {
        term: 'Ionisation Energy (First IE)',
        definition:
          'The minimum energy required to remove one mole of electrons from one mole of isolated gaseous atoms in their ground state to form one mole of unipositive gaseous ions: X(g) → X⁺(g) + e⁻.',
      },
      {
        term: 'Electron Affinity',
        definition:
          'The energy change accompanying the addition of one mole of electrons to one mole of isolated gaseous atoms to form uninegative gaseous ions: X(g) + e⁻ → X⁻(g).',
      },
      {
        term: 'Electronegativity',
        definition:
          'A dimensionless measure of the relative power of a covalently bonded atom to attract the shared bonding pair of electrons toward itself (highest in Fluorine, 4.0 on the Pauling scale).',
      },
    ],
    bigIdea:
      'Every periodic trend boils down to a tug-of-war between two forces: Nuclear Charge (+ protons pulling electrons inward) vs Atomic Distance & Electron Shielding (inner shells pushing outer electrons outward).',
    sections: [
      {
        title: '1. Trends Across Period 3 (Na → Ar) vs Down a Group',
        paragraphs: [
          'Tap across Na → Ar in the Period 3 Trends Explorer above! Across any Period (left → right), protons are added to the nucleus while electrons enter the SAME outer shell—so shielding barely changes while Effective Nuclear Charge climbs sharply, pulling the outer shell tighter inward. Down any Group, adding an entire new shell increases distance and shielding, outweighing extra protons.',
        ],
        table: {
          headers: ['Periodic Property', 'Across a Period (Left → Right)', 'Down a Group (Top → Bottom)'],
          rows: [
            ['Atomic Radius', 'DECREASES (stronger nuclear pull on same shell)', 'INCREASES (extra electron shells + more shielding)'],
            ['Ionisation Energy', 'INCREASES overall (harder to pull tighter outer e⁻)', 'DECREASES (outer e⁻ farther away & well shielded)'],
            ['Electronegativity', 'INCREASES (peaking at Group 17 Halogens; F max = 4.0)', 'DECREASES (larger radius weakens attraction for shared e⁻)'],
            ['Electron Affinity', 'Becomes MORE EXOTHERMIC toward Halogens (Cl highest)', 'Generally becomes LESS negative down Group 17'],
            ['Metallic Character', 'DECREASES (Metals Na, Mg, Al → Metalloid Si → Non-metals P, S, Cl)', 'INCREASES down Groups 13–16 (e.g. C non-metal → Pb metal)'],
          ],
        },
      },
      {
        title: '2. Isoelectronic Ions, Shielding Effect & Diagonal Similarity',
        paragraphs: [
          'Examine how three subtle periodic effects answer top JAMB questions:',
        ],
        bullets: [
          {
            label: 'Isoelectronic Radius Order (O²⁻ > F⁻ > Na⁺ > Mg²⁺)',
            detail: 'All four ions hold 10 electrons (2,8), yet Mg²⁺ packs 12 protons pulling those 10 electrons tightest (smallest radius) while O²⁻ has only 8 protons (largest radius)!',
          },
          {
            label: 'Subtle IE₁ Dips Across Period 3 (Mg → Al & P → S)',
            detail: 'Al (3p¹) dips slightly below Mg (3s²) because the 3p electron sits higher and is shielded by 3s²; S (3p⁴) dips slightly below half-filled P (3p³) due to spin-pairing repulsion!',
          },
          {
            label: 'Diagonal Relationship (Li ↔ Mg and Be ↔ Al)',
            detail: 'Moving right increases electronegativity while moving down decreases it, so diagonal neighbours share remarkably similar charge/radius ratios—e.g. both Li₂CO₃ and MgCO₃ decompose on heating unlike Na₂CO₃!',
          },
        ],
      },
      {
        title: '3. Period 3 Oxide Character & Successive Ionisation Jumps',
        paragraphs: [
          'Across Period 3, oxide acid-base nature shifts cleanly from Basic ionic metal oxides (Na₂O, MgO) → Amphoteric oxide (Al₂O₃ — reacts with BOTH acids AND alkalis!) → Acidic covalent non-metal oxides (SiO₂, P₄O₁₀, SO₂/SO₃, Cl₂O₇).',
          'Watch for the classic WAEC Ionisation Energy Jump puzzle: if Element X has successive IEs of 738, 1450, 7730, 10540 kJ/mol, notice the HUGE 5× jump between the 2nd and 3rd IE! Breaking into a filled inner core shell proves X has 2 valence electrons (Group 2)!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Famous Periodic Trend Exceptions',
          body: '1) Cations vs Anions: Na⁺ is MUCH smaller than Na atom, while Cl⁻ is MUCH larger than Cl atom!  2) Noble gases (He, Ne, Ar) have the HIGHEST First Ionisation Energies in their periods, yet are excluded from standard Electronegativity scales because they rarely form covalent bonds (Fluorine is the most electronegative element!).',
        },
      },
    ],
    examTraps: [
      'A HUGE jump between the nth and (n+1)th successive ionisation energy indicates the atom has exactly n valence electrons (Group n).',
      'Across Period 3, Al₂O₃ is AMPHOTERIC (reacts with both HCl and NaOH), sitting right between basic Na₂O/MgO and acidic P₄O₁₀/SO₃.',
      'Chlorine actually has slightly higher numerical electron affinity than Fluorine (because tiny crowded F repels incoming e⁻), yet Fluorine is the MOST ELECTRONEGATIVE element of all!',
    ],
    recap: [
      'Across a Period (L → R): Effective nuclear charge rises → Atomic radius ↓, Ionisation Energy ↑, Electronegativity ↑, Metallic character ↓.',
      'Down a Group (Top → Bottom): Extra shells & shielding → Atomic radius ↑, Ionisation Energy ↓, Electronegativity ↓.',
      'Cations < parent atom in radius; Anions > parent atom in radius.',
      'Period 3 oxides change Basic (Na₂O, MgO) → Amphoteric (Al₂O₃) → Acidic (SiO₂, P₄O₁₀, SO₃).',
    ],
    quiz: [
      {
        id: '1-1-12-q1',
        question: 'Moving from left to right across Period 3 (Na to Cl), how do atomic radius and first ionisation energy change overall?',
        options: [
          'Atomic radius increases and ionisation energy decreases',
          'Atomic radius decreases and ionisation energy increases',
          'Both atomic radius and ionisation energy decrease',
          'Both remain completely constant',
        ],
        correctIndex: 1,
        explanation: 'Increasing nuclear charge pulls the same shell closer (smaller radius) and binds valence electrons more tightly (higher IE).',
      },
      {
        id: '1-1-12-q2',
        question: 'Which element in the entire Periodic Table has the highest electronegativity value?',
        options: ['Oxygen', 'Chlorine', 'Fluorine', 'Sodium'],
        correctIndex: 2,
        explanation: 'Fluorine has a small atomic radius, low shielding, and high nuclear pull for bonding electrons (4.0 Pauling).',
      },
      {
        id: '1-1-12-q3',
        question: 'Which Period 3 oxide is amphoteric—reacting chemically with both strong acids and strong alkalis?',
        options: ['Na₂O', 'MgO', 'Al₂O₃', 'SO₃'],
        correctIndex: 2,
        explanation: 'Aluminium oxide (Al₂O₃) sits at the metal/non-metal transition and shows amphoteric behaviour.',
      },
      {
        id: '1-1-12-q4',
        question: 'Why is the radius of a Chloride ion (Cl⁻) noticeably larger than that of a neutral Chlorine atom (Cl)?',
        options: [
          'Cl⁻ gains an extra proton',
          'Gaining an extra electron increases electron-electron repulsion within the valence shell',
          'Cl⁻ loses an electron shell',
          'Cl⁻ has fewer neutrons',
        ],
        correctIndex: 1,
        explanation: '17 protons must attract 18 electrons, and heightened inter-electronic repulsion expands the outer electron cloud.',
      },
      {
        id: '1-1-12-q5',
        question: 'The first four ionisation energies (in kJ/mol) of element M are: IE₁ = 578, IE₂ = 1817, IE₃ = 2745, IE₄ = 11577. How many valence electrons does M possess?',
        options: ['1', '2', '3', '4'],
        correctIndex: 2,
        explanation: 'The massive jump occurs between IE₃ and IE₄, meaning the 4th electron comes from a stable inner core shell; hence M has 3 valence electrons (Group 13).',
      },
      {
        id: '1-1-12-q6',
        question: 'Why does first ionisation energy decrease steadily going down Group 1 from Lithium to Caesium?',
        options: [
          'Nuclear charge becomes negative',
          'Valence electrons occupy shells farther from the nucleus and experience stronger inner-shell shielding',
          'Cs has fewer protons than Li',
          'Outer shells shrink downward',
        ],
        correctIndex: 1,
        explanation: 'Greater atomic radius and electron shielding reduce nuclear attraction on the outermost electron.',
      },
      {
        id: '1-1-12-q7',
        question: 'Arrange the isoelectronic species O²⁻, F⁻, Na⁺, and Mg²⁺ in order of DECREASING ionic radius (largest first):',
        options: [
          'Mg²⁺ > Na⁺ > F⁻ > O²⁻',
          'O²⁻ > F⁻ > Na⁺ > Mg²⁺',
          'F⁻ > O²⁻ > Mg²⁺ > Na⁺',
          'All four have identical size',
        ],
        correctIndex: 1,
        explanation: 'All four have 10 electrons; Mg²⁺ has 12 protons pulling them tightest (smallest), whereas O²⁻ has only 8 protons (largest).',
      },
      {
        id: '1-1-12-q8',
        question: 'Which statement formally defines First Ionisation Energy?',
        options: [
          'Energy released when solid metal melts',
          'Minimum energy needed to remove 1 mole of electrons from 1 mole of gaseous atoms to form X⁺(g)',
          'Energy needed to add an electron to a neutral atom',
          'Heat absorbed when water boils at 100°C',
        ],
        correctIndex: 1,
        explanation: 'Ionisation energy is always defined strictly for isolated gaseous atoms losing one mole of electrons.',
      },
    ],
  },
];
