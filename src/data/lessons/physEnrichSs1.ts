import { LessonEnrichment } from './chemEnrichSs1';

export const PHYS_ENRICH_SS1: Record<string, LessonEnrichment> = {
  '2-1-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Vernier Caliper, Micrometer & Dimensional Analysis',
        paragraphs: [
          'Reading a Vernier caliper (precision 0.01 cm) and micrometer screw gauge (precision 0.01 mm) is guaranteed in WAEC Physics Paper 3 and Objective exams. Always check for zero error first: Corrected Reading = Observed Reading − Zero Error.',
        ],
        equation: 'Reading = Main Scale + (Coinciding Vernier/Thimble Div × Least Count)   |   % Error = (Δx / x) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked Vernier & Dimensional Analysis Problems',
          body: 'Vernier Reading: Main scale just before 0 mark = 2.4 cm; 6th vernier line aligns exactly.\nReading = 2.4 + (6 × 0.01) = 2.46 cm! (If zero error = +0.02 cm, true length = 2.44 cm.)\nMicrometer Reading: Sleeve shows 5.5 mm; thimble line 28 aligns.\nReading = 5.5 + (28 × 0.01) = 5.78 mm!\nDimensions of Power (W/t = F·s/t): [M L T⁻²][L]/[T] = [M L² T⁻³]!',
        },
      },
    ],
  },
  '2-1-1': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Scalar Algebra & Real-World WAEC Distinctions',
        paragraphs: [
          'Scalars obey ordinary arithmetic addition (4 kg + 3 kg = 7 kg ALWAYS), independent of direction. Whenever an exam question asks "which pair contains ONLY scalar quantities?", immediately hunt for disguised vectors like Weight, Displacement, Velocity, Momentum, Impulse, or Magnetic Field and eliminate them!',
        ],
        table: {
          headers: ['Look-Alike Scalar', 'Paired Vector Twin', 'Quick Exam Check'],
          rows: [
            ['Mass (kg)', 'Weight (N = mg)', 'Weight points toward Earth’s centre!'],
            ['Distance (m)', 'Displacement (m)', 'Displacement = straight line start → finish'],
            ['Speed (m/s)', 'Velocity (m/s)', 'Velocity includes compass bearing/sign'],
            ['Work / Energy (J)', 'Momentum / Impulse (N·s)', 'Power & Energy are ALWAYS scalar!'],
          ],
        },
      },
    ],
  },
  '2-1-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Vector Resolution, Resultant & Equilibrant Problems',
        paragraphs: [
          'For ANY angled vector F making angle θ with the horizontal, split into perpendicular components: Fₓ = F cos θ (adjacent side) and Fᵧ = F sin θ (opposite side). For two vectors A and B at angle θ, use the Cosine Law R² = A² + B² + 2AB cos θ!',
        ],
        equation: 'R = √(A² + B² + 2AB cos θ)   |   tan α = (ΣFᵧ) / (ΣFₓ)   |   Equilibrant = −Resultant',
        callout: {
          kind: 'example',
          title: 'Worked Multi-Vector Addition Problem',
          body: 'Problem: A force of 10 N pulls East (0°), and a force of 10 N pulls at 60° North of East. Find the magnitude of their resultant.\nStep 1 (Components): Fₓ = 10 + 10 cos 60° = 10 + 5 = 15 N; Fᵧ = 0 + 10 sin 60° = 8.66 N.\nStep 2 (Pythagoras): R = √(15² + 8.66²) = √(225 + 75) = √300 = 17.32 N!\nDirection: tan α = 8.66 ÷ 15 = 0.577 → α = 30° North of East.',
        },
      },
    ],
  },
  '2-1-3': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Ticker-Tape Motion Analysis & Circular Motion Basics',
        paragraphs: [
          'A ticker-timer usually makes 50 dots per second (so interval between consecutive dots = 0.02 s). Equally spaced dots mean constant velocity; spacing getting wider means acceleration; spacing getting narrower means deceleration!',
        ],
        equation: 'Centripetal Force Fc = mv² / r = mω²r   |   v = ωr   |   ω = 2πf',
        callout: {
          kind: 'example',
          title: 'Worked Centripetal Force Problem',
          body: 'Problem: A 0.5 kg stone spins in a horizontal circle of radius 2.0 m at 4.0 m/s. Find the tension providing centripetal force.\nFormula: Fc = mv² ÷ r = (0.5 × 4.0²) ÷ 2.0 = (0.5 × 16) ÷ 2.0 = 4.0 N!',
        },
      },
    ],
  },
  '2-1-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Average Speed Trap (Equal Distances vs. Equal Times)',
        paragraphs: [
          'NEVER average two speeds by adding and dividing by 2 when the distances are equal—always use Total Distance ÷ Total Time!',
        ],
        equation: 'Average Speed = Total Distance ÷ Total Time   |   1 m/s = 3.6 km/h',
        callout: {
          kind: 'example',
          title: 'Classic JAMB Round-Trip Average Speed Problem',
          body: 'Problem: A car drives 60 km to town at 30 km/h and returns the same 60 km at 60 km/h. Find the average speed for the entire trip.\nStep 1 (Times): t₁ = 60 ÷ 30 = 2 h; t₂ = 60 ÷ 60 = 1 h → Total time = 3 h.\nStep 2 (Total distance): 60 + 60 = 120 km.\nStep 3 (Avg speed): 120 ÷ 3 = 40 km/h (NOT 45 km/h!).',
        },
      },
    ],
  },
  '2-1-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Relative Velocity & River-Crossing Calculations',
        paragraphs: [
          'When two cars approach each other head-on, their relative speed is the SUM (v₁ + v₂). When moving in the SAME direction, subtract (v₁ − v₂). Across a flowing river, the perpendicular speeds combine by Pythagoras!',
        ],
        equation: 'Head-on: v_rel = v₁ + v₂   |   Same direction: v_rel = |v₁ − v₂|   |   Crossing time t = river width ÷ v_boat',
        callout: {
          kind: 'example',
          title: 'Worked Boat-Across-River Problem',
          body: 'Problem: A boat heads straight North across a 120 m wide river at 4 m/s while the river flows East at 3 m/s. Find (a) crossing time, (b) resultant speed, (c) downstream drift.\n(a) Time t = width ÷ boat speed = 120 ÷ 4 = 30 s.\n(b) Resultant speed = √(4² + 3²) = 5 m/s.\n(c) Drift = current speed × time = 3 × 30 = 90 m East!',
        },
      },
    ],
  },
  '2-1-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Velocity–Time Graph Slope & Area Problem',
        paragraphs: [
          'On EVERY Velocity–Time (v–t) graph: Slope (gradient) = Acceleration (a = Δv/Δt), and Total Area under the curve = Total Displacement/Distance! Break shapes into clean triangles (½bh) and rectangles (bh).',
        ],
        equation: 'Slope of v–t = a = (v − u) / t   |   Distance = Area under v–t graph (Trapezium = ½(a+b)h)',
        callout: {
          kind: 'example',
          title: 'Worked v–t Graph Trapezium Problem',
          body: 'Problem: A bus accelerates from rest to 20 m/s in 10 s, cruises steadily for 30 s, then brakes uniformly to stop in 10 s. Find total distance.\nStep 1 (Triangle 1): ½ × 10 × 20 = 100 m.\nStep 2 (Rectangle): 30 × 20 = 600 m.\nStep 3 (Triangle 2): ½ × 10 × 20 = 100 m.\nTotal Distance = 100 + 600 + 100 = 800 m! (Check via trapezium: ½ × (50 + 30) × 20 = 800 m!)',
        },
      },
    ],
  },
  '2-1-7': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Projectile Motion & Vertical Free-Fall Problems',
        paragraphs: [
          'For angled projectiles (ignoring air resistance), split initial velocity u into horizontal uₓ = u cos θ (constant!) and vertical uᵧ = u sin θ (slowed by g = 10 m/s²). Maximum range always occurs at launch angle θ = 45°!',
        ],
        equation: 'T = (2u sin θ)/g   |   H_max = (u² sin² θ)/(2g)   |   R = (u² sin 2θ)/g',
        callout: {
          kind: 'example',
          title: 'Worked Projectile Launch Calculation (g = 10 m/s²)',
          body: 'Problem: A ball is kicked at u = 40 m/s at θ = 30° to the horizontal. Find T, H_max, and Range R (sin 30° = 0.5, sin 60° = 0.866).\n• Time of flight T = (2 × 40 × 0.5) ÷ 10 = 4.0 s.\n• Max height H = (40² × 0.5²) ÷ (2 × 10) = (1600 × 0.25) ÷ 20 = 20 m.\n• Range R = (40² × sin 60°) ÷ 10 = (1600 × 0.866) ÷ 10 = 138.6 m!',
        },
      },
    ],
  },
  '2-1-8': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Principle of Moments, Equilibrium & Centre of Gravity Worked Problem',
        paragraphs: [
          'A rigid beam stays balanced in rotational equilibrium when Sum of Clockwise Moments = Sum of Anticlockwise Moments about ANY pivot, AND Upward Forces = Downward Forces!',
        ],
        equation: 'Moment = F × d⊥ (N·m)   |   Σ Clockwise Moments = Σ Anticlockwise Moments',
        callout: {
          kind: 'example',
          title: 'Worked Uniform Metre-Rule Balance Problem',
          body: 'Problem: A uniform metre rule (weight W at 50 cm mark) balances horizontally on a knife-edge at the 40 cm mark when a 2.0 N load hangs at the 10 cm mark. Find W.\nStep 1 (Distances from pivot at 40 cm): Load d₁ = 40 − 10 = 30 cm; Rule W d₂ = 50 − 40 = 10 cm.\nStep 2 (Moments): 2.0 × 30 = W × 10  →  60 = 10W  →  W = 6.0 N (mass = 0.6 kg)!',
        },
      },
    ],
  },
  '2-1-9': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Momentum, Impulse, Recoil & Apparent Weight in Lift',
        paragraphs: [
          'By Newton’s 2nd & 3rd Laws, total linear momentum is conserved in every collision or explosion with no external force. In elevators/lifts, apparent weight changes whenever the lift accelerates!',
        ],
        equation: 'm₁u₁ + m₂u₂ = (m₁ + m₂)v   |   Impulse Ft = Δ(mv)   |   Lift: R = m(g ± a)',
        callout: {
          kind: 'example',
          title: 'Worked Recoil & Accelerating Lift Problems',
          body: 'Recoil: A 4 kg rifle fires a 0.02 kg bullet at 400 m/s. Find recoil speed V.\n0 = (4 × V) + (0.02 × 400) → 4V = −8 → V = −2.0 m/s (opposite direction!).\nLift: A 60 kg student stands on a scale while a lift accelerates UP at 2 m/s² (g = 10).\nR = m(g + a) = 60(10 + 2) = 720 N! (Feels heavier going UP; lighter going DOWN: m(g−a) = 480 N!)',
        },
      },
    ],
  },
  '2-1-10': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Inclined Plane Friction Problem',
        paragraphs: [
          'On a rough slope inclined at angle θ, normal reaction N = mg cos θ and the component pulling the block down the slope is mg sin θ. At the point of just sliding, μ = tan θ!',
        ],
        equation: 'F_friction = μN   |   On slope: N = mg cos θ, F_down = mg sin θ   |   Sliding point: μ = tan θ',
        callout: {
          kind: 'example',
          title: 'Worked Block on Rough Horizontal Floor',
          body: 'Problem: A 10 kg box (g = 10 m/s²) has μ = 0.30. A horizontal push of 50 N moves it. Find its acceleration.\nStep 1 (Friction): f = μmg = 0.30 × 10 × 10 = 30 N.\nStep 2 (Net Force): F_net = 50 − 30 = 20 N → a = F_net ÷ m = 20 ÷ 10 = 2.0 m/s²!',
        },
      },
    ],
  },
  '2-1-11': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Angled Pull & Spring Extension (Elastic Work) Problem',
        paragraphs: [
          'When a force pulls at an angle θ to horizontal motion, ONLY the horizontal component (F cos θ) does mechanical work! Pulling at 90° (carrying a bucket horizontally) does ZERO work against gravity.',
        ],
        equation: 'W = F·s·cos θ   |   Elastic Work / Energy in Spring: W = ½Fe = ½ke²',
        callout: {
          kind: 'example',
          title: 'Worked Spring Energy & Angled Force Problems',
          body: 'Angled Pull: A boy drags a sled 12 m along level ground with 50 N at 60° (cos 60° = 0.5). W = 50 × 12 × 0.5 = 300 J!\nSpring (Hooke’s Law): A 20 N load stretches a spring by 0.04 m. Elastic energy stored = ½Fe = ½ × 20 × 0.04 = 0.40 J!',
        },
      },
    ],
  },
  '2-1-12': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Conservation of Mechanical Energy Worked Roller-Coaster Problem',
        paragraphs: [
          'Ignoring friction and air drag, loss in Gravitational Potential Energy equals gain in Kinetic Energy (mgh = ½mv²)—notice mass m cancels out, meaning a heavy rock and a light coin drop at identical speed v = √(2gh)!',
        ],
        equation: 'mgh = ½mv²  ⇒  v = √(2gh)   |   Efficiency = (Useful Output Energy ÷ Input Energy) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked Free-Fall Impact Speed Problem',
          body: 'Problem: A 2 kg mango falls freely from a branch 5 m high (g = 10 m/s²). Find its KE and speed just before hitting the ground.\nStep 1 (PE top = KE bottom): KE = mgh = 2 × 10 × 5 = 100 J.\nStep 2 (Speed): v = √(2 × 10 × 5) = √100 = 10 m/s!',
        },
      },
    ],
  },
  '2-1-13': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Motor Power, Water Pump & Horsepower Conversions',
        paragraphs: [
          'Always watch unit conversions in WAEC: 1 kW = 1,000 W, 1 hp ≈ 746 W, and 1 kWh (unit of electricity) = 3,600,000 J (3.6 MJ)!',
        ],
        equation: 'P = W / t = mgh / t = F × v   |   1 hp = 746 W   |   1 kWh = 3.6 × 10⁶ J',
        callout: {
          kind: 'example',
          title: 'Worked Water-Pump Power Problem',
          body: 'Problem: An electric pump lifts 300 kg of water up a 10 m tank in 20 seconds (g = 10 m/s²). If pump efficiency is 75%, find electrical power input.\nStep 1 (Useful Power): P_out = mgh ÷ t = (300 × 10 × 10) ÷ 20 = 1,500 W (1.5 kW).\nStep 2 (Input Power): P_in = P_out ÷ 0.75 = 2,000 W (2.0 kW)!',
        },
      },
    ],
  },
  '2-1-14': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Inclined Plane, Screw Jack & Hydraulic Press MA/VR/η',
        paragraphs: [
          'Always memorize Velocity Ratio (VR) for every machine—unlike Mechanical Advantage (MA), VR depends ONLY on geometry, never friction!',
        ],
        equation: 'VR_incline = 1 / sin θ = L / h   |   VR_screw = 2πr / pitch   |   Efficiency η = (MA / VR) × 100%',
        callout: {
          kind: 'example',
          title: 'Worked Pulley System Efficiency Problem',
          body: 'Problem: A block-and-tackle system has 4 pulleys (VR = 4). An effort of 150 N lifts a load of 480 N. Find MA and Efficiency.\nStep 1: MA = Load ÷ Effort = 480 ÷ 150 = 3.2.\nStep 2: η = (MA ÷ VR) × 100% = (3.2 ÷ 4) × 100% = 80%!',
        },
      },
    ],
  },
  '2-1-15': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Hydraulic Press & Liquid Column Pressure (ρgh) Problems',
        paragraphs: [
          'Liquid pressure increases strictly with depth h and liquid density ρ (P = ρgh)—never with container shape or width! Pascal’s principle turns a small force on a narrow piston into a huge force on a wide piston.',
        ],
        equation: 'P_total = P_atm + ρgh   |   Hydraulic Press: F₁ / A₁ = F₂ / A₂  (VR = A₂ / A₁ = R² / r²)',
        callout: {
          kind: 'example',
          title: 'Worked Hydraulic Lift & Submarine Depth Problems',
          body: 'Hydraulic Lift: Pistons have radii r = 2 cm and R = 10 cm. Pushing F₁ = 40 N gives F₂ = F₁ × (R² ÷ r²) = 40 × (100 ÷ 4) = 1,000 N!\nLiquid Depth: Gauge pressure 5 m below fresh water (ρ = 1,000 kg/m³, g = 10) = ρgh = 1000 × 10 × 5 = 50,000 Pa (50 kPa)!',
        },
      },
    ],
  },
  '2-1-16': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Mixture Density & Relative Density Calculations',
        paragraphs: [
          'For mixtures of two liquids (no volume change), NEVER average densities blindly unless volumes are equal! Always compute Total Mass ÷ Total Volume.',
        ],
        equation: 'ρ_mix = (m₁ + m₂) ÷ (V₁ + V₂)   |   R.D. = ρ_sub / ρ_water = (W_air) / (W_air − W_water)',
        callout: {
          kind: 'example',
          title: 'Worked Density of Alloy / Liquid Mixture',
          body: 'Problem: 200 cm³ of water (ρ = 1.0 g/cm³) mixes with 300 cm³ of ethanol (ρ = 0.8 g/cm³). Find mixture density.\nStep 1 (Masses): m₁ = 200 × 1.0 = 200 g; m₂ = 300 × 0.8 = 240 g → Total mass = 440 g.\nStep 2 (Density): ρ_mix = 440 ÷ (200 + 300) = 440 ÷ 500 = 0.88 g/cm³!',
        },
      },
    ],
  },
  '2-1-17': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Archimedes’ Upthrust & Law of Flotation Problems',
        paragraphs: [
          'When ANY object floats freely in equilibrium, Upthrust = Full Weight of the Object, and the fraction of volume submerged equals (ρ_object ÷ ρ_liquid)!',
        ],
        equation: 'U = W_air − W_liquid = ρ_liq · V_sub · g   |   Floating: V_sub / V_total = ρ_body / ρ_liq',
        callout: {
          kind: 'example',
          title: 'Worked Iceberg & Spring-Balance Upthrust Problems',
          body: 'Iceberg Fraction: Ice density = 920 kg/m³, seawater = 1,025 kg/m³. Fraction submerged = 920 ÷ 1,025 ≈ 0.898 (89.8% underwater—only ~10% visible!).\nSpring Balance: A rock weighs 50 N in air, 30 N in water, and 34 N in oil. Upthrust in water = 20 N; in oil = 16 N → R.D. of oil = 16 ÷ 20 = 0.80!',
        },
      },
    ],
  },
};
