import { TopicLesson } from './types';

export const MATH_SS1_PART_2: TopicLesson[] = [
  {
    topicId: '3-1-6',
    readMinutes: 9,
    definitions: [
      {
        term: 'Algebraic Expression vs Equation',
        definition:
          'An algebraic expression combines variables and numbers with operations (no equals sign, e.g. 3x² − 12); an equation equates two expressions (=).',
      },
      {
        term: 'Factorisation',
        definition:
          'Rewriting an expanded sum/difference as a product of factors (common factor, grouping, difference of two squares, or quadratic trinomial).',
      },
      {
        term: 'Subject of a Formula',
        definition:
          'The isolated single variable standing alone on the left-hand side of a formula, appearing nowhere on the right-hand side.',
      },
    ],
    bigIdea:
      'Mastering factorisation, algebraic fractions, and change of subject gives you total control over Physics, Chemistry, and Geometry formulas—never again freeze when a question asks to "make r the subject"!',
    sections: [
      {
        title: '1. Four Factorisation Tools & Algebraic Identities',
        paragraphs: [
          'Always hunt for factors in this exact order: (1) Common Factor → (2) Difference of Two Squares → (3) Grouping 4 Terms → (4) Quadratic Trinomial:',
        ],
        equation: 'a² − b² = (a − b)(a + b)   |   (a ± b)² = a² ± 2ab + b²',
        bullets: [
          {
            label: 'Difference of Two Squares Tricks (Pull Out Common Factor First!)',
            detail: 'Factorise 3x² − 27y²: Pull out 3 → 3(x² − 9y²) = 3(x − 3y)(x + 3y)! Quick mental arithmetic: 98² − 2² = (98−2)(98+2) = 96 × 100 = 9,600!',
          },
          {
            label: 'Factorising ax² + bx + c (when a ≠ 1)',
            detail: 'Factorise 6x² + 11x − 10: Find two numbers with product 6×(−10) = −60 and sum +11 → +15 and −4. Split & group: 6x² + 15x − 4x − 10 = 3x(2x + 5) − 2(2x + 5) = (3x − 2)(2x + 5)!',
          },
        ],
      },
      {
        title: '2. Algebraic Fractions & Undefined Values',
        paragraphs: [
          'An algebraic fraction P(x)/Q(x) is UNDEFINED precisely when its DENOMINATOR equals ZERO (Q(x) = 0)—numerator value doesn’t matter!',
          'To simplify or subtract algebraic fractions, factorise denominators FIRST to find the true LCM: e.g. 2/(x−3) − 4/(x²−9) = 2/(x−3) − 4/[(x−3)(x+3)] = [2(x+3) − 4] / [(x−3)(x+3)] = (2x + 2) / (x² − 9)!',
        ],
      },
      {
        title: '3. Change of Subject of a Formula (Step-by-Step)',
        paragraphs: [
          'Clear fractions → eliminate square roots by squaring both sides → gather all terms containing the target letter on one side and factor it out → divide!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Pendulum Subject Change (Make g Subject)',
          body: 'Make g the subject of T = 2π √(L / g). Step 1: Square both sides → T² = 4π² (L / g). Step 2: Multiply by g → g T² = 4π² L. Step 3: Divide by T² → g = 4π² L / T²!',
        },
      },
    ],
    examTraps: [
      'A fraction is undefined when DENOMINATOR = 0 ONLY (never set the numerator = 0!).',
      'When making x the subject if x appears TWICE (e.g. y = (ax + b)/(cx + d)), multiply across, move all x terms to one side, and FACTOR x out cleanly!',
      'Difference of squares applies ONLY to a² − b², NEVER a² + b²!',
    ],
    recap: [
      'Factor out common factors first, then apply a² − b² = (a−b)(a+b), grouping, or quadratic splitting.',
      'Algebraic fractions become undefined wherever the denominator equals zero.',
      'Change subject systematically: clear fractions/roots → collect target terms → factor out → divide.',
    ],
    quiz: [
      {
        id: '3-1-6-q1',
        question: 'Factorise completely: 2x² − 18.',
        options: ['2(x − 9)', '2(x − 3)²', '2(x − 3)(x + 3)', '(2x − 6)(x + 3)'],
        correctIndex: 2,
        explanation: 'Pull out 2 → 2(x² − 9) = 2(x − 3)(x + 3).',
      },
      {
        id: '3-1-6-q2',
        question: 'For what values of x is the fraction (x + 5) / (x² − 4x − 12) undefined?',
        options: ['x = −5 only', 'x = 6 or x = −2', 'x = −6 or x = 2', 'x = 0'],
        correctIndex: 1,
        explanation: 'Set denominator = 0: x² − 4x − 12 = (x − 6)(x + 2) = 0 → x = 6 or x = −2.',
      },
      {
        id: '3-1-6-q3',
        question: 'Factorise 3x² − 10x − 8 completely.',
        options: ['(3x + 2)(x − 4)', '(3x − 2)(x + 4)', '(3x − 4)(x + 2)', '(3x + 4)(x − 2)'],
        correctIndex: 0,
        explanation: '3x² − 12x + 2x − 8 = 3x(x−4) + 2(x−4) = (3x+2)(x−4).',
      },
      {
        id: '3-1-6-q4',
        question: 'Make u the subject of the mirror formula 1/f = 1/u + 1/v.',
        options: ['u = f − v', 'u = fv / (v − f)', 'u = (v − f) / fv', 'u = fv / (v + f)'],
        correctIndex: 1,
        explanation: '1/u = 1/f − 1/v = (v − f)/fv → invert both sides: u = fv / (v − f).',
      },
      {
        id: '3-1-6-q5',
        question: 'Simplify (x² − 9) / (x² + 5x + 6).',
        options: ['(x − 3)/(x + 2)', '(x + 3)/(x + 2)', '(x − 3)/(x − 2)', '−3/2'],
        correctIndex: 0,
        explanation: '[(x − 3)(x + 3)] / [(x + 2)(x + 3)] = (x − 3)/(x + 2).',
      },
      {
        id: '3-1-6-q6',
        question: 'Without a calculator, evaluate 55² − 45².',
        options: ['100', '500', '1,000', '10,000'],
        correctIndex: 2,
        explanation: '(55 − 45)(55 + 45) = 10 × 100 = 1,000.',
      },
      {
        id: '3-1-6-q7',
        question: 'Make x the subject of y = (2x + 1) / (x − 3).',
        options: ['x = (3y + 1)/(y − 2)', 'x = (3y − 1)/(y − 2)', 'x = (y + 1)/(y − 2)', 'x = (3y + 1)/(y + 2)'],
        correctIndex: 0,
        explanation: 'y(x − 3) = 2x + 1 → x(y − 2) = 3y + 1 → x = (3y + 1)/(y − 2).',
      },
      {
        id: '3-1-6-q8',
        question: 'Simplify 3/(x − 1) − 2/(x + 1).',
        options: ['(x + 5)/(x² − 1)', '(x − 5)/(x² − 1)', '1/(x² − 1)', '(5x + 1)/(x² − 1)'],
        correctIndex: 0,
        explanation: '[3(x + 1) − 2(x − 1)] / (x² − 1) = (x + 5)/(x² − 1).',
      },
    ],
  },
  {
    topicId: '3-1-7',
    readMinutes: 8,
    definitions: [
      {
        term: 'Linear Equation in One Variable',
        definition:
          'A first-degree polynomial equation of the form ax + b = 0 (a ≠ 0) having at most one unique solution x = −b/a.',
      },
      {
        term: 'Linear Graph (Slope-Intercept Form)',
        definition:
          'Any two-variable linear equation written as y = mx + c plots as a straight line with gradient (slope) m and y-intercept (0, c).',
      },
    ],
    bigIdea:
      'Every linear equation works like a balanced scale—multiply every single term cleanly by the LCM of denominators to banish fractions on Line 1, then isolate x effortlessly!',
    sections: [
      {
        title: '1. Solving Linear Equations with Brackets & Fractions',
        paragraphs: [
          'Always multiply ALL terms on BOTH sides (including whole numbers!) by the LCM of every denominator:',
        ],
        bullets: [
          {
            label: 'Worked Fractional Equation — (2x − 1)/3 − (x + 2)/4 = 1',
            detail: 'LCM of 3 and 4 is 12. Multiply EVERY term by 12: 4(2x − 1) − 3(x + 2) = 12 → 8x − 4 − 3x − 6 = 12 → 5x − 10 = 12 → 5x = 22 → x = 4.4 (or 22/5)! Notice why distributing −3 onto +2 gives −6, NOT +6!',
          },
        ],
      },
      {
        title: '2. Translating Word Problems into Linear Equations',
        paragraphs: [
          'Set x = unknown requested, build each phrase carefully ("4 less than twice x" is 2x − 4, NOT 4 − 2x!):',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Age & Consecutive Integer Word Problems',
          body: '(a) Father is now 3 times as old as his son. In 12 years’ time, father will be twice as old as the son. Let son = x, father = 3x. In 12 yrs: 3x + 12 = 2(x + 12) → 3x + 12 = 2x + 24 → x = 12 (son 12, father 36)! (b) Sum of 3 consecutive EVEN integers is 78: x + (x+2) + (x+4) = 78 → 3x = 72 → integers are 24, 26, 28!',
        },
      },
      {
        title: '3. Straight-Line Graphs (y = mx + c)',
        paragraphs: [
          'To read slope m and y-intercept c from 3x + 2y = 12, rearrange to y = mx + c first: 2y = −3x + 12 → y = −(3/2)x + 6, so gradient m = −1.5 and y-intercept = (0, 6). At the x-intercept, set y = 0 → 3x = 12 → (4, 0)!',
        ],
      },
    ],
    examTraps: [
      'When clearing a minus sign in front of a fraction like −(x + 3)/2, the minus applies to BOTH x and +3!',
      'Remember to multiply constant terms on the RHS by the LCM too when clearing fractions.',
      '"5 less than y" means y − 5 (NOT 5 − y!).',
    ],
    recap: [
      'Multiply all terms by the denominator LCM to solve fractional linear equations error-free.',
      'Consecutive integers use x, x+1, x+2; consecutive odd OR even integers both step by +2 (x, x+2, x+4).',
      'Rearrange ax + by = k into y = mx + c to read gradient m and y-intercept c.',
    ],
    quiz: [
      {
        id: '3-1-7-q1',
        question: 'Solve for x: (x + 3)/2 − (x − 2)/5 = 4.',
        options: ['x = 5', 'x = 7', 'x = 9', 'x = 11'],
        correctIndex: 1,
        explanation: 'Multiply by 10: 5(x+3) − 2(x−2) = 40 → 5x + 15 − 2x + 4 = 40 → 3x = 21 → x = 7.',
      },
      {
        id: '3-1-7-q2',
        question: 'Three consecutive odd numbers add up to 57. What is the largest of the three numbers?',
        options: ['17', '19', '21', '23'],
        correctIndex: 2,
        explanation: 'x + (x+2) + (x+4) = 57 → 3x + 6 = 57 → 3x = 51 → x = 17; largest = 17 + 4 = 21.',
      },
      {
        id: '3-1-7-q3',
        question: 'When 7 is subtracted from three times a certain number, the result equals the number plus 11. Find the number.',
        options: ['6', '9', '12', '18'],
        correctIndex: 1,
        explanation: '3x − 7 = x + 11 → 2x = 18 → x = 9.',
      },
      {
        id: '3-1-7-q4',
        question: 'Find the gradient of the straight line 4x + 2y = 10.',
        options: ['−2', '2', '4', '5'],
        correctIndex: 0,
        explanation: '2y = −4x + 10 → y = −2x + 5, so gradient m = −2.',
      },
      {
        id: '3-1-7-q5',
        question: 'A mother is 28 years older than her daughter. In 6 years’ time, the mother will be 3 times as old as her daughter. How old is the daughter now?',
        options: ['6 years', '8 years', '10 years', '14 years'],
        correctIndex: 1,
        explanation: 'x + 28 + 6 = 3(x + 6) → x + 34 = 3x + 18 → 2x = 16 → x = 8 years.',
      },
      {
        id: '3-1-7-q6',
        question: 'Solve: 5(x − 2) − 3(x + 4) = 2.',
        options: ['10', '11', '12', '14'],
        correctIndex: 2,
        explanation: '5x − 10 − 3x − 12 = 2 → 2x − 22 = 2 → 2x = 24 → x = 12.',
      },
      {
        id: '3-1-7-q7',
        question: 'Where does the line 3x − 5y = 15 cross the x-axis?',
        options: ['(0, −3)', '(5, 0)', '(3, 0)', '(0, 5)'],
        correctIndex: 1,
        explanation: 'On the x-axis, y = 0 → 3x = 15 → x = 5 → (5, 0).',
      },
      {
        id: '3-1-7-q8',
        question: 'If 2/(x − 1) = 3/(2x + 1), find x.',
        options: ['−5', '−1', '1', '5'],
        correctIndex: 0,
        explanation: 'Cross-multiply: 2(2x + 1) = 3(x − 1) → 4x + 2 = 3x − 3 → x = −5.',
      },
    ],
  },
  {
    topicId: '3-1-8',
    readMinutes: 8,
    definitions: [
      {
        term: 'Direct Variation (y ∝ x)',
        definition:
          'y varies directly as x means y = kx for a non-zero constant k; as x scales, y scales in the same proportion.',
      },
      {
        term: 'Inverse Variation (y ∝ 1/x)',
        definition:
          'y varies inversely as x means y = k / x (so xy = k constant); doubling x halves y.',
      },
      {
        term: 'Joint & Partial Variation',
        definition:
          'Joint variation links multiple factors multiplicatively (e.g. y = k x z / w²); Partial variation splits into two summed parts (e.g. y = a + kx), requiring simultaneous equations to find constants a and k!',
      },
    ],
    bigIdea:
      'Think of Partial Variation like a Bolt/Uber ride: you pay a fixed base boarding fee "a" just to sit inside, PLUS "kx" per kilometre driven! Every variation problem simply translates "∝" into "= k ×"!',
    sections: [
      {
        title: '1. Four Variation Models at a Glance',
        paragraphs: [
          'Always read powers and roots word-for-word ("square of x" = x²; "square root of x" = √x):',
        ],
        table: {
          headers: ['Variation Phrase', 'Algebraic Equation', 'Key Graph / Property'],
          rows: [
            ['y varies directly as x²', 'y = k x²', 'Passes through origin (0, 0); y/x² constant'],
            ['y varies inversely as √x', 'y = k / √x', 'y√x constant; never touches axes'],
            ['y varies jointly as x and inversely as z', 'y = k x / z', 'Substitute known (x, y, z) to lock k'],
            ['y is partly constant & partly varies directly as x', 'y = a + k x', 'Linear graph with non-zero y-intercept a!'],
          ],
        },
      },
      {
        title: '2. Worked Joint & Partial Variation Exam Problems',
        paragraphs: [
          'Follow both full WAEC templates step by step:',
        ],
        bullets: [
          {
            label: 'Joint Variation Example',
            detail: 'P varies directly as Q and inversely as the square of R: P = kQ/R². Given P = 12 when Q = 6, R = 2: 12 = k(6)/4 → 48 = 6k → k = 8 → Law: P = 8Q/R². Now if Q = 9, R = 3: P = 8(9)/9 = 8!',
          },
          {
            label: 'Partial Variation Simultaneous Solution',
            detail: 'The cost C of a party is partly constant and partly varies directly as the number of guests n: C = a + kn. For n = 20, C = ₦50,000; for n = 50, C = ₦95,000. Subtract (2)−(1): 30k = 45,000 → k = ₦1,500/guest! Sub back: a + 20(1,500) = 50,000 → a = ₦20,000! For n = 100 guests: C = 20,000 + 100(1,500) = ₦170,000!',
          },
        ],
      },
      {
        title: '3. Percentage Change in Variation (No Need to Find k!)',
        paragraphs: [
          'If y ∝ x², and x increases by 20% (new x = 1.2x), new y = k(1.2x)² = 1.44 kx² = 1.44y → y increases by 44% cleanly!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Do NOT Force Partial Variation into y = kx!',
          body: 'Whenever a problem says "partly constant and partly varies…" OR "partly varies as x and partly as x²", you MUST introduce TWO distinct constants (a + kx or ax + bx²) and solve two simultaneous equations!',
        },
      },
    ],
    examTraps: [
      'Partial variation ALWAYS needs two separate constants and two data pairs to solve.',
      'Watch out for "square" (x²) vs "square root" (√x) in verbal phrasing.',
      'If x varies inversely as y, then x₁y₁ = x₂y₂ holds directly without even solving for k!',
    ],
    recap: [
      'Replace "varies directly" with = k(…) and "varies inversely" with = k/(…).',
      'Joint variation multiplies direct variables in numerator and inverse variables in denominator.',
      'Partial variation adds two independent terms (e.g. y = a + kx) solved simultaneously.',
    ],
    quiz: [
      {
        id: '3-1-8-q1',
        question: 'If y varies inversely as the square of x, and y = 4 when x = 3, find y when x = 6.',
        options: ['1', '2', '8', '16'],
        correctIndex: 0,
        explanation: 'y = k/x² → k = 4 × 3² = 36. When x = 6, y = 36 / 36 = 1.',
      },
      {
        id: '3-1-8-q2',
        question: 'P is partly constant and partly varies directly as Q. When Q = 2, P = 11; when Q = 5, P = 20. Find P when Q = 10.',
        options: ['30', '35', '40', '45'],
        correctIndex: 1,
        explanation: 'P = a + kQ: 20 − 11 = k(5 − 2) → 3k = 9 → k = 3; a = 11 − 6 = 5. At Q = 10: P = 5 + 3(10) = 35.',
      },
      {
        id: '3-1-8-q3',
        question: 'X varies directly as Y and inversely as Z. If X = 10 when Y = 5 and Z = 3, find Z when X = 12 and Y = 8.',
        options: ['2', '4', '6', '8'],
        correctIndex: 1,
        explanation: 'X = kY/Z → 10 = k(5)/3 → k = 6. Then 12 = 6(8)/Z → Z = 48 / 12 = 4.',
      },
      {
        id: '3-1-8-q4',
        question: 'Given that m ∝ √n and m = 12 when n = 9, find n when m = 20.',
        options: ['15', '25', '36', '100'],
        correctIndex: 1,
        explanation: '12 = k(3) → k = 4 → m = 4√n. When m = 20, √n = 5 → n = 25.',
      },
      {
        id: '3-1-8-q5',
        question: 'If y varies directly as x³, by what factor does y multiply when x is doubled?',
        options: ['2', '4', '6', '8'],
        correctIndex: 3,
        explanation: '(2x)³ = 8x³, so y multiplies by 8.',
      },
      {
        id: '3-1-8-q6',
        question: 'A quantity y varies directly as x and y increases when x increases. If x increases by 10% in y = kx², by what percentage does y increase?',
        options: ['10%', '20%', '21%', '100%'],
        correctIndex: 2,
        explanation: '(1.10)² = 1.21 → 21% increase.',
      },
      {
        id: '3-1-8-q7',
        question: 'The electrical resistance R of a fixed volume wire varies inversely as the square of its radius r. If R = 18 Ω for r = 2 mm, find R for r = 3 mm.',
        options: ['8 Ω', '12 Ω', '27 Ω', '40.5 Ω'],
        correctIndex: 0,
        explanation: 'R r² = constant → 18 × 4 = R₂ × 9 → R₂ = 72 / 9 = 8 Ω.',
      },
      {
        id: '3-1-8-q8',
        question: 'Which equation represents "M varies partly as N and partly inversely as N"?',
        options: ['M = kN', 'M = aN + b/N', 'M = a + bN', 'M = kN / (N + 1)'],
        correctIndex: 1,
        explanation: 'Two summed parts with separate constants: aN + b/N.',
      },
    ],
  },
  {
    topicId: '3-1-9',
    readMinutes: 8,
    definitions: [
      {
        term: 'Ratio (a : b)',
        definition:
          'A dimensionless comparison by division of two or more quantities measured in the SAME unit (a : b = a/b).',
      },
      {
        term: 'Compound Ratio',
        definition:
          'Combining two overlapping ratios a:b and b:c into a single unified ratio a:b:c by scaling b to a common multiple (LCM).',
      },
      {
        term: 'Scale Factor (Length k, Area k², Volume k³)',
        definition:
          'If similar figures or maps have linear scale 1 : n, lengths scale by k, AREAS scale by k², and VOLUMES/MASSES scale by k³!',
      },
    ],
    bigIdea:
      'Think carefully on proportion problems: 6 painters paint a house in 10 days → 12 painters finish in HALF the time (5 days, Inverse Proportion!), NOT 20 days! Always ask "does MORE give MORE or LESS?"',
    sections: [
      {
        title: '1. Compound Ratios & Proportional Sharing',
        paragraphs: [
          'Always convert differing units (like 50 kobo and ₦2, or 500 m and 2 km) to IDENTICAL units before simplifying ratios:',
        ],
        bullets: [
          {
            label: 'Merging Two Ratios (a:b and b:c → a:b:c)',
            detail: 'Given A:B = 2:3 and B:C = 4:5: B sits at 3 and 4 (LCM = 12). Multiply first by 4 (8:12) and second by 3 (12:15) → A:B:C = 8 : 12 : 15!',
          },
          {
            label: 'Sharing ₦60,000 in Ratio 2 : 3 : 5',
            detail: 'Total parts = 2 + 3 + 5 = 10 shares. 1 share = ₦6,000 → Shares are ₦12,000, ₦18,000, and ₦30,000!',
          },
        ],
      },
      {
        title: '2. Direct vs Inverse Proportion & Rate Problems',
        paragraphs: [
          'Work-rate problems (men, days, hours) obey Total Work = Men × Days × Hours per day:',
        ],
        equation: 'M₁ × D₁ × H₁ = M₂ × D₂ × H₂',
        bullets: [
          {
            label: 'Worked Work-Rate Problem',
            detail: '8 workers build a wall in 15 days. How long will 12 workers take at the same pace? 8 × 15 = 12 × D₂ → D₂ = 120 / 12 = 10 days!',
          },
        ],
      },
      {
        title: '3. Map Scale Factors (Length, Area & Volume Scaling)',
        paragraphs: [
          'WAEC loves Map Scale traps: A map has scale 1 : 50,000 (1 cm represents 50,000 cm = 500 m = 0.5 km). Therefore, 1 cm² on the map represents 0.5 × 0.5 = 0.25 km² (NOT 0.5 km²!)!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Map Area Uses k², NEVER k!',
          body: 'On a 1 : 20,000 map, 1 cm = 0.2 km. So 1 cm² represents (0.2 km)² = 0.04 km²! Always square the length factor before multiplying map area.',
        },
      },
    ],
    examTraps: [
      'Match units before simplifying ratios (e.g. 45 minutes : 2 hours = 45 : 120 = 3 : 8).',
      'Workers vs time is INVERSE proportion (more workers = fewer days!).',
      'Square the linear scale for area (k²) and cube it for volume (k³).',
    ],
    recap: [
      'Convert all terms to the same unit before simplifying a:b.',
      'Align shared middle variables via LCM to combine a:b and b:c into a:b:c.',
      'Work-rate inverse proportion obeys M₁D₁H₁ = M₂D₂H₂.',
      'Linear scale k scales Areas by k² and Volumes by k³.',
    ],
    quiz: [
      {
        id: '3-1-9-q1',
        question: 'If x : y = 3 : 4 and y : z = 6 : 5, find x : y : z in simplest integer form.',
        options: ['3 : 4 : 5', '9 : 12 : 10', '18 : 24 : 20', '9 : 6 : 10'],
        correctIndex: 1,
        explanation: 'LCM of 4 and 6 is 12: scale first by 3 (9:12) and second by 2 (12:10) → 9 : 12 : 10.',
      },
      {
        id: '3-1-9-q2',
        question: 'Nine men can clear a school compound in 8 hours. How long will 12 men take working at the same rate?',
        options: ['4 hours', '6 hours', '10.7 hours', '12 hours'],
        correctIndex: 1,
        explanation: 'Inverse proportion: 9 × 8 = 12 × t → t = 72 / 12 = 6 hours.',
      },
      {
        id: '3-1-9-q3',
        question: '₦48,000 is shared among Ada, Bola, and Chidi in the ratio 3 : 5 : 4. How much more does Bola receive than Ada?',
        options: ['₦4,000', '₦8,000', '₦12,000', '₦20,000'],
        correctIndex: 1,
        explanation: 'Total parts = 12 → 1 part = ₦4,000. Difference = (5 − 3) = 2 parts = ₦8,000.',
      },
      {
        id: '3-1-9-q4',
        question: 'Express the ratio 750 g : 3 kg in its simplest whole-number form.',
        options: ['250 : 1', '1 : 4', '3 : 4', '4 : 1'],
        correctIndex: 1,
        explanation: 'Convert 3 kg = 3,000 g → 750 : 3,000 = 1 : 4.',
      },
      {
        id: '3-1-9-q5',
        question: 'A map has scale 1 : 50,000. What real ground area (in km²) is represented by 8 cm² on the map?',
        options: ['1.0 km²', '2.0 km²', '4.0 km²', '8.0 km²'],
        correctIndex: 1,
        explanation: '1 cm = 0.5 km → 1 cm² = 0.25 km² → 8 cm² = 8 × 0.25 = 2.0 km².',
      },
      {
        id: '3-1-9-q6',
        question: 'If (3x − 2y) : (x + 2y) = 1 : 2, find the ratio x : y.',
        options: ['2 : 5', '5 : 6', '6 : 5', '1 : 3'],
        correctIndex: 2,
        explanation: '2(3x − 2y) = 1(x + 2y) → 6x − 4y = x + 2y → 5x = 6y → x : y = 6 : 5.',
      },
      {
        id: '3-1-9-q7',
        question: 'A model ship is built to a linear scale of 1 : 20. If the real ship holds 16,000 litres of fuel, how much does the scale model tank hold?',
        options: ['800 L', '40 L', '2.0 L', '0.8 L'],
        correctIndex: 2,
        explanation: 'Volume scales by 20³ = 8,000 → 16,000 / 8,000 = 2.0 litres.',
      },
      {
        id: '3-1-9-q8',
        question: 'In a juice mixture of orange and pineapple in ratio 3 : 2, there are 15 litres of orange juice. How many litres of pineapple juice are present?',
        options: ['6 L', '10 L', '12 L', '22.5 L'],
        correctIndex: 1,
        explanation: '3 parts = 15 L → 1 part = 5 L → 2 parts = 10 L.',
      },
    ],
  },
  {
    topicId: '3-1-10',
    readMinutes: 9,
    definitions: [
      {
        term: 'Percentage Profit / Loss',
        definition:
          'Always calculated as a percentage of COST PRICE (unless explicitly stated otherwise): % Profit = (SP − CP)/CP × 100%; % Loss = (CP − SP)/CP × 100%.',
      },
      {
        term: 'Reverse Percentage',
        definition:
          'Recovering the original 100% price AFTER a percentage increase or discount has already occurred: Original = Final ÷ Multiplier (NEVER subtract r% of the final value!).',
      },
      {
        term: 'Simple Interest vs Compound Interest',
        definition:
          'Simple Interest is paid solely on initial principal: I = PRT/100. Compound Interest adds earned interest each period onto the growing balance: A = P(1 + r/100)ⁿ (Depreciation uses minus: P(1 − r/100)ⁿ).',
      },
    ],
    bigIdea:
      'If a shopkeeper raises a price by 20% and then cuts the new price by 20%, you do NOT land back at 100%—you get 1.20 × 0.80 = 0.96 (96%, a 4% drop)! Master multipliers (1 ± r/100) and reverse division!',
    sections: [
      {
        title: '1. Profit, Loss, Discount & VAT Calculations',
        paragraphs: [
          'Distinguish Marked Price (tag price before discount), Selling Price (what buyer pays), and Cost Price (what trader paid):',
        ],
        equation: 'SP = CP × (1 + %Profit/100)   |   Discount % = (Discount / Marked Price) × 100%',
        bullets: [
          {
            label: 'Worked Reverse Percentage (Classic WAEC Trap!)',
            detail: 'After a 20% discount, a textbook sells for ₦2,400. What was the original Marked Price? Notice ₦2,400 is 80% (0.80) of Marked Price! Original = 2,400 ÷ 0.80 = ₦3,000 (NOT 2,400 + 20% of 2,400 = ₦2,880!!).',
          },
          {
            label: 'Worked Profit/Loss Reverse Problem',
            detail: 'By selling a radio for ₦9,000, a dealer loses 10%. At what price must he sell it to make a 20% profit? 90% of CP = 9,000 → CP = 9,000 / 0.90 = ₦10,000. Target SP for 20% profit = 1.20 × 10,000 = ₦12,000!',
          },
        ],
      },
      {
        title: '2. Simple Interest, Compound Interest & Depreciation',
        paragraphs: [
          'Remember: Compound Interest = Total Amount A − Original Principal P:',
        ],
        equation: 'SI: I = PRT / 100   |   CI: A = P(1 + r/100)ⁿ   |   Depreciation: V = P(1 − r/100)ⁿ',
        bullets: [
          {
            label: 'Worked Compound Interest & Depreciation',
            detail: '(a) ₦50,000 invested at 10% p.a. compound interest for 2 years: A = 50,000(1.10)² = 50,000 × 1.21 = ₦60,500 → CI = 60,500 − 50,000 = ₦10,500 (notice Simple Interest gives ₦10,000; extra ₦500 is 10% on Year 1’s ₦5,000 interest!). (b) A car worth ₦4,000,000 depreciates 20% yearly → after 2 years: 4,000,000 × (0.80)² = ₦2,560,000.',
          },
        ],
      },
      {
        title: '3. Commission & Hire Purchase',
        paragraphs: [
          'Hire purchase total = Cash deposit + (Monthly instalment × Number of months). Always compare Total Hire Purchase − Cash Price to find the extra interest charge!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Cost-Price Rules!',
          body: '1. Profit % and Loss % ALWAYS divide by COST PRICE, never Selling Price!  2. To undo a 15% increase or 15% VAT, divide by 1.15—never subtract 15% of the VAT-inclusive total!',
        },
      },
    ],
    examTraps: [
      'Never undo a +r% increase by taking −r% of the new total—divide by (1 + r/100)!',
      'Always base % profit and % loss on Cost Price unless the question explicitly specifies "percentage of selling price".',
      'Compound interest formula gives TOTAL AMOUNT A—subtract Principal P to get interest earned!',
    ],
    recap: [
      'Profit/Loss % = (|SP − CP| / CP) × 100%.',
      'Use multiplier (1 ± r/100): multiply to move forward, divide to reverse back to original 100%.',
      'Simple Interest I = PRT/100; Compound Amount A = P(1 + r/100)ⁿ; Depreciation V = P(1 − r/100)ⁿ.',
    ],
    quiz: [
      {
        id: '3-1-10-q1',
        question: 'A phone sells for ₦51,000 after a 15% discount. What was the original marked price?',
        options: ['₦58,650', '₦60,000', '₦61,200', '₦62,500'],
        correctIndex: 1,
        explanation: '0.85 × Marked = 51,000 → Marked = 51,000 / 0.85 = ₦60,000.',
      },
      {
        id: '3-1-10-q2',
        question: 'A trader buys 100 bags of rice at ₦4,000 each and sells all for ₦460,000. Calculate his percentage profit.',
        options: ['13.0%', '15.0%', '18.0%', '20.0%'],
        correctIndex: 1,
        explanation: 'CP = ₦400,000; Profit = ₦60,000. % Profit = (60,000 / 400,000) × 100% = 15.0%.',
      },
      {
        id: '3-1-10-q3',
        question: 'By selling an item for ₦1,800, a seller makes a 10% loss. At what price should he sell it to make a 20% profit?',
        options: ['₦2,160', '₦2,200', '₦2,400', '₦2,500'],
        correctIndex: 2,
        explanation: '0.90 × CP = 1,800 → CP = ₦2,000. Target SP = 1.20 × 2,000 = ₦2,400.',
      },
      {
        id: '3-1-10-q4',
        question: 'Find the Compound Interest on ₦20,000 for 2 years at 10% per annum.',
        options: ['₦4,000', '₦4,200', '₦24,000', '₦24,200'],
        correctIndex: 1,
        explanation: 'A = 20,000 × (1.1)² = 20,000 × 1.21 = ₦24,200. CI = 24,200 − 20,000 = ₦4,200.',
      },
      {
        id: '3-1-10-q5',
        question: 'A generator costing ₦500,000 depreciates in value by 10% each year. What is its value after 2 years?',
        options: ['₦400,000', '₦405,000', '₦410,000', '₦450,000'],
        correctIndex: 1,
        explanation: 'V = 500,000 × (0.90)² = 500,000 × 0.81 = ₦405,000.',
      },
      {
        id: '3-1-10-q6',
        question: 'In what time will ₦15,000 yield ₦3,600 Simple Interest at 8% per annum?',
        options: ['2 years', '2.5 years', '3 years', '4 years'],
        correctIndex: 2,
        explanation: 'T = (100 × I) / (P × R) = (100 × 3,600) / (15,000 × 8) = 360,000 / 120,000 = 3 years.',
      },
      {
        id: '3-1-10-q7',
        question: 'A price is increased by 25% and then decreased by 20%. Compared to the original price, the final price is:',
        options: ['5% higher', 'Unchanged (100%)', '5% lower', '4% lower'],
        correctIndex: 1,
        explanation: '1.25 × 0.80 = 1.00 (100% — unchanged!).',
      },
      {
        id: '3-1-10-q8',
        question: 'A television’s cash price is ₦120,000. On hire purchase, a customer pays 25% deposit plus 12 monthly payments of ₦9,000. How much extra does hire purchase cost?',
        options: ['₦12,000', '₦18,000', '₦30,000', '₦138,000'],
        correctIndex: 1,
        explanation: 'Deposit = 0.25 × 120,000 = ₦30,000; Instalments = 12 × 9,000 = ₦108,000; Total HP = ₦138,000. Extra = 138,000 − 120,000 = ₦18,000.',
      },
    ],
  },
];
