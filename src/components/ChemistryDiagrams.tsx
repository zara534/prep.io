import React, { useState } from 'react';
import { DiagramId } from '../data/lessons/types';

export type ChemistryDiagramId = Extract<
  DiagramId,
  | 'states-kinetic'
  | 'separation-lab'
  | 'atom-shells'
  | 'gas-laws-sim'
  | 'ph-scale-explorer'
  | 'electrolysis-cell'
  | 'functional-groups'
  | 'periodic-trends'
  | 'enthalpy-profile'
  | 'qualitative-detective'
>;

export function isChemistryDiagram(id: DiagramId): id is ChemistryDiagramId {
  return (
    id === 'states-kinetic' ||
    id === 'separation-lab' ||
    id === 'atom-shells' ||
    id === 'gas-laws-sim' ||
    id === 'ph-scale-explorer' ||
    id === 'electrolysis-cell' ||
    id === 'functional-groups' ||
    id === 'periodic-trends' ||
    id === 'enthalpy-profile' ||
    id === 'qualitative-detective'
  );
}

const MATTER_STATES = [
  {
    id: 'solid',
    label: 'Solid',
    packing: 'Closely packed in fixed regular lattice',
    motion: 'Vibrate only about fixed mean positions',
    forces: 'Very strong intermolecular forces',
    shapeVol: 'Fixed shape & fixed volume; practically incompressible',
    transition: 'Heating → Melting (Fusion) at m.p. OR direct Sublimation (e.g. I₂, NH₄Cl, dry ice)',
  },
  {
    id: 'liquid',
    label: 'Liquid',
    packing: 'Close together but irregularly arranged',
    motion: 'Slide and glide freely past one another',
    forces: 'Moderate intermolecular forces',
    shapeVol: 'Fixed volume, takes container shape; slightly compressible',
    transition: 'Cooling → Freezing; Heating → Evaporation (any temp) / Boiling (at b.p.)',
  },
  {
    id: 'gas',
    label: 'Gas',
    packing: 'Far apart with huge empty spaces',
    motion: 'Rapid, random straight-line motion colliding elastically',
    forces: 'Negligible intermolecular forces',
    shapeVol: 'Neither fixed shape nor fixed volume; easily compressed',
    transition: 'Cooling → Condensation (liquefaction) OR Deposition (e.g. I₂ vapour → solid crystals)',
  },
];

const SEPARATION_METHODS = [
  {
    id: 'distill',
    label: 'Fractional Distillation',
    mixture: 'Miscible liquids with close boiling points (e.g. Ethanol 78°C + Water 100°C; Crude oil)',
    property: 'Difference in boiling points (uses a fractionating column)',
    labTip: 'Most volatile component (lowest b.p.) distils over first at the top of the column.',
  },
  {
    id: 'funnel',
    label: 'Separating Funnel',
    mixture: 'Immiscible liquids forming two clear layers (e.g. Kerosene + Water, or Oil + Water)',
    property: 'Difference in densities & immiscibility',
    labTip: 'Denser bottom layer (water) is tapped out first cleanly before the lighter top layer.',
  },
  {
    id: 'chrom',
    label: 'Chromatography',
    mixture: 'Coloured dyes in ink, chlorophyll pigments, or amino acids',
    property: 'Differential solubility in mobile solvent & adsorption onto stationary paper',
    labTip: 'Draw origin line in PENCIL (never ink!) above solvent level; Rf = distance by spot ÷ distance by solvent front.',
  },
  {
    id: 'sublim',
    label: 'Sublimation',
    mixture: 'Sublimable solid + non-sublimable solid (e.g. Iodine or NH₄Cl + NaCl/sand)',
    property: 'Ability of one solid to pass directly into vapour on heating without melting',
    labTip: 'Invert a cool funnel above the evaporating dish to condense pure sublimate crystals.',
  },
  {
    id: 'cryst',
    label: 'Crystallisation',
    mixture: 'Heat-sensitive dissolved solid (e.g. CuSO₄·5H₂O or sugar from water)',
    property: 'Solubility drops sharply on cooling saturated solutions',
    labTip: 'Do NOT evaporate to dryness if salt decomposes or loses water of crystallisation!',
  },
];

