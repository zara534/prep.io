import { LessonEnrichment } from './chemEnrichSs1';

export const PHYS_ENRICH_SS2: Record<string, LessonEnrichment> = {
  '2-2-0': {
    extraMinutes: 4,
    sections: [
      {
        title: '4. Worked Method of Mixtures, Latent Heat & Electric Heater Problems',
        paragraphs: [
          'Whenever ice melts or water boils inside a calorimetry problem, ALWAYS split heat into separate stages: Sensible Heat (mcΔT) for temperature rise, and Latent Heat (mL) for phase change at constant temperature!',
        ],
        equation: 'Heat lost = Heat gained   |   Q = mcΔT (temp change)   |   Q = mL (phase change)   |   Pt = mcΔT',
        callout: {
          kind: 'example',
          title: 'Worked Ice-to-Boiling-Water Energy Calculation',
          body: 'Problem: Find total heat to turn 0.2 kg of ice at 0 °C into water at 50 °C (L_f = 336,000 J/kg; c_water = 4,200 J/kg·K).\nStage 1 (Melt ice at 0 °C): Q₁ = mL_f = 0.2 × 336,000 = 67,200 J.\nStage 2 (Heat water 0 → 50 °C): Q₂ = mcΔT = 0.2 × 4,200 × 50 = 42,000 J.\nTotal Heat = 67,200 + 42,000 = 109,200 J (109.2 kJ)!',
        },
      },
    ],
  },
  '2-2-1': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Uncalibrated Thermometer Linear Interpolation',
        paragraphs: [
          'An uncalibrated thermometer marks ice point (l₀ = 0 °C) and steam point (l₁₀₀ = 100 °C). Use simple linear proportion to read ANY unknown temperature θ!',
        ],
        equation: 'θ / 100 = (X_θ − X₀) / (X₁₀₀ − X₀)',
        callout: {
          kind: 'example',
          title: 'Worked Broken/Unmarked Thermometer Problem',
          body: 'Problem: A mercury thread is 4.0 cm at 0 °C, 24.0 cm at 100 °C, and 10.0 cm in warm water. Find temperature θ.\nθ = [(10.0 − 4.0) ÷ (24.0 − 4.0)] × 100 = (6.0 ÷ 20.0) × 100 = 30.0 °C!',
        },
      },
    ],
  },
  '2-2-2': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Linear, Area, Volume & Apparent Liquid Expansion',
        paragraphs: [
          'Always remember the exact geometric multiplier between expansion coefficients: Area expansivity β = 2α, Volume (cubic) expansivity γ = 3α, and Real liquid expansivity γ_real = γ_apparent + γ_container!',
        ],
        equation: 'ΔL = αL₀ΔT   |   β = 2α, γ = 3α   |   γ_real = γ_apparent + γ_vessel',
        callout: {
          kind: 'example',
          title: 'Worked Steel Rail Gap & Apparent Expansion Problems',
          body: 'Steel Rail: A 20 m steel rail (α = 1.2 × 10⁻⁵ /K) warms from 15 °C to 45 °C (ΔT = 30 K).\nΔL = 1.2×10⁻⁵ × 20 × 30 = 0.0072 m = 7.2 mm gap needed!\nLiquid in Glass: If γ_apparent = 1.5 × 10⁻⁴ /K and glass α = 9 × 10⁻⁶ /K → γ_glass = 2.7 × 10⁻⁵ /K → γ_real = 1.77 × 10⁻⁴ /K!',
        },
      },
    ],
  },
  '2-2-3': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Trapped-Air Tube & Scuba Bubble Gas Law Calculations',
        paragraphs: [
          'In WAEC Physics, rising air bubbles in deep lakes follow Boyle’s Law using ABSOLUTE pressure (P_bottom = P_atm + ρgh), and Kelvin conversion (T = °C + 273) is mandatory in Charles’ and Pressure laws!',
        ],
        equation: 'P₁V₁ / T₁ = P₂V₂ / T₂   |   Bubble at depth h: (P_atm + ρgh)V_bottom = P_atm · V_surface',
        callout: {
          kind: 'example',
          title: 'Worked Lake Bubble Expansion Problem',
          body: 'Problem: Atmospheric pressure equals 10 m of water. A bubble of volume 2.0 cm³ rises from 30 m depth to the surface at constant temperature. Find its surface volume.\nP_bottom = 10 + 30 = 40 m of water; P_surface = 10 m.\nBoyle’s Law: 40 × 2.0 = 10 × V₂ → V₂ = 8.0 cm³ (volume quadruples!).',
        },
      },
    ],
  },
  '2-2-4': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Thermal Conduction Rate & Thermos Flask Design',
        paragraphs: [
          'Rate of steady heat conduction through a wall/rod obeys Fourier’s law: thicker walls or lower k (insulators) slow heat loss, while wider area A and larger temperature gap ΔT speed heat flow!',
        ],
        equation: 'Q / t = k·A·(T₂ − T₁) / L',
        callout: {
          kind: 'example',
          title: 'How a Vacuum (Thermos) Flask Defeats ALL 3 Modes',
          body: '1) Vacuum gap between double glass walls stops Conduction & Convection (no particles!).\n2) Silvered mirrored glass walls reflect infrared heat back inside, stopping Radiation!\n3) Cork/plastic stopper stops evaporation and convection out the neck.',
        },
      },
    ],
  },
  '2-2-5': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Progressive Wave Equation & Phase Difference Problem',
        paragraphs: [
          'Read amplitude (A), angular frequency (ω = 2πf), and wave number (k = 2π/λ) straight from the progressive wave equation y = A sin(kx − ωt) or y = A sin[2π(x/λ − ft)]!',
        ],
        equation: 'v = fλ   |   y = A sin(2πft − 2πx/λ)   |   Phase diff φ = 2πΔx / λ',
        callout: {
          kind: 'example',
          title: 'Worked Wave Equation Decoding Problem (JAMB Classic!)',
          body: 'Given: y = 0.05 sin(20πt − 0.4πx) (x, y in m; t in s).\nCompare with y = A sin(2πft − 2πx/λ):\n• Amplitude A = 0.05 m.\n• 2πf = 20π → f = 10 Hz.\n• 2π/λ = 0.4π → λ = 2 ÷ 0.4 = 5.0 m.\n• Wave speed v = fλ = 10 × 5.0 = 50 m/s!',
        },
      },
    ],
  },
  '2-2-6': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Echo, Open/Closed Resonance Pipes & Beat Frequency',
        paragraphs: [
          'Watch open vs. closed pipes carefully! Closed pipes produce ONLY odd harmonics (f₀, 3f₀, 5f₀ — fundamental length L = λ/4), while Open pipes produce ALL harmonics (f₀, 2f₀, 3f₀ — fundamental length L = λ/2)!',
        ],
        equation: 'Echo: v = 2d / t   |   Closed Pipe: f₁ = v / 4L   |   Open Pipe: f₁ = v / 2L   |   Beats: f_beat = |f₁ − f₂|',
        callout: {
          kind: 'example',
          title: 'Worked Echo & Resonance Tube Calculation',
          body: 'Echo Problem: A hunter claps near a cliff and hears the echo 1.6 s later (v_sound = 340 m/s). Distance d = (v × t) ÷ 2 = (340 × 1.6) ÷ 2 = 272 m!\nResonance Tube (Closed): First resonance at l₁ = 16 cm, second at l₂ = 50 cm (eliminates end correction!).\nλ/2 = l₂ − l₁ = 50 − 16 = 34 cm → λ = 68 cm (0.68 m). If f = 500 Hz, v = 500 × 0.68 = 340 m/s!',
        },
      },
    ],
  },
  '2-2-7': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Pinhole Camera Magnification & Light Travel Time',
        paragraphs: [
          'A pinhole camera forms a sharp, real, inverted image with no lens! Making the pinhole slightly bigger increases brightness but makes the image blurry.',
        ],
        equation: 'm = h_i / h_o = v (image distance) / u (object distance)   |   c = fλ = 3.0 × 10⁸ m/s',
        callout: {
          kind: 'example',
          title: 'Worked Pinhole Camera Size Problem',
          body: 'Problem: A 2.0 m tall tree stands 10.0 m from a pinhole camera of length 0.20 m. Find image height h_i.\nh_i = h_o × (v ÷ u) = 2.0 × (0.20 ÷ 10.0) = 0.04 m (4.0 cm, inverted!).',
        },
      },
    ],
  },
  '2-2-8': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Inclined Mirrors & Curved Mirror Formula (Real/Virtual Signs)',
        paragraphs: [
          'For two plane mirrors inclined at angle θ, the number of images N = (360°/θ) − 1! For spherical mirrors, Real is POSITIVE (+), Virtual is NEGATIVE (−): concave f > 0, convex f < 0!',
        ],
        equation: 'N = (360°/θ) − 1   |   1/f = 1/u + 1/v   |   m = v/u = h_i/h_o   |   f = R/2',
        callout: {
          kind: 'example',
          title: 'Worked Concave Mirror Calculation',
          body: 'Problem: An object sits 30 cm in front of a concave mirror of focal length f = +10 cm. Find v, m, and nature.\n1/v = 1/f − 1/u = 1/10 − 1/30 = (3 − 1)/30 = 2/30 → v = +15 cm!\nMagnification m = v/u = 15/30 = 0.5 → Real, inverted, diminished image (between F and C)!',
        },
      },
    ],
  },
  '2-2-9': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Snell’s Law, Real/Apparent Depth & Critical Angle',
        paragraphs: [
          'Total Internal Reflection (TIR) happens ONLY when light travels from a DENSER medium to a LESS DENSE medium (glass → air, water → air) AND incidence angle i > critical angle C!',
        ],
        equation: 'n = sin i / sin r = c_air / v_medium = Real Depth / Apparent Depth = 1 / sin C',
        callout: {
          kind: 'example',
          title: 'Worked Glass Block Apparent Depth & Critical Angle',
          body: 'Problem A (Swimming Pool): A pool 2.4 m deep holds water of n = 4/3. Apparent depth = Real ÷ n = 2.4 ÷ (4/3) = 1.8 m (appears 0.6 m shallower!).\nProblem B (Critical Angle): Glass has n = 1.5. sin C = 1 ÷ 1.5 = 0.667 → C ≈ 41.8°!',
        },
      },
    ],
  },
  '2-2-10': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Thin Lens Power (Dioptres) & Lens-Combination Problem',
        paragraphs: [
          'Converging (convex) lenses have POSITIVE focal length (+f) and power (+P); diverging (concave) lenses have NEGATIVE (−f, −P). Always convert f to METRES before computing Power P = 1/f (Dioptres, D)!',
        ],
        equation: '1/f = 1/u + 1/v   |   Power P (D) = 1 / f(m)   |   Combined Power: P_total = P₁ + P₂',
        callout: {
          kind: 'example',
          title: 'Worked Magnifying Glass & Spectacle Power Problem',
          body: 'Problem: A convex lens (f = +20 cm = 0.20 m) forms a virtual image with object at u = 10 cm. Find v and power P.\n1/v = 1/20 − 1/10 = −1/20 → v = −20 cm (virtual, upright, 2× magnified on same side as object!).\nPower P = 1 ÷ 0.20 m = +5.0 D!',
        },
      },
    ],
  },
  '2-2-11': {
    extraMinutes: 2,
    sections: [
      {
        title: '4. Worked Telescope Magnification & Eye-Defect Correction Lens',
        paragraphs: [
          'For normal adjustment of an astronomical telescope (image at infinity), focal lengths touch: separation L = f_o + f_e and angular magnification M = f_o ÷ f_e!',
        ],
        equation: 'Telescope: M = f_o / f_e, Length L = f_o + f_e   |   Myopia → Concave (−) · Hypermetropia → Convex (+)',
        callout: {
          kind: 'example',
          title: 'Worked Eye-Defect Lens Calculation (Myopia / Short-Sight)',
          body: 'Problem: A short-sighted person can only see clearly up to 50 cm (far point). What spectacle lens corrects vision to infinity (u = ∞)?\n1/f = 1/∞ + 1/(−0.50 m) = −2.0 D → Diverging (concave) lens of f = −50 cm!',
        },
      },
    ],
  },
  '2-2-12': {
    extraMinutes: 3,
    sections: [
      {
        title: '4. Worked Coulomb’s Law, Electric Field & Capacitor Network',
        paragraphs: [
          'Watch the OPPOSITE rule between Resistors and Capacitors! Capacitors in PARALLEL add directly (C = C₁ + C₂), while Capacitors in SERIES add reciprocally (1/C = 1/C₁ + 1/C₂)!',
        ],
        equation: 'F = kq₁q₂ / r² (k = 9×10⁹)   |   E = F/q = V/d   |   C = Q/V   |   Energy U = ½CV²',
        callout: {
          kind: 'example',
          title: 'Worked Series Capacitor & Stored Energy Calculation',
          body: 'Problem: Two capacitors (6 µF and 3 µF) connect in SERIES across 12 V. Find C_eq, charge Q, and energy stored.\n1/C_eq = 1/6 + 1/3 = 3/6 → C_eq = 2 µF.\nCharge Q = C_eq × V = 2 µF × 12 V = 24 µC.\nEnergy U = ½CV² = ½ × (2 × 10⁻⁶) × 12² = 1.44 × 10⁻⁴ J!',
        },
      },
    ],
  },
};
