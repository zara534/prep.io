import { LessonEnrichment } from './chemEnrichSs1';

export const MATH_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '3-1-0': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Radix (Base)',
        definition: 'The number of distinct digits used in a positional number system; a base-b system uses digits 0 through (b − 1).',
      },
    ],
    sections: [
      {
        title: '4. Binary-to-Octal, Hexadecimal Grouping & Base Equations',
        paragraphs: [
          'In WAEC/JAMB speed drills, converting between base 2, base 4, base 8, and base 16 does NOT require passing through base 10. Group binary digits from the binary point outwards: pairs for base 4, triplets for base 8, and quartets for base 16 (A = 10, B = 11, C = 12, D = 13, E = 14, F = 15).',
          'For base equations with an unknown radix x, expand every number into powers of x, simplify to a linear or quadratic equation, solve for x, and immediately reject any root that is ≤ the largest digit appearing in the original equation (e.g. if digit 4 appears, x must be ≥ 5).',
        ],
        equation: '(aₙ…a₁a₀.a₋₁a₋₂)_b = Σ aᵢ·bⁱ   |   1 octal digit = 3 bits   |   1 hex digit = 4 bits',
        table: {
          headers: ['Conversion Path', 'Shortcut Rule', 'Quick Example'],
          rows: [
            ['Base 2 → Base 8', 'Group bits in 3s from the right (pad left with 0s)', '110101₂ → (110)(101)₂ = 65₈'],
            ['Base 2 → Base 16', 'Group bits in 4s from the right (pad left with 0s)', '1011110₂ → (0101)(1110)₂ = 5E₁₆'],
            ['Base 10 → Base b (fraction)', 'Multiply fraction repeatedly by b; read integer parts TOP to BOTTOM', '0.625₁₀ × 2 = 1.25; 0.25×2 = 0.5; 0.5×2 = 1.0 → 0.101₂'],
            ['Base b subtraction', 'A borrowed “1” from the next column equals b, NOT 10', 'In base 5: (42 − 24)₅ → borrow 5: (7−4)=3, (3−2)=1 → 13₅'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Solving a Fractional & Quadratic Base Equation',
          body: 'Problem: Find the value of x if 123ₓ = 38₁₀, and convert 11.25₁₀ to base 2.\nStep 1 (Expand 123ₓ): 1·x² + 2x + 3 = 38 → x² + 2x − 35 = 0 → (x + 7)(x − 5) = 0.\nStep 2 (Filter valid radix): x = 5 or x = −7. Since base must be positive and > max digit (3), x = 5.\nCheck: 1(25) + 2(5) + 3 = 38₁₀ ✓.\nStep 3 (11.25₁₀ to base 2): 11 ÷ 2 = 5 R1, 5 ÷ 2 = 2 R1, 2 ÷ 2 = 1 R0, 1 ÷ 2 = 0 R1 → 1011₂.\nFraction: 0.25 × 2 = 0.50 (0), 0.50 × 2 = 1.00 (1) → .01₂.\nResult: 11.25₁₀ = 1011.01₂.',
        },
      },
    ],
    examTraps: [
      'Always verify your solved base x is strictly greater than EVERY single digit shown in the problem statement.',
    ],
  },
  '3-1-1': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Percentage Error',
        definition: 'The magnitude of the difference between an approximate (wrong) value and the exact (true) value, expressed as a percentage of the exact value.',
      },
    ],
    sections: [
      {
        title: '4. Recurring Decimals, Rounding Bounds & Percentage Error Mastery',
        paragraphs: [
          'Every recurring decimal is a rational number. Multiply the decimal x by 10ⁿ (where n matches the number of repeating digits) to align the decimal tails, then subtract so the infinite tail cancels identically. For mixed recurring decimals like 0.24̅5̅, subtract two multiples (1000x − 10x = 990x) so ONLY the repeating block remains after the decimal point.',
          'Whenever a measurement is rounded to the nearest unit u (e.g. 0.1 cm or 10 m), the maximum possible error is ±u/2. Note carefully that percentage error divides by the TRUE (exact) value, NEVER by the measured/wrong value.',
        ],
        equation: '0.a̅b̅ = ab/99   |   % Error = (|Approx − Exact| / Exact) × 100%   |   Bounds = x ± (unit / 2)',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Mixed Recurring Decimal & Error Bounds',
          body: 'Problem A: Express 0.14̅5̅ as a fraction in its lowest terms.\nStep 1: Let x = 0.1454545…\nStep 2: 10x = 1.454545… and 1000x = 145.454545…\nStep 3 (Subtract): 990x = 144 → x = 144/990.\nStep 4 (Reduce ÷ 18): 144 ÷ 18 = 8; 990 ÷ 18 = 55 → 8/55.\nProblem B: A student wrote 0.0365 as 0.037 to 3 d.p. Calculate the percentage error.\nError = |0.037 − 0.0365| = 0.0005.\n% Error = (0.0005 ÷ 0.0365) × 100% = (5 ÷ 365) × 100% = 500/365 = 100/73 ≈ 1.37%.',
        },
      },
    ],
    examTraps: [
      'When simplifying mixed fractions inside BODMAS, convert ALL mixed numbers to improper fractions first and remember “of” binds tighter than division (÷).',
    ],
  },
  '3-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Disguised Quadratic Indicial Equations & Fractional Powers',
        paragraphs: [
          'JAMB and WAEC Paper 2 love indicial equations whose terms look like 2^(2x) − 5(2ˣ) + 4 = 0 or 9ˣ − 10(3ˣ) + 9 = 0. Spot that a^(2x) = (aˣ)² and substitute y = aˣ (remembering y > 0 always!). Solve the resulting quadratic in y, then solve aˣ = y for each positive root.',
          'For fractional powers a^(m/n), take the n-th root FIRST (ⁿ√a), then raise to the power m. That keeps intermediate numbers tiny and avoids calculator errors.',
        ],
        equation: 'aᵐ × aⁿ = aᵐ⁺ⁿ   |   aᵐ ÷ aⁿ = aᵐ⁻ⁿ   |   a⁻ⁿ = 1/aⁿ   |   a^(m/n) = (ⁿ√a)ᵐ',
        table: {
          headers: ['Key Pattern', 'Rewrite As', 'Check Rule'],
          rows: [
            ['2^(2x + 1)', '2¹ · (2ˣ)² = 2y²', 'Split the +1 exponent into a factor of 2'],
            ['9ˣ = (3²)ˣ', '(3ˣ)² = y²', 'Always reduce bases to the smallest prime base (2, 3, 5)'],
            ['(a/b)⁻ⁿ', '(b/a)ⁿ', 'Flip numerator and denominator to clear negative sign'],
            ['2^(−x) = 8', '2^(−x) = 2³ → x = −3', 'Match single base on each side before equating powers'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Disguised Quadratic & Negative Fractional Index',
          body: 'Problem A: Evaluate (8/27)^(−2/3) × (16/81)^(1/4).\nStep 1: Flip the negative index: (27/8)^(2/3) = (∛27 / ∛8)² = (3/2)² = 9/4.\nStep 2: Evaluate fourth root: (⁴√16 / ⁴√81) = 2/3.\nStep 3: Multiply: (9/4) × (2/3) = 18/12 = 3/2.\nProblem B: Solve 2^(2x+1) − 9(2ˣ) + 4 = 0.\nLet y = 2ˣ. Then 2y² − 9y + 4 = 0 → (2y − 1)(y − 4) = 0.\nSo y = 1/2 or y = 4.\nConvert back: 2ˣ = 2⁻¹ → x = −1; or 2ˣ = 2² → x = 2.\nSolutions: x = −1 or x = 2.',
        },
      },
    ],
    examTraps: [
      'Never factorise (a + b)² as a² + b², and never simplify 2ˣ + 2ˣ as 2^(2x) — instead 2ˣ + 2ˣ = 2·2ˣ = 2^(x+1)!',
    ],
  },
  '3-1-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Logarithm Equations, Change-of-Base & Antilog Table Arithmetic',
        paragraphs: [
          'The golden definition of a logarithm is: log_a(b) = c ⇔ aᶜ = b (with a > 0, a ≠ 1, and b > 0). In every log equation, combine terms using log M + log N = log(MN), log M − log N = log(M/N), and k·log M = log(Mᵏ) until you have a single log on one side, then convert to index form.',
          'When solving log problems without tables, remember log_a(b) = 1 / log_b(a) and log_a(b) = log_c(b) / log_c(a). For bar-notation WAEC calculations, the characteristic (e.g. 2̄) is NEGATIVE while the mantissa (.4562) is always POSITIVE — split as −2 + 0.4562 before dividing!',
        ],
        equation: 'log_a(b) = c ⇔ aᶜ = b   |   log_a(b) = log_c(b) / log_c(a)   |   log_a(b) × log_b(a) = 1',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Log Equation & Bar-Notation Division',
          body: 'Problem A: Solve log₂(x + 2) + log₂(x − 1) = 2.\nStep 1 (Combine): log₂[(x + 2)(x − 1)] = 2.\nStep 2 (Index form): (x + 2)(x − 1) = 2² = 4.\nStep 3 (Expand): x² + x − 2 = 4 → x² + x − 6 = 0 → (x + 3)(x − 2) = 0.\nStep 4 (Domain check!): x = 2 or x = −3. Reject x = −3 because log₂(−1) is undefined!\nAnswer: x = 2.\nProblem B: Simplify 2̄.4563 ÷ 3.\nRewrite the negative characteristic to be divisible by 3:\n2̄.4563 = 3̄ + 1.4563.\nDivide each part by 3: (3̄ ÷ 3) + (1.4563 ÷ 3) = 1̄ + 0.4854 = 1̄.4854.',
        },
      },
    ],
    examTraps: [
      'Always substitute your final x back into the original log arguments to reject extraneous roots that make the inside ≤ 0.',
    ],
  },
  '3-1-4': {
    extraMinutes: 3,
    definitions: [
      {
        term: 'Conjugate Surd',
        definition: 'For any binomial surd a + b√c, its conjugate is a − b√c; multiplying a surd by its conjugate eliminates the square root using (a + b√c)(a − b√c) = a² − b²c.',
      },
    ],
    sections: [
      {
        title: '4. Rationalising Binomial Surds, Squaring & Comparing Coefficients',
        paragraphs: [
          'Always factor out the largest perfect square (4, 9, 16, 25, 36, 49…) before adding or subtracting surds — √75 = √(25 × 3) = 5√3. To clear a binomial denominator like √5 − √3, multiply BOTH numerator and denominator by its conjugate (√5 + √3).',
          'In WAEC/JAMB questions asking for rational numbers a and b such that (expr) = a + b√k, rationalise the left side completely, then equate the rational part to a and the coefficient of √k to b.',
        ],
        equation: '√(ab) = √a·√b   |   (√a + √b)(√a − √b) = a − b   |   (a + b√k)² = (a² + b²k) + 2ab√k',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Rationalising & Finding Rational Constants',
          body: 'Problem: Express (3√2 + √3) / (√2 − √3) in the form a + b√6, where a and b are rational numbers.\nStep 1 (Multiply top & bottom by conjugate √2 + √3):\nDenominator: (√2 − √3)(√2 + √3) = 2 − 3 = −1.\nNumerator: (3√2 + √3)(√2 + √3) = 3(2) + 3√6 + √6 + 3 = 9 + 4√6.\nStep 2 (Divide by −1): (9 + 4√6) ÷ (−1) = −9 − 4√6.\nStep 3 (Compare with a + b√6): a = −9, b = −4.',
        },
      },
    ],
    examTraps: [
      'Remember √(a² + b²) ≠ a + b! For example, √(9 + 16) = √25 = 5, NOT 3 + 4 = 7.',
    ],
  },
  '3-1-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Inclusion–Exclusion Formulas & 3-Set Venn Diagram Strategy',
        paragraphs: [
          'For 2-set Venn problems, ALWAYS start by filling the intersection n(A ∩ B), then subtract it from n(A) and n(B) to get “A only” and “B only”. For 3-set problems, fill from the CENTRE OUT: start with n(A ∩ B ∩ C) = x, then the three two-set overlaps (subtracting x from each), then each “only” region, and finally set the sum of all regions + “neither” equal to n(U).',
          'Remember De Morgan’s laws when interpreting word problems: “neither A nor B” is (A ∪ B)′ = A′ ∩ B′, and “not both A and B” is (A ∩ B)′ = A′ ∪ B′.',
        ],
        equation: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)   |   Subsets = 2ⁿ   |   Proper subsets = 2ⁿ − 1',
        table: {
          headers: ['Verbal Phrase', 'Set Notation', 'Key Caution'],
          rows: [
            ['A only (not B)', 'A ∩ B′ = n(A) − n(A ∩ B)', 'Do NOT confuse with total n(A)'],
            ['Neither A nor B', '(A ∪ B)′ = A′ ∩ B′', 'Sits outside the circles inside the universal box U'],
            ['Exactly one of A or B', 'n(A ∩ B′) + n(A′ ∩ B)', 'Excludes the intersection n(A ∩ B)'],
            ['At least one of A or B', 'A ∪ B', 'Includes A only, B only, AND both'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: 3-Set Venn Diagram Word Problem',
          body: 'Problem: In a class of 50 students, 28 study Maths (M), 24 study Physics (P), 22 study Chemistry (C). 12 take M∩P, 10 take M∩C, 9 take P∩C, and 5 take none. How many take all three?\nStep 1 (Set n(M ∩ P ∩ C) = x):\nn(M ∪ P ∪ C) = 50 − 5 = 45.\nStep 2 (Apply 3-set inclusion–exclusion):\nn(M∪P∪C) = n(M)+n(P)+n(C) − n(M∩P) − n(M∩C) − n(P∩C) + n(M∩P∩C).\n45 = (28 + 24 + 22) − (12 + 10 + 9) + x.\n45 = 74 − 31 + x → 45 = 43 + x → x = 2.\nAnswer: 2 students take all three subjects.',
        },
      },
    ],
    examTraps: [
      'A set with n elements has 2ⁿ subsets total, including the empty set ∅ and itself; it has 2ⁿ − 1 proper subsets.',
    ],
  },
  '3-1-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Algebraic Factorisation Identities, Fractions & Subject Changes',
        paragraphs: [
          'Spot special algebraic patterns immediately to slash time in JAMB: Difference of Two Squares (a² − b² = (a − b)(a + b)), Perfect Square Trinomials (a² ± 2ab + b² = (a ± b)²), and Sum/Difference of Cubes. For algebraic fractions, factorise BOTH numerator and denominator fully BEFORE cancelling common brackets — never cancel individual terms separated by + or −!',
          'When making a variable x the subject of a formula that contains square roots or fractions with x in both numerator and denominator: (1) clear roots by squaring both sides, (2) clear denominators by cross-multiplying, (3) collect every term containing x on the left, (4) factorise x out, and (5) divide.',
        ],
        equation: 'a² − b² = (a − b)(a + b)   |   a³ ± b³ = (a ± b)(a² ∓ ab + b²)   |   P(x) / Q(x) undefined when Q(x) = 0',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Change of Subject & Undefined Fraction Values',
          body: 'Problem A: Make x the subject of y = √[(ax + b) / (cx − d)].\nStep 1 (Square both sides): y² = (ax + b) / (cx − d).\nStep 2 (Cross-multiply): y²(cx − d) = ax + b → cxy² − dy² = ax + b.\nStep 3 (Collect x terms left): cxy² − ax = b + dy².\nStep 4 (Factorise & divide): x(cy² − a) = b + dy² → x = (b + dy²) / (cy² − a).\nProblem B: For what values of x is (x + 3) / (x² − 4x − 5) undefined?\nSet denominator = 0: x² − 4x − 5 = 0 → (x − 5)(x + 1) = 0 → x = 5 or x = −1.',
        },
      },
    ],
    examTraps: [
      'A rational expression is undefined when the DENOMINATOR equals 0 — ignore the numerator completely when finding excluded values!',
    ],
  },
  '3-1-7': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Fractional Linear Equations, Word Translations & Line Equations',
        paragraphs: [
          'Clear ALL denominators in one step by multiplying every single term on BOTH sides by the LCM of the denominators — including whole numbers without visible denominators. Use parentheses around multi-term numerators after subtraction signs (e.g. −(x − 2) becomes −x + 2).',
          'For straight-line graphs y = mx + c, rewrite any general equation Ax + By + C = 0 into slope-intercept form y = (−A/B)x − C/B to read the gradient m = −A/B and y-intercept c = −C/B instantaneously.',
        ],
        equation: 'y = mx + c   |   m = (y₂ − y₁) / (x₂ − x₁)   |   x-intercept: set y = 0,  y-intercept: set x = 0',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Fractional Equation & Age Word Problem',
          body: 'Problem A: Solve (2x − 1)/3 − (x + 2)/4 = 1.\nStep 1 (LCM of 3 & 4 is 12 — multiply EVERY term by 12):\n4(2x − 1) − 3(x + 2) = 12.\nStep 2 (Expand carefully, watch minus sign!): 8x − 4 − 3x − 6 = 12.\nStep 3 (Simplify): 5x − 10 = 12 → 5x = 22 → x = 22/5 = 4.4.\nProblem B: A mother is 4 times as old as her daughter. In 6 years, she will be 2½ times as old. Find their present ages.\nLet daughter = d, mother = 4d.\nIn 6 years: 4d + 6 = 2.5(d + 6) → 4d + 6 = 2.5d + 15 → 1.5d = 9 → d = 6.\nAnswer: Daughter is 6 years, Mother is 24 years.',
        },
      },
    ],
    examTraps: [
      'When clearing fractions by multiplying by the LCM, never forget to multiply standalone constant terms on the right-hand side as well.',
    ],
  },
  '3-1-8': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Complete Variation Equations & Percentage Change Shortcuts',
        paragraphs: [
          'Every variation problem reduces to writing an equation with constant(s) of proportionality. Joint variation uses one constant k multiplying all direct variables over all inverse variables. Partial variation uses TWO separate constants (e.g. y = a + bx or y = ax + bx²), so you MUST form two simultaneous equations to solve for a and b.',
          'For percentage change questions (“x increases by 20%, find % change in y”), set k = 1 and original variable = 1 (or 100%). Compute y_new / y_old and convert straight to percentage change — you never need to calculate k!',
        ],
        equation: 'Direct: y = kx   |   Inverse: y = k/x   |   Joint: y = kx/z²   |   Partial: y = a + bx',
        table: {
          headers: ['Variation Type', 'Formula', 'Exam Clue Words'],
          rows: [
            ['Direct', 'y = kx', '“varies directly as”, “is proportional to”'],
            ['Inverse', 'y = k/x', '“varies inversely as”'],
            ['Joint', 'y = k·x·z / w²', '“directly as x and z and inversely as w²”'],
            ['Partial', 'y = a + bx (or ax + bx²)', '“partly constant and partly varies as…”'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Partial Variation & % Change Shortcut',
          body: 'Problem A: C is partly constant and partly varies as n. When n = 10, C = 1,200; when n = 20, C = 1,900. Find C when n = 35.\nModel: C = a + bn.\nEq (1): a + 10b = 1,200;  Eq (2): a + 20b = 1,900.\nSubtract (2) − (1): 10b = 700 → b = 70.\nSubstitute into (1): a + 700 = 1,200 → a = 500.\nFormula: C = 500 + 70n. When n = 35: C = 500 + 70(35) = 500 + 2,450 = 2,950.\nProblem B: If y ∝ x²/z, x increases by 20% and z decreases by 20%, find % change in y.\nRatio y_new / y_old = (1.20)² / (0.80) = 1.44 / 0.80 = 1.80 → 80% increase!',
        },
      },
    ],
    examTraps: [
      'Partial variation y = a + bx requires TWO constants (a and b); writing y = k(1 + x) is mathematically wrong.',
    ],
  },
  '3-1-9': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Compound Ratios, Work-Rate & Scale Factor Powers (k, k², k³)',
        paragraphs: [
          'To link two overlapping ratios like a : b = 2 : 3 and b : c = 4 : 5, make the shared letter b identical using the LCM of 3 and 4 (12): a : b = 8 : 12 and b : c = 12 : 15, so a : b : c = 8 : 12 : 15.',
          'For map scales and similar solids, if the linear scale factor is k = (actual length / model length), then AREAS scale by k² and VOLUMES (or masses of the same material) scale by k³. Remember to convert units (cm → m → km) consistently BEFORE squaring or cubing!',
        ],
        equation: 'Linear ratio = k   |   Area ratio = k²   |   Volume ratio = k³   |   Work rate: 1/T = 1/t₁ + 1/t₂',
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Map Area Scale & Combined Work Rate',
          body: 'Problem A: On a map of scale 1 : 50,000, a farm has an area of 6 cm². Find its actual area in km².\nStep 1 (Linear conversion): 1 cm represents 50,000 cm = 500 m = 0.5 km.\nStep 2 (Square for area!): 1 cm² represents (0.5 km)² = 0.25 km².\nStep 3 (Actual area): 6 × 0.25 = 1.5 km².\nProblem B: Pipe A fills a tank in 6 hours; Pipe B fills it in 4 hours. How long together?\nCombined rate = 1/6 + 1/4 = (2 + 3)/12 = 5/12 tank per hour.\nTime = 12/5 = 2.4 hours = 2 hours 24 minutes.',
        },
      },
    ],
    examTraps: [
      '1 km² = 1,000 m × 1,000 m = 10⁶ m² = 10¹⁰ cm² — ALWAYS square linear unit conversions for area and cube them for volume!',
    ],
  },
  '3-1-10': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Commercial Arithmetic: Profit/Loss, Compound Interest & Hire Purchase',
        paragraphs: [
          'Profit and loss percentages are ALWAYS calculated on Cost Price (CP) unless a question explicitly states “percentage of Selling Price”. Reverse-percentage questions (e.g. “after a 15% discount, price is ₦8,500”) MUST divide by 0.85 — never add 15% of ₦8,500!',
          'For Compound Interest, calculate the final Amount A = P(1 + R/100)ⁿ first, then subtract P to get the interest CI = A − P. For compound depreciation (e.g. car value), replace + with −: V = P(1 − R/100)ⁿ.',
        ],
        equation: 'SI = PRT/100   |   CI = P(1 + R/100)ⁿ − P   |   Depreciated V = P(1 − R/100)ⁿ   |   % Profit = (Profit / CP) × 100%',
        table: {
          headers: ['Concept', 'Formula', 'Exam Watch-Out'],
          rows: [
            ['Selling after p% profit', 'SP = CP × (1 + p/100)', 'Divide SP by (1 + p/100) to recover original CP'],
            ['Selling after d% discount', 'SP = Marked Price × (1 − d/100)', 'Discount applies to Marked Price, not Cost Price'],
            ['Simple Interest Amount', 'A = P + PRT/100', 'Total repayable = Principal + Interest'],
            ['Hire Purchase Price', 'Deposit + (Monthly Instalment × Months)', 'Extra paid = HP Price − Cash Price'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Exam Problem: Reverse Percentage & Compound Interest',
          body: 'Problem A: A trader sells a radio for ₦18,400 at a 15% profit. What was the cost price?\nSP = CP × 1.15 → CP = 18,400 ÷ 1.15 = ₦16,000.\nCheck: 15% of ₦16,000 = ₦2,400; 16,000 + 2,400 = ₦18,400 ✓.\nProblem B: Find the compound interest on ₦50,000 for 2 years at 10% p.a. compounded annually.\nA = 50,000(1 + 0.10)² = 50,000 × 1.21 = ₦60,500.\nCI = A − P = 60,500 − 50,000 = ₦10,500.\n(Compare Simple Interest = 50,000 × 10 × 2 / 100 = ₦10,000; extra ₦500 is interest on Year 1 interest!)',
        },
      },
    ],
    examTraps: [
      'A 20% increase followed by a 20% decrease does NOT return to 100%: 1.20 × 0.80 = 0.96, which is a net 4% loss!',
    ],
  },
};
