import { TopicLesson } from './types';

export const PHYS_SS1_PART_2: TopicLesson[] = [
  {
    topicId: '2-1-9',
    readMinutes: 9,
    definitions: [
      {
        term: 'Inertia (Newton’s 1st Law)',
        definition:
          'The natural reluctance of a body to change its state of rest or uniform straight-line motion unless acted upon by an external unbalanced force. Mass measures inertia.',
      },
      {
        term: 'Linear Momentum (p) & Newton’s 2nd Law',
        definition:
          'Momentum p = mv (kg m s⁻¹). Newton’s 2nd Law states that the rate of change of momentum is directly proportional to the applied force and takes place in its direction: F = (mv − mu)/t = ma.',
      },
      {
        term: 'Impulse (I)',
        definition:
          'The product of force and time during which it acts: I = Ft = mv − mu (N s or kg m s⁻¹), equal to total change in momentum.',
      },
      {
        term: 'Newton’s 3rd Law & Conservation of Momentum',
        definition:
          'To every action there is an equal and opposite reaction acting on TWO DIFFERENT bodies. In an isolated system, total momentum before collision equals total momentum after collision.',
      },
    ],
    bigIdea:
      'Seatbelts protect you from Newton’s 1st Law (your body tries to keep flying forward when the car stops), airbags use Newton’s 2nd Law (stretching impact time t cuts force F!), and rockets fly by Newton’s 3rd Law!',
    sections: [
      {
        title: '1. Newton’s Three Laws & Real-Life Applications',
        paragraphs: [
          'Notice how each of Newton’s three laws explains everyday mechanics and why action and reaction NEVER cancel each other out:',
        ],
        bullets: [
          {
            label: '1st Law (Inertia)',
            detail: 'Dust flies off a beaten carpet (dust stays at rest while carpet moves away); passengers lurch forward when a bus brakes suddenly.',
          },
          {
            label: '2nd Law (F = ma) & Impulse (Ft = Δp)',
            detail: 'A cricketer pulls his hands backward while catching a fast ball, and high-jumpers land on thick foam mats—increasing stopping time t dramatically reduces impact force F = Δp / t!',
          },
          {
            label: '3rd Law (Action = −Reaction)',
            detail: 'Force of A on B equals force of B on A in opposite directions. They NEVER cancel because they act on TWO SEPARATE bodies (gun pushes bullet forward; bullet pushes gun backward).',
          },
        ],
      },
      {
        title: '2. Conservation of Linear Momentum & Collisions',
        paragraphs: [
          'When two trolleys collide or an explosive gun fires a bullet with zero external friction:',
        ],
        equation: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂   (Explosion/Recoil: 0 = M·V_recoil + m·v_bullet)',
        table: {
          headers: ['Feature', 'Elastic Collision', 'Inelastic Collision'],
          rows: [
            ['Linear Momentum', 'CONSERVED', 'CONSERVED'],
            ['Total Energy', 'CONSERVED', 'CONSERVED'],
            ['Kinetic Energy (KE)', 'CONSERVED (no heat/sound loss)', 'NOT conserved (lost as heat/sound/deformation)'],
            ['Typical Example', 'Ideal gas atoms / hard billiard balls', 'Two lumps of clay sticking together (coalesce)'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Recoil & Coalescing Collision',
          body: '(a) A 4.0 kg rifle fires a 0.02 kg bullet at 400 m/s. Recoil: 4.0 V = −(0.02 × 400) = −8 → V = 2.0 m/s backward! (b) A 3 kg trolley at 4 m/s hits and sticks to a stationary 1 kg trolley: 3(4) + 1(0) = (3 + 1)V → V = 12/4 = 3.0 m/s.',
        },
      },
      {
        title: '3. Apparent Weight in a Lift (Elevator)',
        paragraphs: [
          'Stand on a bathroom scale inside an elevator of mass m: Accelerating UP at a → Apparent weight R = m(g + a) feels HEAVIER. Accelerating DOWN at a → R = m(g − a) feels LIGHTER. Free fall (cable snaps, a = g) → R = 0 (weightlessness!).',
        ],
      },
    ],
    examTraps: [
      'Even in a completely INELASTIC collision where bodies stick together, Linear Momentum is STILL conserved—only Kinetic Energy is lost!',
      'Opposite forces in Newton’s 3rd Law act on DIFFERENT objects, so they never cancel to zero.',
      'In a lift moving at CONSTANT velocity (up or down), a = 0 so apparent weight equals normal weight mg.',
    ],
    recap: [
      '1st Law defines inertia (measured by mass); 2nd Law gives F = ma = Δp/t; 3rd Law pairs equal opposite forces on different bodies.',
      'Impulse I = Ft = m(v − u) (area under Force–Time graph).',
      'Total momentum is conserved in all closed collisions and explosions.',
      'Lift reaction R = m(g + a) accelerating up, R = m(g − a) accelerating down.',
    ],
    quiz: [
      {
        id: '2-1-9-q1',
        question: 'Why do passengers lurch forward when a fast-moving bus suddenly applies brakes?',
        options: [
          'Air pushes them from behind',
          'Due to inertia, their upper bodies tend to maintain forward velocity',
          'Gravity tilts forward',
          'Friction pulls their heads forward',
        ],
        correctIndex: 1,
        explanation: 'Newton’s 1st Law (inertia): brakes stop the bus and feet, while the upper torso continues forward.',
      },
      {
        id: '2-1-9-q2',
        question: 'A net force of 24 N acts on a 6.0 kg block initially at rest for 5.0 s. Calculate its final speed.',
        options: ['10 m/s', '15 m/s', '20 m/s', '30 m/s'],
        correctIndex: 2,
        explanation: 'a = F/m = 24/6 = 4 m/s²; v = u + at = 0 + 4(5) = 20 m/s (or Ft = mv → v = 120/6 = 20 m/s).',
      },
      {
        id: '2-1-9-q3',
        question: 'Which quantity is conserved in BOTH elastic and inelastic collisions (with zero external force)?',
        options: ['Kinetic energy only', 'Linear momentum', 'Velocity of each object', 'Temperature'],
        correctIndex: 1,
        explanation: 'Momentum is conserved in every isolated collision; kinetic energy is conserved only in elastic ones.',
      },
      {
        id: '2-1-9-q4',
        question: 'A 2.0 kg trolley moving at 6.0 m/s collides and sticks to a 4.0 kg stationary trolley. Their common speed after impact is:',
        options: ['1.5 m/s', '2.0 m/s', '3.0 m/s', '4.0 m/s'],
        correctIndex: 1,
        explanation: 'Momentum conserved: (2 × 6) + 0 = (2 + 4)V → V = 12 / 6 = 2.0 m/s.',
      },
      {
        id: '2-1-9-q5',
        question: 'Why does a goalkeeper pull his hands slightly backward when catching a fierce football shot?',
        options: [
          'To decrease the impulse on the ball',
          'To increase impact time and reduce the force on his palms',
          'To cancel Newton’s third law',
          'To double the ball’s momentum',
        ],
        correctIndex: 1,
        explanation: 'F = Δp / t: lengthening stopping time t cuts average impact force F.',
      },
      {
        id: '2-1-9-q6',
        question: 'A 5 kg gun fires a 0.05 kg bullet horizontally at 200 m/s. Find the gun’s recoil speed.',
        options: ['0.5 m/s', '1.0 m/s', '2.0 m/s', '10.0 m/s'],
        correctIndex: 2,
        explanation: 'M·V = m·v → 5 × V = 0.05 × 200 = 10 → V = 2.0 m/s.',
      },
      {
        id: '2-1-9-q7',
        question: 'A 60 kg student stands inside a lift accelerating upward at 2 m/s². What weight does the scale read? (g = 10 m/s²)',
        options: ['480 N', '600 N', '720 N', '120 N'],
        correctIndex: 2,
        explanation: 'R = m(g + a) = 60(10 + 2) = 720 N.',
      },
      {
        id: '2-1-9-q8',
        question: 'The area under a Force–Time (F–t) graph represents:',
        options: ['Work done', 'Acceleration', 'Impulse (change in momentum)', 'Power'],
        correctIndex: 2,
        explanation: 'Area = F × t = Impulse = Δp.',
      },
    ],
  },
  {
    topicId: '2-1-10',
    readMinutes: 8,
    definitions: [
      {
        term: 'Friction',
        definition:
          'A contact force that opposes actual or impending relative sliding motion between two surfaces in contact.',
      },
      {
        term: 'Static (Limiting) vs Kinetic (Dynamic) Friction',
        definition:
          'Limiting friction is the maximum static grip just before sliding begins; kinetic/dynamic friction resists motion once sliding is underway (always slightly LESS than limiting friction!).',
      },
      {
        term: 'Coefficient of Friction (μ)',
        definition:
          'The dimensionless ratio of limiting frictional force (F) to normal reaction (R): μ = F / R.',
      },
    ],
    bigIdea:
      'Friction wastes energy and wears out car brake pads—yet without friction, you could not even take a single step forward, hold a pen, or light a matchstick!',
    sections: [
      {
        title: '1. Laws of Solid Friction & Flat-Surface Formula',
        paragraphs: [
          'Experimental friction measurements on wooden blocks reveal four classic rules:',
        ],
        equation: 'F = μ R   (On horizontal ground: R = mg, so F = μmg)',
        bullets: [
          {
            label: 'Five Laws of Solid Friction',
            detail: '(1) Opposes motion. (2) Independent of apparent surface contact area! (3) Proportional to Normal Reaction R. (4) Depends on nature/roughness of surfaces. (5) Independent of relative sliding speed (for moderate speeds).',
          },
          {
            label: 'Worked Horizontal Pull Problem',
            detail: 'A 10 kg crate rests on a rough floor (μ = 0.4, g = 10 m/s²). Normal reaction R = 10 × 10 = 100 N. Limiting friction F = μR = 0.4 × 100 = 40 N. If pulled with 60 N, net force = 60 − 40 = 20 N → a = 20/10 = 2.0 m/s²!',
          },
        ],
      },
      {
        title: '2. Friction on an Inclined Plane (Angle of Repose)',
        paragraphs: [
          'Tilt a wooden plank slowly until a block resting at angle θ JUST begins to slide down without being pushed:',
        ],
        equation: 'Down-slope gravity = mg sin θ   |   Normal R = mg cos θ   |   At slip point: μ = tan θ',
        bullets: [
          {
            label: 'Why μ = tan θ?',
            detail: 'At limiting balance: Friction = mg sin θ and R = mg cos θ. Dividing them cancels mg: μ = (mg sin θ)/(mg cos θ) = tan θ!',
          },
        ],
      },
      {
        title: '3. Advantages, Disadvantages & Reducing Friction',
        paragraphs: [
          'Know both sides for essay and objective questions:',
        ],
        bullets: [
          {
            label: 'Useful Roles vs Drawbacks',
            detail: 'Useful: walking without slipping, car brakes/tyres gripping tarmac, nails/screws holding wood, belts driving pulleys. Drawbacks: causes wear and tear, wastes mechanical energy as unwanted heat, lowers machine efficiency.',
          },
          {
            label: '4 Ways to Reduce Friction (plus Viscous Drag)',
            detail: '(1) Lubrication with oil or grease. (2) Ball/roller bearings (rolling friction ≪ sliding friction). (3) Polishing/smoothing surfaces. (4) Streamlining vehicles/aircraft to cut fluid drag.',
          },
        ],
      },
    ],
    examTraps: [
      'Solid friction does NOT depend on the surface area of contact—flipping a brick onto its narrow edge does NOT cut friction (Normal reaction R stays identical!).',
      'Static limiting friction is ALWAYS slightly greater than dynamic (sliding) friction—that is why it takes an extra tug to start a heavy table moving.',
      'Normal reaction on an inclined plane of angle θ is mg cos θ, NOT mg!',
    ],
    recap: [
      'F = μR, where μ is dimensionless and usually between 0 and 1.',
      'Friction depends on surface nature and normal reaction, NOT surface area.',
      'On an inclined plane just ready to slide, μ = tan θ.',
      'Reduce solid friction via oil/grease, ball bearings, polishing, and air cushions.',
    ],
    quiz: [
      {
        id: '2-1-10-q1',
        question: 'Which statement about dry solid friction between two blocks is TRUE?',
        options: [
          'Doubling contact area doubles friction',
          'Limiting static friction is less than sliding friction',
          'Frictional force is directly proportional to normal reaction',
          'μ is always measured in Newtons',
        ],
        correctIndex: 2,
        explanation: 'F = μR shows limiting friction varies directly with normal reaction R and is independent of contact area.',
      },
      {
        id: '2-1-10-q2',
        question: 'A 5.0 kg box just begins to slide horizontally when pulled with a force of 15 N. Calculate the coefficient of static friction (g = 10 m/s²).',
        options: ['0.20', '0.30', '0.50', '3.0'],
        correctIndex: 1,
        explanation: 'R = mg = 50 N; μ = F/R = 15 / 50 = 0.30.',
      },
      {
        id: '2-1-10-q3',
        question: 'A wooden block placed on an inclined plank just begins to slide when the angle reaches 30°. What is μ? (tan 30° = 0.577)',
        options: ['0.500', '0.577', '0.866', '1.732'],
        correctIndex: 1,
        explanation: 'At the angle of repose where sliding starts, μ = tan θ = tan 30° ≈ 0.577.',
      },
      {
        id: '2-1-10-q4',
        question: 'Which method converts sliding friction into much smaller rolling friction in bicycle hubs?',
        options: ['Deepening tyre treads', 'Adding sand', 'Using steel ball bearings', 'Increasing axle weight'],
        correctIndex: 2,
        explanation: 'Ball bearings roll instead of sliding, dramatically cutting friction and heat.',
      },
      {
        id: '2-1-10-q5',
        question: 'A rectangular brick of mass 2 kg rests first on its broad face (20×10 cm) then on its small end (10×5 cm) on the same table. The limiting friction is:',
        options: [
          'Four times larger on the broad face',
          'Smaller on the broad face',
          'Equal in both positions',
          'Zero on the narrow end',
        ],
        correctIndex: 2,
        explanation: 'Solid friction is independent of apparent contact area since weight (and R) stays 20 N.',
      },
      {
        id: '2-1-10-q6',
        question: 'A 20 kg crate on a floor (μ = 0.25) is pulled horizontally with 80 N. What is its acceleration? (g = 10 m/s²)',
        options: ['1.5 m/s²', '2.5 m/s²', '4.0 m/s²', '6.5 m/s²'],
        correctIndex: 0,
        explanation: 'Friction F = 0.25 × 200 = 50 N. Net force = 80 − 50 = 30 N. a = 30 / 20 = 1.5 m/s².',
      },
      {
        id: '2-1-10-q7',
        question: 'Why are aeroplanes and fast cars designed with sleek curved fronts?',
        options: [
          'To increase fluid friction',
          'Streamlining reduces air resistance (viscous drag)',
          'To eliminate gravitational pull',
          'To increase normal reaction',
        ],
        correctIndex: 1,
        explanation: 'Streamlined shapes let air flow smoothly around the vehicle, cutting drag.',
      },
      {
        id: '2-1-10-q8',
        question: 'What is the SI unit of the coefficient of friction μ?',
        options: ['Newton', 'Newton per metre', 'Joule', 'Dimensionless (no unit)'],
        correctIndex: 3,
        explanation: 'μ = Force / Force, so Newtons cancel leaving a pure dimensionless number.',
      },
    ],
  },
  {
    topicId: '2-1-11',
    readMinutes: 7,
    definitions: [
      {
        term: 'Work Done (W)',
        definition:
          'The product of a force and the displacement moved in the direction of that force: W = F s cos θ (scalar, SI unit Joule J).',
      },
      {
        term: 'One Joule (1 J)',
        definition:
          'The work done when a constant force of 1 Newton moves its point of application through a distance of 1 metre in the direction of the force.',
      },
      {
        term: 'Zero Work Condition',
        definition:
          'No mechanical work is done when displacement is zero (s = 0), force is zero, or force acts strictly perpendicular (90°) to motion.',
      },
    ],
    bigIdea:
      'In Physics, sweating while holding a 50 kg bag of rice STILL on your head does ZERO mechanical work—because displacement is zero! Even walking level carries zero work against vertical gravity (90°!).',
    sections: [
      {
        title: '1. Computing Work Done at Any Angle',
        paragraphs: [
          'Only the portion of force pointing ALONG the direction of travel counts toward work done:',
        ],
        equation: 'W = F × s × cos θ   |   Lifting vertically: W = mgh',
        bullets: [
          {
            label: '1. Straight Push (θ = 0°, cos 0° = 1)',
            detail: 'A 40 N horizontal push moves a desk 5 m forward → W = 40 × 5 = 200 J.',
          },
          {
            label: '2. Angled Pull (W = Fs cos θ)',
            detail: 'Pulling a suitcase 10 m across an airport floor with 50 N at 60° above ground: W = 50 × 10 × cos 60° = 500 × 0.5 = 250 J!',
          },
          {
            label: '3. Lifting Against Gravity (W = mgh)',
            detail: 'Carrying a 12 kg bucket of water up stairs of vertical height 4 m (g = 10 m/s²): Force = weight = 120 N, so W = 120 × 4 = 480 J.',
          },
        ],
      },
      {
        title: '2. Three Classic Zero-Work Exam Scenarios',
        paragraphs: [
          'Whenever WAEC asks "In which case is zero work done?", scan immediately for stationary loads or 90° angles:',
        ],
        bullets: [
          {
            label: 'Static Push / Holding Loads',
            detail: 'Pushing a concrete wall that never moves (s = 0) or holding a weight motionless overhead → W = 0 J.',
          },
          {
            label: 'Walking Level with a Load Overhead',
            detail: 'Gravity/upward lift acts vertically while you walk horizontally (θ = 90°, cos 90° = 0) → Zero work done against gravity!',
          },
          {
            label: 'Uniform Circular Motion (Satellite / Electron)',
            detail: 'Centripetal force always pulls inward at 90° to the circular tangent path → Work done by centripetal force = 0 J!',
          },
        ],
      },
      {
        title: '3. Work from a Variable Force–Distance Graph',
        paragraphs: [
          'Just as Area under a v–t graph gives distance, Area under a Force–Displacement (F–s) graph gives Total Work Done!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Stairs Climbing Problem',
          body: 'A 60 kg student runs up a flight of 20 stairs, each stair 15 cm high (g = 10 m/s²). Vertical height h = 20 × 0.15 m = 3.0 m! Work done against gravity = mgh = 60 × 10 × 3.0 = 1,800 J (staircase slant length is irrelevant for work against vertical gravity!).',
        },
      },
    ],
    examTraps: [
      'Work against gravity depends ONLY on vertical height h gained (W = mgh), NOT the slanted staircase or winding ramp length (without friction)!',
      'Holding a heavy dumbbell steady without moving it does ZERO physics work.',
      'Centripetal force does ZERO work because it always acts at 90° to velocity.',
    ],
    recap: [
      'Work done W = Fs cos θ in Joules (N·m); W is a scalar.',
      'Zero work occurs whenever displacement = 0 or force is perpendicular (90°) to motion.',
      'Work against gravity lifting a mass m vertically through height h is W = mgh.',
      'Area under a Force–Displacement graph equals Work Done.',
    ],
    quiz: [
      {
        id: '2-1-11-q1',
        question: 'A crate is pulled 8.0 m across a horizontal floor by a 50 N rope inclined at 60° to the floor. How much work is done?',
        options: ['100 J', '200 J', '346 J', '400 J'],
        correctIndex: 1,
        explanation: 'W = Fs cos 60° = 50 × 8 × 0.5 = 200 J.',
      },
      {
        id: '2-1-11-q2',
        question: 'In which situation is ZERO mechanical work done?',
        options: [
          'Lifting a cement bag onto a truck',
          'Pushing a wheelbarrow up a hill',
          'Carrying a 20 kg load at constant height along a flat horizontal road',
          'Compressing a steel spring',
        ],
        correctIndex: 2,
        explanation: 'The upward supporting force is at 90° to horizontal displacement (cos 90° = 0), so work done against gravity is zero.',
      },
      {
        id: '2-1-11-q3',
        question: 'A 50 kg girl climbs 15 steps, each 20 cm high. What work does she do against gravity? (g = 10 m/s²)',
        options: ['150 J', '750 J', '1,500 J', '3,000 J'],
        correctIndex: 2,
        explanation: 'Vertical height h = 15 × 0.20 = 3.0 m. W = mgh = 50 × 10 × 3.0 = 1,500 J.',
      },
      {
        id: '2-1-11-q4',
        question: 'What does the area under a Force–Distance (F–s) graph represent?',
        options: ['Power', 'Impulse', 'Work done', 'Momentum'],
        correctIndex: 2,
        explanation: 'Area = F × s = Work done (J).',
      },
      {
        id: '2-1-11-q5',
        question: 'Which statement explains why Earth’s gravitational pull does zero work on a communications satellite in a perfectly circular orbit?',
        options: [
          'Gravity is zero in space',
          'The gravitational force acts perpendicular (90°) to the satellite’s instantaneous motion',
          'The satellite has no mass',
          'Orbital speed is zero',
        ],
        correctIndex: 1,
        explanation: 'Centripetal gravity points radially inward at 90° to tangential orbital displacement.',
      },
      {
        id: '2-1-11-q6',
        question: 'How far does a constant 25 N force push a cart if it performs 300 J of work along the direction of motion?',
        options: ['6 m', '12 m', '25 m', '75 m'],
        correctIndex: 1,
        explanation: 's = W / F = 300 / 25 = 12 m.',
      },
      {
        id: '2-1-11-q7',
        question: 'One Joule is equivalent in fundamental SI units to:',
        options: ['1 kg m s⁻¹', '1 kg m s⁻²', '1 kg m² s⁻²', '1 kg m² s⁻³'],
        correctIndex: 2,
        explanation: 'W = F × s = (kg m s⁻²) × m = kg m² s⁻².',
      },
      {
        id: '2-1-11-q8',
        question: 'A boy holds a 10 kg bucket motionless 1 m above the ground for 3 minutes. The mechanical work done by him during those 3 minutes is:',
        options: ['0 J', '100 J', '300 J', '18,000 J'],
        correctIndex: 0,
        explanation: 'No displacement occurs while holding it motionless (s = 0), so W = 0 J.',
      },
    ],
  },
  {
    topicId: '2-1-12',
    readMinutes: 9,
    definitions: [
      {
        term: 'Energy',
        definition:
          'The capacity or ability to do work (scalar, SI unit Joule J).',
      },
      {
        term: 'Kinetic Energy (KE)',
        definition:
          'Energy possessed by a body due to its motion: KE = ½mv².',
      },
      {
        term: 'Gravitational Potential Energy (PE)',
        definition:
          'Energy stored in a body due to its vertical position in a gravitational field: PE = mgh.',
      },
      {
        term: 'Principle of Conservation of Energy',
        definition:
          'Energy can neither be created nor destroyed, only transformed from one form to another—total energy in an isolated system stays constant.',
      },
    ],
    bigIdea:
      'Hydroelectric dams like Kainji Dam don’t "make" electricity from nothing: high river water (Gravitational PE) falls through pipes (Kinetic Energy), spins turbines (Mechanical), and turns generators (Electrical Energy)!',
    sections: [
      {
        title: '1. Kinetic Energy, Potential Energy & Work–Energy Theorem',
        paragraphs: [
          'Notice how Kinetic Energy grows with the SQUARE of speed (v²): doubling a car’s speed makes its KE—and its braking distance!—FOUR times larger:',
        ],
        equation: 'KE = ½mv²   |   PE = mgh   |   Work Done W = ΔKE = ½mv² − ½mu²',
        bullets: [
          {
            label: 'Braking Distance Scales as v²',
            detail: 'Since Friction × Stopping Distance = ½mv², doubling speed from 40 km/h to 80 km/h quadruples braking distance!',
          },
          {
            label: 'Worked Falling Coconut Problem (PE → KE)',
            detail: 'A 2.0 kg coconut falls from 20 m height (g = 10 m/s²). Top: PE = mgh = 2 × 10 × 20 = 400 J, KE = 0. Halfway down (10 m): PE = 200 J, KE = 200 J! Just before hitting ground: PE = 0, KE = 400 J → ½(2)v² = 400 → v = 20 m/s!',
          },
        ],
      },
      {
        title: '2. Mechanical Energy Conservation in a Swinging Pendulum',
        paragraphs: [
          'A frictionless pendulum trades Potential Energy and Kinetic Energy endlessly back and forth:',
        ],
        bullets: [
          {
            label: 'At Highest Turning Points (Left & Right)',
            detail: 'Maximum PE (mgh), zero speed → KE = 0.',
          },
          {
            label: 'At Lowest Bottom Position (Centre)',
            detail: 'Minimum PE (set as 0), maximum speed vmax = √(2gh) → Maximum KE!',
          },
          {
            label: 'Energy Transformations in Common Devices',
            detail: 'Dry cell / battery: Chemical → Electrical; Loudspeaker: Electrical → Sound; Solar panel: Light → Electrical; Petrol engine: Chemical → Heat → Mechanical/Kinetic; Microphone: Sound → Electrical.',
          },
        ],
      },
      {
        title: '3. Renewable vs Non-Renewable Energy Sources',
        paragraphs: [
          'Know Nigeria’s energy mix and sustainability pros/cons for WAEC:',
        ],
        table: {
          headers: ['Category', 'Examples', 'Key Advantage & Drawback'],
          rows: [
            ['Non-Renewable', 'Crude oil (petrol/diesel), Natural gas, Coal, Nuclear (Uranium)', 'High energy density, reliable; finite reserves + CO₂ emissions / nuclear waste'],
            ['Renewable', 'Hydro (Kainji/Shiroro), Solar, Wind, Biomass, Geothermal, Tidal', 'Inexhaustible & low emissions; weather/location-dependent & higher upfront cost'],
          ],
        },
        callout: {
          kind: 'mnemonic',
          title: 'Energy Scaling Rule: v = √(2gh)',
          body: 'Notice m cancels in mgh = ½mv² → v = √(2gh)!! Drop a pebble or a boulder from height h (no air drag)—both hit the ground at the EXACT same speed!',
        },
      },
    ],
    examTraps: [
      'Doubling speed QUADRUPLES kinetic energy (2² = 4), NOT doubles!',
      'Braking distance also quadruples when speed doubles.',
      'A hydroelectric station converts Gravitational PE → Kinetic → Electrical (do NOT skip PE!).',
    ],
    recap: [
      'KE = ½mv²; Gravitational PE = mgh; Total Energy stays constant.',
      'From mgh = ½mv², final fall speed v = √(2gh) is independent of mass.',
      'Doubling speed quadruples both kinetic energy and stopping distance.',
      'Fossil fuels and nuclear are non-renewable; hydro, solar, wind, and biomass are renewable.',
    ],
    quiz: [
      {
        id: '2-1-12-q1',
        question: 'If the speed of a moving car is tripled (3v) while its mass stays constant, its kinetic energy becomes:',
        options: ['3 times larger', '6 times larger', '9 times larger', '1/3 as large'],
        correctIndex: 2,
        explanation: 'KE = ½mv² ∝ v², so 3² = 9 times larger.',
      },
      {
        id: '2-1-12-q2',
        question: 'A 4.0 kg stone falls from rest from a 45 m cliff (g = 10 m/s²). With what speed does it strike the ground?',
        options: ['15 m/s', '30 m/s', '45 m/s', '90 m/s'],
        correctIndex: 1,
        explanation: 'v = √(2gh) = √(2 × 10 × 45) = √900 = 30 m/s.',
      },
      {
        id: '2-1-12-q3',
        question: 'Which energy transformation sequence occurs inside a hydroelectric power station?',
        options: [
          'Chemical → Heat → Electrical',
          'Potential → Kinetic → Electrical',
          'Nuclear → Sound → Electrical',
          'Solar → Chemical → Kinetic',
        ],
        correctIndex: 1,
        explanation: 'Elevated reservoir water holds PE, turns to KE rushing down penstocks, and spins turbine generators to electricity.',
      },
      {
        id: '2-1-12-q4',
        question: 'A 2 kg ball moving at 6 m/s stops smoothly over 9 m under constant braking friction. Find the braking force.',
        options: ['4 N', '6 N', '8 N', '12 N'],
        correctIndex: 0,
        explanation: 'Work done by brakes = ΔKE → F × 9 = ½(2)(6²) = 36 J → F = 36 / 9 = 4 N.',
      },
      {
        id: '2-1-12-q5',
        question: 'A pendulum bob has 20 J of PE relative to its lowest point when pulled aside. At its lowest midpoint, its kinetic energy (ignoring drag) is:',
        options: ['0 J', '10 J', '20 J', '40 J'],
        correctIndex: 2,
        explanation: 'All 20 J of PE converts completely into 20 J of KE at the bottom.',
      },
      {
        id: '2-1-12-q6',
        question: 'Which energy resource is classified as non-renewable?',
        options: ['Solar radiation', 'Wind', 'Natural gas', 'Hydroelectricity'],
        correctIndex: 2,
        explanation: 'Natural gas is a fossil fuel formed over millions of years and cannot be replenished quickly once burned.',
      },
      {
        id: '2-1-12-q7',
        question: 'What energy conversion takes place inside a loudspeaker?',
        options: [
          'Sound → Electrical',
          'Electrical → Sound',
          'Chemical → Light',
          'Kinetic → Potential',
        ],
        correctIndex: 1,
        explanation: 'A loudspeaker turns varying electrical audio currents into mechanical cone vibrations (sound).',
      },
      {
        id: '2-1-12-q8',
        question: 'A 3.0 kg block is lifted 5.0 m upward and accelerates to 4.0 m/s there (g = 10 m/s²). Total mechanical energy given to it is:',
        options: ['24 J', '150 J', '174 J', '198 J'],
        correctIndex: 2,
        explanation: 'Total E = PE + KE = mgh + ½mv² = (3×10×5) + ½(3)(16) = 150 + 24 = 174 J.',
      },
    ],
  },
  {
    topicId: '2-1-13',
    readMinutes: 7,
    definitions: [
      {
        term: 'Mechanical Power (P)',
        definition:
          'The rate at which work is done or energy is transferred: P = W / t = ΔE / t (scalar, SI unit Watt W = 1 J s⁻¹).',
      },
      {
        term: 'One Watt (1 W)',
        definition:
          'Power developed when 1 Joule of work is done (or energy transferred) in 1 second.',
      },
      {
        term: 'Horsepower (hp) & Kilowatt (kW)',
        definition:
          '1 kW = 1,000 W; 1 MW = 10⁶ W; 1 mechanical horsepower (hp) ≈ 746 W.',
      },
    ],
    bigIdea:
      'Two water pumps can lift the exact same 1,000-litre tank onto your roof (doing identical Work)—but the 1.5 hp pump finishes in 5 minutes while a tiny pump takes 30 minutes because Power measures SPEED of doing work!',
    sections: [
      {
        title: '1. Core Power Formulas (Work/Time & Force × Velocity)',
        paragraphs: [
          'Two twin equations cover 100% of power questions in WAEC & JAMB:',
        ],
        equation: 'P = W / t = mgh / t   AND   P = F × v  (since W/t = F·s/t = F·v)',
        bullets: [
          {
            label: 'Worked Stair-Climbing Power Problem',
            detail: 'A 70 kg student runs up a 6.0 m staircase in 4.0 s (g = 10 m/s²). Work = mgh = 70 × 10 × 6 = 4,200 J. Power = 4,200 ÷ 4.0 = 1,050 W (1.05 kW)!',
          },
          {
            label: 'Worked Engine Driving Force Problem (P = Fv)',
            detail: 'A truck engine develops 60 kW (60,000 W) while cruising at a steady 20 m/s against road resistance. Driving force F = P / v = 60,000 ÷ 20 = 3,000 N!',
          },
        ],
      },
      {
        title: '2. Water Pump Power & Efficiency Link',
        paragraphs: [
          'When a motor is NOT 100% efficient, Input Power exceeds Useful Output Power:',
        ],
        equation: 'Efficiency η = (Useful Power Output / Total Power Input) × 100%',
        bullets: [
          {
            label: 'Worked Electric Pump Calculation',
            detail: 'An electric pump rated at 2,000 W lifts 120 kg of water up 10 m every minute (60 s). Useful output power = (120 × 10 × 10) / 60 = 12,000 / 60 = 200 W?Wait: 1200 kg in 60 s gives 2,000 W; with 120 kg, output = 200 W → Efficiency = (200 / 2,000) × 100% = 10%. Always match seconds cleanly!',
          },
        ],
      },
      {
        title: '3. Watt-Hour vs Watt — Don’t Confuse Energy & Power!',
        paragraphs: [
          'Kilowatt (kW) measures POWER (rate); Kilowatt-hour (kWh) measures ELECTRICAL ENERGY (Power × Time: 1 kWh = 1,000 J/s × 3,600 s = 3.6 × 10⁶ J = 3.6 MJ).',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Minutes Must Become Seconds!',
          body: 'Before plugging time into P = mgh / t, ALWAYS convert minutes or hours into SECONDS! Leaving time in minutes is the quickest way to lose marks on pump and crane problems.',
        },
      },
    ],
    examTraps: [
      'Watt (W = J/s) is a unit of POWER; Kilowatt-hour (kWh = 3.6 MJ) is a unit of ENERGY!',
      '1 horsepower ≈ 746 W (nearly ¾ kW).',
      'Always convert mass × g carefully and time from minutes to seconds when calculating pump power.',
    ],
    recap: [
      'Power P = Work / time = mgh / t = F × v (SI unit Watt = J s⁻¹).',
      'P = Fv instantly links engine power, tractive force, and steady vehicle speed.',
      'kW is Power; kWh (3.6 × 10⁶ J) is Energy.',
      'Always convert time to seconds before dividing.',
    ],
    quiz: [
      {
        id: '2-1-13-q1',
        question: 'A crane lifts a 400 kg steel beam vertically through 15 m in 20 s. What useful power does it develop? (g = 10 m/s²)',
        options: ['300 W', '3,000 W', '6,000 W', '12,000 W'],
        correctIndex: 1,
        explanation: 'Work = mgh = 400 × 10 × 15 = 60,000 J. Power = 60,000 / 20 = 3,000 W (3 kW).',
      },
      {
        id: '2-1-13-q2',
        question: 'A car travels at a constant velocity of 25 m/s against a total resistive force of 800 N. What power is the engine delivering?',
        options: ['32 W', '20,000 W', '16,000 W', '200,000 W'],
        correctIndex: 1,
        explanation: 'P = F × v = 800 × 25 = 20,000 W (20 kW).',
      },
      {
        id: '2-1-13-q3',
        question: 'Which quantity is measured in kilowatt-hours (kWh)?',
        options: ['Electrical power', 'Electric current', 'Electrical energy', 'Potential difference'],
        correctIndex: 2,
        explanation: 'kWh = Power (kW) × Time (h) = Energy (1 kWh = 3.6 × 10⁶ J).',
      },
      {
        id: '2-1-13-q4',
        question: 'One mechanical horsepower (1 hp) is approximately equal to:',
        options: ['100 W', '500 W', '746 W', '1,000 W'],
        correctIndex: 2,
        explanation: 'Standard conversion: 1 hp ≈ 746 Watts.',
      },
      {
        id: '2-1-13-q5',
        question: 'A pump lifts 300 kg of water vertically through 12 m in 1 minute. Calculate its useful output power (g = 10 m/s²).',
        options: ['60 W', '600 W', '3,600 W', '36,000 W'],
        correctIndex: 1,
        explanation: '1 minute = 60 s. W = 300 × 10 × 12 = 36,000 J; P = 36,000 / 60 = 600 W.',
      },
      {
        id: '2-1-13-q6',
        question: 'Two boys of equal mass climb the same staircase. Boy A takes 8 s and Boy B takes 12 s. Which statement is correct?',
        options: [
          'Boy A does more work',
          'Both do equal work, but Boy A develops greater power',
          'Boy B develops greater power',
          'Both develop equal power',
        ],
        correctIndex: 1,
        explanation: 'Work mgh is identical for both, but Boy A completes it in shorter time so P = W/t is larger.',
      },
      {
        id: '2-1-13-q7',
        question: 'An electric motor draws 500 W from the mains and operates at 80% efficiency. What useful mechanical power does it output?',
        options: ['400 W', '420 W', '625 W', '80 W'],
        correctIndex: 0,
        explanation: 'Useful power = 0.80 × 500 W = 400 W.',
      },
      {
        id: '2-1-13-q8',
        question: 'In SI base units, 1 Watt is equivalent to:',
        options: ['kg m² s⁻²', 'kg m² s⁻³', 'kg m s⁻²', 'kg m⁻¹ s⁻²'],
        correctIndex: 1,
        explanation: 'W/t = J/s = (kg m² s⁻²) / s = kg m² s⁻³.',
      },
    ],
  },
  {
    topicId: '2-1-14',
    readMinutes: 9,
    diagramId: 'machines-efficiency',
    definitions: [
      {
        term: 'Simple Machine',
        definition:
          'A mechanical device that allows a small applied force (Effort E) at one point to overcome a larger resisting force (Load L) at another point or change force direction.',
      },
      {
        term: 'Mechanical Advantage (MA)',
        definition:
          'The dimensionless ratio of Load overcome to Effort applied: MA = Load (L) / Effort (E). (Also called Force Ratio).',
      },
      {
        term: 'Velocity Ratio (VR)',
        definition:
          'The ratio of distance moved by the Effort to the corresponding distance moved by the Load: VR = Effort Distance / Load Distance. Determined SOLELY by geometry!',
      },
      {
        term: 'Efficiency (η)',
        definition:
          'The percentage ratio of useful Work Output to total Work Input: η = (MA / VR) × 100%. Always < 100% due to friction and weight of moving parts.',
      },
    ],
    bigIdea:
      'Machines NEVER create free energy—you trade force for distance! A jack lifts a 1-tonne car with one hand only because your hand turns 20 times farther than the car rises. And MA/VR immediately reveals efficiency!',
    sections: [
      {
        title: '1. The Golden Machine Formula Linking MA, VR & Efficiency',
        paragraphs: [
          'Since Work Output = L × dL and Work Input = E × dE, dividing them produces the most tested machine equation in WAEC & JAMB:',
        ],
        equation: 'MA = L / E   |   VR = dE / dL   |   Efficiency η = (MA / VR) × 100%',
        bullets: [
          {
            label: 'Why MA ≤ VR Always (and Ideal Machine = 100%)',
            detail: 'In an imaginary frictionless (ideal) machine, η = 100% so MA = VR. In every real machine, part of the Effort fights friction and lifts movable pulley blocks, making MA < VR and η < 100%.',
          },
          {
            label: 'Crucial Contrast: VR Never Changes When Load Changes!',
            detail: 'Increasing Load does NOT change Velocity Ratio (VR is locked by geometry/number of pulleys/gear teeth), though MA and Efficiency slightly increase as Load rises because friction becomes a smaller fraction!',
          },
        ],
      },
      {
        title: '2. Master Table of VR Formulas for All Simple Machines',
        paragraphs: [
          'Memorise every Velocity Ratio formula in this table—questions test all six machine types directly:',
        ],
        table: {
          headers: ['Simple Machine', 'Velocity Ratio (VR) Formula', 'Everyday Example'],
          rows: [
            ['Lever (1st, 2nd, 3rd Class)', 'Effort Arm ÷ Load Arm', 'Crowbar (1st), Wheelbarrow/Nutcracker (2nd), Tongs/Forearm (3rd)'],
            ['Block & Tackle Pulley', 'Number of pulleys / supporting ropes (n)', 'Crane hoist, garage engine lift'],
            ['Inclined Plane (angle θ)', 'Length ÷ Height = 1 / sin θ', 'Loading ramp onto lorry'],
            ['Wheel and Axle', 'Radius of Wheel (R) ÷ Radius of Axle (r)', 'Well windlass, steering wheel'],
            ['Screw Jack (pitch p, arm r)', '2πr ÷ p', 'Car scissor/screw jack'],
            ['Hydraulic Press (diameters D, d)', 'Area_Load ÷ Area_Effort = (R/r)² = (D/d)²', 'Car brake & garage lift'],
            ['Gears', 'Teeth on Driven wheel ÷ Teeth on Driver wheel', 'Bicycle / car gearbox'],
          ],
        },
      },
      {
        title: '3. Worked Screw Jack & Pulley Calculations',
        paragraphs: [
          'Follow these two classic worked solutions step-by-step:',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Pulley & Screw Jack Examples',
          body: '(a) A 4-pulley block & tackle lifts an 800 N load using an effort of 250 N. VR = 4; MA = 800/250 = 3.2; Efficiency η = (3.2 / 4) × 100% = 80%! (b) A screw jack of pitch 0.5 cm has handle radius 35 cm (π = 22/7). VR = 2 × (22/7) × 35 ÷ 0.5 = 220 ÷ 0.5 = 440!',
        },
      },
    ],
    examTraps: [
      '3rd-class levers (human forearm, sugar tongs, broom) ALWAYS have Effort between fulcrum and load, so Effort Arm < Load Arm → VR < 1 and MA < 1 (used for speed/range, not force!).',
      'Hydraulic press VR = (D/d)²—doubling piston diameter quadruples VR!',
      'Screw jack pitch p must match the SAME unit (cm or mm) as handle radius r before dividing 2πr / p.',
    ],
    recap: [
      'MA = Load / Effort; VR = Effort distance / Load distance; η = (MA / VR) × 100%.',
      'VR depends purely on machine geometry; MA and Efficiency are reduced below VR by friction.',
      'Pulley VR = number of supporting ropes; Incline VR = 1/sinθ; Screw VR = 2πr/p; Hydraulic VR = (D/d)².',
      'Lever classes (1-2-3): Fulcrum-in-middle (1st), Load-in-middle (2nd, always MA>1), Effort-in-middle (3rd, MA<1).',
    ],
    quiz: [
      {
        id: '2-1-14-q1',
        question: 'A machine with a Velocity Ratio of 5 lifts a 600 N load when an effort of 150 N is applied. What is its efficiency?',
        options: ['60%', '75%', '80%', '90%'],
        correctIndex: 2,
        explanation: 'MA = 600 / 150 = 4.0. Efficiency = (MA / VR) × 100% = (4 / 5) × 100% = 80%.',
      },
      {
        id: '2-1-14-q2',
        question: 'Which property of a pulley system does NOT depend on friction?',
        options: ['Mechanical advantage', 'Efficiency', 'Velocity ratio', 'Effort required'],
        correctIndex: 2,
        explanation: 'Velocity Ratio depends solely on the physical geometry (number of supporting rope segments), never on friction.',
      },
      {
        id: '2-1-14-q3',
        question: 'Which of the following is an example of a second-class lever (Load between Fulcrum and Effort)?',
        options: ['Pair of scissors', 'Human forearm', 'Wheelbarrow', 'Sugar tongs'],
        correctIndex: 2,
        explanation: 'In a wheelbarrow (and nutcracker/bottle opener), Load sits between the wheel fulcrum and Effort at the handles.',
      },
      {
        id: '2-1-14-q4',
        question: 'A 10 m long plank is propped against a 2.0 m high truck bed to form an inclined plane. What is its ideal Velocity Ratio?',
        options: ['0.2', '5.0', '8.0', '20.0'],
        correctIndex: 1,
        explanation: 'VR = Length / Height = 10 / 2.0 = 5.0.',
      },
      {
        id: '2-1-14-q5',
        question: 'A screw jack has a pitch of 0.4 cm and a tommy bar of length (radius) 28 cm. Taking π = 22/7, its Velocity Ratio is:',
        options: ['176', '220', '440', '880'],
        correctIndex: 2,
        explanation: 'VR = 2πr / p = 2 × (22/7) × 28 ÷ 0.4 = 176 ÷ 0.4 = 440.',
      },
      {
        id: '2-1-14-q6',
        question: 'Why is the efficiency of a real block-and-tackle pulley always less than 100%?',
        options: [
          'Gravity changes upward',
          'Energy is wasted overcoming pulley-axle friction and lifting the lower pulley block',
          'Load moves farther than Effort',
          'VR exceeds 100',
        ],
        correctIndex: 1,
        explanation: 'Extra effort goes into axle friction and lifting the moving lower pulley block itself.',
      },
      {
        id: '2-1-14-q7',
        question: 'In a hydraulic press, the large load piston has 4 times the diameter of the small effort piston. What is the Velocity Ratio?',
        options: ['4', '8', '16', '32'],
        correctIndex: 2,
        explanation: 'VR = Area ratio = (D / d)² = 4² = 16.',
      },
      {
        id: '2-1-14-q8',
        question: 'Why does a third-class lever (like fishing rods or tweezers) have Mechanical Advantage less than 1?',
        options: [
          'It has no fulcrum',
          'Effort arm is shorter than load arm, trading force for speed/reach',
          'It has infinite friction',
          'It always uses pulleys',
        ],
        correctIndex: 1,
        explanation: 'Because effort sits closer to the fulcrum than the load, MA < 1, but the tip moves farther and faster.',
      },
    ],
  },
  {
    topicId: '2-1-15',
    readMinutes: 9,
    definitions: [
      {
        term: 'Pressure (P)',
        definition:
          'The normal (perpendicular) force acting per unit surface area: P = F / A (scalar, SI unit Pascal Pa = 1 N m⁻²).',
      },
      {
        term: 'Hydrostatic Liquid Pressure',
        definition:
          'Pressure exerted by a liquid column at depth h below the free surface: P = hρg (plus atmospheric pressure P₀ if open to air).',
      },
      {
        term: 'Pascal’s Principle',
        definition:
          'Pressure applied to any point of an enclosed incompressible fluid is transmitted equally and undiminished in all directions throughout the fluid.',
      },
      {
        term: 'Atmospheric Pressure',
        definition:
          'Pressure exerted by the weight of Earth’s air blanket above us (≈ 1.01 × 10⁵ Pa = 760 mmHg = 1 atm at sea level).',
      },
    ],
    bigIdea:
      'Stiletto heels sink into mud while elephant feet don’t because cutting area concentrates force into huge pressure—and deep dams are built super thick at the bottom because liquid pressure rises linearly with depth (P = hρg)!',
    sections: [
      {
        title: '1. Solid Pressure & Why Area Matters',
        paragraphs: [
          'For solids, P = F / A. Keeping weight constant, shrinking contact area rockets pressure up (sharp knives, thumbtacks, nails); widening area drops pressure down (tractor caterpillar tracks, foundation concrete pads):',
        ],
        bullets: [
          {
            label: 'Maximum vs Minimum Pressure of a Rectangular Block',
            detail: 'A 24 N brick measures 4 m × 3 m × 2 m (or 0.4×0.3×0.2 m). Max pressure occurs on the SMALLEST face (0.3×0.2 = 0.06 m² → Pmax = 24/0.06 = 400 Pa); Min pressure occurs on the LARGEST face (0.4×0.3 = 0.12 m² → Pmin = 24/0.12 = 200 Pa).',
          },
        ],
      },
      {
        title: '2. Pressure in Liquids & Pascal’s Principle',
        paragraphs: [
          'Liquid pressure obeys four clean laws: (1) Acts equally in ALL directions at a given depth. (2) Independent of container shape or cross-sectional area (hydrostatic paradox!). (3) Increases directly with depth h and fluid density ρ:',
        ],
        equation: 'P_liquid = hρg   |   Hydraulic Press: F₁ / A₁ = F₂ / A₂',
        bullets: [
          {
            label: 'Worked Liquid Pressure Problem',
            detail: 'Find gauge water pressure at 15 m depth inside a dam (ρ = 1,000 kg/m³, g = 10 m/s²). P = hρg = 15 × 1,000 × 10 = 150,000 Pa (150 kPa). Notice why dam walls flare thicker at the base!',
          },
          {
            label: 'Hydraulic Brakes & Car Lifts (Pascal’s Principle)',
            detail: 'Applying 50 N on a narrow master piston (area 2 cm²) generates P = 25 N/cm² everywhere in the oil, pushing a wide 40 cm² slave piston upward with F₂ = 25 × 40 = 1,000 N!',
          },
        ],
      },
      {
        title: '3. Atmospheric Pressure, Barometers & Siphons',
        paragraphs: [
          'Torricelli’s Mercury Barometer supports a ~760 mm column of mercury (ρ = 13,600 kg/m³) because mercury is 13.6× denser than water—a water barometer would need a massive 10.3-metre tall tube! Aneroid barometers measure atmospheric pressure cleanly with zero liquid.',
          'U-tube Manometers compare gas pressure against atmospheric pressure: P_gas = P_atm + hρg (if open side mercury is higher by h) or P_atm − hρg (if lower).',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Units to Convert Immediately!',
          body: 'Never leave area in cm² when computing Pascals (N/m²)! Remember 1 m² = 10,000 cm² (10⁴ cm²), NOT 100 cm²! And 760 mmHg ≈ 1.01 × 10⁵ Pa.',
        },
      },
    ],
    examTraps: [
      '1 cm² = 10⁻⁴ m² (divide cm² by 10,000 to convert to m²!).',
      'Pressure at the bottom of a wide tank and a narrow tube filled to the EXACT SAME liquid depth h is IDENTICAL (P = hρg is independent of base area or shape!).',
      'A siphon stops working in a vacuum because atmospheric pressure pushes the liquid up the short arm.',
    ],
    recap: [
      'Pressure P = F/A (Pascal = N m⁻²); liquid gauge pressure P = hρg.',
      'Liquid pressure depends ONLY on depth, liquid density, and g—never container width or slant.',
      'Hydraulic brakes and presses apply Pascal’s Principle: F₁/A₁ = F₂/A₂.',
      'Standard atmospheric pressure = 760 mmHg ≈ 101 kPa ≈ 10.3 m of water.',
    ],
    quiz: [
      {
        id: '2-1-15-q1',
        question: 'A 600 N woman stands on one stiletto heel of area 1.0 cm² (10⁻⁴ m²). What pressure does the heel exert on the floor?',
        options: ['6.0 × 10² Pa', '6.0 × 10⁴ Pa', '6.0 × 10⁵ Pa', '6.0 × 10⁶ Pa'],
        correctIndex: 3,
        explanation: 'P = F / A = 600 / 10⁻⁴ = 6.0 × 10⁶ Pa.',
      },
      {
        id: '2-1-15-q2',
        question: 'Three vessels—a wide beaker, a narrow cylinder, and a tilted funnel—all contain pure water to a vertical depth of 0.50 m. Which base experiences the greatest water pressure?',
        options: [
          'The wide beaker',
          'The narrow cylinder',
          'The tilted funnel',
          'All three experience the exact same pressure',
        ],
        correctIndex: 3,
        explanation: 'Hydrostatic pressure P = hρg depends solely on depth h, density ρ, and g—independent of container shape or volume.',
      },
      {
        id: '2-1-15-q3',
        question: 'Calculate the water pressure at 20 m below the surface of a freshwater lake (ρ = 1,000 kg/m³, g = 10 m/s²).',
        options: ['2.0 × 10³ Pa', '2.0 × 10⁴ Pa', '2.0 × 10⁵ Pa', '2.0 × 10⁶ Pa'],
        correctIndex: 2,
        explanation: 'P = hρg = 20 × 1,000 × 10 = 200,000 Pa = 2.0 × 10⁵ Pa.',
      },
      {
        id: '2-1-15-q4',
        question: 'In a hydraulic car lift, an input force of 80 N acts on a 4 cm² piston. What force is lifted on an output piston of area 100 cm²?',
        options: ['200 N', '800 N', '2,000 N', '4,000 N'],
        correctIndex: 2,
        explanation: 'By Pascal’s principle: F₂ = F₁ × (A₂/A₁) = 80 × (100/4) = 2,000 N.',
      },
      {
        id: '2-1-15-q5',
        question: 'Why is mercury preferred over water in a standard Torricelli barometer?',
        options: [
          'Mercury has a very low density',
          'Mercury’s high density (13.6 g/cm³) keeps the column compact (~76 cm instead of ~10.3 m)',
          'Mercury evaporates faster than water',
          'Mercury boils at room temperature',
        ],
        correctIndex: 1,
        explanation: 'High density gives a manageable 760 mm column height instead of an impractical 10.3 m water column.',
      },
      {
        id: '2-1-15-q6',
        question: 'If a mountain climber carries a mercury barometer up a high peak, the mercury column height will:',
        options: [
          'Rise above 760 mm',
          'Fall below 760 mm as atmospheric pressure drops',
          'Stay fixed at 760 mm',
          'Turn into solid mercury',
        ],
        correctIndex: 1,
        explanation: 'Higher altitude means less air overhead, lowering atmospheric pressure and dropping the mercury column.',
      },
      {
        id: '2-1-15-q7',
        question: 'Which device applies Pascal’s principle to multiply human foot force across all four car wheels simultaneously?',
        options: ['Bourdon gauge', 'Aneroid barometer', 'Hydraulic braking system', 'Simple siphon'],
        correctIndex: 2,
        explanation: 'Hydraulic brake fluid transmits brake-pedal pressure equally to every wheel cylinder.',
      },
      {
        id: '2-1-15-q8',
        question: 'A rectangular metal block of weight 48 N measures 0.4 m × 0.3 m × 0.2 m. What is the MAXIMUM pressure it can exert on a table?',
        options: ['200 Pa', '400 Pa', '600 Pa', '800 Pa'],
        correctIndex: 3,
        explanation: 'Max pressure uses smallest face area = 0.3 × 0.2 = 0.06 m². Pmax = 48 / 0.06 = 800 Pa.',
      },
    ],
  },
  {
    topicId: '2-1-16',
    readMinutes: 7,
    definitions: [
      {
        term: 'Density (ρ)',
        definition:
          'Mass per unit volume of a substance: ρ = m / V (scalar, SI unit kg m⁻³, also commonly expressed in g cm⁻³).',
      },
      {
        term: 'Relative Density (RD / Specific Gravity)',
        definition:
          'The dimensionless ratio of the density of a substance to the density of pure water at 4°C: RD = ρ_sub / ρ_water = Mass of V cm³ substance / Mass of equal V cm³ water.',
      },
      {
        term: 'Hydrometer',
        definition:
          'A weighted floating glass instrument used to read the relative density of liquids directly (such as car battery acid or milk).',
      },
    ],
    bigIdea:
      'Ask friends "which is heavier: 1 kg of lead or 1 kg of feathers?"—both have the exact same mass (1 kg!), yet lead packs all that mass into a tiny thumb-sized cube because its DENSITY is gigantic!',
    sections: [
      {
        title: '1. Density Calculations & g/cm³ ↔ kg/m³ Conversion',
        paragraphs: [
          'This single conversion trick saves minutes in calculations—never convert grams and cubic centimetres separately if you know ×1000:',
        ],
        equation: 'ρ = m / V   |   1 g cm⁻³ = 1,000 kg m⁻³   |   Water density = 1.0 g/cm³ = 1,000 kg/m³',
        bullets: [
          {
            label: 'Instant Conversion Examples',
            detail: 'Aluminium = 2.7 g/cm³ = 2,700 kg/m³; Mercury = 13.6 g/cm³ = 13,600 kg/m³; Petrol = 800 kg/m³ = 0.8 g/cm³.',
          },
          {
            label: 'Density of Mixtures (Alloy or Liquid Blend)',
            detail: 'Mix mass m₁ (vol V₁) + mass m₂ (vol V₂): Always compute ρ_mix = (Total Mass m₁ + m₂) ÷ (Total Volume V₁ + V₂)—NEVER average the two densities unless equal volumes were mixed!',
          },
        ],
      },
      {
        title: '2. Measuring Relative Density with a Density Bottle',
        paragraphs: [
          'For an irregular solid (small metal pellets or sand) or a liquid like kerosene, a small glass Density Bottle (same fixed internal volume!) gives accurate Relative Density without measuring volume directly:',
        ],
        equation: 'RD of Liquid = (m₃ − m₁) / (m₂ − m₁)   |   RD of Solid = Weight in air / Loss of weight in water',
        bullets: [
          {
            label: 'Worked Density Bottle Calculation',
            detail: 'Empty bottle m₁ = 20 g; bottle filled with water m₂ = 70 g (mass of water = 50 g → volume = 50 cm³); bottle filled with palm oil m₃ = 66 g (mass of oil = 46 g). RD of palm oil = 46 / 50 = 0.92 (density = 920 kg/m³)!',
          },
          {
            label: 'Worked Density of an Irregular Stone',
            detail: 'Stone mass = 54 g. Placed in measuring cylinder holding 30 cm³ water, level rises to 50 cm³. Stone volume = 50 − 30 = 20 cm³ → Density = 54 / 20 = 2.7 g/cm³ (2,700 kg/m³).',
          },
        ],
      },
      {
        title: '3. Hydrometer Design & Reading',
        paragraphs: [
          'A hydrometer has (1) lead shot at the bottom bulb so it floats upright, (2) a wide bulb to displace enough liquid for buoyancy, and (3) a narrow graduated stem so tiny density differences cause big readable height shifts. Notice: denser liquids make it float HIGHER, so larger RD numbers sit at the BOTTOM of the scale!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Alloy Density Trap: Mass + Mass Over Volume + Volume!',
          body: 'Mixing 100 g of copper (ρ = 9 g/cm³) and 100 g of zinc (ρ = 7 g/cm³) does NOT give 8 g/cm³! V₁ = 100/9 = 11.1 cm³, V₂ = 100/7 = 14.3 cm³; ρ_alloy = 200 / (11.1 + 14.3) = 7.87 g/cm³!',
        },
      },
    ],
    examTraps: [
      'Multiply g/cm³ by 1,000 (NOT 100!) to get kg/m³.',
      'Relative Density has NO UNIT because it is a ratio of two identical units.',
      'On a hydrometer stem, HIGHER density numbers are near the BOTTOM (because dense liquid pushes the stem further up!).',
    ],
    recap: [
      'Density ρ = m / V; 1 g/cm³ = 1,000 kg/m³; Water = 1,000 kg/m³.',
      'Relative Density is dimensionless: RD = ρ_sub / ρ_water.',
      'Density bottle compares masses of equal volumes of liquid and water.',
      'A hydrometer floats deeper in less dense liquids and higher in denser liquids.',
    ],
    quiz: [
      {
        id: '2-1-16-q1',
        question: 'A metal block of volume 40 cm³ has a mass of 320 g. What is its density in SI units (kg/m³)?',
        options: ['8.0 kg/m³', '800 kg/m³', '8,000 kg/m³', '12,800 kg/m³'],
        correctIndex: 2,
        explanation: 'ρ = 320 g / 40 cm³ = 8.0 g/cm³ = 8.0 × 1,000 = 8,000 kg/m³.',
      },
      {
        id: '2-1-16-q2',
        question: 'An empty density bottle weighs 25 g. Filled with water it weighs 75 g, and filled with turpentine it weighs 68 g. What is the relative density of turpentine?',
        options: ['0.86', '0.91', '1.16', '1.36'],
        correctIndex: 0,
        explanation: 'Water mass = 75 − 25 = 50 g; turpentine mass = 68 − 25 = 43 g. RD = 43 / 50 = 0.86.',
      },
      {
        id: '2-1-16-q3',
        question: 'Why does Relative Density have no unit?',
        options: [
          'It is too small to measure',
          'It is the ratio of two identical physical quantities (density to water density)',
          'Water has zero mass',
          'Hydrometers remove gravity',
        ],
        correctIndex: 1,
        explanation: 'Dividing two densities in the same unit cancels units completely.',
      },
      {
        id: '2-1-16-q4',
        question: 'When 50 cm³ of water (ρ = 1.0 g/cm³) is mixed with 50 cm³ of alcohol (ρ = 0.8 g/cm³) without volume shrinkage, the mixture density is:',
        options: ['0.85 g/cm³', '0.90 g/cm³', '0.95 g/cm³', '1.80 g/cm³'],
        correctIndex: 1,
        explanation: 'Total mass = 50(1.0) + 50(0.8) = 90 g; Total volume = 100 cm³ → ρ = 90 / 100 = 0.90 g/cm³.',
      },
      {
        id: '2-1-16-q5',
        question: 'What is the role of the lead shots sealed inside the bottom bulb of a hydrometer?',
        options: [
          'To measure liquid temperature',
          'To make the hydrometer float vertically upright',
          'To dissolve acid impurities',
          'To colour the fluid',
        ],
        correctIndex: 1,
        explanation: 'Heavy lead shots keep the centre of gravity very low so the hydrometer stands upright.',
      },
      {
        id: '2-1-16-q6',
        question: 'A stone of mass 90 g lowers into a cylinder containing 25 cm³ of water, raising the reading to 55 cm³. What is the stone’s density?',
        options: ['1.6 g/cm³', '3.0 g/cm³', '3.6 g/cm³', '2.7 g/cm³'],
        correctIndex: 1,
        explanation: 'Volume = 55 − 25 = 30 cm³; ρ = 90 / 30 = 3.0 g/cm³.',
      },
      {
        id: '2-1-16-q7',
        question: 'Compared to fresh water, a hydrometer placed into denser brine (salt water) will:',
        options: [
          'Sink completely to the bottom',
          'Sink deeper than in fresh water',
          'Float higher (less submerged stem) than in fresh water',
          'Turn upside down',
        ],
        correctIndex: 2,
        explanation: 'Higher fluid density needs smaller displaced volume to equal hydrometer weight, so it rides higher.',
      },
      {
        id: '2-1-16-q8',
        question: 'Which statement about mass and density is correct?',
        options: [
          'Cutting a gold bar in half halves its density',
          'Density is a vector quantity',
          'Cutting a pure gold bar in half leaves its density unchanged',
          'Oil floats on water because oil is denser than water',
        ],
        correctIndex: 2,
        explanation: 'Density is an intensive property of a pure material—mass and volume halve together, keeping ratio ρ constant.',
      },
    ],
  },
  {
    topicId: '2-1-17',
    readMinutes: 9,
    definitions: [
      {
        term: 'Upthrust (Buoyant Force)',
        definition:
          'The upward force exerted by a fluid (liquid or gas) on any body wholly or partially immersed in it, caused by greater fluid pressure beneath the object than on top.',
      },
      {
        term: 'Archimedes’ Principle',
        definition:
          'When a body is wholly or partially immersed in a fluid, it experiences an upthrust equal to the weight of the fluid it displaces: Upthrust U = V_submerged · ρ_fluid · g.',
      },
      {
        term: 'Law of Flotation',
        definition:
          'A floating body displaces its OWN WEIGHT of the fluid in which it floats: Weight of floating body = Weight of fluid displaced.',
      },
    ],
    bigIdea:
      'A solid lump of steel sinks like a stone because steel is 7.8× denser than water—yet a huge steel ship floats easily because its hollow shape traps air so the AVERAGE density of the whole ship is far less than water!',
    sections: [
      {
        title: '1. Archimedes’ Principle & Apparent Weight Loss',
        paragraphs: [
          'Hang a rock on a spring balance in air, then dip it cleanly into water: the spring reading drops because Upthrust helps hold it up:',
        ],
        equation: 'Upthrust U = Weight in air − Apparent weight in fluid = V · ρ_fluid · g',
        bullets: [
          {
            label: 'Finding Relative Density Using Upthrust',
            detail: 'RD = Weight in air ÷ Upthrust in water = Wa / (Wa − Ww). And for a second liquid: RD_liquid = Upthrust in liquid ÷ Upthrust in water = (Wa − W_liq) / (Wa − Ww)!',
          },
          {
            label: 'Worked Archimedes Spring Balance Problem',
            detail: 'A metal block weighs 12.0 N in air, 9.0 N in water, and 9.6 N in oil. Upthrust in water = 12 − 9 = 3.0 N → RD of metal = 12 / 3.0 = 4.0 (4,000 kg/m³)! Upthrust in oil = 12 − 9.6 = 2.4 N → RD of oil = 2.4 / 3.0 = 0.80!',
          },
        ],
      },
      {
        title: '2. Law of Flotation & Submerged Fraction',
        paragraphs: [
          'An object SINKS if its average density > fluid density (Weight > maximum Upthrust), and FLOATS if its average density ≤ fluid density:',
        ],
        equation: 'Floating balance: ρ_object · V_total · g = ρ_fluid · V_submerged · g  ⇒  Fraction Submerged = ρ_object / ρ_fluid',
        bullets: [
          {
            label: 'Classic Iceberg Question',
            detail: 'Ice has density 0.92 g/cm³ floating in seawater of density 1.03 g/cm³ (or ~900 vs 1,000). Fraction submerged = 0.9 / 1.0 = 90% under water, leaving ONLY 10% visible above the waves!',
          },
          {
            label: 'Ships, Submarines & Plimsoll Lines',
            detail: 'Sailing from cold salty ocean (high density) into warm freshwater river (lower density) makes a ship sink slightly deeper to displace more water volume! Plimsoll lines painted on hulls mark safe maximum loading depths in different waters.',
          },
        ],
      },
      {
        title: '3. Submarines & Hot-Air / Helium Balloons',
        paragraphs: [
          'Submarines control buoyancy by pumping water INTO ballast tanks (weight > upthrust → dives) or blowing compressed air IN to push water OUT (weight < upthrust → surfaces).',
          'A helium balloon rises in air when the upthrust of heavy surrounding air exceeds the combined weight of balloon rubber + payload + light helium gas!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Does Upthrust Change with Deeper Submersion?',
          body: 'Once an incompressible block is COMPLETELY underwater, lowering it from 2 m deep to 10 m deep does NOT change Upthrust! Volume displaced stays identical, so U = Vρg stays constant (it is bottom−top pressure difference, which remains equal!).',
        },
      },
    ],
    examTraps: [
      'A floating log of weight 500 N experiences an upthrust of EXACTLY 500 N (NOT less, NOT more!).',
      'Ships float lower in warm fresh river water than in cold dense salty seawater.',
      'Once fully submerged, sinking deeper does NOT increase Upthrust on an incompressible solid.',
    ],
    recap: [
      'Upthrust = Weight in air − Apparent weight in fluid = Weight of displaced fluid.',
      'RD of solid = Wa / (Wa − Ww); RD of liquid = (Wa − W_liq) / (Wa − Ww).',
      'Law of Flotation: A floating object displaces its own total weight of fluid.',
      'Fraction submerged of a floating block = ρ_body / ρ_liquid.',
    ],
    quiz: [
      {
        id: '2-1-17-q1',
        question: 'A metal piece weighs 20 N in air and 15 N when completely immersed in water. What is its relative density?',
        options: ['0.75', '1.33', '3.0', '4.0'],
        correctIndex: 3,
        explanation: 'Upthrust = 20 − 15 = 5 N. RD = Weight in air / Upthrust in water = 20 / 5 = 4.0.',
      },
      {
        id: '2-1-17-q2',
        question: 'A wooden raft weighing 2,400 N floats peacefully on a river. What weight of river water does it displace?',
        options: ['Less than 2,400 N', 'Exactly 2,400 N', '4,800 N', 'Zero'],
        correctIndex: 1,
        explanation: 'By the Law of Flotation, any floating object displaces a weight of fluid equal to its own weight (2,400 N).',
      },
      {
        id: '2-1-17-q3',
        question: 'A block of wood of density 0.75 g/cm³ floats in water (density 1.0 g/cm³). What fraction of the block’s volume remains submerged?',
        options: ['25%', '50%', '75%', '100%'],
        correctIndex: 2,
        explanation: 'Fraction submerged = ρ_wood / ρ_water = 0.75 / 1.0 = 75%.',
      },
      {
        id: '2-1-17-q4',
        question: 'An object weighs 10 N in air, 6 N in water, and 7 N in oil. Calculate the relative density of the oil.',
        options: ['0.60', '0.70', '0.75', '1.33'],
        correctIndex: 2,
        explanation: 'Upthrust in oil = 10 − 7 = 3 N; Upthrust in water = 10 − 6 = 4 N. RD_oil = 3 / 4 = 0.75.',
      },
      {
        id: '2-1-17-q5',
        question: 'When a loaded cargo ship sails from salty ocean water into a freshwater estuary, the ship:',
        options: [
          'Rises higher out of the water',
          'Sinks slightly deeper because freshwater is less dense',
          'Maintains the exact same waterline',
          'Loses all upthrust',
        ],
        correctIndex: 1,
        explanation: 'Less dense freshwater requires a larger submerged volume to displace the same weight of water equal to the ship’s weight.',
      },
      {
        id: '2-1-17-q6',
        question: 'A solid brass cube of volume 200 cm³ (2 × 10⁻⁴ m³) is fully submerged in water (ρ = 1,000 kg/m³, g = 10 m/s²). Calculate the upthrust acting on it.',
        options: ['0.2 N', '2.0 N', '20 N', '200 N'],
        correctIndex: 1,
        explanation: 'U = Vρg = (2 × 10⁻⁴) × 1,000 × 10 = 2.0 N.',
      },
      {
        id: '2-1-17-q7',
        question: 'How does a submarine dive beneath the ocean surface?',
        options: [
          'By spinning its propellers vertically',
          'By flooding ballast tanks with seawater to increase total weight above upthrust',
          'By heating its hull',
          'By releasing lead shots',
        ],
        correctIndex: 1,
        explanation: 'Admitting seawater into ballast tanks increases weight so weight > maximum upthrust.',
      },
      {
        id: '2-1-17-q8',
        question: 'If an incompressible iron block is already completely underwater at 1 m depth and is lowered to 5 m depth, the upthrust on it:',
        options: ['Increases 5 times', 'Decreases 5 times', 'Remains constant', 'Drops to zero'],
        correctIndex: 2,
        explanation: 'Upthrust = V_displaced × ρ × g stays unchanged once the full volume V is immersed.',
      },
    ],
  },
];
