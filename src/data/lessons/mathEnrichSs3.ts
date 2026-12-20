import { LessonEnrichment } from './chemEnrichSs1';

export const MATH_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '3-3-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Complete Grouped Data Formulas, Variance & Transformation Rules',
        paragraphs: [
          'For grouped frequency tables, ALWAYS use class midpoints x = (lower + upper) / 2 to calculate the mean x̄ = Σfx / Σf and standard deviation. Note that the shortcut variance formula s² = (Σfx² / Σf) − x̄² is much faster and less error-prone than computing (x − x̄)² by hand.',
          'JAMB frequently tests linear data transformations y = ax + b: adding a constant b shifts the mean, median, and mode by +b, while leaving range, variance, and standard deviation UNCHANGED. Multiplying every value by a scales mean, median, range, and SD by |a|, and scales variance by a².',
        ],
        equation: 'x̄ = Σfx / Σf   |   s² = (Σfx² / Σf) − x̄²   |   s = √s²   |   Median = L + [(N/2 − cf_b) / f_m] × c',
        table: {
          headers: ['Measure', 'Effect of Adding b (x + b)', 'Effect of Multiplying by a (a·x)'],
          rows: [
            ['Mean, Median, Mode', 'Increases by +b', 'Multiplied by a'],
            ['Range, IQR, Std. Dev. (s)', 'UNCHANGED (0 shift)', 'Multiplied by |a|'],
            ['Variance (s²)', 'UNCHANGED (0 shift)', 'Multiplied by a²'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Variance, SD & Linear Transformation',
          body: 'Problem: Find the mean, variance, and standard deviation of the dataset {2, 4, 4, 6, 9}. What happens to mean and SD if every number is multiplied by 3 and then 5 is added?\nStep 1 (Sum & Mean): N = 5; Σx = 2+4+4+6+9 = 25 → x̄ = 25/5 = 5.\nStep 2 (Sum of squares): Σx² = 4 + 16 + 16 + 36 + 81 = 153.\nStep 3 (Variance): s² = (Σx²/N) − x̄² = (153/5) − 5² = 30.6 − 25 = 5.6.\nStep 4 (Standard Deviation): s = √5.6 ≈ 2.37.\nStep 5 (Transform y = 3x + 5):\nNew mean = 3(5) + 5 = 20.\nNew SD = 3 × 2.37 ≈ 7.10 (the +5 does NOT change SD!).',
        },
      },
    ],
    examTraps: [
      'For a histogram with UNEQUAL class widths, plot Frequency Density = Frequency ÷ Class Width on the vertical axis, NOT raw frequency!',
    ],
  },
  '3-3-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Addition, Multiplication, Conditional Probability & Bayes Intuition',
        paragraphs: [
          'Use OR (+) for mutually exclusive events: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Use AND (×) for successive events: P(A ∩ B) = P(A)·P(B) if independent, or P(A)·P(B|A) if dependent (“without replacement” — reduce BOTH numerator and denominator by 1!).',
          'For “AT LEAST ONE” questions (e.g. at least one defective item, at least one head), ALWAYS use the complement rule: P(at least one) = 1 − P(none). It cuts a 4-case calculation down to 1 line!',
        ],
        equation: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)   |   P(B|A) = P(A ∩ B) / P(A)   |   P(≥1) = 1 − P(0)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Without Replacement & “At Least One”',
          body: 'Problem: A bag holds 5 red and 3 blue balls. Two balls are picked randomly WITHOUT replacement. Find the probability of (i) different colours and (ii) at least one blue.\nTotal balls = 8.\n(i) Different colours = (R then B) OR (B then R):\nP(R, B) = (5/8) × (3/7) = 15/56.\nP(B, R) = (3/8) × (5/7) = 15/56.\nTotal = 15/56 + 15/56 = 30/56 = 15/28.\n(ii) At least one blue = 1 − P(both red):\nP(R, R) = (5/8) × (4/7) = 20/56 = 5/14.\nP(≥1 blue) = 1 − 5/14 = 9/14.',
        },
      },
    ],
    examTraps: [
      'When order of picks is not specified (“one red and one blue”), always include ALL valid orders: (R, B) PLUS (B, R)!',
    ],
  },
  '3-3-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Permutations, Combinations, Repeated Letters & Circular Seating',
        paragraphs: [
          'Ask one question first: “Does ORDER matter?” If YES (passwords, line-ups, President/Secretary roles), use Permutation ⁿPᵣ. If NO (committees, handshakes, lottery picks), use Combination ⁿCᵣ. Remember 0! = 1 and ⁿCᵣ = ⁿC_(n−r).',
          'Know the three classic WAEC twists: (1) words with repeated letters divide by the factorial of each repeat; (2) circular arrangements of n distinct objects equal (n − 1)!; (3) items that must sit “TOGETHER” are tied into ONE super-block first, then multiplied by the internal permutations of that block.',
        ],
        equation: 'ⁿPᵣ = n!/(n−r)!   |   ⁿCᵣ = n!/[r!(n−r)!]   |   Circular = (n−1)!   |   Handshakes = ⁿC₂ = n(n−1)/2',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Repeated Letters & Committee Selection',
          body: 'Problem A: How many distinct arrangements can be made from the letters of “MISSISSIPPI”? (11 letters: M=1, I=4, S=4, P=2).\nArrangements = 11! / (4! × 4! × 2!) = 39,916,800 / (24 × 24 × 2) = 39,916,800 / 1,152 = 34,650.\nProblem B: From 5 men and 4 women, a committee of 3 must include at least 2 women. How many ways?\nCase 1 (2 women, 1 man): ⁴C₂ × ⁵C₁ = 6 × 5 = 30.\nCase 2 (3 women, 0 men): ⁴C₃ × ⁵C₀ = 4 × 1 = 4.\nTotal committees = 30 + 4 = 34 ways.',
        },
      },
    ],
    examTraps: [
      'A handshake or straight line between n points uses ⁿC₂ (order doesn’t matter), NOT ⁿP₂ — dividing by 2! avoids double-counting.',
    ],
  },
  '3-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Complete Differentiation Rules, Tangents, Normals & Optimisation',
        paragraphs: [
          'Master the four differentiation engines: Power Rule, Chain Rule (function inside a bracket), Product Rule, and Quotient Rule. Rewrite roots and denominators as negative/fractional indices FIRST (e.g. 3/x² = 3x⁻², √x = x^(1/2)) before applying the power rule.',
          'At stationary (turning) points, dy/dx = 0. Use the second derivative d²y/dx² to classify them instantly: d²y/dx² > 0 gives a local MINIMUM, while d²y/dx² < 0 gives a local MAXIMUM. For kinematics, velocity v = ds/dt and acceleration a = dv/dt = d²s/dt².',
        ],
        equation: 'd/dx(xⁿ) = nxⁿ⁻¹   |   Product: (uv)′ = uv′ + vu′   |   Quotient: (u/v)′ = (vu′ − uv′)/v²   |   m_normal = −1/m_tangent',
        table: {
          headers: ['Function y', 'Derivative dy/dx', 'Common Exam Case'],
          rows: [
            ['(ax + b)ⁿ', 'a·n(ax + b)ⁿ⁻¹', 'Chain rule: multiply by inner derivative a'],
            ['sin(ax) / cos(ax)', 'a·cos(ax) / −a·sin(ax)', 'Watch minus sign on derivative of cos!'],
            ['e^(ax)', 'a·e^(ax)', 'Unchanged exponential multiplied by a'],
            ['ln(x)', '1/x', 'Domain x > 0'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Turning Points, Classification & Normal Equation',
          body: 'Problem: Find and classify the turning points of y = x³ − 3x² − 9x + 5.\nStep 1 (Differentiate): dy/dx = 3x² − 6x − 9.\nStep 2 (Set dy/dx = 0): 3(x² − 2x − 3) = 0 → (x − 3)(x + 1) = 0 → x = 3 or x = −1.\nStep 3 (Second derivative test): d²y/dx² = 6x − 6.\n• At x = 3: y = 27 − 27 − 27 + 5 = −22; d²y/dx² = 18 − 6 = +12 > 0 → Minimum at (3, −22).\n• At x = −1: y = −1 − 3 + 9 + 5 = 10; d²y/dx² = −6 − 6 = −12 < 0 → Maximum at (−1, 10).',
        },
      },
    ],
    examTraps: [
      'A common error is forgetting to multiply by the inner derivative when applying the chain rule: d/dx[(2x+1)⁴] = 8(2x+1)³, NOT 4(2x+1)³!',
    ],
  },
  '3-3-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Indefinite Integrals, Definite Areas & Curve Recovery',
        paragraphs: [
          'Integration is the exact reverse of differentiation: increase power by 1 and divide by the NEW power, and NEVER forget the constant of integration + C on indefinite integrals! For linear brackets (ax + b)ⁿ, also divide by the coefficient a.',
          'When computing the TOTAL geometric area between a curve and the x-axis across an interval where the curve dips below the x-axis, split the integral at every x-intercept and take the absolute value |area| of any negative region — otherwise positive and negative lobes cancel out!',
        ],
        equation: '∫ xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1)   |   ∫ (ax+b)ⁿ dx = (ax+b)ⁿ⁺¹ / [a(n+1)] + C   |   ∫ₐᵇ f(x)dx = F(b) − F(a)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Definite Area & Recovering a Curve',
          body: 'Problem A: Evaluate ∫₁³ (3x² − 4x + 1) dx.\nStep 1 (Integrate): [x³ − 2x² + x]₁³.\nStep 2 (Substitute upper limit 3): 27 − 18 + 3 = 12.\nStep 3 (Substitute lower limit 1): 1 − 2 + 1 = 0.\nStep 4 (Subtract): 12 − 0 = 12.\nProblem B: A curve has gradient dy/dx = 4x − 3 and passes through (2, 5). Find its equation.\nIntegrate: y = 2x² − 3x + C.\nSubstitute (2, 5): 5 = 2(4) − 3(2) + C → 5 = 8 − 6 + C → C = 3.\nEquation: y = 2x² − 3x + 3.',
        },
      },
    ],
    examTraps: [
      'Remember ∫(1/x) dx = ln|x| + C — never apply the power rule to n = −1 (that gives division by zero!).',
    ],
  },
  '3-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Vector Magnitude, Unit Vectors, Dot Product & Parallel/Perpendicular Tests',
        paragraphs: [
          'Displacement from A to B is ALWAYS AB = OB − OA (“head minus tail”). The magnitude of a = x i + y j is |a| = √(x² + y²), and its unit vector is â = a / |a| (length exactly 1).',
          'The dot (scalar) product a·b = x₁x₂ + y₁y₂ = |a||b|cos θ gives the angle between two vectors instantly. Two non-zero vectors are PERPENDICULAR iff a·b = 0, and PARALLEL iff a = k·b for some scalar k (equivalently x₁y₂ − x₂y₁ = 0).',
        ],
        equation: 'AB = OB − OA   |   |a| = √(x² + y²)   |   â = a/|a|   |   a·b = |a||b|cos θ   |   a ⊥ b ⇔ a·b = 0',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Unit Vector, Perpendicularity & Angle',
          body: 'Problem A: Given p = 3i + 4j and q = ki − 6j, find (i) unit vector p̂ and (ii) k so that p ⊥ q.\n(i) |p| = √(3² + 4²) = √25 = 5 → p̂ = (3/5)i + (4/5)j.\n(ii) For p ⊥ q, p·q = 0 → 3(k) + 4(−6) = 0 → 3k = 24 → k = 8.\nProblem B: If a = 2i + 2j and b = 4i + 0j, find the angle θ between them.\na·b = (2)(4) + (2)(0) = 8;  |a| = √8 = 2√2;  |b| = 4.\ncos θ = 8 / (2√2 × 4) = 1/√2 → θ = 45°.',
        },
      },
    ],
    examTraps: [
      'A unit vector ALWAYS has a magnitude of 1; check √(x² + y²) = 1 after dividing by |a|.',
    ],
  },
  '3-3-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Matrix Determinants, Inverses, Singular Matrices & Linear Systems',
        paragraphs: [
          'For a 2×2 matrix A = [[a, b], [c, d]], the determinant is det(A) = ad − bc. Matrix A is SINGULAR (has NO inverse) iff det(A) = 0 — WAEC constantly asks “find x if matrix M is singular”.',
          'Remember matrix multiplication is NOT commutative (AB ≠ BA in general), and to solve AX = B, pre-multiply BOTH sides on the LEFT by A⁻¹ to get X = A⁻¹B. Also recall det(AB) = det(A)·det(B).',
        ],
        equation: 'det[[a,b],[c,d]] = ad − bc   |   A⁻¹ = [1/(ad−bc)] · [[d, −b], [−c, a]]   |   AX = B ⇒ X = A⁻¹B',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Inverse Matrix Method for Simultaneous Equations',
          body: 'Problem: Solve using matrices:  2x + 3y = 8  and  x + 4y = 9.\nStep 1 (Matrix form AX = B): A = [[2, 3], [1, 4]],  B = [[8], [9]].\nStep 2 (Determinant): det(A) = (2)(4) − (3)(1) = 8 − 3 = 5.\nStep 3 (Inverse): A⁻¹ = (1/5) · [[4, −3], [−1, 2]].\nStep 4 (Multiply X = A⁻¹B):\nTop row: (1/5)[(4)(8) + (−3)(9)] = (1/5)[32 − 27] = 5/5 = 1.\nBottom row: (1/5)[(−1)(8) + (2)(9)] = (1/5)[−8 + 18] = 10/5 = 2.\nSolution: x = 1,  y = 2.  Check: 2(1)+3(2) = 8 ✓; 1+4(2) = 9 ✓.',
        },
      },
    ],
    examTraps: [
      'When forming A⁻¹, swap the MAIN diagonal (a ↔ d) and ONLY flip the signs of the OFF diagonal (b → −b, c → −c)!',
    ],
  },
  '3-3-7': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. The 5 Geometric Loci & Algebraic Coordinate Locus Method',
        paragraphs: [
          'Every standard 2D geometric locus translates directly into a compass construction: fixed distance from a point → circle; equidistant from two fixed points → perpendicular bisector; equidistant from two intersecting lines → angle bisector; fixed distance from a line → pair of parallel lines; constant 90° angle subtended on segment AB → circle with diameter AB.',
          'For algebraic locus questions (“find the locus of P(x, y) such that PA = 2·PB”), square both sides IMMEDIATELY to eliminate square roots, expand cleanly, and simplify into standard straight-line or circle form.',
        ],
        equation: 'Fixed dist r from (a,b): (x−a)² + (y−b)² = r²   |   Equidistant PA = PB ⇒ PA² = PB²',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Algebraic Locus Equidistant from Two Points',
          body: 'Problem: Find the equation of the locus of a point P(x, y) equidistant from A(1, −2) and B(5, 4).\nStep 1 (Set PA² = PB²):\n(x − 1)² + (y + 2)² = (x − 5)² + (y − 4)².\nStep 2 (Expand both sides):\nx² − 2x + 1 + y² + 4y + 4 = x² − 10x + 25 + y² − 8y + 16.\nStep 3 (Cancel x² and y² & simplify):\n−2x + 4y + 5 = −10x − 8y + 41.\nStep 4 (Collect terms): 8x + 12y = 36 → divide by 4 → 2x + 3y = 9.\n(Note: this is exactly the perpendicular bisector of segment AB!)',
        },
      },
    ],
    examTraps: [
      'A point moving at constant distance r from a straight line segment AB forms two parallel lines PLUS two semicircles at the endpoints A and B!',
    ],
  },
  '3-3-8': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Closure, Commutativity, Associativity, Identity, Inverse & Modular Tables',
        paragraphs: [
          'Always follow the exact algebraic definitions for a custom binary operation a * b: (1) Commutative if a * b = b * a; (2) Associative if (a * b) * c = a * (b * c); (3) Identity e satisfies a * e = e * a = a — and e MUST be a fixed constant independent of a!; (4) Inverse a⁻¹ satisfies a * a⁻¹ = e (note any value of a where the denominator of a⁻¹ hits 0 has NO inverse).',
          'For Cayley tables (often modulo n), check commutativity visually by testing whether the table is symmetric across its top-left-to-bottom-right main diagonal. Find the identity row that matches the exact header row unchanged!',
        ],
        equation: 'Commutative: a*b = b*a   |   Identity: a*e = a   |   Inverse: a*a⁻¹ = e   |   mod n: remainder upon ÷ n',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Identity & Inverse of a Custom Operation',
          body: 'Problem: On the set of real numbers, a * b = a + b + 3ab. Find (i) 2 * (−1), (ii) the identity element e, and (iii) the inverse of 2 (and which real number has no inverse).\n(i) 2 * (−1) = 2 + (−1) + 3(2)(−1) = 1 − 6 = −5.\n(ii) Identity (a * e = a): a + e + 3ae = a → e(1 + 3a) = 0 → e = 0.\n(Notice e = 0 does not depend on a, so identity exists!)\n(iii) Inverse (a * a⁻¹ = 0): a + a⁻¹ + 3a·a⁻¹ = 0 → a⁻¹(1 + 3a) = −a → a⁻¹ = −a / (1 + 3a).\nFor a = 2: 2⁻¹ = −2 / (1 + 6) = −2/7.\nNo inverse exists when 1 + 3a = 0 → a = −1/3.',
        },
      },
    ],
    examTraps: [
      'When solving a * e = a, if e turns out to contain the variable a (e.g. e = 2a), the operation has NO identity element!',
    ],
  },
};
