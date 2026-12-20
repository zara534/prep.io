import { TopicLesson } from './types';

export const PHYS_SS3_PART_1: TopicLesson[] = [
  {
    topicId: '2-3-0',
    readMinutes: 10,
    diagramId: 'ohms-circuit-lab',
    definitions: [
      {
        term: 'Electric Current (I) & Charge (Q)',
        definition:
          'Electric current is the rate of flow of electric charge past a cross-section: I = Q / t (scalar, SI unit Ampere A = C s⁻¹). Conventional current flows + to −; free electrons drift − to +.',
      },
      {
        term: 'Electromotive Force (EMF, E) vs Potential Difference (V)',
        definition:
          'EMF is the total electrical energy per coulomb supplied by a cell around the COMPLETE circuit (including inside the cell = open-circuit p.d.). Terminal p.d. V is energy converted per coulomb across the external load: E = V + Ir.',
      },
      {
        term: 'Internal Resistance (r) & Lost Volts (Ir)',
        definition:
          'Resistance offered to current inside the battery’s electrolyte/electrodes itself, causing an internal voltage drop Ir ("lost volts") whenever current flows.',
      },
    ],
    bigIdea:
      'Every battery prints "1.5 V" (its EMF)—yet as soon as you switch on a torch bulb, internal resistance eats up "lost volts" Ir so your terminal voltage drops slightly below 1.5 V!',
    sections: [
      {
        title: '1. Series vs Parallel Resistors & EMF–Internal Resistance Equation',
        paragraphs: [
          'Combine external resistors first, then add internal resistance r in series with the battery:',
        ],
        equation: 'Series: R = R₁ + R₂   |   Parallel: 1/R = 1/R₁ + 1/R₂   |   E = I(R + r) = V + Ir',
        bullets: [
          {
            label: 'Why House Lights & Sockets Are Wired in PARALLEL',
            detail: '(1) Every appliance gets full mains 220–240 V independently. (2) Switching off or burning out one bulb leaves all other rooms running! (3) Adding appliances cuts total resistance, drawing current safely per branch.',
          },
          {
            label: 'Worked Battery Internal Resistance Problem',
            detail: 'A cell of EMF E = 3.0 V and internal resistance r = 1.0 Ω connects to a 5.0 Ω resistor. Current I = E / (R + r) = 3.0 / (5.0 + 1.0) = 0.50 A. Terminal p.d. V = IR = 0.50 × 5.0 = 2.50 V; Lost volts Ir = 0.50 × 1.0 = 0.50 V!',
          },
          {
            label: 'Cells in Series vs Parallel (Identical Cells E, r)',
            detail: 'n cells in Series aiding: E_total = nE, r_total = nr. n identical cells in Parallel: E_total = E (stays equal!), r_total = r / n (huge current capacity!).',
          },
        ],
      },
      {
        title: '2. Metre Bridge, Wheatstone Bridge & Potentiometer',
        paragraphs: [
          'Precision lab circuits rely on a NULL-DEFLECTION galvanometer reading (zero current drawn, zero volt drop error!):',
        ],
        bullets: [
          {
            label: 'Wheatstone / Metre Bridge Balance Condition',
            detail: 'On a 100 cm uniform resistance wire, if balance length from zero end is L cm, then R₁ / R₂ = L / (100 − L)! (Zero current through galvanometer at balance).',
          },
          {
            label: 'Why a Potentiometer Beats a Voltmeter for Measuring EMF',
            detail: 'A potentiometer draws ZERO current from the test cell at null balance, measuring true open-circuit EMF directly without "lost volts" (E₁ / E₂ = L₁ / L₂)!',
          },
        ],
      },
      {
        title: '3. Electrical Energy, Power, Mains Fuse & kWh Billing',
        paragraphs: [
          'Remember how mains safety wires connect (3-pin plug): LIVE wire = Brown (240 V AC, fuse & switch ALWAYS go on LIVE wire!), NEUTRAL = Blue (0 V return), EARTH = Green/Yellow (safety path grounding metal kettle casings so users aren’t electrocuted!).',
        ],
        equation: 'Energy E = IVt = I²Rt = V²t/R   |   Power P = IV = I²R = V²/R   |   Cost = Power(kW) × Time(h) × Tariff',
        callout: {
          kind: 'example',
          title: 'Worked NEPA/Electricity Bill & Fuse Selection',
          body: 'A 2.0 kW electric kettle runs 30 minutes daily for 10 days at ₦60/kWh. Total hours = 0.5 × 10 = 5.0 h → Energy = 2.0 × 5.0 = 10 kWh → Cost = 10 × ₦60 = ₦600! And for 240 V supply, kettle current I = P/V = 2,000 / 240 = 8.33 A → pick a 10 A (or 13 A) fuse, NEVER a 5 A fuse!',
        },
      },
    ],
    examTraps: [
      'A fuse and wall switch MUST always be wired on the LIVE (brown) wire—putting a switch on Neutral leaves the appliance live at 240 V even when turned off!',
      'Maximum power is transferred from a cell to an external load resistor R when R = r (load matches internal resistance!).',
      'Connecting n identical 1.5 V cells in PARALLEL still gives only 1.5 V total EMF—it simply cuts internal resistance to r/n.',
    ],
    recap: [
      'I = Q/t; E = V + Ir = I(R + r), where Ir is lost volts inside the cell.',
      'Household sockets run in parallel so each gets full mains voltage independently.',
      'Metre bridge balance: R₁/R₂ = L/(100 − L); Potentiometer compares EMFs cleanly at zero current.',
      'P = IV = I²R = V²/R; 1 kWh = 3.6 MJ; fuses go strictly on the Live wire.',
    ],
    quiz: [
      {
        id: '2-3-0-q1',
        question: 'A battery of EMF 12 V and internal resistance 2.0 Ω is connected across an external 4.0 Ω resistor. What is the terminal potential difference?',
        options: ['4.0 V', '6.0 V', '8.0 V', '10.0 V'],
        correctIndex: 2,
        explanation: 'I = 12 / (4 + 2) = 2.0 A. Terminal p.d. V = IR = 2.0 × 4.0 = 8.0 V (or 12 − 2×2 = 8.0 V).',
      },
      {
        id: '2-3-0-q2',
        question: 'Why does a potentiometer measure the EMF of a cell more accurately than an ordinary moving-coil voltmeter?',
        options: [
          'It has a bigger magnet',
          'At the balance point it draws zero current from the cell, avoiding internal "lost volts"',
          'It steps up voltage with a transformer',
          'It converts AC to DC',
        ],
        correctIndex: 1,
        explanation: 'Drawing zero current makes Ir = 0 so terminal p.d. equals exact EMF.',
      },
      {
        id: '2-3-0-q3',
        question: 'Calculate the equivalent resistance of a 6 Ω and a 3 Ω resistor connected in PARALLEL.',
        options: ['2.0 Ω', '4.5 Ω', '9.0 Ω', '18.0 Ω'],
        correctIndex: 0,
        explanation: '1/R = 1/6 + 1/3 = 3/6 = 1/2 → R = 2.0 Ω.',
      },
      {
        id: '2-3-0-q4',
        question: 'In a balanced metre bridge, an unknown resistor X balances a standard 12 Ω resistor at L = 40 cm from the X end. Find X.',
        options: ['6.0 Ω', '8.0 Ω', '12.0 Ω', '18.0 Ω'],
        correctIndex: 1,
        explanation: 'X / 12 = 40 / (100 − 40) = 40 / 60 = 2/3 → X = 8.0 Ω.',
      },
      {
        id: '2-3-0-q5',
        question: 'On which wire in a domestic 240 V mains circuit MUST a fuse and single-pole wall switch always be connected?',
        options: ['Earth wire', 'Neutral wire', 'Live wire', 'Any of the three'],
        correctIndex: 2,
        explanation: 'Placing fuses and switches on the Live wire disconnects high voltage completely when off or blown.',
      },
      {
        id: '2-3-0-q6',
        question: 'A 1,200 W electric pressing iron runs on a 240 V supply. Which fuse rating is most suitable?',
        options: ['3 A', '5 A', '10 A', '30 A'],
        correctIndex: 2,
        explanation: 'Operating current I = P/V = 1,200 / 240 = 5.0 A; a 5 A fuse may blow on startup surge, so pick the next step up (10 A, not overly huge 30 A).',
      },
      {
        id: '2-3-0-q7',
        question: 'Four 100 W lamps stay switched on for 5 hours. How many kilowatt-hours (kWh) of energy do they consume?',
        options: ['0.5 kWh', '2.0 kWh', '5.0 kWh', '2,000 kWh'],
        correctIndex: 1,
        explanation: 'Total Power = 4 × 100 W = 400 W = 0.4 kW. Energy = 0.4 kW × 5 h = 2.0 kWh.',
      },
      {
        id: '2-3-0-q8',
        question: 'Under what condition does a cell of fixed EMF and internal resistance r deliver MAXIMUM power to a variable external resistor R?',
        options: ['When R = 0', 'When R = r', 'When R = 2r', 'When R is infinite'],
        correctIndex: 1,
        explanation: 'Maximum power transfer theorem states load resistance equals source internal resistance (R = r).',
      },
    ],
  },
  {
    topicId: '2-3-1',
    readMinutes: 9,
    diagramId: 'ohms-circuit-lab',
    definitions: [
      {
        term: 'Ohm’s Law',
        definition:
          'Provided temperature and other physical conditions remain constant, the current flowing through a metallic conductor is directly proportional to the potential difference across its ends: V = IR.',
      },
      {
        term: 'Ohmic vs Non-Ohmic Conductors',
        definition:
          'Ohmic conductors (copper, constantan, nichrome at fixed T) yield a straight I–V graph through the origin; Non-ohmic conductors (filament bulb, semiconductor diode, thermistor, neon gas tube) have curved or asymmetrical I–V graphs.',
      },
      {
        term: 'Electrical Resistivity (ρ) & Conductivity (σ)',
        definition:
          'Resistance of a uniform wire is R = ρL / A, where resistivity ρ = RA / L (unit Ω·m) depends ONLY on material and temperature—never on length or thickness. Conductivity σ = 1 / ρ.',
      },
    ],
    bigIdea:
      'Thick copper cables carry huge currents with low resistance (R = ρL/A), while tiny high-resistance galvanometers can be turned into Ammeters (low parallel SHUNT) or Voltmeters (high series MULTIPLIER) using Ohm’s Law!',
    sections: [
      {
        title: '1. Ohm’s Law, Non-Ohmic I–V Curves & Temperature Effect',
        paragraphs: [
          'Examine the I–V curve (I on vertical axis, V on horizontal axis → slope = 1/R; if V is vertical, slope = R!):',
        ],
        bullets: [
          {
            label: 'Filament Lamp vs Junction Diode vs Thermistor (NTC)',
            detail: 'Filament bulb: curves shallower at high V because hot tungsten atoms vibrate violently, INCREASING R. Junction diode: virtually zero current in reverse bias, sharp surge above ~0.7 V forward bias! Electrolytes & NTC Thermistors: DECREASE resistance when heated (negative temperature coefficient)!',
          },
        ],
      },
      {
        title: '2. Wire Resistivity Calculations (Stretching a Wire = 4× R!)',
        paragraphs: [
          'Since cylindrical cross-sectional area A = πr² = πd²/4:',
        ],
        equation: 'R = ρ L / A = 4ρL / (π d²)',
        bullets: [
          {
            label: 'Worked Stretching-a-Wire Exam Classic!',
            detail: 'If a uniform 5 Ω copper wire is drawn/stretched to DOUBLE its length (2L) keeping volume V = A·L constant: Length doubles AND Area halves → Resistance increases by 2 / (1/2) = 4 TIMES (4 × 5 = 20 Ω)!! Always check whether wire is stretched (volume fixed → R ∝ L²) or just a second piece of same thickness (R ∝ L)!',
          },
          {
            label: 'Worked Resistivity Problem',
            detail: 'A 2.0 m wire of cross-section 1.0 × 10⁻⁶ m² has resistance 0.80 Ω. ρ = RA / L = (0.80 × 10⁻⁶) / 2.0 = 4.0 × 10⁻⁷ Ω·m.',
          },
        ],
      },
      {
        title: '3. Converting a Galvanometer into an Ammeter vs a Voltmeter',
        paragraphs: [
          'A sensitive moving-coil galvanometer (max safe current Ig, internal coil resistance Rg) is transformed into lab meters with one resistor:',
        ],
        table: {
          headers: ['Converted Meter', 'How Connected in Circuit', 'Resistor Required & Formula'],
          rows: [
            ['AMMETER (measures big I)', 'Connected IN SERIES (needs ~zero R)', 'Connect a TINY resistance SHUNT (Rs) IN PARALLEL: Ig·Rg = (I − Ig)·Rs → Rs = IgRg / (I − Ig)'],
            ['VOLTMETER (measures big V)', 'Connected IN PARALLEL (needs ~infinite R)', 'Connect a HUGE resistance MULTIPLIER (Rm) IN SERIES: V = Ig(Rg + Rm) → Rm = (V/Ig) − Rg'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Ammeter Shunt & Voltmeter Multiplier',
          body: 'Galvanometer coil has Rg = 10 Ω and full-scale current Ig = 0.01 A (10 mA). (a) Convert to 0–1 A Ammeter: Shunt Rs = (0.01 × 10) / (1 − 0.01) = 0.1 / 0.99 ≈ 0.101 Ω in PARALLEL! (b) Convert to 0–5 V Voltmeter: Multiplier Rm = (5 / 0.01) − 10 = 500 − 10 = 490 Ω in SERIES!',
        },
      },
    ],
    examTraps: [
      'Resistivity ρ does NOT change when you cut, stretch, or thicken a wire—ρ depends ONLY on material & temperature!',
      'Stretching a wire to twice its length quadruples R (L doubles, A halves → R × 4).',
      'Ammeter uses a LOW parallel Shunt (and is wired in SERIES); Voltmeter uses a HIGH series Multiplier (and is wired in PARALLEL).',
    ],
    recap: [
      'Ohm’s law: V = IR holds at constant temperature for ohmic metals.',
      'Metals rise in resistance when heated; electrolytes & semiconductors drop in resistance when heated.',
      'R = ρL/A; stretching a wire multiplies R by (L₂/L₁)².',
      'Shunt (parallel, low Ω) creates an Ammeter; Multiplier (series, high Ω) creates a Voltmeter.',
    ],
    quiz: [
      {
        id: '2-3-1-q1',
        question: 'Which factor does NOT affect the electrical resistivity ρ of a copper wire?',
        options: ['Material purity', 'Temperature', 'Length and thickness of the wire', 'Crystal lattice strain'],
        correctIndex: 2,
        explanation: 'Resistivity ρ is an intrinsic material constant at fixed temperature—changing L or A alters Resistance R, not ρ.',
      },
      {
        id: '2-3-1-q2',
        question: 'A 4.0 Ω metal wire is stretched uniformly until its length becomes 3 times longer (volume stays constant). What is its new resistance?',
        options: ['12 Ω', '24 Ω', '36 Ω', '4/9 Ω'],
        correctIndex: 2,
        explanation: 'Tripling length shrinks cross-section area to 1/3, so R scales by 3 ÷ (1/3) = 9 → 9 × 4.0 = 36 Ω.',
      },
      {
        id: '2-3-1-q3',
        question: 'How is a moving-coil galvanometer converted into a Voltmeter capable of reading higher voltages?',
        options: [
          'Connect a low-resistance shunt in parallel',
          'Connect a high-resistance multiplier in series',
          'Connect a capacitor in series',
          'Connect a low resistance in series',
        ],
        correctIndex: 1,
        explanation: 'A large series multiplier drops the excess voltage so the meter draws negligible current.',
      },
      {
        id: '2-3-1-q4',
        question: 'A galvanometer of resistance 20 Ω gives full-scale deflection for 5 mA (0.005 A). Find the series multiplier needed to measure up to 10 V.',
        options: ['1,980 Ω', '2,000 Ω', '2,020 Ω', '100 Ω'],
        correctIndex: 0,
        explanation: 'Rm = (V / Ig) − Rg = (10 / 0.005) − 20 = 2,000 − 20 = 1,980 Ω.',
      },
      {
        id: '2-3-1-q5',
        question: 'Which conductor does NOT obey Ohm’s law?',
        options: ['Constantan wire at 25°C', 'Copper strip in an ice bath', 'Semiconductor p-n junction diode', 'Eureka resistor at fixed temperature'],
        correctIndex: 2,
        explanation: 'A diode conducts strongly in forward bias and almost zero in reverse bias—strongly non-ohmic.',
      },
      {
        id: '2-3-1-q6',
        question: 'Why does the resistance of an incandescent tungsten lamp bulb increase sharply as voltage rises?',
        options: [
          'Length shrinks when hot',
          'Rising temperature intensifies lattice vibrations that scatter flowing electrons',
          'Resistivity drops to zero',
          'Air enters the glass bulb',
        ],
        correctIndex: 1,
        explanation: 'Hotter metal ions vibrate with greater amplitude, increasing electron collisions (higher resistance).',
      },
      {
        id: '2-3-1-q7',
        question: 'Two wires X and Y of the same material and equal length have diameters in the ratio 1 : 2. What is the ratio of their resistances Rx : Ry?',
        options: ['1 : 2', '2 : 1', '1 : 4', '4 : 1'],
        correctIndex: 3,
        explanation: 'R ∝ 1/A ∝ 1/d². Halving diameter makes area 1/4, giving 4× resistance → Rx : Ry = 4 : 1.',
      },
      {
        id: '2-3-1-q8',
        question: 'How should an ideal Ammeter and Voltmeter be connected to measure current through and p.d. across a lamp?',
        options: [
          'Both in series',
          'Both in parallel',
          'Ammeter in series with lamp, Voltmeter in parallel across lamp',
          'Ammeter in parallel, Voltmeter in series',
        ],
        correctIndex: 2,
        explanation: 'Ammeter goes in series to carry full current; Voltmeter goes in parallel to read p.d. between the lamp terminals.',
      },
    ],
  },
  {
    topicId: '2-3-2',
    readMinutes: 10,
    definitions: [
      {
        term: 'Ferromagnetic Materials & Magnetic Domains',
        definition:
          'Materials strongly attracted by magnets (Iron, Steel, Nickel, Cobalt) composed of microscopic magnetic regions (domains) that align when magnetised.',
      },
      {
        term: 'Soft Iron vs Hard Steel',
        definition:
          'Soft iron magnetises and demagnetises EASILY (used in electromagnets, electric bells, transformer cores); Steel holds magnetism PERMANENTLY (used in bar magnets and compass needles).',
      },
      {
        term: 'Angle of Declination & Angle of Dip (Inclination)',
        definition:
          'Declination is the horizontal angle between Geographic North and Magnetic North; Angle of Dip is the angle Earth’s magnetic field makes with the horizontal (0° at magnetic equator, 90° at magnetic poles!).',
      },
      {
        term: 'Motor Effect & Fleming’s Left-Hand Rule',
        definition:
          'A current-carrying wire perpendicular to a magnetic field B experiences force F = B I L sin θ. Thumb = Motion/Force, First finger = Field (N→S), seCond finger = Current (+→−).',
      },
    ],
    bigIdea:
      'Currents and magnets are two sides of one phenomenon: electricity builds temporary Soft-Iron electromagnets in doorbells and scrapyard cranes—and when a current wire sits inside a magnet, it pushes to spin electric motors!',
    sections: [
      {
        title: '1. Magnetisation, Demagnetisation & Earth’s Magnetism',
        paragraphs: [
          'Remember: REPULSION is the ONLY sure test of a permanent magnet (a soft-iron nail attracts both N and S poles, never repels!).',
        ],
        bullets: [
          {
            label: 'How to Magnetise & Demagnetise Steel',
            detail: 'Magnetise: Electrical DC solenoid method (strongest! Right-Hand Grip rule gives N pole), Single/Divided touch stroking. Demagnetise: Place inside an AC solenoid and slowly withdraw it facing East–West; OR heat above Curie temperature; OR hammer while aligned East–West!',
          },
          {
            label: 'Storing Magnets Safely with Soft-Iron Keepers',
            detail: 'Lay bar magnets in pairs with OPPOSITE poles adjacent and bridge ends with soft-iron keepers to complete closed magnetic flux loops and prevent self-demagnetisation.',
          },
          {
            label: 'Earth’s Magnetic Elements (BH, BV & Dip δ)',
            detail: 'At any location, Horizontal component BH = B cos δ and Vertical component BV = B sin δ, so tan δ = BV / BH. At Magnetic Equator, dip δ = 0° (needle flat); at Magnetic Poles, dip δ = 90° (needle vertical!).',
          },
        ],
      },
      {
        title: '2. Magnetic Force on Wires & Moving Charges (Lorentz Force)',
        paragraphs: [
          'Use Fleming’s LEFT-Hand Rule for MOTORS (Force produced by Current in a Field):',
        ],
        equation: 'Wire: F = B I L sin θ   |   Moving Charge q: F = q v B sin θ   (Two parallel same-direction currents ATTRACT!)',
        bullets: [
          {
            label: 'Zero Force When Parallel (θ = 0° or 180°)',
            detail: 'A wire carrying current parallel to magnetic field lines experiences ZERO magnetic force (sin 0° = 0). Maximum force occurs at 90°.',
          },
          {
            label: 'Worked Lorentz Force Calculation',
            detail: 'A 0.40 m conductor carrying 5.0 A lies perpendicular (90°) to a 0.25 T magnetic field. Force F = BIL = 0.25 × 5.0 × 0.40 = 0.50 N!',
          },
        ],
      },
      {
        title: '3. The D.C. Electric Motor & Moving-Coil Galvanometer',
        paragraphs: [
          'Inside a DC Electric Motor, a Split-Ring Commutator reverses current direction in the armature coil every half-turn (180°), ensuring the couple keeps spinning smoothly in ONE continuous direction!',
          'A Moving-Coil Galvanometer adds a cylindrical soft-iron core + curved radial poles (uniform torque θ ∝ I!) and hairsprings to give controlling torque.',
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Two Parallel Currents Attract—Opposite Currents Repel!',
          body: 'Unlike electric charges (like repels), two parallel wires carrying currents in the SAME direction ATTRACT each other! Currents in OPPOSITE directions REPEL!',
        },
      },
    ],
    examTraps: [
      'Magnetisation uses DC in a solenoid; Demagnetisation uses AC in a solenoid (slowly withdrawing East–West)!',
      'Repulsion—NEVER attraction—proves an iron bar is already a magnet.',
      'Fleming’s LEFT-Hand Rule is for MOTORS (electric input → force output); Fleming’s RIGHT-Hand Rule is for GENERATORS (motion input → induced current).',
    ],
    recap: [
      'Soft iron = temporary electromagnets; Hard steel = permanent magnets.',
      'Demagnetise with AC solenoid withdrawal, heating past Curie point, or East–West hammering.',
      'F = BIL sin θ (wire) and F = qvB sin θ (charge); parallel currents in same direction attract.',
      'DC motors use a split-ring commutator; Earth’s dip angle δ = 0° at equator and 90° at poles.',
    ],
    quiz: [
      {
        id: '2-3-2-q1',
        question: 'Which laboratory test proves conclusively that a metal bar is a permanent magnet rather than unmagnetised iron?',
        options: [
          'It attracts iron filings',
          'Both ends attract the north pole of a compass',
          'One end strongly repels a known magnet’s north pole',
          'It points East–West',
        ],
        correctIndex: 2,
        explanation: 'Unmagnetised iron attracts both poles; only another magnet can produce magnetic repulsion.',
      },
      {
        id: '2-3-2-q2',
        question: 'Which is the fastest and cleanest laboratory method to DEMAGNETISE a bar magnet?',
        options: [
          'Pass strong DC through a coil around it',
          'Place it inside a solenoid carrying alternating current (AC) and slowly withdraw it East–West',
          'Stroke it repeatedly in one direction with another magnet',
          'Wrap it in soft iron keepers',
        ],
        correctIndex: 1,
        explanation: 'Reversing AC field scrambles magnetic domains randomly as the magnet is slowly pulled far out.',
      },
      {
        id: '2-3-2-q3',
        question: 'Why is soft iron chosen over hard steel for the core of an electromagnet or electric bell?',
        options: [
          'Soft iron stays permanently magnetised when current switches off',
          'Soft iron gains strong magnetism quickly and loses it immediately when current stops',
          'Soft iron does not conduct electricity',
          'Steel cannot be magnetised',
        ],
        correctIndex: 1,
        explanation: 'Soft iron has low retentivity/coercivity—ideal for switching electromagnets on and off rapidly.',
      },
      {
        id: '2-3-2-q4',
        question: 'A straight wire 0.50 m long carrying 4.0 A lies at 90° across a uniform 0.30 T magnetic field. Calculate the magnetic force on the wire.',
        options: ['0.15 N', '0.60 N', '1.50 N', '6.0 N'],
        correctIndex: 1,
        explanation: 'F = B I L sin 90° = 0.30 × 4.0 × 0.50 = 0.60 N.',
      },
      {
        id: '2-3-2-q5',
        question: 'What is the function of the split-ring commutator inside a simple DC electric motor?',
        options: [
          'Increases battery voltage',
          'Reverses current in the coil every half revolution so torque stays in the same rotational direction',
          'Converts AC mains to heat',
          'Stops the magnet from turning',
        ],
        correctIndex: 1,
        explanation: 'Flipping coil current each 180° keeps the side near the North pole always pushed in the same rotational sense.',
      },
      {
        id: '2-3-2-q6',
        question: 'At Earth’s magnetic poles, what is the Angle of Dip (inclination)?',
        options: ['0°', '45°', '60°', '90°'],
        correctIndex: 3,
        explanation: 'Field lines enter/exit Earth vertically at the magnetic poles, making the dip needle stand vertically at 90°.',
      },
      {
        id: '2-3-2-q7',
        question: 'Two long parallel straight wires carry equal steady currents flowing in the SAME direction. What force exists between them?',
        options: ['Zero force', 'Repulsive force', 'Attractive force', 'Vertical torque only'],
        correctIndex: 2,
        explanation: 'Parallel wires carrying currents in the same direction attract each other magnetically.',
      },
      {
        id: '2-3-2-q8',
        question: 'When using Fleming’s Left-Hand Rule for motors, what do the Thumb, First Finger, and Second Finger represent respectively?',
        options: [
          'Current, Field, Force',
          'Force/Motion, Magnetic Field, Conventional Current',
          'Field, Current, Voltage',
          'Motion, Current, Field',
        ],
        correctIndex: 1,
        explanation: 'FBI / M-F-C: Thumb = Motion/Force, First finger = Field, seCond finger = Current.',
      },
    ],
  },
  {
    topicId: '2-3-3',
    readMinutes: 10,
    definitions: [
      {
        term: 'Electromagnetic Induction',
        definition:
          'Production of an induced EMF (and current if closed) whenever the magnetic flux Φ linking a conductor or coil changes over time.',
      },
      {
        term: 'Faraday’s Law',
        definition:
          'The magnitude of induced EMF is directly proportional to the rate of change of magnetic flux linkage: E = −N (ΔΦ / Δt) = BLv (for moving rod).',
      },
      {
        term: 'Lenz’s Law',
        definition:
          'The direction of induced current is ALWAYS such as to OPPOSE the change in magnetic flux producing it (direct consequence of Conservation of Energy!).',
      },
      {
        term: 'Transformer & Eddy Currents',
        definition:
          'A static electromagnetic device using mutual induction to step AC voltage up or down; Eddy currents are swirling induced loops inside solid metal cores wasted as heat unless laminated.',
      },
    ],
    bigIdea:
      'Generators power our cities by spinning coils inside magnets (Faraday), Lenz’s law ensures you must spend mechanical work to generate electricity, and high-voltage transformers slash I²R transmission line heat losses across Nigeria!',
    sections: [
      {
        title: '1. Faraday’s Law, Lenz’s Law & A.C. vs D.C. Generators',
        paragraphs: [
          'Moving a magnet stationary inside a coil produces ZERO current—ONLY changing magnetic flux induces EMF! Push the North pole IN and the coil front becomes NORTH to push back (Lenz); pull it OUT and the front becomes SOUTH to pull it back!',
          'Generators spin coils mechanically using Fleming’s RIGHT-Hand Rule: an A.C. Generator uses TWO COMPLETE SLIP RINGS (alternating sine wave output), while a D.C. Generator swaps slip rings for a SPLIT-RING COMMUTATOR (pulsating unidirectional output).',
        ],
        equation: 'Moving rod: E = B L v   |   Flux Φ = B A cos θ   |   Induction Coil makes high-voltage sparks!',
      },
      {
        title: '2. Transformers, Efficiency & Four Core Power-Loss Remedies',
        paragraphs: [
          'Because transformers need CHANGING magnetic flux, they work ONLY on Alternating Current (AC)—connecting steady DC to a transformer primary gives zero steady secondary output and can overheat/burn the primary!',
        ],
        equation: 'Vs / Vp = Ns / Np   |   Ideal (100%): Vp Ip = Vs Is   |   Real Efficiency η = (Vs Is / Vp Ip) × 100%',
        table: {
          headers: ['Transformer Energy Loss', 'Cause', 'Engineering Remedy'],
          rows: [
            ['Eddy Current Heating', 'Swirling currents induced in solid iron block', 'Build core from thin LAMINATED soft-iron sheets insulated by varnish'],
            ['Hysteresis Loss', 'Energy wasted flipping magnetic domains 50× per sec', 'Use easily magnetised SOFT IRON core (silicon steel)'],
            ['Copper (I²R) Winding Heat', 'Electrical resistance of copper coil turns', 'Use thick low-resistance copper wire on high-current windings'],
            ['Magnetic Flux Leakage', 'Not all primary flux passes through secondary', 'Wind secondary coil tightly right over primary on a closed E-I core'],
          ],
        },
      },
      {
        title: '3. Why Grid Power Is Transmitted at High Voltage (Low Current!)',
        paragraphs: [
          'Notice power P = VI, while transmission cable heat loss is P_loss = I²R! Stepping transmission voltage UP 10× (say 33 kV → 330 kV) cuts line current I by 10×—slashing cable heat loss I²R by 10² = 100 TIMES!!',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Transformer & Transmission Loss Problem',
          body: '(a) An 80% efficient transformer steps 240 V down to 12 V feeding a 24 W lamp (Is = 24/12 = 2.0 A). Output power = 24 W → Input power = 24 / 0.80 = 30 W → Primary current Ip = 30 / 240 = 0.125 A! (b) Sending 100 kW over 2 Ω cables at 10 kV: I = 10 A → I²R loss = 10² × 2 = 200 W (only 0.2%!).',
        },
      },
    ],
    examTraps: [
      'A transformer ONLY steps AC (never steady DC)!',
      'Lenz’s law is fundamentally an expression of Conservation of Energy.',
      'Step-up transformers have Ns > Np (more secondary turns) and step-up voltage, which AUTOMATICALLY steps current DOWN (Is < Ip)!',
    ],
    recap: [
      'Induced EMF exists ONLY while magnetic flux links are changing (Faraday’s Law).',
      'Lenz’s law: induced current opposes the motion/change producing it (Energy conservation).',
      'AC generators use Slip Rings; DC generators use a Split-Ring Commutator.',
      'Transformers: Vs/Vp = Ns/Np; laminate cores to cut Eddy currents; use high grid voltage to slash I²R cable losses.',
    ],
    quiz: [
      {
        id: '2-3-3-q1',
        question: 'Which physical conservation principle is directly responsible for Lenz’s law?',
        options: [
          'Conservation of charge',
          'Conservation of mass',
          'Conservation of energy',
          'Conservation of volume',
        ],
        correctIndex: 2,
        explanation: 'Work must be exerted against the opposing magnetic force so mechanical energy converts cleanly into electrical energy.',
      },
      {
        id: '2-3-3-q2',
        question: 'Why are transformer iron cores built from thin insulated laminated sheets instead of one solid iron block?',
        options: [
          'To make the transformer lighter for transport',
          'To break up circulating Eddy currents and reduce core heat loss',
          'To convert AC into DC',
          'To increase magnetic hysteresis',
        ],
        correctIndex: 1,
        explanation: 'Insulating varnish layers block wide circular Eddy current loops, slashing I²R heat loss in the core.',
      },
      {
        id: '2-3-3-q3',
        question: 'An ideal transformer has 500 primary turns connected to 240 V AC and 50 secondary turns. What is the secondary voltage?',
        options: ['12 V', '24 V', '48 V', '2,400 V'],
        correctIndex: 1,
        explanation: 'Vs = Vp × (Ns/Np) = 240 × (50 / 500) = 24 V.',
      },
      {
        id: '2-3-3-q4',
        question: 'What happens if you connect the primary coil of a step-up transformer across a steady 12 V DC car battery?',
        options: [
          'It steps up steadily to 120 V DC',
          'Zero steady voltage appears at the secondary once current becomes constant',
          'Frequency doubles to 100 Hz',
          'The secondary melts from extra flux',
        ],
        correctIndex: 1,
        explanation: 'Transformers require changing magnetic flux (ΔΦ/Δt ≠ 0); steady DC produces constant flux and zero steady secondary EMF.',
      },
      {
        id: '2-3-3-q5',
        question: 'Why does the national power grid step voltage up to 330 kV before transmitting power over long overhead cables?',
        options: [
          'To raise cable resistance',
          'Higher voltage lowers line current I, drastically reducing I²R heat loss along the cables',
          'To speed up electrons above light speed',
          'Because AC only travels above 100 kV',
        ],
        correctIndex: 1,
        explanation: 'Since P = VI and power loss = I²R, raising voltage 10× drops current 10× and cable heat loss 100×.',
      },
      {
        id: '2-3-3-q6',
        question: 'What structural part distinguishes a simple A.C. generator from a simple D.C. generator?',
        options: [
          'A.C. uses carbon brushes while D.C. does not',
          'A.C. uses two complete slip rings whereas D.C. uses a split-ring commutator',
          'A.C. has no armature coil',
          'D.C. uses a transformer instead of magnets',
        ],
        correctIndex: 1,
        explanation: 'Slip rings keep each coil end tied to its external brush, producing alternating output; split rings invert connections every half-turn.',
      },
      {
        id: '2-3-3-q7',
        question: 'A transformer of efficiency 80% steps 200 V down to deliver 40 V at 4.0 A to a heater. Calculate the primary current drawn.',
        options: ['0.64 A', '0.80 A', '1.00 A', '1.25 A'],
        correctIndex: 2,
        explanation: 'Output P = 40 × 4 = 160 W. Input P = 160 / 0.80 = 200 W. Ip = 200 / 200 = 1.00 A.',
      },
      {
        id: '2-3-3-q8',
        question: 'When the North pole of a bar magnet is pushed rapidly INTO a solenoid, the near end of the solenoid develops:',
        options: [
          'A South pole to pull it in',
          'A North pole to oppose the approaching magnet (Lenz’s law)',
          'Zero polarity',
          'Negative static electric charge only',
        ],
        correctIndex: 1,
        explanation: 'By Lenz’s law, induced current creates a North pole to repel and oppose the incoming North pole.',
      },
    ],
  },
  {
    topicId: '2-3-4',
    readMinutes: 10,
    diagramId: 'ac-impedance-lab',
    definitions: [
      {
        term: 'Peak (I₀, V₀) vs Root-Mean-Square (I_rms, V_rms)',
        definition:
          'RMS value is the steady DC current/voltage that produces the exact same heating effect per second as the alternating supply: I_rms = I₀ / √2 ≈ 0.707 I₀; V_rms = V₀ / √2.',
      },
      {
        term: 'Inductive Reactance (XL) & Capacitive Reactance (XC)',
        definition:
          'Opposition to AC (in Ohms Ω) from an inductor XL = 2πfL (rises with frequency!) and from a capacitor XC = 1 / (2πfC) (falls as frequency rises!).',
      },
      {
        term: 'Impedance (Z) & Phase Angle (φ)',
        definition:
          'Total effective opposition of a series R–L–C circuit to AC: Z = √[R² + (XL − XC)²] (in Ω), with V_rms = I_rms · Z and tan φ = (XL − XC)/R.',
      },
      {
        term: 'Resonance in Series RLC Circuits',
        definition:
          'Condition when XL = XC, making total impedance drop to its minimum value Z = R, current reach MAXIMUM, and resonance frequency f₀ = 1 / (2π√(LC)).',
      },
    ],
    bigIdea:
      'In AC circuits, inductors and capacitors don’t burn heat—they shift voltage and current out of step by 90°, until at RESONANCE (XL = XC) they cancel each other cleanly so radios tune in crystal clear!',
    sections: [
      {
        title: '1. Peak vs RMS & Frequency Behaviour of R, L, C',
        paragraphs: [
          'AC voltmeters and ammeters ALWAYS display RMS values (Nigeria’s 220–240 V AC mains has peak V₀ = 240 × √2 ≈ 339 V!). Memorise how each component behaves:',
        ],
        equation: 'I_rms = I₀ / √2   |   XL = 2πfL   |   XC = 1 / (2πfC)',
        table: {
          headers: ['Component', 'Opposition & Unit (Ω)', 'Phase Relationship ("CIVIL")', 'Average Power Dissipated'],
          rows: [
            ['Pure Resistor (R)', 'R (independent of f)', 'V and I are IN PHASE (φ = 0°)', 'P = I_rms² R (true heat!)'],
            ['Pure Inductor (L)', 'XL = 2πfL (blocks high f)', 'Voltage LEADS Current by 90° (ELI)', 'ZERO Watts (stores/returns magnetic energy)'],
            ['Pure Capacitor (C)', 'XC = 1/(2πfC) (blocks DC!)', 'Current LEADS Voltage by 90° (ICE)', 'ZERO Watts (stores/returns electric energy)'],
          ],
        },
      },
      {
        title: '2. Series RLC Impedance, Resonance & Power Factor',
        paragraphs: [
          'Because VL (90° ahead of I) and VC (90° behind I) oppose each other by 180°, they subtract before combining via Pythagoras with VR:',
        ],
        equation: 'Z = √[R² + (XL − XC)²]   |   I = V / Z   |   True Power P = I V cos φ = I²R   |   Power factor cos φ = R / Z',
        bullets: [
          {
            label: 'Resonance Frequency (Tuning Radios & TVs!)',
            detail: 'Set XL = XC → 2πf₀L = 1/(2πf₀C) → f₀ = 1 / (2π√(LC)). At resonance: Z = R (minimum), Current I is MAXIMUM, Power factor cos φ = 1, and V_L = V_C (often far larger than supply V)!',
          },
        ],
      },
      {
        title: '3. Worked Series RLC & Peak/RMS Calculation',
        paragraphs: [
          'Step cleanly through a classic WAEC numerical problem:',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Series RLC Circuit Solution',
          body: 'A series circuit has R = 30 Ω, XL = 70 Ω, and XC = 30 Ω across a 100 V_rms AC supply. (1) Net reactance = 70 − 30 = 40 Ω (inductive!). (2) Impedance Z = √(30² + 40²) = 50 Ω (3-4-5 triangle!). (3) Current I_rms = V/Z = 100/50 = 2.0 A! (4) Peak current I₀ = 2.0√2 ≈ 2.83 A! (5) True power P = I²R = 2² × 30 = 120 W (power factor cos φ = 30/50 = 0.6)!',
        },
      },
    ],
    examTraps: [
      'Pure inductors and pure capacitors consume ZERO average real power (cos 90° = 0)—ONLY resistance R dissipates real power in Watts!',
      'At f = 0 Hz (steady DC), XC → ∞ (capacitor blocks steady DC completely!) while XL = 0 (ideal inductor acts like a plain wire!).',
      'Standard wall sockets quoted at 240 V AC give the RMS voltage—multiply by √2 (≈ 339 V) for Peak!',
    ],
    recap: [
      'V_rms = V₀ / √2; standard AC meters measure RMS.',
      'XL = 2πfL (V leads I by 90°); XC = 1/(2πfC) (I leads V by 90°).',
      'Z = √[R² + (XL − XC)²]; True Power = IV cos φ where power factor cos φ = R/Z.',
      'At resonance, XL = XC, Z = R (min), current peaks, and f₀ = 1/(2π√(LC)).',
    ],
    quiz: [
      {
        id: '2-3-4-q1',
        question: 'An alternating current is given by I = 10√2 sin(100πt) A. What is the RMS value of the current and its frequency?',
        options: ['10 A, 50 Hz', '14.1 A, 50 Hz', '10 A, 100 Hz', '7.07 A, 50 Hz'],
        correctIndex: 0,
        explanation: 'Peak I₀ = 10√2 A → I_rms = I₀/√2 = 10 A. 2πf = 100π → f = 50 Hz.',
      },
      {
        id: '2-3-4-q2',
        question: 'A series RLC circuit contains R = 60 Ω, XL = 100 Ω, and XC = 20 Ω. Calculate its total impedance Z.',
        options: ['80 Ω', '100 Ω', '140 Ω', '180 Ω'],
        correctIndex: 1,
        explanation: 'Z = √[60² + (100 − 20)²] = √(60² + 80²) = √10,000 = 100 Ω.',
      },
      {
        id: '2-3-4-q3',
        question: 'At resonance in a series RLC circuit, which statement is TRUE?',
        options: [
          'Impedance is maximum and current is minimum',
          'XL = XC, impedance Z equals R (minimum), and current reaches maximum',
          'Power factor drops to zero',
          'Resistor drops zero volts',
        ],
        correctIndex: 1,
        explanation: 'At resonance reactive drops cancel (XL = XC), leaving pure resistance R and peak current.',
      },
      {
        id: '2-3-4-q4',
        question: 'In a purely CAPACITIVE A.C. circuit, what is the phase relationship between current and voltage?',
        options: [
          'Voltage leads current by 90°',
          'Current leads voltage by 90°',
          'Current and voltage are in phase',
          'Current lags voltage by 180°',
        ],
        correctIndex: 1,
        explanation: 'CIVIL / ICE: in a Capacitor, Current I leads voltage E by 90°.',
      },
      {
        id: '2-3-4-q5',
        question: 'How does the capacitive reactance XC = 1/(2πfC) change if the A.C. supply frequency f is doubled?',
        options: ['Doubles', 'Quadruples', 'Halves', 'Stays unchanged'],
        correctIndex: 2,
        explanation: 'XC is inversely proportional to frequency f, so doubling f halves XC.',
      },
      {
        id: '2-3-4-q6',
        question: 'What is the average real electrical power dissipated over a full cycle by a PURE inductor connected to an AC source?',
        options: ['IV', '½IV', 'Zero Watts', 'I²XL'],
        correctIndex: 2,
        explanation: 'With phase difference φ = 90°, power factor cos 90° = 0, so zero net real power is consumed.',
      },
      {
        id: '2-3-4-q7',
        question: 'In the RLC circuit with R = 60 Ω and total impedance Z = 100 Ω, calculate the power factor.',
        options: ['0.40', '0.60', '0.80', '1.67'],
        correctIndex: 1,
        explanation: 'Power factor cos φ = R / Z = 60 / 100 = 0.60.',
      },
      {
        id: '2-3-4-q8',
        question: 'Find the resonance frequency f₀ of a series circuit with L = 1/π H and C = 1/(100π) F (just note product LC = 1/(100π²)).',
        options: ['5.0 Hz', '10 Hz', '50 Hz', '100 Hz'],
        correctIndex: 0,
        explanation: 'f₀ = 1 / [2π √(1/(100π²))] = 1 / [2π × (1/(10π))] = 1 / (2/10) = 5.0 Hz.',
      },
    ],
  },
];