const SHELL_ELEMENTS = [
  { z: 1, sym: 'H', name: 'Hydrogen', mass: 1, shells: [1], group: 'Period 1 · 1 valence e⁻', type: 'Non-metal (forms H⁺ or H⁻)' },
  { z: 6, sym: 'C', name: 'Carbon', mass: 12, shells: [2, 4], group: 'Group 14 (IVA) · Period 2', type: 'Non-metal (tetravalent covalent)' },
  { z: 7, sym: 'N', name: 'Nitrogen', mass: 14, shells: [2, 5], group: 'Group 15 (VA) · Period 2', type: 'Non-metal (valency 3 or 5)' },
  { z: 8, sym: 'O', name: 'Oxygen', mass: 16, shells: [2, 6], group: 'Group 16 (VIA) · Period 2', type: 'Non-metal (forms O²⁻)' },
  { z: 11, sym: 'Na', name: 'Sodium', mass: 23, shells: [2, 8, 1], group: 'Group 1 (IA) · Period 3', type: 'Alkali metal (loses 1e⁻ → Na⁺)' },
  { z: 12, sym: 'Mg', name: 'Magnesium', mass: 24, shells: [2, 8, 2], group: 'Group 2 (IIA) · Period 3', type: 'Alkaline earth metal (→ Mg²⁺)' },
  { z: 17, sym: 'Cl', name: 'Chlorine', mass: 35, shells: [2, 8, 7], group: 'Group 17 (VIIA) · Period 3', type: 'Halogen non-metal (gains 1e⁻ → Cl⁻)' },
  { z: 20, sym: 'Ca', name: 'Calcium', mass: 40, shells: [2, 8, 8, 2], group: 'Group 2 (IIA) · Period 4', type: 'Alkaline earth metal (→ Ca²⁺)' },
];

const PH_ITEMS = [
  { ph: 1, sample: 'Dilute HCl / Battery Acid', type: 'Strong Acid', litmus: 'Blue → Red', methylOrange: 'Red / Pink', phenol: 'Colourless', badge: 'bg-rose-600' },
  { ph: 3, sample: 'Lemon Juice / Ethanoic Acid', type: 'Weak Acid', litmus: 'Blue → Red', methylOrange: 'Red / Orange', phenol: 'Colourless', badge: 'bg-orange-500' },
  { ph: 7, sample: 'Pure Water / NaCl(aq)', type: 'Neutral', litmus: 'No change', methylOrange: 'Orange', phenol: 'Colourless', badge: 'bg-emerald-600' },
  { ph: 9, sample: 'Aqueous Ammonia / Baking Soda', type: 'Weak Alkali', litmus: 'Red → Blue', methylOrange: 'Yellow', phenol: 'Pale Pink', badge: 'bg-sky-600' },
  { ph: 13, sample: 'NaOH(aq) / KOH(aq)', type: 'Strong Alkali', litmus: 'Red → Blue', methylOrange: 'Yellow', phenol: 'Deep Pink / Magenta', badge: 'bg-indigo-700' },
];

