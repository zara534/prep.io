import { TopicLesson } from './types';

export const MATH_SS1_PART_1: TopicLesson[] = [
  {
    topicId: '3-1-0',
    readMinutes: 9,
    diagramId: 'number-base-converter',
    definitions: [
      {
        term: 'Number Base (Radix)',
        definition:
          'The number of distinct digits (including 0) used in a positional counting system. Base b uses digits 0 through (b − 1) ONLY.',
      },
      {
        term: 'Binary (Base 2), Octal (Base 8) & Hexadecimal (Base 16)',
        definition:
          'Binary uses {0, 1}; Octal uses {0–7}; Decimal (Base 10) uses {0–9}; Hexadecimal uses {0–9, A=10, B=11, C=12, D=13, E=14, F=15}.',
      },
      {
        term: 'Place Value Expansion',
        definition:
          'Expressing any base-b number dₙ…d₁d₀.d₋₁… as Σ dᵢ × bⁱ to convert directly into Base 10.',
      },
    ],
    bigIdea:
      'In Base 10 every column is worth 10× the next; in Base 2 (computers!) every column is worth 2× the next; in Base 5 you roll over every time a column reaches 5—and converting via Base 10 unlocks ANY base equation!',
    sections: [
      {
        title: '1. Converting Any Base ↔ Base 10 (Including Fractional Parts!)',
        paragraphs: [
          'Two clean methods handle every conversion between Base 10 and any base b:',
        ],
        equation: '(aₙ…a₁a₀.a₋₁)_b = aₙbⁿ + … + a₁b¹ + a₀b⁰ + a₋₁b⁻¹',
        bullets: [
          {
            label: 'Base b → Base 10 (Expand in Powers of b)',
            detail: 'Example: 1101.11₂ = (1×2³)+(1×2²)+(0×2¹)+(1×2⁰)+(1×2⁻¹)+(1×2⁻²) = 8 + 4 + 0 + 1 + 0.5 + 0.25 = 13.75₁₀!',
          },
          {
            label: 'Base 10 → Base b (Repeated Division; Repeated Multiplication for Fractions)',
            detail: 'Whole part: divide repeatedly by b, writing remainders bottom-to-top. Example: 45₁₀ ÷ 2 → remainders 1,0,1,1,0,1 bottom-up = 101101₂! Fractional part 0.375 × 2 = 0.75 (0), × 2 = 1.50 (1), × 2 = 1.00 (1) → 0.011₂!',
          },
          {
            label: 'Base b → Another Non-10 Base c',
            detail: 'Bridge cleanly through Base 10: Base b → Base 10 (expand) → Base c (repeated division)! Shortcut for Binary ↔ Octal/Hex: group 3 bits per Octal digit, 4 bits per Hex digit!',
          },
        ],
      },
      {
        title: '2. Addition, Subtraction & Multiplication in Base b',
        paragraphs: [
          'Do column arithmetic as normal, EXCEPT whenever a column hits or exceeds base b, divide by b (write remainder, carry quotient). When borrowing from the next left column, you borrow +b (NOT +10!):',
        ],
        bullets: [
          {
            label: 'Worked Base 5 Addition & Subtraction',
            detail: 'Add 34₅ + 23₅: Units 4+3 = 7 = 1(5) + 2 → write 2, carry 1. Fives column: 3+2+1 = 6 = 1(5) + 1 → write 1, carry 1 → 112₅! Subtract 42₅ − 14₅: Units 2 − 4 can’t go → borrow 1 five (+5) from 4: (5+2) − 4 = 3; left column 3 − 1 = 2 → 23₅!',
          },
          {
            label: 'Worked Binary Multiplication',
            detail: '101₂ × 11₂ = 101₂ × (10₂ + 1₂) = 1010₂ + 101₂ = 1111₂ (check in Base 10: 5 × 3 = 15!).',
          },
        ],
      },
      {
        title: '3. Solving Equations for an Unknown Base x',
        paragraphs: [
          'Always expand every number in Base 10 powers of x, form a linear or quadratic equation, solve for x, and REJECT any root x ≤ largest digit appearing in the question!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Unknown Base Equation',
          body: 'Solve for base x if 23ₓ + 14ₓ = 41ₓ: Expand in Base 10 → (2x + 3) + (1x + 4) = 4x + 1 → 3x + 7 = 4x + 1 → x = 6! Check digit rule: largest digit used is 4, and 6 > 4 (valid Base 6!). Always check 23₆ + 14₆: 3+4=7=1(6)+1, carry 1 → 2+1+1=4 → 41₆!',
        },
      },
    ],
    examTraps: [
      'A base-b number can NEVER contain a digit ≥ b (for example, 345₄ is impossible because digit 4 and 5 do not exist in Base 4!).',
      'When subtracting in Base 2 or Base 5, borrowing 1 from the column to the left adds +2 or +5—NOT +10!',
      'Always verify quadratic unknown-base roots against the digits present (e.g. if x = −3 or x = 4 when digit 5 appears, reject both!).',
    ],
    recap: [
      'Base b uses digits 0 to b − 1 only (Hex A=10 … F=15).',
      'Base b → 10 expands powers of b (negative powers after the point); 10 → b uses repeated division bottom-up.',
      'To add/subtract in base b, carry multiples of b and borrow +b.',
      'For unknown base x, convert all terms to Base 10 polynomials and solve.',
    ],
    quiz: [
      {
        id: '3-1-0-q1',
        question: 'Convert the binary number 11011₂ to Base 10.',
        options: ['23', '25', '27', '29'],
        correctIndex: 2,
        explanation: '16 + 8 + 0 + 2 + 1 = 27.',
      },
      {
        id: '3-1-0-q2',
        question: 'Express 53₁₀ in Base 2 (binary).',
        options: ['110101₂', '101101₂', '110011₂', '111001₂'],
        correctIndex: 0,
        explanation: '32 + 16 + 4 + 1 = 53 → 110101₂.',
      },
      {
        id: '3-1-0-q3',
        question: 'Evaluate 432₅ + 244₅ in Base 5.',
        options: ['1231₅', '1221₅', '1131₅', '676₅'],
        correctIndex: 0,
        explanation: 'Units: 2+4=6=11₅ (write 1, carry 1); 5s: 3+4+1=8=13₅ (write 3, carry 1); 25s: 4+2+1=7=12₅ → 1231₅.',
      },
      {
        id: '3-1-0-q4',
        question: 'Evaluate 10110₂ − 1101₂ in Base 2.',
        options: ['1001₂', '1011₂', '1101₂', '111₂'],
        correctIndex: 0,
        explanation: '22₁₀ − 13₁₀ = 9₁₀ = 8 + 1 = 1001₂.',
      },
      {
        id: '3-1-0-q5',
        question: 'Find the base x if 13ₓ + 24ₓ = 41ₓ.',
        options: ['5', '6', '7', '8'],
        correctIndex: 1,
        explanation: '(x + 3) + (2x + 4) = 4x + 1 → 3x + 7 = 4x + 1 → x = 6 (valid since 6 > max digit 4).',
      },
      {
        id: '3-1-0-q6',
        question: 'Convert the binary fraction 101.11₂ to a Base 10 decimal.',
        options: ['5.25', '5.50', '5.75', '6.75'],
        correctIndex: 2,
        explanation: '4 + 0 + 1 + 0.5 + 0.25 = 5.75.',
      },
      {
        id: '3-1-0-q7',
        question: 'Multiply 1011₂ by 101₂ in Base 2.',
        options: ['110111₂', '101111₂', '111011₂', '110101₂'],
        correctIndex: 0,
        explanation: '11₁₀ × 5₁₀ = 55₁₀ = 32 + 16 + 4 + 2 + 1 = 110111₂.',
      },
      {
        id: '3-1-0-q8',
        question: 'Convert the hexadecimal number 2F₁₆ to Base 10.',
        options: ['35', '41', '47', '52'],
        correctIndex: 2,
        explanation: '2(16) + 15(1) = 32 + 15 = 47.',
      },
    ],
  },
  {
    topicId: '3-1-1',
    readMinutes: 9,
    definitions: [
      {
        term: 'Order of Operations (BODMAS / PEMDAS)',
        definition:
          'Brackets first, Of / Orders (powers/roots), Division & Multiplication (strictly left-to-right!), Addition & Subtraction (left-to-right).',
      },
      {
        term: 'Significant Figures (s.f.) vs Decimal Places (d.p.)',
        definition:
          'Leading zeros NEVER count as significant figures (0.00405 has 3 s.f.: 4, 0, 5), whereas trapped zeros always count and trailing zeros after a decimal point count. Decimal places count ALL digits to the right of the decimal point.',
      },
      {
        term: 'Percentage Error',
        definition:
          'The relative error of an approximation expressed as a percentage: % Error = (|Measured − Exact| / Exact) × 100%.',
      },
    ],
    bigIdea:
      'One careless rounding or wrong BODMAS step flips an entire JAMB score—especially converting endless recurring decimals like 0.3636… into exact fractions and calculating percentage error from rounded measurements!',
    sections: [
      {
        title: '1. Fraction Operations, BODMAS & Word Problems',
        paragraphs: [
          'Always convert mixed numbers (e.g. 2¾ = 11/4) to improper fractions BEFORE multiplying or dividing, and keep fraction bars grouped as brackets:',
        ],
        bullets: [
          {
            label: 'Classic BODMAS Fraction Example',
            detail: 'Evaluate (3½ − 1¼) ÷ 1½: Inside brackets 7/2 − 5/4 = (14 − 5)/4 = 9/4. Divide by 3/2 → (9/4) × (2/3) = 18/12 = 3/2 = 1½!',
          },
          {
            label: 'Fraction Remainder ("of the remainder") Word Problems',
            detail: 'A trader spends 1/3 of her money on yam, then spends 1/4 OF THE REMAINDER on oil. Remainder after yam = 2/3. Oil = (1/4) × (2/3) = 1/6. Fraction left = 2/3 − 1/6 = 1/2!',
          },
        ],
      },
      {
        title: '2. Converting Recurring Decimals to Exact Fractions',
        paragraphs: [
          'Multiply x by 10ⁿ (where n = number of repeating digits) to align the infinite repeating tail and subtract cleanly:',
        ],
        bullets: [
          {
            label: 'Worked 2-Digit Recurring Decimal (0.363636…)',
            detail: 'Let x = 0.363636…. Multiply by 100: 100x = 36.363636…. Subtract: 99x = 36 → x = 36/99 = 4/11!',
          },
          {
            label: 'Mixed Non-Repeating + Repeating (0.2777…)',
            detail: 'Let x = 0.2777…. 10x = 2.777…; 100x = 27.777…. Subtract: 90x = 25 → x = 25/90 = 5/18!',
          },
        ],
      },
      {
        title: '3. Significant Figures, Approximation & Percentage Error',
        paragraphs: [
          'A reading reported as 4.2 cm (to 1 d.p.) has uncertainty ±0.05 cm (true length ∈ [4.15, 4.25)); similarly, a measurement rounded to the nearest integer has max error ±0.5:',
        ],
        equation: 'Percentage Error = (|Approximate Value − True Value| / True Value) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked Percentage Error & Significant Figures',
          body: '(a) Round 0.04058 to 2 significant figures: skip leading zeros "0.0", first 2 sig figs are 4 and 0, next digit is 5 (round up!) → 0.041! (b) A rope of true length 2.50 m is measured as 2.45 m. % Error = (|2.45 − 2.50| / 2.50) × 100% = (0.05 / 2.50) × 100% = 2.0%!',
        },
      },
    ],
    examTraps: [
      'Do NOT divide by the APPROXIMATE value in Percentage Error—always divide by the TRUE/EXACT value!',
      'In 0.003080, there are 4 significant figures (3, 0, 8, and trailing 0 after decimal), NOT 6!',
      'Notice the difference between "1/4 of her money" vs "1/4 OF THE REMAINDER" in word problems.',
    ],
    recap: [
      'BODMAS: convert mixed numbers to improper fractions first and invert divisor when dividing.',
      'Recurring decimals convert cleanly by multiplying by 10ⁿ and subtracting.',
      'Leading zeros are NEVER significant; trapped zeros and decimal trailing zeros ARE significant.',
      'Percentage Error = (|Error| / Exact Value) × 100%.',
    ],
    quiz: [
      {
        id: '3-1-1-q1',
        question: 'Evaluate (2½ + 1⅓) ÷ 23/6.',
        options: ['1/2', '1', '3/2', '2'],
        correctIndex: 1,
        explanation: '5/2 + 4/3 = (15 + 8)/6 = 23/6. Dividing 23/6 by 23/6 equals 1.',
      },
      {
        id: '3-1-1-q2',
        question: 'Express the recurring decimal 0.272727… as a fraction in its lowest terms.',
        options: ['3/11', '27/100', '9/33', '2/7'],
        correctIndex: 0,
        explanation: '100x − x = 27 → 99x = 27 → x = 27/99 = 3/11.',
      },
      {
        id: '3-1-1-q3',
        question: 'Correct 0.006485 to 2 significant figures.',
        options: ['0.01', '0.0064', '0.0065', '0.00649'],
        correctIndex: 2,
        explanation: 'First two significant digits after leading zeros are 6 and 4; the third digit 8 rounds 4 up to 5 → 0.0065.',
      },
      {
        id: '3-1-1-q4',
        question: 'A carpenter measures a 4.00 m plank as 4.10 m. Calculate his percentage error.',
        options: ['2.44%', '2.50%', '4.00%', '10.0%'],
        correctIndex: 1,
        explanation: '% Error = (|4.10 − 4.00| / 4.00) × 100% = (0.10 / 4.00) × 100% = 2.50%.',
      },
      {
        id: '3-1-1-q5',
        question: 'How many significant figures are in the measurement 0.05070 kg?',
        options: ['3', '4', '5', '6'],
        correctIndex: 1,
        explanation: 'Leading zeros (0.0) are not significant; 5, 0, 7, and trailing 0 after the decimal point give 4 significant figures.',
      },
      {
        id: '3-1-1-q6',
        question: 'A student spends 2/5 of his allowance on books and 1/3 OF THE REMAINDER on transport. What fraction of his original allowance is left?',
        options: ['4/15', '2/5', '3/5', '8/15'],
        correctIndex: 1,
        explanation: 'Remainder after books = 3/5. Transport = (1/3)(3/5) = 1/5. Left = 3/5 − 1/5 = 2/5.',
      },
      {
        id: '3-1-1-q7',
        question: 'What is the value of 0.12 × 0.04 written to 1 significant figure?',
        options: ['0.004', '0.005', '0.05', '0.0048'],
        correctIndex: 1,
        explanation: '0.12 × 0.04 = 0.0048, which rounds to 0.005 (1 s.f.).',
      },
      {
        id: '3-1-1-q8',
        question: 'If a stick’s length is reported as 15 cm to the nearest whole centimetre, within what interval does its true length L lie?',
        options: ['14 ≤ L < 16', '14.5 ≤ L < 15.5', '14.9 ≤ L < 15.1', '14.5 < L ≤ 15.0'],
        correctIndex: 1,
        explanation: 'Rounding to nearest 1 cm gives maximum absolute error ±0.5 cm, so [14.5, 15.5).',
      },
    ],
  },
  {
    topicId: '3-1-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Index (Exponent / Power)',
        definition:
          'In aⁿ, a is the base and n is the index/exponent indicating repeated multiplication (for positive integers) or roots/reciprocals (for negative/fractional exponents).',
      },
      {
        term: 'Zero & Negative Exponents',
        definition:
          'For any non-zero real number a: a⁰ = 1, and a⁻ⁿ = 1 / aⁿ (e.g. (2/3)⁻² = (3/2)² = 9/4).',
      },
      {
        term: 'Fractional Exponents',
        definition:
          'a^(1/n) = ⁿ√a, and a^(m/n) = (ⁿ√a)ᵐ (take the n-th root FIRST to keep numbers tiny, then raise to power m!).',
      },
      {
        term: 'Standard Form (Scientific Notation)',
        definition:
          'Writing very large or tiny numbers cleanly as A × 10ⁿ where 1 ≤ A < 10 and n is an integer.',
      },
    ],
    bigIdea:
      'Think of indices as power shortcuts—turning giant multiplications into simple additions of exponents, shrinking fractional roots instantly, and solving exponential equations like 8^(x−1) = 16 in three lines!',
    sections: [
      {
        title: '1. Complete Laws of Indices & Fast Mental Evaluation',
        paragraphs: [
          'Every index simplification uses these six unbreakable laws:',
        ],
        equation: 'aᵐ·aⁿ = aᵐ⁺ⁿ  |  aᵐ÷aⁿ = aᵐ⁻ⁿ  |  (aᵐ)ⁿ = aᵐⁿ  |  a⁰ = 1  |  a⁻ⁿ = 1/aⁿ  |  a^(m/n) = (ⁿ√a)ᵐ',
        bullets: [
          {
            label: 'Evaluate Fractional Negative Exponents in 5 Seconds',
            detail: 'Evaluate (27/8)^(−2/3): Negative flips the fraction → (8/27)^(2/3). Cube-root top & bottom FIRST → (2/3)² = 4/9!',
          },
          {
            label: 'Standard Form Operations',
            detail: '0.00045 = 4.5 × 10⁻⁴ (decimal moved 4 places RIGHT → −4). Multiply (3.0 × 10⁵) × (4.0 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴ (must keep 1 ≤ A < 10!).',
          },
        ],
      },
      {
        title: '2. Solving Indicial (Exponential) Equations',
        paragraphs: [
          'Type 1 (Same-Base Matching): Rewrite both sides using the same prime base (2, 3, or 5), then equate exponents. Type 2 (Hidden Quadratic): Substitute u = aˣ!',
        ],
        bullets: [
          {
            label: 'Type 1 Worked Example — 8^(x − 1) = 1 / 32',
            detail: 'Convert both sides to base 2: (2³)^(x−1) = 2⁻⁵ → 2^(3x−3) = 2⁻⁵ → 3x − 3 = −5 → 3x = −2 → x = −2/3!',
          },
          {
            label: 'Type 2 Worked Hidden Quadratic — 2^(2x) − 6·2ˣ + 8 = 0',
            detail: 'Notice 2^(2x) = (2ˣ)². Let u = 2ˣ → u² − 6u + 8 = 0 → (u − 2)(u − 4) = 0 → 2ˣ = 2 (x = 1) OR 2ˣ = 4 (x = 2)!',
          },
        ],
      },
      {
        title: '3. Common Exponential Trap Checks',
        paragraphs: [
          'Never split addition inside powers—(a + b)² ≠ a² + b², and 2ˣ + 2ˣ = 2·2ˣ = 2ˣ⁺¹ (NOT 4ˣ!).',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Fatal Index Mistakes!',
          body: '1. 2x⁰ = 2 × 1 = 2 (ONLY x has power 0!), whereas (2x)⁰ = 1!  2. 2⁻³ is POSITIVE +1/8, NEVER negative −8!',
        },
      },
    ],
    examTraps: [
      'a⁻ⁿ is a RECIPROCAL (1/aⁿ), NOT a negative number! E.g. 5⁻² = +1/25, never −25.',
      '2x⁰ = 2 (unless bracketed as (2x)⁰ = 1).',
      'Always adjust Standard Form so the leading coefficient lies strictly in 1 ≤ A < 10.',
    ],
    recap: [
      'Multiply matching bases → add powers; divide → subtract powers; power of a power → multiply exponents.',
      'a⁰ = 1 (a ≠ 0), a⁻ⁿ = 1/aⁿ, a^(m/n) = (ⁿ√a)ᵐ.',
      'Solve exponential equations by matching prime bases or substituting u = aˣ into a quadratic.',
    ],
    quiz: [
      {
        id: '3-1-2-q1',
        question: 'Evaluate (16 / 81)^(−3/4).',
        options: ['8/27', '27/8', '−27/8', '9/4'],
        correctIndex: 1,
        explanation: 'Flip for negative power → (81/16)^(3/4). Take 4th root → (3/2)³ = 27/8.',
      },
      {
        id: '3-1-2-q2',
        question: 'Solve for x: 9^(2x − 1) = 27^(x + 2).',
        options: ['4', '6', '8', '−4'],
        correctIndex: 2,
        explanation: 'Base 3: 3^(4x−2) = 3^(3x+6) → 4x − 2 = 3x + 6 → x = 8.',
      },
      {
        id: '3-1-2-q3',
        question: 'Simplify (3x² y⁻³) × (4x⁻¹ y⁵) ÷ (2x y⁰).',
        options: ['6 y²', '6 x y²', '6 x⁻¹ y²', '12 y²'],
        correctIndex: 0,
        explanation: 'Coeff: (3×4)/2 = 6; x: x^(2−1−1) = x⁰ = 1; y: y^(−3+5−0) = y² → 6y².',
      },
      {
        id: '3-1-2-q4',
        question: 'Express (4.5 × 10⁻⁴) × (6.0 × 10⁷) in proper standard form.',
        options: ['27 × 10³', '2.7 × 10⁴', '2.7 × 10³', '0.27 × 10⁵'],
        correctIndex: 1,
        explanation: '4.5 × 6.0 = 27; 10⁻⁴ × 10⁷ = 10³ → 27 × 10³ = 2.7 × 10⁴.',
      },
      {
        id: '3-1-2-q5',
        question: 'Solve for x if 3^(2x) − 12(3ˣ) + 27 = 0.',
        options: ['x = 1 or 2', 'x = 3 or 9', 'x = 1 or 3', 'x = 2 or 3'],
        correctIndex: 0,
        explanation: 'Let u = 3ˣ → u² − 12u + 27 = (u − 3)(u − 9) = 0 → 3ˣ = 3 (x=1) or 3ˣ = 9 (x=2).',
      },
      {
        id: '3-1-2-q6',
        question: 'What is the value of 5a⁰ + (5a)⁰ for a = 7?',
        options: ['1', '2', '6', '36'],
        correctIndex: 2,
        explanation: '5(1) + 1 = 5 + 1 = 6.',
      },
      {
        id: '3-1-2-q7',
        question: 'Simplify (2ⁿ⁺² + 2ⁿ) / 2ⁿ.',
        options: ['4', '5', '2²', '3'],
        correctIndex: 1,
        explanation: 'Factor 2ⁿ(2² + 1) / 2ⁿ = 4 + 1 = 5.',
      },
      {
        id: '3-1-2-q8',
        question: 'Find y if (0.25)^y = 32.',
        options: ['−2.5', '−2', '2.5', '−5'],
        correctIndex: 0,
        explanation: '0.25 = 1/4 = 2⁻², and 32 = 2⁵ → 2^(−2y) = 2⁵ → −2y = 5 → y = −2.5.',
      },
    ],
  },
  {
    topicId: '3-1-3',
    readMinutes: 9,
    definitions: [
      {
        term: 'Logarithm',
        definition:
          'The logarithm of a positive number x to base a (a > 0, a ≠ 1) is the exponent y to which base a must be raised to equal x: log_a(x) = y ⇔ aʸ = x.',
      },
      {
        term: 'Common & Natural Logarithms',
        definition:
          'Common log uses base 10 (written simply log x); Natural log uses Euler’s base e ≈ 2.718 (written ln x).',
      },
      {
        term: 'Characteristic & Mantissa',
        definition:
          'In base-10 log tables (log N = C + M), the Characteristic C is the integer power of 10 (bar notation 2̄ for −2), while the Mantissa M is the always-positive fractional decimal part.',
      },
    ],
    bigIdea:
      'Logarithms are simply Indices flipped backward: asking "what is log₂ 32?" just asks "2 to what power gives 32?" (Answer: 5!). That flip turns huge multiplications into simple additions!',
    sections: [
      {
        title: '1. Four Essential Laws & Change-of-Base Rule',
        paragraphs: [
          'Every log simplification uses the same four identities (when all bases match!):',
        ],
        equation: 'log_a(MN) = log_a M + log_a N  |  log_a(M/N) = log_a M − log_a N  |  log_a(Mᵏ) = k log_a M  |  log_a a = 1, log_a 1 = 0',
        bullets: [
          {
            label: 'Change of Base Rule',
            detail: 'log_b(x) = log_c(x) / log_c(b), giving the neat reciprocal shortcut: log_b(a) = 1 / log_a(b)! Example: log₄ 8 = (log₂ 8)/(log₂ 4) = 3 / 2!',
          },
          {
            label: 'Worked Log Condensation',
            detail: 'Simplify log₁₀ 50 + log₁₀ 4 − log₁₀ 2 = log₁₀[(50 × 4) / 2] = log₁₀ 100 = 2!',
          },
        ],
      },
      {
        title: '2. Solving Logarithmic Equations & Extraneous Roots',
        paragraphs: [
          'Remember: you can NEVER take the logarithm of zero or a negative number in real numbers! Always plug answers back into every log(…) argument to check they stay strictly POSITIVE (> 0):',
        ],
        bullets: [
          {
            label: 'Worked Log Equation — log₂(x) + log₂(x − 2) = 3',
            detail: 'Combine LHS: log₂[x(x − 2)] = 3. Convert to index form: x(x − 2) = 2³ = 8 → x² − 2x − 8 = 0 → (x − 4)(x + 2) = 0 → x = 4 or x = −2. Check: x = −2 makes log₂(−2) invalid! So ONLY x = 4!',
          },
        ],
      },
      {
        title: '3. Bar-Notation Logarithms (WAEC Table Calculations)',
        paragraphs: [
          'Write numbers in standard form A × 10ⁿ to get Characteristic n immediately (e.g. log 0.025 = log(2.5 × 10⁻²) = 2̄.3979 = −2 + 0.3979!). Notice ONLY the characteristic carries the bar minus—mantissa .3979 stays POSITIVE! Divide 2̄.4000 by 2? Make characteristic divisible by 2 first: 2̄ ÷ 2 = 1̄, .4000 ÷ 2 = .2000 → 1̄.2000; for 1̄.4000 ÷ 2, rewrite as (2̄ + 1.4000) ÷ 2 = 1̄.7000!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Fatal Log Mistakes!',
          body: '1. log(M + N) CANNOT be split into log M + log N (logs only split MULTIPLICATION, never addition!). 2. In bar notation 2̄.6000 × 3: 3×0.6 = 1.8 (+1 carry), 3×(−2) = −6; −6 + 1 = −5 → 5̄.8000 (NOT 6̄.8000!).',
        },
      },
    ],
    examTraps: [
      'Always reject negative solutions that make any log(expression) ≤ 0!',
      'log_a(x + y) ≠ log_a x + log_a y.',
      'In bar notation, only the integer characteristic is negative; the decimal mantissa is ALWAYS positive.',
    ],
    recap: [
      'log_a(x) = y ⇔ aʸ = x; log_a(1) = 0 and log_a(a) = 1.',
      'Sum of logs = log of product; difference = log of quotient; coefficient k moves up as exponent k.',
      'Change of base: log_b(x) = log_c(x) / log_c(b).',
      'Bar notation keeps mantissa positive while handling negative powers of 10 cleanly.',
    ],
    quiz: [
      {
        id: '3-1-3-q1',
        question: 'Evaluate log₃ 81 − log₅(1/25).',
        options: ['2', '4', '6', '8'],
        correctIndex: 2,
        explanation: 'log₃(3⁴) = 4; log₅(5⁻²) = −2. 4 − (−2) = 6.',
      },
      {
        id: '3-1-3-q2',
        question: 'Simplify 2 log₁₀ 5 + log₁₀ 8 − log₁₀ 2.',
        options: ['1', '2', '3', '10'],
        correctIndex: 1,
        explanation: 'log₁₀(5² × 8 ÷ 2) = log₁₀(25 × 4) = log₁₀ 100 = 2.',
      },
      {
        id: '3-1-3-q3',
        question: 'Solve for x: log₂(x) + log₂(x − 6) = 4.',
        options: ['x = −2 or 8', 'x = 8 only', 'x = 2 only', 'x = 10'],
        correctIndex: 1,
        explanation: 'x(x − 6) = 2⁴ = 16 → x² − 6x − 16 = (x − 8)(x + 2) = 0. Reject −2 since log₂(−2) is undefined → x = 8.',
      },
      {
        id: '3-1-3-q4',
        question: 'Given log₁₀ 2 = 0.3010 and log₁₀ 3 = 0.4771, find log₁₀ 12.',
        options: ['0.7781', '1.0791', '0.9030', '1.2552'],
        correctIndex: 1,
        explanation: '12 = 2² × 3 → log 12 = 2(0.3010) + 0.4771 = 0.6020 + 0.4771 = 1.0791.',
      },
      {
        id: '3-1-3-q5',
        question: 'Evaluate log₈ 32.',
        options: ['5/3', '3/5', '4', '2/3'],
        correctIndex: 0,
        explanation: 'Change to base 2: (log₂ 32)/(log₂ 8) = 5/3.',
      },
      {
        id: '3-1-3-q6',
        question: 'Divide 1̄.4000 by 2 in logarithmic bar notation.',
        options: ['1̄.2000', '1̄.7000', '0.7000', '2̄.7000'],
        correctIndex: 1,
        explanation: 'Rewrite 1̄.4000 as (−2 + 1.4000) so −2 divides cleanly by 2 → −1 + 0.7000 = 1̄.7000.',
      },
      {
        id: '3-1-3-q7',
        question: 'If log_x 64 = 3, find x.',
        options: ['2', '4', '8', '16'],
        correctIndex: 1,
        explanation: 'x³ = 64 = 4³ → x = 4.',
      },
      {
        id: '3-1-3-q8',
        question: 'Simplify log₁₀(0.001).',
        options: ['−3', '−2', '3', '−0.001'],
        correctIndex: 0,
        explanation: '0.001 = 10⁻³, so log₁₀(10⁻³) = −3.',
      },
    ],
  },
  {
    topicId: '3-1-4',
    readMinutes: 8,
    definitions: [
      {
        term: 'Surd',
        definition:
          'An irrational root of a rational number that cannot be simplified into an exact terminating or repeating decimal (e.g. √2, √3, ∛5; NOT √9 = 3).',
      },
      {
        term: 'Like (Similar) Surds',
        definition:
          'Surds simplified down to the exact same irrational radical (e.g. 5√2 and 3√2), which can be added or subtracted directly.',
      },
      {
        term: 'Conjugate Surd & Rationalising the Denominator',
        definition:
          'The conjugate of (a + b√c) is (a − b√c). Multiplying numerator and denominator by the conjugate clears square roots from the denominator via difference of two squares: (a + b√c)(a − b√c) = a² − b²c.',
      },
    ],
    bigIdea:
      'Think of √2 like an algebra variable x: you can simplify √72 into 6√2 just by pulling out the biggest square factor 36—and multiplying a binomial denominator by its twin sign-flipped Conjugate kills the root completely!',
    sections: [
      {
        title: '1. Simplifying, Adding & Multiplying Surds',
        paragraphs: [
          'Always factor out the LARGEST perfect square (4, 9, 16, 25, 36, 49, 64, 81, 100…) inside the root:',
        ],
        equation: '√(a·b) = √a · √b   |   √(a/b) = √a / √b   |   (a√c)² = a²c',
        bullets: [
          {
            label: 'Worked Simplification — √75 + √48 − √27',
            detail: '√75 = √(25×3) = 5√3; √48 = √(16×3) = 4√3; √27 = √(9×3) = 3√3. Combine like √3 terms: 5√3 + 4√3 − 3√3 = 6√3!',
          },
          {
            label: 'Reverse Trick — Expressing a√b as Single Surd',
            detail: 'Write 5√3 as a single root: √(5² × 3) = √(25 × 3) = √75!',
          },
        ],
      },
      {
        title: '2. Rationalising Monomial & Binomial Denominators',
        paragraphs: [
          'Leave NO square root sitting in a denominator:',
        ],
        bullets: [
          {
            label: 'Monomial Denominator (a / √b)',
            detail: 'Multiply top and bottom by √b: 12 / √3 = (12√3) / (√3·√3) = 12√3 / 3 = 4√3!',
          },
          {
            label: 'Binomial Denominator — Multiply by Conjugate!',
            detail: 'Simplify 14 / (3 − √2): Multiply top and bottom by (3 + √2). Denominator = 3² − (√2)² = 9 − 2 = 7. Result = 14(3 + √2) / 7 = 2(3 + √2) = 6 + 2√2!',
          },
        ],
      },
      {
        title: '3. Equating Rational & Irrational Parts',
        paragraphs: [
          'If p + q√3 = 7 − 5√3 (with p, q rational), you can immediately match rational to rational and root coefficient to root coefficient: p = 7 and q = −5!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Never Split Addition Inside a Root!',
          body: '√(a + b) ≠ √a + √b! Check: √(9 + 16) = √25 = 5, NOT √9 + √16 = 3 + 4 = 7!! And remember (a + √b)² = a² + 2a√b + b (never forget the middle 2a√b term!).',
        },
      },
    ],
    examTraps: [
      '√(a² + b²) ≠ a + b! Square roots ONLY split over multiplication and division, never addition/subtraction.',
      'When squaring (2 − √3)², remember the middle term: 4 − 4√3 + 3 = 7 − 4√3.',
      'Multiply BOTH numerator and denominator by the exact same conjugate (a ∓ b√c).',
    ],
    recap: [
      'Factor out largest perfect squares to express surds in simplest form k√p.',
      'Only like surds (same radical √p) can be combined by addition/subtraction.',
      'Conjugate of (a + b√c) is (a − b√c), giving rational product a² − b²c.',
    ],
    quiz: [
      {
        id: '3-1-4-q1',
        question: 'Simplify √50 + √32 − √18.',
        options: ['4√2', '6√2', '8√2', '12√2'],
        correctIndex: 1,
        explanation: '5√2 + 4√2 − 3√2 = 6√2.',
      },
      {
        id: '3-1-4-q2',
        question: 'Rationalise the denominator of 6 / (√5 − √2).',
        options: ['2(√5 − √2)', '2(√5 + √2)', '√5 + √2', '6(√5 + √2)/7'],
        correctIndex: 1,
        explanation: 'Multiply by (√5 + √2): denominator = 5 − 2 = 3. 6(√5 + √2)/3 = 2(√5 + √2).',
      },
      {
        id: '3-1-4-q3',
        question: 'Expand and simplify (3 − √5)².',
        options: ['4', '14', '14 − 6√5', '9 − 5√5'],
        correctIndex: 2,
        explanation: '3² − 2(3)(√5) + (√5)² = 9 − 6√5 + 5 = 14 − 6√5.',
      },
      {
        id: '3-1-4-q4',
        question: 'Express 4√5 as a single square root.',
        options: ['√20', '√45', '√80', '√100'],
        correctIndex: 2,
        explanation: '4√5 = √(16 × 5) = √80.',
      },
      {
        id: '3-1-4-q5',
        question: 'If (2 + √3)/(2 − √3) = a + b√3, where a and b are integers, find a and b.',
        options: ['a = 7, b = 4', 'a = 7, b = −4', 'a = 4, b = 7', 'a = 1, b = 4'],
        correctIndex: 0,
        explanation: 'Multiply by (2 + √3): (2 + √3)² / (4 − 3) = (4 + 4√3 + 3) / 1 = 7 + 4√3 → a = 7, b = 4.',
      },
      {
        id: '3-1-4-q6',
        question: 'Which of the following numbers is NOT a surd?',
        options: ['√12', '√27', '√(49/9)', '√18'],
        correctIndex: 2,
        explanation: '√(49/9) = 7/3, an exact rational number.',
      },
      {
        id: '3-1-4-q7',
        question: 'Simplify √72 / √8.',
        options: ['3', '3√2', '9', '6'],
        correctIndex: 0,
        explanation: '√(72 / 8) = √9 = 3.',
      },
      {
        id: '3-1-4-q8',
        question: 'Find x if √x + √x = √32.',
        options: ['4', '8', '16', '32'],
        correctIndex: 1,
        explanation: '2√x = √32 = 4√2 → √x = 2√2 = √8 → x = 8.',
      },
    ],
  },
  {
    topicId: '3-1-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Set & Cardinality n(A)',
        definition:
          'A well-defined collection of distinct elements; cardinality n(A) is the number of elements inside set A.',
      },
      {
        term: 'Subsets & Power Set',
        definition:
          'Set A is a subset of B (A ⊆ B) if every member of A belongs to B. A set with n elements has exactly 2ⁿ subsets (and 2ⁿ − 1 proper subsets).',
      },
      {
        term: 'Union (∪), Intersection (∩) & Complement (A′)',
        definition:
          'A ∪ B contains elements in A OR B (or both); A ∩ B contains elements common to BOTH A and B; Complement A′ contains all universal elements U NOT in A.',
      },
    ],
    bigIdea:
      'Venn diagrams solve "how many students play BOTH football and basketball, or NEITHER?" in 20 seconds—just ALWAYS fill the innermost intersection (centre) FIRST and subtract outward!',
    sections: [
      {
        title: '1. Notation, Subsets (2ⁿ) & De Morgan’s Laws',
        paragraphs: [
          'Distinguish clearly between empty set ∅ = {} (cardinality 0, 1 subset) and {0} (cardinality 1, contains element 0!):',
        ],
        equation: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)   |   De Morgan: (A ∪ B)′ = A′ ∩ B′   &   (A ∩ B)′ = A′ ∪ B′',
        bullets: [
          {
            label: 'Counting Subsets Shortcut',
            detail: 'If P = {a, b, c, d}, n(P) = 4 → total subsets = 2⁴ = 16 (including ∅ and P itself); proper subsets (excluding P) = 16 − 1 = 15!',
          },
        ],
      },
      {
        title: '2. Solving 2-Set & 3-Set Venn Diagram Word Problems',
        paragraphs: [
          'Follow the Centre-Outward Rule cleanly:',
        ],
        bullets: [
          {
            label: 'Worked 2-Set School Survey Problem',
            detail: 'In a class of 50 students, 32 study Biology, 28 study Chemistry, and 6 study NEITHER. How many study BOTH? First find union: n(B ∪ C) = 50 − 6 = 44. Then n(B ∩ C) = 32 + 28 − 44 = 60 − 44 = 16 study BOTH! ("Biology ONLY" = 32 − 16 = 16; "Chemistry ONLY" = 28 − 16 = 12).',
          },
          {
            label: '3-Set Venn Formula & Centre-Outward Method',
            detail: 'Place x in the triple overlap n(A ∩ B ∩ C) first! Then compute each pairwise-only sliver as [n(pair) − x], then each single-only circle as [n(circle) − (three inner pieces)], and sum all 7 regions + outside "neither" = n(U)!',
          },
        ],
      },
      {
        title: '3. Disjoint Sets & Shading Venn Regions',
        paragraphs: [
          'Two sets with NO common elements are Disjoint: A ∩ B = ∅, so n(A ∪ B) = n(A) + n(B). Remember: A − B = A ∩ B′ means elements in A ONLY (outside B).',
        ],
        callout: {
          kind: 'exam-trap',
          title: '"Likes Physics" ≠ "Likes Physics ONLY"!',
          body: 'When a Venn problem says "30 students like Physics", that 30 covers the ENTIRE Physics circle—including students who also like Chemistry! Always subtract the intersection to get "Physics ONLY".',
        },
      },
    ],
    examTraps: [
      '{∅} is NOT the empty set—it is a set with 1 element (the symbol ∅)! The true empty set is ∅ or {}.',
      'Always subtract the "neither" outside count from Total U BEFORE using n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
      'Number of subsets of an n-element set is 2ⁿ (proper subsets = 2ⁿ − 1).',
    ],
    recap: [
      'Total subsets = 2ⁿ; disjoint sets satisfy A ∩ B = ∅.',
      'Two-set cardinality: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
      'Fill 2-set and 3-set Venn diagrams from the innermost intersection outward.',
      'De Morgan’s Laws: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.',
    ],
    quiz: [
      {
        id: '3-1-5-q1',
        question: 'In a class of 40 students, 25 offer Economics, 22 offer Government, and 5 offer neither subject. How many students offer BOTH subjects?',
        options: ['5', '10', '12', '17'],
        correctIndex: 2,
        explanation: 'n(E ∪ G) = 40 − 5 = 35. n(E ∩ G) = 25 + 22 − 35 = 12.',
      },
      {
        id: '3-1-5-q2',
        question: 'How many subsets does the set K = {2, 4, 6, 8, 10} have?',
        options: ['5', '10', '16', '32'],
        correctIndex: 3,
        explanation: 'n(K) = 5 → number of subsets = 2⁵ = 32.',
      },
      {
        id: '3-1-5-q3',
        question: 'Given U = {1, 2, 3, 4, 5, 6, 7}, A = {1, 3, 5, 7}, and B = {2, 3, 5, 7}, find (A ∪ B)′.',
        options: ['{4, 6}', '{1, 2, 4, 6}', '{3, 5, 7}', '∅'],
        correctIndex: 0,
        explanation: 'A ∪ B = {1, 2, 3, 5, 7}; elements of U not in A ∪ B are {4, 6}.',
      },
      {
        id: '3-1-5-q4',
        question: 'In the class question above (40 students, 25 Economics, 22 Government, 12 both), how many students offer Economics ONLY?',
        options: ['10', '12', '13', '25'],
        correctIndex: 2,
        explanation: 'Economics only = 25 − 12 = 13 students.',
      },
      {
        id: '3-1-5-q5',
        question: 'By De Morgan’s Law, (P ∩ Q)′ is always equal to:',
        options: ['P′ ∩ Q′', 'P′ ∪ Q′', 'P ∪ Q', '(P ∪ Q)′'],
        correctIndex: 1,
        explanation: 'Complement flips ∩ into ∪: (P ∩ Q)′ = P′ ∪ Q′.',
      },
      {
        id: '3-1-5-q6',
        question: 'If P = {x : x is a prime factor of 30}, what is n(P)?',
        options: ['2', '3', '4', '8'],
        correctIndex: 1,
        explanation: '30 = 2 × 3 × 5 → P = {2, 3, 5}, so n(P) = 3.',
      },
      {
        id: '3-1-5-q7',
        question: 'If two sets X and Y are disjoint and n(X) = 8, n(Y) = 11, what is n(X ∪ Y)?',
        options: ['3', '8', '19', '88'],
        correctIndex: 2,
        explanation: 'Disjoint means n(X ∩ Y) = 0, so n(X ∪ Y) = 8 + 11 = 19.',
      },
      {
        id: '3-1-5-q8',
        question: 'How many elements belong to the set {∅}?',
        options: ['0', '1', '2', 'Infinite'],
        correctIndex: 1,
        explanation: '{∅} is a set containing one element (the empty set symbol ∅).',
      },
    ],
  },
];
