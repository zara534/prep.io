import { TopicLesson } from './types';

export const MATH_SS2_PART_2: TopicLesson[] = [
  {
    topicId: '3-2-5',
    readMinutes: 10,
    diagramId: 'circle-theorems-lab',
    definitions: [
      {
        term: 'Chord, Diameter & Cyclic Quadrilateral',
        definition:
          'A chord joins two points on a circle; a diameter passes through the centre O; a cyclic quadrilateral has ALL FOUR vertices lying directly on the circle circumference.',
      },
      {
        term: 'Tangent to a Circle',
        definition:
          'A straight line touching a circle at exactly one point of contact, ALWAYS perpendicular (90°) to the radius drawn to that point.',
      },
      {
        term: 'Alternate Segment Theorem',
        definition:
          'The angle between a tangent and a chord drawn from the point of contact equals the angle subtended by that chord in the opposite (alternate) segment.',
      },
    ],
    bigIdea:
      'Circle geometry looks intimidating ONLY until you label centre radii first! Two radii form an ISOSCELES triangle (equal base angles!), diameters lock 90° right triangles, and cyclic quads add opposite corners to 180°!',
    sections: [
      {
        title: '1. The 8 Essential WAEC Circle Theorems',
        paragraphs: [
          'Keep this exact checklist beside every circle diagram question:',
        ],
        table: {
          headers: ['Theorem', 'Geometric Rule', 'Key Equation'],
          rows: [
            ['1. Chord Bisector', 'Perpendicular from centre O to any chord bisects the chord', 'OM ⊥ AB ⇒ AM = MB'],
            ['2. Angle at Centre', 'Angle at centre = 2× angle on circumference standing on same arc', '∠AOB = 2 × ∠ACB'],
            ['3. Angle in Semicircle', 'Diameter subtends 90° at the circumference', 'AB diameter ⇒ ∠ACB = 90°'],
            ['4. Same Segment Angles', 'Angles subtended by same chord in same segment are equal', '∠ACB = ∠ADB'],
            ['5. Cyclic Quadrilateral', 'Opposite angles sum to 180°; Exterior angle = Opposite Interior', '∠A + ∠C = 180°'],
            ['6. Radius ⊥ Tangent', 'Tangent is perpendicular to radius at point of contact', '∠OAT = 90°'],
            ['7. Equal Tangents', 'Two tangents from external point T to circle are equal', 'TA = TB (kite symmetry!)'],
            ['8. Alternate Segment', 'Tangent–chord angle equals angle inside opposite segment', '∠BAT = ∠BCA'],
          ],
        },
      },
      {
        title: '2. Intersecting Chords & Secant–Tangent Power Theorem',
        paragraphs: [
          'When chords AB and CD cross inside or outside a circle at point P, their segment products match cleanly:',
        ],
        equation: 'Intersecting Chords: PA · PB = PC · PD   |   Tangent–Secant: PT² = PA · PB',
        bullets: [
          {
            label: 'Worked Chord Distance from Centre (Pythagoras)',
            detail: 'A chord of length 24 cm lies 5 cm from the centre O. Half-chord = 12 cm → Radius r = √(12² + 5²) = 13 cm!',
          },
        ],
      },
      {
        title: '3. Watch Out for Reflex Angles at the Centre!',
        paragraphs: [
          'If a cyclic quadrilateral has obtuse angle 115° at C facing centre O, remember the angle at the centre on the SAME side as C is the REFLEX angle (2 × 115° = 230°), leaving the acute/obtuse minor centre angle = 360° − 230° = 130° (= 2 × 65° from the opposite vertex)!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Classic Circle Traps!',
          body: '1. Only a quadrilateral whose ALL 4 corners touch the circumference is cyclic—never assume a quad with one corner at the centre O sums opposite angles to 180°!  2. Angle at centre = 2× angle at circumference ONLY when both stand on the SAME arc facing the SAME side!',
        },
      },
    ],
    examTraps: [
      'A quadrilateral with one vertex at centre O is NOT cyclic (opposite angles do NOT add to 180°)!',
      'Always spot triangles made by two radii OA = OB—those base angles are automatically equal (isosceles!).',
      'Exterior angle of a cyclic quadrilateral equals the OPPOSITE interior angle, not the adjacent one.',
    ],
    recap: [
      'Centre angle = 2× circumference angle on same arc; Semicircle diameter always subtends 90°.',
      'Cyclic quadrilateral: opposite angles sum to 180°; exterior angle = interior opposite angle.',
      'Tangent ⊥ radius (90°); external tangents are equal; tangent–chord angle = alternate segment angle.',
      'Chord–radius Pythagoras uses HALF the chord length.',
    ],
    quiz: [
      {
        id: '3-2-5-q1',
        question: 'Points A, B, C lie on a circle with centre O. If ∠ACB = 42°, what is the angle ∠AOB on the same minor arc AB?',
        options: ['21°', '42°', '84°', '138°'],
        correctIndex: 2,
        explanation: 'Angle at the centre is twice the angle at the circumference: 2 × 42° = 84°.',
      },
      {
        id: '3-2-5-q2',
        question: 'PQRS is a cyclic quadrilateral. If ∠P = 78° and ∠Q = 105°, find ∠R.',
        options: ['75°', '78°', '102°', '105°'],
        correctIndex: 2,
        explanation: 'Opposite angles ∠P and ∠R are supplementary: ∠R = 180° − 78° = 102°.',
      },
      {
        id: '3-2-5-q3',
        question: 'A chord of length 16 cm is drawn in a circle of radius 10 cm. How far is the chord from the centre of the circle?',
        options: ['4 cm', '6 cm', '8 cm', '12 cm'],
        correctIndex: 1,
        explanation: 'Perpendicular bisects chord into 8 cm halves. Distance d = √(10² − 8²) = √36 = 6 cm.',
      },
      {
        id: '3-2-5-q4',
        question: 'Line AB is a diameter of a circle and C is a point on the circumference. If ∠CAB = 34°, find ∠CBA.',
        options: ['34°', '56°', '68°', '90°'],
        correctIndex: 1,
        explanation: 'Angle in a semicircle ∠ACB = 90°, so ∠CBA = 90° − 34° = 56°.',
      },
      {
        id: '3-2-5-q5',
        question: 'Tangent PT touches a circle of radius 5 cm at T, from external point P located 13 cm from centre O. Find tangent length PT.',
        options: ['8 cm', '10 cm', '12 cm', '18 cm'],
        correctIndex: 2,
        explanation: 'Radius OT ⊥ tangent PT, giving right triangle OPT: PT = √(13² − 5²) = 12 cm.',
      },
      {
        id: '3-2-5-q6',
        question: 'Two chords AB and CD intersect inside a circle at X. If AX = 6 cm, XB = 4 cm, and CX = 3 cm, find XD.',
        options: ['2 cm', '5 cm', '8 cm', '12 cm'],
        correctIndex: 2,
        explanation: 'Intersecting chords theorem: AX · XB = CX · XD → 6 × 4 = 3 × XD → XD = 8 cm.',
      },
      {
        id: '3-2-5-q7',
        question: 'Tangent AT touches a circle at A, and chord AB makes ∠BAT = 64° with the tangent. If C lies in the alternate segment, what is ∠ACB?',
        options: ['26°', '32°', '64°', '116°'],
        correctIndex: 2,
        explanation: 'By the Alternate Segment Theorem, ∠ACB = ∠BAT = 64°.',
      },
      {
        id: '3-2-5-q8',
        question: 'Side PS of cyclic quadrilateral PQRS is extended to T. If interior opposite angle ∠PQR = 112°, what is the exterior angle ∠RST?',
        options: ['68°', '90°', '112°', '136°'],
        correctIndex: 2,
        explanation: 'The exterior angle of a cyclic quadrilateral equals the interior opposite angle (112°).',
      },
    ],
  },
  {
    topicId: '3-2-6',
    readMinutes: 10,
    definitions: [
      {
        term: 'Arc, Sector & Segment of a Circle',
        definition:
          'For central angle θ° and radius r: Arc length = (θ/360)2πr; Sector area = (θ/360)πr²; Segment area = Sector Area − Triangle Area (½r² sin θ).',
      },
      {
        term: 'Frustum of a Cone or Pyramid',
        definition:
          'The bottom portion remaining when a smaller top cone or pyramid is sliced off parallel to the base: V_frustum = V_large − V_small.',
      },
    ],
    bigIdea:
      'Notice the 3D family pattern: Prisms & Cylinders have Volume = Base Area × Height, whereas pointy Cones & Pyramids have EXACTLY 1/3 of that: Volume = ⅓ Base Area × Height!',
    sections: [
      {
        title: '1. 2D Mensuration & Circle Sectors (Plus Rolling a Sector into a Cone!)',
        paragraphs: [
          'Two circle/cone links show up constantly in WAEC Paper 2:',
        ],
        equation: 'Arc L = (θ/360)·2πr   |   Sector A = (θ/360)·πr²   |   Segment A = Sector − ½r² sin θ',
        bullets: [
          {
            label: 'Folding a Sector into a Hollow Cone (Classic Exam Trick!)',
            detail: 'When a paper sector of radius R and angle θ° is curled into a cone: Sector Radius R becomes Slant Height l of the cone! Sector Arc Length (θ/360)·2πR becomes Base Circumference 2πr_cone → Cone base radius r_cone = R · (θ / 360)!!',
          },
        ],
      },
      {
        title: '2. Master 3D Surface Area & Volume Formulas',
        paragraphs: [
          'Distinguish Closed Total Surface Area (includes circular caps/bases) from Open Curved Surface Area:',
        ],
        table: {
          headers: ['3D Solid', 'Curved / Lateral Area', 'Total Surface Area (Closed)', 'Volume'],
          rows: [
            ['Cylinder (r, h)', '2πrh', '2πrh + 2πr² = 2πr(h + r)', 'πr²h'],
            ['Cone (r, h, l = √(r²+h²))', 'πrl', 'πrl + πr² = πr(l + r)', '⅓ πr²h'],
            ['Sphere (r)', '4πr²', '4πr² (Hemisphere solid = 3πr²!)', '4/3 πr³ (Hemi = 2/3 πr³)'],
            ['Pyramid (base A, height h)', 'Sum of slant triangles', 'Base A + triangular faces', '⅓ × Base Area × h'],
            ['Prism (cross-section A, L)', 'Perimeter × Length', '2A + Perimeter × Length', 'Cross-sectional Area × L'],
          ],
        },
      },
      {
        title: '3. Melting / Recasting & Frustums (Volume Conserved!)',
        paragraphs: [
          'Melting a solid cylinder into spherical balls or dropping a cone into water keeps TOTAL VOLUME conserved: N × V_small = V_big!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Sector-to-Cone & Hemisphere Problem',
          body: '(a) A 216° sector of radius 10 cm is bent into a cone. Cone base radius r = 10 × (216/360) = 6 cm! Slant height l = 10 cm → Vertical height h = √(10² − 6²) = 8 cm → Volume = ⅓π(6²)(8) = 96π cm³! (b) A SOLID hemisphere has curved area 2πr² PLUS flat circular base πr² → Total Surface Area = 3πr²!',
        },
      },
    ],
    examTraps: [
      'A SOLID hemisphere has Total Surface Area 3πr² (2πr² dome + πr² flat disc)—only an open hollow bowl is 2πr²!',
      'Cone curved surface area uses SLANT height l = √(r² + h²), while Cone volume uses VERTICAL height h!',
      'Always convert slant height vs height before multiplying—check 3-4-5 or 5-12-13 right triangles.',
    ],
    recap: [
      'Sector arc = (θ/360)2πr, area = (θ/360)πr²; bending sector into cone makes r_cone = R(θ/360) and l = R.',
      'Cylinder V = πr²h; Cone V = ⅓πr²h (curved πrl); Sphere V = 4/3 πr³ (area 4πr²).',
      'Solid hemisphere total surface area = 3πr².',
      'When metal melts and recasts, equate Total Volume before = Total Volume after.',
    ],
    quiz: [
      {
        id: '3-2-6-q1',
        question: 'A sector of a circle of radius 14 cm subtends an angle of 90° at the centre. Taking π = 22/7, find its arc length.',
        options: ['11 cm', '22 cm', '44 cm', '154 cm'],
        correctIndex: 1,
        explanation: 'Arc = (90/360) × 2 × (22/7) × 14 = (1/4) × 88 = 22 cm.',
      },
      {
        id: '3-2-6-q2',
        question: 'Calculate the volume of a right circular cone of base radius 7 cm and perpendicular height 12 cm (π = 22/7).',
        options: ['154 cm³', '616 cm³', '1,848 cm³', '264 cm³'],
        correctIndex: 1,
        explanation: 'V = (1/3)πr²h = (1/3) × (22/7) × 49 × 12 = 22 × 7 × 4 = 616 cm³.',
      },
      {
        id: '3-2-6-q3',
        question: 'A sector of radius 15 cm and sector angle 240° is folded to form a cone. Find the base radius of the cone.',
        options: ['5 cm', '10 cm', '12 cm', '15 cm'],
        correctIndex: 1,
        explanation: 'r_cone = R × (θ / 360) = 15 × (240 / 360) = 15 × (2/3) = 10 cm.',
      },
      {
        id: '3-2-6-q4',
        question: 'What is the Total Surface Area of a SOLID hemisphere of radius r?',
        options: ['2πr²', '3πr²', '4πr²', '2/3 πr³'],
        correctIndex: 1,
        explanation: 'Curved surface (2πr²) + flat circular base (πr²) = 3πr².',
      },
      {
        id: '3-2-6-q5',
        question: 'A solid lead sphere of radius 6 cm is melted down to cast smaller spheres each of radius 2 cm. How many small spheres are made?',
        options: ['3', '9', '18', '27'],
        correctIndex: 3,
        explanation: 'Since V ∝ r³, N = (6 / 2)³ = 3³ = 27 spheres.',
      },
      {
        id: '3-2-6-q6',
        question: 'Find the curved surface area of a cone with base radius 6 cm and vertical height 8 cm (leave answer in π).',
        options: ['48π cm²', '60π cm²', '96π cm²', '100π cm²'],
        correctIndex: 1,
        explanation: 'Slant height l = √(6² + 8²) = 10 cm. Curved area = πrl = π(6)(10) = 60π cm².',
      },
      {
        id: '3-2-6-q7',
        question: 'Calculate the volume of a square-based pyramid of base edge 6 cm and perpendicular height 10 cm.',
        options: ['60 cm³', '120 cm³', '180 cm³', '360 cm³'],
        correctIndex: 1,
        explanation: 'V = (1/3) × Base Area × h = (1/3) × 36 × 10 = 120 cm³.',
      },
      {
        id: '3-2-6-q8',
        question: 'What is the area of a minor segment formed by a 90° chord inside a circle of radius 10 cm? (Take π = 3.14)',
        options: ['28.5 cm²', '50.0 cm²', '78.5 cm²', '128.5 cm²'],
        correctIndex: 0,
        explanation: 'Sector = (1/4)(3.14)(100) = 78.5 cm². Triangle = ½(10)(10)sin 90° = 50.0 cm². Segment = 78.5 − 50.0 = 28.5 cm².',
      },
    ],
  },
  {
    topicId: '3-2-7',
    readMinutes: 10,
    diagramId: 'trig-unit-circle',
    definitions: [
      {
        term: 'SOH–CAH–TOA & Complementary Identity',
        definition:
          'In a right triangle: sin θ = Opp/Hyp, cos θ = Adj/Hyp, tan θ = Opp/Adj = sin θ / cos θ; also sin² θ + cos² θ = 1 and sin θ = cos(90° − θ).',
      },
      {
        term: 'ASTC (CAST) Quadrant Rule',
        definition:
          'Quadrant 1 (0–90°): ALL positive; Quadrant 2 (90–180°): SINE positive; Quadrant 3 (180–270°): TAN positive; Quadrant 4 (270–360°): COS positive.',
      },
      {
        term: 'Sine Rule & Cosine Rule',
        definition:
          'For ANY triangle ABC: Sine Rule a/sin A = b/sin B = c/sin C; Cosine Rule a² = b² + c² − 2bc cos A.',
      },
    ],
    bigIdea:
      'Forget calculators on JAMB special angles: knowing just 30°, 45°, 60° right triangles hands you exact surds immediately, while Sine & Cosine Rules solve ANY non-right triangle!',
    sections: [
      {
        title: '1. Exact Surd Values (0°, 30°, 45°, 60°, 90°) & Identities',
        paragraphs: [
          'Notice how sin θ climbs neatly √0/2, √1/2, √2/2, √3/2, √4/2 across 0°, 30°, 45°, 60°, 90°—while cos θ runs the exact same list in REVERSE!',
        ],
        table: {
          headers: ['Angle θ', 'sin θ', 'cos θ', 'tan θ'],
          rows: [
            ['0°', '0', '1', '0'],
            ['30°', '1/2', '√3 / 2', '1/√3 = √3/3'],
            ['45°', '1/√2 = √2/2', '1/√2 = √2/2', '1'],
            ['60°', '√3 / 2', '1/2', '√3'],
            ['90°', '1', '0', 'Undefined'],
          ],
        },
        bullets: [
          {
            label: 'Complementary & Pythagorean Shortcut (Zero Calculator!)',
            detail: 'Given sin θ = 5/13 (acute), immediately draw a 5-12-13 right triangle: cos θ = 12/13 and tan θ = 5/12! Also sin(90° − θ) = cos θ → if sin 3x = cos 2x, then 3x + 2x = 90° → x = 18°!',
          },
        ],
      },
      {
        title: '2. Angles of Elevation & Depression',
        paragraphs: [
          'BOTH elevation (looking UP from horizontal) and depression (looking DOWN from horizontal) are measured strictly from a HORIZONTAL line! By parallel alternate angles, Angle of Depression from the cliff top EQUALS Angle of Elevation from the boat up to the top!',
        ],
      },
      {
        title: '3. Sine Rule vs Cosine Rule Decision Guide',
        paragraphs: [
          'Use Sine Rule when you know an opposite Angle–Side matching pair; use Cosine Rule when you know THREE sides (SSS) OR TWO sides and the INCLUDED angle between them (SAS):',
        ],
        equation: 'Area = ½ a b sin C   |   cos A = (b² + c² − a²) / (2bc)',
        callout: {
          kind: 'example',
          title: 'Worked ASTC & Cosine Rule Problems',
          body: '(a) Find exact value of cos 150°: 150° lies in Q2 (where ONLY sine is +), reference angle = 180° − 150° = 30° → cos 150° = −cos 30° = −√3/2! (b) Triangle with b = 5, c = 8, A = 60°: a² = 25 + 64 − 2(5)(8)(0.5) = 89 − 40 = 49 → a = 7!',
        },
      },
    ],
    examTraps: [
      'Angle of depression is measured from the HORIZONTAL eye-level, NEVER from the vertical wall/cliff!',
      'In Q2 (90° < θ < 180°), sin θ stays POSITIVE while cos θ and tan θ are NEGATIVE.',
      'Area of triangle = ½ab sin C uses the angle INCLUDED strictly between sides a and b.',
    ],
    recap: [
      'Memorise exact surds for 30°, 45°, 60° (from 1-1-√2 and 1-√3-2 triangles).',
      'Use ASTC to determine sign and reference angle (180−θ, θ−180, 360−θ) in Q2–Q4.',
      'sin²θ + cos²θ = 1; sin θ = cos(90° − θ).',
      'Sine rule solves opposite angle-side pairs; Cosine rule solves SAS and SSS triangles.',
    ],
    quiz: [
      {
        id: '3-2-7-q1',
        question: 'If sin θ = 3/5 and θ is acute (0° < θ < 90°), find the exact value of tan θ + cos θ.',
        options: ['19/20', '31/20', '7/5', '9/5'],
        correctIndex: 1,
        explanation: '3-4-5 triangle: cos θ = 4/5, tan θ = 3/4. 3/4 + 4/5 = (15 + 16)/20 = 31/20.',
      },
      {
        id: '3-2-7-q2',
        question: 'Evaluate the exact value of sin 120° × cos 135°.',
        options: ['−√6 / 4', '√6 / 4', '−√3 / 4', '−1 / 2'],
        correctIndex: 0,
        explanation: 'sin 120° = +sin 60° = √3/2; cos 135° = −cos 45° = −√2/2. Product = −√6 / 4.',
      },
      {
        id: '3-2-7-q3',
        question: 'Solve for acute x if sin(2x + 10°) = cos(x + 20°).',
        options: ['15°', '20°', '25°', '30°'],
        correctIndex: 1,
        explanation: 'Complementary angles sum to 90°: (2x + 10) + (x + 20) = 90 → 3x + 30 = 90 → x = 20°.',
      },
      {
        id: '3-2-7-q4',
        question: 'From the top of a 60 m tower, the angle of depression of a car on level ground is 30°. How far is the car from the foot of the tower?',
        options: ['20√3 m', '30√3 m', '60√3 m', '120 m'],
        correctIndex: 2,
        explanation: 'tan 30° = 60 / d → 1/√3 = 60 / d → d = 60√3 m.',
      },
      {
        id: '3-2-7-q5',
        question: 'In triangle ABC, a = 6 cm, b = 10 cm, and ∠C = 30°. Calculate the area of triangle ABC.',
        options: ['15 cm²', '15√3 cm²', '30 cm²', '60 cm²'],
        correctIndex: 0,
        explanation: 'Area = ½ ab sin C = ½(6)(10)(sin 30°) = 30 × 0.5 = 15 cm².',
      },
      {
        id: '3-2-7-q6',
        question: 'In which quadrant is cos θ negative AND tan θ positive?',
        options: ['1st Quadrant', '2nd Quadrant', '3rd Quadrant', '4th Quadrant'],
        correctIndex: 2,
        explanation: 'In Q3 (180°–270°), ONLY Tangent is positive (ASTC: All-Sin-Tan-Cos).',
      },
      {
        id: '3-2-7-q7',
        question: 'Find side x opposite to angle 60° in a triangle whose other two sides are 3 cm and 8 cm.',
        options: ['5 cm', '7 cm', '√55 cm', '√97 cm'],
        correctIndex: 1,
        explanation: 'Cosine rule: x² = 3² + 8² − 2(3)(8)cos 60° = 9 + 64 − 24 = 49 → x = 7 cm.',
      },
      {
        id: '3-2-7-q8',
        question: 'Simplify (1 − cos² θ) / sin θ for 0° < θ < 90°.',
        options: ['cos θ', 'sin θ', 'tan θ', '1'],
        correctIndex: 1,
        explanation: '1 − cos²θ = sin²θ, so sin²θ / sin θ = sin θ.',
      },
    ],
  },
  {
    topicId: '3-2-8',
    readMinutes: 8,
    diagramId: 'trig-unit-circle',
    definitions: [
      {
        term: 'Three-Figure (True) Bearing',
        definition:
          'An angle measured CLOCKWISE from True North (000°), always written with three digits from 000° to 360° (e.g. East = 090°, South = 180°, West = 270°, North-West = 315°).',
      },
      {
        term: 'Compass (Acute) Bearing',
        definition:
          'Direction stated by starting at North or South and swinging an acute angle (< 90°) toward East or West (e.g. N35°E or S40°W).',
      },
      {
        term: 'Back Bearing (Reverse Bearing)',
        definition:
          'The bearing of A from B given the bearing of B from A: add 180° if the forward bearing < 180°, or subtract 180° if ≥ 180°.',
      },
    ],
    bigIdea:
      'Bearing diagrams become crystal clear with ONE habit: draw a tiny North–South–East–West cross (+) at EVERY single town or turning point BEFORE connecting legs with Sine or Cosine Rule!',
    sections: [
      {
        title: '1. Converting Three-Figure ↔ Compass Bearings & Back Bearings',
        paragraphs: [
          'Master all four quadrants cleanly:',
        ],
        table: {
          headers: ['Compass Bearing', '3-Figure Bearing', 'Opposite Back Bearing'],
          rows: [
            ['N 40° E', '040°', '040° + 180° = 220° (S 40° W)'],
            ['S 30° E', '180° − 30° = 150°', '150° + 180° = 330° (N 30° W)'],
            ['S 55° W', '180° + 55° = 235°', '235° − 180° = 055° (N 55° E)'],
            ['N 25° W', '360° − 25° = 335°', '335° − 180° = 155° (S 25° E)'],
          ],
        },
      },
      {
        title: '2. Step-by-Step Navigation Triangle Strategy',
        paragraphs: [
          'Always sketch North arrows upward at every vertex, fill in alternate interior angles between parallel North lines, find the included triangle angle, then run Cosine or Sine Rule!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Ship Voyage Bearing Problem',
          body: 'A ship sails 12 km from port P on a bearing of 030° to Q, then 16 km due East–South? Try 120° to R! Notice back bearing from Q to P is 030° + 180° = 210°. From Q, North–Q–P goes 210°, and Q–R goes 120°. Included angle ∠PQR = 210° − 120° = 90°!! Right triangle: PR = √(12² + 16²) = 20 km!',
        },
      },
      {
        title: '3. Checking "Bearing of A from B" vs "Bearing of B from A"',
        paragraphs: [
          'The word AFTER "FROM" tells you where to stand and draw your North arrow! "Bearing of Lagos FROM Ibadan" means stand at Ibadan, look North, turn clockwise until facing Lagos!',
        ],
      },
    ],
    examTraps: [
      'Always draw your clockwise North arrow AT the point named right after the word "FROM"!',
      'Three-figure bearings must use 3 digits (045°, NOT 45°) measured strictly CLOCKWISE from North.',
      'Compass bearings ALWAYS start with N or S first—never write E30°N!',
    ],
    recap: [
      'Three-figure bearing measures 000°–360° clockwise from North.',
      'Back bearing = Forward bearing ± 180°.',
      'Stand at the "FROM" point, draw parallel N–S crosses at each stop, and apply Cosine/Sine rules.',
    ],
    quiz: [
      {
        id: '3-2-8-q1',
        question: 'If the bearing of town Y from town X is 065°, what is the bearing of X from Y?',
        options: ['115°', '245°', '295°', '335°'],
        correctIndex: 1,
        explanation: 'Back bearing = 065° + 180° = 245°.',
      },
      {
        id: '3-2-8-q2',
        question: 'Convert the compass bearing S 35° W into a three-figure bearing.',
        options: ['035°', '145°', '215°', '325°'],
        correctIndex: 2,
        explanation: 'South is 180°; rotating 35° further clockwise toward West gives 180° + 35° = 215°.',
      },
      {
        id: '3-2-8-q3',
        question: 'Express the three-figure bearing 310° in standard compass bearing form.',
        options: ['N 50° W', 'W 40° N', 'N 40° W', 'S 50° W'],
        correctIndex: 0,
        explanation: '360° − 310° = 50° West of North → N 50° W.',
      },
      {
        id: '3-2-8-q4',
        question: 'A hiker walks 6 km due North, then turns and walks 8 km due East. How far is he from his starting point?',
        options: ['10 km', '12 km', '14 km', '48 km'],
        correctIndex: 0,
        explanation: 'Right angle between North and East: √(6² + 8²) = 10 km.',
      },
      {
        id: '3-2-8-q5',
        question: 'If a cyclist rides due South-East, what is his three-figure bearing?',
        options: ['045°', '135°', '225°', '315°'],
        correctIndex: 1,
        explanation: 'Halfway between East (090°) and South (180°) is 135°.',
      },
      {
        id: '3-2-8-q6',
        question: 'Point P is on a bearing of 295° from Q. What is the bearing of Q from P?',
        options: ['065°', '115°', '180°', '295°'],
        correctIndex: 1,
        explanation: 'Since 295° ≥ 180°, subtract 180° → 295° − 180° = 115°.',
      },
      {
        id: '3-2-8-q7',
        question: 'A plane flies 50 km on bearing 040° from A to B, then turns onto bearing 130° to C. What is the interior angle ∠ABC at B?',
        options: ['40°', '50°', '90°', '130°'],
        correctIndex: 2,
        explanation: 'Back bearing B→A = 040° + 180° = 220°; leg B→C = 130° → ∠ABC = 220° − 130° = 90°.',
      },
      {
        id: '3-2-8-q8',
        question: 'A town sits 10 km West and 10 km North of a camp. What is the bearing of the town from the camp?',
        options: ['045°', '135°', '225°', '315°'],
        correctIndex: 3,
        explanation: 'Equal North and West distances give exact North-West = 315°.',
      },
    ],
  },
  {
    topicId: '3-2-9',
    readMinutes: 9,
    definitions: [
      {
        term: 'Gradient (Slope, m)',
        definition:
          'Steepness of the line through (x₁, y₁) and (x₂, y₂): m = (y₂ − y₁) / (x₂ − x₁). Horizontal lines have m = 0; vertical lines have undefined gradient.',
      },
      {
        term: 'Parallel vs Perpendicular Lines',
        definition:
          'Two lines are parallel iff their gradients are equal (m₁ = m₂); two non-vertical lines are perpendicular iff the product of their gradients is −1 (m₁ × m₂ = −1, i.e. m₂ = −1/m₁).',
      },
      {
        term: 'Distance & Midpoint Formulas',
        definition:
          'Between A(x₁, y₁) and B(x₂, y₂): Distance d = √[(x₂ − x₁)² + (y₂ − y₁)²]; Midpoint M = ((x₁ + x₂)/2, (y₁ + y₂)/2).',
      },
    ],
    bigIdea:
      'Coordinate geometry turns shapes into algebra: three points are collinear if their gradients match, a triangle’s right angle shows up as m₁m₂ = −1, and perpendicular bisectors combine Midpoint + Negative-Reciprocal Slope!',
    sections: [
      {
        title: '1. Four Essential Formulas on the Cartesian Plane',
        paragraphs: [
          'Keep these four equations sharp for every straight-line problem:',
        ],
        equation: 'm = (y₂ − y₁)/(x₂ − x₁)   |   d = √[(x₂−x₁)² + (y₂−y₁)²]   |   M = ((x₁+x₂)/2, (y₁+y₂)/2)   |   y − y₁ = m(x − x₁)',
        bullets: [
          {
            label: 'Angle of Inclination Link (m = tan θ)',
            detail: 'Gradient m equals tan θ where θ is the anticlockwise angle the line makes with the positive x-axis! E.g. line inclined at 45° has m = tan 45° = 1!',
          },
          {
            label: 'Equation of Perpendicular Bisector of Segment AB',
            detail: 'Step 1: Find Midpoint M of AB. Step 2: Find gradient m_AB. Step 3: Flip & negate for m_perp = −1 / m_AB. Step 4: Write y − y_M = m_perp(x − x_M)!',
          },
        ],
      },
      {
        title: '2. Finding Equations of Parallel & Perpendicular Lines',
        paragraphs: [
          'First put any given line ax + by + c = 0 into slope-intercept form y = (−a/b)x − c/b (so slope m = −a/b directly!):',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Perpendicular Line Problem',
          body: 'Find the equation of the line passing through (2, −1) perpendicular to 2x + 3y = 6. First, gradient of given line: 3y = −2x + 6 → y = −(2/3)x + 2, so m₁ = −2/3. Perpendicular slope m₂ = +3/2! Use y − (−1) = (3/2)(x − 2) → 2y + 2 = 3x − 6 → 3x − 2y = 8!',
        },
      },
      {
        title: '3. Internal Division & Circle Equation Preview',
        paragraphs: [
          'Point P dividing AB internally in ratio m : n has coordinates ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)). And a circle with centre (a, b) and radius r obeys (x − a)² + (y − b)² = r²!',
        ],
      },
    ],
    examTraps: [
      'Watch signs when subtracting negative coordinates in (y₂ − y₁) and Midpoint ((x₁ + x₂)/2)!',
      'Gradient of ax + by = c is −a/b (MINUS a/b, NOT +a/b!).',
      'Perpendicular slope is the NEGATIVE RECIPROCAL (−1/m): perpendicular to 3 is −1/3 (not +1/3 and not −3!).',
    ],
    recap: [
      'Gradient m = (y₂ − y₁)/(x₂ − x₁) = tan θ.',
      'Parallel lines: m₁ = m₂; Perpendicular lines: m₁m₂ = −1.',
      'Point-slope line formula: y − y₁ = m(x − x₁); Distance = √[(Δx)² + (Δy)²].',
      'Circle centre (a, b), radius r: (x − a)² + (y − b)² = r².',
    ],
    quiz: [
      {
        id: '3-2-9-q1',
        question: 'Find the distance between points A(−2, 3) and B(4, 11).',
        options: ['8', '10', '12', '14'],
        correctIndex: 1,
        explanation: 'd = √[(4 − (−2))² + (11 − 3)²] = √(6² + 8²) = √100 = 10.',
      },
      {
        id: '3-2-9-q2',
        question: 'Find the gradient of a line perpendicular to 3x − 4y + 8 = 0.',
        options: ['3/4', '−3/4', '4/3', '−4/3'],
        correctIndex: 3,
        explanation: '4y = 3x + 8 → m₁ = 3/4. Perpendicular slope m₂ = −1 / (3/4) = −4/3.',
      },
      {
        id: '3-2-9-q3',
        question: 'If the midpoint of segment joining (k, 5) and (4, −1) is (1, 2), find k.',
        options: ['−2', '−1', '2', '3'],
        correctIndex: 0,
        explanation: '(k + 4)/2 = 1 → k + 4 = 2 → k = −2.',
      },
      {
        id: '3-2-9-q4',
        question: 'Find the equation of the straight line passing through (1, 4) and (3, 10).',
        options: ['y = 3x + 1', 'y = 3x − 1', 'y = 2x + 2', 'y = 6x − 2'],
        correctIndex: 0,
        explanation: 'm = (10 − 4)/(3 − 1) = 3. y − 4 = 3(x − 1) → y = 3x + 1.',
      },
      {
        id: '3-2-9-q5',
        question: 'If points A(1, 2), B(3, 6), and C(5, k) are collinear (lie on one straight line), find k.',
        options: ['8', '9', '10', '12'],
        correctIndex: 2,
        explanation: 'm_AB = (6−2)/(3−1) = 2. Set (k − 6)/(5 − 3) = 2 → k − 6 = 4 → k = 10.',
      },
      {
        id: '3-2-9-q6',
        question: 'What is the gradient of a straight line making an angle of 60° with the positive x-axis?',
        options: ['1/2', '1', '√3', '√3 / 2'],
        correctIndex: 2,
        explanation: 'm = tan 60° = √3.',
      },
      {
        id: '3-2-9-q7',
        question: 'Find the equation of the line through (0, −3) parallel to y = 2x + 7.',
        options: ['y = 2x − 3', 'y = −½x − 3', 'y = 2x + 3', '2y = x − 6'],
        correctIndex: 0,
        explanation: 'Parallel keeps m = 2, and y-intercept is −3 → y = 2x − 3.',
      },
      {
        id: '3-2-9-q8',
        question: 'What are the centre and radius of the circle (x + 2)² + (y − 5)² = 16?',
        options: ['(2, −5), r = 4', '(−2, 5), r = 4', '(−2, 5), r = 16', '(2, −5), r = 16'],
        correctIndex: 1,
        explanation: 'Compare with (x − a)² + (y − b)² = r²: a = −2, b = +5, r = √16 = 4.',
      },
    ],
  },
];
