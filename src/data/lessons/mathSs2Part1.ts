import { TopicLesson } from './types';

export const MATH_SS2_PART_1: TopicLesson[] = [
  {
    topicId: '3-2-0',
    readMinutes: 10,
    diagramId: 'quadratic-explorer',
    definitions: [
      {
        term: 'Quadratic Equation',
        definition:
          'A second-degree polynomial equation of standard form ax² + bx + c = 0 (a ≠ 0), producing a U-shaped or arch-shaped parabola graph.',
      },
      {
        term: 'Discriminant (Δ = b² − 4ac)',
        definition:
          'The expression under the square root of the quadratic formula that determines root nature: Δ > 0 (2 distinct real roots); Δ = 0 (1 equal/repeated root, perfect square!); Δ < 0 (no real roots).',
      },
      {
        term: 'Sum & Product of Roots (α, β)',
        definition:
          'For ax² + bx + c = 0 with roots α and β: Sum α + β = −b/a and Product αβ = c/a. Any quadratic with roots α, β is x² − (α + β)x + αβ = 0.',
      },
    ],
    bigIdea:
      'Notice how clean quadratics are: you don’t even have to solve for α and β individually to find α² + β² or 1/α + 1/β—because (α + β) and αβ immediately hand you the answer!',
    sections: [
      {
        title: '1. Four Solution Methods & Line of Symmetry',
        paragraphs: [
          'Always move all terms to one side (= 0) BEFORE reading a, b, c or factorising:',
        ],
        equation: 'x = [−b ± √(b² − 4ac)] / (2a)   |   Line of symmetry / Vertex x = −b / (2a)',
        bullets: [
          {
            label: 'Completing the Square (Vertex & Perfect Square)',
            detail: 'To make x² + bx a perfect square, ADD (b/2)² (half the coefficient of x, squared!). Example: What must be added to x² − 10x to make it a perfect square? (−10/2)² = 25 → (x − 5)²!',
          },
          {
            label: 'Minimum / Maximum Value Without Calculus',
            detail: 'If a > 0 (∪ cup), vertex x = −b/(2a) gives the MINIMUM y; if a < 0 (∩ cap), it gives the MAXIMUM y! E.g. y = x² − 6x + 11 = (x − 3)² + 2 has minimum y = 2 when x = 3!',
          },
        ],
      },
      {
        title: '2. Discriminant Conditions (Repeated & Real Roots)',
        paragraphs: [
          'Exam classic: "Find k if kx² + 6x + 3 = 0 has EQUAL (repeated / coincident) roots" → set b² − 4ac = 0: 6² − 4(k)(3) = 0 → 36 = 12k → k = 3!',
        ],
        table: {
          headers: ['Discriminant Δ = b² − 4ac', 'Nature of Roots', 'Graph vs x-axis'],
          rows: [
            ['Δ > 0 (and perfect square)', '2 distinct rational real roots', 'Cuts x-axis at 2 points'],
            ['Δ = 0', '2 equal / repeated real roots (perfect square)', 'Just TOUCHES (tangent to) x-axis'],
            ['Δ < 0', 'No real roots (complex)', 'Never meets x-axis'],
          ],
        },
      },
      {
        title: '3. Sum & Product of Roots Identities (JAMB Goldmine!)',
        paragraphs: [
          'Never skip these symmetric algebraic identities when α and β are roots of ax² + bx + c = 0:',
        ],
        equation: 'α + β = −b/a   |   αβ = c/a   |   α² + β² = (α + β)² − 2αβ   |   1/α + 1/β = (α + β)/(αβ)',
        callout: {
          kind: 'example',
          title: 'Worked Symmetric Roots & Rebuilding Equation',
          body: 'If α, β are roots of 2x² − 5x + 4 = 0, then α + β = 5/2 and αβ = 4/2 = 2. (1) 1/α + 1/β = (5/2) / 2 = 5/4! (2) α² + β² = (5/2)² − 2(2) = 25/4 − 4 = 9/4! (3) Build equation with roots 3 and −4: Sum = −1, Product = −12 → x² − (−1)x + (−12) = x² + x − 12 = 0!',
        },
      },
    ],
    examTraps: [
      'NEVER divide both sides of x² = 5x by x—you lose the root x = 0! Instead bring 5x over: x(x − 5) = 0 → x = 0 or x = 5.',
      'In x² − (Sum)x + (Product) = 0, watch the MINUS sign on Sum and PLUS sign on Product.',
      'Equal/repeated roots ALWAYS require Δ = b² − 4ac = 0.',
    ],
    recap: [
      'Standard form ax² + bx + c = 0 solved via factorisation, formula, completing square, or graphing.',
      'Perfect square completion adds (b/2)² when coefficient of x² is 1.',
      'Δ > 0 gives 2 real roots; Δ = 0 gives equal/repeated roots; Δ < 0 gives no real roots.',
      'α + β = −b/a, αβ = c/a, and α² + β² = (α + β)² − 2αβ.',
    ],
    quiz: [
      {
        id: '3-2-0-q1',
        question: 'Solve the equation x² − 5x = 0.',
        options: ['x = 5 only', 'x = 0 or x = 5', 'x = 0 or x = −5', 'x = ±5'],
        correctIndex: 1,
        explanation: 'Factorise x(x − 5) = 0 → x = 0 or x = 5.',
      },
      {
        id: '3-2-0-q2',
        question: 'Find the quadratic equation whose roots are 2/3 and −4.',
        options: ['3x² + 10x − 8 = 0', '3x² − 10x − 8 = 0', '3x² + 10x + 8 = 0', 'x² − 10x − 8 = 0'],
        correctIndex: 0,
        explanation: 'Sum = 2/3 − 4 = −10/3; Product = −8/3 → x² − (−10/3)x − 8/3 = 0 → 3x² + 10x − 8 = 0.',
      },
      {
        id: '3-2-0-q3',
        question: 'For what value of p does 2x² − 8x + p = 0 have EQUAL (repeated) roots?',
        options: ['4', '8', '16', '−8'],
        correctIndex: 1,
        explanation: 'Set b² − 4ac = 0: (−8)² − 4(2)(p) = 0 → 64 − 8p = 0 → p = 8.',
      },
      {
        id: '3-2-0-q4',
        question: 'What constant must be added to x² + 12x to make it a perfect square?',
        options: ['6', '12', '24', '36'],
        correctIndex: 3,
        explanation: 'Add (b/2)² = (12/2)² = 6² = 36, giving (x + 6)².',
      },
      {
        id: '3-2-0-q5',
        question: 'If α and β are the roots of x² − 6x + 4 = 0, find the value of α² + β².',
        options: ['20', '28', '32', '36'],
        correctIndex: 1,
        explanation: 'α + β = 6, αβ = 4. α² + β² = 6² − 2(4) = 36 − 8 = 28.',
      },
      {
        id: '3-2-0-q6',
        question: 'Find the minimum value of the function y = x² − 4x + 9.',
        options: ['2', '5', '9', '−5'],
        correctIndex: 1,
        explanation: 'Complete square: (x − 2)² + 5. Minimum occurs at x = 2, giving y_min = 5.',
      },
      {
        id: '3-2-0-q7',
        question: 'If α and β are roots of 3x² + 9x − 5 = 0, evaluate (1/α + 1/β).',
        options: ['−9/5', '9/5', '5/9', '−3/5'],
        correctIndex: 1,
        explanation: 'α + β = −9/3 = −3; αβ = −5/3. 1/α + 1/β = (−3) / (−5/3) = +9/5.',
      },
      {
        id: '3-2-0-q8',
        question: 'Which statement describes the roots of 3x² + 2x + 5 = 0?',
        options: ['Two distinct real roots', 'Equal repeated roots', 'No real roots', 'x = 1 and x = 5/3'],
        correctIndex: 2,
        explanation: 'Discriminant Δ = 2² − 4(3)(5) = 4 − 60 = −56 < 0 → no real roots.',
      },
    ],
  },
  {
    topicId: '3-2-1',
    readMinutes: 8,
    definitions: [
      {
        term: 'Simultaneous Linear Equations',
        definition:
          'A pair of equations in two unknowns (x, y) satisfied together by the same ordered pair (intersection point of two lines).',
      },
      {
        term: 'Consistent, Parallel & Coincident Systems',
        definition:
          'Different slopes → 1 unique solution; identical slopes & different y-intercepts (e.g. 2x+y=5, 4x+2y=7) → parallel lines with NO solution; identical equations → infinitely many solutions.',
      },
      {
        term: 'Linear–Quadratic System',
        definition:
          'A linear equation paired with a curve (quadratic or circle x² + y² = r²), solved by substituting the linear variable into the quadratic equation.',
      },
    ],
    bigIdea:
      'Think of simultaneous equations as finding where two roads cross on a map: Elimination knocks out one letter fast when both are linear, while Substitution handles one linear + one quadratic curve!',
    sections: [
      {
        title: '1. Elimination vs Substitution for Linear Systems',
        paragraphs: [
          'Always align equations as ax + by = c. Multiply if needed so one variable shares matching coefficients, then Subtract (Same Signs) or Add (Opposite Signs):',
        ],
        bullets: [
          {
            label: 'Worked Elimination Problem',
            detail: 'Solve (1) 3x + 2y = 16 and (2) 5x − 2y = 8. Opposite signs on +2y and −2y → ADD (1)+(2): 8x = 24 → x = 3! Sub into (1): 3(3) + 2y = 16 → 2y = 7 → y = 3.5!',
          },
        ],
      },
      {
        title: '2. One Linear + One Quadratic Equation (Always Substitute!)',
        paragraphs: [
          'You CANNOT eliminate x² against x—ALWAYS isolate y (or x) from the LINEAR equation first, then substitute into the QUADRATIC equation:',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Linear + Circle/Quadratic Intersection',
          body: 'Solve y = x + 1 and x² + y² = 25. Substitute y = x + 1 into circle: x² + (x + 1)² = 25 → x² + x² + 2x + 1 = 25 → 2x² + 2x − 24 = 0 → x² + x − 12 = 0 → (x + 4)(x − 3) = 0! For x = −4, y = −3; for x = 3, y = 4 → Pairs: (−4, −3) and (3, 4)!',
        },
      },
      {
        title: '3. Simultaneous Word Problems (Tickets, Cost & Two-Digit Numbers)',
        paragraphs: [
          'Remember: a two-digit number with tens digit t and units digit u has value 10t + u (and reversed digits give 10u + t)!',
        ],
      },
    ],
    examTraps: [
      'When two linear equations give a contradiction like 0 = 5 after elimination, the lines are PARALLEL (zero solution).',
      'In Linear + Quadratic systems, pair each x ONLY with its own matching y coordinate from the linear equation!',
      'Double-check signs when subtracting negative terms during elimination: 2y − (−3y) = +5y!',
    ],
    recap: [
      'Elimination matches one variable’s coefficient magnitude then adds (opposite signs) or subtracts (same signs).',
      'For Linear + Quadratic systems, ALWAYS substitute the linear expression into the quadratic.',
      'Parallel lines share identical slopes a₁/a₂ = b₁/b₂ ≠ c₁/c₂ and have no intersection.',
    ],
    quiz: [
      {
        id: '3-2-1-q1',
        question: 'Solve simultaneously: 2x + 3y = 13 and 4x − 3y = 5.',
        options: ['x = 3, y = 2', 'x = 3, y = 7/3', 'x = 2, y = 3', 'x = 4, y = 5/3'],
        correctIndex: 1,
        explanation: 'Add both equations: 6x = 18 → x = 3. Sub into 2(3) + 3y = 13 → 3y = 7 → y = 7/3.',
      },
      {
        id: '3-2-1-q2',
        question: 'Find the values of x and y satisfying 3x − y = 7 and x + 2y = 7.',
        options: ['x = 3, y = 2', 'x = 2, y = 3', 'x = 3, y = −2', 'x = 4, y = 5'],
        correctIndex: 0,
        explanation: 'From eq1, y = 3x − 7. Sub into eq2: x + 2(3x − 7) = 7 → 7x = 21 → x = 3, y = 2.',
      },
      {
        id: '3-2-1-q3',
        question: 'Solve simultaneously: y = 2x and x² + y = 15 (x > 0).',
        options: ['(3, 6)', '(5, 10)', '(2, 4)', '(−5, −10)'],
        correctIndex: 0,
        explanation: 'x² + 2x − 15 = 0 → (x + 5)(x − 3) = 0 → since x > 0, x = 3 and y = 6.',
      },
      {
        id: '3-2-1-q4',
        question: 'Three pens and two books cost ₦1,700, while one pen and two books cost ₦1,300. Find the cost of one book.',
        options: ['₦200', '₦450', '₦550', '₦600'],
        correctIndex: 2,
        explanation: 'Subtract: 2 pens = ₦400 → 1 pen = ₦200. Then 200 + 2B = 1,300 → 2B = 1,100 → B = ₦550.',
      },
      {
        id: '3-2-1-q5',
        question: 'For what value of k will the lines 2x − 3y = 6 and 4x − ky = 10 have NO point of intersection (parallel)?',
        options: ['3', '6', '−6', '12'],
        correctIndex: 1,
        explanation: 'Parallel slopes match: 2/4 = (−3)/(−k) → 1/2 = 3/k → k = 6 (and 6/12 ≠ 10/12).',
      },
      {
        id: '3-2-1-q6',
        question: 'The sum of two numbers is 24 and their difference is 8. What is their product?',
        options: ['112', '128', '144', '192'],
        correctIndex: 1,
        explanation: '2x = 32 → x = 16, y = 8. Product = 16 × 8 = 128.',
      },
      {
        id: '3-2-1-q7',
        question: 'Solve the system x − y = 1 and x² − y² = 9.',
        options: ['(5, 4)', '(4, 3)', '(3, 2)', '(6, 5)'],
        correctIndex: 0,
        explanation: '(x − y)(x + y) = 9 → 1(x + y) = 9 → x + y = 9 and x − y = 1 → x = 5, y = 4.',
      },
      {
        id: '3-2-1-q8',
        question: 'If 2^(x+y) = 16 and 3^(x−y) = 9, find x.',
        options: ['1', '2', '3', '4'],
        correctIndex: 2,
        explanation: 'x + y = 4 and x − y = 2 → add: 2x = 6 → x = 3.',
      },
    ],
  },
  {
    topicId: '3-2-2',
    readMinutes: 9,
    diagramId: 'quadratic-explorer',
    definitions: [
      {
        term: 'Linear Inequality',
        definition:
          'A mathematical statement comparing expressions using <, >, ≤, or ≥ rather than equals (=), describing an interval of solutions.',
      },
      {
        term: 'Quadratic Inequality',
        definition:
          'An inequality involving a degree-2 polynomial (e.g. (x − 2)(x − 5) < 0), whose solution forms either a bounded inner interval OR two outer rays.',
      },
      {
        term: 'Linear Programming (Feasible Region)',
        definition:
          'Finding the maximum or minimum value of an objective function P = ax + by inside a shaded polygon bounded by linear constraints; optimum ALWAYS occurs at a corner (vertex)!',
      },
    ],
    bigIdea:
      'One golden rule separates winners from casualties in inequalities: multiplying or dividing BOTH sides by ANY NEGATIVE NUMBER immediately FLIPS the inequality sign! And in quadratics, sketch the parabola—never split factors blindly!',
    sections: [
      {
        title: '1. Sign-Flip Rule, Number Lines & Compound Inequalities',
        paragraphs: [
          'Open circle ○ excludes the boundary (< or >); Solid dot ● includes it (≤ or ≥). For compound a < bx + c ≤ d, split or apply operations cleanly to all 3 parts:',
        ],
        bullets: [
          {
            label: 'Worked Negative Division Flip',
            detail: 'Solve 5 − 3x ≥ 17: Subtract 5 → −3x ≥ 12. Divide by −3 (FLIP ≥ to ≤!) → x ≤ −4!',
          },
          {
            label: 'Compound Range Problem',
            detail: 'List integer values satisfying −4 < 2x ≤ 6: Divide all parts by 2 → −2 < x ≤ 3 → Integers: {−1, 0, 1, 2, 3} (Notice −2 is excluded, 3 is included!).',
          },
        ],
      },
      {
        title: '2. Solving Quadratic Inequalities (Between vs Outside Roots)',
        paragraphs: [
          'Find the roots α < β first, then test the sign of a(x − α)(x − β) (assuming leading coefficient a > 0):',
        ],
        equation: '(x − α)(x − β) < 0 ⇒ α < x < β (BETWEEN)   |   (x − α)(x − β) > 0 ⇒ x < α OR x > β (OUTSIDE)',
        bullets: [
          {
            label: 'Worked Quadratic Inequality',
            detail: 'Solve x² − 2x − 8 ≤ 0: Factorise → (x + 2)(x − 4) ≤ 0. Roots −2 and 4. Since parabola opens UP and we want ≤ 0 (below axis), solution is BETWEEN roots: −2 ≤ x ≤ 4!',
          },
        ],
      },
      {
        title: '3. 2D Graphing & Linear Programming',
        paragraphs: [
          'Graph boundary line (dashed for < / >; solid for ≤ / ≥). Test (0, 0) to pick which half-plane satisfies the constraint. Once the feasible polygon is shaded, plug ONLY the corner vertices (x, y) into Objective P = ax + by!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Never Write x < 2 AND x > 5 for Quadratic > 0!',
          body: 'For (x − 2)(x − 5) > 0, no number can simultaneously be less than 2 AND greater than 5! You MUST connect outer rays with OR: "x < 2 or x > 5"!',
        },
      },
    ],
    examTraps: [
      'Dividing or multiplying by a negative number ALWAYS reverses < to > (and ≤ to ≥).',
      'For (x − a)(x − b) < 0 (a < b), x lies BETWEEN a and b; for > 0, x lies OUTSIDE (x < a OR x > b).',
      'Optimal profit or cost in Linear Programming ALWAYS occurs at one of the corner vertices of the feasible region.',
    ],
    recap: [
      'Flip inequality direction whenever multiplying or dividing by a negative.',
      'Open circles ○ denote strict < / >; filled dots ● denote inclusive ≤ / ≥.',
      'Quadratic inequalities depend on roots and whether the parabola lies below (<0, inside) or above (>0, outside) the x-axis.',
    ],
    quiz: [
      {
        id: '3-2-2-q1',
        question: 'Solve the inequality: 7 − 2x > 15.',
        options: ['x > −4', 'x < −4', 'x > 4', 'x < 11'],
        correctIndex: 1,
        explanation: '−2x > 8 → divide by −2 and flip sign → x < −4.',
      },
      {
        id: '3-2-2-q2',
        question: 'Find the range of values of x for which x² − 5x + 6 < 0.',
        options: ['x < 2 or x > 3', '2 < x < 3', '−3 < x < −2', '2 ≤ x ≤ 3'],
        correctIndex: 1,
        explanation: '(x − 2)(x − 3) < 0 holds strictly between roots 2 and 3 → 2 < x < 3.',
      },
      {
        id: '3-2-2-q3',
        question: 'List all INTEGER values of x satisfying −5 ≤ 2x − 1 < 5.',
        options: ['−2, −1, 0, 1, 2', '−2, −1, 0, 1, 2, 3', '−1, 0, 1, 2', '−2, −1, 0, 1'],
        correctIndex: 0,
        explanation: 'Add 1: −4 ≤ 2x < 6 → divide by 2: −2 ≤ x < 3 → integers −2, −1, 0, 1, 2.',
      },
      {
        id: '3-2-2-q4',
        question: 'Solve the quadratic inequality x² ≥ 9.',
        options: ['x ≥ 3 only', '−3 ≤ x ≤ 3', 'x ≤ −3 or x ≥ 3', 'x ≥ −3'],
        correctIndex: 2,
        explanation: '(x + 3)(x − 3) ≥ 0 holds outside or at the roots: x ≤ −3 or x ≥ 3.',
      },
      {
        id: '3-2-2-q5',
        question: 'In graphing 2x + y > 6 on the coordinate plane, what style boundary line is drawn?',
        options: ['Solid line', 'Broken (dashed) line', 'Vertical axis only', 'No boundary line'],
        correctIndex: 1,
        explanation: 'Strict inequalities (> or <) exclude points on the line, shown by a broken/dashed boundary.',
      },
      {
        id: '3-2-2-q6',
        question: 'A student’s feasible region in a linear programming problem has vertices (0, 0), (4, 0), (3, 4), and (0, 6). Find the maximum value of P = 5x + 3y.',
        options: ['18', '20', '27', '30'],
        correctIndex: 2,
        explanation: 'Test vertices: P(0,0)=0, P(4,0)=20, P(3,4)=15+12=27, P(0,6)=18 → Max = 27.',
      },
      {
        id: '3-2-2-q7',
        question: 'Solve for x: (x + 1)/3 − (x − 2)/2 ≤ 1.',
        options: ['x ≥ 2', 'x ≤ 2', 'x ≥ −2', 'x ≤ −2'],
        correctIndex: 0,
        explanation: 'Multiply by 6: 2(x+1) − 3(x−2) ≤ 6 → 2x + 2 − 3x + 6 ≤ 6 → −x + 8 ≤ 6 → −x ≤ −2 → x ≥ 2.',
      },
      {
        id: '3-2-2-q8',
        question: 'Which inequality describes the number line from −3 (solid dot) up to 4 (open circle)?',
        options: ['−3 < x ≤ 4', '−3 ≤ x < 4', '−3 ≤ x ≤ 4', '−3 < x < 4'],
        correctIndex: 1,
        explanation: 'Solid dot includes −3 (≤); open circle excludes 4 (<).',
      },
    ],
  },
  {
    topicId: '3-2-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Arithmetic Progression (A.P.)',
        definition:
          'A sequence where each term after the first differs from its predecessor by a fixed constant Common Difference d = T₂ − T₁.',
      },
      {
        term: 'Geometric Progression (G.P.)',
        definition:
          'A sequence where each term after the first is obtained by multiplying its predecessor by a fixed non-zero Common Ratio r = T₂ / T₁.',
      },
      {
        term: 'Sum to Infinity (S∞)',
        definition:
          'For a converging G.P. strictly satisfying |r| < 1 (i.e. −1 < r < 1), summing infinitely many terms settles cleanly to S∞ = a / (1 − r).',
      },
    ],
    bigIdea:
      'Saving ₦500 extra each week is an A.P. (constant difference); bacteria doubling every hour is a G.P. (constant multiplier)—and four clean formulas compute ANY future term or total sum in seconds!',
    sections: [
      {
        title: '1. Arithmetic Progression (A.P.) Terms, Means & Sums',
        paragraphs: [
          'For first term a and common difference d:',
        ],
        equation: 'Tₙ = a + (n − 1)d   |   Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)',
        bullets: [
          {
            label: 'Three Consecutive AP Terms & Arithmetic Mean',
            detail: 'Arithmetic mean of p and q is ½(p + q). If (k+1), (2k+3), (4k−1) form an A.P., middle − first = third − middle: (2k+3) − (k+1) = (4k−1) − (2k+3) → k + 2 = 2k − 4 → k = 6!',
          },
          {
            label: 'Worked Two-Term AP Simultaneous Problem',
            detail: '3rd term is 11 (a + 2d = 11) and 7th term is 27 (a + 6d = 27). Subtract: 4d = 16 → d = 4 → a = 3! Sum of first 10 terms S₁₀ = (10/2)[2(3) + 9(4)] = 5 × 42 = 210!',
          },
        ],
      },
      {
        title: '2. Geometric Progression (G.P.) & Sum to Infinity',
        paragraphs: [
          'For first term a and common ratio r:',
        ],
        equation: 'Tₙ = a r^(n−1)   |   Sₙ = a(rⁿ − 1)/(r − 1) = a(1 − rⁿ)/(1 − r)   |   S∞ = a / (1 − r)  (|r| < 1)',
        bullets: [
          {
            label: 'Geometric Mean & Convergent Infinity Example',
            detail: 'Positive geometric mean of p and q is √(pq) (note ±√(pq) if sign unspecified!). Example: Find S∞ of 12 + 4 + 4/3 + … → a = 12, r = 4/12 = 1/3 (< 1!) → S∞ = 12 / (1 − 1/3) = 12 ÷ (2/3) = 18!',
          },
        ],
      },
      {
        title: '3. Recovering Tₙ From Sum Sₙ',
        paragraphs: [
          'Always remember: Tₙ = Sₙ − Sₙ₋₁ (e.g. if Sₙ = n² + 2n, then T₅ = S₅ − S₄ = 35 − 24 = 11)!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Count (n − 1) Steps, NOT n!',
          body: 'The 5th term of an AP is a + 4d (NOT a + 5d!), and the 5th term of a GP is ar⁴ (NOT ar⁵!). And S∞ ONLY exists when −1 < r < 1!',
        },
      },
    ],
    examTraps: [
      'A.P. common difference d can be negative (decreasing sequence) or zero; check d = T₂ − T₁, NOT T₁ − T₂.',
      'Sum to infinity S∞ = a/(1 − r) is INVALID whenever |r| ≥ 1 (series diverges!).',
      'Between two positive numbers a and b, Arithmetic Mean = (a+b)/2 while Geometric Mean = √(ab).',
    ],
    recap: [
      'A.P.: Tₙ = a + (n−1)d; Sₙ = (n/2)[2a + (n−1)d].',
      'G.P.: Tₙ = ar^(n−1); Sₙ = a(1−rⁿ)/(1−r); S∞ = a/(1−r) when |r| < 1.',
      'Middle term property: AP obeys 2T₂ = T₁ + T₃; GP obeys T₂² = T₁T₃.',
    ],
    quiz: [
      {
        id: '3-2-3-q1',
        question: 'Find the 12th term of the Arithmetic Progression 5, 9, 13, 17, …',
        options: ['45', '49', '53', '57'],
        correctIndex: 1,
        explanation: 'a = 5, d = 4 → T₁₂ = 5 + 11(4) = 49.',
      },
      {
        id: '3-2-3-q2',
        question: 'The 2nd term of a Geometric Progression is 6 and the 5th term is 162. Find the first term and common ratio.',
        options: ['a = 2, r = 3', 'a = 3, r = 2', 'a = 2, r = −3', 'a = 6, r = 3'],
        correctIndex: 0,
        explanation: 'T₅ / T₂ = ar⁴ / ar = r³ = 162 / 6 = 27 → r = 3 → a(3) = 6 → a = 2.',
      },
      {
        id: '3-2-3-q3',
        question: 'Calculate the sum to infinity of the series 16 + 8 + 4 + 2 + …',
        options: ['24', '30', '32', '64'],
        correctIndex: 2,
        explanation: 'a = 16, r = 1/2 (|r| < 1) → S∞ = 16 / (1 − 1/2) = 32.',
      },
      {
        id: '3-2-3-q4',
        question: 'Find the sum of the first 20 positive even numbers (2 + 4 + 6 + … + 40).',
        options: ['400', '410', '420', '440'],
        correctIndex: 2,
        explanation: 'S₂₀ = (20/2)(a + l) = 10(2 + 40) = 420.',
      },
      {
        id: '3-2-3-q5',
        question: 'If x, 12, and 36 are consecutive terms of a Geometric Progression, find x.',
        options: ['3', '4', '6', '−12'],
        correctIndex: 1,
        explanation: '12² = 36x → 144 = 36x → x = 4.',
      },
      {
        id: '3-2-3-q6',
        question: 'If 3, p, q, 24 form an Arithmetic Progression, find p + q.',
        options: ['21', '24', '27', '30'],
        correctIndex: 2,
        explanation: 'Common difference = (24 − 3)/3 = 7 → p = 10, q = 17 → p + q = 27 (also equal to 3 + 24!).',
      },
      {
        id: '3-2-3-q7',
        question: 'The sum of the first n terms of a sequence is Sₙ = 3n² − n. What is the 4th term T₄?',
        options: ['16', '20', '24', '44'],
        correctIndex: 1,
        explanation: 'T₄ = S₄ − S₃ = (3(16) − 4) − (3(9) − 3) = 44 − 24 = 20.',
      },
      {
        id: '3-2-3-q8',
        question: 'Which condition MUST hold for an infinite geometric series to have a finite sum S∞?',
        options: ['r > 1', '−1 < r < 1', 'r = 1', 'a > 1'],
        correctIndex: 1,
        explanation: 'Terms shrink toward zero only when |r| < 1.',
      },
    ],
  },
  {
    topicId: '3-2-4',
    readMinutes: 9,
    definitions: [
      {
        term: 'Parallel-Line Angle Pairs',
        definition:
          'A transversal crossing parallel lines creates equal Alternate (Z-shape) angles, equal Corresponding (F-shape) angles, and supplementary Co-interior/Allied (U/C-shape, sum 180°) angles.',
      },
      {
        term: 'Interior & Exterior Polygon Angles',
        definition:
          'For ANY convex n-sided polygon: Sum of Interior Angles = (n − 2) × 180° = (2n − 4) right angles; Sum of ALL Exterior Angles = ALWAYS 360°!',
      },
      {
        term: 'Congruent vs Similar Triangles',
        definition:
          'Congruent triangles have identical shape AND identical size (SSS, SAS, ASA, RHS); Similar triangles have equal angles (AAA) and proportional corresponding sides.',
      },
    ],
    bigIdea:
      'Want to find the number of sides of a regular polygon in 5 seconds? Forget the ugly interior angle formula first—just do 180° − Interior = Exterior, then divide 360° ÷ Exterior = n!!',
    sections: [
      {
        title: '1. Straight Lines, Parallel Transversals & Triangles',
        paragraphs: [
          'Key angle facts used in every WAEC proof:',
        ],
        bullets: [
          {
            label: 'Triangle Angle Theorems',
            detail: 'Interior angles sum to 180°. Exterior angle of a triangle ALWAYS equals the sum of the two opposite interior angles (Ext = a + b)! Isosceles triangle has two equal sides and equal base angles.',
          },
          {
            label: 'Parallel-Line Bend Trick',
            detail: 'When a zigzag bend sits between two parallel lines, draw ONE helper parallel line straight through the corner vertex—splitting the reflex/middle angle into two alternate/allied angles immediately!',
          },
        ],
      },
      {
        title: '2. Regular & Irregular Polygon Formulas',
        paragraphs: [
          'Use Exterior Angles whenever possible because the sum of exterior angles of ANY convex polygon (triangle, pentagon, 20-gon!) is ALWAYS 360°:',
        ],
        equation: 'Sum Interior = (n − 2) × 180°   |   Regular Exterior = 360° / n   |   Interior + Exterior = 180°',
        table: {
          headers: ['Polygon (Sides n)', 'Interior Angle Sum', 'Each Interior (if Regular)', 'Each Exterior (Regular)'],
          rows: [
            ['Pentagon (n = 5)', '540°', '108°', '72°'],
            ['Hexagon (n = 6)', '720°', '120°', '60°'],
            ['Octagon (n = 8)', '1,080°', '135°', '45°'],
            ['Decagon (n = 10)', '1,440°', '144°', '36°'],
          ],
        },
      },
      {
        title: '3. Similar Triangles & Midpoint/Intercept Theorem',
        paragraphs: [
          'Whenever a line DE inside △ABC is parallel to base BC, △ADE is SIMILAR to △ABC: AD/AB = AE/AC = DE/BC, and Area(△ADE) / Area(△ABC) = (AD / AB)²!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Polygon & Similar Triangle Problems',
          body: '(a) Each interior angle of a regular polygon is 150°. How many sides? Exterior = 180° − 150° = 30° → n = 360° / 30° = 12 sides (Dodecagon)! (b) If DE // BC cuts AD = 4 cm, DB = 2 cm (so AB = 6 cm) and BC = 15 cm, then DE = (4/6) × 15 = 10 cm!',
        },
      },
    ],
    examTraps: [
      'In similar triangle side ratios, use FULL side AB = AD + DB (not DB alone!) when comparing △ADE to whole △ABC!',
      'Co-interior (allied) angles between parallel lines are SUPPLEMENTARY (add to 180°), NOT equal!',
      'Four congruent conditions are SSS, SAS, ASA, RHS — AAA proves SIMILARITY only, NOT congruence!',
    ],
    recap: [
      'Alternate (Z) and Corresponding (F) angles are equal; Co-interior (C) angles sum to 180°.',
      'Polygon interior sum = (n − 2) × 180°; Exterior sum is always 360°.',
      'For a regular polygon, n = 360° / Exterior Angle.',
      'Similar triangles have equal angles, proportional sides k, and area ratio k².',
    ],
    quiz: [
      {
        id: '3-2-4-q1',
        question: 'Each interior angle of a regular polygon is 140°. How many sides does the polygon have?',
        options: ['7', '8', '9', '10'],
        correctIndex: 2,
        explanation: 'Exterior angle = 180° − 140° = 40° → n = 360° / 40° = 9 sides (nonagon).',
      },
      {
        id: '3-2-4-q2',
        question: 'The interior angles of a pentagon are x°, 2x°, (x + 30)°, (2x − 10)°, and (x + 30)°. Find x.',
        options: ['65°', '70°', '75°', '80°'],
        correctIndex: 1,
        explanation: 'Sum = (5−2)×180 = 540°. 7x + 50 = 540 → 7x = 490 → x = 70°.',
      },
      {
        id: '3-2-4-q3',
        question: 'Which condition is NOT sufficient to prove two triangles are CONGRUENT?',
        options: ['SSS', 'SAS', 'RHS', 'AAA'],
        correctIndex: 3,
        explanation: 'AAA (all three angles equal) guarantees similarity (same shape), not equal size.',
      },
      {
        id: '3-2-4-q4',
        question: 'In triangle PQR, line XY is parallel to QR, cutting PQ at X (PX = 6 cm, XQ = 3 cm). If QR = 18 cm, find XY.',
        options: ['9 cm', '12 cm', '13.5 cm', '6 cm'],
        correctIndex: 1,
        explanation: 'PQ = 6 + 3 = 9 cm. By similarity: XY / 18 = 6 / 9 → XY = 12 cm.',
      },
      {
        id: '3-2-4-q5',
        question: 'Two co-interior (allied) angles between parallel lines are (3y − 10)° and (2y + 40)°. Find y.',
        options: ['20°', '30°', '40°', '50°'],
        correctIndex: 1,
        explanation: 'Co-interior angles sum to 180°: 5y + 30 = 180 → 5y = 150 → y = 30°.',
      },
      {
        id: '3-2-4-q6',
        question: 'What is the sum of the interior angles of a decagon (10-sided polygon)?',
        options: ['1,080°', '1,260°', '1,440°', '1,800°'],
        correctIndex: 2,
        explanation: '(10 − 2) × 180° = 8 × 180° = 1,440°.',
      },
      {
        id: '3-2-4-q7',
        question: 'Two similar triangles have corresponding bases in the ratio 3 : 5. If the area of the smaller triangle is 27 cm², what is the area of the larger triangle?',
        options: ['45 cm²', '60 cm²', '75 cm²', '135 cm²'],
        correctIndex: 2,
        explanation: 'Area ratio = 3² : 5² = 9 : 25. Larger area = 27 × (25 / 9) = 75 cm².',
      },
      {
        id: '3-2-4-q8',
        question: 'An exterior angle of a triangle is 115°, and one of the two opposite interior angles is 48°. Find the other opposite interior angle.',
        options: ['57°', '65°', '67°', '77°'],
        correctIndex: 2,
        explanation: 'Exterior angle = sum of opposite interior angles → 115 − 48 = 67°.',
      },
    ],
  },
];