const ELECTROLYSIS_CASES = [
  {
    id: 'molten-nacl',
    label: 'Molten NaCl (Inert Electrodes)',
    ions: 'Only Na⁺ and Cl⁻ ions present (no water!)',
    cathode: 'Na⁺ + e⁻ → Na(l)  (silvery sodium metal deposited)',
    anode: '2Cl⁻ → Cl₂(g) + 2e⁻  (greenish-yellow chlorine gas)',
    electrolyteChange: 'Consumed cleanly into Na and Cl₂',
  },
  {
    id: 'brine',
    label: 'Concentrated NaCl / Brine (Carbon)',
    ions: 'Na⁺, H⁺ (from water), Cl⁻ (high conc.), OH⁻',
    cathode: '2H⁺ + 2e⁻ → H₂(g)  (H⁺ sits far below Na⁺ in electrochemical series)',
    anode: '2Cl⁻ → Cl₂(g) + 2e⁻  (Concentration effect: high Cl⁻ beats OH⁻!)',
    electrolyteChange: 'Leftover Na⁺ and OH⁻ turn solution ALKALINE (NaOH)!',
  },
  {
    id: 'cuso4-inert',
    label: 'CuSO₄(aq) — Platinum/Carbon Electrodes',
    ions: 'Cu²⁺, H⁺, SO₄²⁻, OH⁻',
    cathode: 'Cu²⁺ + 2e⁻ → Cu(s)  (pinkish-brown copper coats cathode)',
    anode: '4OH⁻ → 2H₂O + O₂(g) + 4e⁻  (colourless oxygen bubbles)',
    electrolyteChange: 'Blue Cu²⁺ colour fades → colourless & acidic (H₂SO₄ formed)',
  },
  {
    id: 'cuso4-copper',
    label: 'CuSO₄(aq) — Copper Electrodes',
    ions: 'Cu²⁺, H⁺, SO₄²⁻, OH⁻ (Active Cu anode!)',
    cathode: 'Cu²⁺ + 2e⁻ → Cu(s)  (cathode gains mass cleanly)',
    anode: 'Cu(s) → Cu²⁺ + 2e⁻  (copper anode dissolves; loses mass!)',
    electrolyteChange: 'Blue colour & Cu²⁺ concentration stay CONSTANT (used in electroplating & refining!)',
  },
];

const FUNCTIONAL_SERIES = [
  {
    id: 'alkane',
    name: 'Alkanes',
    formula: 'CₙH₂ₙ₊₂',
    group: 'Single C–C bonds (Saturated)',
    example: 'Methane (CH₄), Ethane (C₂H₆)',
    test: 'Does NOT decolourise Br₂ water in dark; undergoes substitution with Cl₂ in UV sunlight.',
  },
  {
    id: 'alkene',
    name: 'Alkenes',
    formula: 'CₙH₂ₙ',
    group: 'Carbon–Carbon Double Bond (C=C)',
    example: 'Ethene (C₂H₄), Propene (C₃H₆)',
    test: 'Decolourises reddish-brown Bromine water & purple acidified KMnO₄ rapidly (addition reaction)!',
  },
  {
    id: 'alkyne',
    name: 'Alkynes',
    formula: 'CₙH₂ₙ₋₂',
    group: 'Carbon–Carbon Triple Bond (C≡C)',
    example: 'Ethyne / Acetylene (C₂H₂)',
    test: 'Decolourises Br₂ water; terminal alkynes (C₂H₂) give white/red ppt with ammoniacal AgNO₃ / CuCl!',
  },
  {
    id: 'alkanol',
    name: 'Alkanols (Alcohols)',
    formula: 'CₙH₂ₙ₊₁OH',
    group: 'Hydroxyl group (–OH)',
    example: 'Ethanol (C₂H₅OH)',
    test: 'Reacts with Na to release H₂; warm K₂Cr₂O₇/H⁺ turns ORANGE → GREEN (oxidised to ethanoic acid).',
  },
  {
    id: 'acid',
    name: 'Alkanoic Acids',
    formula: 'CₙH₂ₙ₊₁COOH',
    group: 'Carboxyl group (–COOH)',
    example: 'Ethanoic Acid (CH₃COOH)',
    test: 'Turns blue litmus red; effervesces with NaHCO₃/Na₂CO₃ releasing CO₂↑ that turns limewater milky!',
  },
  {
    id: 'ester',
    name: 'Esters (Alkanoates)',
    formula: 'RCOOR′',
    group: 'Ester linkage (–COO–)',
    example: 'Ethyl ethanoate (CH₃COOC₂H₅)',
    test: 'Sweet fruity smell; formed by carboxylic acid + alkanol + conc. H₂SO₄ catalyst (esterification).',
  },
];

