import { TopicLesson } from './types';

export const MATH_SS3_PART_1: TopicLesson[] = [
  {
    topicId: '3-3-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Measures of Central Tendency',
        definition:
          'Single summary values representing the centre of a distribution: Arithmetic Mean (x̄ = Σfx / Σf), Median (middle ordered value, or estimated from a cumulative frequency ogive at N/2), and Mode (most frequent value / modal class).',
      },
      {
        term: 'Measures of Dispersion',
        definition:
          'Values measuring spread around the centre: Range (max − min), Interquartile Range (Q₃ − Q₁), Mean Deviation (Σf|x − x̄| / Σf), Variance (σ²), and Standard Deviation (σ = √Variance).',
      },
      {
        term: 'Histogram & Ogive',
        definition:
          'A histogram plots frequency density (= frequency ÷ class width) against true class boundaries with NO gaps; an ogive plots cumulative frequency against upper class boundaries.',
      },
    ],
    bigIdea:
      'Think of Mean as the "balance point" and Standard Deviation as "how scattered the crowd is." Never confuse class LIMITS (e.g. 10–19) with true class BOUNDARIES (9.5–19.5) when computing Median or Mode for grouped data!',
    sections: [
      {
        title: '1. Ungrouped & Grouped Formulas (WAEC Essentials)',
        paragraphs: [
          'Keep every grouped-data boundary and dispersion formula at your fingertips:',
        ],
        table: {
          headers: ['Statistic', 'Formula', 'Critical Detail'],
          rows: [
            ['Mean (grouped)', 'x̄ = Σfx / Σf  (or A + Σfd/Σf)', 'x is the class midpoint = (lower + upper)/2'],
            ['Median (grouped)', 'L + [(N/2 − cf_b) / f_m] × c', 'L = lower class boundary of median class; c = class width'],
            ['Mode (grouped)', 'L + [Δ₁ / (Δ₁ + Δ₂)] × c', 'Δ₁ = f_m − f_prev, Δ₂ = f_m − f_next'],
            ['Variance (σ²)', 'Σf(x − x̄)² / Σf  =  (Σfx² / Σf) − x̄²', 'Standard Deviation σ = √σ² (same units as data)'],
            ['Pie Chart Angle', '(Part / Total) × 360°', 'Total of all sectors MUST equal 360°'],
          ],
        },
      },
      {
        title: '2. Worked Standard Deviation Example',
        paragraphs: [
          'Find the mean and standard deviation of the dataset: 2, 4, 4, 6, 9.',
        ],
        bullets: [
          {
            label: 'Step 1 — Mean (x̄)',
            detail: 'x̄ = (2 + 4 + 4 + 6 + 9) / 5 = 25 / 5 = 5.',
          },
          {
            label: 'Step 2 — Squared Deviations (x − x̄)²',
            detail: '(2−5)²=9, (4−5)²=1, (4−5)²=1, (6−5)²=1, (9−5)²=16 → Sum = 9+1+1+1+16 = 28.',
          },
          {
            label: 'Step 3 — Variance & SD',
            detail: 'Variance σ² = 28 / 5 = 5.6. Standard Deviation σ = √5.6 ≈ 2.37.',
          },
        ],
      },
      {
        title: '3. Effect of Adding or Multiplying Every Observation',
        paragraphs: [
          'Exam boards love testing data transformations without recalculating everything:',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'Constant Shift vs Scaling Rule',
          body: 'Adding a constant k to every score shifts Mean and Median by +k, while Standard Deviation, Variance, and Range DO NOT CHANGE (spread stays identical!). Multiplying every score by c multiplies Mean, Median, Range, and SD by |c|, and multiplies Variance by c².',
        },
      },
    ],
    examTraps: [
      'True class width of 10–19 is 19.5 − 9.5 = 10, NOT 19 − 10 = 9!',
      'Adding +5 marks to every student changes the Mean by +5, but leaves Standard Deviation completely unchanged.',
      'Histogram bars MUST touch at class boundaries; Bar charts have equal gaps between bars.',
    ],
    recap: [
      'Grouped Mean uses class midpoints x; Median and Mode use lower class BOUNDARIES L and class width c.',
      'Variance σ² = (Σfx²/Σf) − x̄², and Standard Deviation σ = √σ².',
      'Quartiles Q₁, Q₂ (median), Q₃ correspond to 25%, 50%, 75% of cumulative frequency N on an ogive.',
      'Adding a constant shifts central tendency by +k and leaves dispersion unchanged; scaling by c scales SD by |c|.',
    ],
    quiz: [
      {
        id: '3-3-0-q1',
        question: 'Find the mean of the numbers 4, 7, 9, 10, 10, 14.',
        options: ['8', '9', '9.5', '10'],
        correctIndex: 1,
        explanation: 'Sum = 4 + 7 + 9 + 10 + 10 + 14 = 54. Mean = 54 / 6 = 9.',
      },
      {
        id: '3-3-0-q2',
        question: 'What is the median of the dataset 12, 5, 8, 19, 7, 15?',
        options: ['8', '10', '11.5', '12'],
        correctIndex: 1,
        explanation: 'Arrange in order: 5, 7, 8, 12, 15, 19. Average of two middle numbers (8 + 12)/2 = 10.',
      },
      {
        id: '3-3-0-q3',
        question: 'For a grouped class interval labelled 20–29, what are its true class boundaries and class width?',
        options: ['20 to 29, width 9', '19.5 to 29.5, width 10', '19.5 to 29.5, width 9', '19 to 30, width 11'],
        correctIndex: 1,
        explanation: 'Class boundaries extend by 0.5 on each end: 19.5 to 29.5, giving class width 29.5 − 19.5 = 10.',
      },
      {
        id: '3-3-0-q4',
        question: 'If the standard deviation of a dataset is 4, and 10 is added to every observation in the dataset, what is the new standard deviation?',
        options: ['4', '6', '14', '40'],
        correctIndex: 0,
        explanation: 'Adding a constant shifts all values equally without changing spread, so standard deviation remains 4.',
      },
      {
        id: '3-3-0-q5',
        question: 'Calculate the variance of the four numbers 3, 5, 7, 9.',
        options: ['2.24', '5', '6', '20'],
        correctIndex: 1,
        explanation: 'Mean = 24/4 = 6. Squared deviations = (−3)²+(−1)²+1²+3² = 9+1+1+9 = 20. Variance = 20/4 = 5.',
      },
      {
        id: '3-3-0-q6',
        question: 'On a pie chart representing 120 students, what sector angle represents 30 students who prefer Physics?',
        options: ['30°', '60°', '90°', '120°'],
        correctIndex: 2,
        explanation: 'Angle = (30 / 120) × 360° = (1/4) × 360° = 90°.',
      },
      {
        id: '3-3-0-q7',
        question: 'Which diagram uses cumulative frequencies plotted against upper class boundaries to estimate median and quartiles?',
        options: ['Bar chart', 'Histogram', 'Ogive (Cumulative frequency curve)', 'Frequency polygon'],
        correctIndex: 2,
        explanation: 'An ogive plots cumulative frequency against upper class boundaries so N/4, N/2, and 3N/4 yield Q₁, Q₂, Q₃.',
      },
      {
        id: '3-3-0-q8',
        question: 'If every score in a distribution having variance 9 is multiplied by 2, what is the new variance?',
        options: ['9', '18', '27', '36'],
        correctIndex: 3,
        explanation: 'Multiplying data by c multiplies variance by c². Here 9 × 2² = 9 × 4 = 36.',
      },
    ],
  },
  {
    topicId: '3-3-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Probability of an Event P(E)',
        definition:
          'P(E) = n(E) / n(S), where n(E) is the number of favourable outcomes and n(S) is the total number of equally likely outcomes in the sample space. Always 0 ≤ P(E) ≤ 1.',
      },
      {
        term: 'Mutually Exclusive vs Independent Events',
        definition:
          'Mutually exclusive events cannot happen together (P(A ∩ B) = 0), so P(A or B) = P(A) + P(B). Independent events do not affect each other’s chances, so P(A and B) = P(A) × P(B).',
      },
      {
        term: 'Conditional Probability & With/Without Replacement',
        definition:
          'With replacement keeps total items N unchanged for the second draw; without replacement reduces BOTH the remaining total (N − 1) AND the drawn colour count by 1.',
      },
    ],
    bigIdea:
      'Translate English words directly into operators: "OR" almost always means ADD (subtracting overlap if not mutually exclusive), "AND" means MULTIPLY, and "AT LEAST ONE" is fastest solved by 1 − P(NONE)!',
    sections: [
      {
        title: '1. Core Probability Laws',
        paragraphs: [
          'Use these five laws to translate any probability problem into clean arithmetic:',
        ],
        table: {
          headers: ['Rule', 'Formula', 'When to Apply'],
          rows: [
            ['Complement', 'P(E′) = 1 − P(E)', '"Not E", or "At least one" = 1 − P(none)'],
            ['Addition Law (General)', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'When A and B CAN occur together'],
            ['Mutually Exclusive', 'P(A ∪ B) = P(A) + P(B)', 'When A and B CANNOT overlap'],
            ['Independent Events', 'P(A ∩ B) = P(A) × P(B)', 'Coin + die, or draws WITH replacement'],
            ['Conditional Probability', 'P(B | A) = P(A ∩ B) / P(A)', 'Draws WITHOUT replacement'],
          ],
        },
      },
      {
        title: '2. Worked "Without Replacement" Bag Problem',
        paragraphs: [
          'A bag contains 4 red and 6 blue balls (10 total). Two balls are picked one after another WITHOUT replacement. Find the probability that:',
        ],
        bullets: [
          {
            label: '(a) Both are red',
            detail: 'P(R₁ and R₂) = (4/10) × (3/9) = 12/90 = 2/15.',
          },
          {
            label: '(b) One is red and one is blue (in any order)',
            detail: 'Either (R then B) OR (B then R): (4/10 × 6/9) + (6/10 × 4/9) = 24/90 + 24/90 = 48/90 = 8/15.',
          },
          {
            label: '(c) At least one is red',
            detail: '1 − P(both blue) = 1 − (6/10 × 5/9) = 1 − 30/90 = 1 − 1/3 = 2/3.',
          },
        ],
      },
      {
        title: '3. Two Dice & Sample Space Grids',
        paragraphs: [
          'Two fair six-sided dice always generate 6 × 6 = 36 equally likely pairs (1,1) to (6,6).',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Do NOT Forget Order in "Different Colours"!',
          body: 'When picking two balls of DIFFERENT colours without specifying order ("one red, one blue"), there are TWO valid branches: RB AND BR! Forgetting the second branch halves your answer.',
        },
      },
    ],
    examTraps: [
      'A probability answer can NEVER be negative or greater than 1 (e.g. 5/4 is instantly impossible).',
      '"Without replacement" reduces the denominator from n to n − 1 on the second draw.',
      '"Independent" does NOT mean "mutually exclusive"—in fact, two events with P > 0 that are mutually exclusive CANNOT be independent!',
    ],
    recap: [
      'P(E) = n(E)/n(S), with 0 ≤ P(E) ≤ 1 and P(not E) = 1 − P(E).',
      'P(A ∪ B) = P(A) + P(B) − P(A ∩ B); for mutually exclusive events P(A ∩ B) = 0.',
      'For independent events or draws with replacement, P(A and B) = P(A) × P(B).',
      'P(at least one) = 1 − P(none).',
    ],
    quiz: [
      {
        id: '3-3-1-q1',
        question: 'A fair six-sided die is rolled once. What is the probability of obtaining a prime number?',
        options: ['1/6', '1/3', '1/2', '2/3'],
        correctIndex: 2,
        explanation: 'Prime faces on a die are {2, 3, 5} (1 is NOT prime!). So P = 3/6 = 1/2.',
      },
      {
        id: '3-3-1-q2',
        question: 'Two fair dice are thrown together. What is the probability that the sum of the scores is 9?',
        options: ['1/12', '1/9', '5/36', '1/6'],
        correctIndex: 1,
        explanation: 'Pairs summing to 9: (3,6), (4,5), (5,4), (6,3) → 4 outcomes out of 36 = 4/36 = 1/9.',
      },
      {
        id: '3-3-1-q3',
        question: 'A bag holds 5 green and 3 yellow balls. Two balls are picked one after another WITHOUT replacement. Find the probability both are green.',
        options: ['25/64', '5/14', '5/16', '3/28'],
        correctIndex: 1,
        explanation: 'P(G₁ and G₂) = (5/8) × (4/7) = 20/56 = 5/14.',
      },
      {
        id: '3-3-1-q4',
        question: 'If P(A) = 0.5, P(B) = 0.4, and P(A ∩ B) = 0.15, find P(A ∪ B).',
        options: ['0.75', '0.90', '1.05', '0.20'],
        correctIndex: 0,
        explanation: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0.5 + 0.4 − 0.15 = 0.75.',
      },
      {
        id: '3-3-1-q5',
        question: 'The probability that Musa hits a target is 2/3 and that Obi hits it is 3/4. Assuming independence, find the probability that NEITHER hits the target.',
        options: ['1/12', '1/6', '1/2', '11/12'],
        correctIndex: 0,
        explanation: 'P(Musa misses) = 1/3; P(Obi misses) = 1/4. Neither hits: (1/3) × (1/4) = 1/12.',
      },
      {
        id: '3-3-1-q6',
        question: 'Using the same probabilities (Musa = 2/3, Obi = 3/4), what is the probability that AT LEAST ONE of them hits the target?',
        options: ['1/2', '7/12', '11/12', '1/12'],
        correctIndex: 2,
        explanation: 'P(at least one) = 1 − P(neither hits) = 1 − 1/12 = 11/12.',
      },
      {
        id: '3-3-1-q7',
        question: 'A card is drawn at random from a standard deck of 52 cards. What is the probability it is a King OR a Heart?',
        options: ['17/52', '4/13', '1/52', '16/52'],
        correctIndex: 1,
        explanation: '4 Kings + 13 Hearts − 1 King of Hearts = 16 cards. P = 16/52 = 4/13.',
      },
      {
        id: '3-3-1-q8',
        question: 'A box contains 3 red and 7 black pens. Two pens are drawn WITHOUT replacement. Find the probability that they are of different colours.',
        options: ['21/100', '7/30', '7/15', '21/50'],
        correctIndex: 2,
        explanation: 'P(RB or BR) = (3/10 × 7/9) + (7/10 × 3/9) = 21/90 + 21/90 = 42/90 = 7/15.',
      },
    ],
  },
  {
    topicId: '3-3-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Permutation (ⁿPᵣ)',
        definition:
          'An ordered arrangement of r objects chosen from n distinct objects: ⁿPᵣ = n! / (n − r)!. Order MATTERS (AB ≠ BA).',
      },
      {
        term: 'Combination (ⁿCᵣ)',
        definition:
          'An unordered selection of r objects chosen from n distinct objects: ⁿCᵣ = n! / [r!(n − r)!]. Order does NOT matter (committee {A,B} = {B,A}).',
      },
      {
        term: 'Circular & Repeated-Item Permutations',
        definition:
          'n distinct items around a circular table have (n − 1)! arrangements. n items with p, q identical repeats have n! / (p! q!) distinct linear arrangements.',
      },
    ],
    bigIdea:
      'Ask one simple test question: "If I swap two selected items, does it create a new outcome?" If YES (PIN code, race podium 1st/2nd/3rd, word anagram), use PERMUTATION (ⁿPᵣ). If NO (committee, football squad, handshake), use COMBINATION (ⁿCᵣ)!',
    sections: [
      {
        title: '1. Counting Formulas at a Glance',
        paragraphs: [
          'Choose between ordered arrangements, unordered selections, repeated letters, and circular tables:',
        ],
        table: {
          headers: ['Situation', 'Formula', 'Quick Example'],
          rows: [
            ['Factorial definition', 'n! = n(n−1)…1, and 0! = 1', '5! = 120'],
            ['Ordered line of r from n', 'ⁿPᵣ = n! / (n − r)!', '⁵P₂ = 5 × 4 = 20'],
            ['Unordered group of r from n', 'ⁿCᵣ = n! / [r!(n − r)!]', '⁵C₂ = (5 × 4)/2 = 10'],
            ['Word with repeated letters', 'n! / (p! q! …)', 'SUCCESS (7 letters, 3 S, 2 C) = 7!/(3!2!) = 420'],
            ['Circular table (fixed orientation)', '(n − 1)!', '6 people at round table = 5! = 120'],
          ],
        },
      },
      {
        title: '2. Classic Exam Constraints ("Together", "Never Together", Committees)',
        paragraphs: [
          'Exam boards regularly impose pairing or minimum-count conditions on arrangements and committees:',
        ],
        bullets: [
          {
            label: 'Items Must Stay Together ("Block Method")',
            detail: 'Arrange 5 boys and 3 girls if the 3 girls MUST sit together: tie the 3 girls into 1 super-block → 5 boys + 1 block = 6 units in 6! ways, then multiply by 3! internal girl arrangements = 6! × 3! = 4320.',
          },
          {
            label: 'Committee With Conditions',
            detail: 'Choose 3 men from 5 and 2 women from 4: ⁵C₃ × ⁴C₂ = 10 × 6 = 60 committees.',
          },
          {
            label: 'Symmetry Shortcut',
            detail: 'ⁿCᵣ = ⁿCₙ₋ᵣ! For example, ¹⁰C₈ = ¹⁰C₂ = (10 × 9)/2 = 45.',
          },
        ],
      },
      {
        title: '3. Watch Out for 0! and "At Least" Committees',
        paragraphs: [
          'Remember 0! is defined as 1 (never 0!), so ⁿC₀ = 1 and ⁿCₙ = 1.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Multiply "AND" vs Add "OR" Cases!',
          body: 'When forming a committee of 4 with "AT LEAST 2 women" from 4 women and 3 men, split into mutually exclusive cases and ADD them: (2W & 2M) + (3W & 1M) + (4W & 0M) = (⁴C₂×³C₂) + (⁴C₃×³C₁) + (⁴C₄×³C₀) = 18 + 12 + 1 = 31.',
        },
      },
    ],
    examTraps: [
      '0! = 1, NOT 0!',
      'Using ⁿPᵣ for committees or handshakes overcounts by r! times—committees have no order, so use ⁿCᵣ.',
      'In repeated-letter word arrangements like BANANA (6 letters: 3 A’s, 2 N’s), never forget to divide by 3!2! = 12 → 720/12 = 60.',
    ],
    recap: [
      'Permutations (ⁿPᵣ) count ordered arrangements; Combinations (ⁿCᵣ) count unordered selections.',
      'ⁿCᵣ = ⁿCₙ₋ᵣ and ⁿPᵣ = r! × ⁿCᵣ.',
      'Repeated objects: n!/(p!q!); Circular arrangements: (n−1)! (or (n−1)!/2 for flipped necklaces).',
      'Group items forced together as 1 unit first, then multiply by internal permutations.',
    ],
    quiz: [
      {
        id: '3-3-2-q1',
        question: 'Evaluate ⁶P₃.',
        options: ['20', '60', '120', '720'],
        correctIndex: 2,
        explanation: '⁶P₃ = 6! / (6−3)! = 6 × 5 × 4 = 120.',
      },
      {
        id: '3-3-2-q2',
        question: 'A committee of 3 students is to be chosen from 7 students. How many different committees are possible?',
        options: ['21', '35', '210', '343'],
        correctIndex: 1,
        explanation: 'Order does not matter, so ⁷C₃ = (7 × 6 × 5) / (3 × 2 × 1) = 35.',
      },
      {
        id: '3-3-2-q3',
        question: 'In how many distinct ways can the letters of the word COMMITTEE be arranged?',
        options: ['9! / (2!2!2!)', '9! / 6!', '9!', '9! / (3!2!)'],
        correctIndex: 0,
        explanation: 'COMMITTEE has 9 letters with 2 M’s, 2 T’s, and 2 E’s, giving 9! / (2!2!2!).',
      },
      {
        id: '3-3-2-q4',
        question: 'In how many ways can 6 people be seated around a circular dining table?',
        options: ['720', '120', '60', '36'],
        correctIndex: 1,
        explanation: 'Circular arrangements of n distinct people = (n − 1)! = 5! = 120.',
      },
      {
        id: '3-3-2-q5',
        question: 'How many 3-digit odd numbers can be formed using the digits {1, 2, 3, 4, 5} if repetition of digits is NOT allowed?',
        options: ['24', '36', '60', '75'],
        correctIndex: 1,
        explanation: 'Fix the last digit first (must be odd: 1, 3, or 5 → 3 choices). Remaining 4 digits fill first two places in 4 × 3 ways: 3 × 4 × 3 = 36.',
      },
      {
        id: '3-3-2-q6',
        question: 'How many ways can 4 Mathematics books and 2 Physics books be arranged on a shelf if the 2 Physics books MUST stay next to each other?',
        options: ['48', '120', '240', '720'],
        correctIndex: 2,
        explanation: 'Treat the 2 Physics books as 1 block: 5 units arrange in 5! = 120 ways, and the 2 Physics books swap in 2! = 2 ways: 120 × 2 = 240.',
      },
      {
        id: '3-3-2-q7',
        question: 'A team of 2 boys and 2 girls is chosen from 5 boys and 4 girls. In how many ways can this team be formed?',
        options: ['16', '30', '60', '120'],
        correctIndex: 2,
        explanation: '⁵C₂ × ⁴C₂ = 10 × 6 = 60.',
      },
      {
        id: '3-3-2-q8',
        question: 'If ⁿC₂ = 28, find the positive integer n.',
        options: ['7', '8', '9', '14'],
        correctIndex: 1,
        explanation: 'n(n − 1)/2 = 28 ⇒ n(n − 1) = 56 = 8 × 7, so n = 8.',
      },
    ],
  },
  {
    topicId: '3-3-3',
    readMinutes: 11,
    diagramId: 'calculus-tangent',
    definitions: [
      {
        term: 'Derivative (dy/dx)',
        definition:
          'The instantaneous rate of change of y with respect to x, equal to the gradient of the tangent to the curve y = f(x) at point x: dy/dx = lim(h→0) [f(x + h) − f(x)] / h.',
      },
      {
        term: 'Stationary (Turning) Point',
        definition:
          'Any point on a curve where dy/dx = 0. Classified by the second derivative d²y/dx²: Minimum if d²y/dx² > 0, Maximum if d²y/dx² < 0, Point of Inflection if sign of dy/dx does not change.',
      },
      {
        term: 'Normal & Tangent Equations',
        definition:
          'At (x₁, y₁), tangent gradient is m_t = dy/dx; normal gradient is m_n = −1 / m_t (perpendicular!).',
      },
    ],
    bigIdea:
      'Differentiation is simply "instantaneous slope." Drop the power in front and subtract 1 from the exponent—and remember at the very top of a hill or bottom of a valley, the ground is momentarily flat (dy/dx = 0)!',
    sections: [
      {
        title: '1. Standard Differentiation Rules',
        paragraphs: [
          'Master power, trigonometric, chain, product, and quotient derivatives side by side:',
        ],
        table: {
          headers: ['Function y', 'Derivative dy/dx', 'Example'],
          rows: [
            ['Constant c', '0', 'd/dx(7) = 0'],
            ['Power axⁿ', 'a·n·xⁿ⁻¹', 'd/dx(5x³) = 15x²'],
            ['sin(ax)', 'a cos(ax)', 'd/dx(sin 3x) = 3 cos 3x'],
            ['cos(ax)', '−a sin(ax)', 'd/dx(cos 2x) = −2 sin 2x'],
            ['Chain Rule: [u(x)]ⁿ', 'n[u(x)]ⁿ⁻¹ · u′(x)', 'd/dx(2x + 1)⁴ = 4(2x+1)³·2 = 8(2x+1)³'],
            ['Product Rule: u·v', 'u(dv/dx) + v(du/dx)', 'Use when two x-factors multiply'],
            ['Quotient Rule: u/v', '[v(du/dx) − u(dv/dx)] / v²', 'Always put denominator squared v² below!'],
          ],
        },
      },
      {
        title: '2. Turning Points & Optimisation Workflow',
        paragraphs: [
          'Locate stationary points by setting the first derivative to zero, then classify maxima and minima:',
        ],
        bullets: [
          {
            label: 'Example: Find & classify turning points of y = x³ − 3x² − 9x + 5',
            detail: 'dy/dx = 3x² − 6x − 9 = 0 ⇒ x² − 2x − 3 = 0 ⇒ (x − 3)(x + 1) = 0, so x = 3 or x = −1.',
          },
          {
            label: 'Classify with Second Derivative d²y/dx² = 6x − 6',
            detail: 'At x = −1: 6(−1) − 6 = −12 < 0 ⇒ MAXIMUM point (−1, 10). At x = 3: 6(3) − 6 = +12 > 0 ⇒ MINIMUM point (3, −22).',
          },
          {
            label: 'Kinematics Link (s → v → a)',
            detail: 'Velocity v = ds/dt and Acceleration a = dv/dt = d²s/dt².',
          },
        ],
      },
      {
        title: '3. Chain Rule & Negative/Fractional Powers',
        paragraphs: [
          'Always rewrite roots and denominators as negative/fractional powers BEFORE differentiating: √x = x^(1/2) and 3/x² = 3x⁻².',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Second Derivative Sign Reversal!',
          body: 'Students constantly mix up d²y/dx² signs: NEGATIVE (< 0) means MAXIMUM (sad frown ∩), while POSITIVE (> 0) means MINIMUM (happy smile ∪)!',
        },
      },
    ],
    examTraps: [
      'd/dx(cos x) = −sin x (NEGATIVE!), whereas d/dx(sin x) = +cos x.',
      'Forgetting the inner derivative u′(x) in the Chain Rule is the #1 calculus mistake.',
      'd²y/dx² < 0 is a MAXIMUM, and d²y/dx² > 0 is a MINIMUM—never guess backwards!',
    ],
    recap: [
      'Power rule: d/dx(axⁿ) = anxⁿ⁻¹; derivative of any constant is 0.',
      'Chain, Product (u′v + uv′), and Quotient ((u′v − uv′)/v²) rules cover composite functions.',
      'Stationary points occur where dy/dx = 0; classify with d²y/dx².',
      'Gradient of normal = −1 / (gradient of tangent).',
    ],
    quiz: [
      {
        id: '3-3-3-q1',
        question: 'Differentiate y = 4x³ − 5x + 9 with respect to x.',
        options: ['12x² − 5x', '12x² − 5', '12x³ − 5', 'x⁴ − 5'],
        correctIndex: 1,
        explanation: 'd/dx(4x³) = 12x², d/dx(−5x) = −5, d/dx(9) = 0 → 12x² − 5.',
      },
      {
        id: '3-3-3-q2',
        question: 'Find the gradient of the curve y = 2x² − 3x + 1 at the point where x = 2.',
        options: ['3', '5', '6', '8'],
        correctIndex: 1,
        explanation: 'dy/dx = 4x − 3. At x = 2: 4(2) − 3 = 5.',
      },
      {
        id: '3-3-3-q3',
        question: 'Find dy/dx if y = (3x − 2)⁴ using the chain rule.',
        options: ['4(3x − 2)³', '12(3x − 2)³', '3(3x − 2)³', '12(3x − 2)⁴'],
        correctIndex: 1,
        explanation: 'dy/dx = 4(3x − 2)³ × d/dx(3x − 2) = 4(3x − 2)³ × 3 = 12(3x − 2)³.',
      },
      {
        id: '3-3-3-q4',
        question: 'Find the x-coordinate of the minimum point of y = x² − 6x + 11.',
        options: ['−3', '2', '3', '6'],
        correctIndex: 2,
        explanation: 'dy/dx = 2x − 6 = 0 ⇒ x = 3. Since d²y/dx² = 2 > 0, it is a minimum.',
      },
      {
        id: '3-3-3-q5',
        question: 'If y = sin(4x), what is dy/dx?',
        options: ['cos(4x)', '4 cos(4x)', '−4 cos(4x)', '4 sin(4x)'],
        correctIndex: 1,
        explanation: 'd/dx[sin(kx)] = k cos(kx), so d/dx[sin(4x)] = 4 cos(4x).',
      },
      {
        id: '3-3-3-q6',
        question: 'Find the gradient of the NORMAL to the curve y = x³ at x = 1.',
        options: ['3', '1/3', '−3', '−1/3'],
        correctIndex: 3,
        explanation: 'dy/dx = 3x², so tangent gradient at x = 1 is 3. Normal gradient = −1/3.',
      },
      {
        id: '3-3-3-q7',
        question: 'The displacement s (in metres) of a particle after t seconds is s = t³ − 6t² + 9t. Find its acceleration at t = 3 s.',
        options: ['0 m/s²', '6 m/s²', '18 m/s²', '27 m/s²'],
        correctIndex: 1,
        explanation: 'v = ds/dt = 3t² − 12t + 9; a = dv/dt = 6t − 12. At t = 3: 6(3) − 12 = 6 m/s².',
      },
      {
        id: '3-3-3-q8',
        question: 'Differentiate y = 6 / x² with respect to x.',
        options: ['6 / x', '−12 / x', '−12 / x³', '−6 / x³'],
        correctIndex: 2,
        explanation: 'Write y = 6x⁻². Then dy/dx = 6(−2)x⁻³ = −12x⁻³ = −12 / x³.',
      },
    ],
  },
  {
    topicId: '3-3-4',
    readMinutes: 10,
    diagramId: 'calculus-tangent',
    definitions: [
      {
        term: 'Indefinite Integral ∫ f(x) dx',
        definition:
          'The reverse process of differentiation (antiderivative), which always includes an arbitrary constant of integration + C because constants vanish upon differentiation.',
      },
      {
        term: 'Definite Integral ∫ₐᵇ f(x) dx',
        definition:
          '[F(x)]ₐᵇ = F(b) − F(a), giving the exact signed area bounded by the curve y = f(x), the x-axis, and lines x = a and x = b.',
      },
      {
        term: 'Volume of Revolution',
        definition:
          'When an area under y = f(x) from x = a to b rotates 360° about the x-axis, Volume V = π ∫ₐᵇ y² dx.',
      },
    ],
    bigIdea:
      'Integration reverses differentiation step-by-step: ADD 1 to the power, then DIVIDE by the new power! Visually, integration slices a curved shape into infinitely thin rectangles and adds their exact areas.',
    sections: [
      {
        title: '1. Standard Integration Formulas',
        paragraphs: [
          'Reverse differentiation cleanly using these foundational integration rules:',
        ],
        table: {
          headers: ['Integral', 'Result (n ≠ −1)', 'Example'],
          rows: [
            ['∫ k dx', 'kx + C', '∫ 5 dx = 5x + C'],
            ['∫ xⁿ dx', 'xⁿ⁺¹ / (n + 1) + C', '∫ x³ dx = x⁴/4 + C'],
            ['∫ (ax + b)ⁿ dx', '(ax + b)ⁿ⁺¹ / [a(n + 1)] + C', '∫ (2x+1)³ dx = (2x+1)⁴/8 + C'],
            ['∫ cos(kx) dx', '(1/k) sin(kx) + C', '∫ cos 3x dx = (1/3) sin 3x + C'],
            ['∫ sin(kx) dx', '−(1/k) cos(kx) + C', '∫ sin 2x dx = −(1/2) cos 2x + C'],
          ],
        },
      },
      {
        title: '2. Worked Definite Integral & Area Below the x-Axis',
        paragraphs: [
          'Evaluate ∫₁³ (3x² − 2x) dx and explain signed area:',
        ],
        bullets: [
          {
            label: 'Step 1 — Integrate term by term',
            detail: '[x³ − x²]₁³ (the constant + C cancels in definite integrals).',
          },
          {
            label: 'Step 2 — Top minus Bottom limit',
            detail: 'F(3) − F(1) = (3³ − 3²) − (1³ − 1²) = (27 − 9) − (1 − 1) = 18 − 0 = 18 square units.',
          },
          {
            label: 'Signed Area Warning',
            detail: 'Any region BELOW the x-axis gives a NEGATIVE definite integral; to find TOTAL geometric area when a curve crosses the x-axis, integrate above and below parts SEPARATELY and take absolute values!',
          },
        ],
      },
      {
        title: '3. Recovering Curves from Gradient Equations',
        paragraphs: [
          'If given dy/dx = 6x − 4 and the curve passes through (2, 7), integrate first: y = 3x² − 4x + C, then substitute x = 2, y = 7: 7 = 12 − 8 + C ⇒ C = 3, giving y = 3x² − 4x + 3.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Never Forget + C in Indefinite Integrals!',
          body: 'An indefinite integral WITHOUT limits always requires + C. Also watch trig signs: ∫ sin x dx = −cos x + C (negative!), while ∫ cos x dx = +sin x + C.',
        },
      },
    ],
    examTraps: [
      'Indefinite integrals MUST include "+ C"; definite integrals do NOT have + C.',
      '∫ sin(kx) dx = −(1/k) cos(kx) + C — students often miss the minus sign AND dividing by k.',
      'If a curve dips below the x-axis between a and b, integrate positive and negative intervals separately for geometric area.',
    ],
    recap: [
      'Power rule for integration: ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C (for n ≠ −1).',
      'Definite integral ∫ₐᵇ f(x) dx = F(b) − F(a) measures net signed area under y = f(x).',
      'Kinematics reverse: Velocity v = ∫ a dt and Displacement s = ∫ v dt.',
      'Given dy/dx and a point on the curve, substitute the point to solve for C.',
    ],
    quiz: [
      {
        id: '3-3-4-q1',
        question: 'Evaluate ∫ (6x² + 4x − 3) dx.',
        options: ['12x + 4 + C', '2x³ + 2x² − 3x + C', '3x³ + 2x² − 3x + C', '2x³ + 4x² − 3x'],
        correctIndex: 1,
        explanation: '6(x³/3) + 4(x²/2) − 3x + C = 2x³ + 2x² − 3x + C.',
      },
      {
        id: '3-3-4-q2',
        question: 'Evaluate the definite integral ∫₀² 3x² dx.',
        options: ['4', '6', '8', '12'],
        correctIndex: 2,
        explanation: '[x³]₀² = 2³ − 0³ = 8.',
      },
      {
        id: '3-3-4-q3',
        question: 'Find the area bounded by the curve y = x² + 1, the x-axis, and the lines x = 0 and x = 3.',
        options: ['10', '12', '15', '28'],
        correctIndex: 1,
        explanation: '∫₀³ (x² + 1) dx = [x³/3 + x]₀³ = (27/3 + 3) − 0 = 9 + 3 = 12 sq. units.',
      },
      {
        id: '3-3-4-q4',
        question: 'A curve has gradient dy/dx = 2x + 3 and passes through (1, 6). Find its equation.',
        options: ['y = x² + 3x + 2', 'y = x² + 3x + 6', 'y = 2x² + 3x + 1', 'y = x² + 3x − 2'],
        correctIndex: 0,
        explanation: 'y = x² + 3x + C. Substitute (1,6): 6 = 1 + 3 + C ⇒ C = 2, so y = x² + 3x + 2.',
      },
      {
        id: '3-3-4-q5',
        question: 'Find ∫ sin(3x) dx.',
        options: ['3 cos(3x) + C', '−3 cos(3x) + C', '−(1/3) cos(3x) + C', '(1/3) cos(3x) + C'],
        correctIndex: 2,
        explanation: '∫ sin(kx) dx = −(1/k) cos(kx) + C, so ∫ sin(3x) dx = −(1/3) cos(3x) + C.',
      },
      {
        id: '3-3-4-q6',
        question: 'Evaluate ∫₁⁴ (2 / √x) dx.',
        options: ['2', '4', '6', '8'],
        correctIndex: 1,
        explanation: '∫ 2x^(−1/2) dx = 2 · (x^(1/2) / (1/2)) = 4√x. Evaluate [4√x]₁⁴ = 4(2) − 4(1) = 4.',
      },
      {
        id: '3-3-4-q7',
        question: 'The velocity of a body is v = 4t + 2 m/s. Find the distance travelled between t = 1 s and t = 3 s.',
        options: ['16 m', '18 m', '20 m', '24 m'],
        correctIndex: 2,
        explanation: 's = ∫₁³ (4t + 2) dt = [2t² + 2t]₁³ = (18 + 6) − (2 + 2) = 24 − 4 = 20 m.',
      },
      {
        id: '3-3-4-q8',
        question: 'Evaluate ∫ (2x − 1)³ dx.',
        options: ['(2x − 1)⁴ / 4 + C', '(2x − 1)⁴ / 8 + C', '6(2x − 1)² + C', '(2x − 1)⁴ / 2 + C'],
        correctIndex: 1,
        explanation: 'Divide by BOTH the new power (4) and the inner coefficient of x (2): (2x − 1)⁴ / (4 × 2) + C = (2x − 1)⁴ / 8 + C.',
      },
    ],
  },
];
