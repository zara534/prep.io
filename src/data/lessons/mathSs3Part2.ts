import { TopicLesson } from './types';

export const MATH_SS3_PART_2: TopicLesson[] = [
  {
    topicId: '3-3-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Position & Displacement Vectors',
        definition:
          'A vector has both magnitude and direction. The displacement vector from A to B is AB = OB − OA (Destination minus Origin!).',
      },
      {
        term: 'Magnitude & Unit Vector',
        definition:
          'For vector v = ai + bj = (a, b)ᵀ, magnitude |v| = √(a² + b²). The unit vector in the direction of v is v̂ = v / |v| (magnitude = 1).',
      },
      {
        term: 'Scalar (Dot) Product',
        definition:
          'a · b = a₁b₁ + a₂b₂ = |a||b| cos θ. Two non-zero vectors are PERPENDICULAR (orthogonal) if and only if a · b = 0.',
      },
    ],
    bigIdea:
      'Think of a vector as a GPS instruction: "3 steps East (i), 4 steps North (j)." Adding vectors just adds East with East and North with North—and the dot product instantly tests whether two vectors meet at 90°!',
    sections: [
      {
        title: '1. Core Vector Operations',
        paragraphs: [
          'Combine, scale, measure, and test angles between 2D vectors using components:',
        ],
        table: {
          headers: ['Operation', 'Component Formula', 'Meaning'],
          rows: [
            ['Vector AB', 'OB − OA = (x₂−x₁)i + (y₂−y₁)j', 'Always Head minus Tail!'],
            ['Magnitude |v|', '√(x² + y²)', 'Length of vector arrow (Pythagoras)'],
            ['Unit vector v̂', 'v / |v|', 'Same direction, length 1'],
            ['Parallel vectors', 'a = k·b (scalar multiple)', 'Same or opposite direction'],
            ['Dot product a · b', 'x₁x₂ + y₁y₂ = |a||b| cos θ', 'Gives angle θ between a and b; 0 ⇒ 90°'],
          ],
        },
      },
      {
        title: '2. Worked Angle & Perpendicularity Problems',
        paragraphs: [
          'Apply the scalar dot product and triangle law to solve vector geometry questions:',
        ],
        bullets: [
          {
            label: 'Angle Between Two Vectors',
            detail: 'Let a = 3i + 4j and b = 5i − 12j. |a| = 5, |b| = 13. a · b = (3)(5) + (4)(−12) = 15 − 48 = −33. So cos θ = −33 / (5 × 13) = −33/65.',
          },
          {
            label: 'Finding Unknown k for Perpendicular Vectors',
            detail: 'If u = 2i + kj and v = 6i − 3j are perpendicular, u · v = 0 ⇒ (2)(6) + (k)(−3) = 0 ⇒ 12 − 3k = 0 ⇒ k = 4.',
          },
          {
            label: 'Polygon Law & Resultants',
            detail: 'In any closed triangle, AB + BC = AC. Reversing arrow flips sign: BA = −AB.',
          },
        ],
      },
      {
        title: '3. Watch Out for AB = OB − OA',
        paragraphs: [
          'The most frequent vector blunder is writing OA − OB instead of OB − OA.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Destination Minus Origin!',
          body: 'To walk from A(2, 5) to B(7, 1), you take B − A = (7 − 2, 1 − 5) = (5, −4), NOT A − B! Also remember collinear points A, B, C satisfy AB = k·BC (parallel and sharing B).',
        },
      },
    ],
    examTraps: [
      'AB = OB − OA (Destination minus Start), NEVER OA − OB!',
      'Parallel vectors satisfy a = kb; Perpendicular vectors satisfy a · b = 0.',
      'A unit vector MUST be divided by |v| = √(x² + y²), NOT by (x + y).',
    ],
    recap: [
      'Displacement AB = b − a; triangle law states AB + BC = AC.',
      'Magnitude |xi + yj| = √(x² + y²) and unit vector = v / |v|.',
      'Dot product a · b = x₁x₂ + y₁y₂ = |a||b| cos θ.',
      'Perpendicular vectors have dot product 0; parallel vectors are scalar multiples.',
    ],
    quiz: [
      {
        id: '3-3-5-q1',
        question: 'If p = 4i − 3j and q = −i + 5j, find 2p − q.',
        options: ['9i − 11j', '7i − 11j', '9i − j', '7i − j'],
        correctIndex: 0,
        explanation: '2p = 8i − 6j. Subtract q: (8 − (−1))i + (−6 − 5)j = 9i − 11j.',
      },
      {
        id: '3-3-5-q2',
        question: 'Find the magnitude of the vector v = 8i − 15j.',
        options: ['7', '17', '23', '√161'],
        correctIndex: 1,
        explanation: '|v| = √(8² + (−15)²) = √(64 + 225) = √289 = 17.',
      },
      {
        id: '3-3-5-q3',
        question: 'Points A and B have position vectors OA = (2, −3) and OB = (6, 5). Find the vector AB.',
        options: ['(4, 8)', '(−4, −8)', '(8, 2)', '(4, 2)'],
        correctIndex: 0,
        explanation: 'AB = OB − OA = (6 − 2, 5 − (−3)) = (4, 8).',
      },
      {
        id: '3-3-5-q4',
        question: 'Which unit vector points in the exact direction of a = 3i + 4j?',
        options: ['(3i + 4j)/7', '(3i + 4j)/5', '(4i + 3j)/5', '3i + 4j'],
        correctIndex: 1,
        explanation: '|a| = √(3² + 4²) = 5, so unit vector â = (3i + 4j) / 5.',
      },
      {
        id: '3-3-5-q5',
        question: 'For what value of m are the vectors u = 3i + mj and v = 4i − 2j perpendicular?',
        options: ['−6', '2', '6', '12'],
        correctIndex: 2,
        explanation: 'u · v = 0 ⇒ (3)(4) + m(−2) = 0 ⇒ 12 − 2m = 0 ⇒ m = 6.',
      },
      {
        id: '3-3-5-q6',
        question: 'Calculate the scalar (dot) product of a = 5i + 2j and b = 3i − 4j.',
        options: ['7', '11', '23', '−7'],
        correctIndex: 0,
        explanation: 'a · b = (5)(3) + (2)(−4) = 15 − 8 = 7.',
      },
      {
        id: '3-3-5-q7',
        question: 'If vectors p = 2i − 6j and q = ki + 9j are parallel, find k.',
        options: ['−3', '3', '−12', '4'],
        correctIndex: 0,
        explanation: 'Compare j-components: 9 / (−6) = −3/2. Multiply i-component: k = 2 × (−3/2) = −3.',
      },
      {
        id: '3-3-5-q8',
        question: 'In triangle PQR, PQ = a and QR = b. Express RP in terms of a and b.',
        options: ['a + b', 'a − b', '−a − b', 'b − a'],
        correctIndex: 2,
        explanation: 'PR = PQ + QR = a + b. Since RP = −PR, RP = −(a + b) = −a − b.',
      },
    ],
  },
  {
    topicId: '3-3-6',
    readMinutes: 10,
    definitions: [
      {
        term: 'Matrix Order & Multiplication',
        definition:
          'An m × n matrix has m rows and n columns. Product AB is ONLY defined when columns of A equal rows of B ((m×k) × (k×n) → m×n). In general AB ≠ BA.',
      },
      {
        term: 'Determinant & Singular Matrix',
        definition:
          'For 2×2 matrix A = [[a, b], [c, d]], determinant |A| = ad − bc. A matrix is SINGULAR (has NO inverse) when |A| = 0.',
      },
      {
        term: 'Inverse of a 2×2 Matrix (A⁻¹)',
        definition:
          'Provided ad − bc ≠ 0, A⁻¹ = [1 / (ad − bc)] × [[d, −b], [−c, a]]. Swap the main diagonal (a ↔ d) and negate the other diagonal (−b, −c).',
      },
    ],
    bigIdea:
      'Matrix multiplication ALWAYS marches "Row across × Column down." And to invert any 2×2 matrix in 5 seconds: swap the top-left/bottom-right pair, negate the other pair, and divide by ad − bc!',
    sections: [
      {
        title: '1. Determinants, Inverses & 3×3 Determinant',
        paragraphs: [
          'Check invertibility via determinants before solving matrix equations:',
        ],
        table: {
          headers: ['Concept', 'Formula', 'Notes'],
          rows: [
            ['2×2 Determinant', '|A| = ad − bc', 'Singular if ad − bc = 0'],
            ['2×2 Inverse A⁻¹', '(1/|A|) [[d, −b], [−c, a]]', 'A · A⁻¹ = I = [[1,0],[0,1]]'],
            ['3×3 Determinant (Row 1)', 'a(ei−fh) − b(di−fg) + c(dh−eg)', 'Alternate signs +  −  + across Row 1!'],
            ['Solving AX = B', 'X = A⁻¹ B', 'Always pre-multiply on the LEFT!'],
          ],
        },
      },
      {
        title: '2. Worked Matrix Solution to Simultaneous Equations',
        paragraphs: [
          'Solve 2x + y = 7 and 3x + 2y = 12 using matrices:',
        ],
        bullets: [
          {
            label: 'Step 1 — Write AX = B',
            detail: 'A = [[2, 1], [3, 2]], X = [x, y]ᵀ, B = [7, 12]ᵀ.',
          },
          {
            label: 'Step 2 — Find |A| and A⁻¹',
            detail: '|A| = (2)(2) − (1)(3) = 4 − 3 = 1. Swap diagonal & negate off-diagonal: A⁻¹ = [[2, −1], [−3, 2]].',
          },
          {
            label: 'Step 3 — Compute X = A⁻¹B',
            detail: 'x = 2(7) + (−1)(12) = 14 − 12 = 2; y = −3(7) + 2(12) = −21 + 24 = 3.',
          },
        ],
      },
      {
        title: '3. Watch Out for Non-Commutative Order!',
        paragraphs: [
          'Unlike ordinary numbers, AB rarely equals BA—and swapping row/column signs on a 3×3 determinant is the #1 error.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Middle Sign in 3×3 Determinants Is MINUS!',
          body: 'When expanding a 3×3 determinant along Row 1, the cofactors carry signs (+, −, +). Never forget the minus sign in front of the middle element b!',
        },
      },
    ],
    examTraps: [
      'A 2×3 matrix can multiply a 3×4 matrix (inner numbers 3 = 3), producing a 2×4 matrix—NOT 3×2!',
      'A singular matrix means |A| = ad − bc = 0, so it has NO inverse.',
      'In a 2×2 inverse, SWAP a and d, and NEGATE b and c (do NOT swap b and c!).',
    ],
    recap: [
      'Multiply matrices Row × Column; (m×k)(k×n) produces (m×n), and AB ≠ BA in general.',
      'Determinant of [[a,b],[c,d]] is ad − bc; zero determinant means singular (no inverse).',
      'A⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]].',
      'Linear system AX = B solves via X = A⁻¹B (when |A| ≠ 0).',
    ],
    quiz: [
      {
        id: '3-3-6-q1',
        question: 'If matrix P has order 2 × 3 and matrix Q has order 3 × 4, what is the order of the product PQ?',
        options: ['3 × 3', '2 × 4', '4 × 2', 'Product is undefined'],
        correctIndex: 1,
        explanation: 'Inner dimensions match (3 = 3), leaving outer dimensions 2 × 4.',
      },
      {
        id: '3-3-6-q2',
        question: 'Find the determinant of A = [[5, 3], [2, 4]].',
        options: ['14', '26', '−14', '2'],
        correctIndex: 0,
        explanation: '|A| = (5)(4) − (3)(2) = 20 − 6 = 14.',
      },
      {
        id: '3-3-6-q3',
        question: 'Find the value of k if the matrix [[k, 6], [4, 3]] is singular.',
        options: ['2', '4.5', '8', '18'],
        correctIndex: 2,
        explanation: 'Singular means determinant = 0: 3k − (6)(4) = 0 ⇒ 3k = 24 ⇒ k = 8.',
      },
      {
        id: '3-3-6-q4',
        question: 'What is the inverse of the matrix B = [[4, 5], [1, 2]]?',
        options: [
          '(1/3)[[2, −5], [−1, 4]]',
          '(1/3)[[4, −5], [−1, 2]]',
          '(1/13)[[2, −5], [−1, 4]]',
          '[[2, −1], [−5, 4]]',
        ],
        correctIndex: 0,
        explanation: '|B| = 4(2) − 5(1) = 3. Swap 4 & 2, negate 5 & 1: (1/3)[[2, −5], [−1, 4]].',
      },
      {
        id: '3-3-6-q5',
        question: 'Compute the top-left entry of the product [[2, −1], [0, 3]] × [[4, 1], [5, 2]].',
        options: ['3', '8', '13', '−2'],
        correctIndex: 0,
        explanation: 'Row 1 × Col 1 = (2)(4) + (−1)(5) = 8 − 5 = 3.',
      },
      {
        id: '3-3-6-q6',
        question: 'Evaluate the 3×3 determinant of [[1, 2, 0], [3, 1, 2], [0, 1, 1]].',
        options: ['−7', '−5', '5', '7'],
        correctIndex: 0,
        explanation: '1(1×1 − 2×1) − 2(3×1 − 2×0) + 0 = 1(−1) − 2(3) = −1 − 6 = −7.',
      },
      {
        id: '3-3-6-q7',
        question: 'Which matrix acts as the multiplicative identity I for 2×2 matrices (such that AI = IA = A)?',
        options: ['[[1, 1], [1, 1]]', '[[0, 1], [1, 0]]', '[[1, 0], [0, 1]]', '[[0, 0], [0, 0]]'],
        correctIndex: 2,
        explanation: 'The identity matrix I₂ has 1s on the leading diagonal and 0s elsewhere: [[1, 0], [0, 1]].',
      },
      {
        id: '3-3-6-q8',
        question: 'If 2A − [[1, 4], [−2, 3]] = [[5, 2], [6, 7]], find A.',
        options: ['[[3, 3], [2, 5]]', '[[6, 6], [4, 10]]', '[[2, −1], [4, 2]]', '[[3, 1], [2, 5]]'],
        correctIndex: 0,
        explanation: '2A = [[5+1, 2+4], [6−2, 7+3]] = [[6, 6], [4, 10]], so A = [[3, 3], [2, 5]].',
      },
    ],
  },
  {
    topicId: '3-3-7',
    readMinutes: 8,
    definitions: [
      {
        term: 'Locus (Plural: Loci)',
        definition:
          'The path or set of ALL points (in 2D or 3D) that satisfy a given geometric rule or algebraic equation.',
      },
      {
        term: 'Equidistant from Two Points vs Two Intersecting Lines',
        definition:
          'Equidistant from TWO FIXED POINTS A and B traces the PERPENDICULAR BISECTOR of segment AB. Equidistant from TWO INTERSECTING LINES traces the pair of ANGLE BISECTORS.',
      },
      {
        term: 'Constant Distance from a Line vs from a Point',
        definition:
          'Constant distance d from ONE fixed point O traces a CIRCLE of radius d (or a sphere in 3D); constant distance d from an infinite straight line traces TWO PARALLEL LINES at distance d on either side.',
      },
    ],
    bigIdea:
      'Every locus question is really asking: "If a goat walks around obeying one distance rule, what shape does its footprint trace?" Learn the 5 golden locus rules and you can sketch both geometric constructions and coordinate-equation loci instantly!',
    sections: [
      {
        title: '1. The 5 Classic 2D Geometric Loci',
        paragraphs: [
          'Each geometric distance condition produces one exact curve or line locus:',
        ],
        table: {
          headers: ['Condition on Moving Point P', 'Resulting Locus (2D)', 'Compass Construction'],
          rows: [
            ['Fixed distance r from fixed point O', 'Circle, centre O, radius r', 'Open compass to r, draw full circle'],
            ['Equidistant from two points A and B (PA = PB)', 'Perpendicular bisector of segment AB', 'Equal arcs > ½AB from A and B; join intersections'],
            ['Equidistant from two intersecting lines AB, AC', 'Pair of angle bisectors of angles at A', 'Arc at A, then equal arcs from both arms'],
            ['Fixed distance d from straight line L', 'Two parallel lines distance d on either side of L', 'Two arcs radius d perpendicular to L'],
            ['∠APB = 90° (constant right angle on AB)', 'Circle with AB as diameter (excluding A, B)', 'Bisect AB to find centre O, radius OA'],
          ],
        },
      },
      {
        title: '2. Worked Algebraic Locus (Coordinate Geometry)',
        paragraphs: [
          'Find the locus of P(x, y) equidistant from A(1, 2) and B(5, 4):',
        ],
        bullets: [
          {
            label: 'Step 1 — Write PA² = PB²',
            detail: '(x − 1)² + (y − 2)² = (x − 5)² + (y − 4)².',
          },
          {
            label: 'Step 2 — Expand & cancel x² + y²',
            detail: 'x² − 2x + 1 + y² − 4y + 4 = x² − 10x + 25 + y² − 8y + 16 ⇒ −2x − 4y + 5 = −10x − 8y + 41.',
          },
          {
            label: 'Step 3 — Simplify to the Perpendicular Bisector',
            detail: '8x + 4y = 36 ⇒ 2x + y = 9.',
          },
        ],
      },
      {
        title: '3. Watch Out for Overlapping Shaded Regions!',
        paragraphs: [
          'Construction questions combine TWO or THREE loci inside a triangle or rectangle and ask you to shade the region R satisfying inequalities like PA ≤ PB AND AP ≥ 4 cm.',
        ],
        callout: {
          kind: 'mnemonic',
          title: 'How to Pick the Right Side of a Bisector!',
          body: 'To shade "nearer to A than B" (PA < PB), shade the side of the perpendicular bisector that CONTAINS point A! To shade "at most 4 cm from O", shade INSIDE the circle of radius 4 cm.',
        },
      },
    ],
    examTraps: [
      '"Equidistant from TWO POINTS" = Perpendicular bisector; "Equidistant from TWO LINES" = Angle bisector. Never swap them!',
      'Don’t forget the locus at fixed distance from a line in 2D has TWO parallel lines (one on EACH side), not one.',
      'In locus shading, always check whether the inequality includes "within" (≤) vs "outside" (≥).',
    ],
    recap: [
      'Fixed distance from a point → Circle (2D) or Sphere (3D).',
      'Equidistant from two points A, B → Perpendicular bisector of AB.',
      'Equidistant from two intersecting lines → Angle bisectors.',
      'Algebraic loci set distance formulas equal (e.g. PA² = PB²) and simplify.',
    ],
    quiz: [
      {
        id: '3-3-7-q1',
        question: 'In a plane, what is the locus of a point P moving so that it is always 6 cm from a fixed point O?',
        options: ['A straight line 6 cm long', 'A circle of centre O and radius 6 cm', 'Two parallel lines 6 cm apart', 'A sphere of radius 6 cm'],
        correctIndex: 1,
        explanation: 'In 2D (a plane), points at fixed distance 6 cm from O form a circle of radius 6 cm.',
      },
      {
        id: '3-3-7-q2',
        question: 'What is the locus of a point equidistant from two fixed points X and Y in a plane?',
        options: ['The angle bisector at X', 'A circle with diameter XY', 'The perpendicular bisector of segment XY', 'A line parallel to XY'],
        correctIndex: 2,
        explanation: 'Every point on the perpendicular bisector of XY is equidistant from X and Y.',
      },
      {
        id: '3-3-7-q3',
        question: 'A point moves in a plane so that it is always equidistant from two intersecting roads OA and OB. Its locus is the:',
        options: ['Perpendicular bisector of AB', 'Circle centre O', 'Angle bisectors of the angles between OA and OB', 'Midpoint of AB'],
        correctIndex: 2,
        explanation: 'Equidistant from two intersecting lines traces the bisectors of the angles between them.',
      },
      {
        id: '3-3-7-q4',
        question: 'What is the locus of point P moving in a plane at a constant perpendicular distance of 4 cm from an infinite straight line L?',
        options: ['One parallel line 4 cm from L', 'Two parallel lines, one on each side, 4 cm from L', 'A circle of diameter 4 cm', 'The perpendicular bisector of L'],
        correctIndex: 1,
        explanation: 'Points 4 cm away lie on BOTH sides of line L, forming two parallel lines 8 cm apart.',
      },
      {
        id: '3-3-7-q5',
        question: 'Find the equation of the locus of P(x, y) such that P is always 5 units from the origin (0, 0).',
        options: ['x + y = 5', 'x² + y² = 5', 'x² + y² = 25', 'x² − y² = 25'],
        correctIndex: 2,
        explanation: 'Distance² = (x − 0)² + (y − 0)² = 5² ⇒ x² + y² = 25.',
      },
      {
        id: '3-3-7-q6',
        question: 'Point P(x, y) moves such that it is equidistant from A(0, 2) and B(4, 2). Find the equation of its locus.',
        options: ['x = 2', 'y = 2', 'x + y = 4', 'x = 4'],
        correctIndex: 0,
        explanation: 'Segment AB is horizontal from (0,2) to (4,2); its perpendicular bisector passes vertically through midpoint (2,2), so x = 2.',
      },
      {
        id: '3-3-7-q7',
        question: 'Point P moves in a plane such that ∠APB = 90° for fixed points A and B. What shape is the locus of P?',
        options: ['Perpendicular bisector of AB', 'A parabola', 'A circle having AB as its diameter (excluding A and B)', 'An equilateral triangle'],
        correctIndex: 2,
        explanation: 'By the angle-in-a-semicircle theorem, every point on a circle with diameter AB subtends 90° at AB.',
      },
      {
        id: '3-3-7-q8',
        question: 'Inside triangle ABC, points closer to vertex A than vertex C AND closer to side AB than side BC are found by intersecting:',
        options: [
          'Two circle arcs',
          'The perpendicular bisector of AC and the angle bisector of ∠ABC',
          'Two parallel lines',
          'The medians from A and C',
        ],
        correctIndex: 1,
        explanation: 'Closer to A vs C uses the perpendicular bisector of AC; closer to side AB vs BC uses the angle bisector of ∠B.',
      },
    ],
  },
  {
    topicId: '3-3-8',
    readMinutes: 9,
    definitions: [
      {
        term: 'Binary Operation (*)',
        definition:
          'A rule that combines any two elements a, b from a set S to produce a single output a * b. The set is CLOSED under * if a * b ALWAYS belongs to S.',
      },
      {
        term: 'Commutative & Associative Properties',
        definition:
          'Commutative: a * b = b * a for all a, b ∈ S. Associative: (a * b) * c = a * (b * c) for all a, b, c ∈ S.',
      },
      {
        term: 'Identity (e) & Inverse (a⁻¹)',
        definition:
          'Identity e satisfies a * e = e * a = a for every a ∈ S. The inverse a⁻¹ of element a satisfies a * a⁻¹ = a⁻¹ * a = e.',
      },
    ],
    bigIdea:
      'A binary operation like a * b = a + b + ab is simply a custom "calculator button." Follow the exact slot rule strictly—replace "first slot" and "second slot" with parentheses, and ALWAYS solve for identity e BEFORE trying to find any inverse a⁻¹!',
    sections: [
      {
        title: '1. Worked Custom Operation Properties',
        paragraphs: [
          'Suppose a * b = a + b + 3ab on real numbers ℝ. Let us test every property step-by-step:',
        ],
        bullets: [
          {
            label: '1. Evaluation: 2 * (−1)',
            detail: '2 + (−1) + 3(2)(−1) = 1 − 6 = −5.',
          },
          {
            label: '2. Commutativity',
            detail: 'b * a = b + a + 3ba = a + b + 3ab = a * b ⇒ YES, commutative!',
          },
          {
            label: '3. Identity Element e',
            detail: 'Set a * e = a ⇒ a + e + 3ae = a ⇒ e(1 + 3a) = 0 ⇒ e = 0.',
          },
          {
            label: '4. Inverse a⁻¹ (e.g. inverse of 2)',
            detail: 'Set 2 * x = e = 0 ⇒ 2 + x + 3(2)x = 0 ⇒ 2 + 7x = 0 ⇒ x = −2/7.',
          },
        ],
      },
      {
        title: '2. Cayley (Operation) Tables',
        paragraphs: [
          'For finite sets like S = {1, 3, 5, 7} under multiplication modulo 8, a Cayley table displays every result. You can read all four properties in seconds:',
        ],
        table: {
          headers: ['Property', 'Visual Check on Cayley Table'],
          rows: [
            ['Closure', 'Every cell inside the body belongs to set S (no alien numbers)'],
            ['Commutativity', 'Table is symmetric across the top-left-to-bottom-right diagonal'],
            ['Identity e', 'Row for e matches top header AND Column for e matches left header'],
            ['Inverse of x', 'Find cell containing e in x’s row, then read its column header'],
          ],
        },
      },
      {
        title: '3. Common Trap: e Could Depend on a!',
        paragraphs: [
          'If solving a * e = a gives an expression containing "a" that does not cancel (for example e = a / 2), then NO universal identity element exists on the set!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Identity First, Inverse Second!',
          body: 'An element can ONLY have an inverse AFTER an identity element e exists (since a * a⁻¹ = e). And beware non-commutative operations like a * b = 2a − b: here a * b ≠ b * a, so always check BOTH sides!',
        },
      },
    ],
    examTraps: [
      'A true identity e MUST be a constant independent of a and work on BOTH sides (a * e = e * a = a).',
      'Never assume identity is always 0 or 1—for a * b = a + b − 2, identity is e = 2!',
      'To test closure on a finite set, check whether EVERY pair produces a result still inside that set.',
    ],
    recap: [
      'Binary operation * maps two set elements to a unique result; closed if output stays inside S.',
      'Commutative: a * b = b * a; Associative: (a * b) * c = a * (b * c).',
      'Find identity e from a * e = a (must be constant), then find inverse a⁻¹ from a * a⁻¹ = e.',
      'Cayley table symmetry about the main diagonal proves commutativity.',
    ],
    quiz: [
      {
        id: '3-3-8-q1',
        question: 'A binary operation * is defined on ℝ by x * y = x² − y. Evaluate (−3) * 4.',
        options: ['5', '−13', '13', '−5'],
        correctIndex: 0,
        explanation: '(−3) * 4 = (−3)² − 4 = 9 − 4 = 5.',
      },
      {
        id: '3-3-8-q2',
        question: 'The operation ∘ is defined by a ∘ b = a + b − 5. Find the identity element e under ∘.',
        options: ['0', '1', '5', '−5'],
        correctIndex: 2,
        explanation: 'a ∘ e = a ⇒ a + e − 5 = a ⇒ e = 5.',
      },
      {
        id: '3-3-8-q3',
        question: 'Using the same operation a ∘ b = a + b − 5 (with identity e = 5), find the inverse of 3.',
        options: ['−3', '2', '7', '8'],
        correctIndex: 2,
        explanation: '3 ∘ x = 5 ⇒ 3 + x − 5 = 5 ⇒ x − 2 = 5 ⇒ x = 7.',
      },
      {
        id: '3-3-8-q4',
        question: 'Which of the following operations on real numbers is NOT commutative?',
        options: ['a * b = a + b + ab', 'a * b = ab / 2', 'a * b = 2a + b', 'a * b = a² + b²'],
        correctIndex: 2,
        explanation: 'For a * b = 2a + b, 1 * 2 = 4 whereas 2 * 1 = 5, so order changes the result.',
      },
      {
        id: '3-3-8-q5',
        question: 'An operation Δ is defined by p Δ q = p + q + 2pq. Find the inverse of 1 under Δ.',
        options: ['0', '−1/3', '−1/2', '1/3'],
        correctIndex: 1,
        explanation: 'First find e: p + e + 2pe = p ⇒ e(1 + 2p) = 0 ⇒ e = 0. Then 1 Δ x = 0 ⇒ 1 + x + 2x = 0 ⇒ 3x = −1 ⇒ x = −1/3.',
      },
      {
        id: '3-3-8-q6',
        question: 'On the set S = {−1, 0, 1}, which standard operation is NOT closed?',
        options: ['Multiplication (×)', 'Addition (+)', 'a * b = ab', 'a * b = |a| − |b|'],
        correctIndex: 1,
        explanation: '1 + 1 = 2, and 2 ∉ S, so S is NOT closed under addition.',
      },
      {
        id: '3-3-8-q7',
        question: 'On a Cayley table for a finite set S, how do you immediately confirm that the binary operation is commutative?',
        options: [
          'Every row contains zero',
          'All entries are positive integers',
          'The entries are symmetric across the main top-left to bottom-right diagonal',
          'Every element is its own inverse',
        ],
        correctIndex: 2,
        explanation: 'Symmetry across the main diagonal means row i, col j equals row j, col i (i * j = j * i).',
      },
      {
        id: '3-3-8-q8',
        question: 'If x * y = (x + y) / 2, evaluate (2 * 6) * 8.',
        options: ['4', '5', '6', '8'],
        correctIndex: 2,
        explanation: 'First bracket: 2 * 6 = (2 + 6)/2 = 4. Then 4 * 8 = (4 + 8)/2 = 6.',
      },
    ],
  },
];