const PERIOD3_TRENDS = [
  { sym: 'Na', z: 11, config: '2, 8, 1', radiusPm: 186, ie1: 496, en: '0.9', oxide: 'Na₂O (Strongly Basic)', bond: 'Giant Metallic Lattice' },
  { sym: 'Mg', z: 12, config: '2, 8, 2', radiusPm: 160, ie1: 738, en: '1.2', oxide: 'MgO (Basic)', bond: 'Giant Metallic Lattice' },
  { sym: 'Al', z: 13, config: '2, 8, 3', radiusPm: 143, ie1: 578, en: '1.5', oxide: 'Al₂O₃ (Amphoteric)', bond: 'Giant Metallic Lattice' },
  { sym: 'Si', z: 14, config: '2, 8, 4', radiusPm: 118, ie1: 789, en: '1.8', oxide: 'SiO₂ (Weakly Acidic)', bond: 'Giant Covalent Network' },
  { sym: 'P', z: 15, config: '2, 8, 5', radiusPm: 110, ie1: 1012, en: '2.1', oxide: 'P₄O₁₀ (Acidic)', bond: 'Simple Covalent (P₄)' },
  { sym: 'S', z: 16, config: '2, 8, 6', radiusPm: 103, ie1: 1000, en: '2.5', oxide: 'SO₂ / SO₃ (Acidic)', bond: 'Simple Covalent (S₈)' },
  { sym: 'Cl', z: 17, config: '2, 8, 7', radiusPm: 99, ie1: 1251, en: '3.0', oxide: 'Cl₂O₇ (Strongly Acidic)', bond: 'Simple Covalent (Cl₂)' },
  { sym: 'Ar', z: 18, config: '2, 8, 8', radiusPm: 98, ie1: 1521, en: '— (Inert)', oxide: 'None (Full octet)', bond: 'Monoatomic Gas' },
];

const QUAL_CATIONS = [
  {
    ion: 'Ca²⁺',
    naoh: 'White ppt (Ca(OH)₂), INSOLUBLE in excess NaOH',
    nh3: 'No visible ppt (or faint turbidity)',
    confirm: 'Brick-red flame colour in non-luminous Bunsen flame',
  },
  {
    ion: 'Zn²⁺',
    naoh: 'White gelatinous ppt, SOLUBLE in excess → colourless [Zn(OH)₄]²⁻',
    nh3: 'White gelatinous ppt, SOLUBLE in excess → colourless [Zn(NH₃)₄]²⁺',
    confirm: 'ONLY common white-hydroxide cation soluble in BOTH excess NaOH and excess NH₃',
  },
  {
    ion: 'Al³⁺',
    naoh: 'White ppt, SOLUBLE in excess → colourless [Al(OH)₄]⁻',
    nh3: 'White gelatinous ppt, INSOLUBLE in excess NH₃',
    confirm: 'NO precipitate with KI(aq) or dil. HCl (separates it from Pb²⁺!)',
  },
  {
    ion: 'Pb²⁺',
    naoh: 'White ppt, SOLUBLE in excess → colourless [Pb(OH)₄]²⁻',
    nh3: 'White ppt, INSOLUBLE in excess NH₃',
    confirm: 'With KI(aq) → bright GOLDEN-YELLOW PbI₂↓; with dil. HCl → white PbCl₂↓ soluble in hot water',
  },
  {
    ion: 'Cu²⁺',
    naoh: 'Pale blue ppt (Cu(OH)₂), INSOLUBLE in excess NaOH',
    nh3: 'Pale blue ppt, SOLUBLE in excess → DEEP ROYAL-BLUE [Cu(NH₃)₄]²⁺',
    confirm: 'Blue-green flame colour; iron nail coats reddish-brown Cu(s)',
  },
  {
    ion: 'Fe²⁺',
    naoh: 'Dirty green ppt (Fe(OH)₂), INSOLUBLE; turns brown on air-exposed surface',
    nh3: 'Dirty green ppt, INSOLUBLE in excess NH₃',
    confirm: 'With K₃[Fe(CN)₆] → dark Turnbull’s blue precipitate',
  },
  {
    ion: 'Fe³⁺',
    naoh: 'Reddish-brown ppt (Fe(OH)₃), INSOLUBLE in excess NaOH',
    nh3: 'Reddish-brown ppt, INSOLUBLE in excess NH₃',
    confirm: 'With KSCN(aq) → intense blood-red solution',
  },
  {
    ion: 'NH₄⁺',
    naoh: 'No ppt; warming evolves pungent NH₃↑ turning damp red litmus BLUE',
    nh3: 'No visible reaction',
    confirm: 'White NH₄Cl fumes with glass rod dipped in conc. HCl',
  },
];

