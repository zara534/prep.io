import { TopicLesson } from './types';

export const PHYS_SS2_PART_1: TopicLesson[] = [
  {
    topicId: '2-2-0',
    readMinutes: 10,
    definitions: [
      {
        term: 'Heat Energy (Q)',
        definition:
          'A form of internal thermal energy transferred from a hotter body to a colder body strictly due to a temperature difference (scalar, SI unit Joule J).',
      },
      {
        term: 'Specific Heat Capacity (c)',
        definition:
          'The quantity of heat required to raise the temperature of 1 kg of a substance by 1 K (or 1°C): c = Q / (mΔθ), SI unit J kg⁻¹ K⁻¹.',
      },
      {
        term: 'Thermal (Heat) Capacity (C)',
        definition:
          'The heat required to raise the temperature of an ENTIRE body (mass m) by 1 K: C = mc = Q / Δθ (unit J K⁻¹).',
      },
      {
        term: 'Specific Latent Heat (L)',
        definition:
          'Heat absorbed or released by 1 kg of a substance during a change of physical state (melting/fusion Lf or boiling/vaporisation Lv) at CONSTANT temperature: Q = mL.',
      },
    ],
    bigIdea:
      'Water takes WAY more heat to warm up than iron (c_water = 4,200 J/kg·K vs iron 460)—that is why water cools hot car radiators effectively and keeps coastal towns milder than inland deserts!',
    sections: [
      {
        title: '1. Sensible Heat (Q = mcΔθ), Mixtures & Electrical Calorimetry',
        paragraphs: [
          'Whenever temperature rises or drops WITHOUT a phase change, apply Q = mcΔθ. Note that Δθ in °C equals ΔT in Kelvin because 1 Celsius degree step = 1 Kelvin step:',
        ],
        equation: 'Q = mcΔθ   |   Method of Mixtures: Heat Lost by Hot = Heat Gained by Cold',
        bullets: [
          {
            label: 'Worked Method of Mixtures Problem',
            detail: '0.20 kg of copper at 100°C is dropped into 0.50 kg of water at 20°C (c_w = 4,200 J/kg·K, final T = 23°C). Heat gained by water = 0.50 × 4,200 × (23 − 20) = 6,300 J. Equating to copper loss: 0.20 × c_Cu × (100 − 23) = 6,300 → c_Cu = 6,300 / 15.4 ≈ 409 J/kg·K!',
          },
          {
            label: 'Worked Electrical Heater Problem (IVt = mcΔθ)',
            detail: 'A 1,000 W kettle heats 2.0 kg of water from 25°C to 100°C (c = 4,200). Heat needed = 2.0 × 4,200 × 75 = 630,000 J. Minimum time t = Q / P = 630,000 / 1,000 = 630 s (10.5 min).',
          },
        ],
      },
      {
        title: '2. Latent Heat, Phase Plateaus & Ice-to-Steam Calculations',
        paragraphs: [
          'Why does a thermometer stay stuck at 0°C while ice melts, and stuck at 100°C while water boils? Because Latent ("hidden") heat goes into breaking intermolecular bonds rather than speeding up molecules (KE stays constant)!',
        ],
        equation: 'Ice Lf ≈ 3.36 × 10⁵ J/kg   |   Steam Lv ≈ 2.26 × 10⁶ J/kg',
        bullets: [
          {
            label: 'Why Steam Burns Hurt Far More Than Boiling Water at 100°C',
            detail: '1 kg of 100°C steam condensing on skin FIRST dumps an enormous 2,260,000 J of latent heat of vaporisation BEFORE cooling as 100°C water—over 6× more burn energy than 100°C boiling water!',
          },
          {
            label: 'Adding Ice + Water Mixture',
            detail: 'Total heat needed to turn 1 kg of 0°C ice into 100°C water = Melt (mLf = 336,000 J) + Warm 0→100°C (mcΔθ = 420,000 J) = 756,000 J.',
          },
        ],
      },
      {
        title: '3. Evaporation vs Boiling & Effect of Pressure / Impurities',
        paragraphs: [
          'Evaporation happens at ANY temperature ONLY from the exposed liquid surface, causing cooling (methylated spirit on skin or sweating cools you because the fastest, highest-KE molecules escape, lowering remaining average KE!).',
        ],
        table: {
          headers: ['Factor', 'Effect on Melting Point (Ice)', 'Effect on Boiling Point (Water)'],
          rows: [
            ['Increased Pressure', 'LOWERS ice m.p. (below 0°C → regelation/ice skating)', 'RAISES b.p. above 100°C (Pressure cooker cooks beans faster!)'],
            ['Dissolved Salt / Impurities', 'LOWERS m.p. (salt melts road ice below 0°C)', 'RAISES b.p. above 100°C (salt water boils hotter!)'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'Heat Capacity C vs Specific Heat Capacity c',
          body: 'Specific heat capacity c (J/kg·K) is PER KILOGRAM (material property); Thermal/Heat capacity C = mc (J/K) is for the WHOLE object (depends on mass!). Always read the question carefully for "specific"!',
        },
      },
    ],
    examTraps: [
      'A boiling pot and melting ice stay at CONSTANT temperature during phase change—all energy breaks intermolecular bonds (potential energy rises, kinetic energy stays fixed).',
      'Adding salt or raising pressure RAISES water’s boiling point (>100°C) yet LOWERS ice’s melting point (<0°C).',
      'Calorimeters are lagged with cotton wool, placed on a cork stand, and polished shiny to block conduction, convection, and radiation losses.',
    ],
    recap: [
      'Q = mcΔθ for temperature change; Q = mL for phase change at constant temperature.',
      'Heat Capacity C = mc (J/K); Specific Heat Capacity c (J kg⁻¹ K⁻¹).',
      'Steam carries huge latent heat Lv (2.26 × 10⁶ J/kg), causing worse burns than 100°C water.',
      'Evaporation occurs at all temperatures at the surface and produces cooling.',
    ],
    quiz: [
      {
        id: '2-2-0-q1',
        question: 'How much heat energy is needed to warm 3.0 kg of water from 20°C to 70°C? (c_water = 4,200 J kg⁻¹ K⁻¹)',
        options: ['126,000 J', '420,000 J', '630,000 J', '882,000 J'],
        correctIndex: 2,
        explanation: 'Q = mcΔθ = 3.0 × 4,200 × (70 − 20) = 3 × 4,200 × 50 = 630,000 J.',
      },
      {
        id: '2-2-0-q2',
        question: 'Why does temperature remain constant while pure ice melts at 0°C despite continuous heating?',
        options: [
          'The thermometer stops working at 0°C',
          'Heat absorbed is used solely to break solid crystal bonds (latent heat) rather than increase molecular kinetic energy',
          'Ice reflects all incoming heat',
          'Specific heat capacity becomes zero',
        ],
        correctIndex: 1,
        explanation: 'Latent heat of fusion overcomes intermolecular forces to change solid to liquid without raising temperature.',
      },
      {
        id: '2-2-0-q3',
        question: 'A brass block has mass 2.0 kg and specific heat capacity 380 J kg⁻¹ K⁻¹. What is its thermal (heat) capacity?',
        options: ['190 J/K', '380 J/K', '760 J/K', '1,520 J/K'],
        correctIndex: 2,
        explanation: 'Thermal Capacity C = mc = 2.0 × 380 = 760 J/K.',
      },
      {
        id: '2-2-0-q4',
        question: 'Why does a pressure cooker cook tough meat or beans much faster than an open pot?',
        options: [
          'Trapped high steam pressure lowers the boiling point below 100°C',
          'Trapped high steam pressure raises the boiling point of water well above 100°C',
          'Air enters the pot faster',
          'It eliminates latent heat',
        ],
        correctIndex: 1,
        explanation: 'Increased vapour pressure prevents boiling until ~120°C, cooking food at a higher temperature.',
      },
      {
        id: '2-2-0-q5',
        question: 'How long will a 2.0 kW immersion heater take to heat 1.0 kg of water from 20°C to 100°C? (c = 4,200 J kg⁻¹ K⁻¹)',
        options: ['84 s', '168 s', '210 s', '336 s'],
        correctIndex: 1,
        explanation: 'Q = 1 × 4,200 × 80 = 336,000 J. Time t = Q / P = 336,000 / 2,000 = 168 s.',
      },
      {
        id: '2-2-0-q6',
        question: 'Why do you feel chilly right after dabbing methylated spirit onto your arm?',
        options: [
          'Methylated spirit freezes at room temperature',
          'Fastest high-energy molecules evaporate rapidly, drawing latent heat from your skin',
          'Air pressure drops inside your veins',
          'Spirit reacts endothermically with oxygen',
        ],
        correctIndex: 1,
        explanation: 'Evaporation takes latent heat from the skin, lowering average kinetic energy (cooling).',
      },
      {
        id: '2-2-0-q7',
        question: 'What is the effect of dissolving table salt in pure water on its freezing point and boiling point?',
        options: [
          'Raises freezing point and lowers boiling point',
          'Lowers freezing point (<0°C) and raises boiling point (>100°C)',
          'Lowers both points',
          'Has no effect on either',
        ],
        correctIndex: 1,
        explanation: 'Solutes depress freezing point (used to melt road ice) and elevate boiling point.',
      },
      {
        id: '2-2-0-q8',
        question: 'Calculate the heat required to melt 0.50 kg of ice at 0°C into water at 0°C. (Lf = 3.36 × 10⁵ J/kg)',
        options: ['1.68 × 10⁵ J', '3.36 × 10⁵ J', '6.72 × 10⁵ J', '8.40 × 10⁴ J'],
        correctIndex: 0,
        explanation: 'Q = mLf = 0.50 × 3.36 × 10⁵ = 1.68 × 10⁵ J.',
      },
    ],
  },
  {
    topicId: '2-2-1',
    readMinutes: 8,
    definitions: [
      {
        term: 'Temperature',
        definition:
          'The degree of hotness or coldness of a body—or microscopically, a measure of the average translational kinetic energy of its molecules (SI unit Kelvin K).',
      },
      {
        term: 'Upper & Lower Fixed Points',
        definition:
          'Lower fixed point (Ice point, 0°C / 273 K) is the temperature of pure melting ice at standard 760 mmHg; Upper fixed point (Steam point, 100°C / 373 K) is the temperature of steam above pure boiling water at 760 mmHg.',
      },
      {
        term: 'Thermometric Property',
        definition:
          'Any physical property that changes measurably and uniformly with temperature (e.g. liquid column length, gas pressure at constant volume, electrical resistance, EMF of a thermocouple).',
      },
    ],
    bigIdea:
      'Every thermometer picks one physical property that stretches linearly with heat—and because ANY uncalibrated thermometer gives straight proportional steps between Ice Point and Steam Point, you can calibrate your own faulty scale in 30 seconds!',
    sections: [
      {
        title: '1. Temperature Scales & Linear Thermometer Calibration',
        paragraphs: [
          'Kelvin is the absolute thermodynamic scale (Absolute Zero = 0 K = −273°C, where molecular translational motion ceases). Convert and calibrate any thermometer using proportion:',
        ],
        equation: 'T(K) = θ(°C) + 273   |   θ / 100 = (X_θ − X_0) / (X_100 − X_0)',
        bullets: [
          {
            label: 'Worked Uncalibrated Thermometer Problem',
            detail: 'A faulty Celsius thermometer reads 2.0 cm in melting ice (X₀) and 22.0 cm in boiling steam (X₁₀₀). At an unknown warm bath it reads 10.0 cm (X_θ). True temperature θ = [(10 − 2) / (22 − 2)] × 100 = (8 / 20) × 100 = 40°C!',
          },
          {
            label: 'Temperature Change vs Temperature Reading',
            detail: 'If water warms by Δθ = 30°C, what is ΔT in Kelvin? Still 30 K (NEVER add 273 to a DIFFERENCE!).',
          },
        ],
      },
      {
        title: '2. Comparing All Major Thermometer Types',
        paragraphs: [
          'WAEC loves comparing liquid-in-glass vs clinical vs thermocouple vs resistance thermometers:',
        ],
        table: {
          headers: ['Thermometer', 'Thermometric Property & Range', 'Key Design Feature / Use'],
          rows: [
            ['Mercury-in-Glass', 'Thermal expansion of liquid Hg (−39°C to 357°C)', 'Shiny opaque metal, conducts heat fast, does NOT wet glass'],
            ['Alcohol-in-Glass', 'Expansion of coloured alcohol (−115°C to 78°C)', 'Measures very cold Arctic temperatures where Hg freezes!'],
            ['Clinical Thermometer', 'Mercury expansion (35°C to 43°C only!)', 'Has a narrow CONSTRICTION so mercury stays up after leaving the mouth until shaken!'],
            ['Thermocouple', 'EMF between two different metal junctions (up to 1,500°C)', 'Tiny junction heats instantly → tracks rapidly changing furnace/exhaust temps!'],
            ['Platinum Resistance', 'Electrical resistance of Pt wire (−200°C to 1,200°C)', 'Ultra-accurate laboratory reference standard'],
          ],
        },
      },
      {
        title: '3. Why Water Is NEVER Used as a Thermometric Liquid',
        paragraphs: [
          'Three fatal flaws disqualify water from thermometers: (1) Narrow liquid range (freezes at 0°C, boils at 100°C), (2) Transparent and wets glass walls leaving droplets behind, and (3) Expands ANOMALOUSLY (shrinks instead of expanding between 0°C and 4°C!).',
          'Also know how to boost liquid-in-glass SENSITIVITY: use a very NARROW capillary bore (big rise per °C) and a thin-walled bulb containing mercury (fast response).',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Never Sterilise a Clinical Thermometer in Boiling Water!',
          body: 'Clinical thermometers stop at 43°C! Plunging one into 100°C boiling water snaps the fine glass bulb immediately due to over-expansion of mercury.',
        },
      },
    ],
    examTraps: [
      'A temperature INTERVAL of 25°C equals 25 K—NEVER 298 K! Only actual temperature points add 273.',
      'Steam point is measured IN STEAM above boiling water (not dipped IN the water!) because dissolved impurities in the water raise water temperature above 100°C while emerging steam remains at 100°C.',
      'Mercury freezes at −39°C, so Alcohol (−115°C) must be used in polar/Antarctic stations.',
    ],
    recap: [
      'T(K) = θ(°C) + 273; Absolute Zero (0 K = −273°C) is the lowest possible temperature.',
      'Any linear thermometer obeys θ / 100 = (X_θ − X₀)/(X₁₀₀ − X₀).',
      'Clinical thermometer covers 35–43°C with a constriction to hold peak human fever readings.',
      'Water fails as a thermometric fluid due to wetting glass, narrow 0–100°C span, and 0–4°C anomaly.',
    ],
    quiz: [
      {
        id: '2-2-1-q1',
        question: 'An ungraduated mercury thermometer shows thread length 4.0 cm at the ice point and 24.0 cm at the steam point. What temperature corresponds to a length of 12.0 cm?',
        options: ['30°C', '40°C', '50°C', '60°C'],
        correctIndex: 1,
        explanation: 'θ = [(12 − 4) / (24 − 4)] × 100 = (8 / 20) × 100 = 40°C.',
      },
      {
        id: '2-2-1-q2',
        question: 'What is the function of the sharp narrow constriction right above the bulb of a clinical thermometer?',
        options: [
          'To stop boiling water from entering',
          'To prevent the mercury thread from flowing back into the bulb before the doctor reads it',
          'To make mercury expand linearly',
          'To cool the bulb quickly',
        ],
        correctIndex: 1,
        explanation: 'The kink breaks the thread on cooling so the maximum reading stays locked until shaken down.',
      },
      {
        id: '2-2-1-q3',
        question: 'Convert a temperature rise of 40°C directly into Kelvin.',
        options: ['40 K', '233 K', '313 K', '100 K'],
        correctIndex: 0,
        explanation: 'A temperature interval/change in Celsius equals the exact same number of Kelvin steps (40 K).',
      },
      {
        id: '2-2-1-q4',
        question: 'Which thermometer is BEST suited for measuring rapidly fluctuating temperatures in a car engine exhaust up to 1,000°C?',
        options: ['Alcohol-in-glass', 'Clinical mercury thermometer', 'Thermocouple thermometer', 'Constant-volume gas thermometer'],
        correctIndex: 2,
        explanation: 'A thermocouple has a tiny heat capacity and fast electrical EMF response over huge temperatures.',
      },
      {
        id: '2-2-1-q5',
        question: 'Why is water unsuitable as a thermometric liquid?',
        options: [
          'It conducts heat too quickly',
          'It has high boiling point',
          'It expands anomalously between 0°C and 4°C, wets glass, and has a narrow liquid range',
          'It is too opaque to read',
        ],
        correctIndex: 2,
        explanation: 'Water contracts when heated from 0°C to 4°C, clings to glass, and spans only 0–100°C.',
      },
      {
        id: '2-2-1-q6',
        question: 'Which modification makes a mercury-in-glass thermometer MORE sensitive (shows a bigger movement per °C)?',
        options: [
          'Making the bore wider',
          'Using a much narrower capillary tube bore',
          'Thickening the glass bulb wall',
          'Using alcohol instead of mercury with huge bore',
        ],
        correctIndex: 1,
        explanation: 'A finer capillary tube forces the same expanded volume of mercury to shoot farther up the stem.',
      },
      {
        id: '2-2-1-q7',
        question: 'Why must the upper fixed point of a thermometer be calibrated using steam ABOVE boiling water rather than immersing the bulb inside the water?',
        options: [
          'Glass melts in liquid water',
          'Dissolved impurities raise the boiling water above 100°C, whereas pure steam stays at 100°C (at 760 mmHg)',
          'Steam expands faster than water',
          'Water wets the bulb',
        ],
        correctIndex: 1,
        explanation: 'Impurities elevate water’s boiling point above 100°C, while escaping pure vapour condenses/escapes at true steam temperature.',
      },
      {
        id: '2-2-1-q8',
        question: 'Absolute zero (0 K) on the Celsius scale corresponds to approximately:',
        options: ['0°C', '−100°C', '−273°C', '−373°C'],
        correctIndex: 2,
        explanation: '0 K = 0 − 273 = −273°C (specifically −273.15°C).',
      },
    ],
  },
  {
    topicId: '2-2-2',
    readMinutes: 9,
    definitions: [
      {
        term: 'Linear Expansivity (α)',
        definition:
          'The fractional increase in length per unit original length per Kelvin rise in temperature: α = (L₂ − L₁) / (L₁ Δθ), unit K⁻¹.',
      },
      {
        term: 'Area (β) & Cubic/Volume (γ) Expansivities',
        definition:
          'For an isotropic solid, superficial (area) expansivity β = 2α and cubic (volume) expansivity γ = 3α.',
      },
      {
        term: 'Apparent vs Real Cubic Expansivity of a Liquid',
        definition:
          'Because the glass container expands when heated alongside the liquid, Real cubic expansivity γ_r equals Apparent cubic expansivity γ_a plus container glass expansivity γ_g: γ_r = γ_a + γ_g.',
      },
      {
        term: 'Anomalous Expansion of Water',
        definition:
          'Between 0°C and 4°C, water anomalously CONTRACTS on heating and EXPANDS on cooling—giving water its maximum density (1.00 g/cm³) at 4°C!',
      },
    ],
    bigIdea:
      'Gaps between steel railway rails, sagging overhead NEPA cables on hot afternoons, and lakes freezing only on top while fish swim happily below at 4°C ALL come down to thermal expansion!',
    sections: [
      {
        title: '1. Solid Expansivity Equations (α, β = 2α, γ = 3α) & Worked Problems',
        paragraphs: [
          'Every solid thermal expansion calculation runs cleanly through this three-line set:',
        ],
        equation: 'ΔL = α L₁ Δθ   |   L₂ = L₁(1 + αΔθ)   |   β = 2α   |   γ = 3α',
        bullets: [
          {
            label: 'Worked Steel Bridge Expansion',
            detail: 'A steel bridge span is L₁ = 50 m at 20°C (α = 1.2 × 10⁻⁵ K⁻¹). On a hot 45°C day (Δθ = 25 K), ΔL = (1.2 × 10⁻⁵) × 50 × 25 = 0.015 m = 1.5 cm! Roller bearings and expansion joints absorb this gap so the bridge doesn’t buckle.',
          },
          {
            label: 'Worked Cubic Expansivity From Linear α',
            detail: 'If aluminium has α = 2.4 × 10⁻⁵ K⁻¹, its area expansivity β = 4.8 × 10⁻⁵ K⁻¹ and volume expansivity γ = 7.2 × 10⁻⁵ K⁻¹.',
          },
        ],
      },
      {
        title: '2. Bimetallic Strip, Practical Applications & Liquid Expansion',
        paragraphs: [
          'Riveting brass (larger α) onto iron (smaller α) forms a Bimetallic Strip: when heated, brass expands MORE and sits on the OUTSIDE of the bend, curling toward the iron! Electric irons, thermostats, and fire alarms use this self-bending switch.',
          'For liquids in flasks: when you suddenly plunge a cold thermometer bulb into hot water, the mercury level momentarily DIPS before shooting up—because the outer glass bulb heats and expands FIRST!',
        ],
        equation: 'γ_real = γ_apparent + γ_glass (where γ_glass = 3α_glass)',
      },
      {
        title: '3. Anomalous Expansion of Water (0°C to 4°C) — Aquatic Life Saver!',
        paragraphs: [
          'Warm a block of 0°C water slowly: instead of expanding, water SHRINKS until 4°C (minimum volume, MAXIMUM density = 1,000 kg/m³!), then expands normally above 4°C.',
          'When winter air drops to −10°C, surface water cools to 4°C and sinks to the bottom. Once top water cools further to 3°C, 2°C, 0°C, it becomes LESS dense and stays on top, freezing into floating ice—insulating liquid 4°C water underneath so aquatic life survives!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Bimetallic Bend Rule',
          body: 'On HEATING, a bimetallic strip bends TOWARD the metal with the SMALLER expansivity (so Brass > Iron bends toward Iron). On COOLING below room temperature, Brass shrinks more and sits on the INSIDE, bending toward Brass!',
        },
      },
    ],
    examTraps: [
      'Cubic expansivity γ = 3α, NOT α³!',
      'Water reaches MAXIMUM DENSITY (and MINIMUM volume for a fixed mass) at 4°C, NOT 0°C.',
      'Real expansivity of a liquid is ALWAYS greater than its apparent expansivity because the glass flask expands too (γ_r = γ_a + γ_g).',
    ],
    recap: [
      'ΔL = α L₁ Δθ; β = 2α; γ = 3α.',
      'Real liquid expansivity γ_r = γ_a + γ_vessel.',
      'Bimetallic strips bend toward the less-expansive metal when heated (used in thermostats).',
      'Water has minimum volume and maximum density at 4°C, allowing ice to float and protect aquatic life.',
    ],
    quiz: [
      {
        id: '2-2-2-q1',
        question: 'A brass rod of length 2.0 m at 20°C is heated to 120°C. If α_brass = 1.8 × 10⁻⁵ K⁻¹, find the increase in length.',
        options: ['0.0018 m', '0.0036 m', '0.036 m', '0.00036 m'],
        correctIndex: 1,
        explanation: 'ΔL = α L₁ Δθ = (1.8 × 10⁻⁵) × 2.0 × (120 − 20) = 3.6 × 10⁻³ m = 0.0036 m (3.6 mm).',
      },
      {
        id: '2-2-2-q2',
        question: 'If the linear expansivity of steel is 1.2 × 10⁻⁵ K⁻¹, what is its cubic (volume) expansivity γ?',
        options: ['0.4 × 10⁻⁵ K⁻¹', '1.2 × 10⁻⁵ K⁻¹', '2.4 × 10⁻⁵ K⁻¹', '3.6 × 10⁻⁵ K⁻¹'],
        correctIndex: 3,
        explanation: 'γ = 3α = 3 × 1.2 × 10⁻⁵ = 3.6 × 10⁻⁵ K⁻¹.',
      },
      {
        id: '2-2-2-q3',
        question: 'At what temperature does pure liquid water have its MAXIMUM density?',
        options: ['0°C', '4°C', '25°C', '100°C'],
        correctIndex: 1,
        explanation: 'Water contracts from 0°C to 4°C and expands above 4°C, placing peak density (1.0 g/cm³) at 4°C.',
      },
      {
        id: '2-2-2-q4',
        question: 'A brass-iron bimetallic strip is heated uniformly. Because brass expands faster than iron, the strip bends:',
        options: [
          'Toward the brass side',
          'Toward the iron side (brass on the outer curve)',
          'Does not bend at all',
          'Breaks in half immediately',
        ],
        correctIndex: 1,
        explanation: 'The faster-expanding metal (brass) takes the longer outer arc, curving the strip toward iron.',
      },
      {
        id: '2-2-2-q5',
        question: 'Why does the mercury thread inside a thermometer briefly DROP before rising when placed in very hot water?',
        options: [
          'Mercury shrinks when hot',
          'The glass bulb warms and expands BEFORE heat reaches the inner mercury',
          'Atmospheric pressure pushes it down',
          'Water enters the capillary',
        ],
        correctIndex: 1,
        explanation: 'Bulb glass expands first, enlarging internal volume momentarily before mercury heats up and rises.',
      },
      {
        id: '2-2-2-q6',
        question: 'A liquid has apparent cubic expansivity 4.5 × 10⁻⁴ K⁻¹ inside a glass vessel whose linear expansivity is 1.0 × 10⁻⁵ K⁻¹. Find the REAL cubic expansivity of the liquid.',
        options: ['4.6 × 10⁻⁴ K⁻¹', '4.8 × 10⁻⁴ K⁻¹', '4.2 × 10⁻⁴ K⁻¹', '5.5 × 10⁻⁴ K⁻¹'],
        correctIndex: 1,
        explanation: 'γ_glass = 3α = 3.0 × 10⁻⁵ = 0.3 × 10⁻⁴ K⁻¹. γ_real = 4.5 × 10⁻⁴ + 0.3 × 10⁻⁴ = 4.8 × 10⁻⁴ K⁻¹.',
      },
      {
        id: '2-2-2-q7',
        question: 'Why are overhead copper telephone/power lines allowed to sag slightly when strung in hot summer weather?',
        options: [
          'To increase electrical resistance',
          'So they do not snap from contraction during cold harmattan/winter nights',
          'To avoid attracting birds',
          'To lower voltage',
        ],
        correctIndex: 1,
        explanation: 'Taut lines strung in heat would contract violently on cold nights and snap poles or cables.',
      },
      {
        id: '2-2-2-q8',
        question: 'Why are hot-water glass bottles sometimes made of Pyrex rather than ordinary soda-lime glass?',
        options: [
          'Pyrex melts at lower temperature',
          'Pyrex has a much smaller linear expansivity so uneven heating builds far less cracking stress',
          'Pyrex is a liquid',
          'Pyrex cannot conduct any heat',
        ],
        correctIndex: 1,
        explanation: 'Low expansivity minimizes differential strain between hot inner and cool outer glass walls.',
      },
    ],
  },
  {
    topicId: '2-2-3',
    readMinutes: 9,
    diagramId: 'gas-laws-sim',
    definitions: [
      {
        term: 'Boyle’s Law (Constant T)',
        definition:
          'At constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume: P₁V₁ = P₂V₂.',
      },
      {
        term: 'Charles’s Law (Constant P)',
        definition:
          'At constant pressure, the volume of a fixed mass of gas is directly proportional to its absolute Kelvin temperature: V₁/T₁ = V₂/T₂.',
      },
      {
        term: 'Pressure Law / Gay-Lussac (Constant V)',
        definition:
          'At constant volume, the pressure of a fixed mass of gas is directly proportional to its absolute Kelvin temperature: P₁/T₁ = P₂/T₂.',
      },
      {
        term: 'Cubic Expansivity of Any Ideal Gas (γ)',
        definition:
          'At constant pressure, every gas expands by 1/273 of its 0°C volume per Kelvin rise (γ = 1/273 K⁻¹ ≈ 3.66 × 10⁻³ K⁻¹).',
      },
    ],
    bigIdea:
      'Press an empty plastic syringe tip closed (Boyle), watch a balloon swell in sunlight (Charles), and hear a warning not to burn empty aerosol cans (Pressure Law)—all three merge into one General Gas Law: P₁V₁/T₁ = P₂V₂/T₂!',
    sections: [
      {
        title: '1. General Gas Equation & Mandatory Kelvin Rule',
        paragraphs: [
          'If you convert Celsius to Kelvin FIRST (T = θ + 273), gas law calculations turn into effortless cross-multiplication:',
        ],
        equation: '(P₁ V₁) / T₁ = (P₂ V₂) / T₂   |   T(K) = θ(°C) + 273',
        bullets: [
          {
            label: 'Worked Boyle’s Law Rising Air-Bubble Problem',
            detail: 'An air bubble of volume 2.0 cm³ forms at the bottom of a lake where pressure is 3.0 atm and rises at constant T to the surface (1.0 atm). P₁V₁ = P₂V₂ → 3.0 × 2.0 = 1.0 × V₂ → V₂ = 6.0 cm³ (triples in volume)!',
          },
          {
            label: 'Worked Combined Gas Law Problem',
            detail: 'A gas occupies 400 cm³ at 27°C (300 K) and 760 mmHg. Find its volume at −23°C (250 K) and 380 mmHg. V₂ = V₁ × (P₁/P₂) × (T₂/T₁) = 400 × (760/380) × (250/300) = 400 × 2 × (5/6) ≈ 666.7 cm³!',
          },
        ],
      },
      {
        title: '2. Gas Law Graphs & Absolute Zero (−273°C)',
        paragraphs: [
          'Recognise each straight-line graph in multiple-choice questions:',
        ],
        table: {
          headers: ['Law & Held Constant', 'Linear Straight-Line Graph', 'Zero Intercept Meaning'],
          rows: [
            ['Boyle’s Law (T fixed)', 'P vs 1/V (straight line through origin); P vs V is hyperbola', 'PV stays constant'],
            ['Charles’s Law (P fixed)', 'V vs T(K) passes through (0,0); V vs θ(°C) crosses θ-axis at −273°C!', 'Extrapolating V → 0 defines Absolute Zero (−273°C)'],
            ['Pressure Law (V fixed)', 'P vs T(K) passes through (0,0); P vs θ(°C) crosses θ-axis at −273°C!', 'Zero molecular kinetic motion & zero wall impacts'],
          ],
        },
      },
      {
        title: '3. Kinetic Molecular Explanation of Gas Laws',
        paragraphs: [
          'Gas pressure comes from trillions of molecules hammering against container walls every second:',
        ],
        bullets: [
          {
            label: 'Why Compressing Volume Raises Pressure (Boyle)',
            detail: 'Same speed molecules squeezed into half the space hit the walls twice as often per second → double collision rate → double pressure!',
          },
          {
            label: 'Why Heating Raises Pressure or Volume (Charles / Pressure Law)',
            detail: 'Higher Kelvin temperature T increases average molecular KE (½mv² ∝ T), so molecules fly faster, slamming harder and more frequently against walls.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Double T(°C) ≠ Double Volume!',
          body: 'If a gas is heated from 27°C to 54°C at constant pressure, does its volume double? NO!! 27°C = 300 K and 54°C = 327 K (only 9% increase!). To double volume at 27°C (300 K), you must heat it to 600 K = 327°C!',
        },
      },
    ],
    examTraps: [
      'NEVER plug °C into V₁/T₁ or P₁/T₁—ALWAYS add 273 first!',
      'At constant T, gas molecular speed does NOT increase during compression—pressure rises simply because molecules travel shorter distances between wall collisions.',
      'Extrapolating V–θ or P–θ straight lines backward cuts the temperature axis at −273°C (0 K).',
    ],
    recap: [
      'Boyle: P₁V₁ = P₂V₂ (T fixed); Charles: V₁/T₁ = V₂/T₂ (P fixed); Pressure Law: P₁/T₁ = P₂/T₂ (V fixed).',
      'General gas law: P₁V₁/T₁ = P₂V₂/T₂ with T strictly in Kelvin.',
      'Average kinetic energy of ideal gas molecules is directly proportional to Kelvin temperature T.',
    ],
    quiz: [
      {
        id: '2-2-3-q1',
        question: 'A fixed mass of gas occupies 120 cm³ at a pressure of 100 kPa. If the pressure is raised to 150 kPa at constant temperature, what is its new volume?',
        options: ['60 cm³', '80 cm³', '100 cm³', '180 cm³'],
        correctIndex: 1,
        explanation: 'By Boyle’s law: V₂ = P₁V₁ / P₂ = (100 × 120) / 150 = 80 cm³.',
      },
      {
        id: '2-2-3-q2',
        question: 'A gas has volume 300 cm³ at 27°C. To double its volume to 600 cm³ at constant pressure, to what Celsius temperature must it be heated?',
        options: ['54°C', '100°C', '327°C', '600°C'],
        correctIndex: 2,
        explanation: 'T₁ = 27 + 273 = 300 K. To double V, T₂ = 600 K → θ₂ = 600 − 273 = 327°C.',
      },
      {
        id: '2-2-3-q3',
        question: 'A car tyre is inflated to 200 kPa at 27°C (300 K). After highway driving, its temperature rises to 57°C (330 K) at constant volume. What is the new tyre pressure?',
        options: ['210 kPa', '220 kPa', '240 kPa', '422 kPa'],
        correctIndex: 1,
        explanation: 'P₂ = P₁(T₂/T₁) = 200 × (330 / 300) = 220 kPa.',
      },
      {
        id: '2-2-3-q4',
        question: 'According to the kinetic theory of gases, why does gas pressure increase when its volume is halved at constant temperature?',
        options: [
          'Gas molecules become larger',
          'Molecules move faster',
          'Molecules strike the container walls twice as frequently per unit area',
          'Intermolecular mass increases',
        ],
        correctIndex: 2,
        explanation: 'Same average speed in half the volume doubles the wall collision frequency.',
      },
      {
        id: '2-2-3-q5',
        question: 'When plotting Pressure against Celsius temperature θ at constant volume, extrapolating the straight line back to P = 0 cuts the θ-axis at:',
        options: ['0°C', '−100°C', '−273°C', '273°C'],
        correctIndex: 2,
        explanation: 'Zero pressure occurs at Absolute Zero, 0 K = −273°C.',
      },
      {
        id: '2-2-3-q6',
        question: 'What is the theoretical volume expansivity γ of any ideal gas at constant pressure?',
        options: ['1/100 K⁻¹', '1/273 K⁻¹', '1/373 K⁻¹', '273 K⁻¹'],
        correctIndex: 1,
        explanation: 'Charles’s law gives γ = 1/273 K⁻¹ (≈ 0.00366 K⁻¹) for every ideal gas.',
      },
      {
        id: '2-2-3-q7',
        question: 'Which plot is a straight line passing cleanly through the origin (0, 0) for an ideal gas at constant temperature?',
        options: ['P against V', 'P against 1/V', 'V against θ(°C)', 'PV against 1/V'],
        correctIndex: 1,
        explanation: 'Since P = k(1/V), plotting P vs 1/V yields a straight line through the origin.',
      },
      {
        id: '2-2-3-q8',
        question: 'A gas bubble of volume 1.5 cm³ released at the bottom of a pond expands to 4.5 cm³ upon reaching the surface (1 atm, constant T). What is the pressure at the pond bottom?',
        options: ['1.5 atm', '2.0 atm', '3.0 atm', '6.0 atm'],
        correctIndex: 2,
        explanation: 'P₁ = P₂(V₂/V₁) = 1 × (4.5 / 1.5) = 3.0 atm.',
      },
    ],
  },
  {
    topicId: '2-2-4',
    readMinutes: 8,
    definitions: [
      {
        term: 'Conduction',
        definition:
          'Transfer of thermal energy through a stationary medium (chiefly solids) from particle to particle via lattice vibrations and—in metals—fast free electrons.',
      },
      {
        term: 'Convection',
        definition:
          'Transfer of heat through a fluid (liquid or gas) by bulk upward movement of warmer, less-dense fluid and downward sinking of cooler, denser fluid.',
      },
      {
        term: 'Thermal Radiation',
        definition:
          'Transfer of heat energy by electromagnetic waves (chiefly infrared) requiring NO material medium—allowing sunlight to cross the vacuum of space.',
      },
    ],
    bigIdea:
      'A silvered glass Thermos (vacuum) flask fights ALL THREE modes of heat transfer at once: vacuum blocks Conduction + Convection, silver mirrors bounce back Radiation, and plastic/cork cap slows final conduction!',
    sections: [
      {
        title: '1. Conduction, Metals vs Water Experiment & Everyday Insulation',
        paragraphs: [
          'Metals conduct heat rapidly because delocalised free electrons race from hot end to cold end colliding with atoms. Non-metals (wood, plastic, cork, trapped air in wool/duvets) lack free electrons, making them thermal insulators.',
          'Water is a POOR conductor: wrap ice at the bottom of a test tube with wire gauze and boil the TOP water with a Bunsen flame—the top boils vigorously while the bottom ice barely melts!',
        ],
        bullets: [
          {
            label: 'Why Tile Floors Feel Colder Than Rugs at the Exact Same Room Temperature',
            detail: 'Marble/tile is a good conductor that drains heat fast out of your warm feet, whereas a woven rug traps insulating air pockets!',
          },
        ],
      },
      {
        title: '2. Convection Currents — Boiling, Breezes & Refrigerators',
        paragraphs: [
          'Fluids expand on heating → density drops → warm fluid rises while cooler dense fluid sinks to replace it, setting up continuous circulation loops:',
        ],
        bullets: [
          {
            label: 'Sea Breeze (Daytime) vs Land Breeze (Nighttime)',
            detail: 'Daytime: land heats up faster (lower specific heat capacity!) → warm air over land rises → cool dense air blows IN from the sea (Sea Breeze!). Nighttime: land cools faster while sea stays warm → warm sea air rises → cool air blows FROM land to sea (Land Breeze!).',
          },
          {
            label: 'Where to Put Heaters vs Air-Conditioners / Freezer Coils',
            detail: 'Electric kettle elements & room heaters sit at the BOTTOM (hot fluid rises to warm everything above). Freezer coils & AC split units mount HIGH on the wall (cold dense air sinks to cool the whole room!).',
          },
        ],
      },
      {
        title: '3. Radiation, Leslie Cube & Thermos Flask Design',
        paragraphs: [
          'Every hot surface emits infrared radiation. Surface texture & colour rule emission and absorption (measured with a hot water-filled Leslie’s Cube + thermopile):',
        ],
        table: {
          headers: ['Surface Type', 'Absorption & Emission', 'Reflection', 'Real Applications'],
          rows: [
            ['Dull / Matt Black', 'BEST absorber & BEST emitter', 'Worst reflector', 'Solar water heater panels, matte black car engine radiators, black pot bottoms'],
            ['Shiny White / Polished Silver', 'POOREST absorber & POOREST emitter', 'BEST reflector', 'White house paint in sunny tropics, silver Thermos flask walls, petrol tankers'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Thermos (Vacuum) Flask Breakdown (WAEC Favourite!)',
          body: 'Vacuum between double walls blocks Conduction & Convection. Double silvered inner walls reflect infrared Radiation back inside (keeps soup hot) OR outward (keeps cold juice icy). Cork/plastic stopper blocks evaporation & convection.',
        },
      },
    ],
    examTraps: [
      'During the day, Sea Breeze blows FROM the sea TOWARD the hot land (winds are named after where they come FROM!).',
      'Dull black is BOTH the best absorber AND best radiator/emitter of infrared heat.',
      'Radiation is the ONLY mode of heat transfer that passes through a complete vacuum.',
    ],
    recap: [
      'Conduction transfers heat via vibrating atoms & free electrons in solids (blocked by insulators/vacuum).',
      'Convection occurs only in fluids via density differences (explains sea/land breezes & kettle elements at bottom).',
      'Radiation travels as infrared EM waves across empty space; dull black emits/absorbs best, polished silver reflects best.',
      'Vacuum flask defeats conduction + convection (vacuum/stopper) and radiation (silvered surfaces).',
    ],
    quiz: [
      {
        id: '2-2-4-q1',
        question: 'By which heat transfer mode does thermal energy reach Earth from the Sun across the vacuum of space?',
        options: ['Conduction only', 'Convection only', 'Radiation', 'Conduction and convection'],
        correctIndex: 2,
        explanation: 'Only electromagnetic thermal radiation can travel across a vacuum with zero matter.',
      },
      {
        id: '2-2-4-q2',
        question: 'Why are petrol storage tankers and hot-climate buildings often painted glossy white or silver?',
        options: [
          'White surfaces emit the most radiation',
          'Shiny light surfaces are poor absorbers and good reflectors of solar infrared radiation',
          'White paint increases conduction into the tank',
          'Silver increases convection inside petrol',
        ],
        correctIndex: 1,
        explanation: 'Polished white/silver reflects incoming sunlight, keeping stored fuel cool.',
      },
      {
        id: '2-2-4-q3',
        question: 'Which pair of features in a Thermos (vacuum) flask specifically reduces heat loss by RADIATION?',
        options: [
          'Plastic stopper and cork base',
          'Evacuated space between walls',
          'Double silvered mirror-like glass walls',
          'Outer protective metal case',
        ],
        correctIndex: 2,
        explanation: 'Silvered surfaces reflect infrared waves back and emit very poorly; vacuum blocks conduction and convection.',
      },
      {
        id: '2-2-4-q4',
        question: 'Why is the cooling freezer evaporator mounted at the TOP of a household refrigerator?',
        options: [
          'Because warm air sinks to the bottom',
          'Because chilled dense air sinks downward while warmer air rises to be cooled by convection',
          'To stop radiation from the door',
          'Because water boils faster at the top',
        ],
        correctIndex: 1,
        explanation: 'Cold air near the freezer compartment grows denser and sinks, setting up natural convection circulation.',
      },
      {
        id: '2-2-4-q5',
        question: 'On a sunny afternoon at Lagos beach, a cool sea breeze blows from the ocean toward the land because:',
        options: [
          'Water heats up faster than sand',
          'Land has a lower specific heat capacity, warms faster, and warm air above it rises so cool sea air rushes in',
          'Ocean waves push air mechanically',
          'Radiation heats the sea bottom',
        ],
        correctIndex: 1,
        explanation: 'Land warms rapidly compared to water; rising warm land air draws in cooler denser sea air.',
      },
      {
        id: '2-2-4-q6',
        question: 'Why are metals dramatically better thermal conductors than wood or glass?',
        options: [
          'Metals contain mobile free electrons that rapidly transport kinetic energy',
          'Metal atoms have zero mass',
          'Metals allow convection inside solid bars',
          'Metals are always colder',
        ],
        correctIndex: 0,
        explanation: 'Delocalised electrons drift fast across metallic lattices carrying thermal energy far faster than lattice vibrations alone.',
      },
      {
        id: '2-2-4-q7',
        question: 'Which experiment proves water is a poor conductor of heat?',
        options: [
          'Boiling water from the bottom of a kettle',
          'Boiling the top of an inclined test tube while ice weighted by gauze at the bottom stays unmelted',
          'Dropping potassium permanganate crystals into warmed water',
          'Comparing two painted Leslie cube faces',
        ],
        correctIndex: 1,
        explanation: 'Because convection only carries heat upward, heating the top leaves the bottom ice dependent solely on weak conduction.',
      },
      {
        id: '2-2-4-q8',
        question: 'Which surface radiates thermal energy FASTEST when filled with 90°C hot water?',
        options: ['Polished silver', 'Glossy white', 'Dull matt black', 'Polished copper'],
        correctIndex: 2,
        explanation: 'Good absorbers are equally good emitters: dull matt black has the highest emissivity.',
      },
    ],
  },
  {
    topicId: '2-2-5',
    readMinutes: 10,
    diagramId: 'wave-simulator',
    definitions: [
      {
        term: 'Wave Motion',
        definition:
          'A disturbance that transfers energy and momentum from one point to another through oscillations without net forward transport of the medium’s particles.',
      },
      {
        term: 'Transverse vs Longitudinal Waves',
        definition:
          'In transverse waves, particles vibrate PERPENDICULAR to wave travel (light, water ripples, plucked string); in longitudinal waves, particles vibrate PARALLEL to wave travel forming compressions & rarefactions (sound, slinky push).',
      },
      {
        term: 'Wavelength (λ), Frequency (f) & Amplitude (A)',
        definition:
          'λ is the distance between two consecutive crests (or compressions); f is complete oscillations per second (Hz); Amplitude A is maximum displacement from equilibrium (controls wave energy/intensity ∝ A²).',
      },
      {
        term: 'Polarisation',
        definition:
          'Restricting transverse wave vibrations to a single plane—PROVES a wave is transverse! Longitudinal waves (like sound) CANNOT be polarised.',
      },
    ],
    bigIdea:
      'Waves carry ENERGY across oceans and vacuum without carrying water or air all the way across—and Polarisation is the ultimate detective test proving Light is transverse while Sound is longitudinal!',
    sections: [
      {
        title: '1. Wave Equation, Progressive Wave Equation & EM Spectrum',
        paragraphs: [
          'Two wave equations appear endlessly in WAEC & JAMB—one simple (`v = fλ`), and one trigonometric progressive wave (`y = A sin(ωt − kx)`):',
        ],
        equation: 'v = f λ   |   T = 1 / f   |   y = A sin(2π/λ · (vt − x)) = A sin(ωt − kx)',
        bullets: [
          {
            label: 'Reading Progressive Wave Equations Instantly',
            detail: 'Given y = 0.05 sin(20πt − 2πx) in SI metres & seconds: (1) Amplitude A = 0.05 m! (2) 2πf = 20π → f = 10 Hz! (3) 2π/λ = 2π → λ = 1.0 m! (4) Speed v = fλ = 10 × 1.0 = 10 m/s!',
          },
          {
            label: 'Electromagnetic Spectrum (Longest λ / Lowest f → Shortest λ / Highest f)',
            detail: 'Radio → Microwaves → Infrared → Visible Light → Ultraviolet → X-rays → Gamma Rays. ALL travel at c = 3.0 × 10⁸ m/s in vacuum, ALL are transverse, and ALL can be polarised!',
          },
        ],
      },
      {
        title: '2. Five Wave Behaviours (Ripple Tank Proofs)',
        paragraphs: [
          'Know how waves behave when hitting barriers, shallow water, gaps, or second waves:',
        ],
        bullets: [
          {
            label: 'Reflection & Refraction',
            detail: 'Reflection reverses direction at equal angles (v, f, λ unchanged). Refraction bends waves crossing from deep to shallow water: frequency f NEVER changes, while speed v and wavelength λ BOTH decrease in shallow water (n = v_deep / v_shallow = λ₁ / λ₂)!',
          },
          {
            label: 'Diffraction & Interference',
            detail: 'Diffraction is spreading around edges/gaps (strongest when gap width ≈ wavelength λ!). Interference superimposes coherent waves: Constructive (in phase, Δpath = nλ → bright/loud antinodal lines) vs Destructive (180° out of phase, Δpath = (n + ½)λ → dark/silent nodal lines).',
          },
          {
            label: 'Polarisation (Transverse ONLY!)',
            detail: 'Sunlight passing through two crossed Polaroid sunglasses dims to black. Sound cannot be polarised because longitudinal vibrations already point along the travel axis.',
          },
        ],
      },
      {
        title: '3. Stationary (Standing) Waves vs Progressive Waves',
        paragraphs: [
          'When two identical waves travel in OPPOSITE directions (e.g. plucked guitar string), they lock into fixed Nodes (N, zero amplitude) and Antinodes (A, max amplitude). Distance between two adjacent nodes N–N (or A–A) = λ / 2, and between N–A = λ / 4!',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Node-to-Node Distance Is λ/2, NOT λ!',
          body: 'On a standing wave on a string, distance from Node to next Node is ½λ (half a wavelength!). Distance from Node to adjacent Antinode is ¼λ! Check carefully before plugging into v = fλ.',
        },
      },
    ],
    examTraps: [
      'Polarisation distinguishes TRANSVERSE waves from LONGITUDINAL waves—ONLY transverse waves can be polarised!',
      'During refraction across water depths or glass, Frequency NEVER changes (only speed & wavelength scale together).',
      'Energy carried by a wave is proportional to AMPLITUDE SQUARED (E ∝ A²), not amplitude linearly.',
    ],
    recap: [
      'v = fλ and f = 1/T hold for all waves.',
      'Transverse waves vibrate at 90° and can be polarised; Longitudinal waves vibrate parallel and cannot be polarised.',
      'Refraction keeps frequency constant; Diffraction peaks when gap width ≈ λ; Interference requires coherent sources.',
      'Adjacent nodes on a stationary wave are separated by λ/2.',
    ],
    quiz: [
      {
        id: '2-2-5-q1',
        question: 'A radio station broadcasts electromagnetic waves at frequency 100 MHz (1.0 × 10⁸ Hz). Taking c = 3.0 × 10⁸ m/s, calculate the wavelength.',
        options: ['0.33 m', '3.0 m', '30 m', '300 m'],
        correctIndex: 1,
        explanation: 'λ = c / f = (3.0 × 10⁸) / (1.0 × 10⁸) = 3.0 m.',
      },
      {
        id: '2-2-5-q2',
        question: 'Which wave phenomenon proves conclusively that light is a TRANSVERSE wave rather than longitudinal?',
        options: ['Reflection', 'Refraction', 'Diffraction', 'Polarisation'],
        correctIndex: 3,
        explanation: 'Only transverse waves (vibrating perpendicular to propagation) can be restricted to one plane (polarised).',
      },
      {
        id: '2-2-5-q3',
        question: 'Water ripples move from deep water into shallow water. Which wave quantity remains STRICTLY UNCHANGED?',
        options: ['Speed', 'Wavelength', 'Frequency', 'Direction of travel'],
        correctIndex: 2,
        explanation: 'Frequency is locked by the vibrating source and does not change during refraction.',
      },
      {
        id: '2-2-5-q4',
        question: 'A progressive wave is described by y = 0.04 sin(10πt − 4πx), where x and y are in metres and t in seconds. Find its wavelength λ.',
        options: ['0.25 m', '0.50 m', '2.0 m', '4.0 m'],
        correctIndex: 1,
        explanation: 'Compare with A sin(2πft − 2πx/λ): 2π/λ = 4π → λ = 2π / 4π = 0.50 m.',
      },
      {
        id: '2-2-5-q5',
        question: 'In a stationary wave formed on a stretched wire, the distance between two consecutive NODES is 15 cm. What is the wavelength?',
        options: ['7.5 cm', '15 cm', '30 cm', '60 cm'],
        correctIndex: 2,
        explanation: 'Node-to-node spacing equals λ/2, so λ = 2 × 15 = 30 cm.',
      },
      {
        id: '2-2-5-q6',
        question: 'Which list correctly orders electromagnetic waves from LONGEST wavelength to SHORTEST wavelength?',
        options: [
          'Gamma → X-rays → Ultraviolet → Radio',
          'Radio → Infrared → Visible light → Gamma rays',
          'Ultraviolet → Visible → Infrared → Microwaves',
          'X-rays → Microwaves → Radio → Infrared',
        ],
        correctIndex: 1,
        explanation: 'Wavelength shrinks (and frequency rises) along Radio → Microwave → IR → Visible → UV → X-ray → Gamma.',
      },
      {
        id: '2-2-5-q7',
        question: 'Diffraction of water waves passing through a slit in a ripple tank is most pronounced when:',
        options: [
          'The slit is 20 times wider than the wavelength',
          'The slit width is approximately equal to or smaller than the wavelength',
          'Wave frequency drops to zero',
          'Water depth equals zero',
        ],
        correctIndex: 1,
        explanation: 'Maximum spreading occurs when aperture width matches the wavelength λ.',
      },
      {
        id: '2-2-5-q8',
        question: 'Two identical coherent light waves meet at a screen point with a path difference of exactly half a wavelength (λ/2). What happens there?',
        options: [
          'Bright band (constructive interference)',
          'Dark band (destructive interference)',
          'Polarisation',
          'Double speed',
        ],
        correctIndex: 1,
        explanation: 'A path difference of ½λ puts crests onto troughs (180° out of phase), cancelling out destructively.',
      },
    ],
  },
  {
    topicId: '2-2-6',
    readMinutes: 10,
    diagramId: 'wave-simulator',
    definitions: [
      {
        term: 'Sound Wave',
        definition:
          'A mechanical, longitudinal wave generated by vibrating matter that requires a material medium (solid, liquid, or gas) to propagate; CANNOT travel through a vacuum.',
      },
      {
        term: 'Pitch, Loudness & Quality (Timbre)',
        definition:
          'Pitch depends on Frequency (f); Loudness depends on Amplitude / Intensity (∝ A²); Quality/Timbre depends on Overtones (harmonics mixed with the fundamental note).',
      },
      {
        term: 'Echo & Reverberation',
        definition:
          'Echo is reflection of sound off a hard distant surface heard distinctly after ≥ 0.1 s (d ≥ ~17 m in air). Reverberation is excessive persistence of sound inside halls due to rapid overlapping reflections.',
      },
      {
        term: 'Resonance',
        definition:
          'Phenomenon in which an external periodic force drives a body to vibrate at large amplitude because the driving frequency matches the body’s natural frequency.',
      },
    ],
    bigIdea:
      'Sound races 15× faster through steel rail tracks (~5,000 m/s) than through air (~340 m/s), cannot cross an electric-bell vacuum jar, and creates musical notes through standing waves in guitar strings and flutes!',
    sections: [
      {
        title: '1. Speed of Sound, Electric-Bell Jar & Echo Calculations',
        paragraphs: [
          'Pump air out of a bell jar enclosing a ringing electric bell: sound fades away completely even though the hammer visibly keeps striking! Why? Sound needs air molecules to collide.',
          'In air at 0°C, speed v ≈ 331 m/s (~340 m/s at room temp). Speed increases with Temperature (v ∝ √T_Kelvin) and Humidity, and is INDEPENDENT of atmospheric pressure at constant T! Rank speeds: Solids (~5,000 m/s) > Liquids (~1,500 m/s) > Gases (~340 m/s).',
        ],
        equation: 'Echo Speed: v = 2d / t   (Audible human hearing range: 20 Hz to 20,000 Hz)',
        bullets: [
          {
            label: 'Worked Echo & Two-Cliff Problem',
            detail: 'A girl claps 85 m from a tall wall and hears the echo 0.50 s later. Speed v = 2d / t = (2 × 85) / 0.50 = 340 m/s! If she stands BETWEEN two cliffs, she hears two echoes: First at t₁ = 2d₁/v, second at t₂ = 2d₂/v → Total cliff separation D = d₁ + d₂ = ½v(t₁ + t₂)!',
          },
          {
            label: 'Ultrasound (> 20 kHz) Applications',
            detail: 'Bats & ship SONAR depth sounding (d = vt/2), medical foetal imaging scans, and detecting invisible hairline metal cracks.',
          },
        ],
      },
      {
        title: '2. Harmonics in Strings (Sonometer) & Open/Closed Pipes',
        paragraphs: [
          'Memorise these three stationary-wave rules for musical instruments and WAEC resonance tube practicals:',
        ],
        table: {
          headers: ['Vibrating System', 'Fundamental Wavelength', 'Allowed Harmonics'],
          rows: [
            ['Stretched String (Guitar/Sonometer)', 'L = λ/2 → f₀ = (1/2L) √(T / μ)', 'ALL harmonics: f₀, 2f₀, 3f₀, 4f₀…'],
            ['OPEN Pipe (Open at both ends, Flute)', 'L = λ/2 → f₀ = v / (2L)', 'ALL harmonics: f₀, 2f₀, 3f₀, 4f₀…'],
            ['CLOSED Pipe (1 closed end, Clarinet)', 'L = λ/4 → f₀ = v / (4L)', 'ODD harmonics ONLY: f₀, 3f₀, 5f₀, 7f₀…!'],
          ],
        },
        bullets: [
          {
            label: 'Resonance Tube End Correction Trick!',
            detail: 'In a resonance tube dipped in water, 1st loud resonance occurs at length L₁ ≈ λ/4 and 2nd at L₂ ≈ 3λ/4. Subtracting eliminates unknown end-correction e: L₂ − L₁ = λ/2 → λ = 2(L₂ − L₁) → v = 2f(L₂ − L₁)!',
          },
        ],
      },
      {
        title: '3. Beats & Acoustic Design of Auditoriums',
        paragraphs: [
          'Two slightly mismatched tuning forks of frequencies f₁ and f₂ sounded together create periodic loud–soft pulsing called BEATS with beat frequency f_beat = |f₁ − f₂|.',
          'Concert halls line walls with thick curtains, perforated acoustic tiles, and carpets to absorb stray echoes and prevent blurry reverberation.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Pressure Does NOT Change Speed of Sound in Air!',
          body: 'Because doubling air pressure P at constant temperature ALSO doubles air density ρ, the ratio P/ρ stays identical—so changing atmospheric pressure leaves speed of sound in air UNCHANGED! Only Temperature (and wind/humidity) alters it.',
        },
      },
    ],
    examTraps: [
      'Always multiply single distance d by 2 in echo and SONAR problems (d = vt / 2), because sound travels there AND back!',
      'A CLOSED air pipe produces ONLY ODD harmonics (1f₀, 3f₀, 5f₀), whereas an OPEN pipe and stretched string produce ALL harmonics (1f₀, 2f₀, 3f₀).',
      'String fundamental frequency varies as √Tension (quadruple Tension to double pitch!), 1/Length, and 1/√μ.',
    ],
    recap: [
      'Sound is a longitudinal mechanical wave travelling fastest in solids, slower in liquids, slowest in gases, and never in vacuum.',
      'Pitch ↔ Frequency; Loudness ↔ Amplitude; Quality/Timbre ↔ Overtones/Harmonics.',
      'Echo formula: v = 2d/t; resonance tube: λ = 2(L₂ − L₁).',
      'Closed pipe f₀ = v/4L (odd harmonics only); Open pipe f₀ = v/2L (all harmonics).',
    ],
    quiz: [
      {
        id: '2-2-6-q1',
        question: 'A ship sends a SONAR pulse straight down and receives the seabed echo 0.80 s later. Taking sound speed in seawater as 1,500 m/s, how deep is the water?',
        options: ['300 m', '600 m', '1,200 m', '1,875 m'],
        correctIndex: 1,
        explanation: 'd = vt / 2 = (1,500 × 0.80) / 2 = 1,200 / 2 = 600 m.',
      },
      {
        id: '2-2-6-q2',
        question: 'What physical property of a sound wave determines its PITCH?',
        options: ['Amplitude', 'Frequency', 'Speed in air', 'Number of overtones'],
        correctIndex: 1,
        explanation: 'Pitch corresponds to frequency; loudness depends on amplitude; quality depends on overtones.',
      },
      {
        id: '2-2-6-q3',
        question: 'A closed organ pipe of length 0.25 m resonates at its fundamental note when sound speed is 340 m/s. Find its fundamental frequency (ignore end correction).',
        options: ['85 Hz', '170 Hz', '340 Hz', '680 Hz'],
        correctIndex: 2,
        explanation: 'Closed pipe fundamental: f₀ = v / (4L) = 340 / (4 × 0.25) = 340 / 1.0 = 340 Hz.',
      },
      {
        id: '2-2-6-q4',
        question: 'In a resonance tube experiment using a 512 Hz tuning fork, the first two resonance air column lengths are 16.0 cm and 49.0 cm. Calculate the speed of sound in air.',
        options: ['330.0 m/s', '337.9 m/s', '340.0 m/s', '348.2 m/s'],
        correctIndex: 1,
        explanation: 'λ = 2(L₂ − L₁) = 2(0.49 − 0.16) = 0.66 m. v = fλ = 512 × 0.66 = 337.9 m/s.',
      },
      {
        id: '2-2-6-q5',
        question: 'Which set of harmonics can be produced inside an air pipe CLOSED at one end?',
        options: ['f₀, 2f₀, 3f₀, 4f₀', 'f₀, 3f₀, 5f₀, 7f₀', '2f₀, 4f₀, 6f₀', 'f₀, 2f₀, 4f₀'],
        correctIndex: 1,
        explanation: 'A closed end forces a node while open end forces an antinode, permitting only odd harmonics.',
      },
      {
        id: '2-2-6-q6',
        question: 'If the tension on a stretched guitar string is increased to 4 times its original value (at constant length), its fundamental frequency will:',
        options: ['Halve', 'Stay constant', 'Double', 'Quadruple'],
        correctIndex: 2,
        explanation: 'Since f ∝ √T, multiplying tension T by 4 multiplies frequency by √4 = 2.',
      },
      {
        id: '2-2-6-q7',
        question: 'If atmospheric air pressure suddenly rises from 750 mmHg to 770 mmHg while temperature remains constant, the speed of sound in air:',
        options: ['Increases slightly', 'Decreases slightly', 'Remains unchanged', 'Doubles'],
        correctIndex: 2,
        explanation: 'P/ρ stays constant for an ideal gas at constant temperature, so pressure variations alone do not alter sound speed.',
      },
      {
        id: '2-2-6-q8',
        question: 'Two tuning forks of frequencies 256 Hz and 260 Hz are sounded together. How many beats are heard per second?',
        options: ['2 beats/s', '4 beats/s', '258 beats/s', '516 beats/s'],
        correctIndex: 1,
        explanation: 'Beat frequency = |f₁ − f₂| = |260 − 256| = 4 Hz (4 beats/s).',
      },
    ],
  },
];
