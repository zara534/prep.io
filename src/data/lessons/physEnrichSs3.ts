import { LessonEnrichment } from './chemEnrichSs1';

export const PHYS_ENRICH_SS3: Record<string, LessonEnrichment> = {
  '2-3-0': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Electricity Bill (kWh), Resistivity & Internal Resistance',
        paragraphs: [
          'Electricity companies bill ENERGY in kilowatt-hours (kWh), NEVER Power (kW)! Multiply total kW × hours used × tariff per unit. For cells, remember terminal p.d. V = E − Ir drops whenever current flows!',
        ],
        equation: 'R = ρL / A   |   E = I(R + r)   |   Energy (kWh) = Power (kW) × Time (h)',
        callout: {
          kind: 'example',
          title: 'Worked Home Electricity Cost & Cell EMF Problems',
          body: 'Billing: Four 60 W bulbs + one 1,000 W iron run 5 hours/day for 30 days at ₦70/kWh.\nTotal kW = (240 + 1000) ÷ 1000 = 1.24 kW → Units = 1.24 × 5 × 30 = 186 kWh → Cost = 186 × 70 = ₦13,020!\nInternal Resistance: A 1.5 V cell (r = 0.5 Ω) drives a 2.5 Ω resistor. I = E/(R+r) = 1.5 ÷ 3.0 = 0.5 A; terminal V = IR = 1.25 V (lost volts = 0.25 V)!',
        },
      },
    ],
  },
  '2-3-1': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Series-Parallel Resistor Network & Galvanometer Conversion',
        paragraphs: [
          'To convert a sensitive galvanometer (full-scale current I_g, resistance R_g) into an AMMETER, attach a tiny parallel SHUNT resistor; to make a VOLTMETER, attach a huge series MULTIPLIER resistor!',
        ],
        equation: 'Shunt (Ammeter): R_s = (I_g·R_g) / (I − I_g)   |   Multiplier (Voltmeter): R_m = (V / I_g) − R_g',
        callout: {
          kind: 'example',
          title: 'Worked Galvanometer-to-Voltmeter & Shunt Problem',
          body: 'A galvanometer has R_g = 20 Ω and f.s.d. I_g = 0.01 A (10 mA).\n• As 0–10 V Voltmeter: R_m = (10 ÷ 0.01) − 20 = 1000 − 20 = 980 Ω in SERIES!\n• As 0–2 A Ammeter: R_s = (0.01 × 20) ÷ (2 − 0.01) = 0.20 ÷ 1.99 ≈ 0.10 Ω in PARALLEL!',
        },
      },
    ],
  },
  '2-3-2': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Magnetic Force on Wire & Moving Charge (F = BIL / Bqv)',
        paragraphs: [
          'Remember Fleming’s LEFT-hand rule predicts Motor Force direction on a current-carrying wire, while RIGHT-hand rule predicts Generator Induced Current! Force is maximum at 90° and ZERO when moving parallel to field lines (sin 0° = 0).',
        ],
        equation: 'F = BIL sin θ   |   F = Bqv sin θ   |   Circular Radius in B-field: r = mv / (Bq)',
        callout: {
          kind: 'example',
          title: 'Worked Magnetic Force Problem',
          body: 'Problem: A 0.40 m straight wire carrying 5.0 A lies perpendicular (90°) inside a 0.25 T magnetic field. Find force F.\nF = B × I × L × sin 90° = 0.25 × 5.0 × 0.40 × 1 = 0.50 N!',
        },
      },
    ],
  },
  '2-3-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Transformer Efficiency & High-Voltage Power-Loss Calculation',
        paragraphs: [
          'Why does the national grid step UP voltage before transmitting electricity across states? Because Power Loss = I²R! Raising voltage by 10× cuts current by 10× and slashes cable heat loss by 100× (10²)!',
        ],
        equation: 'Vs / Vp = Ns / Np   |   η = (Vs·Is) / (Vp·Ip) × 100%   |   Line Loss: P_loss = I²R_cable',
        callout: {
          kind: 'example',
          title: 'Worked Non-Ideal Transformer Problem',
          body: 'Problem: A step-down transformer (N_p = 1,000, N_s = 100) draws 2.0 A from 240 V mains. If efficiency is 80%, find secondary voltage V_s and secondary current I_s.\nStep 1: V_s = V_p × (N_s ÷ N_p) = 240 × (100 ÷ 1,000) = 24 V.\nStep 2: P_in = 240 × 2.0 = 480 W → P_out = 0.80 × 480 = 384 W.\nStep 3: I_s = P_out ÷ V_s = 384 ÷ 24 = 16.0 A!',
        },
      },
    ],
  },
  '2-3-4': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked RLC Impedance, Phase Angle & Resonant Frequency',
        paragraphs: [
          'In an A.C. series RLC circuit, maximum current occurs at RESONANCE when inductive reactance equals capacitive reactance (X_L = X_C), reducing total impedance Z purely to resistance R!',
        ],
        equation: 'X_L = 2πfL   |   X_C = 1/(2πfC)   |   Z = √[R² + (X_L − X_C)²]   |   f₀ = 1 / [2π√(LC)]',
        callout: {
          kind: 'example',
          title: 'Worked Series RLC Impedance & Current Problem',
          body: 'Given: R = 30 Ω, X_L = 90 Ω, X_C = 50 Ω connected to V_rms = 100 V.\nStep 1 (Net reactance): X_L − X_C = 90 − 50 = 40 Ω.\nStep 2 (Impedance): Z = √(30² + 40²) = √2,500 = 50 Ω (3-4-5 triangle!).\nStep 3 (RMS Current): I_rms = V_rms ÷ Z = 100 ÷ 50 = 2.0 A! (Peak current I₀ = √2 × 2.0 = 2.83 A.)',
        },
      },
    ],
  },
  '2-3-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Bohr Hydrogen Transitions & X-Ray Minimum Wavelength',
        paragraphs: [
          'When an electron drops from a higher shell E₂ down to E₁, it emits a single photon whose energy equals E₂ − E₁. In an X-ray tube, accelerating voltage V sets the maximum photon energy eV = hc / λ_min!',
        ],
        equation: 'ΔE = E₂ − E₁ = hf = hc / λ   |   1 eV = 1.6 × 10⁻¹⁹ J   |   λ_min = hc / (eV)',
        callout: {
          kind: 'example',
          title: 'Worked Energy-Level Photon Problem',
          body: 'Problem: An electron drops from −3.4 eV (n = 2) to −13.6 eV (n = 1) in Hydrogen. Find photon energy in Joules and frequency (h = 6.6 × 10⁻³⁴ J·s).\nΔE = (−3.4) − (−13.6) = 10.2 eV → 10.2 × 1.6 × 10⁻¹⁹ = 1.632 × 10⁻¹⁸ J.\nf = ΔE ÷ h = 1.632×10⁻¹⁸ ÷ 6.6×10⁻³⁴ ≈ 2.47 × 10¹⁵ Hz (Ultraviolet!).',
        },
      },
    ],
  },
  '2-3-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Half-Life, Mass Defect (E = mc²) & Decay Balancing',
        paragraphs: [
          'Always balance both MASS number (top A) and ATOMIC number (bottom Z) on both sides of a nuclear equation! Alpha (⁴₂He) drops A by 4, Z by 2; Beta (⁰₋₁e) leaves A unchanged and RAISES Z by 1!',
        ],
        equation: 'N = N₀ · (½)ⁿ  (where n = t / T½)   |   T½ = ln 2 / λ = 0.693 / λ   |   E = Δm·c²',
        callout: {
          kind: 'example',
          title: 'Worked Radioactive Half-Life Problem',
          body: 'Problem: A sample has activity 800 counts/min and half-life 4 days. (a) What activity remains after 12 days? (b) What fraction has DECAYED?\nStep 1 (Half-lives): n = 12 ÷ 4 = 3.\nStep 2 (Remaining): N = 800 × (½)³ = 800 ÷ 8 = 100 counts/min (1/8 left).\nStep 3 (Fraction DECAYED!): 1 − 1/8 = 7/8 decayed! (Never confuse remaining vs. decayed!)',
        },
      },
    ],
  },
  '2-3-7': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Photoelectric Stopping Potential & de Broglie Wavelength',
        paragraphs: [
          'Remember Einstein’s threshold frequency f₀ = Φ / h: increasing light INTENSITY only increases photoelectron CURRENT (more electrons per second), NOT their maximum kinetic energy! Only HIGHER frequency raises KE_max.',
        ],
        equation: 'hf = Φ + KE_max = hf₀ + eV_s   |   de Broglie: λ = h / p = h / (mv)',
        callout: {
          kind: 'example',
          title: 'Worked Photoelectric & de Broglie Problems',
          body: 'Photoelectric: Light of energy 4.5 eV strikes metal with work function Φ = 2.5 eV.\nKE_max = 4.5 − 2.5 = 2.0 eV → Stopping potential V_s = 2.0 V!\nde Broglie: An electron (m = 9.1 × 10⁻³¹ kg) moves at 2.0 × 10⁶ m/s (h = 6.6 × 10⁻³⁴).\nλ = h ÷ (mv) = 6.6×10⁻³⁴ ÷ (1.82×10⁻²⁴) ≈ 3.63 × 10⁻¹⁰ m (0.36 nm — X-ray scale!).',
        },
      },
    ],
  },
  '2-3-8': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Semiconductors (p-n Diode), Rectification & Logic Gate Truth Tables',
        paragraphs: [
          'Doping pure Silicon (Group IV) with Group V (Phosphorus) creates n-type (excess electrons); doping with Group III (Boron) creates p-type (excess holes). Forward bias narrows the depletion layer so current flows; reverse bias widens it to block current!',
        ],
        equation: 'Half-wave Diode: blocks negative half   |   Full-wave Bridge (4 diodes): flips both halves positive   |   β = I_C / I_B',
        table: {
          headers: ['Logic Gate / Device', 'Key Rule / Function', 'Practical Exam Example'],
          rows: [
            ['Diode Rectifier', 'Converts AC → pulsating DC (add capacitor to smooth!)', 'Phone charger brick'],
            ['Transistor (NPN/PNP)', 'Small base current I_B controls large collector current I_C', 'Amplifier / electronic switch'],
            ['AND / OR / NOT', 'AND: all 1s → 1 · OR: any 1 → 1 · NOT: inverts', 'Automated safety alarms'],
            ['NAND / NOR', 'Universal inverted AND / OR gates', 'Digital IC building blocks'],
          ],
        },
        callout: {
          kind: 'example',
          title: 'Worked Transistor Current Gain & Resistor-LED Problem',
          body: 'Gain Problem: If transistor base current I_B = 0.05 mA produces collector current I_C = 4.0 mA, find current gain β and emitter current I_E.\nβ = I_C ÷ I_B = 4.0 ÷ 0.05 = 80! And I_E = I_B + I_C = 4.05 mA!',
        },
      },
    ],
  },
};