export const ChemistryDiagram: React.FC<{ diagramId: ChemistryDiagramId }> = ({ diagramId }) => {
  const [matterIdx, setMatterIdx] = useState(0);
  const [sepIdx, setSepIdx] = useState(0);
  const [elemIdx, setElemIdx] = useState(4);
  const [pressureAtm, setPressureAtm] = useState(2);
  const [tempKelvin, setTempKelvin] = useState(300);
  const [phIdx, setPhIdx] = useState(2);
  const [elecIdx, setElecIdx] = useState(1);
  const [funcIdx, setFuncIdx] = useState(1);
  const [p3Idx, setP3Idx] = useState(2);
  const [reactionKind, setReactionKind] = useState<'exo' | 'endo'>('exo');
  const [useCatalyst, setUseCatalyst] = useState(false);
  const [qualIdx, setQualIdx] = useState(1);

  if (diagramId === 'states-kinetic') {
    const active = MATTER_STATES[matterIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Kinetic Particle Model — Tap a State of Matter
        </p>

        <div className="grid grid-cols-3 gap-1.5">
          {MATTER_STATES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMatterIdx(idx)}
              className={`min-h-[38px] px-2.5 py-2 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                idx === matterIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{active.label} State</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Packing:</strong> {active.packing}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Particle motion:</strong> {active.motion}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Forces & Shape:</strong> {active.forces}; {active.shapeVol}</p>
          <p className="text-xs text-indigo-700 dark:text-indigo-300 pt-2 border-t border-slate-100 dark:border-slate-800">
            <strong>Phase change:</strong> {active.transition}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'separation-lab') {
    const active = SEPARATION_METHODS[sepIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Separation Technique Matcher — Select a Method
        </p>

        <div className="flex flex-wrap gap-1.5">
          {SEPARATION_METHODS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSepIdx(idx)}
              className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                idx === sepIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{active.label}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Mixture separated:</strong> {active.mixture}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Physical principle:</strong> {active.property}</p>
          <p className="text-xs text-amber-700 dark:text-amber-300 pt-2 border-t border-slate-100 dark:border-slate-800">
            <strong>Exam tip:</strong> {active.labTip}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'atom-shells') {
    const el = SHELL_ELEMENTS[elemIdx];
    const neutrons = el.mass - el.z;
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Atomic Shell Explorer (Z = 1 to 20)
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300 tabular-nums">
            Config: {el.shells.join(', ')}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SHELL_ELEMENTS.map((item, idx) => (
            <button
              key={item.sym}
              type="button"
              onClick={() => setElemIdx(idx)}
              className={`min-h-[34px] px-2.5 py-1 rounded-md font-mono text-xs font-semibold border cursor-pointer ${
                idx === elemIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {item.z}{item.sym}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 items-center">
          <div className="flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
            <svg viewBox="0 0 180 180" className="w-40 h-40" role="img" aria-label={`Bohr shell diagram of ${el.name}`}>
              {el.shells.map((_, sIdx) => (
                <circle
                  key={sIdx}
                  cx="90"
                  cy="90"
                  r={28 + sIdx * 17}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
              ))}
              <circle cx="90" cy="90" r="15" fill="#4338CA" />
              <text x="90" y="94" textAnchor="middle" fontSize="11" fill="#FFFFFF" fontWeight="700">
                {el.sym}
              </text>
              {el.shells.map((count, sIdx) => {
                const radius = 28 + sIdx * 17;
                return Array.from({ length: count }).map((__, eIdx) => {
                  const angle = (2 * Math.PI * eIdx) / count - Math.PI / 2;
                  const cx = 90 + radius * Math.cos(angle);
                  const cy = 90 + radius * Math.sin(angle);
                  return (
                    <circle
                      key={`${sIdx}-${eIdx}`}
                      cx={cx}
                      cy={cy}
                      r="3.2"
                      fill={sIdx === el.shells.length - 1 ? '#059669' : '#0284C7'}
                    />
                  );
                });
              })}
            </svg>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              {el.name} ({el.sym}) · Mass {el.mass}
            </p>
            <p className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              {el.z}p⁺ · {neutrons}n⁰ · {el.z}e⁻
            </p>
            <p className="text-slate-600 dark:text-slate-300">{el.group}</p>
            <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">{el.type}</p>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'gas-laws-sim') {
    // PV/T = constant => let base state be 1 atm, 300 K, 24 dm³ (constant = 24/300 = 0.08)
    const volume = Number(((0.08 * tempKelvin) / pressureAtm).toFixed(1));
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Combined Gas Simulator (P₁V₁/T₁ = P₂V₂/T₂)
          </p>
          <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
            Volume = {volume} dm³
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3 space-y-1.5">
            <label htmlFor="gas-p" className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Pressure (Boyle’s Law)</span>
              <span className="font-mono tabular-nums">{pressureAtm} atm</span>
            </label>
            <input
              id="gas-p"
              type="range"
              min={1}
              max={6}
              step={0.5}
              value={pressureAtm}
              onChange={(e) => setPressureAtm(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3 space-y-1.5">
            <label htmlFor="gas-t" className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
              <span>Absolute Temp (Charles’ Law)</span>
              <span className="font-mono tabular-nums">{tempKelvin} K ({tempKelvin - 273}°C)</span>
            </label>
            <input
              id="gas-t"
              type="range"
              min={150}
              max={600}
              step={30}
              value={tempKelvin}
              onChange={(e) => setTempKelvin(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3.5 text-xs text-slate-600 dark:text-slate-300">
          Doubling <strong>Pressure</strong> halves <strong>Volume</strong> (inverse, Boyle). Doubling <strong>Kelvin Temperature</strong> doubles <strong>Volume</strong> (direct, Charles). Always convert °C + 273 = K!
        </div>
      </div>
    );
  }

  if (diagramId === 'ph-scale-explorer') {
    const active = PH_ITEMS[phIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            pH Scale & Indicator Explorer — Tap a pH value
          </p>
          <span className="font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
            pH {active.ph} · {active.type}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {PH_ITEMS.map((item, idx) => (
            <button
              key={item.ph}
              type="button"
              onClick={() => setPhIdx(idx)}
              className={`min-h-[38px] px-2 py-1.5 rounded-lg font-mono text-xs font-semibold transition-transform cursor-pointer ${
                item.badge
              } text-white ${idx === phIdx ? 'ring-2 ring-slate-900 dark:ring-white scale-[1.02]' : 'opacity-80 hover:opacity-100'}`}
            >
              pH {item.ph}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{active.sample}</p>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block">Litmus</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">{active.litmus}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Methyl Orange</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">{active.methylOrange}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Phenolphthalein</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">{active.phenol}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'electrolysis-cell') {
    const active = ELECTROLYSIS_CASES[elecIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          Electrolytic Cell Switcher — Compare Selective Ion Discharge
        </p>

        <div className="flex flex-wrap gap-1.5">
          {ELECTROLYSIS_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setElecIdx(idx)}
              className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                idx === elecIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          <p className="text-slate-500 dark:text-slate-400 text-xs"><strong>Ions present:</strong> {active.ions}</p>
          <p className="font-mono text-xs text-sky-700 dark:text-sky-300 bg-sky-50/70 dark:bg-sky-500/10 rounded px-2.5 py-1.5">
            Cathode (− Reduction): {active.cathode}
          </p>
          <p className="font-mono text-xs text-rose-700 dark:text-rose-300 bg-rose-50/70 dark:bg-rose-500/10 rounded px-2.5 py-1.5">
            Anode (+ Oxidation): {active.anode}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
            <strong>Remaining solution:</strong> {active.electrolyteChange}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'functional-groups') {
    const active = FUNCTIONAL_SERIES[funcIdx];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Organic Homologous Series & Lab Tests
          </p>
          <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            {active.formula}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FUNCTIONAL_SERIES.map((f, idx) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFuncIdx(idx)}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                idx === funcIdx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {active.name} ({active.formula})
          </p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Functional group:</strong> {active.group}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>Examples:</strong> {active.example}</p>
          <p className="text-xs text-emerald-700 dark:text-emerald-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            <strong>Distinguishing test:</strong> {active.test}
          </p>
        </div>
      </div>
    );
  }

  if (diagramId === 'periodic-trends') {
    const el = PERIOD3_TRENDS[p3Idx];
    const radiusBar = Math.round((el.radiusPm / 190) * 100);
    const ieBar = Math.round((el.ie1 / 1550) * 100);

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Period 3 Trends Explorer (Na → Ar) — Tap any element
          </p>
          <span className="font-mono text-xs text-indigo-700 dark:text-indigo-300">
            Z = {el.z} · {el.config}
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
          {PERIOD3_TRENDS.map((item, idx) => (
            <button
              key={item.sym}
              type="button"
              onClick={() => setP3Idx(idx)}
              className={`min-h-[38px] rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                idx === p3Idx
                  ? 'bg-indigo-700 border-indigo-700 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {item.sym}
            </button>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-3 text-xs sm:text-sm">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">Atomic Radius (shrinks L → R)</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {el.radiusPm} pm
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div className="h-full rounded-full bg-sky-600 transition-[width] duration-200" style={{ width: `${radiusBar}%` }} />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">First Ionisation Energy (rises L → R)</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {el.ie1} kJ/mol
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div className="h-full rounded-full bg-amber-500 transition-[width] duration-200" style={{ width: `${ieBar}%` }} />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block">Electronegativity</span>
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">{el.en}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Structure / Bonding</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">{el.bond}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Oxide Character</span>
              <span className="font-medium text-indigo-700 dark:text-indigo-300">{el.oxide}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (diagramId === 'enthalpy-profile') {
    const isExo = reactionKind === 'exo';
    const rY = isExo ? 74 : 114;
    const pY = isExo ? 118 : 74;
    const peakUncat = isExo ? 24 : 24;
    const peakCat = isExo ? 50 : 52;

    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Reaction Energy Profile & Catalyst Simulator
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex p-1 rounded-lg bg-slate-200/70 dark:bg-[#11141C]">
              <button
                type="button"
                onClick={() => setReactionKind('exo')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  isExo ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Exothermic (−ΔH)
              </button>
              <button
                type="button"
                onClick={() => setReactionKind('endo')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  !isExo ? 'bg-white dark:bg-indigo-700 text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Endothermic (+ΔH)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setUseCatalyst((v) => !v)}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                useCatalyst
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {useCatalyst ? 'Catalyst: ON' : 'Add Catalyst'}
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-3">
          <svg viewBox="0 0 320 150" className="w-full max-w-[360px] mx-auto h-auto" role="img" aria-label="Reaction enthalpy profile">
            <line x1="34" y1="14" x2="34" y2="134" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="34" y1="134" x2="302" y2="134" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="12" y="76" fontSize="9" fill="#64748B" transform="rotate(-90 12 76)" textAnchor="middle">
              Enthalpy (H)
            </text>
            <text x="168" y="146" fontSize="9" fill="#64748B" textAnchor="middle">
              Reaction Progress
            </text>

            {/* Reactants & Products shelves */}
            <line x1="42" y1={rY} x2="96" y2={rY} stroke="#4F46E5" strokeWidth="2.5" />
            <text x="68" y={rY - 5} fontSize="9" fill="#4F46E5" fontWeight="600" textAnchor="middle">Reactants</text>

            <line x1="224" y1={pY} x2="286" y2={pY} stroke={isExo ? '#059669' : '#D97706'} strokeWidth="2.5" />
            <text x="255" y={pY - 5} fontSize="9" fill={isExo ? '#059669' : '#D97706'} fontWeight="600" textAnchor="middle">Products</text>

            {/* Uncatalysed curve */}
            <path
              d={`M96,${rY} C128,${rY} 134,${peakUncat} 160,${peakUncat} C186,${peakUncat} 192,${pY} 224,${pY}`}
              fill="none"
              stroke="#6366F1"
              strokeWidth="2.5"
            />
            {useCatalyst && (
              <path
                d={`M96,${rY} C128,${rY} 134,${peakCat} 160,${peakCat} C186,${peakCat} 192,${pY} 224,${pY}`}
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
                strokeDasharray="5 3"
              />
            )}

            {/* Ea and Delta H markers */}
            <line x1="160" y1={rY} x2="160" y2={useCatalyst ? peakCat : peakUncat} stroke={useCatalyst ? '#10B981' : '#6366F1'} strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="166" y={(rY + (useCatalyst ? peakCat : peakUncat)) / 2} fontSize="9" fill={useCatalyst ? '#059669' : '#4F46E5'} fontWeight="600">
              {useCatalyst ? 'Lower Ea' : 'Ea'}
            </text>
            <line x1="242" y1={rY} x2="242" y2={pY} stroke="#E11D48" strokeWidth="1.5" strokeDasharray="2 2" />
            <text x="250" y={(rY + pY) / 2 + 3} fontSize="9" fill="#E11D48" fontWeight="600">
              {isExo ? 'ΔH < 0' : 'ΔH > 0'}
            </text>
          </svg>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">
          {isExo
            ? 'Exothermic: Products sit at LOWER energy than reactants (heat released to surroundings, ΔH negative).'
            : 'Endothermic: Products sit at HIGHER energy than reactants (heat absorbed from surroundings, ΔH positive).'}
          {useCatalyst && ' Adding a catalyst lowers Activation Energy (Ea) while leaving ΔH completely unchanged!'}
        </p>
      </div>
    );
  }

  // qualitative-detective
  const activeIon = QUAL_CATIONS[qualIdx];
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E14] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          WAEC Cation Bench Simulator — Pick an Ion
        </p>
        <span className="font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
          {activeIon.ion}
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
        {QUAL_CATIONS.map((item, idx) => (
          <button
            key={item.ion}
            type="button"
            onClick={() => setQualIdx(idx)}
            className={`min-h-[36px] rounded-lg border text-xs font-mono font-semibold cursor-pointer transition-colors ${
              idx === qualIdx
                ? 'bg-indigo-700 border-indigo-700 text-white'
                : 'bg-white dark:bg-[#11141C] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {item.ion}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] p-4 space-y-2 text-xs sm:text-sm">
        <p className="text-slate-600 dark:text-slate-300">
          <strong>With NaOH(aq):</strong> {activeIon.naoh}
        </p>
        <p className="text-slate-600 dark:text-slate-300">
          <strong>With NH₃(aq):</strong> {activeIon.nh3}
        </p>
        <p className="text-xs text-emerald-700 dark:text-emerald-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          <strong>Confirmatory clue:</strong> {activeIon.confirm}
        </p>
      </div>
    </div>
  );
};
