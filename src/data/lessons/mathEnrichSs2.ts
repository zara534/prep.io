import { LessonEnrichment } from './chemEnrichSs1';

export const MATH_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '3-2-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Completing the Square, Turning Points & Vieta Root Identities',
        paragraphs: [
          'Every quadratic ax² + bx + c = 0 can be rewritten by completing the square as a(x + p)² + q, instantly revealing its vertex (turning point) at (−p, q) and axis of symmetry x = −b/(2a). If a > 0 the parabola opens upward (minimum value); if a < 0 it opens downward (maximum value).',
          'In JAMB, questions like “if α and β are roots of 2x² − 5x + 1 = 0, find α² + β²” NEVER require solving for α and β! Use Vieta’s relations: α + β = −b/a and αβ = c/a, then substitute into standard symmetric identities.',
        ],
        equation: 'x = [−b ± √(b² − 4ac)] / (2a)   |   α + β = −b/a,  αβ = c/a   |   α² + β² = (α + β)² − 2αβ',
        table: {
          headers: ['Discriminant Δ = b² − 4ac', 'Nature of Roots', 'Graph vs x-Axis'],
          rows: [
            ['Δ > 0', 'Two distinct real roots', 'Cuts x-axis at 2 points'],
            ['Δ = 0', 'Equal / repeated real roots (perfect square)', 'Just touches (tangent to) x-axis'],
            ['Δ < 0', 'No real roots (complex conjugates)', 'Does not touch x-axis at all'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Symmetric Root Identities & Forming New Equations',
          body: 'Problem: If α and β are the roots of 2x² − 6x + 3 = 0, find (i) α² + β² and (ii) 1/α + 1/β.\nStep 1 (Read coefficients): a = 2, b = −6, c = 3.\nStep 2 (Vieta sums): α + β = −(−6)/2 = 3;   αβ = 3/2.\nStep 3 (i): α² + β² = (α + β)² − 2αβ = 3² − 2(3/2) = 9 − 3 = 6.\nStep 4 (ii): 1/α + 1/β = (α + β) / (αβ) = 3 ÷ (3/2) = 2.\n(Bonus: Equation with roots α² and β² is x² − (α²+β²)x + (αβ)² = 0 → x² − 6x + 9/4 = 0 → 4x² − 24x + 9 = 0.)',
        },
      },
    ],
    examTraps: [
      'When forming a quadratic from roots r₁ and r₂, use x² − (sum)x + (product) = 0 — the middle coefficient has a MINUS sign!',
    ],
  },
  '3-2-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Linear + Quadratic Systems & Two-Digit Number Problems',
        paragraphs: [
          'For two linear equations a₁x + b₁y = c₁ and a₂x + b₂y = c₂, use elimination when coefficients match easily, and substitution when one variable already has coefficient ±1. A unique solution exists only when a₁/a₂ ≠ b₁/b₂ (non-parallel lines).',
          'When one equation is linear and the other is quadratic (e.g. y = 2x + 1 and x² + y² = 13), ALWAYS isolate the simpler variable from the linear equation and substitute into the quadratic. Expect TWO pairs of solutions (x₁, y₁) and (x₂, y₂) — always pair each x with its own matching y!',
        ],
        equation: 'Unique solution iff a₁b₂ − a₂b₁ ≠ 0   |   Two-digit number with tens t & units u: Value = 10t + u',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Linear + Quadratic Simultaneous System',
          body: 'Problem: Solve simultaneously:  y − x = 1  and  x² + y² = 25.\nStep 1 (Isolate y from linear eq): y = x + 1.\nStep 2 (Substitute into quadratic): x² + (x + 1)² = 25.\nStep 3 (Expand & simplify): x² + x² + 2x + 1 = 25 → 2x² + 2x − 24 = 0.\nStep 4 (Divide by 2 & factorise): x² + x − 12 = 0 → (x + 4)(x − 3) = 0 → x = −4 or x = 3.\nStep 5 (Pair each x with y = x + 1):\nWhen x = −4, y = −3.   When x = 3, y = 4.\nSolutions: (−4, −3) and (3, 4).',
        },
      },
    ],
    examTraps: [
      'A two-digit number with digits reversed is 10u + t, NOT u + t — forgetting place value 10 is the top word-problem error.',
    ],
  },
  '3-2-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Quadratic Inequalities, Sign Tables & Linear Programming',
        paragraphs: [
          'Multiplying or dividing an inequality by a NEGATIVE number ALWAYS reverses the inequality sign (< becomes >, ≤ becomes ≥). Never multiply both sides of an inequality containing 1/x by x unless you know the sign of x!',
          'For quadratic inequalities (ax² + bx + c < 0 with a > 0), factorise to find roots r₁ < r₂. If the expression is < 0, the solution lies BETWEEN the roots (r₁ < x < r₂); if > 0, the solution lies OUTSIDE the roots (x < r₁ or x > r₂).',
        ],
        equation: 'a > 0, r₁ < r₂:  (x − r₁)(x − r₂) < 0 ⇒ r₁ < x < r₂   |   > 0 ⇒ x < r₁ or x > r₂',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Compound & Quadratic Inequalities',
          body: 'Problem A: Find the range of values of x satisfying x² − 2x − 8 ≥ 0.\nStep 1 (Factorise): (x − 4)(x + 2) ≥ 0. Critical roots: x = −2 and x = 4.\nStep 2 (Sign check with ≥ 0, leading coeff +1 > 0 → OUTSIDE the roots):\nx ≤ −2  or  x ≥ 4.\nQuick test: try x = 0 → 0 − 0 − 8 = −8 ≥ 0 (False ✓); try x = 5 → 25 − 10 − 8 = 7 ≥ 0 (True ✓).\nProblem B: Solve −5 < 3 − 2x ≤ 7.\nSubtract 3 across all parts: −8 < −2x ≤ 4.\nDivide by −2 AND FLIP BOTH SIGNS: 4 > x ≥ −2 → −2 ≤ x < 4.',
        },
      },
    ],
    examTraps: [
      'When solving linear inequalities in two variables, draw a DASHED line for < or > and a SOLID line for ≤ or ≥.',
    ],
  },
  '3-2-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Complete A.P. & G.P. Formulas, Means & Series Recovery',
        paragraphs: [
          'Always identify whether a sequence has a constant DIFFERENCE d = T₂ − T₁ (Arithmetic Progression) or constant RATIO r = T₂ / T₁ (Geometric Progression). For any three consecutive terms a, b, c: if A.P., then 2b = a + c (arithmetic mean); if G.P., then b² = ac (geometric mean).',
          'A geometric series converges to a finite sum to infinity S∞ ONLY when |r| < 1 (i.e. −1 < r < 1). Also remember the universal trick: given any sum formula Sₙ, the nth term is always Tₙ = Sₙ − Sₙ₋₁ (with T₁ = S₁).',
        ],
        equation: 'AP: Tₙ = a + (n−1)d,  Sₙ = n/2[2a + (n−1)d]   |   GP: Tₙ = arⁿ⁻¹,  S∞ = a/(1−r)  (|r| < 1)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: G.P. Sum to Infinity & Finding n in an A.P.',
          body: 'Problem A: The 2nd term of a G.P. is 6 and the 5th term is 48. Find the sum of the first 6 terms.\nStep 1 (Divide T₅ / T₂): ar⁴ / ar = 48 / 6 → r³ = 8 → r = 2.\nStep 2 (Find a): a(2) = 6 → a = 3.\nStep 3 (Sum, since r = 2 > 1): S₆ = a(r⁶ − 1) / (r − 1) = 3(64 − 1) / (2 − 1) = 3 × 63 = 189.\nProblem B: Find the sum of the infinite series 12 + 4 + 4/3 + …\na = 12, r = 4/12 = 1/3 (|r| < 1 ✓).\nS∞ = 12 / (1 − 1/3) = 12 / (2/3) = 12 × 3/2 = 18.',
        },
      },
    ],
    examTraps: [
      'A.P. counts from n = 1: the 10th term is a + 9d (NOT a + 10d), and the 10th term of a G.P. is ar⁹ (NOT ar¹⁰).',
    ],
  },
  '3-2-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Polygon Angles, Parallel Transversals & Similar Triangles',
        paragraphs: [
          'For ANY convex n-sided polygon (regular OR irregular), the sum of interior angles is (n − 2) × 180° and the sum of exterior angles is ALWAYS 360°. For a REGULAR polygon, every exterior angle is 360°/n — so finding n from an interior angle θ is fastest via exterior = 180° − θ, then n = 360° / exterior.',
          'When a line is drawn parallel to one side of a triangle, it splits the other two sides proportionally (Thales’ Intercept Theorem) and creates two similar triangles whose sides are in ratio k and whose areas are in ratio k².',
        ],
        equation: 'Sum Int. ∠ = (n − 2)×180°   |   Each Ext. ∠ (regular) = 360°/n   |   Similar areas: A₁/A₂ = (L₁/L₂)²',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Regular Polygon Sides & Similar Triangle Areas',
          body: 'Problem A: Each interior angle of a regular polygon is 156°. Find the number of sides and the sum of interior angles.\nStep 1 (Exterior shortcut!): ext ∠ = 180° − 156° = 24°.\nStep 2 (Number of sides): n = 360° ÷ 24° = 15 sides.\nStep 3 (Sum of interior angles): (15 − 2) × 180° = 13 × 180° = 2,340°.\nProblem B: In ΔABC, DE ∥ BC with AD = 4 cm and DB = 2 cm. If area of ΔADE = 32 cm², find area of trapezium DECB.\nTotal side AB = 4 + 2 = 6 cm → linear ratio AD/AB = 4/6 = 2/3.\nArea ratio: Area(ΔADE) / Area(ΔABC) = (2/3)² = 4/9.\nArea(ΔABC) = 32 × 9/4 = 72 cm².\nArea(trapezium DECB) = 72 − 32 = 40 cm².',
        },
      },
    ],
    examTraps: [
      'In similar-triangle area problems, compare ΔADE to the WHOLE triangle ΔABC (length AD + DB), NOT to the segment DB!',
    ],
  },
  '3-2-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Intersecting Chords, Tangent-Secant Power Theorem & Cyclic Quads',
        paragraphs: [
          'Always hunt for three quick clues in circle geometry diagrams: (1) a radius meeting a tangent forms 90°; (2) a diameter subtends 90° at the circumference; (3) four vertices on the circumference form a cyclic quadrilateral whose opposite angles sum to 180° and whose exterior angle equals the opposite interior angle.',
          'For chord-length calculations, remember the intersecting chords theorem works BOTH internally (inside the circle) and externally (secant–secant or tangent–secant). Use the FULL external-to-far-point length PA × PB, never just the internal chord AB!',
        ],
        equation: 'Internal chords: AP·PB = CP·PD   |   Secant–Tangent: PT² = PA·PB   |   ∠ centre = 2 × ∠ circumference',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Alternate Segment & Tangent-Secant Calculation',
          body: 'Problem A: A tangent PT of length 8 cm meets a secant PAB drawn from external point P. If PA = 4 cm, find the chord length AB.\nStep 1 (Tangent-Secant Theorem): PT² = PA × PB.\nStep 2 (Substitute): 8² = 4 × PB → 64 = 4·PB → PB = 16 cm.\nStep 3 (Subtract external part PA!): AB = PB − PA = 16 − 4 = 12 cm.\nProblem B: Chords AB and CD intersect inside a circle at X. If AX = 6 cm, XB = 4 cm, and CX = 3 cm, find XD.\nAX × XB = CX × XD → 6 × 4 = 3 × XD → XD = 24 ÷ 3 = 8 cm.',
        },
      },
    ],
    examTraps: [
      'When an angle at the circumference sits on a major arc (> 180°), the corresponding angle at the centre is the REFLEX angle (> 180°)!',
    ],
  },
  '3-2-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Arcs, Sectors, Cone-Rolling & Frustum Volume Shortcuts',
        paragraphs: [
          'Rolling a circular sector of radius R and central angle θ into a cone obeys two unbreakable conservation rules: (1) the sector radius R becomes the cone SLANT height l; (2) the sector arc length becomes the cone base circumference 2πr, giving r = (θ/360°)·R immediately! Then find vertical height h using Pythagoras: h = √(l² − r²).',
          'For frustums (a cone or pyramid with its top sliced off parallel to the base), use similar-solid volume scaling: if the removed small cone has height ratio k = h_small / H_large, then V_small / V_large = k³, so V_frustum = V_large(1 − k³).',
        ],
        equation: 'Sector area = (θ/360°)πr²   |   Cone: V = ⅓πr²h,  CSA = πrl   |   Sphere: V = ⁴⁄₃πr³,  SA = 4πr²',
        table: {
          headers: ['3D Solid', 'Volume', 'Total Surface Area'],
          rows: [
            ['Cylinder (closed)', 'πr²h', '2πr² + 2πrh = 2πr(r + h)'],
            ['Cone (closed)', '⅓πr²h', 'πr² + πrl = πr(r + l)'],
            ['Hemisphere (solid)', '⅔πr³', '3πr² (curved 2πr² + flat base πr²)'],
            ['Square Pyramid', '⅓ × (base area) × h', 'base area + 4 × (triangular face)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Rolling a Sector into a Cone',
          body: 'Problem: A sector of radius 10 cm and angle 216° is folded to form a right circular cone. Find the cone’s base radius r, vertical height h, and volume (in terms of π).\nStep 1 (Slant height): l = R = 10 cm.\nStep 2 (Base radius from arc = circumference):\n(216°/360°) × 2π(10) = 2πr → r = (3/5) × 10 = 6 cm.\nStep 3 (Vertical height by Pythagoras):\nh = √(l² − r²) = √(10² − 6²) = √64 = 8 cm.\nStep 4 (Volume):\nV = ⅓πr²h = ⅓π(6²)(8) = ⅓π(36)(8) = 96π cm³.',
        },
      },
    ],
    examTraps: [
      'A solid hemisphere has Total Surface Area 3πr² (2πr² curved + πr² flat circular base), NOT 2πr²!',
    ],
  },
  '3-2-7': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Exact Values, Quadrant Signs (CAST), Sine & Cosine Rules',
        paragraphs: [
          'Memorise exact surds for 30°, 45°, and 60° and use CAST to assign signs in all 4 quadrants (Q1 All +, Q2 Sin +, Q3 Tan +, Q4 Cos +). Also remember complementary pairs: sin θ = cos(90° − θ) and tan θ = cot(90° − θ).',
          'For non-right triangles: use the Sine Rule whenever you have a complete matching pair (an angle AND its opposite side). Use the Cosine Rule when you know SAS (two sides and the included angle) or SSS (all three sides).',
        ],
        equation: 'sin²θ + cos²θ = 1   |   a/sin A = b/sin B = c/sin C   |   a² = b² + c² − 2bc·cos A   |   Area = ½ab·sin C',
        table: {
          headers: ['Angle θ', 'sin θ', 'cos θ', 'tan θ'],
          rows: [
            ['30°', '1/2', '√3/2', '1/√3 = √3/3'],
            ['45°', '√2/2', '√2/2', '1'],
            ['60°', '√3/2', '1/2', '√3'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Cosine Rule (SAS) & Solving Trig Equations',
          body: 'Problem A: In ΔABC, b = 7 cm, c = 5 cm, and included angle A = 60°. Find side a and the area of ΔABC.\nStep 1 (Cosine Rule): a² = b² + c² − 2bc·cos A\n= 7² + 5² − 2(7)(5)(cos 60°) = 49 + 25 − 70(0.5) = 74 − 35 = 39 → a = √39 ≈ 6.24 cm.\nStep 2 (Area): ½bc·sin A = ½(7)(5)(√3/2) = 35√3 / 4 ≈ 15.16 cm².\nProblem B: Solve 2sin θ − √3 = 0 for 0° ≤ θ ≤ 360°.\nsin θ = √3/2 > 0 → Q1 and Q2: θ = 60° or θ = 180° − 60° = 120°.',
        },
      },
    ],
    examTraps: [
      'When using the Sine Rule to find an angle, remember sin(180° − θ) = sin θ — check if an obtuse angle is also possible!',
    ],
  },
  '3-2-8': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Three-Figure Bearings, Back Bearings & Cosine/Sine Triangle Method',
        paragraphs: [
          'Three-figure bearings are ALWAYS measured clockwise from North (000°) and written with exactly 3 digits (e.g. East = 090°, SE = 135°, SW = 225°). To find the back bearing of A from B when given the bearing θ of B from A: add 180° if θ < 180°, or subtract 180° if θ ≥ 180°.',
          'Always draw a tiny North arrow at EVERY turning point! Alternate and co-interior angles (summing to 180°) between parallel North lines unlock the interior angle of the navigation triangle so you can apply the Cosine Rule or Sine Rule cleanly.',
        ],
        equation: 'Back bearing = θ + 180° (if θ < 180°)   or   θ − 180° (if θ ≥ 180°)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Two-Leg Navigation Triangle & Distance',
          body: 'Problem: A ship sails 6 km from port A on a bearing of 060° to point B, then sails 8 km on a bearing of 150° to point C. Find (i) distance AC and (ii) bearing of C from A.\nStep 1 (Interior angle ∠ABC using parallel North lines):\nBack bearing of A from B = 060° + 180° = 240°.\nBearing of C from B = 150°.\n∠ABC = 240° − 150° = 90° (a right angle!).\nStep 2 (Distance AC by Pythagoras):\nAC = √(6² + 8²) = √(36 + 64) = √100 = 10 km.\nStep 3 (Angle ∠BAC): tan(∠BAC) = opp/adj = 8/6 = 1.333 → ∠BAC ≈ 53.1°.\nStep 4 (Bearing of C from A): 060° + 53.1° = 113.1° (≈ 113°).',
        },
      },
    ],
    examTraps: [
      'Always read “bearing of X FROM Y” carefully: place your compass North arrow at Y (the point after “from”), never at X!',
    ],
  },
  '3-2-9': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Distance, Midpoint, Perpendicular Lines & Circle Equations',
        paragraphs: [
          'Every coordinate geometry question builds on four Cartesian formulas: Distance, Midpoint, Gradient m, and the point-slope line equation y − y₁ = m(x − x₁). Parallel lines have identical gradients (m₁ = m₂); perpendicular lines obey m₁·m₂ = −1 (negative reciprocal).',
          'For internal section formula dividing AB in ratio m : n, cross-multiply: P = ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)). For circles centred at (a, b) with radius r, complete the square on x and y inside x² + y² + 2gx + 2fy + c = 0 to read centre (−g, −f) and radius √(g² + f² − c).',
        ],
        equation: 'd = √[(x₂−x₁)² + (y₂−y₁)²]   |   m₁·m₂ = −1 (⊥)   |   (x − a)² + (y − b)² = r²',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Perpendicular Bisector & Circle Centre/Radius',
          body: 'Problem A: Find the equation of the perpendicular bisector of A(1, 2) and B(5, 6).\nStep 1 (Midpoint M): ((1+5)/2, (2+6)/2) = (3, 4).\nStep 2 (Gradient of AB): m_AB = (6 − 2) / (5 − 1) = 4/4 = 1.\nStep 3 (Perpendicular gradient): m_⊥ = −1/m_AB = −1.\nStep 4 (Equation through (3, 4)): y − 4 = −1(x − 3) → y = −x + 7  (or x + y = 7).\nProblem B: Find centre and radius of x² + y² − 6x + 4y − 12 = 0.\nGroup & complete square: (x − 3)² − 9 + (y + 2)² − 4 − 12 = 0 → (x − 3)² + (y + 2)² = 25.\nCentre = (3, −2),  Radius r = √25 = 5.',
        },
      },
    ],
    examTraps: [
      'In x² + y² + 2gx + 2fy + c = 0, the centre is (−g, −f) — always halve the coefficients of x and y AND flip their signs!',
    ],
  },
};
