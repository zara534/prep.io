import { TopicLesson } from './types';

export const PHYS_SS3_PART_2: TopicLesson[] = [
  {
    topicId: '2-3-5',
    readMinutes: 9,
    definitions: [
      {
        term: 'Thermionic Emission & Cathode Rays',
        definition:
          'Thermionic emission is the escape of electrons from a heated metal filament; cathode rays are streams of fast-moving electrons accelerated across a vacuum tube.',
      },
      {
        term: 'Bohr Energy Levels & Atomic Line Spectra',
        definition:
          'Electrons orbit nuclei in quantised energy levels (E₁, E₂…). Dropping from higher level E₂ to lower level E₁ emits a photon of exact frequency: hf = hc/λ = E₂ − E₁.',
      },
      {
        term: 'X-Rays',
        definition:
          'Very short-wavelength electromagnetic waves (10⁻¹¹–10⁻⁸ m) produced when high-speed electrons crash suddenly into a heavy, high-melting-point tungsten anode target inside an evacuated Coolidge X-ray tube.',
      },
    ],
    bigIdea:
      'Atoms are 99.99% empty space with a tiny heavy positive nucleus (Rutherford), neon signs glow specific colours because electrons jump discrete energy steps (Bohr), and slamming fast electrons into tungsten produces medical X-rays!',
    sections: [
      {
        title: '1. Discovery of the Atom, Cathode Rays & Millikan',
        paragraphs: [
          'Track how three historic experiments uncovered subatomic structure:',
        ],
        bullets: [
          {
            label: 'J.J. Thomson (1897 — Cathode Rays & e/m)',
            detail: 'Proved cathode rays are negatively charged particles (electrons) deflected toward the + electric plate, travel straight casting sharp Maltese-cross shadows, rotate a light paddle wheel (carry momentum!), and cause green glass fluorescence.',
          },
          {
            label: 'Millikan’s Oil-Drop Experiment',
            detail: 'Balanced tiny charged oil droplets between horizontal capacitor plates (mg = qE) to prove electric charge is QUANTIZED in whole multiples of elementary charge e = 1.6 × 10⁻¹⁹ C!',
          },
          {
            label: 'Rutherford’s Alpha-Scattering Experiment (Gold Foil)',
            detail: 'Most α-particles shot straight through gold foil undeflected (atom is mostly EMPTY SPACE!); a tiny fraction bounced backward >90° (all positive charge & nearly all mass sits inside a dense, tiny NUCLEUS!).',
          },
        ],
      },
      {
        title: '2. Bohr’s Atom, Energy-Level Jumps & Photon Calculations',
        paragraphs: [
          'Remember: ground state (n = 1, e.g. −13.6 eV in hydrogen) is lowest/most negative energy; n = ∞ (0 eV) is Ionisation (electron escapes completely!). Jumping UP absorbs exact energy; falling DOWN emits a photon of exact wavelength:',
        ],
        equation: 'ΔE = E_upper − E_lower = h f = h c / λ   (1 eV = 1.6 × 10⁻¹⁹ J; h = 6.63 × 10⁻³⁴ J·s)',
        callout: {
          kind: 'example',
          title: 'Worked Bohr Transition & X-Ray Tube Energy',
          body: '(a) An atom drops from −3.4 eV to −13.6 eV → Photon energy emitted = −3.4 − (−13.6) = 10.2 eV = 10.2 × 1.6 × 10⁻¹⁹ = 1.632 × 10⁻¹⁸ J → Frequency f = ΔE / h ≈ 2.46 × 10¹⁵ Hz (UV)! (b) In an X-ray tube running at 50 kV, max electron kinetic energy = eV = 50 keV → max X-ray frequency f_max = eV / h!',
        },
      },
      {
        title: '3. X-Ray Production, Hardness, Intensity & Uses',
        paragraphs: [
          'Know the two independent control knobs on a Coolidge X-ray tube—WAEC tests this distinction constantly!',
        ],
        table: {
          headers: ['Tube Adjustment', 'Physical Effect on X-Rays', 'What Changes?'],
          rows: [
            ['Raise Filament Heater Current', 'Boils off MORE thermionic electrons per second', 'Increases INTENSITY (brightness) of X-ray beam'],
            ['Raise Anode Accelerating Voltage (kV)', 'Accelerates each electron to HIGHER speed/energy', 'Produces HARDER (shorter λ, higher penetrating power) X-rays!'],
            ['Copper Cooling Block + Oil', 'Absorbs ~99% of electron KE wasted as heat on tungsten target', 'Prevents target meltdown'],
          ],
        },
      },
    ],
    examTraps: [
      'Raising X-ray tube VOLTAGE makes X-rays HARDER (more penetrating, shorter λ); raising FILAMENT CURRENT increases INTENSITY (quantity of photons)!',
      'X-rays are NOT deflected by electric or magnetic fields (unlike cathode rays, which ARE negative electrons!).',
      'Convert energy level drops from eV to Joules (× 1.6 × 10⁻¹⁹) BEFORE dividing by Planck’s constant h!',
    ],
    recap: [
      'Cathode rays = streams of electrons (deflected by E and B fields); X-rays = short-wavelength EM waves (undeflected).',
      'Rutherford’s gold-foil experiment revealed a tiny, dense, positively charged nucleus inside mostly empty space.',
      'Atomic transitions emit/absorb photons of energy ΔE = hf = hc/λ.',
      'Coolidge tube: filament current sets X-ray intensity; anode voltage sets X-ray hardness/penetration.',
    ],
    quiz: [
      {
        id: '2-3-5-q1',
        question: 'In Rutherford’s alpha-particle scattering experiment, why did nearly all alpha particles pass straight through thin gold foil undeflected?',
        options: [
          'Alpha particles are electrically neutral',
          'The gold atoms consist mostly of empty space around a tiny nucleus',
          'Gold has no electrons',
          'Electrons pushed them straight',
        ],
        correctIndex: 1,
        explanation: 'Only rare close encounters with the tiny dense positive nucleus caused large-angle deflections.',
      },
      {
        id: '2-3-5-q2',
        question: 'How do you produce MORE PENETRATING ("harder") X-rays from a Coolidge X-ray tube?',
        options: [
          'Increase filament heating current',
          'Increase the high accelerating potential difference (voltage) between cathode and anode',
          'Replace tungsten with plastic',
          'Let air into the tube',
        ],
        correctIndex: 1,
        explanation: 'Higher anode voltage gives electrons higher KE = eV, yielding shorter-wavelength, higher-frequency X-rays.',
      },
      {
        id: '2-3-5-q3',
        question: 'Which property clearly distinguishes X-rays from cathode rays?',
        options: [
          'Only cathode rays expose photographic film',
          'Cathode rays are deflected by magnetic and electric fields whereas X-rays are undeflected',
          'X-rays travel slower than sound',
          'Cathode rays have zero mass',
        ],
        correctIndex: 1,
        explanation: 'Cathode rays carry negative electron charge so fields bend them; X-rays are neutral EM photons.',
      },
      {
        id: '2-3-5-q4',
        question: 'An electron in an atom jumps from energy level −1.5 eV down to −5.4 eV. What is the energy of the emitted photon in Joules? (1 eV = 1.6 × 10⁻¹⁹ J)',
        options: ['3.9 × 10⁻¹⁹ J', '6.24 × 10⁻¹⁹ J', '8.64 × 10⁻¹⁹ J', '2.4 × 10⁻¹⁹ J'],
        correctIndex: 1,
        explanation: 'ΔE = −1.5 − (−5.4) = 3.9 eV = 3.9 × 1.6 × 10⁻¹⁹ = 6.24 × 10⁻¹⁹ J.',
      },
      {
        id: '2-3-5-q5',
        question: 'Whose oil-drop experiment proved that electric charge is quantised in integer multiples of e = 1.6 × 10⁻¹⁹ C?',
        options: ['Ernest Rutherford', 'Robert Millikan', 'Niels Bohr', 'Michael Faraday'],
        correctIndex: 1,
        explanation: 'Millikan measured charges on suspended oil droplets and found every value was an exact integer multiple of e.',
      },
      {
        id: '2-3-5-q6',
        question: 'Why is tungsten commonly used as the target metal inside an X-ray tube?',
        options: [
          'It is the lightest metal known',
          'It has a very high atomic number and high melting point (~3,400°C) to survive intense electron bombardment heat',
          'It is liquid at room temperature',
          'It emits alpha particles',
        ],
        correctIndex: 1,
        explanation: 'Roughly 99% of electron kinetic energy turns to heat at the target, demanding high melting point plus high Z.',
      },
      {
        id: '2-3-5-q7',
        question: 'What process releases electrons from the hot cathode filament inside a vacuum tube or oscilloscope?',
        options: ['Nuclear fission', 'Electrolysis', 'Thermionic emission', 'Refraction'],
        correctIndex: 2,
        explanation: 'Heating gives conduction electrons enough thermal energy to overcome the metal surface barrier (thermionic emission).',
      },
      {
        id: '2-3-5-q8',
        question: 'Increasing the filament current in an X-ray tube primarily increases:',
        options: [
          'The wavelength of the X-rays',
          'The intensity (number of X-ray photons emitted per second)',
          'The penetrating hardness of each photon',
          'The speed of light',
        ],
        correctIndex: 1,
        explanation: 'Hotter filament boils off more electrons per second, producing more X-ray photons (higher intensity).',
      },
    ],
  },
  {
    topicId: '2-3-6',
    readMinutes: 10,
    diagramId: 'nuclear-decay-sim',
    definitions: [
      {
        term: 'Radioactivity',
        definition:
          'The spontaneous, random disintegration of an unstable atomic nucleus accompanied by emission of Alpha (α), Beta (β), or Gamma (γ) radiation. Rate is unaffected by heat, pressure, or chemical bonding.',
      },
      {
        term: 'Half-Life (t½)',
        definition:
          'The time taken for half the radioactive nuclei (or activity) originally present in a sample to decay: N = N₀ (½)ⁿ, where n = t / t½.',
      },
      {
        term: 'Nuclear Fission vs Nuclear Fusion',
        definition:
          'Fission splits a heavy nucleus (e.g. U-235) after neutron capture into lighter nuclei + neutrons + huge energy; Fusion joins very light nuclei (e.g. Deuterium + Tritium) at extreme millions-of-degrees temperature (powers the Sun & stars!).',
      },
    ],
    bigIdea:
      'Because radioactive nuclei decay by pure chance, chemical cooking, freezing, or acid NEVER speeds them up or slows them down—making Carbon-14 a crystal-clear cosmic clock, and powering nuclear stars via E = Δmc²!',
    sections: [
      {
        title: '1. Balancing α, β⁻ and γ Nuclear Decay Equations',
        paragraphs: [
          'In EVERY nuclear equation, BOTH total Mass Number (top A) AND total Atomic Number (bottom Z) MUST balance on left and right sides:',
        ],
        equation: 'Alpha (⁴₂He): A − 4, Z − 2   |   Beta (⁰₋₁e): A unchanged, Z + 1   |   Gamma (γ): A & Z unchanged',
        bullets: [
          {
            label: 'Worked Combined Decay Equation',
            detail: '²³⁸₉₂U emits 1 alpha particle → ²³⁴₉₀Th + ⁴₂He (top 234+4=238; bottom 90+2=92!). Next, ²³⁴₉₀Th emits 1 beta particle → ²³⁴₉₁Pa + ⁰₋₁e (notice Z jumps UP by 1 because a neutron turns into a proton + electron: ¹₀n → ¹₁p + ⁰₋₁e)!',
          },
        ],
      },
      {
        title: '2. Half-Life Calculations, GM Tube & Applications',
        paragraphs: [
          'Count how many half-lives n = t / t½ have passed, then halve the activity or mass n times:',
        ],
        equation: 'N / N₀ = (½)ⁿ   where   n = Total Time (t) / Half-life (t½)',
        bullets: [
          {
            label: 'Worked Half-Life & Fraction Decayed Problem',
            detail: 'A sample has half-life 4 days and initial mass 80 g. After 12 days: n = 12 / 4 = 3 half-lives → Mass REMAINING = 80 × (½)³ = 80 / 8 = 10 g! Mass DECAYED = 80 − 10 = 70 g (7/8 decayed)! Always check whether the question asks Remaining or Decayed!',
          },
          {
            label: 'Detectors & Uses of Radioisotopes',
            detail: 'Detectors: Geiger-Müller (GM) tube, Wilson Cloud Chamber (α thick straight tracks, β thin crooked tracks), Gold-Leaf Electroscope discharge, photographic badges. Uses: Carbon-14 archaeological dating, Co-60 radiotherapy & food sterilisation, I-131 thyroid tracer, pipe-leak & paper-thickness gauges.',
          },
        ],
      },
      {
        title: '3. Einstein’s Mass–Energy Equivalence & Nuclear Reactors',
        paragraphs: [
          'Whenever fission or fusion occurs, total product mass is slightly LESS than reactant mass—that missing Mass Defect Δm transforms straight into enormous energy:',
        ],
        equation: 'ΔE = Δm c²   (c = 3.0 × 10⁸ m/s; even 1 gram lost releases 9 × 10¹³ Joules!)',
        bullets: [
          {
            label: 'Inside a Nuclear Fission Reactor',
            detail: 'Uranium-235 fuel; Moderator (graphite or heavy water D₂O) slows fast neutrons down so they split U-235 efficiently; Control rods (Boron or Cadmium) ABSORB excess neutrons to prevent runaway chain explosions; Coolant (water/liquid sodium) carries heat to steam turbines.',
          },
        ],
        callout: {
          kind: 'exam-trap',
          title: 'Remaining Fraction vs Decayed Fraction!',
          body: 'After 3 half-lives, 1/8 of the sample REMAINS undecayed, while 7/8 HAS DECAYED! And remember: heating, crushing, or dissolving a radioactive rock in acid changes its half-life by ZERO.',
        },
      },
    ],
    examTraps: [
      'Beta (β⁻) decay INCREASES atomic number Z by +1 while leaving mass number A completely UNCHANGED.',
      'Control rods (Boron/Cadmium) ABSORB neutrons; Moderators (Graphite/Heavy water) SLOW neutrons down—do not swap their roles!',
      'Read carefully whether a half-life question asks for amount REMAINING or amount DECAYED.',
    ],
    recap: [
      'Alpha = ⁴₂He (low range, high ionisation, A−4, Z−2); Beta = ⁰₋₁e (medium, Z+1); Gamma = photon (highest penetration, neutral).',
      'N = N₀(½)ⁿ where n = t / t½; radioactive decay is unaffected by temperature or chemistry.',
      'Mass defect releases energy E = Δmc² in both fission (heavy split) and fusion (light nuclei joined).',
    ],
    quiz: [
      {
        id: '2-3-6-q1',
        question: 'When ²²⁶₈₈Ra decays by emitting ONE alpha particle, what daughter nuclide is formed?',
        options: ['²²²₈₆Rn', '²²⁶₈₉Ac', '²²²₈₈Ra', '²²⁴₈₆Rn'],
        correctIndex: 0,
        explanation: 'Alpha (⁴₂He) removes 4 from mass number (226 − 4 = 222) and 2 from atomic number (88 − 2 = 86).',
      },
      {
        id: '2-3-6-q2',
        question: 'A radioactive isotope has a half-life of 6 hours. Starting with 64 g, how much mass remains undecayed after 18 hours?',
        options: ['32 g', '16 g', '8 g', '4 g'],
        correctIndex: 2,
        explanation: 'n = 18 / 6 = 3 half-lives. Remaining = 64 × (½)³ = 64 / 8 = 8 g.',
      },
      {
        id: '2-3-6-q3',
        question: 'What is the role of Boron or Cadmium CONTROL RODS inside a nuclear fission reactor?',
        options: [
          'Speed up neutrons',
          'Absorb excess neutrons to regulate the chain reaction rate',
          'Cool the outer concrete shield',
          'Provide uranium fuel',
        ],
        correctIndex: 1,
        explanation: 'Control rods absorb spare neutrons so the chain reaction stays steady or shuts down safely.',
      },
      {
        id: '2-3-6-q4',
        question: 'Which radiation is undeflected by strong electric and magnetic fields and requires thick lead shielding?',
        options: ['Alpha particles', 'Beta particles', 'Gamma rays', 'Cathode rays'],
        correctIndex: 2,
        explanation: 'Gamma rays are uncharged high-energy electromagnetic waves with huge penetrating power.',
      },
      {
        id: '2-3-6-q5',
        question: 'If a sample of radioactive Phosphorus-32 is heated to 1,000°C and reacted with chlorine, its half-life will:',
        options: ['Halve', 'Double', 'Remain completely unchanged', 'Drop to zero'],
        correctIndex: 2,
        explanation: 'Nuclear decay happens inside the nucleus and is completely unaffected by temperature, pressure, or chemical reactions.',
      },
      {
        id: '2-3-6-q6',
        question: 'During Beta (β⁻) emission from a nucleus, what happens to the Mass Number A and Atomic Number Z?',
        options: [
          'A drops by 4, Z drops by 2',
          'A stays unchanged, Z increases by 1',
          'A stays unchanged, Z drops by 1',
          'Both A and Z increase by 1',
        ],
        correctIndex: 1,
        explanation: 'A neutron transforms into a proton + emitted electron (⁰₋₁e), keeping A constant and raising Z by 1.',
      },
      {
        id: '2-3-6-q7',
        question: 'If 15/16 of a radioactive sample decays in 20 minutes, what is its half-life?',
        options: ['4 minutes', '5 minutes', '10 minutes', '15 minutes'],
        correctIndex: 1,
        explanation: 'Remaining fraction = 1 − 15/16 = 1/16 = (½)⁴ → n = 4 half-lives in 20 min → t½ = 20 / 4 = 5 minutes.',
      },
      {
        id: '2-3-6-q8',
        question: 'What energy is released when a mass defect of 1.0 × 10⁻³ kg (1 g) is completely converted in a nuclear reaction? (c = 3.0 × 10⁸ m/s)',
        options: ['3.0 × 10⁵ J', '9.0 × 10¹³ J', '9.0 × 10¹⁶ J', '3.0 × 10¹¹ J'],
        correctIndex: 1,
        explanation: 'E = Δmc² = (1.0 × 10⁻³) × (3.0 × 10⁸)² = 10⁻³ × 9 × 10¹⁶ = 9.0 × 10¹³ J.',
      },
    ],
  },
  {
    topicId: '2-3-7',
    readMinutes: 9,
    diagramId: 'quantum-photoelectric',
    definitions: [
      {
        term: 'Quantum (Photon)',
        definition:
          'A discrete packet of electromagnetic energy carrying E = hf = hc / λ, where Planck’s constant h = 6.63 × 10⁻³⁴ J·s.',
      },
      {
        term: 'Photoelectric Effect',
        definition:
          'The instantaneous ejection of electrons from a clean metal surface when illuminated by light/EM radiation of frequency ABOVE the metal’s threshold frequency f₀.',
      },
      {
        term: 'Threshold Frequency (f₀) & Work Function (Φ)',
        definition:
          'f₀ is the minimum light frequency capable of releasing electrons from a given metal; Work function Φ = hf₀ = hc/λ₀ is the minimum energy needed to free an electron from the surface.',
      },
      {
        term: 'Wave–Particle Duality (de Broglie)',
        definition:
          'Radiation behaves as waves in interference/diffraction yet as particle photons in emission/photoelectric effect; conversely, moving matter particles carry wave properties with λ = h / (mv).',
      },
    ],
    bigIdea:
      'Classical wave theory predicted dim blue light should take hours to kick out an electron, yet in real life even ultra-dim UV ejects electrons INSTANTANEOUSLY—because light arrives in energy bullets called Photons!',
    sections: [
      {
        title: '1. Einstein’s Photoelectric Equation & Stopping Potential',
        paragraphs: [
          'One photon strikes ONE electron like a single billiard ball: part Φ frees the electron, and any leftover becomes maximum electron Kinetic Energy (measured by reverse Stopping Potential Vs):',
        ],
        equation: 'h f = Φ + KE_max = h f₀ + ½ m v_max² = h f₀ + e Vs',
        bullets: [
          {
            label: 'Intensity vs Frequency (Classic WAEC Distinction!)',
            detail: 'Raising light INTENSITY (more photons/sec at same colour f > f₀) increases the PHOTOELECTRIC CURRENT (number of electrons/sec), yet leaves KE_max UNCHANGED! Only raising light FREQUENCY (shorter λ) increases KE_max and Stopping Potential Vs!',
          },
          {
            label: 'Slope of KE_max vs Frequency Graph',
            detail: 'Plotting KE_max (in Joules) against f (in Hz) gives a straight line whose gradient equals PLANCK’S CONSTANT h, x-intercept equals f₀, and y-intercept equals −Φ!',
          },
        ],
      },
      {
        title: '2. Worked Photoelectric Numerical Problem',
        paragraphs: [
          'Keep units consistent (convert eV → J or nm → m before multiplying):',
        ],
        callout: {
          kind: 'example',
          title: 'Worked Work Function & Stopping Potential Calculation',
          body: 'Light photons of energy 4.5 eV strike potassium whose work function Φ = 2.0 eV. (1) Max Kinetic Energy KE_max = 4.5 − 2.0 = 2.5 eV (= 2.5 × 1.6 × 10⁻¹⁹ = 4.0 × 10⁻¹⁹ J)! (2) Stopping potential Vs = KE_max / e = 2.5 V! (Notice how dividing eV by e gives Volts directly!).',
        },
      },
      {
        title: '3. Wave–Particle Duality & Heisenberg Uncertainty Principle',
        paragraphs: [
          'In 1924 Louis de Broglie proposed that electrons, protons, and footballs carry wavelength λ = h / p = h / (mv)—confirmed when electron beams produced diffraction rings just like X-rays (powering modern Electron Microscopes!).',
          'Werner Heisenberg showed you cannot simultaneously pinpoint a particle’s exact position AND exact momentum beyond Δx · Δp ≥ h / (4π).',
        ],
        equation: 'de Broglie wavelength λ = h / (mv)   |   Heisenberg: Δx · Δp ≥ ħ / 2',
      },
    ],
    examTraps: [
      'Brightening RED light (when f_red < f₀ for zinc) STILL ejects ZERO electrons regardless of brightness or exposure time!',
      'Increasing brightness (intensity) when f > f₀ boosts CURRENT (electrons/sec), NOT the max kinetic energy per electron.',
      'Gradient of KE_max(Joules) vs Frequency(Hz) equals Planck’s constant h = 6.63 × 10⁻³⁴ J·s for EVERY metal.',
    ],
    recap: [
      'Photon energy E = hf = hc/λ; Einstein equation: hf = Φ + ½mv_max² = Φ + eVs.',
      'Below threshold frequency f₀ (above threshold wavelength λ₀), NO photoelectrons are emitted.',
      'Frequency controls max electron KE; Intensity controls number of electrons (photocurrent).',
      'Matter waves obey de Broglie λ = h / mv; electron diffraction proves particle wave behaviour.',
    ],
    quiz: [
      {
        id: '2-3-7-q1',
        question: 'Ultraviolet light of photon energy 5.2 eV shines on a sodium surface of work function 2.3 eV. What is the maximum kinetic energy of emitted photoelectrons?',
        options: ['2.3 eV', '2.9 eV', '5.2 eV', '7.5 eV'],
        correctIndex: 1,
        explanation: 'KE_max = hf − Φ = 5.2 − 2.3 = 2.9 eV (stopping potential = 2.9 V).',
      },
      {
        id: '2-3-7-q2',
        question: 'When monochromatic light of frequency above threshold shines on a photocell, doubling the light INTENSITY will:',
        options: [
          'Double the maximum kinetic energy of each emitted electron',
          'Double the photoelectric current (number of electrons per second) while keeping KE_max unchanged',
          'Halve the work function of the metal',
          'Stop electron emission',
        ],
        correctIndex: 1,
        explanation: 'Higher intensity sends twice as many photons per second, liberating twice as many electrons with identical max energy per photon.',
      },
      {
        id: '2-3-7-q3',
        question: 'Why do bright beams of red light fail to eject any electrons from a clean zinc plate while faint ultraviolet light succeeds immediately?',
        options: [
          'Red light travels too slowly',
          'Each red photon has frequency below zinc’s threshold frequency f₀ (energy < Φ)',
          'Zinc reflects ultraviolet completely',
          'Red light has zero intensity',
        ],
        correctIndex: 1,
        explanation: 'Photoelectric emission requires individual photon energy hf ≥ Φ regardless of beam brightness.',
      },
      {
        id: '2-3-7-q4',
        question: 'What physical constant equals the gradient of a straight-line graph of Maximum Kinetic Energy (in Joules) against Incident Frequency (in Hz)?',
        options: [
          'Work function Φ',
          'Threshold frequency f₀',
          'Planck’s constant h',
          'Speed of light c',
        ],
        correctIndex: 2,
        explanation: 'From KE_max = hf − Φ (y = mx + c), the slope m equals Planck’s constant h.',
      },
      {
        id: '2-3-7-q5',
        question: 'Which experimental phenomenon directly demonstrates the WAVE nature of moving electrons (de Broglie hypothesis)?',
        options: [
          'Charging a glass rod by rubbing',
          'Electron diffraction rings produced through thin crystal foil',
          'Ohmic heating in a kettle',
          'Radioactive beta emission',
        ],
        correctIndex: 1,
        explanation: 'Diffraction and interference are signature wave behaviours exhibited by electron beams.',
      },
      {
        id: '2-3-7-q6',
        question: 'Calculate the threshold frequency f₀ of a metal whose work function Φ is 3.315 × 10⁻¹⁹ J. (h = 6.63 × 10⁻³⁴ J·s)',
        options: ['2.0 × 10¹⁴ Hz', '5.0 × 10¹⁴ Hz', '2.0 × 10¹⁵ Hz', '5.0 × 10¹⁵ Hz'],
        correctIndex: 1,
        explanation: 'f₀ = Φ / h = (3.315 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) = 0.5 × 10¹⁵ = 5.0 × 10¹⁴ Hz.',
      },
      {
        id: '2-3-7-q7',
        question: 'Which statement correctly pairs a wave-particle property of light?',
        options: [
          'Interference proves particle behaviour; photoelectric effect proves waves',
          'Diffraction and interference show wave nature; photoelectric effect and Compton scattering show particle (photon) nature',
          'Light only acts as a wave in all experiments',
          'Electrons cannot have a wavelength',
        ],
        correctIndex: 1,
        explanation: 'Light propagates like waves (diffraction/interference/polarisation) and interacts/exchanges energy as discrete photons.',
      },
      {
        id: '2-3-7-q8',
        question: 'What happens to the de Broglie wavelength λ = h/(mv) of an electron if its speed v is DOUBLED?',
        options: ['Doubles', 'Quadruples', 'Halves', 'Stays constant'],
        correctIndex: 2,
        explanation: 'λ is inversely proportional to momentum mv, so doubling v halves de Broglie wavelength λ.',
      },
    ],
  },
  {
    topicId: '2-3-8',
    readMinutes: 10,
    definitions: [
      {
        term: 'Semiconductor (Intrinsic vs Extrinsic)',
        definition:
          'A crystalline solid (Silicon, Germanium) whose electrical conductivity sits between conductors and insulators and INCREASES with temperature. Pure Si is intrinsic; doping with trace impurities creates extrinsic n-type or p-type semiconductors.',
      },
      {
        term: 'n-Type vs p-Type Doping',
        definition:
          'Doping Si (Group 14, 4 valence e⁻) with Pentavalent Group 15 donor atoms (Phosphorus/Arsenic, 5 e⁻) yields n-type (majority carriers = ELECTRONS). Doping with Trivalent Group 13 acceptor atoms (Boron/Indium, 3 e⁻) yields p-type (majority carriers = HOLES).',
      },
      {
        term: 'Rectification',
        definition:
          'Converting Alternating Current (AC) into unidirectional Direct Current (DC) using p-n junction diodes (1 diode = Half-wave; 4-diode bridge = Full-wave + smoothing capacitor).',
      },
      {
        term: 'Bipolar Transistor (NPN / PNP) & Logic Gates',
        definition:
          'Three-terminal semiconductor device (Emitter, Base, Collector) used as an electronic switch or current amplifier; Logic gates (AND, OR, NOT, NAND, NOR) process binary 0/1 voltage levels.',
      },
    ],
    bigIdea:
      'Doping tiny Silicon wafers with a pinch of Phosphorus or Boron lets a p-n diode act as a one-way valve turning wall AC into smooth DC phone charging—and stacks billions of transistor logic gates inside your phone CPU!',
    sections: [
      {
        title: '1. Band Theory, Doping & p-n Junction Diode Biasing',
        paragraphs: [
          'In conductors (metals), valence and conduction bands overlap. In insulators (diamond/glass), a huge forbidden Energy Gap blocks electrons. In semiconductors (Si, Ge), a narrow energy gap (~0.7–1.1 eV) lets heat jump electrons into conduction so Heating LOWERS semiconductor resistance!',
        ],
        table: {
          headers: ['Semiconductor Type', 'Dopant Atom (Group)', 'Majority Charge Carriers', 'Overall Net Charge of Crystal!'],
          rows: [
            ['n-Type Silicon', 'Pentavalent (P, As, Sb — 5 valence e⁻)', 'Negative ELECTRONS (e⁻)', 'ZERO (electrically NEUTRAL!)'],
            ['p-Type Silicon', 'Trivalent (B, Al, Ga, In — 3 valence e⁻)', 'Positive HOLES (h⁺)', 'ZERO (electrically NEUTRAL!)'],
          ],
        },
        bullets: [
          {
            label: 'Forward Bias vs Reverse Bias on a p-n Diode',
            detail: 'Forward Bias (p connected to +, n to −): Depletion layer SHRINKS → low resistance → conducts easily above ~0.7 V (Si)! Reverse Bias (p to −, n to +): Depletion layer WIDENS → acts as an open insulator (almost zero current)!',
          },
        ],
      },
      {
        title: '2. Rectification, Smoothing Capacitors & Transistors',
        paragraphs: [
          'Every phone charger performs three stages: Step-down transformer (240 V → ~9 V AC) → Full-wave Bridge Rectifier (4 diodes flip both negative and positive AC halves upward!) → Parallel Capacitor Filter (smooths ripples into steady DC!).',
          'For an NPN transistor in common-emitter amplification: Emitter current IE = Base current IB + Collector current IC, and Current Gain β = IC / IB (tiny base signal controls huge collector current!).',
        ],
      },
      {
        title: '3. Essential Digital Logic Gates (AND, OR, NOT, NAND, NOR)',
        paragraphs: [
          'Check truth tables cleanly (1 = HIGH / ON, 0 = LOW / OFF):',
        ],
        table: {
          headers: ['Gate', 'Logic Rule (Inputs A, B)', 'Output When (0,0), (0,1), (1,0), (1,1)'],
          rows: [
            ['NOT (Inverter)', 'Flips single input A (Ā)', '0 → 1,  1 → 0'],
            ['AND (A · B)', '1 ONLY if BOTH A and B are 1', '0, 0, 0, 1'],
            ['OR (A + B)', '1 if AT LEAST ONE input is 1', '0, 1, 1, 1'],
            ['NAND (Inverted AND)', '0 ONLY when both A and B are 1', '1, 1, 1, 0'],
            ['NOR (Inverted OR)', '1 ONLY when BOTH A and B are 0', '1, 0, 0, 0'],
          ],
        },
        callout: {
          kind: 'exam-trap',
          title: 'n-Type Is NOT Negatively Charged!',
          body: 'An n-type silicon crystal still has equal total protons and electrons—it is electrically NEUTRAL! "n" simply stands for negative majority mobile charge carriers (extra free electrons), and "p" stands for positive holes.',
        },
      },
    ],
    examTraps: [
      'Both n-type and p-type semiconductors have ZERO net electric charge (they are electrically neutral crystals!).',
      'Unlike metals, heating a pure semiconductor INCREASES its conductivity (DECREASES resistance).',
      'A diode conducts in Forward Bias (narrow depletion layer) and blocks in Reverse Bias (wide depletion layer).',
    ],
    recap: [
      'Pentavalent doping (P, As) → n-type (majority electrons); Trivalent doping (B, In) → p-type (majority holes).',
      'p-n junction diode passes current in Forward bias (p→+, n→−) and blocks in Reverse bias, enabling AC→DC rectification.',
      'Full-wave bridge uses 4 diodes + smoothing capacitor.',
      'Logic gates: AND outputs 1 only on (1,1); OR outputs 1 if any 1; NAND/NOR invert AND/OR.',
    ],
    quiz: [
      {
        id: '2-3-8-q1',
        question: 'Adding a trace amount of pentavalent Phosphorus atoms to pure Silicon produces:',
        options: [
          'A p-type semiconductor with holes as majority carriers',
          'An n-type semiconductor with electrons as majority carriers',
          'An electrical insulator',
          'A negatively charged block of silicon',
        ],
        correctIndex: 1,
        explanation: 'Pentavalent Group 15 donors provide extra mobile conduction electrons, creating an n-type semiconductor.',
      },
      {
        id: '2-3-8-q2',
        question: 'What is the net overall electrostatic charge on a piece of p-type semiconductor crystal?',
        options: ['Positive', 'Negative', 'Zero (electrically neutral)', 'Alternating'],
        correctIndex: 2,
        explanation: 'Every dopant atom enters with equal protons and electrons—the whole doped crystal stays electrically neutral.',
      },
      {
        id: '2-3-8-q3',
        question: 'How does the electrical resistance of an intrinsic semiconductor like pure Germanium change when its temperature increases?',
        options: ['Increases linearly', 'Decreases significantly', 'Remains constant', 'Becomes infinite'],
        correctIndex: 1,
        explanation: 'Thermal energy breaks more covalent bonds, liberating more electron–hole pairs and lowering resistance.',
      },
      {
        id: '2-3-8-q4',
        question: 'What happens to the depletion layer of a p-n junction diode when connected in FORWARD BIAS?',
        options: [
          'It widens and stops current',
          'It narrows sharply, allowing easy current conduction',
          'It turns into copper',
          'It melts at 1 V',
        ],
        correctIndex: 1,
        explanation: 'Forward voltage pushes majority carriers toward the junction, shrinking the barrier and allowing conduction.',
      },
      {
        id: '2-3-8-q5',
        question: 'Which circuit component is placed in parallel across the load output of a bridge rectifier to smooth pulsating DC into steady DC?',
        options: ['A second diode', 'A smoothing capacitor', 'A fuse', 'An ammeter'],
        correctIndex: 1,
        explanation: 'A large capacitor charges at waveform peaks and slowly supplies current during dips, smoothing voltage ripples.',
      },
      {
        id: '2-3-8-q6',
        question: 'Which two-input logic gate outputs 1 ONLY when BOTH inputs A and B are 0?',
        options: ['AND', 'OR', 'NAND', 'NOR'],
        correctIndex: 3,
        explanation: 'NOR inverts OR: since OR gives 0 only for (0,0), NOR gives 1 only when both inputs are 0.',
      },
      {
        id: '2-3-8-q7',
        question: 'In an NPN transistor operating properly, if Base current IB = 0.2 mA and Collector current IC = 19.8 mA, what is the Emitter current IE?',
        options: ['19.6 mA', '20.0 mA', '99 mA', '3.96 mA'],
        correctIndex: 1,
        explanation: 'Charge conservation at transistor junction: IE = IB + IC = 0.2 + 19.8 = 20.0 mA.',
      },
      {
        id: '2-3-8-q8',
        question: 'Which device converts Alternating Current (AC) into pulsating Direct Current (DC) in a power adapter?',
        options: ['Transformer', 'Rectifier (p-n junction diodes)', 'Oscillator', 'Rheostat'],
        correctIndex: 1,
        explanation: 'Diodes conduct current in only one direction, rectifying AC into unidirectional DC.',
      },
    ],
  },
];
