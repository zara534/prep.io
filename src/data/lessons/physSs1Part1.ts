import { TopicLesson } from './types';

export const PHYS_SS1_PART_1: TopicLesson[] = [
  {
    topicId: '2-1-0',
    readMinutes: 9,
    diagramId: 'vernier-micrometer',
    definitions: [
      {
        term: 'Physical Quantity',
        definition:
          'Any measurable property of a body or phenomenon expressed completely by a numerical magnitude and a standard unit (e.g. 5.0 kg, 12.4 m/s).',
      },
      {
        term: 'Fundamental (Base) Quantities',
        definition:
          'Independent physical quantities that cannot be derived from other quantities (Length, Mass, Time, Electric Current, Thermodynamic Temperature, Amount of Substance, Luminous Intensity).',
      },
      {
        term: 'Derived Quantities',
        definition:
          'Quantities obtained by multiplying or dividing two or more fundamental quantities (e.g. Speed = L/T, Force = M·L/T², Pressure = M/(L·T²)).',
      },
      {
        term: 'Dimension of a Physical Quantity',
        definition:
          'The expression showing how a physical quantity depends on the fundamental powers of Mass [M], Length [L], and Time [T].',
      },
    ],
    bigIdea:
      'Saying "the wire is 5" tells us nothing—5 metres, 5 millimetres, or 5 seconds? Exact measurement tools and SI dimensions turn everyday guesses into real engineering.',
    sections: [
      {
        title: '1. Fundamental vs Derived Quantities & Dimensional Analysis',
        paragraphs: [
          'The International System (SI) rests on seven base quantities. Every other quantity in WAEC & JAMB Physics is built by combining them, which lets you check if an equation is dimensionally valid before trusting it:',
        ],
        table: {
          headers: ['Quantity', 'Formula / Definition', 'SI Unit', 'Dimension'],
          rows: [
            ['Mass, Length, Time', 'Base quantities', 'kg, m, s', '[M], [L], [T]'],
            ['Velocity (v)', 'Displacement ÷ time', 'm s⁻¹', '[L T⁻¹]'],
            ['Acceleration (a)', 'Change in velocity ÷ time', 'm s⁻²', '[L T⁻²]'],
            ['Force (F)', 'Mass × acceleration (ma)', 'N (kg m s⁻²)', '[M L T⁻²]'],
            ['Work / Energy (W)', 'Force × distance', 'J (N m)', '[M L² T⁻²]'],
            ['Power (P)', 'Work ÷ time', 'W (J s⁻¹)', '[M L² T⁻³]'],
            ['Pressure (p)', 'Force ÷ area', 'Pa (N m⁻²)', '[M L⁻¹ T⁻²]'],
          ],
        },
        bullets: [
          {
            label: 'Two Rules of Dimensions',
            detail: '(1) Only quantities with IDENTICAL dimensions can be added or subtracted (you cannot add Force to Energy). (2) Dimensionless constants like π, ½, and sin θ do not alter dimensions.',
          },
          {
            label: 'Worked Example — Check v² = u² + 2as',
            detail: 'LHS: [v²] = [L T⁻¹]² = [L² T⁻²]. RHS: [u²] = [L² T⁻²]; [2as] = [L T⁻²][L] = [L² T⁻²]. Since all three terms share [L² T⁻²], the equation is dimensionally consistent!',
          },
        ],
      },
      {
        title: '2. Precision Length, Mass & Time Instruments',
        paragraphs: [
          'Different measurements demand different precision (least count). A metre rule reads to 0.1 cm (1 mm), Vernier callipers to 0.01 cm (0.1 mm), and a micrometer screw gauge to 0.01 mm (0.001 cm):',
        ],
        bullets: [
          {
            label: 'Vernier Callipers (Least Count = 0.01 cm)',
            detail: 'Outside jaws measure external diameter; inside jaws measure internal diameter of pipes; tail/depth blade measures depth. Reading = Main Scale Reading (MSR in cm) + (Vernier mark coinciding × 0.01 cm).',
          },
          {
            label: 'Micrometer Screw Gauge (Least Count = 0.01 mm)',
            detail: '1 full turn advances spindle by 0.5 mm over 50 circular thimble marks (0.5 ÷ 50 = 0.01 mm). Used for wire thickness and paper sheets. Always close gently with the ratchet knob! Reading = Sleeve (mm or 0.5 mm) + (Thimble × 0.01 mm).',
          },
          {
            label: 'Mass vs Weight Instruments',
            detail: 'Mass (amount of matter, kg, scalar, invariant everywhere) is measured with a Beam Balance or Chemical Balance. Weight (W = mg, newton N, vector, varies with gravity) is measured with a Spring Balance.',
          },
        ],
        callout: {
          kind: 'example',
          title: 'Worked Zero-Error Problem',
          body: 'A micrometer has a positive zero error of +0.03 mm. When measuring a copper wire, sleeve = 2.5 mm and thimble = 18. Raw reading = 2.5 + 0.18 = 2.68 mm. Corrected reading = 2.68 − (+0.03) = 2.65 mm! (For negative zero error −e, subtract a negative → ADD e).',
        },
      },
      {
        title: '3. Accuracy, Precision, Systematic & Random Errors',
        paragraphs: [
          'No measurement is ever 100% exact. Knowing how errors creep in helps you design clean practical experiments:',
        ],
        bullets: [
          {
            label: 'Systematic Error (Zero Error / Calibration Shift)',
            detail: 'Consistent error shifting all readings in the same direction (e.g. parallax error from viewing at an angle, or unzeroed pointer). Repeating readings does NOT remove systematic error—you must recalibrate or subtract zero error.',
          },
          {
            label: 'Random Error (Human Reaction Time / Fluctuations)',
            detail: 'Unpredictable scatter above and below the true value (e.g. starting/stopping a stopwatch on a pendulum). Reduced by taking 3–5 repeated readings (e.g. timing 20 oscillations instead of 1!) and averaging.',
          },
          {
            label: 'Accuracy vs Precision',
            detail: 'Accuracy is closeness to the true accepted value; Precision is how tightly repeated readings cluster together (and smaller least count like 0.01 mm).',
          },
        ],
      },
    ],
    examTraps: [
      'Spring balance measures WEIGHT (Newtons), NOT mass (kg)—on the Moon a spring balance reading drops to 1/6th, while a beam balance reads the exact same mass.',
      'Positive zero error is SUBTRACTED from raw scale reading; negative zero error is ADDED.',
      'Luminous intensity (candela) and electric current (ampere) are FUNDAMENTAL quantities—voltage (volt) and electric charge (coulomb = A·s) are DERIVED!',
    ],
    recap: [
      'Seven SI base units: m, kg, s, A, K, mol, cd.',
      'Least counts: Metre rule (0.1 cm), Vernier callipers (0.01 cm), Micrometer screw gauge (0.01 mm).',
      'Dimensions check equation consistency: every added/equated term must reduce to the same powers of [M], [L], and [T].',
      'Beam balance measures mass; spring balance measures weight.',
    ],
    quiz: [
      {
        id: '2-1-0-q1',
        question: 'Which of the following is a fundamental physical quantity?',
        options: ['Velocity', 'Electric charge', 'Electric current', 'Force'],
        correctIndex: 2,
        explanation: 'Electric current (Ampere) is one of the seven SI base quantities; charge (Q = It) is derived.',
      },
      {
        id: '2-1-0-q2',
        question: 'What is the dimension of Pressure (Force ÷ Area)?',
        options: ['[M L T⁻²]', '[M L⁻¹ T⁻²]', '[M L² T⁻²]', '[M L⁻¹ T⁻¹]'],
        correctIndex: 1,
        explanation: 'Force is [M L T⁻²] and Area is [L²], so [M L T⁻²] / [L²] = [M L⁻¹ T⁻²].',
      },
      {
        id: '2-1-0-q3',
        question: 'Which instrument has the highest precision (smallest least count) for measuring the diameter of a thin fuse wire?',
        options: ['Metre rule', 'Tape measure', 'Vernier callipers', 'Micrometer screw gauge'],
        correctIndex: 3,
        explanation: 'A micrometer screw gauge has a least count of 0.01 mm (0.001 cm), ten times finer than Vernier callipers.',
      },
      {
        id: '2-1-0-q4',
        question: 'A Vernier callipers shows 3.2 cm on the main scale just before the zero mark, and the 6th Vernier division coincides with a main scale mark. What is the reading?',
        options: ['3.206 cm', '3.26 cm', '3.80 cm', '3.26 mm'],
        correctIndex: 1,
        explanation: 'Reading = 3.2 cm + (6 × 0.01 cm) = 3.26 cm.',
      },
      {
        id: '2-1-0-q5',
        question: 'Why does a student time 20 complete oscillations of a simple pendulum instead of 1 oscillation?',
        options: [
          'To increase the acceleration due to gravity g',
          'To reduce the fractional effect of human reaction-time error',
          'Because 1 oscillation cannot be counted with a stopwatch',
          'To eliminate systematic zero error in the metre rule',
        ],
        correctIndex: 1,
        explanation: 'Dividing a ~0.2 s reaction-time error across 20 swings makes the error in each period T only ~0.01 s.',
      },
      {
        id: '2-1-0-q6',
        question: 'Which pair of instruments measures Mass and Weight respectively?',
        options: [
          'Spring balance and beam balance',
          'Chemical beam balance and spring balance',
          'Micrometer and Vernier callipers',
          'Top-pan balance and hydrometer',
        ],
        correctIndex: 1,
        explanation: 'A beam/chemical balance compares masses against standard masses; a spring balance measures gravitational pull (weight).',
      },
      {
        id: '2-1-0-q7',
        question: 'If a micrometer screw gauge has a negative zero error of −0.02 mm and displays 1.45 mm on a wire, the true diameter is:',
        options: ['1.43 mm', '1.45 mm', '1.47 mm', '1.25 mm'],
        correctIndex: 2,
        explanation: 'True reading = 1.45 − (−0.02) = 1.47 mm.',
      },
      {
        id: '2-1-0-q8',
        question: 'Two physical quantities have dimensions [M L² T⁻²] and [M L² T⁻³]. What are they respectively?',
        options: [
          'Force and Work',
          'Energy and Power',
          'Momentum and Impulse',
          'Pressure and Energy',
        ],
        correctIndex: 1,
        explanation: 'Work/Energy = F×d = [M L² T⁻²]; Power = Work/time = [M L² T⁻³].',
      },
    ],
  },
  {
    topicId: '2-1-1',
    readMinutes: 7,
    definitions: [
      {
        term: 'Scalar Quantity',
        definition:
          'A physical quantity completely specified by its magnitude (numerical size) and unit alone, with no spatial direction.',
      },
      {
        term: 'Magnitude',
        definition:
          'The size or absolute numerical value of a physical measurement regardless of direction.',
      },
      {
        term: 'Scalar Addition',
        definition:
          'Combining scalar quantities of the same unit using ordinary arithmetic rules (e.g. 3 kg + 5 kg = 8 kg).',
      },
    ],
    bigIdea:
      'If you pour 2 litres of water into a bucket containing 3 litres, you ALWAYS get 5 litres—direction has nothing to do with it. That is the simplicity of scalars.',
    sections: [
      {
        title: '1. Identifying Scalar Quantities in Exams',
        paragraphs: [
          'WAEC and JAMB love throwing mixed lists of physical quantities and asking you to pick the only scalar (or only vector). Remember: any quantity formed from Mass, Length/Path, Time, Energy, Temperature, or Pressure without pointing in space is a scalar:',
        ],
        bullets: [
          {
            label: 'Common Scalars',
            detail: 'Distance, speed, mass, time, temperature, density, volume, area, work, energy (kinetic & potential), power, pressure, electric charge, voltage (p.d.), resistance, frequency, and wavelength.',
          },
          {
            label: 'Scalar Counterparts of Vectors',
            detail: 'Distance is the scalar partner of displacement; Speed is the scalar partner of velocity; Mass is a scalar while Weight (mg) is a vector!',
          },
          {
            label: 'Important Subtle Cases',
            detail: 'Electric CURRENT has a circuit direction arrow along wires, yet it adds algebraically at junctions (I = I₁ + I₂) rather than by triangle vector law—so electric current is treated as a SCALAR! Energy and Power are scalars even though Force and Velocity are vectors.',
          },
        ],
      },
      {
        title: '2. Rules for Combining Scalars & Sign Conventions',
        paragraphs: [
          'Scalars obey ordinary high-school arithmetic—provided every quantity shares identical dimensions and units:',
        ],
        bullets: [
          {
            label: 'Unit Matching Before Addition',
            detail: 'Never add 500 g to 2 kg as 502! Convert first: 0.5 kg + 2.0 kg = 2.5 kg.',
          },
          {
            label: 'Negative Scalars Mean Deficit, Not Direction',
            detail: 'A temperature of −10°C or a potential energy of −20 J simply sits below zero on a scale—neither points "left" or "South".',
          },
          {
            label: 'Average Speed vs Distance',
            detail: 'If a cyclist rides 3 km East then 4 km North in 2 hours, total distance is 3 + 4 = 7 km (scalar addition!), NOT 5 km.',
          },
        ],
      },
      {
        title: '3. Worked Scalar vs Vector Comparison',
        paragraphs: [
          'Notice how walking around a block exposes the real difference between distance/speed and displacement/velocity:',
        ],
        table: {
          headers: ['Scalar Quantity', 'Direction?', 'SI Unit', 'Vector Twin'],
          rows: [
            ['Distance (d)', 'No', 'm', 'Displacement (s)'],
            ['Speed (v)', 'No', 'm/s', 'Velocity (v⃗)'],
            ['Mass (m)', 'No', 'kg', 'Weight (W = mg)'],
            ['Work / Energy (E)', 'No', 'J', 'Torque / Moment (N·m)'],
            ['Temperature (T)', 'No', 'K', '— (No vector twin)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Example — Round Trip on a Track',
          body: 'An athlete completes 1 full lap of a circular 400 m track in 50 s. Distance covered (scalar) = 400 m; Average speed (scalar) = 400 ÷ 50 = 8.0 m/s. Meanwhile, Displacement = 0 m and Average velocity = 0 m/s!',
        },
      },
    ],
    examTraps: [
      'Pressure is a SCALAR (acts equally in all directions at a given depth in a fluid), even though Force is a vector!',
      'Work and Energy (J) are SCALARS—never assign a compass direction to kinetic energy.',
      'A negative sign on Celsius temperature (−5°C) or electric charge (−2 C) does NOT turn a scalar into a vector.',
    ],
    recap: [
      'Scalars possess magnitude and unit only—zero direction.',
      'Scalars combine by ordinary arithmetic once units match.',
      'Key exam scalars: mass, distance, speed, time, work, energy, power, pressure, temperature, charge, and current.',
    ],
    quiz: [
      {
        id: '2-1-1-q1',
        question: 'Which statement accurately defines a scalar quantity?',
        options: [
          'A quantity with both magnitude and direction',
          'A quantity completely defined by magnitude and unit alone',
          'Any quantity measured with a ruler',
          'A quantity that always has a constant numerical value',
        ],
        correctIndex: 1,
        explanation: 'Scalars have size (magnitude) and unit only, without spatial direction.',
      },
      {
        id: '2-1-1-q2',
        question: 'Which group contains ONLY scalar quantities?',
        options: [
          'Velocity, acceleration, mass',
          'Speed, work, pressure, temperature',
          'Displacement, force, density',
          'Momentum, energy, time',
        ],
        correctIndex: 1,
        explanation: 'Speed, work, pressure, and temperature all have magnitude without direction.',
      },
      {
        id: '2-1-1-q3',
        question: 'A runner moves 60 m East, turns back and runs 40 m West. Total distance covered is:',
        options: ['20 m East', '20 m', '100 m', '100 m East'],
        correctIndex: 2,
        explanation: 'Distance is a scalar, so total path lengths add directly: 60 + 40 = 100 m.',
      },
      {
        id: '2-1-1-q4',
        question: 'Which of these quantities is a scalar even though Force is a vector?',
        options: ['Momentum', 'Weight', 'Work done', 'Acceleration'],
        correctIndex: 2,
        explanation: 'Work is the dot product of force and displacement (F·s cos θ), producing a pure scalar in joules.',
      },
      {
        id: '2-1-1-q5',
        question: 'If two masses 750 g and 1.25 kg are placed together on a balance pan, total mass is:',
        options: ['751.25 g', '2.00 kg', '875 g', '200 g'],
        correctIndex: 1,
        explanation: 'Convert 750 g = 0.75 kg, then add algebraically: 0.75 kg + 1.25 kg = 2.00 kg.',
      },
      {
        id: '2-1-1-q6',
        question: 'What does a negative sign mean on a scalar quantity like −15°C?',
        options: [
          'Heat is moving Westward',
          'Temperature sits 15 degrees below the 0°C ice-point scale mark',
          'Temperature has suddenly become a vector',
          'The thermometer has a negative mass',
        ],
        correctIndex: 1,
        explanation: 'Signs on scalars denote position below an arbitrary zero reference or deficit, not spatial direction.',
      },
      {
        id: '2-1-1-q7',
        question: 'A bus travels 120 km in 2 hours and immediately returns 120 km in 3 hours. Its average speed for the whole trip is:',
        options: ['0 km/h', '48 km/h', '50 km/h', '60 km/h'],
        correctIndex: 1,
        explanation: 'Average speed = Total distance ÷ Total time = (120 + 120) ÷ (2 + 3) = 240 ÷ 5 = 48 km/h.',
      },
      {
        id: '2-1-1-q8',
        question: 'Which scalar quantity gives the same numerical value at the Earth’s equator, poles, and on the Moon?',
        options: ['Weight', 'Gravitational field strength', 'Mass', 'Terminal velocity'],
        correctIndex: 2,
        explanation: 'Mass depends solely on the amount of matter in the body and is scalar and invariant.',
      },
    ],
  },
  {
    topicId: '2-1-2',
    readMinutes: 10,
    diagramId: 'projectile-motion',
    definitions: [
      {
        term: 'Vector Quantity',
        definition:
          'A physical quantity completely specified by both magnitude (with unit) AND a specific direction in space (e.g. Displacement, Velocity, Force, Acceleration, Momentum, Electric Field).',
      },
      {
        term: 'Resultant Vector',
        definition:
          'A single vector that produces the exact same physical effect as two or more vectors acting together.',
      },
      {
        term: 'Equilibrant',
        definition:
          'A single force equal in magnitude to the resultant force of a system, but acting in the EXACT OPPOSITE direction to keep the body in equilibrium.',
      },
      {
        term: 'Resolution of a Vector',
        definition:
          'Splitting a single tilted vector F into two mutually perpendicular components (typically horizontal Fx = F cos θ and vertical Fy = F sin θ).',
      },
    ],
    bigIdea:
      'If two friends pull a stuck car—one East with 300 N and one North with 400 N—they do not get 700 N. The car moves diagonally North-East with √(300² + 400²) = 500 N!',
    sections: [
      {
        title: '1. Resultant of Two Vectors (Angle Rules & Parallelogram Law)',
        paragraphs: [
          'Two forces F₁ and F₂ acting at angle θ between them have resultant R given by the Cosine Rule form of the Parallelogram Law (note the PLUS sign because θ is the external angle between tails):',
        ],
        equation: 'R = √(F₁² + F₂² + 2 F₁ F₂ cos θ)',
        bullets: [
          {
            label: 'Maximum Resultant (θ = 0°, parallel)',
            detail: 'Rmax = F₁ + F₂ (forces pull in the exact same direction).',
          },
          {
            label: 'Minimum Resultant (θ = 180°, antiparallel)',
            detail: 'Rmin = |F₁ − F₂| (forces pull directly opposite each other). Every valid resultant MUST lie between |F₁ − F₂| and (F₁ + F₂)!',
          },
          {
            label: 'Perpendicular Vectors (θ = 90°)',
            detail: 'cos 90° = 0, so R = √(F₁² + F₂²), and direction angle α from F₁ satisfies tan α = F₂ / F₁. (Classic 3-4-5 and 6-8-10 right triangles!)',
          },
        ],
      },
      {
        title: '2. Resolution of Vectors into Perpendicular Components',
        paragraphs: [
          'To add 3 or more forces at odd angles, split each force F inclined at angle θ to the horizontal x-axis into clean horizontal and vertical parts:',
        ],
        equation: 'Fx = F cos θ   |   Fy = F sin θ   |   R = √(ΣFx² + ΣFy²)',
        bullets: [
          {
            label: 'Step 1 — Sum Horizontal (East +, West −)',
            detail: 'Compute ΣFx = F₁cosθ₁ + F₂cosθ₂ + … keeping track of + (right) and − (left) signs.',
          },
          {
            label: 'Step 2 — Sum Vertical (North +, South −)',
            detail: 'Compute ΣFy = F₁sinθ₁ + F₂sinθ₂ + … keeping track of + (up) and − (down) signs.',
          },
          {
            label: 'Worked Example — Pulling a Box at 60°',
            detail: 'A boy pulls a box across a floor with 100 N at 60° above horizontal. Useful forward pull Fx = 100 cos 60° = 100 × 0.5 = 50 N. Upward lift Fy = 100 sin 60° = 100 × 0.866 = 86.6 N.',
          },
        ],
      },
      {
        title: '3. Equilibrium of Three Coplanar Forces & Lami’s Theorem',
        paragraphs: [
          'When three coplanar forces keep an object stationary (vector sum = 0), their force arrows form a closed Triangle of Forces when placed head-to-tail, and the magnitude of each force is proportional to the sine of the angle opposite it (Lami’s Theorem):',
        ],
        equation: 'P / sin α = Q / sin β = R / sin γ',
        callout: {
          kind: 'exam-trap',
          title: 'Angle Check on Resolving Components',
          body: 'Only use Fx = F cos θ when θ is measured against the HORIZONTAL! If a question gives angle φ from the VERTICAL, then Fy = F cos φ and Fx = F sin φ ("cos hugs the given angle, sin opens away").',
        },
      },
    ],
    examTraps: [
      'Parallelogram resultant formula uses +2F₁F₂ cos θ (NOT minus!) when θ is the angle between tails.',
      'A 6 N force and an 8 N force can NEVER give a resultant of 1 N or 15 N—possible resultants strictly lie in [2 N, 14 N].',
      'Equilibrant has the EXACT same magnitude as the Resultant, just rotated 180° opposite.',
    ],
    recap: [
      'Vectors require both magnitude and direction; examples include displacement, velocity, force, weight, momentum, and field strength.',
      'For perpendicular forces: R = √(Fx² + Fy²) and tan α = Fy / Fx.',
      'Resolve angled forces into x and y components: component adjacent to θ gets cos θ, opposite gets sin θ.',
      'Three forces in equilibrium form a closed triangle and obey Lami’s theorem.',
    ],
    quiz: [
      {
        id: '2-1-2-q1',
        question: 'Which list consists entirely of vector quantities?',
        options: [
          'Force, mass, momentum',
          'Velocity, displacement, impulse',
          'Speed, acceleration, weight',
          'Work, power, electric field',
        ],
        correctIndex: 1,
        explanation: 'Velocity, displacement, and impulse all require both magnitude and direction.',
      },
      {
        id: '2-1-2-q2',
        question: 'Forces of 6 N due East and 8 N due North act simultaneously on a body. Find the magnitude of their resultant.',
        options: ['2 N', '10 N', '14 N', '48 N'],
        correctIndex: 1,
        explanation: 'Since East and North are 90° apart, R = √(6² + 8²) = √(36 + 64) = √100 = 10 N.',
      },
      {
        id: '2-1-2-q3',
        question: 'Two forces of 5 N and 12 N act on a point. Which resultant magnitude is IMPOSSIBLE?',
        options: ['7 N', '13 N', '17 N', '5 N'],
        correctIndex: 3,
        explanation: 'Resultants must fall between |12 − 5| = 7 N and 12 + 5 = 17 N, so 5 N is impossible.',
      },
      {
        id: '2-1-2-q4',
        question: 'A lawnmower handle is pushed with 80 N at 30° to the horizontal ground. The horizontal pushing component is (cos 30° ≈ 0.866):',
        options: ['40.0 N', '69.3 N', '80.0 N', '46.2 N'],
        correctIndex: 1,
        explanation: 'Fx = 80 cos 30° = 80 × 0.866 = 69.3 N.',
      },
      {
        id: '2-1-2-q5',
        question: 'What is the equilibrant of a resultant force of 25 N acting N 60° E?',
        options: ['25 N acting N 60° E', '25 N acting S 60° W', '50 N acting S 60° W', '25 N acting N 30° W'],
        correctIndex: 1,
        explanation: 'An equilibrant is equal in magnitude (25 N) and directly opposite in direction (180° reverse: S 60° W).',
      },
      {
        id: '2-1-2-q6',
        question: 'Two equal forces of 10 N each act at 120° to each other. What is their resultant? (cos 120° = −0.5)',
        options: ['20 N', '14.1 N', '10 N', '0 N'],
        correctIndex: 2,
        explanation: 'R = √(10² + 10² + 2(10)(10)(−0.5)) = √(100 + 100 − 100) = √100 = 10 N.',
      },
      {
        id: '2-1-2-q7',
        question: 'A boy walks 30 m North, 40 m East, then stops. How far is he in a straight line from his starting point?',
        options: ['70 m', '50 m', '10 m', '35 m'],
        correctIndex: 1,
        explanation: 'Displacement magnitude = √(30² + 40²) = 50 m.',
      },
      {
        id: '2-1-2-q8',
        question: 'When three coplanar forces act on a body in static equilibrium, their force vectors drawn head-to-tail form:',
        options: [
          'A straight line of infinite length',
          'An open U-shape',
          'A closed triangle',
          'Three parallel arrows pointing the same way',
        ],
        correctIndex: 2,
        explanation: 'Zero net force means the vector sum closes back to the origin, forming a closed triangle of forces.',
      },
    ],
  },
  {
    topicId: '2-1-3',
    readMinutes: 7,
    definitions: [
      {
        term: 'Motion',
        definition:
          'A continuous change in the position of a body over time relative to a chosen fixed reference point.',
      },
      {
        term: 'Translational (Linear) Motion',
        definition:
          'Motion in which every particle of a rigid body moves the same distance in the same direction along a straight or curved path without rotating.',
      },
      {
        term: 'Rotational & Oscillatory Motion',
        definition:
          'Rotational motion occurs when a body spins about a fixed internal axis (e.g. ceiling fan blades); oscillatory (vibratory) motion is repeated to-and-fro movement about a mean equilibrium point (e.g. pendulum).',
      },
      {
        term: 'Random (Brownian) Motion',
        definition:
          'Irregular, zig-zag, unpredictable movement of particles colliding continuously (e.g. smoke grains in air or pollen grains in water).',
      },
    ],
    bigIdea:
      'Think of sitting inside a moving BRT bus: relative to the bus seat you are at rest, yet relative to a roadside kiosk you are moving at 60 km/h. Motion always needs a reference point!',
    sections: [
      {
        title: '1. Four Classic Types of Motion in WAEC & JAMB',
        paragraphs: [
          'Questions frequently ask you to classify real-life objects—or identify combinations when two motions happen simultaneously:',
        ],
        table: {
          headers: ['Motion Type', 'Key Feature', 'Everyday & Exam Examples'],
          rows: [
            ['Random Motion', 'Unpredictable zig-zag path', 'Gas molecules, smoke particles in air (Brownian motion), housefly flight'],
            ['Translational Motion', 'Whole body shifts from point A to B', 'Car along a highway, falling mango, athlete sprinting 100 m'],
            ['Rotational Motion', 'Spins in circles about a fixed axis', 'Ceiling fan blades, Earth spinning on its axis, bicycle wheel hub'],
            ['Oscillatory (Vibratory)', 'Repeated to-and-fro about rest position', 'Simple pendulum, vibrating guitar string, mass on a spring, piston'],
          ],
        },
        bullets: [
          {
            label: 'Combined Motions (Exam Favourite!)',
            detail: 'A car wheel or rolling football undergoes BOTH Rotational (spinning around its axle) and Translational motion (moving forward down the road)! The Earth simultaneously rotates on its axis AND revolves in orbit around the Sun.',
          },
        ],
      },
      {
        title: '2. What Causes & Sustains Motion? (Forces & Simple Pendulum)',
        paragraphs: [
          'Force is the agent that initiates motion from rest, stops a moving object, alters speed, or bends a path. In circular motion, a continuous inward Centripetal Force (Fc = mv²/r) keeps pulling the body toward the centre so it curves rather than flying off at a tangent.',
          'For a simple pendulum performing Small-Angle Oscillatory Motion, its period T (time for 1 complete to-and-fro swing) depends ONLY on string length L and gravity g—NEVER on the mass of the bob!',
        ],
        equation: 'T = 2π √(L / g)',
        callout: {
          kind: 'example',
          title: 'Worked Pendulum Scaling Check',
          body: 'If you make a pendulum 4 times longer (L₂ = 4L₁), its period T₂ = 2π√(4L₁/g) = 2 × T₁ — it doubles! Replacing a brass bob with a heavier lead bob of the same length changes T by ZERO.',
        },
      },
      {
        title: '3. Relative Motion & Reference Frames',
        paragraphs: [
          'All motion is relative to an observer. Two cars moving along the same straight expressway illustrate relative velocity cleanly:',
        ],
        bullets: [
          {
            label: 'Same Direction (Overtaking)',
            detail: 'Relative speed = |vA − vB|. Car A at 80 km/h passing Car B at 60 km/h creeps ahead at 20 km/h relative to Car B.',
          },
          {
            label: 'Opposite Directions (Head-on Passing)',
            detail: 'Relative speed = vA + vB. Two trains at 70 km/h and 50 km/h rushing toward each other close the gap at 120 km/h!',
          },
        ],
      },
    ],
    examTraps: [
      'A rolling tyre exhibits BOTH translational and rotational motion—pick the option naming both if offered.',
      'Doubling the mass of a pendulum bob does NOT change its period T; only length L and gravity g matter.',
      'Random motion of smoke or pollen particles provides direct experimental evidence that air/water molecules are in constant thermal motion.',
    ],
    recap: [
      'Four primary motions: Random, Translational, Rotational, and Oscillatory/Vibratory.',
      'Rolling objects combine translational and rotational motion simultaneously.',
      'Pendulum period T = 2π√(L/g) is independent of bob mass.',
      'Relative speed subtracts in the same direction and adds in opposite directions.',
    ],
    quiz: [
      {
        id: '2-1-3-q1',
        question: 'The zig-zag movement of illuminated smoke particles viewed under a microscope demonstrates:',
        options: ['Oscillatory motion', 'Rotational motion', 'Random (Brownian) motion', 'Uniform circular motion'],
        correctIndex: 2,
        explanation: 'Unseen air molecules bombard smoke grains from random sides, producing erratic random zig-zag paths.',
      },
      {
        id: '2-1-3-q2',
        question: 'Which two motions occur simultaneously in the wheel of a bicycle moving down a straight street?',
        options: [
          'Random and oscillatory',
          'Rotational and translational',
          'Oscillatory and random',
          'Vibratory and rectilinear only',
        ],
        correctIndex: 1,
        explanation: 'The wheel rotates around its axle while its centre translates forward along the road.',
      },
      {
        id: '2-1-3-q3',
        question: 'Which motion best describes a plucked guitar string or a swinging wall-clock pendulum?',
        options: ['Translational', 'Random', 'Oscillatory', 'Linear'],
        correctIndex: 2,
        explanation: 'To-and-fro periodic motion around an equilibrium point is oscillatory (vibratory) motion.',
      },
      {
        id: '2-1-3-q4',
        question: 'If the length of a simple pendulum is quadrupled (4L), what happens to its period of oscillation T?',
        options: ['Halves', 'Stays unchanged', 'Doubles', 'Quadruples'],
        correctIndex: 2,
        explanation: 'Since T ∝ √L, multiplying L by 4 multiplies T by √4 = 2.',
      },
      {
        id: '2-1-3-q5',
        question: 'If you swap a 50 g brass pendulum bob for a 200 g iron bob of identical string length, the period will:',
        options: ['Double', 'Quadruple', 'Halve', 'Remain unchanged'],
        correctIndex: 3,
        explanation: 'T = 2π√(L/g) does not contain mass m, so period is independent of bob mass.',
      },
      {
        id: '2-1-3-q6',
        question: 'Car X drives North at 90 km/h while Car Y drives South on the adjacent lane at 60 km/h. What is their speed relative to each other?',
        options: ['30 km/h', '75 km/h', '150 km/h', '54 km/h'],
        correctIndex: 2,
        explanation: 'Moving in opposite directions adds their speeds: 90 + 60 = 150 km/h.',
      },
      {
        id: '2-1-3-q7',
        question: 'The movement of Earth spinning on its own axis once every 24 hours is classified as:',
        options: ['Random motion', 'Rotational motion', 'Rectilinear translation', 'Brownian motion'],
        correctIndex: 1,
        explanation: 'Spinning around an internal axis (North–South poles) is rotational motion.',
      },
      {
        id: '2-1-3-q8',
        question: 'What is the time taken for a pendulum of period 2.0 s to swing just from one extreme side to the opposite extreme side?',
        options: ['0.5 s', '1.0 s', '2.0 s', '4.0 s'],
        correctIndex: 1,
        explanation: 'One full period goes from A → B → A; going just from A → B is half a period = 1.0 s.',
      },
    ],
  },
  {
    topicId: '2-1-4',
    readMinutes: 7,
    definitions: [
      {
        term: 'Speed',
        definition:
          'The rate of change of distance with time (Speed = Distance ÷ Time), a scalar quantity measured in m s⁻¹.',
      },
      {
        term: 'Uniform (Constant) Speed',
        definition:
          'Motion in which a body covers equal distances in equal time intervals, no matter how small those intervals are.',
      },
      {
        term: 'Average Speed',
        definition:
          'The total distance travelled divided by the total time taken for the entire journey (including any stops!).',
      },
      {
        term: 'Instantaneous Speed',
        definition:
          'The speed of an object at one exact instant in time (what a car speedometer displays).',
      },
    ],
    bigIdea:
      'If a bus cruises Lagos–Ibadan at 90 km/h for 1 hour, sits in traffic for 1 hour, and finishes the last 30 km in 1 hour, its average speed is NOT (90+30)/2—it is Total Distance ÷ Total Time = 120 ÷ 3 = 40 km/h!',
    sections: [
      {
        title: '1. Converting Units & Calculating Average Speed Correctly',
        paragraphs: [
          'Two unit conversions appear constantly in calculations, plus the golden rule that Average Speed is NEVER the simple arithmetic mean of speeds unless times are equal:',
        ],
        equation: '1 m/s = 3.6 km/h   (divide km/h by 3.6 to get m/s; multiply m/s by 3.6 to get km/h)',
        bullets: [
          {
            label: 'Fast Mental Shortcut',
            detail: '36 km/h = 10 m/s, 54 km/h = 15 m/s, 72 km/h = 20 m/s, 90 km/h = 25 m/s, 108 km/h = 30 m/s!',
          },
          {
            label: 'Worked Two-Stage Average Speed Problem',
            detail: 'A motorist travels 60 km at 60 km/h and returns the same 60 km at 30 km/h. Time out = 60/60 = 1 h; Time back = 60/30 = 2 h. Total distance = 120 km; Total time = 3 h → Average speed = 120 ÷ 3 = 40 km/h (Notice why 45 km/h is a trap!).',
          },
        ],
      },
      {
        title: '2. Ticker-Tape Timer Lab Calculations',
        paragraphs: [
          'In the Physics lab, a ticker-tape vibrator powered by 50 Hz AC mains punches 50 dots every 1 second onto a paper strip pulled by a moving trolley:',
        ],
        equation: 'Time between 2 adjacent dots (1 tick) = 1 / 50 = 0.02 s',
        bullets: [
          {
            label: 'Counting Spaces vs Counting Dots',
            detail: 'WARNING: 5 spaces lie between 6 dots! Always count INTERVALS (spaces), never total dots. A 10-tick tape segment takes 10 × 0.02 = 0.20 s.',
          },
          {
            label: 'Worked Ticker-Tape Speed',
            detail: 'Suppose a 5-tick section (6 dots from start to end) measures 15 cm (0.15 m). Time = 5 × 0.02 s = 0.10 s. Average speed = 0.15 m ÷ 0.10 s = 1.5 m/s.',
          },
          {
            label: 'Reading Dot Patterns at a Glance',
            detail: 'Equally spaced dots = Uniform speed; Dots getting farther apart = Accelerating; Dots crowding closer together = Decelerating.',
          },
        ],
      },
      {
        title: '3. Distance–Time Graphs & Speed Traps',
        paragraphs: [
          'On a Distance–Time graph (distance on vertical y-axis, time on horizontal x-axis):',
        ],
        bullets: [
          {
            label: 'Gradient = Speed',
            detail: 'A straight upward line means constant speed (steeper slope = higher speed). A flat horizontal line means zero speed (object is stationary).',
          },
          {
            label: 'Curved Distance–Time Graph',
            detail: 'Curve getting steeper upward = speeding up (accelerating); curve flattening out = slowing down (decelerating).',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Never Mean Two Speeds Directly!',
          body: 'If a question gives equal distances at v₁ and v₂ (e.g. out at 60 km/h, back at 40 km/h), harmonic mean 2v₁v₂/(v₁+v₂) applies: 2(60)(40)/100 = 48 km/h—NOT (60+40)/2 = 50 km/h!',
        },
      },
    ],
    examTraps: [
      'Include resting/traffic stop time in Total Time when computing Average Speed.',
      'Convert km/h to m/s by multiplying by 5/18 (or dividing by 3.6); 72 km/h = 20 m/s.',
      'On a 50 Hz ticker-tape timer, time per tick is 0.02 s, and N dots contain (N − 1) time intervals!',
    ],
    recap: [
      'Speed = Distance ÷ Time (scalar, SI unit m s⁻¹).',
      'Divide km/h by 3.6 to get m/s cleanly.',
      'Average speed = Total distance ÷ Total time (never omit stationary rest stops).',
      'Gradient of a distance–time graph equals speed; 50 Hz ticker timer has 0.02 s per tick.',
    ],
    quiz: [
      {
        id: '2-1-4-q1',
        question: 'Convert a car speed of 108 km/h into m/s.',
        options: ['20 m/s', '25 m/s', '30 m/s', '36 m/s'],
        correctIndex: 2,
        explanation: '108 ÷ 3.6 = 30 m/s (or 108 × 1000 / 3600 = 30 m/s).',
      },
      {
        id: '2-1-4-q2',
        question: 'A cyclist rides 20 km in 1 hour, rests for 0.5 hours, then covers 25 km in 1.5 hours. What is the average speed for the whole trip?',
        options: ['15 km/h', '18 km/h', '22.5 km/h', '30 km/h'],
        correctIndex: 0,
        explanation: 'Total distance = 20 + 25 = 45 km; Total time = 1 + 0.5 + 1.5 = 3 h. Average speed = 45 ÷ 3 = 15 km/h.',
      },
      {
        id: '2-1-4-q3',
        question: 'A 50 Hz ticker-tape timer leaves 11 consecutive dots covering a distance of 20 cm. What is the average speed of the trolley?',
        options: ['0.91 m/s', '1.00 m/s', '1.10 m/s', '2.00 m/s'],
        correctIndex: 1,
        explanation: '11 dots contain (11 − 1) = 10 intervals = 10 × 0.02 s = 0.20 s. Speed = 0.20 m ÷ 0.20 s = 1.00 m/s.',
      },
      {
        id: '2-1-4-q4',
        question: 'What does a horizontal flat segment on a Distance–Time graph represent?',
        options: ['Uniform acceleration', 'Constant high speed', 'Object is stationary (at rest)', 'Object is returning backward'],
        correctIndex: 2,
        explanation: 'Distance stays constant as time passes, meaning gradient (speed) is zero.',
      },
      {
        id: '2-1-4-q5',
        question: 'A car travels from A to B at 60 km/h and immediately returns from B to A at 40 km/h. What is its average speed?',
        options: ['50 km/h', '48 km/h', '45 km/h', '52 km/h'],
        correctIndex: 1,
        explanation: 'Using harmonic mean for equal distances: 2(60)(40) / (60 + 40) = 4800 / 100 = 48 km/h.',
      },
      {
        id: '2-1-4-q6',
        question: 'Which quantity does the gradient of a straight-line Distance–Time graph equal?',
        options: ['Acceleration', 'Displacement', 'Speed', 'Work done'],
        correctIndex: 2,
        explanation: 'Gradient = Δy / Δx = Δdistance / Δtime = speed.',
      },
      {
        id: '2-1-4-q7',
        question: 'If dots printed by a ticker-tape timer on a pulled paper strip grow progressively wider apart, the trolley is:',
        options: ['Moving at constant speed', 'Accelerating', 'Decelerating', 'Stationary'],
        correctIndex: 1,
        explanation: 'Covering more distance in each equal 0.02 s tick means speed is increasing (accelerating).',
      },
      {
        id: '2-1-4-q8',
        question: 'How far does light travel in 2.0 seconds if its speed is 3.0 × 10⁸ m/s?',
        options: ['1.5 × 10⁸ m', '3.0 × 10⁸ m', '6.0 × 10⁸ m', '9.0 × 10⁸ m'],
        correctIndex: 2,
        explanation: 'Distance = speed × time = 3.0 × 10⁸ × 2.0 = 6.0 × 10⁸ m.',
      },
    ],
  },
  {
    topicId: '2-1-5',
    readMinutes: 7,
    definitions: [
      {
        term: 'Displacement',
        definition:
          'Distance moved in a specified straight-line direction from the starting point to the final position (vector, SI unit m).',
      },
      {
        term: 'Velocity',
        definition:
          'The rate of change of displacement with time (v = Δs / Δt), a vector quantity measured in m s⁻¹.',
      },
      {
        term: 'Uniform Velocity',
        definition:
          'Motion in which a body covers equal displacements in equal intervals of time along a fixed straight line (zero acceleration).',
      },
    ],
    bigIdea:
      'A car driving around a roundabout at a steady 40 km/h on its speedometer has CONSTANT SPEED—yet its VELOCITY is changing every millisecond because its direction keeps turning!',
    sections: [
      {
        title: '1. Speed vs Velocity & Circular Motion Nuance',
        paragraphs: [
          'Because velocity is a vector (Speed + Direction), altering EITHER speed OR direction alters velocity. That single insight unlocks half of WAEC kinematics questions:',
        ],
        bullets: [
          {
            label: 'Turning at Constant Speed = Accelerating!',
            detail: 'A satellite orbiting Earth or a stone whirled at constant speed on a string keeps changing direction, so its velocity changes continuously—meaning it has centripetal acceleration!',
          },
          {
            label: 'Displacement vs Distance',
            detail: 'Distance can NEVER be less than displacement magnitude (Distance ≥ |Displacement|). Equality holds ONLY along straight-line motion without reversing.',
          },
          {
            label: 'Average Velocity After a Round Trip',
            detail: 'When a swimmer swims 50 m down a pool and swims 50 m back to the exact starting wall in 100 s, Distance = 100 m (Avg Speed = 1.0 m/s), whereas Net Displacement = 0 m → Average Velocity = 0 m/s!',
          },
        ],
      },
      {
        title: '2. Reading Displacement–Time Graphs',
        paragraphs: [
          'Unlike distance–time graphs (which can never fall back down), a displacement–time graph CAN slope downward or even go negative if the body reverses past its starting point:',
        ],
        bullets: [
          {
            label: 'Gradient = Velocity',
            detail: 'Positive straight slope = constant forward velocity. Horizontal flat line = zero velocity (stationary). Negative downward slope = constant velocity in the OPPOSITE direction (returning home).',
          },
          {
            label: 'Negative Displacement Values',
            detail: 'Crossing below the t-axis simply means the moving object passed behind its chosen origin.',
          },
        ],
      },
      {
        title: '3. Relative Velocity Worked Problems (River Crossing & Wind)',
        paragraphs: [
          'When a boat heads straight across a river while the river current pushes downstream, the two perpendicular velocities combine via Pythagoras just like force vectors:',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Boat Crossing a River',
          body: 'A ferry moves due North across a 200 m wide river at 4.0 m/s while the water flows East at 3.0 m/s. Resultant speed relative to the bank = √(4² + 3²) = 5.0 m/s. Time to cross depends ONLY on the North velocity: t = 200 ÷ 4.0 = 50 s! Downstream drift = 3.0 × 50 = 150 m East.',
        },
      },
    ],
    examTraps: [
      'A car rounding a bend at constant speedometer reading HAS changing velocity and non-zero acceleration.',
      'Average velocity is ALWAYS Net Displacement ÷ Total Time—so any closed round trip back to start gives Average Velocity = 0.',
      'On a displacement–time graph, a downward-sloping straight line means moving backward at steady speed, NOT decelerating.',
    ],
    recap: [
      'Velocity = rate of change of displacement (vector in m s⁻¹).',
      'Changing either speed or direction changes velocity.',
      'Gradient of displacement–time graph equals velocity (negative gradient = reverse direction).',
      'Perpendicular boat & river currents combine via Pythagoras; crossing time depends only on cross-river velocity.',
    ],
    quiz: [
      {
        id: '2-1-5-q1',
        question: 'Which statement correctly distinguishes velocity from speed?',
        options: [
          'Speed is measured in km/h while velocity is measured in m/s',
          'Velocity is a vector requiring direction whereas speed is a scalar',
          'Velocity is always numerically larger than speed',
          'Speed can be zero while velocity is positive',
        ],
        correctIndex: 1,
        explanation: 'Velocity is displacement per unit time (has both magnitude and direction); speed has magnitude only.',
      },
      {
        id: '2-1-5-q2',
        question: 'A cyclist rides round a circular velodrome at a steady 12 m/s. Which quantity is changing continuously?',
        options: ['Speed', 'Kinetic energy', 'Velocity', 'Mass'],
        correctIndex: 2,
        explanation: 'Because the direction of motion turns continuously around the circle, velocity keeps changing.',
      },
      {
        id: '2-1-5-q3',
        question: 'A boy runs 80 m East in 10 s and walks 20 m West in 10 s. What is his average velocity?',
        options: ['5.0 m/s East', '3.0 m/s East', '4.0 m/s East', '1.0 m/s West'],
        correctIndex: 1,
        explanation: 'Net displacement = 80 − 20 = 60 m East; Total time = 20 s. Average velocity = 60 ÷ 20 = 3.0 m/s East.',
      },
      {
        id: '2-1-5-q4',
        question: 'On a displacement–time graph, what does a straight line sloping downward toward the time axis indicate?',
        options: [
          'Uniform deceleration to rest',
          'Constant velocity in the reverse direction',
          'Increasing acceleration',
          'Zero velocity',
        ],
        correctIndex: 1,
        explanation: 'A constant negative gradient represents steady motion back toward or past the origin.',
      },
      {
        id: '2-1-5-q5',
        question: 'A swimmer heads straight across a river at 1.2 m/s while the current flows downstream at 0.5 m/s. What is her resultant speed relative to the riverbank?',
        options: ['0.7 m/s', '1.3 m/s', '1.7 m/s', '0.85 m/s'],
        correctIndex: 1,
        explanation: 'Resultant speed = √(1.2² + 0.5²) = √(1.44 + 0.25) = √1.69 = 1.3 m/s.',
      },
      {
        id: '2-1-5-q6',
        question: 'A stone thrown straight up returns to the thrower’s hand 4 s later after reaching 20 m height. Its average velocity for the full 4 s trip is:',
        options: ['10 m/s', '5 m/s', '0 m/s', '20 m/s'],
        correctIndex: 2,
        explanation: 'Returning to the exact launch hand means total displacement is 0 m, so average velocity = 0 m/s.',
      },
      {
        id: '2-1-5-q7',
        question: 'For a body moving in a straight line without ever reversing direction, the magnitude of its displacement is:',
        options: [
          'Always greater than distance',
          'Equal to distance travelled',
          'Zero',
          'Half the distance travelled',
        ],
        correctIndex: 1,
        explanation: 'Along a single straight line in one direction, straight-line distance equals displacement magnitude.',
      },
      {
        id: '2-1-5-q8',
        question: 'If a ferry crosses a 120 m wide river with a cross-stream engine speed of 3.0 m/s while the current drifts downstream at 4.0 m/s, how long does crossing take?',
        options: ['24 s', '30 s', '40 s', '50 s'],
        correctIndex: 2,
        explanation: 'Perpendicular river width (120 m) is covered solely by the cross-river component (3.0 m/s): t = 120 ÷ 3.0 = 40 s.',
      },
    ],
  },
  {
    topicId: '2-1-6',
    readMinutes: 8,
    definitions: [
      {
        term: 'Acceleration (a)',
        definition:
          'The rate of change of velocity with time: a = (v − u) / t, a vector measured in m s⁻².',
      },
      {
        term: 'Retardation (Deceleration)',
        definition:
          'Negative acceleration where velocity decreases over time in the direction of motion.',
      },
      {
        term: 'Uniform Acceleration',
        definition:
          'Motion in which velocity changes by equal amounts in equal intervals of time (constant slope on a velocity–time graph).',
      },
      {
        term: 'Acceleration Due to Gravity (g)',
        definition:
          'The constant downward acceleration (≈ 9.8 m s⁻² or 10 m s⁻²) experienced by all freely falling objects near Earth’s surface regardless of mass when air resistance is negligible.',
      },
    ],
    bigIdea:
      'A velocity–time graph is a Physics superpower: its slope immediately hands you Acceleration, and the area underneath it hands you exact Total Distance travelled!',
    sections: [
      {
        title: '1. Understanding Acceleration & Sign Conventions',
        paragraphs: [
          'Any time an object speeds up, slows down, or changes direction, it is accelerating:',
        ],
        equation: 'a = (v − u) / t   (SI unit: m s⁻²)',
        bullets: [
          {
            label: 'Positive vs Negative Acceleration',
            detail: 'If a car increases from u = 10 m/s to v = 30 m/s in 4 s, a = (30 − 10)/4 = +5 m/s². If it brakes from 25 m/s to rest (v = 0) in 5 s, a = (0 − 25)/5 = −5 m/s² (retardation of 5 m/s²).',
          },
          {
            label: 'Key Exam Catch — Acceleration at the Highest Point!',
            detail: 'Throw a ball straight up: at the very peak, instantaneous velocity v = 0 m/s, YET its acceleration is NOT zero—gravity is still pulling downward at g = 10 m/s²!',
          },
        ],
      },
      {
        title: '2. Mastering Velocity–Time (v–t) Graphs',
        paragraphs: [
          'Nearly every WAEC Physics paper tests a three-stage v–t trapezium graph (accelerate from rest → cruise at steady velocity → brake to rest):',
        ],
        table: {
          headers: ['v–t Graph Feature', 'Physical Meaning', 'How to Calculate'],
          rows: [
            ['Upward straight line', 'Uniform positive acceleration', 'Slope = Δv / Δt'],
            ['Horizontal flat line (v > 0)', 'Uniform velocity (a = 0)', 'v constant; distance = v × t'],
            ['Downward straight line', 'Uniform deceleration / retardation', 'Negative slope = Δv / Δt'],
            ['Total Area Under Curve', 'Total Displacement / Distance', '½×b×h (triangle) or ½(a+b)h (trapezium)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked v–t Trapezium Problem',
          body: 'A train starts from rest, accelerates uniformly for 10 s to 20 m/s, runs steadily at 20 m/s for 30 s, then decelerates uniformly to rest in 15 s. (1) Acceleration = 20 ÷ 10 = 2.0 m/s². (2) Retardation = 20 ÷ 15 = 1.33 m/s². (3) Total Distance = Trapezium area = ½ × (top 30 + bottom 55) × 20 = 850 m!',
        },
      },
      {
        title: '3. Free Fall & Terminal Velocity',
        paragraphs: [
          'In a vacuum (Galileo’s coin-and-feather experiment), a heavy lead ball and a light feather dropped together hit the ground at the exact same instant because g is independent of mass.',
          'In real air, however, air resistance grows as speed rises until upward air drag + upthrust balance downward weight (mg). Net force = 0 → acceleration = 0 → the skydiver falls at steady Terminal Velocity!',
        ],
      },
    ],
    examTraps: [
      'Watch out for axis labels! Gradient of s–t graph = Velocity; Gradient of v–t graph = Acceleration; Area under v–t graph = Distance (Area under s–t graph means nothing!).',
      'At the top of a ball’s upward flight, velocity = 0, while acceleration is STILL 10 m/s² downward.',
      'Do not put a minus sign when asked for "retardation" if the word retardation/deceleration already denotes slowing down (e.g. state "retardation = 4 m/s²" or "acceleration = −4 m/s²").',
    ],
    recap: [
      'Acceleration a = (v − u)/t in m s⁻².',
      'On a velocity–time graph: slope = acceleration, area under graph = distance/displacement.',
      'Without air drag, all objects fall with equal acceleration g regardless of mass.',
      'Terminal velocity occurs when upward air drag + upthrust equal downward weight.',
    ],
    quiz: [
      {
        id: '2-1-6-q1',
        question: 'A car accelerates uniformly from 5 m/s to 29 m/s in 6 seconds. What is its acceleration?',
        options: ['3.0 m/s²', '4.0 m/s²', '4.8 m/s²', '5.6 m/s²'],
        correctIndex: 1,
        explanation: 'a = (29 − 5) / 6 = 24 / 6 = 4.0 m/s².',
      },
      {
        id: '2-1-6-q2',
        question: 'On a velocity–time graph, what does the area enclosed between the graph and the time axis represent?',
        options: ['Acceleration', 'Impulse', 'Distance / Displacement', 'Average force'],
        correctIndex: 2,
        explanation: 'Area = velocity × time = displacement (distance).',
      },
      {
        id: '2-1-6-q3',
        question: 'A stone is thrown vertically upward. At its maximum height, which values are correct? (g = 10 m/s²)',
        options: [
          'v = 0 m/s and a = 0 m/s²',
          'v = 10 m/s and a = 0 m/s²',
          'v = 0 m/s and a = 10 m/s² downward',
          'v = 10 m/s and a = 10 m/s² upward',
        ],
        correctIndex: 2,
        explanation: 'The stone stops instantaneously (v = 0), but Earth’s gravity still pulls it downward at 10 m/s².',
      },
      {
        id: '2-1-6-q4',
        question: 'A body starts from rest, accelerates uniformly to 12 m/s in 4 s, then maintains 12 m/s for 6 s. Total distance covered in the 10 s is:',
        options: ['72 m', '96 m', '120 m', '48 m'],
        correctIndex: 1,
        explanation: 'Distance = triangle + rectangle = ½(4)(12) + (6)(12) = 24 + 72 = 96 m.',
      },
      {
        id: '2-1-6-q5',
        question: 'In an evacuated glass tube (vacuum), a coin and a feather dropped simultaneously from the same height:',
        options: [
          'The coin lands first because it is heavier',
          'The feather lands first',
          'Both hit the bottom at the exact same time',
          'Both float motionless',
        ],
        correctIndex: 2,
        explanation: 'Without air drag, both experience identical gravitational acceleration g and fall together.',
      },
      {
        id: '2-1-6-q6',
        question: 'When a falling raindrop reaches terminal velocity, its acceleration becomes zero because:',
        options: [
          'Gravity disappears far from clouds',
          'Upward viscous drag and upthrust equal its downward weight',
          'Its mass reduces to zero',
          'Air resistance turns negative',
        ],
        correctIndex: 1,
        explanation: 'Zero net force (Weight = Drag + Upthrust) means zero acceleration and steady terminal speed.',
      },
      {
        id: '2-1-6-q7',
        question: 'A train travelling at 30 m/s brakes uniformly to a complete stop in 10 s. Its retardation is:',
        options: ['0.3 m/s²', '3.0 m/s²', '10 m/s²', '300 m/s²'],
        correctIndex: 1,
        explanation: 'a = (0 − 30) / 10 = −3.0 m/s², so retardation is 3.0 m/s².',
      },
      {
        id: '2-1-6-q8',
        question: 'What does a flat horizontal line above zero on a velocity–time graph indicate?',
        options: [
          'The object is stationary',
          'Uniform acceleration',
          'Constant non-zero velocity (zero acceleration)',
          'Uniform deceleration',
        ],
        correctIndex: 2,
        explanation: 'Zero slope means zero acceleration while velocity stays steady at that non-zero value.',
      },
    ],
  },
  {
    topicId: '2-1-7',
    readMinutes: 10,
    diagramId: 'projectile-motion',
    definitions: [
      {
        term: 'SUVAT Equations of Linear Motion',
        definition:
          'Four kinematic equations linking initial velocity (u), final velocity (v), constant acceleration (a), time (t), and displacement (s).',
      },
      {
        term: 'Projectile',
        definition:
          'An object launched into the air and allowed to move solely under the influence of gravity (tracing a parabolic trajectory).',
      },
      {
        term: 'Time of Flight (T) & Range (R)',
        definition:
          'Time of flight is total time spent airborne until returning to launch level; Range is total horizontal distance covered during flight.',
      },
    ],
    bigIdea:
      'Every straight-line acceleration, vertical throw, and football kick follows the exact same 5-letter toolkit (u, v, a, s, t)—and in projectiles, horizontal and vertical motion never interfere with each other!',
    sections: [
      {
        title: '1. The Four Golden Equations of Uniform Acceleration',
        paragraphs: [
          'List what you know (u, v, a, s, t), spot which ONE letter is missing, and immediately pick the matching equation:',
        ],
        equation: 'v = u + at   |   s = ut + ½at²   |   v² = u² + 2as   |   s = ½(u + v)t',
        bullets: [
          {
            label: 'Free Fall & Vertical Throws (a = ±g)',
            detail: 'Falling from rest: u = 0, a = +g (+10 m/s²), so v = gt and h = ½gt². Thrown straight UP: take upward as +, so a = −g (−10 m/s²), and at max height H, v = 0 → H = u² / (2g) and time to peak t = u / g.',
          },
          {
            label: 'Worked Vertical Throw Problem',
            detail: 'A mango is thrown upward at u = 20 m/s (g = 10 m/s²). Max height H = u²/(2g) = 400/20 = 20 m. Time up = u/g = 2 s; total time back to hand = 4 s!',
          },
        ],
      },
      {
        title: '2. Horizontal vs Angled Projectiles (Parabolic Motion)',
        paragraphs: [
          'The secret of projectiles is Independence of Perpendicular Motions: horizontally, gravity does NOT pull sideways (ax = 0, so ux = u cos θ stays CONSTANT!); vertically, gravity pulls down at ay = −g:',
        ],
        equation: 'T = 2u sin θ / g   |   H = u² sin² θ / (2g)   |   R = u² sin(2θ) / g',
        bullets: [
          {
            label: 'Maximum Range Angle = 45°',
            detail: 'Since sin(2θ) peaks at sin 90° = 1 when θ = 45°, maximum range Rmax = u² / g! Complementary angles (e.g. 30° and 60°) land at the EXACT SAME range!',
          },
          {
            label: 'Horizontal Launch from a Cliff (θ = 0°)',
            detail: 'Ball rolls off a table of height h with horizontal speed u: vertical fall time t = √(2h / g) depends ONLY on height h (same as dropping straight down!), and horizontal distance landed R = u × t.',
          },
        ],
      },
      {
        title: '3. Worked Projectile Examination Question',
        paragraphs: [
          'Follow every substitution step carefully so you never drop a square or factor of 2:',
        ],
        callout: {
          kind: 'example',
          title: 'Worked WAEC Projectile Calculation',
          body: 'A javelin is launched at u = 40 m/s at θ = 30° to the horizontal (g = 10 m/s², sin 30° = 0.5, sin 60° = 0.866). (1) Time of flight T = 2(40)(0.5)/10 = 4.0 s. (2) Max height H = (40² × 0.5²)/(20) = 400/20 = 20 m. (3) Range R = 40² sin 60° / 10 = 160 × 0.866 = 138.6 m!',
        },
      },
    ],
    examTraps: [
      'SUVAT equations ONLY hold when acceleration is CONSTANT (uniform).',
      'Two bullets—one dropped vertically, one fired horizontally from the exact same height—hit flat ground at the EXACT SAME TIME!',
      'At the peak of a projectile’s arc, vertical velocity vy = 0, NOT total speed (horizontal speed ux = u cos θ is still active!).',
    ],
    recap: [
      'Pick the SUVAT formula matching your 3 known variables out of (u, v, a, s, t).',
      'For upward throws: H = u²/(2g) and total time in air = 2u/g.',
      'Projectiles keep constant horizontal speed ux = u cos θ while accelerating vertically under g.',
      'Max range happens at θ = 45° (Rmax = u²/g); 30° and 60° give identical ranges.',
    ],
    quiz: [
      {
        id: '2-1-7-q1',
        question: 'A car starting from rest accelerates uniformly at 4 m/s² for 5 s. What distance does it cover?',
        options: ['20 m', '40 m', '50 m', '100 m'],
        correctIndex: 2,
        explanation: 's = ut + ½at² = 0 + ½(4)(5²) = 2 × 25 = 50 m.',
      },
      {
        id: '2-1-7-q2',
        question: 'A ball is dropped from rest from the top of a tower and hits the ground in 3 s. How tall is the tower? (g = 10 m/s²)',
        options: ['15 m', '30 m', '45 m', '90 m'],
        correctIndex: 2,
        explanation: 'h = ½gt² = ½(10)(3²) = 5 × 9 = 45 m.',
      },
      {
        id: '2-1-7-q3',
        question: 'A stone is projected vertically upward with velocity 30 m/s. Calculate the maximum height reached (g = 10 m/s²).',
        options: ['30 m', '45 m', '60 m', '90 m'],
        correctIndex: 1,
        explanation: 'Using v² = u² − 2gH with v = 0: H = 30² / (2 × 10) = 900 / 20 = 45 m.',
      },
      {
        id: '2-1-7-q4',
        question: 'At what launch angle to the horizontal does a projectile achieve maximum horizontal range (neglecting air drag)?',
        options: ['30°', '45°', '60°', '90°'],
        correctIndex: 1,
        explanation: 'Range R = u² sin(2θ) / g reaches its peak when sin(2θ) = 1, i.e. 2θ = 90° → θ = 45°.',
      },
      {
        id: '2-1-7-q5',
        question: 'A projectile is launched at 50 m/s at 30° above horizontal. What is its horizontal speed at the highest point of its path?',
        options: ['0 m/s', '25 m/s', '43.3 m/s', '50 m/s'],
        correctIndex: 2,
        explanation: 'Horizontal velocity stays constant throughout flight: ux = u cos 30° = 50 × 0.866 = 43.3 m/s.',
      },
      {
        id: '2-1-7-q6',
        question: 'Which pair of launch angles (at identical speed u) achieves the exact same horizontal range?',
        options: ['20° and 60°', '25° and 65°', '35° and 70°', '15° and 60°'],
        correctIndex: 1,
        explanation: 'Complementary angles summing to 90° (25° + 65° = 90°) yield equal sin(2θ) values and equal ranges.',
      },
      {
        id: '2-1-7-q7',
        question: 'A ball rolls horizontally off a 20 m high cliff at 15 m/s. How far from the base of the cliff does it land? (g = 10 m/s²)',
        options: ['15 m', '20 m', '30 m', '45 m'],
        correctIndex: 2,
        explanation: 'Fall time t = √(2h/g) = √(40/10) = 2.0 s. Horizontal range = ux × t = 15 × 2.0 = 30 m.',
      },
      {
        id: '2-1-7-q8',
        question: 'A car slows from 20 m/s to 10 m/s while covering 30 m. Find its deceleration.',
        options: ['3.0 m/s²', '5.0 m/s²', '6.7 m/s²', '10.0 m/s²'],
        correctIndex: 1,
        explanation: 'v² = u² + 2as → 10² = 20² + 2a(30) → 100 = 400 + 60a → a = −300/60 = −5.0 m/s².',
      },
    ],
  },
  {
    topicId: '2-1-8',
    readMinutes: 9,
    definitions: [
      {
        term: 'Force',
        definition:
          'A push or pull that changes or tends to change a body’s state of rest, uniform motion, speed, direction, or shape (vector, SI unit Newton N).',
      },
      {
        term: 'Contact vs Field Forces',
        definition:
          'Contact forces require physical touching (friction, tension, upthrust, normal reaction); field forces act across empty space without contact (gravitational, electrostatic, magnetic, nuclear).',
      },
      {
        term: 'Hooke’s Law & Elastic Limit',
        definition:
          'Provided the elastic limit is not exceeded, the extension (e) of an elastic wire or spring is directly proportional to the applied stretching force: F = ke.',
      },
      {
        term: 'Stress, Strain & Young’s Modulus',
        definition:
          'Tensile stress = F/A (N/m²); Tensile strain = e/L (no unit); Young’s Modulus E = Stress ÷ Strain (stiffness of the material).',
      },
    ],
    bigIdea:
      'Forces either touch what they move (like rope tension or friction) or reach invisibly across space through fields (like Earth pulling the Moon)—and elastic solids push back linearly via Hooke’s Law until permanently bent.',
    sections: [
      {
        title: '1. Classification of Forces & Moment (Torque)',
        paragraphs: [
          'Notice how forces create both linear pushes AND turning moments (used on seesaws, spanners, and wheelbarrows):',
        ],
        bullets: [
          {
            label: 'Contact vs Non-Contact (Field) Forces',
            detail: 'Contact: normal reaction R, tension T, friction, viscous drag, upthrust. Field: gravitational (mass), electrostatic (electric charge), magnetic (moving charges/poles), strong & weak nuclear forces.',
          },
          {
            label: 'Moment of a Force & Principle of Moments',
            detail: 'Moment = Force × Perpendicular distance from pivot (N·m). For rotational equilibrium: Sum of Clockwise Moments = Sum of Anticlockwise Moments AND Sum of Upward Forces = Sum of Downward Forces.',
          },
          {
            label: 'Centre of Gravity (CG) & Stability',
            detail: 'Low CG and wide base make racing cars stable (vertical line from CG stays inside base). Tall narrow trucks tip easily when tilted.',
          },
        ],
      },
      {
        title: '2. Elasticity, Hooke’s Law & Elastic Potential Energy',
        paragraphs: [
          'When you hang masses on a helical spring and plot Force F against Extension e, the straight initial line obeys Hooke’s Law (slope = spring constant k in N/m):',
        ],
        equation: 'F = ke   |   Elastic Potential Energy E = ½Fe = ½ke²',
        bullets: [
          {
            label: 'Key Points on the Force–Extension Graph',
            detail: 'P = Proportionality limit (straight line ends); E = Elastic limit (spring still snaps back to original length if unloaded); Y = Yield point (wire suddenly stretches permanently—plastic deformation!); B = Breaking point.',
          },
          {
            label: 'Worked Spring Extension Problem',
            detail: 'A spring of natural length 12.0 cm stretches to 15.0 cm under a 6.0 N load. Extension e₁ = 15 − 12 = 3.0 cm → k = 6.0 / 3.0 = 2.0 N/cm. Under 10.0 N, extension e₂ = 10 / 2.0 = 5.0 cm → New length = 12.0 + 5.0 = 17.0 cm!',
          },
        ],
      },
      {
        title: '3. Young’s Modulus & Centripetal Force',
        paragraphs: [
          'Engineers use Young’s Modulus (E = FL / Ae) to pick steel cables that hold bridges without sagging, while circular motion uses Centripetal Force (Fc = mv²/r) directed strictly inward toward the circle centre:',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Total Length vs Extension in Hooke’s Law!',
          body: 'F = ke uses EXTENSION (e = stretched length − original natural length), NEVER the total stretched length! Forgetting to subtract original length L₀ is the #1 mistake on spring problems.',
        },
      },
    ],
    examTraps: [
      'Extension e = L − L₀, NOT total length L.',
      'Elastic potential energy stored in a spring is ½Fe (triangle area under F–e graph), NOT Fe!',
      'Springs in SERIES share the same force (effective k drops, extension adds); springs in PARALLEL share load (effective k = k₁ + k₂, stiffer!).',
    ],
    recap: [
      'Forces split into Contact forces (tension, friction, reaction) and Field forces (gravity, electric, magnetic, nuclear).',
      'Equilibrium requires zero net force AND balanced clockwise vs anticlockwise moments.',
      'Hooke’s Law: F = ke below elastic limit; stored energy = ½Fe = ½ke².',
      'Young’s Modulus E = Stress / Strain = (F/A) ÷ (e/L).',
    ],
    quiz: [
      {
        id: '2-1-8-q1',
        question: 'Which of the following is a non-contact (field) force?',
        options: ['Friction', 'Tension in a rope', 'Upthrust in water', 'Magnetic attraction'],
        correctIndex: 3,
        explanation: 'Magnetic force acts across empty space via a magnetic field without physical contact.',
      },
      {
        id: '2-1-8-q2',
        question: 'A spring of original length 20 cm stretches to 24 cm when a 10 N weight is hung on it. What is its spring constant k?',
        options: ['0.42 N/cm', '0.50 N/cm', '2.5 N/cm', '4.0 N/cm'],
        correctIndex: 2,
        explanation: 'Extension e = 24 − 20 = 4 cm. k = F / e = 10 / 4 = 2.5 N/cm.',
      },
      {
        id: '2-1-8-q3',
        question: 'How much elastic potential energy is stored in a spring stretched by 0.10 m when the applied stretching force reaches 40 N?',
        options: ['2.0 J', '4.0 J', '8.0 J', '400 J'],
        correctIndex: 0,
        explanation: 'Elastic PE = ½Fe = ½ × 40 × 0.10 = 2.0 J.',
      },
      {
        id: '2-1-8-q4',
        question: 'A uniform metre rule balances horizontally at the 50 cm mark. A 4 N weight hangs at the 20 cm mark. What weight at the 80 cm mark restores balance?',
        options: ['2 N', '4 N', '6 N', '8 N'],
        correctIndex: 1,
        explanation: 'Distances from pivot (50 cm) are equal: 30 cm left and 30 cm right, so W × 30 = 4 × 30 → W = 4 N.',
      },
      {
        id: '2-1-8-q5',
        question: 'Which statement correctly defines Tensile Strain?',
        options: [
          'Force divided by cross-sectional area',
          'Extension divided by original length (dimensionless)',
          'Original length divided by extension',
          'Force multiplied by extension',
        ],
        correctIndex: 1,
        explanation: 'Strain = e / L, a ratio of two lengths, so it has no unit.',
      },
      {
        id: '2-1-8-q6',
        question: 'Which design change makes a racing car LEAST likely to overturn around sharp corners?',
        options: [
          'Narrow wheelbase and tall roof',
          'Low centre of gravity and wide wheel track',
          'Light tyres and high suspension',
          'Heavy cargo rack on top of the cabin',
        ],
        correctIndex: 1,
        explanation: 'Lowering the CG and widening the base increases stability so the line of action of weight stays inside the wheelbase.',
      },
      {
        id: '2-1-8-q7',
        question: 'What happens once a stretched steel wire passes beyond its Elastic Limit?',
        options: [
          'It obeys Hooke’s law twice as strongly',
          'It no longer returns completely to its original length when unloaded',
          'Its mass decreases',
          'Its spring constant becomes infinite',
        ],
        correctIndex: 1,
        explanation: 'Beyond the elastic limit, permanent plastic deformation remains even after load removal.',
      },
      {
        id: '2-1-8-q8',
        question: 'Two identical springs each of spring constant k = 100 N/m are connected side-by-side in PARALLEL. Their effective spring constant is:',
        options: ['50 N/m', '100 N/m', '200 N/m', '400 N/m'],
        correctIndex: 2,
        explanation: 'Springs in parallel share the applied force and double the stiffness: keff = k₁ + k₂ = 200 N/m.',
      },
    ],
  },
];
